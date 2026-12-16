import { getLocaleText } from "../movie/moviePlayer.js";

export function resetGameState(scene) {
    scene.gameState = {
        engine: null,
        startTime: performance.now(),
        grayFishMode: false,
        gameRunning: undefined,
        levelBlock: undefined,
        fishCaught: undefined,
        finished: false
    };
}

export function fillText(textId, values) {
    return values.reduce((text, value, i) => text.replace(`%${i}`, value), getLocaleText(textId));
}

export function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

export function find(scene, path) {
    return scene.gameState.engine.child(path);
}

export function mouseY(scene) {
    return scene.gameState.engine.mouse.y;
}

export function hide(clip, path) {
    const target = clip.child(path);
    if(target != null) {
        target.visible = false;
    }
}

export function setText(clip, path, text) {
    const target = clip.child(path);
    if(target != null) {
        target.text = text;
    }
}

export function yOffset(amount) {
    return Math.random() * amount;
}

export function distance(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
}
