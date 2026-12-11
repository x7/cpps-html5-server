import Box2D from "./box2d.js";
import { Timer, getTimer, playEffect, changeVolume } from "./pufflescapeRuntime.js";
import { newEmptyClip, Clip } from "./pufflescapeClip.js";
import { updatePuffle, enqueueAnimation } from "./pufflescapePuffle.js";
import { collectableContact } from "./pufflescapeCollect.js";
import { updateHud, addForceArrow, hudVisible, registerHudElement } from "./pufflescapeHud.js";
import { createPoof } from "./pufflescapeEffects.js";
import { reloadLevel, levelUpdate, calculateScore, pushCompletedOpCode, startNextLevel, updateScore, destroyLevelContent } from "./pufflescapeLevel.js";
import { showWinScreen, showWinScreenFinal, hidePauseScreen, hideWinScreen, pauseHudButton, resumeHudButton, setPauseButtonEnabled } from "./pufflescapeUI.js";

const { b2Vec2, b2Math } = Box2D.Common.Math;
const { b2World, b2Body, b2BodyDef, b2FilterData, b2ContactListener, b2TimeStep } = Box2D.Dynamics;
const { b2CircleShape, b2PolygonShape } = Box2D.Collision.Shapes;
const { b2RevoluteJointDef, b2WeldJointDef, b2MouseJointDef } = Box2D.Dynamics.Joints;
const { b2BuoyancyController } = Box2D.Dynamics.Controllers;

export const STEP_DURATION = 1 / 45;
export const WORLD_RATIO = 30;
export const CATEGORY_STATIC = 1;
export const CATEGORY_DYNAMIC = 2;
export const BASE_MOUSE_FORCE = 10300;
const GLOW_COLOR = 0xf1bd25;
const TWO_PI = Math.PI * 2;

export { Box2D, b2Vec2, b2Body, b2BodyDef, b2FilterData, b2CircleShape, b2PolygonShape, b2RevoluteJointDef, b2WeldJointDef };

// Simulation ---------------------------------------------------------------

export function createSimulation(game) {
    const world = new b2World(new b2Vec2(0, 9.8), false);
    const sim = {
        world: world,
        paused: false,
        destroyingLevel: null,
        buoyancyZone: null,
        destroyList: [],
        activeSensorContacts: [],
        lastStepTime: 0,
        endingGame: false,
        timeStep: null,
        stepTimer: null
    };

    const listener = new b2ContactListener();
    listener.BeginContact = (contact) => {
        beginContact(game, contact);
    };

    listener.EndContact = (contact) => {
        endContact(game, contact);
    };

    world.SetContactListener(listener);

    return sim;
}

export function initSimulation(game) {
    const sim = game.sim;
    sim.timeStep = new b2TimeStep();
    sim.timeStep.dt = STEP_DURATION;
    sim.timeStep.velocityIterations = 10;
    sim.timeStep.positionIterations = 10;
    sim.stepTimer = new Timer(game, STEP_DURATION * 1000, 0);
    sim.stepTimer.addEventListener("timer", () => {
        simUpdate(game);
    });

    sim.stepTimer.start();
}

function isZone(body) {
    const data = body.GetUserData();

    return data != null && data.isZone === true;
}

function isCollectable(body) {
    const data = body.GetUserData();

    return data != null && data.isCollectable === true;
}

function simUpdate(game) {
    const sim = game.sim;
    const level = game.levelManager.currentLevel;
    if(level != null && sim.destroyingLevel != null) {
        sim.paused = true;
        destroyLevelNow(game);

        return;
    }

    if(level != null && !sim.paused) {
        stepLevel(game, sim, level);
    }

    sim.lastStepTime = getTimer(game);
}

function stepLevel(game, sim, level) {

    const elapsed = getTimer(game) - sim.lastStepTime;
    if(game.drag.mouseJoint != null) {
        dragUpdate(game, sim);
    }

    sim.world.Step(elapsed / 1000, sim.timeStep.velocityIterations, sim.timeStep.positionIterations);
    sim.world.ClearForces();
    if(sim.endingGame) {
        return;
    }

    updatePuffle(game);
    updateHud(game);
    levelUpdate(game, level);
    for(const name in level.complexSkins) {
        updateSkin(level.complexSkins[name]);
    }

    if(sim.buoyancyZone != null) {
        sim.buoyancyZone.controller.Step(sim.timeStep);
    }

    // zones do nothing in fixtureInside, the final levels read activeSensorContacts themselves
    flushDestroyList(sim);
}

function flushDestroyList(sim) {
    for(const item of sim.destroyList) {
        destroyItem(sim.world, item);
    }

    sim.destroyList = [];
}

export function destroyItem(world, item) {
    if(item == null) {
        return;
    }

    if(item instanceof b2Body) {
        world.DestroyBody(item);
        return;
    }

    if(item instanceof b2BuoyancyController) {
        world.DestroyController(item);
        return;
    }

    world.DestroyJoint(item);
}

// the mouse joint follows the pointer, breakable joints on the held body can snap
function dragUpdate(game, sim) {
    const drag = game.drag;
    const joint = drag.mouseJoint;
    joint.SetTarget(new b2Vec2(game.mouseX / WORLD_RATIO, game.mouseY / WORLD_RATIO));
    joint.SetMaxForce(b2Math.Distance(joint.GetAnchorA(), joint.GetAnchorB()) * BASE_MOUSE_FORCE * 0.022 + BASE_MOUSE_FORCE);

    let edge = drag.targetFixture.GetBody().GetJointList();
    while(edge) {
        checkBreak(game, sim, edge);
        edge = edge.next;
    }
}

function checkBreak(game, sim, edge) {
    const data = edge.joint.GetUserData();
    if(!data.isBreakable) {
        return;
    }

    if(edge.joint.GetReactionForce(1 / STEP_DURATION).Length() <= data.breakForce) {
        return;
    }

    edge.joint.SetUserData(null);
    createPoof(game, edge.joint.GetAnchorA().x * WORLD_RATIO, edge.joint.GetAnchorA().y * WORLD_RATIO);
    sim.world.DestroyJoint(edge.joint);
}

// every collectable touch queues an eat, even repeats
function eatContact(game, item, fixture) {
    collectableContact(game, item, fixture);
    enqueueAnimation(game.puffle.animationManager, "eat");
}

function sensorContact(game, contact, zoneBody, other) {
    game.sim.activeSensorContacts.push({ bodyA: contact.GetFixtureA().GetBody(), bodyB: contact.GetFixtureB().GetBody() });
    zoneEnter(game, zoneBody.GetUserData(), other);
}

function beginContact(game, contact) {
    if(game.levelManager.currentLevel == null) {
        return;
    }

    const bodyA = contact.GetFixtureA().GetBody();
    const bodyB = contact.GetFixtureB().GetBody();
    if(isCollectable(bodyA)) {
        eatContact(game, bodyA.GetUserData(), contact.GetFixtureB());
        return;
    }

    if(isCollectable(bodyB)) {
        eatContact(game, bodyB.GetUserData(), contact.GetFixtureA());
        return;
    }

    if(isZone(bodyA)) {
        sensorContact(game, contact, bodyA, contact.GetFixtureB());
        return;
    }

    if(isZone(bodyB)) {
        sensorContact(game, contact, bodyB, contact.GetFixtureA());
    }
}

function endContact(game, contact) {
    const bodyA = contact.GetFixtureA().GetBody();
    const bodyB = contact.GetFixtureB().GetBody();
    if(!isZone(bodyA) && !isZone(bodyB)) {
        return;
    }

    const list = game.sim.activeSensorContacts;
    for(let i = 0; i < list.length; i++) {
        const item = list[i];
        const same = (item.bodyA === bodyA && item.bodyB === bodyB) || (item.bodyB === bodyA && item.bodyA === bodyB);
        if(!same) {
            continue;
        }

        leaveBoth(game, contact, bodyA, bodyB);
        list.splice(i, 1);
    }
}

function leaveBoth(game, contact, bodyA, bodyB) {
    if(isZone(bodyA)) {
        zoneLeave(game, bodyA.GetUserData(), contact.GetFixtureB());
    }

    if(isZone(bodyB)) {
        zoneLeave(game, bodyB.GetUserData(), contact.GetFixtureA());
    }
}

export function destroyLevel(game, level) {
    game.sim.destroyingLevel = level;
}

// what update() does on the step after destroyLevel()
function destroyLevelNow(game) {
    const manager = game.levelManager;
    destroyLevelContent(game, manager.currentLevel);
    manager.currentLevel = null;
    game.sim.destroyingLevel = null;
    if(game.ui.pauseScreen.shown) {
        hidePauseScreen(game, false);
    }

    if(game.ui.winScreen.shown) {
        hideWinScreen(game, false);
    }
}

const GAMEPLAY_TRACKS = ["GameplayIntro", "GameplayLoop", "FastGameplayLoop"];

export function pauseSim(game, stopClips = true) {
    for(const key of GAMEPLAY_TRACKS) {
        changeVolume(game, key, 0.5);
    }

    game.sim.paused = true;
    if(!stopClips) {
        return;
    }

    const level = game.levelManager.currentLevel;
    if(level != null) {
        stopTree(level.clip);
    }

    stopTree(game.puffle.puffleAnimations);
    pauseHudButton(game);
}

function stopTree(clip) {
    clip.stop();
    for(const child of clip.children) {
        if(child instanceof Clip) {
            stopTree(child);
        }
    }
}

export function resumeSim(game) {
    for(const key of GAMEPLAY_TRACKS) {
        changeVolume(game, key, 1);
    }

    game.sim.paused = false;
    const level = game.levelManager.currentLevel;
    if(level != null) {
        startTree(game, level.clip);
        level.previousTimeStep = getTimer(game);
    }

    startTree(game, game.puffle.puffleAnimations);
    resumeHudButton(game);
}

// resume() replays every clip in the level, even ones a stop() had parked
function startTree(game, clip) {
    const owner = clip.owner;
    if(owner != null && owner.isPuffle) {
        return;
    }

    if(owner != null && owner.isCollectable) {
        startCollectable(owner, clip);
        return;
    }

    if(isParkedGate(game, clip)) {
        return;
    }

    clip.gotoAndPlay(clip.currentFrame);
    for(const child of clip.children.slice()) {
        if(child instanceof Clip) {
            startTree(game, child);
        }
    }
}

function startCollectable(owner, clip) {
    if(owner.kind === "key") {
        clip.play();
        return;
    }

    if(clip.currentFrame !== 1) {
        return;
    }

    const idle = owner.kind === "hard" ? clip.getChildByName("hardPuffleOIdle") : clip.getChildByName("puffleOIdle");
    if(idle != null && owner.kind === "hard") {
        startTreeIdle(idle);
        return;
    }

    if(idle != null) {
        idle.play();
    }
}

// HardCollectable passes its idle clip through startMovieClip again
function startTreeIdle(clip) {
    clip.gotoAndPlay(clip.currentFrame);
    for(const child of clip.children.slice()) {
        if(child instanceof Clip) {
            startTreeIdle(child);
        }
    }
}

function isParkedGate(game, clip) {
    const gate = game.levelManager.currentLevel?.gateMC;
    if(gate == null || clip !== gate) {
        return false;
    }

    return gate.currentFrame === 1 || gate.currentFrame === gate.totalFrames;
}

// Zones --------------------------------------------------------------------

export function createZoneBody(game, x, y, width, height, rotation) {
    const sx = x / WORLD_RATIO;
    const sy = y / WORLD_RATIO;
    const w = width / WORLD_RATIO;
    const h = height / WORLD_RATIO;
    const def = new b2BodyDef();
    def.position.Set(sx, sy);
    def.type = b2Body.b2_staticBody;
    const body = game.sim.world.CreateBody(def);
    body.SetAngle(rotation / 360 * Math.PI * 2);

    const shape = new b2PolygonShape();
    shape.SetAsBox(w / 2, h / 2);
    const fixture = body.CreateFixture2(shape, 1);
    fixture.SetSensor(true);

    return { isZone: true, kind: "custom", body: body, x: sx, y: sy, width: w, height: h };
}

export function createZone(game, kind, x, y, width, height, rotation) {
    const zone = createZoneBody(game, x, y, width, height, rotation);
    zone.kind = kind;
    zone.body.SetUserData(zone);

    return zone;
}

export function createBuoyancyZone(game, x, y, width, height, rotation, density) {
    const zone = createZone(game, "buoyancy", x, y, width, height, rotation);
    const controller = new b2BuoyancyController();
    controller.density = density;
    controller.normal = new b2Vec2(0, -1);
    controller.offset = -(zone.y - zone.height / 2);
    controller.useWorldGravity = false;
    controller.gravity = new b2Vec2(0, 9.8);
    controller.linearDrag = 5;
    controller.angularDrag = 3;
    zone.controller = controller;

    return zone;
}

function isPuffleFixture(game, fixture) {
    return fixture === game.puffle.body.GetFixtureList();
}

// the level can be gone by the time this fires, the original just throws there
function killTimerHandler(game) {
    const level = game.levelManager.currentLevel;
    if(level == null) {
        return;
    }

    reloadLevel(game, level);
    setPauseButtonEnabled(game, true);
}

function keyGateOpen(game) {
    const level = game.levelManager.currentLevel;

    return !level.hasKey || level.isKeyCollected;
}

const ZONE_ENTER = {
    kill(game, zone, fixture) {
        if(!isPuffleFixture(game, fixture)) {
            return;
        }

        playEffect(game, "PuffleFall");
        if(zone.resetTimer == null) {
            zone.resetTimer = new Timer(game, 1000, 1);
            zone.resetTimer.addEventListener("timer", () => {
                killTimerHandler(game);
            });
        }

        zone.resetTimer.start();
        setPauseButtonEnabled(game, false);
    },

    buoyancy(game, zone, fixture) {
        game.sim.buoyancyZone.controller.AddBody(fixture.GetBody());
    },

    goal(game, zone, fixture) {
        if(!isPuffleFixture(game, fixture) || !keyGateOpen(game)) {
            return;
        }

        const level = game.levelManager.currentLevel;
        calculateScore(game, level);
        pushCompletedOpCode(game, level);
        showWinScreen(game);
    },

    sectionGoal(game, zone, fixture) {
        if(!isPuffleFixture(game, fixture) || !keyGateOpen(game)) {
            return;
        }

        const level = game.levelManager.currentLevel;
        game.ui.finalScore.normalCollectables += level.collectedObjects;
        pushCompletedOpCode(game, level);
        startNextLevel(game);
    },

    finalGoal(game, zone, fixture) {
        if(!isPuffleFixture(game, fixture) || !keyGateOpen(game)) {
            return;
        }

        const level = game.levelManager.currentLevel;
        pushCompletedOpCode(game, level);
        game.ui.finalScore.normalCollectables += level.collectedObjects;
        showWinScreenFinal(game);
        updateScore(game, "LevelFinal1", game.ui.finalScore);
    },

    dls(game, zone, fixture) {
        if(!isPuffleFixture(game, fixture)) {
            return;
        }

        // no DLS server here, the trigger just removes itself
        game.sim.destroyList.push(zone.body);
    }
};

function zoneEnter(game, zone, fixture) {
    const fn = ZONE_ENTER[zone.kind];
    if(fn != null) {
        fn(game, zone, fixture);
    }
}

function zoneLeave(game, zone, fixture) {
    if(zone.kind !== "buoyancy") {
        return;
    }

    try {
        game.sim.buoyancyZone.controller.RemoveBody(fixture.GetBody());
    } catch(e) {
        // not in the controller
    }
}

// Skin ---------------------------------------------------------------------

export function createSkin(game, body, art) {
    const clip = newEmptyClip(game.scene);
    const skin = { isSkin: true, clip: clip, body: body, art: art, selected: false, isGrabbable: true, material: null, forceArrow: null, hasMaterial: true };
    clip.owner = skin;
    art.x = 0;
    art.y = 0;
    body.SetUserData(skin);
    updateSkin(skin);
    art.rotation = art.rotation - body.GetAngle() / (Math.PI * 2) * 360;
    clip.addChild(art);

    const overlay = art.getChildByName("overlay");
    skin.overlay = overlay;
    if(overlay != null) {
        art.addChild(overlay);
        registerHudElement(game, overlay);
    }

    return skin;
}

export function updateSkin(skin) {
    if(skin == null) {
        return;
    }

    skin.clip.x = skin.body.GetPosition().x * WORLD_RATIO;
    skin.clip.y = skin.body.GetPosition().y * WORLD_RATIO;
    skin.clip.rotation = skin.body.GetAngle() / TWO_PI * 360 % 360;
}

export function createMouseOverGlow(game, skin) {
    if(skin.glowHooked) {
        return;
    }

    skin.glowHooked = true;
    skin.clip.addEventListener("mouseOver", () => {
        if(!skin.selected) {
            glowOn(skin);
        }
    });

    skin.clip.addEventListener("mouseOut", () => {
        if(skin.selected) {
            return;
        }

        if(hudVisible(game)) {
            glowOn(skin, 0.5);
            return;
        }

        glowOff(skin);
    });
}

export function glowOn(skin, amount = 1) {
    skin.art.setGlow({ color: GLOW_COLOR, alpha: 1, blur: 20, strength: 1.5 * amount });
}

export function glowOff(skin) {
    skin.art.setGlow(null);
}

// MouseDragJoint -----------------------------------------------------------

export function createDrag(game) {
    return { targetFixture: null, mouseJoint: null, storedFilterData: null, storedTimedFixture: null, releaseTimer: null };
}

export function initDrag(game) {
    const drag = game.drag;
    game.main.addEventListener("mouseDown", () => {
        createMouseJoint(game);
    });

    game.main.addEventListener("mouseUp", () => {
        destroyMouseJoint(game);
    });

    drag.releaseTimer = new Timer(game, 16, 90);
    drag.releaseTimer.addEventListener("timerComplete", () => {
        releaseTimerComplete(game);
    });

    drag.releaseTimer.addEventListener("timer", () => {
        releaseTimerTick(game);
    });
}

function skinOf(fixture) {
    return fixture.GetBody().GetUserData();
}

function unselect(game, fixture) {
    const skin = skinOf(fixture);
    skin.selected = false;
    if(hudVisible(game)) {
        glowOn(skin, 0.5);
        return;
    }

    glowOff(skin);
}

function setFilterQuietly(fixture, filter) {
    fixture.GetBody().SetActive(false);
    fixture.SetFilterData(filter);
    fixture.GetBody().SetActive(true);
}

function createMouseJoint(game) {
    const drag = game.drag;
    destroyMouseJoint(game);
    bodyAtMouse(game);
    const target = drag.targetFixture;
    if(target == null) {
        return;
    }

    if(drag.storedTimedFixture != null && target !== drag.storedTimedFixture) {
        const old = drag.storedTimedFixture;
        old.GetBody().SetLinearDamping(0);
        old.GetBody().SetAngularDamping(0);
        unselect(game, old);
        skinOf(old).clip.alpha = 1;
    }

    drag.releaseTimer.stop();
    drag.storedFilterData = target.GetFilterData();
    const filter = new b2FilterData();
    filter.maskBits = ~CATEGORY_DYNAMIC;
    filter.categoryBits = drag.storedFilterData.categoryBits;
    setFilterQuietly(target, filter);

    // grabbing near the edge spins it, near the middle drags it
    const body = target.GetBody();
    const offset = new b2Vec2(Math.abs(game.mouseX / WORLD_RATIO - body.GetWorldCenter().x), Math.abs(game.mouseY / WORLD_RATIO - body.GetWorldCenter().y));
    const extents = target.GetAABB().GetExtents();
    const avg = (extents.x + extents.y) / 2;
    offset.x /= avg;
    offset.y /= avg;
    body.SetLinearDamping(offset.LengthSquared() * 100);
    body.SetAngularDamping(100 - offset.Length() * 2);

    const def = new b2MouseJointDef();
    def.bodyA = game.sim.world.GetGroundBody();
    def.bodyB = body;
    def.target.Set(game.mouseX / WORLD_RATIO, game.mouseY / WORLD_RATIO);
    def.maxForce = BASE_MOUSE_FORCE;
    def.frequencyHz = 100;
    drag.mouseJoint = game.sim.world.CreateJoint(def);
    drag.mouseJoint.SetUserData({ isBreakable: false, breakForce: 10600 });

    addBreakArrow(game, body);
    const skin = skinOf(target);
    skin.selected = true;
    glowOn(skin);
    skin.clip.alpha = 0.5;
}

function addBreakArrow(game, body) {
    let edge = body.GetJointList();
    while(edge) {
        if(edge.joint.GetUserData().isBreakable && body.GetUserData().forceArrow == null) {
            addForceArrow(game, body);
        }

        edge = edge.next;
    }
}

// slow drops get damped for a moment so they settle where they were put
function settleRelease(game, fixture) {
    const drag = game.drag;
    const body = fixture.GetBody();
    if(body.GetLinearVelocity().Length() >= 8) {
        return false;
    }

    body.SetLinearDamping(20);
    body.SetAngularDamping(20);
    drag.storedTimedFixture = fixture;
    drag.releaseTimer.reset();
    drag.releaseTimer.start();

    return true;
}

function destroyMouseJoint(game) {
    const drag = game.drag;
    const target = drag.targetFixture;
    if(target != null) {
        setFilterQuietly(target, drag.storedFilterData);
        skinOf(target).clip.alpha = 1;
        dropTarget(game, target);
    }

    drag.targetFixture = null;
    killMouseJoint(game);
}

function dropTarget(game, target) {
    if(settleRelease(game, target)) {
        return;
    }

    target.GetBody().SetAngularDamping(0);
    target.GetBody().SetLinearDamping(0);
    unselect(game, target);
}

function killMouseJoint(game) {
    const drag = game.drag;
    if(drag.mouseJoint == null) {
        return;
    }

    game.sim.world.DestroyJoint(drag.mouseJoint);
    drag.mouseJoint = null;
}

function bodyAtMouse(game) {
    const point = new b2Vec2(game.mouseX / WORLD_RATIO, game.mouseY / WORLD_RATIO);
    game.sim.world.QueryPoint((fixture) => {
        return queryFixture(game, fixture);
    }, point);
}

function queryFixture(game, fixture) {
    const body = fixture.GetBody();
    if(body.GetType() === b2Body.b2_staticBody) {
        return true;
    }

    if(body.GetType() !== b2Body.b2_dynamicBody) {
        return false;
    }

    if(body === game.puffle.body || !body.GetUserData().isGrabbable) {
        return true;
    }

    game.drag.targetFixture = fixture;

    return false;
}

function releaseTimerComplete(game) {
    const fixture = game.drag.storedTimedFixture;
    const skin = skinOf(fixture);
    skin.selected = false;
    if(!hudVisible(game)) {
        glowOff(skin);
    }

    fixture.GetBody().SetLinearDamping(0);
    fixture.GetBody().SetAngularDamping(0);
}

function releaseTimerTick(game) {
    const drag = game.drag;
    const fixture = drag.storedTimedFixture;
    let ratio = drag.releaseTimer.currentCount / drag.releaseTimer.repeatCount;
    const skin = skinOf(fixture);
    glowOn(skin, hudVisible(game) ? 1 - ratio / 2 : 1 - ratio);
    if(ratio > 0.7) {
        ratio = 1;
    }

    fixture.GetBody().SetLinearDamping(20 - ratio * ratio * 20);
    fixture.GetBody().SetAngularDamping(20 - ratio * ratio * 10);
}

// MouseDragJoint.releaseTarget, used when a level goes away mid-drag
export function releaseTarget(game) {
    const drag = game.drag;
    const target = drag.targetFixture;
    if(target != null) {
        setFilterQuietly(target, drag.storedFilterData);
        target.GetBody().SetAngularDamping(0);
        target.GetBody().SetLinearDamping(0);
        skinOf(target).clip.alpha = 1;
        settleRelease(game, target);
    }

    drag.targetFixture = null;
    killMouseJoint(game);
}
