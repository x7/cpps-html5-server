import { getChild, getX, getY, gotoAndStop, setX, setXScale, setY, setYScale } from "./pufflerescueMovie.js";

const TINT_KEYS = ["tintRed", "tintGreen", "tintBlue"];

export function up(clip, count) {
    let current = clip;
    for(let i = 0; i < count; i++) {
        current = current?.parent;
    }

    return current;
}

export function named(clip, path) {
    if(clip == null) {
        return null;
    }

    return getChild(clip, path);
}

export function moveBy(clip, x, y) {
    setX(clip, getX(clip) + x);
    setY(clip, getY(clip) + y);
}

export function placeAt(clip, x, y) {
    setX(clip, x);
    setY(clip, y);
}

export function scaleTo(clip, value) {
    setXScale(clip, value);
    setYScale(clip, value);
}

export function show(clip, path, frame) {
    gotoAndStop(named(clip, path), frame);
}

export function resetTint(target, light) {
    if(target == null) {
        return;
    }

    target.vars.tintLight = light;
    target.vars.tintLightG = light;
    for(const key of TINT_KEYS) {
        target.vars[key] = 100;
        target.vars[`${key}G`] = 100;
    }

    target.vars.tinting = false;
}

export function state(ctx) {
    return ctx.scene.gameState;
}

export function tileCol(g, x, offset = 0) {
    return Math.floor((x + offset) / g.tileSize);
}
