import { enableHudButton } from "./pufflescapeButtons.js";
import { createBling, createPoof, playEffect } from "./pufflescapeEffects.js";
import { newEmptyClip, newPart, placePart, updateLevelScore, updateScore } from "./pufflescapeHelper.js";
import { Timer } from "./pufflescapeHud.js";
import { reloadLevel, startNextLevel } from "./pufflescapeLevel.js";
import { showKeyExpired } from "./pufflescapePauseScreen.js";
import { addSensor, b2Body, createBody, b2BuoyancyController, b2Vec2, PIXELS_PER_METER } from "./pufflescapePhysics.js";
import { showFinalScreen, showWinScreen } from "./pufflescapeWinScreen.js";

const PARTS = { normal: "Collectable", hard: "HardCollectable", key: "KeyCollectable" };
const TAKE_EVENTS = { normal: takeNormal, hard: takeHard, key: takeKey };
const CLOCK_RADIUS = 30;
const CLOCK_COLOR = 0xffff00;

const ENTER_EVENTS = { kill: startFall, goal: finishLevel, sectionGoal: finishSection, finalGoal: finishGame };

export function createCollectable(game, kind, { x, y, width }, timeLimit) {
    const clip = newPart(game, PARTS[kind]);
    const body = createBody(game, b2Body.b2_staticBody, x, y);
    const size = game.puffle.clip.scaleX + 0.2;
    const collectable = { isCollectable: true, kind: kind, clip: clip, body: body, timeLimit: timeLimit * 1000, elapsedTime: 0, clock: null };
    clip.vars.collectable = collectable;
    clip.stop();
    placePart(clip, x, y, size);
    addSensor(body, width, width, true);
    body.GetFixtureList().GetShape().SetRadius(size);
    body.SetUserData(collectable);
    if(timeLimit > 0) {
        collectable.clock = createClock(game, clip);
    }

    return collectable;
}

export function updateCollectable(game, collectable, elapsed) {
    const { clock, timeLimit } = collectable;
    collectable.elapsedTime += elapsed;
    if(collectable.elapsedTime >= timeLimit) {
        expire(game, collectable);
        return;
    }

    drawClock(clock, 1 - collectable.elapsedTime / timeLimit);
}

function removeCollectable(game, collectable) {
    const { currentLevel, sim } = game;
    currentLevel.timedCollectables = currentLevel.timedCollectables.filter((other) => other !== collectable);
    sim.destroyList.push(collectable.body);
}

function expire(game, collectable) {
    const { clip, clock, kind } = collectable;
    removeCollectable(game, collectable);
    clip.gotoAndStop(2);
    clock.clip.visible = false;
    if(kind === "key") {
        showKeyExpired(game);
        return;
    }

    game.currentLevel.background.attachClip(clip);
}

export function takeCollectable(game, collectable, fixture) {
    if(fixture !== game.puffle.body.GetFixtureList()) {
        return;
    }

    const { clip, kind } = collectable;
    clip.visible = false;
    clip.detach();
    removeCollectable(game, collectable);
    TAKE_EVENTS[kind](game, game.currentLevel);
    createBling(game, clip.x, clip.y);
}

function takeNormal(game, level) {
    const button = game.ui.hudButton.clip;
    level.collectedCount++;
    playEffect(game, "PuffleOSingle");
    if(!button.buttonMode && level.hasHints) {
        enableHudButton(game);
        createBling(game, button.x, button.y);
        createPoof(game, button.x, button.y);
    }
}

function takeHard(game, level) {
    level.collectedHardCount++;
    playEffect(game, "PuffleOBunch");
}

function takeKey(game, level) {
    const { gate, gateBody } = level;
    const gatePosition = gate.toScreen(0, 0);
    level.isKeyCollected = true;
    playEffect(game, "DoorUnlock");
    playEffect(game, "DoorOpen");
    gate.play();
    gate.addFrameScript(6, () => createBling(game, gatePosition.x, gatePosition.y));
    game.sim.destroyList.push(gateBody);
}

function createClock(game, parent) {
    const clock = { clip: newEmptyClip(game), circle: newEmptyClip(game), sector: newEmptyClip(game) };
    clock.clip.attachClip(clock.circle);
    clock.clip.attachClip(clock.sector);
    parent.attachClip(clock.clip, 0);

    return clock;
}

function drawClock({ circle, sector }, remaining) {
    circle.graphics.clear();
    circle.graphics.lineStyle(2, 0xffffff);
    circle.graphics.drawCircle(0, 0, CLOCK_RADIUS);

    sector.graphics.clear();
    sector.graphics.lineStyle(1, CLOCK_COLOR, 0.5);
    sector.graphics.moveTo(0, -CLOCK_RADIUS);
    sector.graphics.beginFill(CLOCK_COLOR, 0.5);
    drawArc(sector.graphics, 2 * Math.PI * remaining);
    sector.graphics.lineTo(0, 0);
    sector.graphics.endFill();
}

function drawArc(graphics, size) {
    const steps = Math.floor(size / (Math.PI / 4)) + 1;
    const halfStep = -size / (2 * steps);
    const controlRadius = CLOCK_RADIUS / Math.cos(halfStep);
    let angle = -Math.PI / 2;
    graphics.moveTo(Math.cos(angle) * CLOCK_RADIUS, Math.sin(angle) * CLOCK_RADIUS);
    for(let i = 0; i < steps; i++) {
        const middle = angle + halfStep;
        angle = middle + halfStep;
        graphics.curveTo(Math.cos(middle) * controlRadius, Math.sin(middle) * controlRadius, Math.cos(angle) * CLOCK_RADIUS, Math.sin(angle) * CLOCK_RADIUS);
    }
}

export function createZone(game, kind, { x, y, width, height, angle }) {
    const body = createBody(game, b2Body.b2_staticBody, x, y, angle);
    addSensor(body, width, height);
    body.SetUserData({ isZone: true, kind: kind, fallTimer: null });

    return body;
}

export function createWater(game, marker) {
    createZone(game, "buoyancy", marker);
    const controller = new b2BuoyancyController();
    controller.density = 7;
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
    zone.fallTimer ??= new Timer(game, 1000, 1, () => restartLevel(game));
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
