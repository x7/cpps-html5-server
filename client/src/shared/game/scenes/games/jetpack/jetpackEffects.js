import { random } from "../movie/moviePlayer.js";
import { rootOf, moveBy, named } from "./jetpackGame.js";

export const STAMPS = {
    liftOff: 37,
    jetPack5: 39,
    crash: 40,
    oneUpLeader: 45,
    kerching: 46,
    fuelCommand: 47,
    fuelWings: 48,
    oneUpCaptain: 49,
    acePilot: 50,
    pufflePilot: 202,
    puffleBonus: 203,
    pufflePlus: 204,
    puffleBoost: 205
};

export const FUEL_RANK_STAMPS = {
    1: 38,
    2: 41,
    3: 42,
    4: 43,
    5: 44
};

export function smokeEmitter(clip) {
    clip.stop();
    clip.vars.smokeCounter = 1;
    clip.vars.smokeLimit = 25;
    named(clip, "smoke").duplicate("smoke" + clip.vars.smokeCounter, 16384 + clip.vars.smokeCounter + 100);
    clip.onEnterFrame = () => {
        if(clip.vars.smokeCounter > clip.vars.smokeLimit) {
            return;
        }

        named(clip, "smoke").duplicate("smoke" + clip.vars.smokeCounter, 16384 + clip.vars.smokeCounter + 100);
        clip.vars.smokeCounter++;
    };
}

export function smokeLoad(clip) {
    const vars = clip.vars;
    vars.smokeAlphaLostPerFrame = 5;
    vars.smokeStartAlpha = 50;
    vars.smokeGrowth = 1.1;
    vars.smokeStartFrame = random(3) + 1;
    clip.gotoAndStop(vars.smokeStartFrame);
    clip.alpha = vars.smokeStartAlpha / 100;
    clip.x = 0;
    clip.y = 0;
    vars.smokeParticleSpeed = random(7) + 5;
    vars.smokeVerticalAmount = random(3);
    vars.smokeStartSize = random(40) + 80;
    vars.smokeVert = random(2) === 1;
}

export function smokeMove(clip) {
    const vars = clip.vars;
    clip.angle += 10;
    clip.alpha -= vars.smokeAlphaLostPerFrame / 100;
    clip.y += vars.smokeParticleSpeed;
    clip.scaleX *= vars.smokeGrowth;
    clip.scaleY *= vars.smokeGrowth;
    clip.x += vars.smokeVert ? vars.smokeVerticalAmount : -vars.smokeVerticalAmount;
    if(clip.alpha > 0.001) {
        return;
    }

    clip.alpha = vars.smokeStartAlpha / 100;
    clip.x = 0;
    clip.y = 0;
    clip.scaleX = vars.smokeStartSize / 100;
    clip.scaleY = vars.smokeStartSize / 100;
    vars.smokeStartSize = random(40) + 80;
    vars.smokeVert = random(2) === 1;
}

export function snowBall(clip, x, y, direction, limit) {
    const sign = direction === "-" ? -1 : 1;
    clip.stop();
    clip.vars.yMove = 11;
    clip.vars.xMove = random(11) + 13;
    clip.x = x;
    clip.y = y;
    clip.onEnterFrame = () => {
        clip.x += sign * clip.vars.xMove;
        clip.y += clip.vars.yMove;
        clip.vars.yMove *= 1.1;
        if(clip.y > limit) {
            clip.remove();
        }
    };
}

export function cloudDrift(scene, clip, wrapX) {
    const state = rootOf(scene, clip, "_parent._parent");
    if(state?.cloudMoveX === true) {
        moveBy(clip, -state.cloudSpeed, 0);
    }

    if(state?.cloudMoveY === true) {
        moveBy(clip, 0, -state.yMove * 0.5);
    }

    if(clip.x <= -130) {
        clip.x = wrapX;
    }

    if(clip.y < -100) {
        clip.y = 530;
        return;
    }

    if(clip.y > 550) {
        clip.y = -50;
    }
}
