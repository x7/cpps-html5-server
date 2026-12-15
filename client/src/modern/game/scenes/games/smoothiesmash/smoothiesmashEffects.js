import { gotoAndStop, random, stop } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { CLOCK_BONUS, SPLASH_PARTICLES } from "./smoothiesmashData.js";
import { addItem, destroyItem, getArt, getDistance, isFinished, playEffect, setMain, setSub, syncItem } from "./smoothiesmashHelper.js";

const POPUP_TIME = 14;
const MAX_JUICE_SCALE = 4;
const CLOCK_RANGE = 80;
const PLAYER_HEIGHT = 150;

function addTyped(game, holder, name, type, data) {
    const item = addItem(game, holder, name, data);
    gotoAndStop(item.clip, type);
    stop(getArt(item.clip, 1));

    return item;
}

// juice

export function splash(game, fruit, getMotionX) {
    for(let i = 0; i < SPLASH_PARTICLES; i++) {
        addTyped(game, game.gameplayHolder, "ParticleMC", fruit.main, {
            type: fruit.main,
            x: fruit.x,
            y: fruit.y,
            motionX: getMotionX(),
            motionY: -random(30) - 10,
            motionZ: (random(20) + 10) / 100,
            popped: false,
            update: updateParticle
        });
    }
}

function updateParticle(game, particle) {
    if(!particle.popped) {
        particle.motionY += 1;
    }

    particle.motionX *= 0.98;
    particle.motionY *= 0.98;
    particle.motionZ *= 0.98;
    particle.x += particle.motionX;
    particle.y += particle.motionY;
    particle.scaleX += particle.motionZ;
    particle.scaleY = particle.scaleX;

    if(particle.popped && isFinished(getArt(particle.clip, 2))) {
        destroyItem(particle);
        return;
    }

    if(!particle.popped && particle.scaleX > MAX_JUICE_SCALE) {
        popParticle(game, particle);
    }

    syncItem(particle);
}

function popParticle(game, particle) {
    Object.assign(particle, { scaleX: MAX_JUICE_SCALE, scaleY: MAX_JUICE_SCALE, motionX: 0, motionY: 0, motionZ: 0, popped: true });
    setMain(particle, "poof");
    addTyped(game, game.foregroundHolder, "SplatMC", particle.type, { x: particle.x, y: particle.y, motionY: 0, update: updateSplat });

    if(particle.x <= -50 || particle.x >= 810 || particle.y <= -50 || particle.y >= 530) {
        return;
    }

    const roll = 2 - random(2);
    playEffect(game, `channel${roll}`, `camSplat${roll}`);
}

function updateSplat(game, splat) {
    splat.motionY = (splat.motionY + 0.1) * 0.9;
    splat.y += splat.motionY;
    if(isFinished(getArt(splat.clip, 2))) {
        destroyItem(splat);
        return;
    }

    syncItem(splat);
}

// combo popups

export function addPopup(game, fruit, type) {
    addTyped(game, game.gameplayHolder, "PopupTextMC", type, {
        x: fruit.x,
        y: fruit.y,
        motionX: game.treadmillSpeed,
        motionY: -6,
        time: 0,
        halts: false,
        update: updatePopup
    });
}

function updatePopup(game, popup) {
    popup.motionY *= 0.98;
    popup.x += popup.motionX;
    popup.y += popup.motionY;
    popup.time++;
    if(popup.time >= POPUP_TIME) {
        destroyItem(popup);
        return;
    }

    syncItem(popup);
}

// clock

export function addClock(game) {
    const clock = addItem(game, game.powerHolder, "PowerupMC", { x: 900, y: 100, motionX: game.treadmillSpeed, collected: false, halts: false, update: updateClock });
    setMain(clock, "clock");
    setSub(clock, "still");
}

function isTouchingClock(clock, player) {
    const bodyY = Math.max(player.y - PLAYER_HEIGHT, Math.min(player.y, clock.y));

    return player.main !== "fall" && getDistance(clock, player.x, bodyY) < CLOCK_RANGE;
}

function updateClock(game, clock) {
    if(!clock.collected && isTouchingClock(clock, game.player)) {
        clock.collected = true;
        clock.motionX = 0;
        game.timeLimit += CLOCK_BONUS;
        playEffect(game, "channel3", "clock");
        setSub(clock, "collect");
    }

    clock.x += clock.motionX;
    if(clock.x < -100 || clock.collected && isFinished(getArt(clock.clip, 3))) {
        destroyItem(clock);
        return;
    }

    syncItem(clock);
}
