
export const STEPS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};

const TINT_KEYS = ["tintRed", "tintGreen", "tintBlue"];

export function up(clip, count) {
    let current = clip;
    for(let i = 0; i < count; i++) {
        current = current?.parent;
    }

    return current;
}

export function moveBy(clip, x, y) {
    clip.x += x;
    clip.y += y;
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

export function state(context) {
    return context.scene.gameState;
}

export function tileCol(game, x, offset = 0) {
    return Math.floor((x + offset) / game.tileSize);
}
