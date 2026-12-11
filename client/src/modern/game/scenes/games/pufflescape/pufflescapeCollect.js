import { newSymbol, newEmptyClip } from "./pufflescapeClip.js";
import { playEffect } from "./pufflescapeRuntime.js";
import { b2BodyDef, b2Body, b2CircleShape, WORLD_RATIO } from "./pufflescapePhysics.js";
import { createBling, createPoof } from "./pufflescapeEffects.js";
import { enableHudButton, showKeyExpired } from "./pufflescapeUI.js";

const CC = "com.clubpenguin.games.collisioncourse.";
const SYMBOLS = { normal: CC + "Collectable", hard: CC + "HardCollectable", key: CC + "KeyCollectable" };

// Collectable / HardCollectable / KeyCollectable
export function createCollectable(game, kind, x, y, width, time) {
    const clip = newSymbol(game.scene, "Main", SYMBOLS[kind]);
    const item = { isCollectable: true, kind: kind, clip: clip, body: null, collected: false, timeToCollect: time, elapsedTime: 0, toBeRemoved: false, clock: null };
    clip.owner = item;
    clip.stop();
    clip.x = x;
    clip.y = y;

    const def = new b2BodyDef();
    def.position.Set(x / WORLD_RATIO, y / WORLD_RATIO);
    def.type = b2Body.b2_staticBody;
    item.body = game.sim.world.CreateBody(def);
    const fixture = item.body.CreateFixture2(new b2CircleShape(width / WORLD_RATIO / 2), 1);
    fixture.SetSensor(true);
    item.body.SetUserData(item);
    if(time) {
        item.clock = createClock(game, time);
        clip.addChildAt(item.clock.clip, 0);
    }

    return item;
}

export function changeCollectableScale(item, scale) {
    const size = scale + 0.2;
    item.body.GetFixtureList().GetShape().SetRadius(size);
    item.clip.scaleX = size;
    item.clip.scaleY = size;
}

function removeCollectable(game, item) {
    if(!item.collected) {
        game.sim.destroyList.push(item.body);
    }

    item.toBeRemoved = true;
    item.collected = true;
}

// splice(-1, 1) drops the last entry when it's not there, same as the original
function dropFrom(list, value) {
    list.splice(list.indexOf(value), 1);
}

export function updateCollectable(game, item, elapsed) {
    const level = game.levelManager.currentLevel;
    if(item.timeToCollect) {
        item.elapsedTime += elapsed;
        if(item.elapsedTime >= item.timeToCollect * 1000) {
            expire(game, item, level);
        }

        updateClock(item.clock, elapsed);
    }

    if(item.toBeRemoved) {
        dropFrom(level.timedCollectables, item);
        dropFrom(level.destroyList, item.body);
    }
}

function expire(game, item, level) {
    item.timeToCollect = 0;
    removeCollectable(game, item);
    item.clip.gotoAndStop(2);
    item.clock.clip.visible = false;
    if(item.kind === "key") {
        showKeyExpired(game);
        return;
    }

    level.background.addChild(item.clip);
}

function takeOff(game, item, level) {
    item.clip.visible = false;
    level.collectableLayer.removeChild(item.clip);
    removeCollectable(game, item);
    dropFrom(level.destroyList, item.body);
}

const CONTACT = {
    normal(game, item, level) {
        takeOff(game, item, level);
        level.collectedObjects++;
        const button = game.ui.hudButton;
        if(level.collectedObjects && !button.clip.buttonMode && level.hasHUD) {
            enableHudButton(game);
            createBling(game, button.clip.x, button.clip.y);
            createPoof(game, button.clip.x, button.clip.y);
        }

        createBling(game, item.clip.x, item.clip.y);
        playEffect(game, "PuffleOSingle");
    },

    hard(game, item, level) {
        takeOff(game, item, level);
        level.collectedHardObjects++;
        createBling(game, item.clip.x, item.clip.y);
        playEffect(game, "PuffleOBunch");
    },

    key(game, item, level) {
        takeOff(game, item, level);
        level.isKeyCollected = true;
        createBling(game, item.clip.x, item.clip.y);
        playEffect(game, "DoorUnlock");
        playEffect(game, "DoorOpen");

        const gate = level.gateMC;
        const point = gate.localToGlobal(0, 0);
        gate.play();
        gate.addFrameScript(5, () => {
            createBling(game, point.x, point.y);
        });

        game.sim.destroyList.push(level.gateBody);
    }
};

export function collectableContact(game, item, fixture) {
    if(fixture !== game.puffle.body.GetFixtureList()) {
        return;
    }

    CONTACT[item.kind](game, item, game.levelManager.currentLevel);
}

// CollectableClock: a ring and a shrinking pie drawn with the Graphics api
function createClock(game, seconds) {
    const clip = newEmptyClip(game.scene);
    const circle = newEmptyClip(game.scene);
    const sector = newEmptyClip(game.scene);
    clip.addChild(circle);
    clip.addChild(sector);

    return { clip: clip, circle: circle, sector: sector, durationMS: seconds * 1000, elapsedTime: 0, radius: 30, startAngle: -Math.PI / 2, endAngle: 0 };
}

function updateClock(clock, elapsed) {
    clock.elapsedTime += elapsed;
    const ratio = clock.elapsedTime / clock.durationMS;
    if(ratio > 1) {
        return;
    }

    clock.endAngle = 2 * Math.PI * (1 - ratio) + clock.startAngle;
    drawSweep(clock);
}

function drawSweep(clock) {
    const ring = clock.circle.graphics;
    ring.clear();
    ring.lineStyle(2, 0xffffff);
    ring.drawCircle(0, 0, clock.radius);

    const pie = clock.sector.graphics;
    pie.clear();
    pie.lineStyle(1, 0xffff00, 0.5);
    pie.moveTo(0, -clock.radius);
    pie.beginFill(0xffff00, 0.5);
    drawSegment(pie, clock.startAngle, clock.endAngle, clock.radius, -1);
    pie.lineTo(0, 0);
    pie.endFill();
}

function drawSegment(gfx, start, end, radius, dir) {
    const span = Math.abs(end - start);
    const steps = Math.floor(span / (Math.PI / 4)) + 1;
    const half = dir * span / (2 * steps);
    const ctrl = radius / Math.cos(half);
    let angle = start;
    gfx.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    for(let i = 0; i < steps; i++) {
        const mid = angle + half;
        angle = mid + half;
        gfx.curveTo(Math.cos(mid) * ctrl, Math.sin(mid) * ctrl, Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
}
