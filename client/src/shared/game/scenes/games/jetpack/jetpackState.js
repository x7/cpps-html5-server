import { resolvePath } from "../movie/moviePlayer.js";

export function rootOf(scene, clip, path) {
    const target = resolvePath(clip, path);
    if(target !== root(scene)) {
        return null;
    }

    return scene.gameState;
}

export function resetGameState(scene) {
    scene.gameState = {
        startTime: performance.now(),
        intervals: [],
        stamps: []
    };
}

export function runIntervals(scene) {
    const now = getTimer(scene);
    for(const interval of scene.gameState.intervals) {
        if(now >= interval.next) {
            interval.next = now + interval.delay;
            interval.callback();
        }
    }
}

export function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

export function root(scene) {
    return scene.movie.root;
}

export function named(clip, path) {
    if(clip == null) {
        return null;
    }

    return clip.child(path);
}

export function sendStamp(scene, id) {
    // TODO: stamps are not saved anywhere yet
    scene.gameState.stamps.push(id);
}

export function setInterval(scene, callback, delay) {
    scene.gameState.intervals.push({ callback: callback, delay: delay, next: getTimer(scene) + delay });
}

export function moveBy(clip, x, y) {
    clip.x += x;
    clip.y += y;
}
