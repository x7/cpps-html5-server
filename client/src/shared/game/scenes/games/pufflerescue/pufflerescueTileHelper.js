const TILE_SIZE = 50;

export const STEPS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};

const TINT_KEYS = ["tintRed", "tintGreen", "tintBlue"];

export function getTilesAround(columns, rows) {
    const tiles = [];
    for(let x = -columns; x <= columns; x++) {
        for(let y = -rows; y <= rows; y++) {
            tiles.push({ x, y });
        }
    }

    return tiles.filter(({ x, y }) => x !== 0 || y !== 0);
}

export function setVars(clip, values) {
    Object.assign(clip.vars, values);
}

export function speedOf(game) {
    return game[`platformSpeed${game.levelN}`];
}

export function tilesOf(context) {
    return context.engine.holder().child("environment.tiles");
}

export function neighbour(clip, column, row) {
    return clip.parent?.child(`t_${column}_${row}`);
}

export function ownCell(game, clip) {
    return [tileCol(game, clip.x, game.tileSize / 2), tileCol(game, clip.y, game.tileSize / 2)];
}

export function onPlayer(context, clip) {
    const player = context.engine.player();

    return player.x - clip.x === 0 && player.y - clip.y === 0;
}

export function distanceToPlayer(context, clip, offset = 0) {
    const player = context.engine.player();
    context.engine.findDistance(clip.x, clip.y, player.x + offset, player.y + offset);

    return state(context).Distance;
}

export function hasNeighbour(context, distanceX, distanceY, name) {
    context.engine.getInfo(distanceX, distanceY, name);

    return state(context).gotVar === true;
}

function pickRes(scale, high, low) {
    if(scale > high) {
        return "high";
    }

    if(scale > low) {
        return "low";
    }

    return "crap";
}

export function swapRes(clip, targets, scale, high, low) {
    const result = pickRes(scale, high, low);
    if(clip.vars.currentRes === result) {
        return;
    }

    for(const target of targets) {
        target?.gotoAndStop(`${result}res`);
    }

    clip.vars.currentRes = result;
}

export function cellCheckpoint(context, clip) {
    const game = state(context);

    return [Math.floor(clip.x / game.tileSize), Math.floor(clip.y / game.tileSize)];
}

export function isOffScreen(clip, visiblePart) {
    const gameplay = up(clip, 3);
    const x = clip.x + gameplay?.x;
    const y = clip.y + gameplay?.y;

    return x < visiblePart - TILE_SIZE || x > 760 - visiblePart || y < visiblePart - TILE_SIZE || y > 480 - visiblePart;
}

export function cullArt(context, clip, visiblePart, visibleFrame = "show") {
    const outside = isOffScreen(clip, visiblePart);
    if(outside && clip.vars.render === true) {
        clip.child("art")?.gotoAndStop("hide");
        clip.vars.render = false;

        return;
    }

    if(!outside && clip.vars.render === false) {
        clip.child("art")?.gotoAndStop(visibleFrame);
        clip.vars.render = true;
    }
}

export function numberOr(value) {
    return Number.isFinite(value) ? value : 0;
}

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
