import { isKeyDown } from "../movie/movieGameHelper.js";
import { checkHazards, checkLanding, checkTile, hurtPlayer } from "./jetpackCollisions.js";
import { updateMap, updateMap2 } from "./jetpackMap.js";
import { moveBy, named, root, sendStamp } from "./jetpackState.js";
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";
import { STAMPS } from "./jetpackStamps.js";

const FIRST_LEVEL_HALFWAY_TILE = 15;
const FOREST_TILE = 3;
const MIDDLE_START_TILE = 9;
const MIDDLE_END_TILE = 18;

function movePlayer(scene) {
    const game = scene.gameState.myGame;
    const player = named(game.mc, "player_mc");
    const x = player.x - game.halfScreenx;
    const y = player.y - game.halfScreeny;
    updateMap(scene, x, y);
    updateMap2(scene, x, y);
}

export function playerEnterFrame(scene, player) {
    const state = scene.gameState;
    movePlayer(scene);
    if(state.block === false && state.hitTop === false) {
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

    const game = state.myGame;
    state.locationX = player.x + game.mc.x;
    state.locationY = player.y + game.mc.y;
    const interFace = named(root(scene), "interFace_mc");
    named(interFace, "scoreText").setText(String(state.coins));
    named(interFace, "levelText").setText(String(state.levelNum));
}

function steerPlayer(scene, player) {
    const state = scene.gameState;
    const rotation = player.angle;
    state.xSpeed = state.fuelEmpty === true ? rotation / 10 : rotation / 4;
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
        state.downKey = true;
        state.trottleOff = true;
        state.rocket_sfx.setVolume(0);

        return;
    }

    state.trottleOff = false;
    state.downKey = false;
}

function throttle(scene) {
    const state = scene.gameState;
    if(isKeyDown(scene, UP) && state.fuelEmpty === false && state.downKey === false && state.hitTop === false) {
        state.upSpeed += state.throttleUp;
        state.fuelUse = 0.14;
        state.throttleOn = true;
        state.rocket_sfx.setVolume(45);

        return;
    }

    state.upSpeed -= state.throttleDown;
    state.fuelUse = 0.06;
    state.throttleOn = false;
    state.rocket_sfx.setVolume(20);
}

function turnRight(scene, player) {
    const state = scene.gameState;
    if(isKeyDown(scene, RIGHT) && state.landed === false && state.hitRight === false) {
        player.angle += state.rotationSpeed;
        state.rocket_sfx.setVolume(45);
        state.throttleOn = true;
        if(player.angle >= 50) {
            player.angle = 50;
        }

        return;
    }

    if(state.landed === false) {
        player.angle *= 0.9;
        state.playerMove = false;
    }
}

function turnLeft(scene, player) {
    const state = scene.gameState;
    if(!isKeyDown(scene, LEFT) || state.landed !== false || state.hitLeft !== false) {
        return;
    }

    player.angle -= state.rotationSpeed;
    state.playerMove = true;
    state.rocket_sfx.setVolume(45);
    state.throttleOn = true;
    if(player.angle <= -50) {
        player.angle = -50;
    }
}

function clampPlayer(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    state.startGravity = state.invisible === true ? 3 : 4;
    if(state.invisible !== true) {
        state.block = false;
    }

    state.gravity = Math.max(Math.min(state.gravity, state.maxGravity), state.startGravity);
    state.upSpeed = Math.max(Math.min(state.upSpeed, state.maxUp), 0);
    if(player.x > game.mapx - 25) {
        player.x = game.mapx - 25;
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
    const rotation = player.angle;
    if(state.landed !== false) {
        return;
    }

    if(rotation >= 7 || rotation <= -7) {
        player.gotoAndStop("side");
        return;
    }

    if(isKeyDown(scene, LEFT) || isKeyDown(scene, RIGHT)) {
        player.gotoAndStop("straightOn");
    }
}

function checkFall(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    if(player.y > game.mapy + 15 && state.fuelEmpty === false) {
        player.y = game.mapy - 60;
        hurtPlayer(scene);

        return;
    }

    if(player.y > game.mapy + 250) {
        state.lives -= 1;
        named(player, "peng").gotoAndPlay("start");
        player.y = game.mapy - 240;
        state.fuelTank = 100;
    }
}

function updateFlame(scene, player) {
    const state = scene.gameState;
    const flame = named(player, "flame");
    if(state.throttleOn === true) {
        flame.gotoAndStop(2);
    }

    if(state.throttleOn === false) {
        flame.gotoAndStop(1);
    }

    if(state.throttleOff === true) {
        flame.gotoAndStop(3);
    }
}

function crash(scene) {
    const state = scene.gameState;
    const rootClip = root(scene);
    state.gameOver = pickCrash(scene);
    rootClip.gotoAndStop("gameOver");
    rootClip.play();
    state.throttleOn = false;
    state.fuelTank = 0;
}

function pickCrash(scene) {
    const { levelNum, hazardTileX, hasPuffle } = scene.gameState;
    if(levelNum === 1) {
        return hasPuffle ? getFirstLevelCrash(hazardTileX) : 1;
    }

    if(levelNum === 2) {
        return hasPuffle ? 5 : 1;
    }

    if(levelNum >= 4) {
        return hasPuffle ? 9 : 3;
    }

    if(hazardTileX === FOREST_TILE) {
        sendStamp(scene, STAMPS.crash);
    }

    if(hazardTileX >= MIDDLE_START_TILE && hazardTileX < MIDDLE_END_TILE) {
        return hasPuffle ? 7 : 2;
    }

    return hasPuffle ? 6 : 1;
}

function getFirstLevelCrash(hazardTileX) {
    return hazardTileX < FIRST_LEVEL_HALFWAY_TILE ? 4 : 5;
}

function burnFuel(scene, player) {
    const state = scene.gameState;
    const falling = state.fuelEmpty === true || state.playerAlive === false && state.landed === false || state.trottleOff === true;
    if(falling) {
        state.throttleOn = false;
        state.gravity += state.throttleUp;
        state.fuelUse = 0;
        named(player, "flame").gotoAndStop(3);
    }

    if(!falling && state.landed === false) {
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
        named(gauge, "mask").scaleY = state.fuelTank / 100;
    }

    if(state.fuelTank <= 0) {
        state.fuelEmpty = true;
        state.rocket_sfx.setVolume(0);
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
    const messages = named(root(scene), "messages");
    if(state.fuelTank <= 25 && state.fuelTank > 0 && state.fuelWarningPlayed === false) {
        messages.gotoAndPlay("fuelLow");
        state.fuelWarningPlayed = true;
        state.warning_sfx.start();
    }

    const player = named(state.myGame.mc, "player_mc");
    if(state.fuelTank <= 0 && state.emptyPlayed === false && player?.y < 550) {
        state.invisible = false;
        messages.gotoAndPlay("fuelEmpty");
        state.warning_sfx.start();
        state.emptyPlayed = true;
    }
}
