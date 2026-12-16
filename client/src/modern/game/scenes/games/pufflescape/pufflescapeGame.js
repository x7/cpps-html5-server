import { createStage } from "./player/displayPlayer.js";
import { createButtons } from "./pufflescapeButtons.js";
import { takeCollectable, enterZone, leaveZone } from "./pufflescapeCollect.js";
import { createDrag, dragBody } from "./pufflescapeDrag.js";
import { createMusic, stopAllSounds } from "./pufflescapeEffects.js";
import { createHud, startHud, updateHud, getTime, Timer } from "./pufflescapeHud.js";
import { endLevel, updateLevel } from "./pufflescapeLevel.js";
import { createLevelSelect, fillLevelSelect } from "./pufflescapeLevelSelect.js";
import { createInstructions, createPauseScreen } from "./pufflescapePauseScreen.js";
import { b2ContactListener, b2TimeStep, b2Vec2, b2World, STEP_DURATION } from "./pufflescapePhysics.js";
import { createPuffle, enqueueAnimation, updatePuffle, updateSkin } from "./pufflescapePuffle.js";
import { createPuffleSelect, showPuffleSelect } from "./pufflescapePuffleSelect.js";
import { createWinScreen } from "./pufflescapeWinScreen.js";

const GRAVITY = 9.8;
const STEP_ITERATIONS = 10;

export function createGame(scene, layer, puffleColors) {
    const { client } = scene.sceneManager.getCurrentScene();
    const game = {
        scene: scene,
        actionQueue: [],
        tickCount: 0,
        timers: new Set(),
        clock: 0,
        now: 0,
        frameRate: 45,
        nextFrameAt: 1000 / 45,
        keys: {},
        mouseX: 0,
        mouseY: 0,
        hoverTarget: null,
        pressedTarget: null,
        pointerSeen: false,
        handCursor: false,
        ended: false,
        currentLevel: null,
        currentLevelInfo: null,
        loadingLevel: null,
        screenshot: null,
        stamps: new Set(client.getStamps()),
        ui: {
            finalScore: { normalCollectables: 0, totalNormalCollectables: 21, hardCollectable: false, timeToComplete: null },
            levelIcons: {},
            normalLevelIcons: []
        }
    };
    scene.gameState = game;
    game.main = createStage(scene, layer);
    game.music = createMusic(game);
    game.sim = createSimulation(game);
    game.puffle = createPuffle(game);
    game.hud = createHud(game);

    const { ui } = game;
    Object.assign(ui, createButtons(game));
    ui.levelSelect = createLevelSelect(game);
    ui.instructions = createInstructions(game);
    ui.puffleSelect = createPuffleSelect(game, puffleColors);
    for(const clip of [ui.hudButton.clip, ui.pauseButton, ui.levelSelect.clip, ui.gameFrame]) {
        game.main.attachClip(clip);
    }

    game.sim.stepTimer.start();
    game.drag = createDrag(game);
    startHud(game);
    ui.pauseScreen = createPauseScreen(game);
    fillLevelSelect(game);
    ui.winScreen = createWinScreen(game, "ui.WinScreen");
    ui.winScreenFinal = createWinScreen(game, "ui.WinScreenFinal");
    showPuffleSelect(game);
}

export function endGame(game) {
    game.sim.endingGame = true;
    game.timers.clear();
    stopAllSounds(game);
    game.main.visible = false;
    game.ended = true;
    game.scene.sendGameOver(game.ui.levelSelect.coins);
}

function createSimulation(game) {
    const world = new b2World(new b2Vec2(0, GRAVITY), false);
    const listener = new b2ContactListener();
    listener.BeginContact = (contact) => beginContact(game, contact);
    listener.EndContact = (contact) => endContact(game, contact);
    world.SetContactListener(listener);

    const timeStep = new b2TimeStep();
    timeStep.dt = STEP_DURATION;
    timeStep.velocityIterations = STEP_ITERATIONS;
    timeStep.positionIterations = STEP_ITERATIONS;

    return {
        world: world,
        timeStep: timeStep,
        stepTimer: new Timer(game, STEP_DURATION * 1000, 0, () => updateSimulation(game)),
        lastStepTime: 0,
        paused: false,
        levelEnding: false,
        endingGame: false,
        buoyancy: null,
        destroyList: [],
        sensorContacts: []
    };
}

function updateSimulation(game) {
    const { sim, currentLevel } = game;
    if(currentLevel != null && sim.levelEnding) {
        sim.paused = true;
        endLevel(game);

        return;
    }

    if(currentLevel != null && !sim.paused) {
        stepLevel(game, sim, currentLevel);
    }

    sim.lastStepTime = getTime(game);
}

function stepLevel(game, sim, level) {
    const elapsed = getTime(game) - sim.lastStepTime;
    if(game.drag.mouseJoint != null) {
        dragBody(game);
    }

    sim.world.Step(elapsed / 1000, STEP_ITERATIONS, STEP_ITERATIONS);
    sim.world.ClearForces();
    if(sim.endingGame) {
        return;
    }

    updatePuffle(game);
    updateHud(game);
    updateLevel(game, level);
    for(const skin of Object.values(level.skins)) {
        updateSkin(skin);
    }

    sim.buoyancy?.Step(sim.timeStep);
    for(const body of sim.destroyList) {
        sim.world.DestroyBody(body);
    }

    sim.destroyList = [];
}

function beginContact(game, contact) {
    if(game.currentLevel == null) {
        return;
    }

    const fixtureA = contact.GetFixtureA();
    const fixtureB = contact.GetFixtureB();
    const isTouched = (kind) => [[fixtureA, fixtureB], [fixtureB, fixtureA]].find(([fixture]) => fixture.GetBody().GetUserData()?.[kind]);
    const collectable = isTouched("isCollectable");
    if(collectable != null) {
        takeCollectable(game, collectable[0].GetBody().GetUserData(), collectable[1]);
        enqueueAnimation(game.puffle.animations, "eat");

        return;
    }

    const zone = isTouched("isZone");
    if(zone != null) {
        game.sim.sensorContacts.push([fixtureA.GetBody(), fixtureB.GetBody()]);
        enterZone(game, zone[0].GetBody().GetUserData(), zone[1]);
    }
}

function endContact(game, contact) {
    const bodyA = contact.GetFixtureA().GetBody();
    const bodyB = contact.GetFixtureB().GetBody();
    const { sensorContacts } = game.sim;
    for(let i = 0; i < sensorContacts.length; i++) {
        if(!sensorContacts[i].includes(bodyA) || !sensorContacts[i].includes(bodyB)) {
            continue;
        }

        leaveZone(game, bodyA, bodyB);
        leaveZone(game, bodyB, bodyA);
        sensorContacts.splice(i, 1);
    }
}
