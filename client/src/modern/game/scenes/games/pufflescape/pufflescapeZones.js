import { Timer } from "./pufflescapeClock.js";
import { showFinalScreen } from "./pufflescapeFinalScreen.js";
import { reloadLevel, startNextLevel } from "./pufflescapeLevelLoader.js";
import { addSensor, b2Body, b2BuoyancyController, b2Vec2, createBody, PIXELS_PER_METER } from "./pufflescapePhysics.js";
import { updateLevelScore, updateScore } from "./pufflescapeScore.js";
import { playEffect } from "./pufflescapeSounds.js";
import { showWinScreen } from "./pufflescapeWinScreen.js";

const RESTART_DELAY = 1000;
const WATER_DENSITY = 7;

const ENTER_EVENTS = { kill: startFall, goal: finishLevel, sectionGoal: finishSection, finalGoal: finishGame };

export function createZone(game, kind, { x, y, width, height, angle }) {
    const body = createBody(game, b2Body.b2_staticBody, x, y, angle);
    addSensor(body, width, height);
    body.SetUserData({ isZone: true, kind: kind, fallTimer: null });

    return body;
}

export function createWater(game, marker) {
    createZone(game, "buoyancy", marker);
    const controller = new b2BuoyancyController();
    controller.density = WATER_DENSITY;
    controller.normal = new b2Vec2(0, -1);
    controller.offset = -(marker.y / PIXELS_PER_METER - marker.height / PIXELS_PER_METER / 2);
    controller.useWorldGravity = false;
    controller.gravity = new b2Vec2(0, 9.8);
    controller.linearDrag = 5;
    controller.angularDrag = 3;
    game.sim.buoyancy = controller;
}

export function enterZone(game, zone, fixture) {
    if(zone.kind === "buoyancy") {
        game.sim.buoyancy.AddBody(fixture.GetBody());
        return;
    }

    if(fixture === game.puffle.body.GetFixtureList()) {
        ENTER_EVENTS[zone.kind]?.(game, zone);
    }
}

function isInController(body, controller) {
    for(let edge = body.m_controllerList; edge != null; edge = edge.nextController) {
        if(edge.controller === controller) {
            return true;
        }
    }

    return false;
}

export function leaveZone(game, zoneBody, body) {
    const { buoyancy } = game.sim;
    if(zoneBody.GetUserData()?.kind === "buoyancy" && isInController(body, buoyancy)) {
        buoyancy.RemoveBody(body);
    }
}

function startFall(game, zone) {
    playEffect(game, "PuffleFall");
    zone.fallTimer ??= new Timer(game, RESTART_DELAY, 1, () => restartLevel(game));
    zone.fallTimer.start();
    game.ui.pauseButton.mouseEnabled = false;
}

function restartLevel(game) {
    if(game.currentLevel != null) {
        reloadLevel(game);
        game.ui.pauseButton.mouseEnabled = true;
    }
}

function isExitOpen({ hasKey, isKeyCollected }) {
    return !hasKey || isKeyCollected;
}

function finishLevel(game) {
    if(isExitOpen(game.currentLevel)) {
        updateLevelScore(game);
        showWinScreen(game);
    }
}

function finishSection(game) {
    if(isExitOpen(game.currentLevel)) {
        game.ui.finalScore.normalCollectables += game.currentLevel.collectedCount;
        startNextLevel(game);
    }
}

function finishGame(game) {
    if(isExitOpen(game.currentLevel)) {
        game.ui.finalScore.normalCollectables += game.currentLevel.collectedCount;
        showFinalScreen(game);
        updateScore(game, "LevelFinal1", game.ui.finalScore);
    }
}
