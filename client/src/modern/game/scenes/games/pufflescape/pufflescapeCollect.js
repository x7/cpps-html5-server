import { enableHudButton } from "./pufflescapeButtons.js";
import { createBling, createPoof } from "./pufflescapeEffects.js";
import { newEmptyClip, newPart, placePart } from "./pufflescapeParts.js";
import { showKeyExpired } from "./pufflescapePauseScreen.js";
import { addSensor, b2Body, createBody } from "./pufflescapePhysics.js";
import { playEffect } from "./pufflescapeSounds.js";

const PARTS = { normal: "Collectable", hard: "HardCollectable", key: "KeyCollectable" };
const TAKE_EVENTS = { normal: takeNormal, hard: takeHard, key: takeKey };
const CLOCK_RADIUS = 30;
const CLOCK_COLOR = 0xffff00;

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
