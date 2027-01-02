import levelData from "../../../gamedata/games/thinice/levels.json";
import { DIRECTIONS, drawBlock, drawPlayer, drawTile, playSound, recordMotion, showScreen, smoothMotion, updateArrows, updateHud } from "./thiniceHelper.js";
import { buildLevel, HIDDEN_POSITION, openSecretArea, resetLevel, setBlock, setPlayer, setTile, TILES, UNDER_KEY } from "./thiniceLevel.js";
import { isMember } from "../../../membership/membership.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { recordStep } from "../../../minigames/gameRecorder.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const directionNames = Object.keys(DIRECTIONS);
const FRAME_DURATION = 1000 / 23;
const NON_MEMBER_LAST_LEVEL = 10;
const BAG_STAMPS = { 1: 63, 3: 64, 6: 65, 10: 67, 33: 70 };
const ICE_FOR_STAMP = 480;

const BLOCK_GOALS = {
    13: { x: 276, y: 180 },
    14: { x: 204, y: 372 },
    15: { x: 180, y: 276 },
    16: { x: 372, y: 372 },
    17: { x: 348, y: 84 },
    18: { x: 180, y: 108 },
    19: { x: 324, y: 132 }
};

function getTilePosition(x, y) {
    return { column: Math.floor((x - 156) / 24), row: Math.floor((y - 60) / 24) };
}

function getNeighbor(game, direction) {
    const offset = DIRECTIONS[direction];

    return game.map[game.tileY + offset.y][game.tileX + offset.x];
}

function isBlockInFront(game, direction) {
    const offset = DIRECTIONS[direction];
    const frontX = game.playerX + offset.x * 24;
    const frontY = game.playerY + offset.y * 24;

    return game.blockTargetX === frontX && game.blockTargetY === frontY;
}

function openLock(scene, direction) {
    const game = scene.gameState;
    if(getNeighbor(game, direction) !== TILES.lock || game.keys <= 0) {
        return;
    }

    const offset = DIRECTIONS[direction];
    game.keys--;
    setTile(scene, game.tileY + offset.y, game.tileX + offset.x, TILES.ice);
    playSound(scene, "key", 1);
}

function findBlockWalls(game) {
    if(game.blockX >= HIDDEN_POSITION.x) {
        return;
    }

    const position = getTilePosition(game.blockTargetX, game.blockTargetY);
    for(const direction of directionNames) {
        const offset = DIRECTIONS[direction];
        game.blockWalls[direction] = game.map[position.row + offset.y][position.column + offset.x] >= TILES.wall;
    }
}

function findWalls(scene) {
    const game = scene.gameState;
    const position = getTilePosition(game.playerX, game.playerY);
    game.tileX = position.column;
    game.tileY = position.row;
    game.currentTile = game.map[position.row][position.column];
    findBlockWalls(game);
    for(const direction of directionNames) {
        const isWall = getNeighbor(game, direction) >= TILES.wall;
        const isBlocked = isBlockInFront(game, direction) && game.blockWalls[direction];
        openLock(scene, direction);
        game.walls[direction] = isWall || isBlocked;
    }
}

function getWarpExit(game, x, y) {
    const first = game.warps[0];
    const second = game.warps[1];
    if(first.x === x && first.y === y) {
        return second;
    }

    if(second.x === x && second.y === y) {
        return first;
    }

    return null;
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

function updateWarps(scene) {
    if(!scene.gameState.warpsActive) {
        scene.warp1.visible = false;
        scene.warp2.visible = false;

        return;
    }

    const isNearWarp = directionNames.some((direction) => getNeighbor(scene.gameState, direction) === TILES.warp);
    const animation = isNearWarp ? "thinice_warpCharge_play" : "thinice_warpNormal_play";
    if(scene.warp1.anims.currentAnim.key !== animation) {
        scene.warp1.play(animation);
        scene.warp2.play(animation);
    }
}

function takePickup(scene) {
    const game = scene.gameState;
    const tileUnderKey = UNDER_KEY[game.currentTile];
    if(game.currentTile === TILES.coinBag) {
        setTile(scene, game.tileY, game.tileX, TILES.ice);
        game.bags++;
        trackEarned("bag", 100);
        earnStamp(BAG_STAMPS[game.totalBags + game.bags]);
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
    trackEarned("solved", game.melted);
    game.solved++;
    playSound(scene, "complete", 1);
    if(game.tries === 1) {
        game.firstTryPoints += game.melted;
        trackEarned("firstTry", game.melted);
        game.firstTries++;
    }
}

function addTotals(game) {
    game.totalMelted += game.melted;
    game.totalBags += game.bags;
    game.totalIceMelted += game.iceMelted;
    game.melted = 0;
    game.bags = 0;
    game.iceMelted = 0;
    game.tries = 1;
}

function enterExit(scene) {
    const game = scene.gameState;
    if(game.currentTile !== TILES.exit || game.moveCooldown !== 0) {
        return false;
    }

    scoreLevel(scene);
    addTotals(game);
    const lastLevel = isMember() ? levelData.levels.length : NON_MEMBER_LAST_LEVEL;
    if(game.level === lastLevel) {
        game.timeBonus = game.solved === levelData.levels.length ? game.countdown * 6 : 0;
        trackEarned("time", game.timeBonus);
        game.score = calculateScore(game);
        if(game.solved === levelData.levels.length) {
            earnStamp(71);
        }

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
    const game = scene.gameState;
    const endValues = scene.endValues;
    scene.playing = false;
    endValues.solvedStages.setText(String(game.solved));
    endValues.firstTries.setText(String(game.firstTries));
    endValues.coinBags.setText(String(game.totalBags));
    endValues.iceMelted.setText(String(game.totalIceMelted));
    endValues.timeBonus.setText(String(game.timeBonus));
    endValues.score.setText(String(game.score));
    endValues.coins.setText(String(Math.floor(game.score / 10)));

    const member = isMember();
    endValues.timeBonusLabel.visible = member;
    endValues.timeBonus.visible = member;
    endValues.memberContinue.visible = !member;
    showScreen(scene, "end");
}

function meltCurrentTile(scene) {
    const game = scene.gameState;
    if(game.currentTile === TILES.ice) {
        setTile(scene, game.tileY, game.tileX, TILES.water);
        game.melted++;
        game.iceMelted++;
        trackEarned("tile", 1);
        if(game.totalIceMelted + game.iceMelted === ICE_FOR_STAMP) {
            earnStamp(68);
        }

        playSound(scene, "melt", 0.4);
    }

    if(game.currentTile === TILES.thickIce) {
        setTile(scene, game.tileY, game.tileX, TILES.ice);
        game.melted++;
        trackEarned("tile", 1);
        playSound(scene, "thickIce", 0.6);
    }

    if(getNeighbor(game, "down") === TILES.secretSwitch) {
        openSecretArea(scene);
        earnStamp(66);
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
    game.moveCooldown = 4;
    game.targetX += DIRECTIONS[direction].x * 24;
    game.targetY += DIRECTIONS[direction].y * 24;
}

function stepTowards(current, target) {
    return current + Math.sign(target - current) * 8;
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
    const direction = game.slideDirection;
    if(direction == null || game.slideCooldown !== 0) {
        return;
    }

    if(game.blockWalls[direction]) {
        game.slideDirection = null;
        return;
    }

    game.blockTargetX += DIRECTIONS[direction].x * 24;
    game.blockTargetY += DIRECTIONS[direction].y * 24;
    game.slideCooldown = 3;
}

function moveBlock(scene) {
    const game = scene.gameState;
    const exit = getWarpExit(game, game.blockTargetX, game.blockTargetY);
    if(game.blockWarpActive && exit != null) {
        game.blockWarpActive = false;
        setBlock(scene, exit.x, exit.y);
    }

    slideBlock(game);
    if(game.blockX >= HIDDEN_POSITION.x) {
        return;
    }

    if(game.blockY === game.blockTargetY) {
        game.blockX = stepTowards(game.blockX, game.blockTargetX);
    }

    game.blockY = stepTowards(game.blockY, game.blockTargetY);
    drawBlock(scene);
}

function checkBlockGoal(game) {
    const goal = BLOCK_GOALS[game.level];
    if(goal == null || game.blockX !== goal.x || game.blockY !== goal.y) {
        return;
    }

    game.blocksPlaced.add(game.level);
    if(game.blocksPlaced.size === Object.keys(BLOCK_GOALS).length) {
        earnStamp(69);
    }
}

function calculateScore(game) {
    const bagPoints = (game.bags + game.totalBags) * 100;

    return game.melted + game.totalMelted + game.solvedPoints + bagPoints + game.firstTryPoints + game.timeBonus;
}

function updateScore(game) {
    game.score = calculateScore(game);

    const missing = game.score - game.shownScore;
    if(missing <= 0) {
        game.shownScore = game.score;
        return;
    }

    let step = 1;
    if(missing > 11) {
        step = 11;
    }

    if(missing > 110) {
        step = 110;
    }

    game.shownScore += step;
}

function updateCountdown(game) {
    if(game.countdown <= 0) {
        return;
    }

    game.countdownFrame++;
    if(game.countdownFrame > 24) {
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

    recordStep(directionNames.indexOf(heldDirection));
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
    checkBlockGoal(game);
    updateScore(game);
    updateCountdown(game);
    updateHud(scene);
}

export function updateGame(scene, delta) {
    if(!scene.playing) {
        return;
    }

    scene.unplayedTime += delta;
    for(let i = 0; i < 5 && scene.unplayedTime >= FRAME_DURATION; i++) {
        scene.unplayedTime -= FRAME_DURATION;
        recordMotion(scene);
        if(scene.playing) {
            playFrame(scene);
        }
    }

    smoothMotion(scene, Math.min(scene.unplayedTime / FRAME_DURATION, 1));
}
