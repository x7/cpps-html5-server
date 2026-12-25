import { earnStamp } from "../../../minigames/gameStamps.js";
import { fishFlees, grayfishFlees, hazardHit } from "./icefishingFish.js";
import { gameOver } from "./icefishingMenus.js";
import { STAMPS, find, getTimer, mouseY, setText } from "./icefishingGame.js";

const FAST_CATCH_TIME = 300000;
const FAST_CATCH_FISH = 63;

export function catchFish(scene) {
    const state = scene.gameState;
    state.fishCaught++;
    if(state.fishCaught === FAST_CATCH_FISH && getTimer(scene) - state.fishingStart <= FAST_CATCH_TIME) {
        earnStamp(STAMPS.flyFisher);
    }
}

export function updateHook(scene) {
    hookMove(scene);
    if(find(scene, "hook").matrix[5] > 120) {
        hazardHit(scene);
    }
}

export function hookMove(scene) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    const line = find(scene, "line");
    const bottom = 440;
    const mouse = mouseY(scene);
    const top = line.matrix[5] + state.lineExtra;
    hook.y = Math.min(Math.max(mouse, top), bottom);

    if(!state.hookEmpty || hook.isHit !== false) {
        return;
    }

    state.hookCurrPos = mouse;
    if(mouse <= state.icepoint) {
        hook.gotoAndStop(2);
        return;
    }

    hook.gotoAndStop(getHookFrame(state));
    state.hookPrevPos = mouse;
}

function getHookFrame(state) {
    if(state.hookCurrPos < state.hookPrevPos) {
        return 4;
    }

    if(state.hookCurrPos > state.hookPrevPos) {
        return 3;
    }

    return 1;
}

export function lineScale(scene) {
    const state = scene.gameState;
    const line = find(scene, "line");
    const mouse = mouseY(scene);
    const bottom = 440;
    const lineY = line.matrix[5];
    if(lineY < mouse && mouse < bottom) {
        if(state.lineisCut === false || (state.lineisCut === true && mouse < state.cutPoint + lineY)) {
            line.scaleY = (mouse - lineY) / 100;
        }

        return;
    }

    if(mouse >= bottom && !state.lineisCut) {
        line.scaleY = (bottom - lineY) / 100;
        return;
    }

    if(lineY > mouse && !state.lineisCut) {
        line.scaleY = 0;
    }
}

export function lineCut(scene, collider) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    const line = find(scene, "line");
    if(collider.name === "crab1" || collider.name === "crab2") {
        fleeFromHook(scene, hook);
    }

    state.hookisFalling = true;
    const hookFall = find(scene, "hookFall");
    hookFall?.setX(hook.matrix[4]);
    hookFall?.child("mask")?.setY(collider.matrix[5] - mouseY(scene));

    state.lineisCut = true;
    hook.isHit = true;
    hook.visible = false;
    hook?.gotoAndStop("empty");
    line.scaleY = (collider.matrix[5] - line.matrix[5]) / 100;
    state.cutPoint = collider.matrix[5] - line.matrix[5];
}

export function fleeFromHook(scene, hook) {
    if(hook.frame === 5) {
        fishFlees(scene);
    }

    if(hook.frame === 7) {
        grayfishFlees(scene);
    }
}

export function lineMask(scene) {
    const state = scene.gameState;
    const hookFall = find(scene, "hookFall");
    if(state.lineisCut === false && state.hookisFalling === false) {
        hookFall.y = mouseY(scene);
        return;
    }

    if(state.lineisCut === true && hookFall.matrix[5] < 800) {
        hookFall.gotoAndStop(2);
        hookFall.y = hookFall.matrix[5] + 20;

        return;
    }

    if(state.lineisCut === undefined) {
        return;
    }

    hookFall.gotoAndStop(1);
    hookFall.x = 900;
    state.hookisFalling = false;
}

function needWorm(scene) {
    find(scene, "prompt")?.gotoAndStop(2);
}

export function getWorm(scene, extra) {
    const state = scene.gameState;
    const prompt = find(scene, "prompt");
    if(state.lives <= 0 || prompt?.frame !== 2 || mouseY(scene) > state.icepoint + extra) {
        return;
    }

    const hook = find(scene, "hook");
    hook?.gotoAndStop(2);
    prompt?.gotoAndStop(1);
    hook.visible = true;
    hook.isHit = false;
    state.hookEmpty = true;
    loseLife(scene);
    state.lineisCut = false;
}

function loseLife(scene) {
    const state = scene.gameState;
    const hook = find(scene, "hook");
    hook.isHit = false;
    state.hasLostLife = true;
    state.lives--;
    setText(find(scene, "lives_mc"), "lives", String(state.lives));
    hook.visible = true;
}

export function hookEmptied(scene) {
    if(scene.gameState.lives === 0) {
        gameOver(scene);
        return;
    }

    needWorm(scene);
}
