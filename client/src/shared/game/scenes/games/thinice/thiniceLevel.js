import levelData from "../../../gamedata/games/thinice/levels.json";
import { drawBlock, drawPlayer, drawTile, playIgnite, showScreen, toScreen, updateHud } from "./thiniceHelper.js";

const { board, hiddenPosition, levels, secretArea, spawn } = levelData;
const BAG_LETTERS = "ABCDEFGHIJKLMNOPQR";

export const TILES = {
    outside: 1,
    ice: 2,
    floor: 3,
    thickIce: 4,
    exit: 5,
    key: 6,
    coinBag: 7,
    keyOnFloor: 8,
    keyOnThickIce: 9,
    warp: 11,
    sinkHole: 12,
    hiddenPath: 13,
    secretSwitch: 14,
    secretDoor: 15,
    wall: 20,
    lock: 21,
    water: 22
};

export const UNDER_KEY = {
    [TILES.key]: TILES.ice,
    [TILES.keyOnFloor]: TILES.floor,
    [TILES.keyOnThickIce]: TILES.thickIce
};

export const TILE_ANIMATIONS = {
    [TILES.key]: "thinice_tile6_play",
    [TILES.keyOnFloor]: "thinice_tile8_play",
    [TILES.keyOnThickIce]: "thinice_tile9_play",
    [TILES.water]: "thinice_water_play"
};

function toPixels({ col: column, row }) {
    return { x: board.x + column * board.tileSize, y: board.y + row * board.tileSize };
}

export function setTile(scene, row, column, tile) {
    scene.gameState.map[row][column] = tile;
    drawTile(scene, row, column, tile);
}

export function setPlayer(scene, x, y) {
    Object.assign(scene.gameState, { playerX: x, playerY: y, targetX: x, targetY: y });
    drawPlayer(scene);
}

export function setBlock(scene, x, y) {
    Object.assign(scene.gameState, { blockX: x, blockY: y, blockTargetX: x, blockTargetY: y });
    drawBlock(scene);
}

function setupWarps(scene, warps) {
    const game = scene.gameState;
    game.warps = warps?.map(toPixels) ?? [hiddenPosition, hiddenPosition];
    game.warpsActive = true;
    [scene.warp1, scene.warp2].forEach((sprite, index) => {
        const { x, y } = toScreen(game.warps[index].x, game.warps[index].y);
        sprite.setPosition(x, y);
        sprite.visible = warps != null;
        sprite.play("thinice_warpNormal_play");
    });
}

function setupBlock(scene, block) {
    const { x, y } = block == null ? hiddenPosition : toPixels(block);
    setBlock(scene, x, y);
    scene.block.visible = block != null;
    scene.gameState.slideDirection = null;
    scene.gameState.blockWarpActive = true;
}

export function buildLevel(scene, isNewLevel) {
    const game = scene.gameState;
    const level = levels[game.level - 1];
    if(isNewLevel) {
        game.layout = Math.floor(Math.random() * 2);
    }

    if(game.layout >= level.layouts.length) {
        game.layout = 0;
    }

    game.map = level.layouts[game.layout].map((line) => [...line].map(getTile));
    game.goal = level.goal;
    if(game.lastSolved && level.bonusBag != null) {
        game.map[level.bonusBag.row][level.bonusBag.col] = TILES.coinBag;
    }

    setupBlock(scene, level.block);
    setupWarps(scene, level.warps);
    game.map.forEach((tiles, row) => {
        tiles.forEach((tile, column) => drawTile(scene, row, column, tile));
    });

    setPlayer(scene, game.spawnX, game.spawnY);
    playIgnite(scene);
    Object.assign(game, { keys: 0, melted: 0, bags: 0, iceMelted: 0 });
    updateHud(scene);
}

export function startGame(scene) {
    const { x, y } = toPixels(spawn);
    scene.gameState = { ...structuredClone(levelData.startState), spawnX: x, spawnY: y };
    scene.playing = true;
    showScreen(scene, "game");
    buildLevel(scene, true);
}

export function resetLevel(scene) {
    if(scene.gameState.sinking) {
        return;
    }

    scene.gameState.tries++;
    buildLevel(scene, false);
}

function getSecretTile(symbol, solved) {
    const bagNumber = BAG_LETTERS.indexOf(symbol) + 1;
    if(bagNumber === 0) {
        return getTile(symbol);
    }

    return solved >= bagNumber ? TILES.coinBag : TILES.ice;
}

export function openSecretArea(scene) {
    const { map, solved } = scene.gameState;
    secretArea.map.forEach((line, lineNumber) => {
        const row = secretArea.row + lineNumber;
        for(const [position, symbol] of [...line].entries()) {
            const column = secretArea.col + position;
            if(symbol !== " ") {
                map[row][column] = getSecretTile(symbol, solved);
                drawTile(scene, row, column, map[row][column] === TILES.floor ? TILES.secretDoor : map[row][column]);
            }
        }
    });
}

function getTile(symbol) {
    return TILES[levelData.legend[symbol]];
}
