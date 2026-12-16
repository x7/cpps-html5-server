import { isKeyDown } from "../movie/movieGameHelper.js";
import { moveBy, STEPS } from "./pufflerescueClips.js";
import { getInfo, tileIndex } from "./pufflerescueLevel.js";
import { showGlow } from "./pufflerescueScore.js";
import { currentTile, findDistance, holder, playerClip, snapToTile } from "./pufflerescueState.js";
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";

const MOVES = [
    { name: "up", key: UP, ...STEPS.up },
    { name: "down", key: DOWN, ...STEPS.down },
    { name: "left", key: LEFT, ...STEPS.left },
    { name: "right", key: RIGHT, ...STEPS.right }
];

function isSideways(move) {
    return move.x !== 0;
}

function faceMove(game, art, move) {
    if(isSideways(move)) {
        art.scaleX = move.x;
    }

    game.playerDirection = move.name;
}

function trackMoves(game) {
    if(game.levelDone === false) {
        game.movesMade++;
    }
}

function enterGround(scene, move) {
    const game = scene.gameState;
    if(game.launchpadActive === true) {
        return;
    }

    const player = playerClip(scene);
    const art = player.child("art");
    game.playerReady = false;
    moveBy(player, move.x * game.tileSize, move.y * game.tileSize);
    trackMoves(game);
    if(game.playerStyle === "jet") {
        game.hasFlew = true;
    }

    if(move.x !== 1 || game.playerRiding === false) {
        snapToTile(scene);
    }

    faceMove(game, art, move);
    art.gotoAndStop("still");
    art.gotoAndStop("land");
    game.playerRiding = false;
    getInfo(scene, 0, 0, "unstable");
    if(game.gotVar === true) {
        currentTile(scene).child("art").gotoAndStop("crack");
    }

    getInfo(scene, 0, 0, "checkpoint");
    if(game.gotVar === true) {
        landOnCheckpoint(scene);
    }

    currentTile(scene)?.vars.onEnterTile?.();
}

function landOnCheckpoint(scene) {
    const game = scene.gameState;
    if(game.playerStyle === "jet" && !(game.playerPosZ < 110)) {
        return;
    }

    setCheckpoint(scene);
    if(game.playerStyle === "jet") {
        game.hasFlew = false;
    }
}

function setCheckpoint(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    game.checkPointX = Math.floor(player.x / game.tileSize);
    game.checkPointY = Math.floor(player.y / game.tileSize);
    showGlow(scene);
}

export function fallInWater(scene, art) {
    const game = scene.gameState;
    art.gotoAndStop("still");
    art.gotoAndStop("fallwater");
    game.platformPause = true;
    game.playerRiding = false;
}

export function waterCheck(scene) {
    const game = scene.gameState;
    getInfo(scene, 0, 0, "behaves");
    if(game.gotVar !== "water") {
        return;
    }

    getInfo(scene, 0, 0, "occupied");
    if(game.gotVar !== true) {
        game.playerReady = false;
        snapToTile(scene);
        fallInWater(scene, playerClip(scene)?.child("art"));
    }
}

function checkpointCheck(scene) {
    const game = scene.gameState;
    getInfo(scene, 0, 0, "checkpoint");
    if(game.gotVar !== true || !(game.playerPosZ < 110)) {
        return;
    }

    setCheckpoint(scene);
    getInfo(scene, 0, 0, "finishpoint");
    if(game.gotVar === true) {
        currentTile(scene)?.vars.onEnterTile?.();
    }

    game.hasFlew = false;
}

export function readInput(scene) {
    const game = scene.gameState;
    for(const move of MOVES) {
        if(isKeyDown(scene, move.key)) {
            tryMove(scene, move);
            return;
        }
    }

    if(game.thread2N !== 5) {
        return;
    }

    waterCheck(scene);
    if(game.playerStyle === "jet" && game.hasFlew === true) {
        checkpointCheck(scene);
    }
}

function tryMove(scene, move) {
    const game = scene.gameState;
    const player = playerClip(scene);
    getInfo(scene, move.x, move.y, "behaves");
    if(game.playerStyle === "jet" && game.gotVar == null) {
        const away = player.x !== game.homeX * 50 || player.y !== game.homeY * 50;
        if(move.name !== "up" || away) {
            game.gotVar = "ground";
        }
    }

    if(game.gotVar === "ground") {
        enterGround(scene, move);
        return;
    }

    if(game.gotVar === "water") {
        enterWater(scene, move);
        return;
    }

    if(game.playerStyle === "jet") {
        jetBlocked(scene, move);
        return;
    }

    blocked(scene, move);
}

function jetBlocked(scene, move) {
    const game = scene.gameState;
    if(game.gotVar === "wall" && game.playerPosZ >= 110) {
        enterGround(scene, move);
        return;
    }

    const art = playerClip(scene)?.child("art");
    game.playerReady = false;
    faceMove(game, art, move);
    if(isSideways(move)) {
        art?.gotoAndStop("still");
    }

    art?.gotoAndStop("land");
    art?.child("art")?.gotoAndPlay("bump");
}

function blocked(scene, move) {
    const game = scene.gameState;
    const art = playerClip(scene).child("art");
    game.playerReady = false;
    faceMove(game, art, move);
    if(move.name !== "down") {
        art.gotoAndStop("still");
    }

    art.gotoAndStop("land");
    if(game.playerStyle !== "indy" || (isSideways(move) && game.playerRiding !== false)) {
        return;
    }

    getInfo(scene, 0, 0, "behaves");
    if(game.gotVar === "water") {
        art.gotoAndStop("fallwater");
    }
}

function enterWater(scene, move) {
    const game = scene.gameState;
    getInfo(scene, move.x, move.y, "occupied");
    if(isSideways(move) && game.playerRiding === true && game.playerTarget?.vars.solidFloater === false) {
        game.gotVar = false;
    }

    if(game.gotVar === false) {
        jumpIntoWater(scene, move);
        return;
    }

    if(!isSideways(move)) {
        hopVertical(scene, move);
        return;
    }

    hopHorizontal(scene, move);
}

function jumpIntoWater(scene, move) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const art = player.child("art");
    if(!isSideways(move) && game.playerRiding === true && sideStep(scene, move)) {
        return;
    }

    game.playerReady = false;
    moveBy(player, move.x * game.tileSize, move.y * game.tileSize);
    trackMoves(game);
    if(!isSideways(move) || (game.playerStyle !== "skier" && game.playerStyle !== "indy")) {
        snapToTile(scene);
    }

    faceMove(game, art, move);
    fallInWater(scene, art);
}

function sideStep(scene, move) {
    const game = scene.gameState;
    getInfo(scene, -1, move.y, "behaves");
    const left = game.gotVar === "ground";
    getInfo(scene, 1, move.y, "behaves");
    const right = game.gotVar === "ground";
    if(left === right) {
        return false;
    }

    moveBy(playerClip(scene), left ? -game.tileSize : game.tileSize, 0);
    enterGround(scene, move);

    return true;
}

function pickNearerFloe(scene, offsetX, offsetY) {
    const game = scene.gameState;
    const player = playerClip(scene);
    getInfo(scene, offsetX, offsetY, "occupieLine");
    if(game.gotVar !== true) {
        return;
    }

    findDistance(game, player?.x, player?.y, game.playerTarget?.x, game.playerTarget?.y);
    const current = game.Distance;
    getInfo(scene, offsetX, offsetY, "nextoccupee");
    findDistance(game, player?.x, player?.y, game.gotVar?.x, game.gotVar?.y);
    if(game.Distance < current) {
        game.playerTarget = game.gotVar;
    }
}

function stepAlong(scene, distanceX, distanceY) {
    const game = scene.gameState;
    const player = playerClip(scene);
    moveBy(player, distanceX * game.tileSize, distanceY * game.tileSize);
    game.playerTargetOffsetX = player?.x - game.playerTarget?.x;
    game.playerTargetOffsety = player?.y - game.playerTarget?.y;
}

function boardFloe(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    player.setPosition(game.playerTarget.x, game.playerTarget.y);
    trackMoves(game);
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsetY = 0;
    game.playerRiding = true;
}

function hopVertical(scene, move) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const art = player.child("art");
    getInfo(scene, 0, move.y, "occupee");
    let animation = "land";
    const oldMotion = game.playerTarget?.vars.motionX;
    game.playerTarget = game.gotVar;
    const sameFloe = game.playerRiding === true && oldMotion === game.playerTarget?.vars.motionX;
    if(sameFloe) {
        stepAlong(scene, 0, move.y);
        trackMoves(game);
    }

    if(!sameFloe) {
        pickNearerFloe(scene, 0, move.y);
        animation = landingTiming(scene, move);
        boardFloe(scene);
    }

    game.playerReady = false;
    game.playerDirection = move.name;
    art.gotoAndStop("still");
    art.gotoAndStop(animation);
    game.tileBalanced?.child("art")?.gotoAndStop("show");
    game.tileBalanced = undefined;
}

function landingTiming(scene, move) {
    const game = scene.gameState;
    const target = game.playerTarget;
    const leftward = target?.vars.motionX < 0;
    getInfo(scene, leftward ? 1 : -1, move.y, "occupee");
    if(game.gotVar !== target && game.gotVar != null) {
        return "land";
    }

    const gap = playerClip(scene).x - target.x;
    if(target?.vars.solidFloater === true) {
        return "land";
    }

    const names = leftward ? ["landlate", "landearly"] : ["landearly", "landlate"];
    if(gap > 35) {
        return names[0];
    }

    if(gap < -35) {
        return names[1];
    }

    return "land";
}

function hopHorizontal(scene, move) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const art = player?.child("art");
    getInfo(scene, move.x, 0, "occupee");
    const oldMotion = game.playerTarget?.vars.motionY;
    game.playerTarget = game.gotVar;
    const sameFloe = game.playerRiding === true && oldMotion === game.playerTarget?.vars.motionY;
    if(sameFloe) {
        stepAlong(scene, move.x, 0);
        trackMoves(game);
    }

    if(!sameFloe) {
        pickNearerFloe(scene, move.x, 0);
        boardFloe(scene);
    }

    game.playerReady = false;
    faceMove(game, art, move);
    art?.gotoAndStop("still");
    art?.gotoAndStop("land");
}

export function applyGravity(scene) {
    const game = scene.gameState;
    getInfo(scene, 0, 0, "gravity");
    const gravity = game.gotVar ?? "down";
    const sink = () => {
        game.playerMotionZ -= 0.01 + 0.01 * game.carryN;
    };
    const floor = (level) => {
        if(game.playerPosZ < level) {
            game.playerMotionZ = 0;
            game.playerPosZ = level;

            return;
        }

        game.playerMotionZ -= 0.04;
    };
    const rules = {
        down: sink,
        up: () => {
            if(game.playerPosZ < 100) {
                game.playerMotionZ = 0;
                game.playerPosZ = 100;
            }

            game.playerMotionZ += 0.4;
            playerClip(scene)?.child("art.art.penguin.art.art")?.gotoAndStop("neo");
        },
        weakup: () => {
            if(game.playerPosZ < 100) {
                game.playerPosZ += (100 - game.playerPosZ) / 10;
            }

            sink();
        },
        still: () => floor(100),
        cloudwall: () => floor(115)
    };

    rules[gravity]?.();
}

export function forceSide(scene, side) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const stops = side < 0 ? [4, 9] : [4, 12];
    const row = tileIndex(game, player?.y, 0);
    let column = tileIndex(game, player?.x, -2 * side);
    let found = stops.includes(game.partsMap2[row]?.[column]);
    if(!found) {
        column = tileIndex(game, player?.x, -side);
        found = stops.includes(game.partsMap2[row]?.[column]);
    }

    if(!found) {
        return;
    }

    holder(scene)?.child(`environmentUpper.parts.t_${column}_${row}.art`)?.gotoAndStop("bump");
    getInfo(scene, side, 0, "behaves");
    if(game.gotVar !== "water") {
        return;
    }

    getInfo(scene, side, 0, "occupied");
    if(game.gotVar === false) {
        game.playerReady = false;
        moveBy(player, side * game.tileSize, 0);
        snapToTile(scene);
        const art = player?.child("art");
        art?.gotoAndStop("still");
        art?.gotoAndStop("fallwater");
        game.playerRiding = false;

        return;
    }

    getInfo(scene, side, 0, "occupee");
    const oldMotion = game.playerTarget?.vars.motionY;
    game.playerTarget = game.gotVar;
    if(game.playerRiding === true && oldMotion === game.playerTarget?.vars.motionY) {
        stepAlong(scene, side, 0);
        return;
    }

    pickNearerFloe(scene, side, 0);
    player.setPosition(game.playerTarget?.x, game.playerTarget?.y);
    game.playerTargetOffsetX = 0;
    game.playerTargetOffsetY = 0;
    game.playerRiding = true;
}
