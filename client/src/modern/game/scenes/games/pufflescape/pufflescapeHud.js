import { newSymbol } from "./pufflescapeClip.js";
import { Timer, playEffect } from "./pufflescapeRuntime.js";
import { glowOn, b2Body, WORLD_RATIO } from "./pufflescapePhysics.js";

const CC = "com.clubpenguin.games.collisioncourse.";

export function createHud(game) {
    const clip = newSymbol(game.scene, "Main", CC + "hud.HUD");

    return { clip: clip, forceArrows: [], externalElements: [], overlay: null, hudMask: null, glowTimerOn: null, glowTimerOff: null, pulseTimer: null };
}

export function initHud(game) {
    const hud = game.hud;
    game.main.addChild(hud.clip);
    hud.clip.mouseEnabled = false;
    hud.clip.mouseChildren = false;
    hud.hudMask = createHudMask(game);

    hud.glowTimerOn = new Timer(game, 16, 30);
    hud.glowTimerOn.addEventListener("timer", () => {
        slowGlowOn(game);
    });

    hud.glowTimerOff = new Timer(game, 16, 60);
    hud.glowTimerOff.addEventListener("timer", () => {
        slowGlowOff(game);
    });

    hud.pulseTimer = new Timer(game, 10000, 0);
    hud.pulseTimer.addEventListener("timer", () => {
        pulseGlow(game);
    });

    hud.pulseTimer.start();
    hideHud(game);
}

export function hudVisible(game) {
    return game.hud.clip.visible;
}

export function addForceArrow(game, body) {
    const arrow = createForceArrow(game, body);
    game.hud.forceArrows.push(arrow);
    body.GetUserData().forceArrow = arrow;
    game.hud.clip.addChild(arrow.clip);
}

export function removeAllForceArrows(game) {
    for(const arrow of game.hud.forceArrows) {
        game.hud.clip.removeChild(arrow.clip);
    }

    game.hud.forceArrows = [];
}

export function updateHud(game) {
    const arrows = game.hud.forceArrows;
    const len = arrows.length;
    for(let i = 0; i < len; i++) {
        updateForceArrow(arrows[i]);
    }
}

export function registerHudElement(game, clip) {
    game.hud.externalElements.push(clip);
    clip.visible = hudVisible(game);
}

export function setHudOverlay(game, clip) {
    game.hud.overlay = clip;
    game.hud.clip.addChild(clip);
}

function pulseGlow(game) {
    const hud = game.hud;
    hud.glowTimerOff.stop();
    hud.glowTimerOn.reset();
    hud.glowTimerOn.start();
}

export function hideHud(game) {
    for(const clip of game.hud.externalElements) {
        clip.visible = false;
    }

    game.hud.clip.visible = false;
}

export function showHud(game) {
    revealMask(game);
    for(const clip of game.hud.externalElements) {
        clip.visible = true;
    }

    game.hud.clip.visible = true;
    pulseGlow(game);
    playEffect(game, "ShowHint");
}

// every 10s the movable pieces pulse, hud or not
function glowDynamicBodies(game, amount) {
    const level = game.levelManager.currentLevel;
    if(level == null) {
        return;
    }

    for(const name in level.complexBodies) {
        const body = level.complexBodies[name];
        if(body.GetUserData() != null && body.GetType() === b2Body.b2_dynamicBody) {
            glowOn(body.GetUserData(), amount);
        }
    }
}

function slowGlowOn(game) {
    const timer = game.hud.glowTimerOn;
    const ratio = timer.currentCount / timer.repeatCount;
    glowDynamicBodies(game, 1.2 * ratio);
    if(ratio === 1) {
        timer.stop();
        game.hud.glowTimerOff.start();
    }
}

function slowGlowOff(game) {
    const timer = game.hud.glowTimerOff;
    const ratio = timer.currentCount / timer.repeatCount;
    glowDynamicBodies(game, 1.2 - 1.2 * ratio);
    if(ratio === 1) {
        timer.stop();
        timer.reset();
    }
}

export function clearHud(game) {
    const hud = game.hud;
    hud.externalElements = [];
    if(hud.overlay != null) {
        hud.clip.removeChild(hud.overlay);
        hud.overlay = null;
    }
}

// HUDMask: a 90 frame wipe that masks the hud and the overlays while it plays
function createHudMask(game) {
    const clip = newSymbol(game.scene, "Main", CC + "hud.HUDMask");
    clip.addFrameScript(89, () => {
        clip.stop();
        for(const el of game.hud.externalElements) {
            el.mask = null;
        }

        game.hud.clip.removeChild(clip);
        game.hud.clip.mask = null;
    });

    clip.stop();

    return clip;
}

function revealMask(game) {
    const hud = game.hud;
    for(const el of hud.externalElements) {
        el.mask = hud.hudMask;
    }

    hud.clip.addChild(hud.hudMask);
    hud.clip.mask = hud.hudMask;
    hud.hudMask.play();
}

// ForceArrow: averaged change in momentum over the last 30 steps
function createForceArrow(game, body) {
    const clip = newSymbol(game.scene, "Main", CC + "physics.ForceArrow");
    const art = clip.getChildByName("art");
    art.scaleX = 0.7;
    art.scaleY = 0.7;

    return { clip: clip, art: art, targetBody: body, history: [], lastVelocity: { x: 0, y: 0 } };
}

export function angleFromVector(x, y) {
    const rad = Math.atan2(y, x) - Math.atan2(0, 1);

    return rad / (Math.PI * 2) * 360;
}

function updateForceArrow(arrow) {
    const body = arrow.targetBody;
    arrow.clip.x = body.GetPosition().x * WORLD_RATIO;
    arrow.clip.y = body.GetPosition().y * WORLD_RATIO;

    const vel = body.GetLinearVelocity();
    const mass = body.GetMass();
    arrow.history.push({ x: (vel.x - arrow.lastVelocity.x) * mass, y: (vel.y - arrow.lastVelocity.y) * mass });
    arrow.lastVelocity = { x: vel.x, y: vel.y };

    let sumX = 0;
    let sumY = 0;
    for(const force of arrow.history) {
        sumX += force.x;
        sumY += force.y;
    }

    const avgX = sumX * (1 / arrow.history.length);
    const avgY = sumY * (1 / arrow.history.length);
    if(arrow.history.length > 30) {
        arrow.history.shift();
    }

    arrow.clip.rotation = angleFromVector(avgX, avgY);
    arrow.art.gotoAndStop(Math.min(Math.floor(Math.hypot(avgX, avgY) * 4), 12));
}
