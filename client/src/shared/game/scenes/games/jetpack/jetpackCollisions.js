import { hitTest, hitTestPoint } from "../movie/moviePlayer.js";
import { getTimer, moveBy } from "./jetpackGame.js";
import { FUEL_RANK_STAMPS, STAMPS } from "./jetpackEffects.js";
import { canCollect, getCollectedTile, getWind, TILES } from "./jetpackMap.js";
import { recordEvent } from "../../../minigames/gameRecorder.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

export function cellAt(scene, row, column) {
    return scene.gameState.world.tiles[row]?.[column];
}

export function getTileClip(scene, row, column) {
    return scene.gameState.world.clip.child("tiles_mc")?.child(`t_${row}_${column}`);
}

export function checkTile(scene, player) {
    const state = scene.gameState;
    const world = state.world;
    const column = Math.floor(player.x / world.tileSize);
    const row = Math.floor(player.y / world.tileSize);
    const tile = cellAt(scene, row, column)?.tile;
    const tileClip = getTileClip(scene, row, column);
    state.wind = getWind(tile);
    if(tile === TILES.empty && tileClip != null) {
        state.safeX = tileClip.x + 40;
        state.safeY = tileClip.y + 40;
    }

    if(!(tile > TILES.empty) || tileClip == null || !hitTest(player.child("hit"), tileClip.child("art"))) {
        return;
    }

    collectPickup(scene, tile, row, column, tileClip, false);
    if(tile === TILES.ledge) {
        moveBy(player, 0, -3);
        state.gravity = 0;
    }

    if(tile >= TILES.firstDanger) {
        hurtPlayer(scene);
        state.smallHit = true;
    }
}

export function collectPickup(scene, tile, row, column, tileClip, byPuffle) {
    const state = scene.gameState;
    if(!canCollect(tile)) {
        return;
    }

    recordEvent("pickup", row, column);
    tileClip?.gotoAndStop(getCollectedTile(tile));
    cellAt(scene, row, column).tile = getCollectedTile(tile);
    if(tile === TILES.fuel) {
        collectFuel(scene, byPuffle ? STAMPS.puffleBoost : STAMPS.fuelWings);
        return;
    }

    if(tile === TILES.life) {
        collectLife(scene);
        return;
    }

    const amount = tile === TILES.bigCoin ? 10 : 1;
    const earnsStamp = byPuffle ? isPuffleCoinStamp(scene, tile, amount) : isPlayerCoinStamp(scene, tile, amount);
    collectCoins(scene, amount, earnsStamp);
    if(byPuffle) {
        state.puffleCoins += amount;
    }
}

function isPlayerCoinStamp(scene, tile, amount) {
    const state = scene.gameState;
    const gameCoins = scene.ui.totals.gameCoins;
    if(tile === TILES.coin) {
        return state.coins + amount >= gameCoins && !state.earnedCoinStamp;
    }

    if(tile === TILES.coinInLeftWind) {
        return state.coinsCollected + amount === gameCoins;
    }

    return state.coins + amount === gameCoins;
}

function isPuffleCoinStamp(scene, tile, amount) {
    const state = scene.gameState;
    if(tile === TILES.coinInRightWind) {
        return state.coins + amount === scene.ui.totals.gameCoins;
    }

    return state.levelNum === 5 && state.coinsCollected + amount === state.totalCoins;
}

function collectFuel(scene, emptyStamp) {
    const state = scene.gameState;
    state.fuelTank += state.fuelUp;
    state.sounds.fuel.start();
    state.fuelCollected++;
    state.fuelCollectedTotal++;
    if(state.fuelCollected === state.levelFuel) {
        sendFuelStamps(scene);
    }

    if(state.fuelEmpty && state.gravity >= 5) {
        earnStamp(emptyStamp);
    }
}

function sendFuelStamps(scene) {
    const state = scene.gameState;
    earnStamp(FUEL_RANK_STAMPS[state.levelNum]);
    if(state.levelNum === 5 && state.fuelCollectedTotal === scene.ui.totals.fuel) {
        earnStamp(STAMPS.fuelCommand);
    }
}

function collectCoins(scene, amount, earnsStamp) {
    const state = scene.gameState;
    state.coins += amount;
    trackEarned("coin", amount);
    state.sounds.coin.start();
    state.coinsCollected += amount;
    if(earnsStamp) {
        earnStamp(STAMPS.kerching);
    }
}

function collectLife(scene) {
    const state = scene.gameState;
    state.lives += 1;
    scene.movie.root.child("messages")?.gotoAndPlay("1up");
    state.sounds.lifeUp.start();
    state.livesCollected++;
    if(state.livesCollected === 2) {
        earnStamp(STAMPS.oneUpLeader);
        return;
    }

    if(state.livesCollected === scene.ui.totals.lives) {
        earnStamp(STAMPS.oneUpCaptain);
    }
}

export function checkHazards(scene, player) {
    const state = scene.gameState;
    if(state.landing !== false || state.landed !== false) {
        return;
    }

    const hazards = state.world.clip.child("hazards_mc");
    let hits = 0;
    hits += probeHazard(scene, hazards, 0, -18, "hitTop");
    hits += probeHazard(scene, hazards, -18, 5, "hitLeft");
    hits += probeHazard(scene, hazards, 15, 5, "hitRight");
    hits += probeHazard(scene, hazards, 0, 25, "hitBottom");
    if(hits >= 3) {
        player.x = state.safeX;
        player.y = state.safeY;
    }
}

function probeHazard(scene, hazards, offsetX, offsetY, side) {
    const state = scene.gameState;
    if(!hitTestPoint(hazards, state.playerScreenX + offsetX, state.playerScreenY + offsetY)) {
        state[side] = false;
        return 0;
    }

    hurtPlayer(scene);
    state[side] = true;

    return 1;
}

export function hurtPlayer(scene) {
    const state = scene.gameState;
    const player = state.world.clip.child("player_mc");
    knockBack(scene, player);
    if(state.isInvulnerable === false) {
        state.sounds.toonHit.start();
        state.isInvulnerable = true;
        state.invulnerableUntil = getTimer(scene) + 2000;
        player.child("peng").gotoAndPlay("crash");
        state.sounds.rocket.setVolume(0);
        state.fuelTank -= 25;
    }

    if(state.fuelEmpty !== true) {
        return;
    }

    state.lives -= 1;
    if(state.lives > 0) {
        explode(scene, player);
    }
}

function knockBack(scene, player) {
    const state = scene.gameState;
    const facing = player.scaleX;
    if(state.hitTop === true) {
        moveBy(player, 0, 20);
        return;
    }

    if(state.hitBottom === true) {
        moveBy(player, 0, -20);
        return;
    }

    if(state.hitRight === true) {
        moveBy(player, state.totalSpeed * -3 - 10 * facing, 0);
        player.angle *= -0.3;

        return;
    }

    if(state.hitLeft === true) {
        moveBy(player, state.totalSpeed * -3 + 10 * facing, 0);
        player.angle *= -0.3;

        return;
    }

    if(state.smallHit === true) {
        moveBy(player, state.totalSpeed * -3 - 5 * facing, state.yMove * -4);
        player.angle *= -0.3;
        state.smallHit = false;
    }
}

function explode(scene, player) {
    const state = scene.gameState;
    const blast = state.world.clip.attach("explode", "explode_mc", 100);
    blast.x = player.x;
    blast.y = player.y;
    state.fuelTank = 100;
    state.fuelEmpty = false;
    player.child("peng").gotoAndPlay("fuelCrash");
}

export function spawning(scene) {
    const state = scene.gameState;
    const player = state.world.clip.child("player_mc");
    moveBy(player, 0, -12);
    state.gravity = 0;
    player.child("flame").gotoAndStop(2);
    state.throttleOn = true;
    state.sounds.rocket.setVolume(45);
}

export function checkLanding(scene, player) {
    const state = scene.gameState;
    const world = state.world;
    state.hazardTileX = Math.floor(player.x / world.hazardTileSize);
    const hazardRow = Math.floor(player.y / world.hazardTileSize);
    const hazard = world.clip.child("hazards_mc")?.child(`t_${hazardRow}_${state.hazardTileX}`);
    const hit = player.child("hit");
    state.landing = hitTest(hazard?.child("landingArea"), hit);
    if(!state.landing) {
        state.hasLeftPad = true;
    }

    state.landed = state.landing && hitTest(hazard?.child("landingPad"), hit);
    if(state.landed && state.hazardTileX <= 1 && state.hasLeftPad && !state.earnedLiftOff) {
        earnStamp(STAMPS.liftOff);
        state.earnedLiftOff = true;
    }

    state.isEngineOff = state.landed;
    if(state.landed) {
        touchDown(scene, player);
    }

    if(state.landed && state.hazardTileX > world.hazardColumns / 2 && state.messagePlaying === false) {
        finishLevel(scene, player);
    }
}

function touchDown(scene, player) {
    const state = scene.gameState;
    state.xSpeed = 0;
    state.totalSpeed = 0;
    state.cloudSpeed = 0;
    state.gravity = 0;
    player.angle = 0;
    player.gotoAndStop("landed");
    player.child("flame").gotoAndStop(3);
    state.sounds.rocket.setVolume(0);
}

function finishLevel(scene, player) {
    const state = scene.gameState;
    const root = scene.movie.root;
    state.isEngineOff = true;
    state.playerAlive = false;
    touchDown(scene, player);
    state.messagePlaying = true;
    root.child("messages")?.gotoAndPlay("levelComplete");
    if(state.levelNum === 5) {
        root.gotoAndStop("gameComplete");
        root.play();
        earnStamp(STAMPS.jetPack5);
        state.levelNum = 1;
        scene.saveProgress({ level: 1 });

        return;
    }

    scene.saveProgress({ level: state.levelNum + 1 });
    root.gotoAndStop("levelComplete");
    root.play();
}
