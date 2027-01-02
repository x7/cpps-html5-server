import levelData from "../../../gamedata/games/thinice/levels.json";
import { recordEvent } from "../../../minigames/gameRecorder.js";
import { drawBlock, drawPlayer, drawTile, playIgnite, showScreen, toScreen, updateHud } from "./thiniceHelper.js";

const levels = levelData.levels;
const secretArea = levelData.secretArea;
const BAG_LETTERS = "ABCDEFGHIJKLMNOPQR";

export const HIDDEN_POSITION = { x: 3000, y: 3000 };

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

function toPixels(column, row) {
    return { x: 156 + column * 24, y: 60 + row * 24 };
}

export function setTile(scene, row, column, tile) {
    scene.gameState.map[row][column] = tile;
    drawTile(scene, row, column, tile);
}

export function setPlayer(scene, x, y) {
    const game = scene.gameState;
    game.playerX = x;
    game.playerY = y;
    game.targetX = x;
    game.targetY = y;
    drawPlayer(scene);
}

export function setBlock(scene, x, y) {
    const game = scene.gameState;
    game.blockX = x;
    game.blockY = y;
    game.blockTargetX = x;
    game.blockTargetY = y;
    drawBlock(scene);
}

function placeWarp(sprite, warp, visible) {
    const position = toScreen(warp.x, warp.y);
    sprite.setPosition(position.x, position.y);
    sprite.visible = visible;
    sprite.play("thinice_warpNormal_play");
}

function setupWarps(scene, warps) {
    const game = scene.gameState;
    game.warps = [HIDDEN_POSITION, HIDDEN_POSITION];
    if(warps != null) {
        game.warps = [toPixels(warps[0].col, warps[0].row), toPixels(warps[1].col, warps[1].row)];
    }

    game.warpsActive = true;
    placeWarp(scene.warp1, game.warps[0], warps != null);
    placeWarp(scene.warp2, game.warps[1], warps != null);
}

function setupBlock(scene, block) {
    let position = HIDDEN_POSITION;
    if(block != null) {
        position = toPixels(block.col, block.row);
    }

    setBlock(scene, position.x, position.y);
    scene.block.visible = block != null;
    scene.gameState.slideDirection = null;
    scene.gameState.blockWarpActive = true;
}

function readMap(layout) {
    const map = [];
    for(const line of layout) {
        const tiles = [];
        for(const symbol of line) {
            tiles.push(getTile(symbol));
        }

        map.push(tiles);
    }

    return map;
}

function drawMap(scene, map) {
    for(let row = 0; row < map.length; row++) {
        for(let column = 0; column < map[row].length; column++) {
            drawTile(scene, row, column, map[row][column]);
        }
    }
}

export function buildLevel(scene, isNewLevel) {
    const game = scene.gameState;
    const level = levels[game.level - 1];
    if(isNewLevel) {
        game.layout = Math.floor(Math.random() * 2);
        recordEvent("level", game.layout);
    }

    if(game.layout >= level.layouts.length) {
        game.layout = 0;
    }

    game.map = readMap(level.layouts[game.layout]);
    game.goal = level.goal;
    if(game.lastSolved && level.bonusBag != null) {
        game.map[level.bonusBag.row][level.bonusBag.col] = TILES.coinBag;
    }

    setupBlock(scene, level.block);
    setupWarps(scene, level.warps);
    drawMap(scene, game.map);

    setPlayer(scene, game.spawnX, game.spawnY);
    playIgnite(scene);
    game.keys = 0;
    game.melted = 0;
    game.bags = 0;
    game.iceMelted = 0;
    updateHud(scene);
}

function newGameState() {
    return {
        level: 1,
        layout: 0,
        map: null,
        goal: 12,
        score: 0,
        shownScore: 0,
        melted: 0,
        totalMelted: 0,
        iceMelted: 0,
        totalIceMelted: 0,
        bags: 0,
        totalBags: 0,
        solved: 0,
        lastSolved: false,
        solvedPoints: 0,
        tries: 1,
        firstTries: 0,
        firstTryPoints: 0,
        blocksPlaced: new Set(),
        countdown: 1000,
        countdownFrame: 0,
        timeBonus: 0,
        spawnX: 0,
        spawnY: 0,
        playerX: 0,
        playerY: 0,
        targetX: 0,
        targetY: 0,
        tileX: 0,
        tileY: 0,
        blockX: HIDDEN_POSITION.x,
        blockY: HIDDEN_POSITION.y,
        blockTargetX: HIDDEN_POSITION.x,
        blockTargetY: HIDDEN_POSITION.y,
        slideDirection: null,
        warps: [HIDDEN_POSITION, HIDDEN_POSITION],
        warpsActive: true,
        blockWarpActive: true,
        moveCooldown: 0,
        slideCooldown: 0,
        keys: 0,
        sinking: false,
        walls: { up: false, down: false, left: false, right: false },
        blockWalls: { up: false, down: false, left: false, right: false }
    };
}

export function startGame(scene) {
    const spawn = toPixels(14, 10);
    scene.gameState = newGameState();
    scene.gameState.spawnX = spawn.x;
    scene.gameState.spawnY = spawn.y;
    scene.playing = true;
    showScreen(scene, "game");
    buildLevel(scene, true);
}

export function resetLevel(scene) {
    if(scene.gameState.sinking) {
        return;
    }

    recordEvent("reset");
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

function openSecretTile(scene, row, column, symbol) {
    const game = scene.gameState;
    const tile = getSecretTile(symbol, game.solved);
    game.map[row][column] = tile;
    drawTile(scene, row, column, tile === TILES.floor ? TILES.secretDoor : tile);
}

function openSecretLine(scene, lineNumber) {
    const line = secretArea.map[lineNumber];
    for(let position = 0; position < line.length; position++) {
        if(line[position] !== " ") {
            openSecretTile(scene, secretArea.row + lineNumber, secretArea.col + position, line[position]);
        }
    }
}

export function openSecretArea(scene) {
    for(let lineNumber = 0; lineNumber < secretArea.map.length; lineNumber++) {
        openSecretLine(scene, lineNumber);
    }
}

function getTile(symbol) {
    return TILES[levelData.legend[symbol]];
}
