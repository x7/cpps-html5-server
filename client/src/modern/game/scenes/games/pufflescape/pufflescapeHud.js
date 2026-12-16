import { Timer } from "./pufflescapeClock.js";
import { newPart, placePart } from "./pufflescapeParts.js";
import { b2Body, placeOnBody } from "./pufflescapePhysics.js";
import { setSkinGlow } from "./pufflescapeSkin.js";
import { playEffect } from "./pufflescapeSounds.js";

const GLOW_DELAY = 16;
const PULSE_DELAY = 10000;
const PULSE_GLOW = 1.2;
const ARROW_HISTORY = 30;
const ARROW_FRAMES = 12;

export function createHud(game) {
    return {
        clip: newPart(game, "hud.HUD"),
        mask: newPart(game, "hud.HUDMask"),
        elements: [],
        overlay: null,
        forceArrows: [],
        glowTimer: new Timer(game, GLOW_DELAY, 30, () => brightenBodies(game)),
        fadeTimer: new Timer(game, GLOW_DELAY, 60, () => fadeBodies(game)),
        pulseTimer: new Timer(game, PULSE_DELAY, 0, () => pulseBodies(game))
    };
}

export function startHud(game) {
    const { clip, mask, pulseTimer } = game.hud;
    game.main.attachClip(clip);
    clip.mouseEnabled = false;
    clip.mouseChildren = false;
    mask.addFrameScript(90, () => finishReveal(game.hud));
    mask.stop();
    pulseTimer.start();
    hideHud(game);
}

export function hideHud({ hud }) {
    for(const clip of [hud.clip, ...hud.elements]) {
        clip.visible = false;
    }
}

export function showHud(game) {
    const { hud } = game;
    for(const clip of [hud.clip, ...hud.elements]) {
        clip.setMask(hud.mask);
        clip.visible = true;
    }

    hud.clip.attachClip(hud.mask);
    hud.mask.play();
    pulseBodies(game);
    playEffect(game, "ShowHint");
}

function finishReveal({ clip, mask, elements }) {
    mask.stop();
    mask.detach();
    for(const maskedClip of [clip, ...elements]) {
        maskedClip.setMask(null);
    }
}

export function clearHud(game) {
    const { hud } = game;
    hideHud(game);
    for(const arrow of hud.forceArrows) {
        arrow.clip.detach();
    }

    hud.overlay?.detach();
    hud.overlay = null;
    hud.forceArrows = [];
    hud.elements = [];
}

export function registerHudElement(game, clip) {
    game.hud.elements.push(clip);
    clip.visible = game.hud.clip.visible;
}

export function setHudOverlay(game, clip) {
    game.hud.overlay = clip;
    game.hud.clip.attachClip(clip);
}

function pulseBodies({ hud }) {
    hud.fadeTimer.stop();
    hud.glowTimer.restart();
}

function setBodyGlow(game, amount) {
    for(const { body, art } of Object.values(game.currentLevel?.skins ?? {})) {
        if(body.GetType() === b2Body.b2_dynamicBody) {
            setSkinGlow({ art: art }, amount);
        }
    }
}

function brightenBodies(game) {
    const { glowTimer, fadeTimer } = game.hud;
    setBodyGlow(game, PULSE_GLOW * glowTimer.progress);
    if(glowTimer.progress === 1) {
        fadeTimer.start();
    }
}

function fadeBodies(game) {
    const { fadeTimer } = game.hud;
    setBodyGlow(game, PULSE_GLOW - PULSE_GLOW * fadeTimer.progress);
    if(fadeTimer.progress === 1) {
        fadeTimer.reset();
    }
}

export function addForceArrow(game, body) {
    const clip = newPart(game, "physics.ForceArrow");
    const art = clip.getPart("art");
    const arrow = { clip: clip, art: art, body: body, forces: [], lastVelocity: { x: 0, y: 0 } };
    placePart(art, art.x, art.y, 0.7);
    body.GetUserData().forceArrow = arrow;
    game.hud.forceArrows.push(arrow);
    game.hud.clip.attachClip(clip);
}

export function updateHud({ hud }) {
    for(const arrow of hud.forceArrows) {
        updateForceArrow(arrow);
    }
}

function updateForceArrow(arrow) {
    const { clip, art, body, forces, lastVelocity } = arrow;
    const { x, y } = body.GetLinearVelocity();
    const mass = body.GetMass();
    forces.push({ x: (x - lastVelocity.x) * mass, y: (y - lastVelocity.y) * mass });
    arrow.lastVelocity = { x: x, y: y };

    const forceX = forces.reduce((total, force) => total + force.x, 0) / forces.length;
    const forceY = forces.reduce((total, force) => total + force.y, 0) / forces.length;
    if(forces.length > ARROW_HISTORY) {
        forces.shift();
    }

    placeOnBody(clip, body);
    clip.angle = Math.atan2(forceY, forceX) / (Math.PI * 2) * 360;
    art.gotoAndStop(Math.min(Math.floor(Math.hypot(forceX, forceY) * 4), ARROW_FRAMES));
}
