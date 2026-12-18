import { getSize, random } from "../../../../../shared/game/scenes/games/movie/moviePlayer.js";
import { attachClip, child, playEffect, watchClip } from "./bitsandboltsHelper.js";

export const MAP_WIDTH = 8;
export const MAP_HEIGHT = 9;
export const TILE_SIZE = 45;
export const BOMB = 10;
const COLORS = 7;
const FULL_COLUMN = 9;

function spawnTile(game, column, value) {
    const { board } = game;
    const tile = {
        clip: attachClip(board.fgHolder, "tile", column * TILE_SIZE, -TILE_SIZE),
        x: column * TILE_SIZE,
        y: -TILE_SIZE,
        groundY: -TILE_SIZE,
        motionX: 0,
        motionY: 0,
        motionR: 0,
        diceN: value,
        select: false,
        shakeOffsetX: 0,
        powerN: 0,
        special: false,
        occupying: null,
        thumpUsed: false
    };
    tile.clip.gotoAndStop(value + 1);
    board.tiles.push(tile);

    return tile;
}

export function combineDice(board) {
    const [first, second, third, fourth, fifth, sixth] = board.dice;
    board.diceValue = first + second + third + fourth + fifth + sixth;
}

function rollDie(board) {
    return random(board.blockN) + 1;
}

export function addRow(game) {
    const { board } = game;
    for(let column = 0; column < MAP_WIDTH; column++) {
        const value = rollDie(board);
        const tile = spawnTile(game, column, value);
        if(value === 1) {
            tile.powerN = random(COLORS) + 1;
        }

        board.dice[value]++;
    }

    combineDice(board);
}

export function addTile(game) {
    const { board } = game;
    const column = random(MAP_WIDTH);
    if(getColumnCounts(board)[column] < FULL_COLUMN) {
        const value = rollDie(board);
        spawnTile(game, column, value);
        board.dice[value]++;
    }

    combineDice(board);
}

export function addBombTile(game, powerN) {
    const column = random(MAP_WIDTH);
    if(getColumnCounts(game.board)[column] < FULL_COLUMN) {
        const tile = spawnTile(game, column, BOMB);
        tile.powerN = powerN;
        watchClip(game, tile.clip, () => child(tile.clip, "art")?.gotoAndStop(tile.powerN));
    }

    playEffect(game, "sound7");
}

function getColumnCounts(board) {
    const counts = new Array(MAP_WIDTH).fill(0);
    for(const tile of board.tiles) {
        counts[Math.trunc(tile.x / TILE_SIZE)]++;
    }

    return counts;
}

export function getLowestTile(board) {
    return Math.min(10, ...getColumnCounts(board));
}

export function getHighestTile(board) {
    return Math.max(0, ...getColumnCounts(board));
}

export function setHighlite(tile, label) {
    child(tile.clip, "highlite")?.gotoAndStop(label);
}

export function syncTile(tile) {
    tile.clip.x = tile.x;
    tile.clip.y = tile.y;
}

export function removeTile(board, tile) {
    board.tiles = board.tiles.filter((other) => other !== tile);
    tile.clip.remove();
}

function addEffect(game, holder, name, x, y, onDone) {
    const clip = attachClip(holder, name, x, y);
    watchClip(game, clip, () => {
        clip.remove();
        onDone?.();
    });
}

export function addPop(game, tile, onDone) {
    addEffect(game, game.board.fgHolder, "pop", tile.x, tile.y, onDone);
}

export function popSpecific(game, baseX, baseY, stepX, stepY) {
    const { board } = game;
    const x = baseX + stepX * TILE_SIZE;
    const y = baseY + stepY * TILE_SIZE;
    const hits = board.tiles.filter((tile) => tile.x === x && tile.groundY === y);
    for(const tile of hits) {
        tile.select = true;
        if(tile.diceN === BOMB) {
            tile.special = true;
        }

        const { width, height } = getSize(tile.clip);
        addEffect(game, board.tileHolder, "Explosion", tile.x + width / 2, tile.y + height / 2);
        playEffect(game, "sound5");
        board.tileCount++;
    }

    if(hits.length > 0) {
        board.cameraXMotion += 5;
    }

    board.simonHears = board.simonSays;
}
