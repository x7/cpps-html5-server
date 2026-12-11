import { newRoot, newSymbol, newEmptyClip, Clip } from "./pufflescapeClip.js";
import { ASSET_KEY, ASSET_PATH, libraries, config, addLibrary } from "./pufflescapeData.js";
import { getTimer, playMusic, playOrContinue, changeVolume } from "./pufflescapeRuntime.js";
import {
    Box2D, b2Vec2, b2Body, b2BodyDef, b2FilterData, b2CircleShape, b2PolygonShape, b2RevoluteJointDef, b2WeldJointDef,
    WORLD_RATIO, CATEGORY_STATIC, CATEGORY_DYNAMIC,
    createZone, createBuoyancyZone, createSkin, createMouseOverGlow, pauseSim, resumeSim, destroyItem, releaseTarget, destroyLevel
} from "./pufflescapePhysics.js";
import { updatePuffle, changePuffleScale, PUFFLE_SCALE } from "./pufflescapePuffle.js";
import { createCollectable, changeCollectableScale, updateCollectable } from "./pufflescapeCollect.js";
import { addForceArrow, removeAllForceArrows, clearHud, hideHud, setHudOverlay } from "./pufflescapeHud.js";
import { createRaceStartSplash } from "./pufflescapeEffects.js";
import { hideLevelSelect, enableHudButton, disableHudButton, showWinScore, showFinalScore, levelIcon, setCoins, earnStamp } from "./pufflescapeUI.js";

const CC = "com.clubpenguin.games.collisioncourse.";
const TAU = Math.PI * 2;

// Material(name, friction, restitution = -1)
const MATERIALS = {
    snow: { name: "snow", friction: 0.8, restitution: -1 },
    ice: { name: "ice", friction: 0.15, restitution: -1 },
    iceSticky: { name: "iceSticky", friction: 0.3, restitution: -1 },
    iceSlick: { name: "iceSlick", friction: 0.08, restitution: -1 },
    zeroFriction: { name: "zeroFriction", friction: 0, restitution: 0 }
};

function isChallenge(name) {
    return name.indexOf("Challenge") !== -1;
}

// Level ------------------------------------------------------------------------

function createLevelObject(game, name, definition, xml) {
    const level = {
        name: name,
        clip: newEmptyClip(game.scene),
        definition: definition,
        hasHUD: true,
        exitToLeft: false,
        gateBody: null,
        gateMC: null,
        exitMC: null,
        spawnPoint: null,
        background: definition.getChildByName("background"),
        foreground: definition.getChildByName("foreground"),
        staticBodies: [],
        complexArt: {},
        complexBodies: {},
        complexJoints: {},
        dlsTriggers: {},
        complexSkins: {},
        materialZones: [],
        materials: {},
        totalCollectables: 0,
        collectedObjects: 0,
        collectedHardObjects: 0,
        startTime: 0,
        previousTimeStep: 0,
        timedCollectables: [],
        destroyList: [],
        isKeyCollected: false,
        hasKey: false,
        raceStartSplash: null,
        collectableLayer: newEmptyClip(game.scene),
        custom: null
    };

    level.clip.name = name;
    level.clip.owner = level;
    if(xml.ExitToLeft != null) {
        level.exitToLeft = xml.ExitToLeft === "true";
    }

    return level;
}

function buildLevel(game, name, definition, xml) {
    const level = createLevelObject(game, name, definition, xml);
    level.clip.addChild(level.background);
    level.clip.addChild(game.puffle.clip);
    level.foreground.mouseEnabled = false;
    level.foreground.mouseChildren = false;
    addForceArrow(game, game.puffle.body);
    createLevelContent(game, definition, level);
    level.clip.addChild(level.foreground);
    if(level.gateMC != null) {
        const gate = level.gateMC;
        gate.stop();
        gate.addFrameScript(139, () => {
            gate.stop();
        });
    }

    resetPuffle(game, level);

    return level;
}

export function initLevel(game, level) {
    if(isChallenge(level.name)) {
        level.raceStartSplash = createRaceStartSplash(game, () => {
            raceCountdownDone(game);
        });

        pauseSim(game, false);
        playMusic(game, "FastGameplayLoop", true);
    }

    if(!isChallenge(level.name)) {
        resumeSim(game);
        playOrContinue(game, "GameplayIntro", false);
        changeVolume(game, "GameplayIntro", 1);
        changeVolume(game, "GameplayLoop", 1);
    }

    if(level.exitMC != null) {
        level.exitMC.gotoAndStop(1);
    }
}

function raceCountdownDone(game) {
    if(!game.ui.pauseScreen.shown) {
        resumeSim(game);
    }
}

export function levelUpdate(game, level) {
    const now = getTimer(game);
    const elapsed = now - level.previousTimeStep;
    for(const item of level.timedCollectables) {
        updateCollectable(game, item, elapsed);
    }

    level.previousTimeStep = getTimer(game);
    if(level.custom?.update != null) {
        level.custom.update(game, level);
    }
}

export function resetPuffle(game, level) {
    const puffle = game.puffle;
    const body = puffle.body;
    puffle.puffleRotationOffset = 0;
    body.GetFixtureList().SetDensity(3);
    body.ResetMassData();
    body.SetPosition(new b2Vec2(level.spawnPoint.x, level.spawnPoint.y));
    body.SetAngle(0);
    body.SetAngularVelocity(0);
    body.SetLinearVelocity(new b2Vec2(0, 0));
    updatePuffle(game);
}

export function reloadLevel(game, level) {
    loadLevel(game, level.name);
}

// Level.destroy
export function destroyLevelContent(game, level) {
    const sim = game.sim;
    level.clip.visible = false;
    sim.activeSensorContacts = [];
    hideHud(game);
    disableHudButton(game);
    releaseTarget(game);
    game.drag.storedFilterData = null;
    if(game.drag.mouseJoint != null) {
        sim.world.DestroyJoint(game.drag.mouseJoint);
        game.drag.mouseJoint = null;
    }

    let body = sim.world.GetBodyList();
    while(body) {
        if(body !== game.puffle.body) {
            sim.world.DestroyBody(body);
        }

        body = body.GetNext();
    }

    let joint = sim.world.GetJointList();
    while(joint) {
        sim.world.DestroyJoint(joint);
        joint = joint.GetNext();
    }

    for(const item of level.destroyList) {
        if(item instanceof Box2D.Dynamics.Controllers.b2BuoyancyController) {
            destroyItem(sim.world, item);
        }
    }

    sim.buoyancyZone = null;
    removeAllForceArrows(game);
    clearHud(game);
    level.staticBodies = [];
    level.destroyList = [];
    level.timedCollectables = [];
    level.clip.parent?.removeChild(level.clip);
}

function elapsedDate(game, level) {
    let ms = getTimer(game) - level.startTime;
    if(isChallenge(level.name)) {
        ms -= 3000;
    }

    return ms;
}

export function calculateScore(game, level) {
    const score = { normalCollectables: level.collectedObjects, totalNormalCollectables: level.totalCollectables, hardCollectable: level.collectedHardObjects === 1, timeToComplete: elapsedDate(game, level) };
    updateScore(game, level.name, score);
}

// the DLS opcodes went to a learning-analytics server, there's none here
export function pushCompletedOpCode(game, level) {
}

function applyMaterials(game, level) {
    for(const zone of level.materialZones) {
        const material = level.materials[zone.name];
        const fixture = zone.body.GetFixtureList();
        game.sim.world.QueryShape((found) => {
            return applyMaterial(found, material);
        }, fixture.GetShape(), zone.body.GetTransform());
    }
}

function applyMaterial(fixture, material) {
    const data = fixture.GetBody().GetUserData();
    if(data == null || !data.hasMaterial) {
        return true;
    }

    fixture.SetFriction(material.friction);
    if(material.restitution !== -1) {
        fixture.SetRestitution(material.restitution);
    }

    data.material = material;

    return true;
}

// LevelFactory -------------------------------------------------------------------

function splitName(clip) {
    return clip.name.split("$");
}

function clipChildren(clip) {
    return clip.children.filter((child) => child instanceof Clip);
}

function createLevelContent(game, def, level) {
    createGoals(game, def, level);
    const spawn = def.getChildByName("spawn");
    level.spawnPoint = { x: spawn.x / WORLD_RATIO, y: spawn.y / WORLD_RATIO };
    level.exitMC = level.background.getChildByName("exit");
    const overlay = def.getChildByName("overlay");
    if(overlay != null) {
        setHudOverlay(game, overlay);
    }

    for(const marker of clipChildren(def.getChildByName("staticPhysicsBodies"))) {
        const rot = marker.rotation;
        marker.rotation = 0;
        createStaticBody(game, level, marker.x, marker.y, marker.width, marker.height, rot);
        marker.rotation = rot;
    }

    createCollectables(game, def, level);
    if(level.exitMC != null) {
        createExit(game, level);
    }

    createTriggers(game, def, level);
    createMaterialZones(game, def, level);

    const complex = def.getChildByName("complexPhysicsBodies");
    parseComplexArt(level, complex);
    parseComplexBodies(game, level, complex);
    parseComplexJoints(game, level, complex);
    level.materials = { ...MATERIALS };
    applyMaterials(game, level);
    level.clip.addChild(level.collectableLayer);
}

function createGoals(game, def, level) {
    const goal = def.getChildByName("goal");
    if(goal != null) {
        addZone(game, level, "goal", goal);
        return;
    }

    const section = def.getChildByName("sectionGoal");
    if(section != null) {
        addZone(game, level, "sectionGoal", section);
        return;
    }

    addZone(game, level, "finalGoal", def.getChildByName("finalGoal"));
}

function addZone(game, level, kind, marker) {
    const zone = createZone(game, kind, marker.x, marker.y, marker.width, marker.height, marker.rotation);
    level.destroyList.push(zone.body);

    return zone;
}

function createCollectables(game, def, level) {
    const holder = def.getChildByName("collectables");
    if(holder == null) {
        return;
    }

    for(const marker of clipChildren(holder)) {
        const [kind, time] = splitName(marker);
        const seconds = time ? Number(time) : 0;
        const kinds = { hard: "hard", key: "key" };
        addCollectable(game, level, kinds[kind] ?? "normal", marker, seconds);
    }
}

function addCollectable(game, level, kind, marker, seconds) {
    const item = createCollectable(game, kind, marker.x, marker.y, marker.width, seconds);
    changeCollectableScale(item, game.puffle.clip.scaleX);
    level.destroyList.push(item.body);
    level.collectableLayer.addChild(item.clip);
    if(kind === "normal") {
        level.totalCollectables++;
    }

    if(kind === "key") {
        level.hasKey = true;
    }

    if(item.timeToCollect) {
        level.timedCollectables.push(item);
    }
}

function createExit(game, level) {
    const exit = level.exitMC;
    const side = level.exitToLeft ? -1 : 1;
    const front = newSymbol(game.scene, "Main", CC + "art.ExitForeground");
    front.x = exit.x;
    front.y = exit.y;
    front.scaleX = exit.scaleX * side;
    front.scaleY = exit.scaleY;
    level.foreground.addChildAt(front, 0);
    level.gateMC = exit.getChildByName("gate");
    if(!level.hasKey) {
        level.gateMC.visible = false;
        return;
    }

    level.gateBody = createStaticBody(game, level, exit.x + side * exit.width / 1.5, exit.y + exit.height * 0.58, 182 * exit.scaleX, 155 * exit.scaleY, 0, false);
}

function createTriggers(game, def, level) {
    const holder = def.getChildByName("triggers");
    if(holder == null) {
        return;
    }

    for(const marker of clipChildren(holder)) {
        const [kind, type, extra] = splitName(marker);
        if(kind === "zone") {
            createZoneTrigger(game, level, marker, type, extra);
        }

        if(kind === "dls") {
            level.dlsTriggers[type] = addZone(game, level, "dls", marker);
        }
    }
}

function createZoneTrigger(game, level, marker, type, extra) {
    if(type === "buoyancy") {
        const zone = createBuoyancyZone(game, marker.x, marker.y, marker.width, marker.height, marker.rotation, 7);
        game.sim.buoyancyZone = zone;
        level.destroyList.push(zone.controller);
        level.destroyList.push(zone.body);

        return;
    }

    // zeroGravity zones aren't placed in any level
    const kinds = { kill: "kill", custom: "custom" };
    if(kinds[type] == null) {
        return;
    }

    const zone = addZone(game, level, kinds[type], marker);
    if(type === "custom") {
        level.complexBodies[extra] = zone.body;
    }
}

function createMaterialZones(game, def, level) {
    const holder = def.getChildByName("materials");
    if(holder == null) {
        return;
    }

    for(const marker of clipChildren(holder)) {
        const zone = addZone(game, level, "material", marker);
        zone.name = splitName(marker)[0];
        level.materialZones.push(zone);
    }
}

function parseComplexArt(level, holder) {
    for(const child of clipChildren(holder)) {
        const [kind, name] = splitName(child);
        if(kind !== "art") {
            continue;
        }

        level.complexArt[String(name)] = child;
        holder.removeChild(child);
    }
}

function parseComplexBodies(game, level, holder) {
    for(const marker of clipChildren(holder)) {
        const [kind, name, type, shape] = splitName(marker);
        if(kind !== "body") {
            continue;
        }

        const body = createComplexBody(game, level, marker, type, shape);
        level.complexBodies[name] = body;
        const skin = createSkin(game, body, level.complexArt[name]);
        level.complexSkins[name] = skin;
        level.clip.addChild(skin.clip);
    }
}

function createComplexBody(game, level, marker, type, shape) {
    const rot = marker.rotation;
    marker.rotation = 0;
    if(shape === "polygon") {
        return parsePolygon(game, level, marker, type);
    }

    const circle = shape === "circle";
    if(type === "static") {
        return createStaticBody(game, level, marker.x, marker.y, marker.width, marker.height, rot, circle);
    }

    if(type !== "dynamic" && type !== "kinematic") {
        throw new Error("Cannot parse unknown body type.");
    }

    return createDynamicBody(game, level, marker.x, marker.y, marker.width, marker.height, rot, type === "kinematic", circle);
}

// revolute / breakable / weld; prismatic and line joints aren't used by any level
const JOINT_DEFS = {
    revolute(anchor, bodyA, bodyB) {
        const def = new b2RevoluteJointDef();
        def.Initialize(bodyA, bodyB, anchor);
        def.collideConnected = false;

        return { def: def, breakable: false };
    },

    breakable(anchor, bodyA, bodyB) {
        const def = new b2RevoluteJointDef();
        def.Initialize(bodyA, bodyB, anchor);
        def.collideConnected = false;
        def.enableMotor = true;
        def.maxMotorTorque = 50000;

        return { def: def, breakable: true };
    },

    weld(anchor, bodyA, bodyB) {
        const def = new b2WeldJointDef();
        def.Initialize(bodyA, bodyB, anchor);
        def.collideConnected = false;

        return { def: def, breakable: false };
    }
};

function parseComplexJoints(game, level, holder) {
    for(const marker of clipChildren(holder)) {
        const [kind, name, type, nameA, nameB] = splitName(marker);
        if(kind !== "joint") {
            continue;
        }

        if(JOINT_DEFS[type] == null) {
            throw new Error("Cannot parse unknown joint type.");
        }

        const skinA = level.complexSkins[nameA];
        const skinB = level.complexSkins[nameB];
        glowIfDynamic(game, skinA);
        glowIfDynamic(game, skinB);

        const anchor = new b2Vec2(marker.x / WORLD_RATIO, marker.y / WORLD_RATIO);
        const made = JOINT_DEFS[type](anchor, skinA.body, skinB.body);
        const joint = game.sim.world.CreateJoint(made.def);
        joint.SetUserData({ isBreakable: made.breakable, breakForce: 10600 });
        level.complexJoints[name] = joint;
        level.destroyList.push(joint);
    }
}

function glowIfDynamic(game, skin) {
    if(skin.body.GetType() === b2Body.b2_dynamicBody) {
        createMouseOverGlow(game, skin);
    }
}

function boxOrCircle(circle, width, height) {
    if(circle) {
        return new b2CircleShape(width / 2);
    }

    const shape = new b2PolygonShape();
    shape.SetAsBox(width / 2, height / 2);

    return shape;
}

function createStaticBody(game, level, x, y, width, height, rotation, circle = false) {
    const def = new b2BodyDef();
    def.position.Set(x / WORLD_RATIO, y / WORLD_RATIO);
    def.type = b2Body.b2_staticBody;
    const body = game.sim.world.CreateBody(def);
    body.SetAngle(rotation / 360 * TAU);

    const fixture = body.CreateFixture2(boxOrCircle(circle, width / WORLD_RATIO, height / WORLD_RATIO), 1);
    fixture.SetFriction(0.8);
    const filter = new b2FilterData();
    filter.categoryBits = CATEGORY_STATIC;
    fixture.SetFilterData(filter);
    body.SetUserData({ hasMaterial: true, material: null });
    level.destroyList.push(body);
    level.staticBodies.push(body);

    return body;
}

function createDynamicBody(game, level, x, y, width, height, rotation, kinematic, circle) {
    const def = new b2BodyDef();
    def.position.Set(x / WORLD_RATIO, y / WORLD_RATIO);
    def.type = kinematic ? b2Body.b2_kinematicBody : b2Body.b2_dynamicBody;
    const body = game.sim.world.CreateBody(def);
    body.SetAngle(rotation / 360 * TAU);

    const fixture = body.CreateFixture2(boxOrCircle(circle, width / WORLD_RATIO, height / WORLD_RATIO), 1);
    fixture.SetFriction(0.8);
    level.destroyList.push(body);
    const filter = new b2FilterData();
    filter.categoryBits = CATEGORY_DYNAMIC;
    fixture.SetFilterData(filter);
    body.SetBullet(true);

    return body;
}

// vertex$1..vertex$N children, in the marker's own space
function parsePolygon(game, level, marker, type) {
    const count = clipChildren(marker).length;
    const points = [];
    for(let i = 1; i < count + 1; i++) {
        const vertex = marker.getChildByName("vertex$" + i);
        points.push(new b2Vec2(vertex.x / WORLD_RATIO, vertex.y / WORLD_RATIO));
    }

    const types = { kinematic: b2Body.b2_kinematicBody, dynamic: b2Body.b2_dynamicBody, static: b2Body.b2_staticBody };
    const def = new b2BodyDef();
    def.position = new b2Vec2(marker.x / WORLD_RATIO, marker.y / WORLD_RATIO);
    def.type = types[type];
    const body = game.sim.world.CreateBody(def);

    const shape = new b2PolygonShape();
    shape.SetAsArray(points, points.length);
    const fixture = body.CreateFixture2(shape, 1);
    const filter = new b2FilterData();
    const categories = { dynamic: CATEGORY_DYNAMIC, static: CATEGORY_STATIC };
    if(categories[type] != null) {
        filter.categoryBits = categories[type];
    }

    fixture.SetFilterData(filter);
    fixture.SetFriction(0.8);
    level.destroyList.push(body);
    body.SetBullet(true);

    return body;
}

// custom level classes -----------------------------------------------------------

function joint(level, name) {
    return level.complexJoints[name];
}

function bodyNamed(level, name) {
    return level.complexBodies[name];
}

function motor(level, name, torque) {
    joint(level, name).SetMaxMotorTorque(torque);
    joint(level, name).EnableMotor(true);
}

function lockJoint(level, name, low, high) {
    joint(level, name).SetLimits(low, high);
    joint(level, name).EnableLimit(true);
}

function tune(level, name, props) {
    const fixture = bodyNamed(level, name).GetFixtureList();
    if(props.density != null) {
        fixture.SetDensity(props.density);
    }

    if(props.friction != null) {
        fixture.SetFriction(props.friction);
    }

    if(props.restitution != null) {
        fixture.SetRestitution(props.restitution);
    }

    if(props.density != null) {
        bodyNamed(level, name).ResetMassData();
    }
}

function puffleDensity(game, density) {
    game.puffle.body.GetFixtureList().SetDensity(density);
    game.puffle.body.ResetMassData();
}

function hideHint(game, level) {
    level.hasHUD = false;
    game.ui.hudButton.clip.visible = false;
}

// the water flowing left in the last two levels
function flowUpdate(game, level) {
    const flow = bodyNamed(level, "flowZone");
    for(const contact of game.sim.activeSensorContacts) {
        pushIfFlow(contact.bodyA, contact.bodyB, flow);
        pushIfFlow(contact.bodyB, contact.bodyA, flow);
    }
}

function pushIfFlow(zoneBody, other, flow) {
    if(zoneBody === flow) {
        other.ApplyForce(new b2Vec2(-4, 0), other.GetWorldCenter());
    }
}

function boostTouching(game, level, zoneName, boost) {
    const zone = bodyNamed(level, zoneName);
    const puffleBody = game.puffle.body;
    for(const contact of game.sim.activeSensorContacts) {
        const hit = (contact.bodyA === zone && contact.bodyB === puffleBody) || (contact.bodyB === zone && contact.bodyA === puffleBody);
        if(hit) {
            boost(puffleBody.GetLinearVelocity());
            return true;
        }
    }

    return false;
}

const CUSTOM_LEVELS = {
    Level1(game, level) {
        motor(level, "ramp", 1000);
    },

    Level1Reverse(game, level) {
        motor(level, "ramp", 1000);
    },

    LevelChooseTunnel(game, level) {
        motor(level, "ramp", 1000);
    },

    Level4(game, level) {
        for(const name of ["IBBreakableA", "IBBreakableB", "IBBreakableC"]) {
            lockJoint(level, name, 0, 0);
        }
    },

    LevelBlockPath(game, level) {
        tune(level, "block1", { density: 10 });
        tune(level, "block2", { density: 10 });
    },

    LevelBridges(game, level) {
        lockJoint(level, "bridge1", joint(level, "bridge1").GetJointAngle(), Math.PI);
        lockJoint(level, "bridge2", joint(level, "bridge1").GetJointAngle(), Math.PI);
    },

    LevelEasy2(game, level) {
        motor(level, "j1", 1000);
        lockJoint(level, "j1", -Math.PI, 0);
        motor(level, "ramp", 1000);
        lockJoint(level, "ramp", 0, TAU / 4);
    },

    LevelEasyTangram(game, level) {
        for(const name of ["ramp1", "ramp2", "block1", "block2", "block3"]) {
            tune(level, name, { friction: 0.3 });
        }

        tune(level, "ramp1", { density: 3 });
        tune(level, "ramp2", { density: 3 });
    },

    LevelFinal1(game, level) {
        hideHint(game, level);
        game.sim.buoyancyZone.controller.density = 8;
        puffleDensity(game, 2);
        motor(level, "leverjoint", 1000);
        joint(level, "leverjoint").SetLimits(0, Math.PI / 3);
        game.ui.finalScore.normalCollectables = 0;
        level.custom = { update: flowUpdate };
    },

    LevelFinal2(game, level) {
        hideHint(game, level);
        game.sim.buoyancyZone.controller.density = 8;
        game.puffle.body.ApplyImpulse(new b2Vec2(-10, 0), game.puffle.body.GetWorldCenter());
        puffleDensity(game, 2);
        motor(level, "leverJoint", 1000);
        motor(level, "block1Rev", 1000);
        level.custom = { update: flowUpdate };
    },

    LevelFinal3(game, level) {
        hideHint(game, level);
        game.puffle.body.ApplyImpulse(new b2Vec2(0, 30), game.puffle.body.GetWorldCenter());
        motor(level, "block1Rev", 1000);
        lockJoint(level, "block1Rev", -25 * Math.PI / 180, 42 * Math.PI / 180);
        level.custom = { update: final3Update, boostedJump: false, boostedTunnel: false };
    },

    LevelFrictionFlip(game, level) {
        for(const name of ["block1Rev", "block2Rev", "block3Rev"]) {
            motor(level, name, 1700);
        }
    },

    LevelFrozenWater(game, level) {
        for(const name of ["icicle1", "icicle2", "icicle3"]) {
            tune(level, name, { density: 0.85 * 4, friction: 0.2 });
        }

        game.sim.buoyancyZone.controller.density = 4;
    },

    LevelFunHole(game, level) {
        for(const name of ["ramp1", "ramp2", "ramp4", "ramp5", "block1", "block2", "block4"]) {
            tune(level, name, { friction: 0.3 });
        }

        for(const name of ["ramp1", "ramp2", "ramp4", "ramp5"]) {
            tune(level, name, { density: 3 });
        }
    },

    LevelHalfPipe(game, level) {
        bodyNamed(level, "iceBlockArea").GetFixtureList().SetSensor(true);
        for(let i = 0; i < 6; i++) {
            const name = "IBBreakable" + i;
            lockJoint(level, name, 0, 0);
            joint(level, name).GetUserData().breakForce = 1;
        }

        // TODO: its update walks __breakableJoints, which nothing ever fills, so it's left out
    },

    LevelMountainTops2(game, level) {
        bodyNamed(level, "iceSheet").GetFixtureList().SetFriction(0);
    },

    LevelWaterIntro(game, level) {
        tune(level, "rampFat", { density: 0.85 * 5, restitution: 0.1 });
        tune(level, "rampThin", { density: 0.85 * 5 });
        game.sim.buoyancyZone.controller.density = 5;
    },

    LevelWaterLoop(game, level) {
        tune(level, "iceBlock", { density: 0.85 * 5, friction: 0.2 });
        tune(level, "rockBlock", { density: 6, friction: 0.5 });
        game.sim.buoyancyZone.controller.density = 5;
    }
};

function final3Update(game, level) {
    const custom = level.custom;
    if(!custom.boostedJump) {
        custom.boostedJump = boostTouching(game, level, "rightJump", (vel) => {
            if(vel.x < -6.5 && vel.y < -4.4) {
                vel.x = -7.8;
                vel.y = -5.6;
            }
        });
    }

    if(!custom.boostedTunnel) {
        custom.boostedTunnel = boostTouching(game, level, "rightTunnel", (vel) => {
            if(vel.y < -6) {
                vel.y -= 1.5;
            }
        });
    }
}

// LevelManager -------------------------------------------------------------------

export function createLevelManager(game) {
    const levels = [];
    for(const act of config.acts) {
        levels.push(...act.levels);
    }

    return { currentLevel: null, currentLevelXML: null, levels: levels, loading: null, screenshot: null };
}

function levelXml(game, name) {
    return game.levelManager.levels.find((xml) => xml.Name === name) ?? null;
}

export function loadLevel(game, name) {
    const manager = game.levelManager;
    takeScreenshot(game);
    hideLevelSelect(game);
    if(manager.currentLevel != null) {
        destroyLevel(game, manager.currentLevel);
    }

    manager.loading = name;
    waitForDestroy(game, name);
}

// waitingToLoadHandler: a 16ms timer until the old level is gone
function waitForDestroy(game, name) {
    if(game.sim.destroyingLevel != null) {
        game.scene.time.delayedCall(16, () => {
            waitForDestroy(game, name);
        });

        return;
    }

    fetchLevel(game, name);
}

function fetchLevel(game, name) {
    const scene = game.scene;
    if(libraries[name] != null) {
        levelLoaded(game, name);
        return;
    }

    scene.load.json(`${ASSET_KEY}data_${name}`, `${ASSET_PATH}/data/${name}.json`);
    scene.load.multiatlas(ASSET_KEY + name, `${ASSET_PATH}/atlas/${name}.json`, `${ASSET_PATH}/atlas/`);
    scene.load.on("progress", (value) => {
        darkenScreenshot(game, value);
    });

    scene.load.once("complete", () => {
        scene.load.off("progress");
        addLibrary(name, scene.cache.json.get(`${ASSET_KEY}data_${name}`));
        levelLoaded(game, name);
    });

    scene.load.start();
}

function levelLoaded(game, name) {
    const manager = game.levelManager;
    if(manager.loading !== name) {
        return;
    }

    manager.loading = null;
    const xml = levelXml(game, name);
    manager.currentLevelXML = xml;
    const scale = xml.PuffleScale != null ? Number(xml.PuffleScale) : PUFFLE_SCALE;
    changePuffleScale(game.puffle, scale);

    const definition = newRoot(game.scene, name);
    const level = buildLevel(game, name, definition, xml);
    const custom = CUSTOM_LEVELS[name.replace("Challenge", "")];
    if(custom != null) {
        custom(game, level);
    }

    manager.currentLevel = level;
    game.main.addChildAt(level.clip, 0);
    initLevel(game, level);
    level.startTime = getTimer(game);
    level.previousTimeStep = getTimer(game);
    removeScreenshot(game);
    if(levelIcon(game, name).currentScore.normalCollectables >= 1) {
        enableHudButton(game);
    }
}

// the old frame stays up and darkens while the next level loads
function takeScreenshot(game) {
    const scene = game.scene;
    const manager = game.levelManager;
    removeScreenshot(game);
    const shot = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0);
    shot.setOrigin(0, 0);
    manager.screenshot = { image: null, cover: shot, done: 0 };
    scene.game.renderer.snapshot((image) => {
        showSnapshot(game, image);
    });
}

function showSnapshot(game, image) {
    const scene = game.scene;
    const shot = game.levelManager.screenshot;
    if(shot == null) {
        return;
    }

    if(scene.textures.exists("levelShot")) {
        scene.textures.remove("levelShot");
    }

    scene.textures.addImage("levelShot", image);
    shot.image = scene.add.image(0, 0, "levelShot");
    shot.image.setOrigin(0, 0);
    shot.cover.setDepth(1);
}

function darkenScreenshot(game, value) {
    const shot = game.levelManager.screenshot;
    if(shot == null) {
        return;
    }

    shot.cover.setFillStyle(0x000000, Math.min(1, value));
}

function removeScreenshot(game) {
    const shot = game.levelManager.screenshot;
    if(shot == null) {
        return;
    }

    shot.cover.destroy();
    shot.image?.destroy();
    game.levelManager.screenshot = null;
}

export function getNextLevelXML(game) {
    const manager = game.levelManager;
    if(manager.currentLevelXML == null) {
        return null;
    }

    let found = false;
    for(const xml of manager.levels) {
        if(found && xml.Name.search("Challenge") === -1) {
            return xml;
        }

        if(xml === manager.currentLevelXML) {
            found = true;
        }
    }

    return null;
}

export function startNextLevel(game) {
    const xml = getNextLevelXML(game);
    if(xml != null) {
        loadLevel(game, xml.Name);
    }
}

// stamps, score tally and coins
export function updateScore(game, name, score) {
    levelIcon(game, name).updateScore(score);
    if(name !== "LevelFinal1") {
        showWinScore(game, score);
    }

    if(name === "LevelFinal1") {
        showFinalScore(game, score);
    }

    stampsForScore(game, score);
    setCoins(game, totalCoins(game));
}

function stampsForScore(game, score) {
    if(!isChallenge(game.levelManager.currentLevel.name)) {
        if(score.hardCollectable) {
            earnStamp(game, 427);
        }

        return;
    }

    if(score.normalCollectables === score.totalNormalCollectables) {
        earnStamp(game, 430);
    }

    if(score.normalCollectables > 0) {
        earnStamp(game, 429);
    }
}

function totalCoins(game) {
    let coins = 0;
    for(const icon of game.ui.levelIconArray) {
        const mult = icon.challenge ? 3 : 1;
        coins += icon.currentScore.normalCollectables * 15 * mult;
        coins += (icon.currentScore.hardCollectable ? 1 : 0) * 75 * mult;
    }

    return coins;
}
