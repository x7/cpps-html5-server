import levelData from '../../../gamedata/games/thinice/levels.json';
import { drawTile, meltTile, placeBlock, placePlayer, playIgnite, playSound, showScreen, toScreen, updateArrows, updateHud } from './thiniceHelper.js';

const rules = levelData.rules;
const board = levelData.board;
const directions = levelData.directions;
const hidden = levelData.hiddenPosition;

function getTileX(x) {
    return Math.floor((x - board.x) / board.tileSize);
}

function getTileY(y) {
    return Math.floor((y - board.y) / board.tileSize);
}

function getPixelX(col) {
    return board.x + col * board.tileSize;
}

function getPixelY(row) {
    return board.y + row * board.tileSize;
}

function setTile(scene, row, col, value) {
    scene.gameState.map[row][col] = value;
    drawTile(scene, row, col, value);
}

function setPlayer(scene, x, y) {
    const game = scene.gameState;
    game.playerX = x;
    game.playerY = y;
    game.targetX = x;
    game.targetY = y;
    placePlayer(scene, x, y);
}

function setBlock(scene, x, y) {
    const game = scene.gameState;
    game.blockX = x;
    game.blockY = y;
    game.blockTargetX = x;
    game.blockTargetY = y;
    placeBlock(scene, x, y);
}

function setupWarps(scene, warps) {
    const game = scene.gameState;
    game.warps = [[hidden.x, hidden.y], [hidden.x, hidden.y]];
    game.warpsActive = true;

    if(warps != null) {
        game.warps = [];
        for(const warp of warps) {
            game.warps.push([getPixelX(warp.col), getPixelY(warp.row)]);
        }
    }

    const warpSprites = [scene.warp1, scene.warp2];
    for(let i = 0; i < warpSprites.length; i++) {
        const position = toScreen(game.warps[i][0], game.warps[i][1]);
        warpSprites[i].setPosition(position.x, position.y);
        warpSprites[i].visible = warps != null;
        warpSprites[i].play("thinice_warpNormal_play");
    }
}

function parseLayout(layout) {
    const map = [];
    for(const line of layout) {
        const row = [];
        for(const symbol of line) {
            row.push(levelData.legend[symbol]);
        }

        map.push(row);
    }

    return map;
}

export function buildLevel(scene, reroll) {
    const game = scene.gameState;
    const level = levelData.levels[game.level - 1];

    if(reroll) {
        game.layout = Math.floor(Math.random() * 2);
    }

    if(game.layout >= level.layouts.length) {
        game.layout = 0;
    }

    game.map = parseLayout(level.layouts[game.layout]);
    game.goal = level.goal;

    if(game.lastSolved && level.bonusBag != null) {
        game.map[level.bonusBag.row][level.bonusBag.col] = 7;
    }

    setBlock(scene, hidden.x, hidden.y);
    scene.block.visible = level.block != null;
    game.slideDirection = null;

    if(level.block != null) {
        setBlock(scene, getPixelX(level.block.col), getPixelY(level.block.row));
    }

    setupWarps(scene, level.warps);

    for(let row = 0; row < game.map.length; row++) {
        for(let col = 0; col < game.map[row].length; col++) {
            drawTile(scene, row, col, game.map[row][col]);
        }
    }

    setPlayer(scene, game.spawnX, game.spawnY);
    playIgnite(scene);

    game.keys = 0;
    game.blockWarpActive = true;
    game.melted = 0;
    game.bags = 0;
    game.iceMelted = 0;
    updateHud(scene);
}

export function startGame(scene) {
    const game = structuredClone(levelData.startState);
    game.spawnX = getPixelX(levelData.spawn.col);
    game.spawnY = getPixelY(levelData.spawn.row);
    scene.gameState = game;
    scene.playing = true;
    showScreen(scene, "game");
    buildLevel(scene, true);
}

export function resetLevel(scene) {
    if(scene.gameState.sinking) {
        return;
    }

    scene.gameState.tries += 1;
    buildLevel(scene, false);
}

function secretArea(scene) {
    const game = scene.gameState;
    for(const entry of levelData.secretArea) {
        let value = levelData.legend[entry.tile];
        if(entry.bagAfterSolved != null && game.solved >= entry.bagAfterSolved) {
            value = 7;
        }

        game.map[entry.row][entry.col] = value;
        drawTile(scene, entry.row, entry.col, entry.frame ?? value);
    }
}

function getNeighbor(game, direction) {
    const offset = directions[direction];

    return game.map[game.tileY + offset.y][game.tileX + offset.x];
}

function isBlockInFront(game, direction) {
    const offset = directions[direction];
    const frontX = game.playerX + offset.x * rules.moveSpeed;
    const frontY = game.playerY + offset.y * rules.moveSpeed;

    return game.blockTargetX === frontX && game.blockTargetY === frontY;
}

function isWall(scene, direction) {
    const game = scene.gameState;
    const offset = directions[direction];
    const row = game.tileY + offset.y;
    const col = game.tileX + offset.x;
    const value = game.map[row][col];

    if(value === 21 && game.keys > 0) {
        game.keys -= 1;
        setTile(scene, row, col, 2);
        playSound(scene, "key", 1);
    }

    return value >= 20;
}

function computeBlockWalls(game) {
    if(game.blockX >= hidden.x) {
        return;
    }

    const tileX = getTileX(game.blockTargetX);
    const tileY = getTileY(game.blockTargetY);
    for(const direction of Object.keys(directions)) {
        const offset = directions[direction];
        game.blockWalls[direction] = game.map[tileY + offset.y][tileX + offset.x] >= 20;
    }
}

function computeWalls(scene) {
    const game = scene.gameState;
    game.tileX = getTileX(game.playerX);
    game.tileY = getTileY(game.playerY);
    game.currentTile = game.map[game.tileY][game.tileX];

    computeBlockWalls(game);

    for(const direction of Object.keys(directions)) {
        const blocked = isBlockInFront(game, direction) && game.blockWalls[direction];
        game.walls[direction] = isWall(scene, direction) || blocked;
    }
}

function getWarpExit(game, x, y) {
    for(let i = 0; i < game.warps.length; i++) {
        const warp = game.warps[i];
        if(warp[0] === x && warp[1] === y) {
            return game.warps[1 - i];
        }
    }

    return null;
}

function handleWarpTeleport(scene) {
    const game = scene.gameState;
    const moving = game.playerX !== game.targetX || game.playerY !== game.targetY;
    if(!game.warpsActive || game.moveCooldown !== 0 || moving) {
        return false;
    }

    const exit = getWarpExit(game, game.playerX, game.playerY);
    if(exit == null) {
        return false;
    }

    playSound(scene, "warp", 1);
    for(const direction of Object.keys(directions)) {
        game.walls[direction] = true;
    }

    game.warpsActive = false;
    setPlayer(scene, exit[0], exit[1]);

    return true;
}

function isTrapped(game) {
    for(const direction of Object.keys(directions)) {
        if(!game.walls[direction]) {
            return false;
        }
    }

    return game.moveCooldown === 0;
}

function handleStuck(scene) {
    const game = scene.gameState;
    if(!isTrapped(game)) {
        return;
    }

    game.sinking = true;
    drawTile(scene, game.tileY, game.tileX, 12);
    playSound(scene, "sink", 1);

    scene.player.play("thinice_sink_play");
    scene.player.once("animationcomplete", () => {
        game.sinking = false;
        resetLevel(scene);
    });
}

function isNearLock(game) {
    for(const direction of Object.keys(directions)) {
        if(getNeighbor(game, direction) === 11) {
            return true;
        }
    }

    return false;
}

function getWarpAnimation(game) {
    if(isNearLock(game)) {
        return "thinice_warpCharge_play";
    }

    return "thinice_warpNormal_play";
}

function updateWarpVisual(scene) {
    const game = scene.gameState;
    if(!game.warpsActive) {
        scene.warp1.visible = false;
        scene.warp2.visible = false;
        return;
    }

    const animation = getWarpAnimation(game);
    if(scene.warp1.anims.currentAnim.key !== animation) {
        scene.warp1.play(animation);
        scene.warp2.play(animation);
    }
}

function handlePickup(scene) {
    const game = scene.gameState;
    if(game.currentTile === 7) {
        setTile(scene, game.tileY, game.tileX, 2);
        game.bags += 1;
        playSound(scene, "coinBag", 1);
        return;
    }

    const keyTile = levelData.keyPickups[game.currentTile];
    if(keyTile == null) {
        return;
    }

    setTile(scene, game.tileY, game.tileX, keyTile);
    game.keys += 1;
    playSound(scene, "key", 1);
}

function solveStage(scene) {
    const game = scene.gameState;
    if(game.melted !== game.goal) {
        game.lastSolved = false;
        return;
    }

    game.solvedPoints += game.melted;
    game.solved += 1;
    game.lastSolved = true;
    playSound(scene, "complete", 1);

    if(game.tries === 1) {
        game.firstTryPoints += game.melted;
        game.firstTries += 1;
    }
}

function carryTotals(game) {
    game.totalMelted += game.melted;
    game.totalBags += game.bags;
    game.totalIceMelted += game.iceMelted;
    game.melted = 0;
    game.bags = 0;
    game.iceMelted = 0;
    game.tries = 1;
}

function handleExit(scene) {
    const game = scene.gameState;
    if(game.currentTile !== 5 || game.moveCooldown !== 0) {
        return false;
    }

    solveStage(scene);

    if(game.level === rules.lastLevel) {
        if(game.solved === rules.lastLevel) {
            game.timeBonus = game.countdown * 6;
        }

        carryTotals(game);
        endGame(scene);

        return true;
    }

    game.spawnX = game.playerX;
    game.spawnY = game.playerY;
    carryTotals(game);
    game.level += 1;
    buildLevel(scene, true);

    return true;
}

function changeTile(scene) {
    const game = scene.gameState;
    if(game.currentTile === 2) {
        game.map[game.tileY][game.tileX] = 22;
        meltTile(scene, game.tileY, game.tileX);
        game.melted += 1;
        game.iceMelted += 1;
    }

    if(game.currentTile === 4) {
        setTile(scene, game.tileY, game.tileX, 2);
        game.melted += 1;
        playSound(scene, "thickIce", 0.6);
    }

    if(getNeighbor(game, "down") === 14) {
        secretArea(scene);
    }

    game.moveCooldown = 4;
}

function getHeldDirection(scene) {
    for(const direction of Object.keys(directions)) {
        if(scene.cursors[direction].isDown || scene.held[direction]) {
            return direction;
        }
    }

    return null;
}

function handleInput(scene) {
    const game = scene.gameState;
    const direction = getHeldDirection(scene);
    if(game.moveCooldown !== 0 || direction == null || game.walls[direction]) {
        return;
    }

    if(isBlockInFront(game, direction)) {
        game.slideDirection = direction;
        playSound(scene, "push", 1);
    }

    changeTile(scene);

    const offset = directions[direction];
    game.targetX += offset.x * rules.moveSpeed;
    game.targetY += offset.y * rules.moveSpeed;
}

function approach(current, target) {
    if(current < target) {
        return current + rules.stepPixels;
    }

    if(current > target) {
        return current - rules.stepPixels;
    }

    return current;
}

function movePlayer(scene) {
    const game = scene.gameState;
    if(game.playerY !== game.targetY) {
        game.playerY = approach(game.playerY, game.targetY);
        placePlayer(scene, game.playerX, game.playerY);
        return;
    }

    game.playerX = approach(game.playerX, game.targetX);
    placePlayer(scene, game.playerX, game.playerY);
}

function slideBlock(game) {
    if(game.slideDirection == null || game.slideCooldown !== 0) {
        return;
    }

    if(game.blockWalls[game.slideDirection]) {
        game.slideDirection = null;
        return;
    }

    const offset = directions[game.slideDirection];
    game.blockTargetX += offset.x * rules.moveSpeed;
    game.blockTargetY += offset.y * rules.moveSpeed;
    game.slideCooldown = 3;
}

function moveBlock(scene) {
    const game = scene.gameState;
    const exit = getWarpExit(game, game.blockTargetX, game.blockTargetY);
    if(game.blockWarpActive && exit != null) {
        game.blockWarpActive = false;
        setBlock(scene, exit[0], exit[1]);
    }

    slideBlock(game);

    if(game.blockX >= hidden.x) {
        return;
    }

    if(game.blockY !== game.blockTargetY) {
        game.blockY = approach(game.blockY, game.blockTargetY);
        placeBlock(scene, game.blockX, game.blockY);
        return;
    }

    game.blockX = approach(game.blockX, game.blockTargetX);
    placeBlock(scene, game.blockX, game.blockY);
}

function getScoreStep(gap) {
    if(gap > 110) {
        return 110;
    }

    if(gap > 11) {
        return 11;
    }

    return 1;
}

function updateScore(game) {
    const bags = game.bags + game.totalBags;
    game.score = game.melted + game.totalMelted + game.solvedPoints + bags * 100 + game.firstTryPoints + game.timeBonus;

    const gap = game.score - game.shownScore;
    if(gap > 0) {
        game.shownScore += getScoreStep(gap);
    }

    if(gap < 0) {
        game.shownScore = game.score;
    }

    if(game.countdown <= 0) {
        return;
    }

    game.countdownFrame += 1;
    if(game.countdownFrame > 24) {
        game.countdownFrame = 0;
        game.countdown -= 1;
    }
}

export function endGame(scene) {
    const game = scene.gameState;
    scene.playing = false;

    scene.endValues.solvedStages.setText(String(game.solved));
    scene.endValues.firstTries.setText(String(game.firstTries));
    scene.endValues.coinBags.setText(String(game.totalBags));
    scene.endValues.iceMelted.setText(String(game.totalIceMelted));
    scene.endValues.timeBonus.setText(String(game.timeBonus));
    scene.endValues.score.setText(String(game.score));
    scene.endValues.coins.setText(String(Math.floor(game.score / 10)));

    showScreen(scene, "end");
}

export function tick(scene) {
    if(!scene.playing) {
        return;
    }

    updateArrows(scene, getHeldDirection(scene));

    const game = scene.gameState;
    if(game.sinking) {
        return;
    }

    computeWalls(scene);

    if(handleWarpTeleport(scene) || handleExit(scene)) {
        return;
    }

    handleStuck(scene);

    if(game.sinking) {
        return;
    }

    updateWarpVisual(scene);
    handlePickup(scene);
    handleInput(scene);

    if(game.moveCooldown > 0) {
        game.moveCooldown -= 1;
    }

    if(game.slideCooldown > 0) {
        game.slideCooldown -= 1;
    }

    movePlayer(scene);
    moveBlock(scene);
    updateScore(game);
    updateHud(scene);
}
