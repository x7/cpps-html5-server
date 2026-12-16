import levelData from "../../../gamedata/games/thinice/levels.json";
import { drawBlock, drawPlayer, drawTile, playSound, recordMotion, showScreen, smoothMotion, updateArrows, updateHud } from "./thiniceHelper.js";
import { buildLevel, openSecretArea, resetLevel, setBlock, setPlayer, setTile } from "./thiniceLevel.js";
import { TILES, UNDER_KEY } from "./thiniceTiles.js";

const MOVE_COOLDOWN = 4;
const SLIDE_COOLDOWN = 3;
const BAG_POINTS = 100;
const TIME_POINTS = 6;
const TICKS_PER_COUNTDOWN = 24;
const MAX_FRAMES_PER_UPDATE = 5;

const { rules, board, directions, hiddenPosition } = levelData;
const directionNames = Object.keys(directions);
const FRAME_DURATION = 1000 / rules.frameRate;

function getTilePosition(x, y) {
    return { column: Math.floor((x - board.x) / board.tileSize), row: Math.floor((y - board.y) / board.tileSize) };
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
    const tile = getNeighbor(game, direction);
    if(tile === TILES.lock && game.keys > 0) {
        game.keys--;
        setTile(scene, game.tileY + offset.y, game.tileX + offset.x, TILES.ice);
        playSound(scene, "key", 1);
    }

    return tile >= TILES.wall;
}

function findBlockWalls(game) {
    if(game.blockX >= hiddenPosition.x) {
        return;
    }

    const { column, row } = getTilePosition(game.blockTargetX, game.blockTargetY);
    for(const direction of directionNames) {
        const offset = directions[direction];
        game.blockWalls[direction] = game.map[row + offset.y][column + offset.x] >= TILES.wall;
    }
}

function findWalls(scene) {
    const game = scene.gameState;
    const { column, row } = getTilePosition(game.playerX, game.playerY);
    game.tileX = column;
    game.tileY = row;
    game.currentTile = game.map[row][column];
    findBlockWalls(game);
    for(const direction of directionNames) {
        const isBlocked = isBlockInFront(game, direction) && game.blockWalls[direction];
        game.walls[direction] = isWall(scene, direction) || isBlocked;
    }
}

function getWarpExit({ warps }, x, y) {
    const index = warps.findIndex((warp) => warp.x === x && warp.y === y);

    return index === -1 ? null : warps[1 - index];
}

function enterWarp(scene) {
    const game = scene.gameState;
    const isMoving = game.playerX !== game.targetX || game.playerY !== game.targetY;
    const exit = getWarpExit(game, game.playerX, game.playerY);
    if(!game.warpsActive || game.moveCooldown !== 0 || isMoving || exit == null) {
        return false;
    }

    for(const direction of directionNames) {
        game.walls[direction] = true;
    }

    playSound(scene, "warp", 1);
    game.warpsActive = false;
    setPlayer(scene, exit.x, exit.y);

    return true;
}

function sinkWhenTrapped(scene) {
    const game = scene.gameState;
    const isTrapped = directionNames.every((direction) => game.walls[direction]);
    if(!isTrapped || game.moveCooldown !== 0) {
        return;
    }

    game.sinking = true;
    drawTile(scene, game.tileY, game.tileX, TILES.sinkHole);
    playSound(scene, "sink", 1);
    scene.player.play("thinice_sink_play");
    scene.player.once("animationcomplete", () => {
        game.sinking = false;
        resetLevel(scene);
    });
}

function updateWarps({ gameState, warp1, warp2 }) {
    if(!gameState.warpsActive) {
        warp1.visible = false;
        warp2.visible = false;
        return;
    }

    const isNearWarp = directionNames.some((direction) => getNeighbor(gameState, direction) === TILES.warp);
    const animation = isNearWarp ? "thinice_warpCharge_play" : "thinice_warpNormal_play";
    if(warp1.anims.currentAnim.key !== animation) {
        warp1.play(animation);
        warp2.play(animation);
    }
}

function takePickup(scene) {
    const game = scene.gameState;
    const tileUnderKey = UNDER_KEY[game.currentTile];
    if(game.currentTile === TILES.coinBag) {
        setTile(scene, game.tileY, game.tileX, TILES.ice);
        game.bags++;
        playSound(scene, "coinBag", 1);
    }

    if(tileUnderKey != null) {
        setTile(scene, game.tileY, game.tileX, tileUnderKey);
        game.keys++;
        playSound(scene, "key", 1);
    }
}

function scoreLevel(scene) {
    const game = scene.gameState;
    game.lastSolved = game.melted === game.goal;
    if(!game.lastSolved) {
        return;
    }

    game.solvedPoints += game.melted;
    game.solved++;
    playSound(scene, "complete", 1);
    if(game.tries === 1) {
        game.firstTryPoints += game.melted;
        game.firstTries++;
    }
}

function addTotals(game) {
    game.totalMelted += game.melted;
    game.totalBags += game.bags;
    game.totalIceMelted += game.iceMelted;
    Object.assign(game, { melted: 0, bags: 0, iceMelted: 0, tries: 1 });
}

function enterExit(scene) {
    const game = scene.gameState;
    if(game.currentTile !== TILES.exit || game.moveCooldown !== 0) {
        return false;
    }

    scoreLevel(scene);
    addTotals(game);
    if(game.level === rules.lastLevel) {
        game.timeBonus = game.solved === rules.lastLevel ? game.countdown * TIME_POINTS : 0;
        endGame(scene);

        return true;
    }

    game.spawnX = game.playerX;
    game.spawnY = game.playerY;
    game.level++;
    buildLevel(scene, true);

    return true;
}

function endGame(scene) {
    const { solved, firstTries, totalBags, totalIceMelted, timeBonus, score } = scene.gameState;
    const { endValues } = scene;
    scene.playing = false;
    endValues.solvedStages.setText(String(solved));
    endValues.firstTries.setText(String(firstTries));
    endValues.coinBags.setText(String(totalBags));
    endValues.iceMelted.setText(String(totalIceMelted));
    endValues.timeBonus.setText(String(timeBonus));
    endValues.score.setText(String(score));
    endValues.coins.setText(String(Math.floor(score / 10)));
    showScreen(scene, "end");
}

function meltCurrentTile(scene) {
    const game = scene.gameState;
    if(game.currentTile === TILES.ice) {
        setTile(scene, game.tileY, game.tileX, TILES.water);
        game.melted++;
        game.iceMelted++;
        playSound(scene, "melt", 0.4);
    }

    if(game.currentTile === TILES.thickIce) {
        setTile(scene, game.tileY, game.tileX, TILES.ice);
        game.melted++;
        playSound(scene, "thickIce", 0.6);
    }

    if(getNeighbor(game, "down") === TILES.secretSwitch) {
        openSecretArea(scene);
    }
}

function startMove(scene, direction) {
    const game = scene.gameState;
    if(game.moveCooldown !== 0 || direction == null || game.walls[direction]) {
        return;
    }

    if(isBlockInFront(game, direction)) {
        game.slideDirection = direction;
        playSound(scene, "push", 1);
    }

    meltCurrentTile(scene);
    game.moveCooldown = MOVE_COOLDOWN;
    game.targetX += directions[direction].x * rules.moveSpeed;
    game.targetY += directions[direction].y * rules.moveSpeed;
}

function stepTowards(current, target) {
    return current + Math.sign(target - current) * rules.stepPixels;
}

function movePlayer(scene) {
    const game = scene.gameState;
    if(game.playerY === game.targetY) {
        game.playerX = stepTowards(game.playerX, game.targetX);
    }

    game.playerY = stepTowards(game.playerY, game.targetY);
    drawPlayer(scene);
}

function slideBlock(game) {
    const { slideDirection } = game;
    if(slideDirection == null || game.slideCooldown !== 0) {
        return;
    }

    if(game.blockWalls[slideDirection]) {
        game.slideDirection = null;
        return;
    }

    game.blockTargetX += directions[slideDirection].x * rules.moveSpeed;
    game.blockTargetY += directions[slideDirection].y * rules.moveSpeed;
    game.slideCooldown = SLIDE_COOLDOWN;
}

function moveBlock(scene) {
    const game = scene.gameState;
    const exit = getWarpExit(game, game.blockTargetX, game.blockTargetY);
    if(game.blockWarpActive && exit != null) {
        game.blockWarpActive = false;
        setBlock(scene, exit.x, exit.y);
    }

    slideBlock(game);
    if(game.blockX >= hiddenPosition.x) {
        return;
    }

    if(game.blockY === game.blockTargetY) {
        game.blockX = stepTowards(game.blockX, game.blockTargetX);
    }

    game.blockY = stepTowards(game.blockY, game.blockTargetY);
    drawBlock(scene);
}

function updateScore(game) {
    const bagPoints = (game.bags + game.totalBags) * BAG_POINTS;
    game.score = game.melted + game.totalMelted + game.solvedPoints + bagPoints + game.firstTryPoints + game.timeBonus;

    const missing = game.score - game.shownScore;
    const step = [110, 11].find((limit) => missing > limit) ?? 1;
    game.shownScore = missing > 0 ? game.shownScore + step : game.score;
    updateCountdown(game);
}

function updateCountdown(game) {
    if(game.countdown <= 0) {
        return;
    }

    game.countdownFrame++;
    if(game.countdownFrame > TICKS_PER_COUNTDOWN) {
        game.countdownFrame = 0;
        game.countdown--;
    }
}

function playFrame(scene) {
    const game = scene.gameState;
    const heldDirection = directionNames.find((direction) => scene.cursors[direction].isDown || scene.held[direction]);
    updateArrows(scene, heldDirection);
    if(game.sinking) {
        return;
    }

    findWalls(scene);
    if(enterWarp(scene) || enterExit(scene)) {
        return;
    }

    sinkWhenTrapped(scene);
    if(game.sinking) {
        return;
    }

    updateWarps(scene);
    takePickup(scene);
    startMove(scene, heldDirection);
    game.moveCooldown = Math.max(0, game.moveCooldown - 1);
    game.slideCooldown = Math.max(0, game.slideCooldown - 1);
    movePlayer(scene);
    moveBlock(scene);
    updateScore(game);
    updateHud(scene);
}

export function updateGame(scene, delta) {
    if(!scene.playing) {
        return;
    }

    scene.unplayedTime += delta;
    for(let i = 0; i < MAX_FRAMES_PER_UPDATE && scene.unplayedTime >= FRAME_DURATION; i++) {
        scene.unplayedTime -= FRAME_DURATION;
        recordMotion(scene);
        if(scene.playing) {
            playFrame(scene);
        }
    }

    smoothMotion(scene, Math.min(scene.unplayedTime / FRAME_DURATION, 1));
}
