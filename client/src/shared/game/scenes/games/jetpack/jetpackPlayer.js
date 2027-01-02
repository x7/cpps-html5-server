import { isKeyDown } from "../movie/movieGameHelper.js";
import { checkHazards, checkLanding, checkTile, hurtPlayer } from "./jetpackCollisions.js";
import { updateHazards, updateTiles } from "./jetpackMap.js";
import { moveBy } from "./jetpackGame.js";
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";
import { STAMPS } from "./jetpackEffects.js";
import { recordStep } from "../../../minigames/gameRecorder.js";
import { earnStamp } from "../../../minigames/gameStamps.js";

function followWithCamera(scene, player) {
    const world = scene.gameState.world;
    const x = player.x - world.halfScreenWidth;
    const y = player.y - world.halfScreenHeight;
    updateTiles(scene, x, y);
    updateHazards(scene, x, y);
}

export function playerEnterFrame(scene, player) {
    const state = scene.gameState;
    const { tileSize } = state.world;
    recordStep([Math.floor(player.x / tileSize), Math.floor(player.y / tileSize)]);
    followWithCamera(scene, player);
    if(state.hitTop === false) {
        state.yMove = state.gravity - state.upSpeed;
        moveBy(player, 0, state.yMove);
    }

    if(state.playerAlive === true) {
        steerPlayer(scene, player);
    }

    clampPlayer(scene, player);
    pickPlayerFrame(scene, player);
    checkTile(scene, player);
    checkFall(scene, player);
    checkHazards(scene, player);
    checkLanding(scene, player);
    updateFlame(scene, player);
    if(state.lives <= 0) {
        crash(scene);
    }

    burnFuel(scene, player);

    const world = state.world;
    state.playerScreenX = player.x + world.clip.x;
    state.playerScreenY = player.y + world.clip.y;
    const interFace = scene.movie.root.child("interFace_mc");
    interFace.child("scoreText").setText(String(state.coins));
    interFace.child("levelText").setText(String(state.levelNum));
}

function steerPlayer(scene, player) {
    const state = scene.gameState;
    state.xSpeed = state.fuelEmpty === true ? player.angle / 10 : player.angle / 4;
    state.totalSpeed = state.xSpeed + state.wind;
    moveBy(player, state.totalSpeed, 0);
    state.cloudSpeed = state.totalSpeed * 0.65;
    throttle(scene);
    turnRight(scene, player);
    turnLeft(scene, player);
    if(player.angle > 0) {
        player.scaleX = 1;
    }

    if(player.angle < 0) {
        player.scaleX = -1;
    }

    if(isKeyDown(scene, DOWN) && state.landed === false && state.hitTop === false && state.hitBottom === false) {
        state.isDiving = true;
        state.sounds.rocket.setVolume(0);

        return;
    }

    state.isDiving = false;
}

function throttle(scene) {
    const state = scene.gameState;
    if(isKeyDown(scene, UP) && state.fuelEmpty === false && state.isDiving === false && state.hitTop === false) {
        state.upSpeed += state.throttleUp;
        state.fuelUse = 0.14;
        state.throttleOn = true;
        state.sounds.rocket.setVolume(45);

        return;
    }

    state.upSpeed -= state.throttleDown;
    state.fuelUse = 0.06;
    state.throttleOn = false;
    state.sounds.rocket.setVolume(20);
}

function turnRight(scene, player) {
    const state = scene.gameState;
    if(isKeyDown(scene, RIGHT) && state.landed === false && state.hitRight === false) {
        player.angle += state.rotationSpeed;
        state.sounds.rocket.setVolume(45);
        state.throttleOn = true;
        if(player.angle >= 50) {
            player.angle = 50;
        }

        return;
    }

    if(state.landed === false) {
        player.angle *= 0.9;
    }
}

function turnLeft(scene, player) {
    const state = scene.gameState;
    if(!isKeyDown(scene, LEFT) || state.landed !== false || state.hitLeft !== false) {
        return;
    }

    player.angle -= state.rotationSpeed;
    state.sounds.rocket.setVolume(45);
    state.throttleOn = true;
    if(player.angle <= -50) {
        player.angle = -50;
    }
}

function clampPlayer(scene, player) {
    const state = scene.gameState;
    const world = state.world;
    state.startGravity = state.isInvulnerable === true ? 3 : 4;
    state.gravity = Math.max(Math.min(state.gravity, state.maxGravity), state.startGravity);
    state.upSpeed = Math.max(Math.min(state.upSpeed, state.maxUp), 0);
    if(player.x > world.width - 25) {
        player.x = world.width - 25;
    }

    if(player.x < 25) {
        player.x = 25;
    }

    if(player.y < 90) {
        player.y = 90;
    }
}

function pickPlayerFrame(scene, player) {
    const state = scene.gameState;
    if(state.landed !== false) {
        return;
    }

    if(player.angle >= 7 || player.angle <= -7) {
        player.gotoAndStop("side");
        return;
    }

    if(isKeyDown(scene, LEFT) || isKeyDown(scene, RIGHT)) {
        player.gotoAndStop("straightOn");
    }
}

function checkFall(scene, player) {
    const state = scene.gameState;
    const world = state.world;
    if(player.y > world.height + 15 && state.fuelEmpty === false) {
        player.y = world.height - 60;
        hurtPlayer(scene);

        return;
    }

    if(player.y > world.height + 250) {
        state.lives -= 1;
        player.child("peng").gotoAndPlay("start");
        player.y = world.height - 240;
        state.fuelTank = 100;
    }
}

function updateFlame(scene, player) {
    const state = scene.gameState;
    const flame = player.child("flame");
    if(state.throttleOn === true) {
        flame.gotoAndStop(2);
    }

    if(state.throttleOn === false) {
        flame.gotoAndStop(1);
    }

    if(state.isEngineOff === true) {
        flame.gotoAndStop(3);
    }
}

function crash(scene) {
    const state = scene.gameState;
    const root = scene.movie.root;
    state.crashScene = pickCrashScene(scene);
    root.gotoAndStop("gameOver");
    root.play();
    state.throttleOn = false;
    state.fuelTank = 0;
}

function pickCrashScene(scene) {
    const state = scene.gameState;
    if(state.levelNum === 1) {
        return state.hasPuffle ? getFirstLevelCrash(state.hazardTileX) : 1;
    }

    if(state.levelNum === 2) {
        return state.hasPuffle ? 5 : 1;
    }

    if(state.levelNum >= 4) {
        return state.hasPuffle ? 9 : 3;
    }

    if(state.hazardTileX === 3) {
        earnStamp(STAMPS.crash);
    }

    if(state.hazardTileX >= 9 && state.hazardTileX < 18) {
        return state.hasPuffle ? 7 : 2;
    }

    return state.hasPuffle ? 6 : 1;
}

function getFirstLevelCrash(hazardTileX) {
    return hazardTileX < 15 ? 4 : 5;
}

function burnFuel(scene, player) {
    const state = scene.gameState;
    const isFalling = state.fuelEmpty === true || state.playerAlive === false && state.landed === false || state.isDiving === true;
    if(isFalling) {
        state.throttleOn = false;
        state.gravity += state.throttleUp;
        state.fuelUse = 0;
        player.child("flame").gotoAndStop(3);
    }

    if(!isFalling && state.landed === false) {
        state.gravity -= state.throttleUp;
    }

    if(state.landed === true && state.playerAlive === false) {
        state.gravity = 0;
    }
}

export function fuelGaugeEnterFrame(scene, gauge) {
    const state = scene.gameState;
    if(state.landed === false) {
        state.fuelTank -= state.fuelUse;
        gauge.child("mask").scaleY = state.fuelTank / 100;
    }

    if(state.fuelTank <= 0) {
        state.fuelEmpty = true;
        state.sounds.rocket.setVolume(0);
        state.fuelTank = 0;
    }

    if(state.fuelTank > 25) {
        state.fuelWarningPlayed = false;
    }

    state.fuelTank = Math.min(state.fuelTank, 100);
    fuelWarnings(scene);
    if(state.fuelTank > 0) {
        state.fuelEmpty = false;
        state.emptyPlayed = false;
    }
}

function fuelWarnings(scene) {
    const state = scene.gameState;
    const messages = scene.movie.root.child("messages");
    if(state.fuelTank <= 25 && state.fuelTank > 0 && state.fuelWarningPlayed === false) {
        messages.gotoAndPlay("fuelLow");
        state.fuelWarningPlayed = true;
        state.sounds.warning.start();
    }

    const player = state.world.clip.child("player_mc");
    if(state.fuelTank <= 0 && state.emptyPlayed === false && player?.y < 550) {
        state.isInvulnerable = false;
        messages.gotoAndPlay("fuelEmpty");
        state.sounds.warning.start();
        state.emptyPlayed = true;
    }
}
