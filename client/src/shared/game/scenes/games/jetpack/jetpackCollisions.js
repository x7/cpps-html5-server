import { hitTest, hitTestPoint } from "../movie/moviePlayer.js";
import { moveBy, named, root, sendStamp, setInterval } from "./jetpackGame.js";
import { FUEL_RANK_STAMPS, STAMPS } from "./jetpackEffects.js";
import { getCollectedTile, getWind, TILES } from "./jetpackMap.js";

export function cellAt(scene, row, column) {
    return scene.gameState.myGame.map[row]?.[column];
}

export function checkTile(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    const column = Math.floor(player.x / game.tileSize);
    const row = Math.floor(player.y / game.tileSize);
    const type = cellAt(scene, row, column)?.link;
    const hitTile = named(named(game.mc, "tiles_mc"), `t_${row}_${column}`);
    state.wind = getWind(type);
    if(type === TILES.empty && hitTile != null) {
        state.safeX = hitTile.x + 40;
        state.safeY = hitTile.y + 40;
    }

    if(!(type > TILES.empty) || hitTile == null || !hitTest(named(player, "hit"), named(hitTile, "art"))) {
        return;
    }

    collectTile(scene, player, type, row, column, hitTile);
    if(type === TILES.ledge) {
        moveBy(player, 0, -3);
        state.gravity = 0;
    }

    if(type !== TILES.ledge) {
        state.block = false;
    }

    if(type >= TILES.firstDanger) {
        hurtPlayer(scene);
        state.smallHit = true;
    }
}

export function clearTile(scene, row, column, hitTile, newTile) {
    hitTile?.gotoAndStop(newTile);
    cellAt(scene, row, column).link = newTile;
}

function collectTile(scene, player, type, row, column, hitTile) {
    const state = scene.gameState;
    const pickups = {
        [TILES.fuel]: () => collectFuel(scene, STAMPS.fuelWings),
        [TILES.coin]: () => collectCoins(scene, 1, state.coins + 1 >= scene.ui.totals.gameCoins && !state.earnedCoinStamp),
        [TILES.bigCoin]: () => collectCoins(scene, 10, state.coins + 10 === scene.ui.totals.gameCoins),
        [TILES.life]: () => collectLife(scene),
        [TILES.coinInLeftWind]: () => collectCoins(scene, 1, state.coinsCollected + 1 === scene.ui.totals.gameCoins),
        [TILES.coinInRightWind]: () => collectCoins(scene, 1, state.coins + 1 === scene.ui.totals.gameCoins)
    };
    const pickup = pickups[type];
    if(pickup == null) {
        return;
    }

    clearTile(scene, row, column, hitTile, getCollectedTile(type));
    pickup();
}

export function collectFuel(scene, emptyStamp) {
    const state = scene.gameState;
    state.fuelTank += state.fuelUp;
    state.fuel_sfx.start();
    state.fuelCollected++;
    state.fuelCollectedTotal++;
    if(state.fuelCollected === state.levelFuel) {
        sendFuelStamps(scene);
    }

    if(state.fuelEmpty && state.gravity >= 5) {
        sendStamp(scene, emptyStamp);
    }
}

function sendFuelStamps(scene) {
    const state = scene.gameState;
    sendStamp(scene, FUEL_RANK_STAMPS[state.levelNum]);
    if(state.levelNum === 5 && state.fuelCollectedTotal === scene.ui.totals.fuel) {
        sendStamp(scene, STAMPS.fuelCommand);
    }
}

export function collectCoins(scene, amount, stamped) {
    const state = scene.gameState;
    state.coins += amount;
    state.coin_sfx.start();
    state.coinsCollected += amount;
    if(stamped) {
        sendStamp(scene, STAMPS.kerching);
    }
}

export function collectLife(scene) {
    const state = scene.gameState;
    state.lives += 1;
    named(root(scene), "messages")?.gotoAndPlay("1up");
    state.lifeUp_sfx.start();
    state.livesCollected++;
    if(state.livesCollected === 2) {
        sendStamp(scene, STAMPS.oneUpLeader);
        return;
    }

    if(state.livesCollected === scene.ui.totals.lives) {
        sendStamp(scene, STAMPS.oneUpCaptain);
    }
}

export function checkHazards(scene, player) {
    const state = scene.gameState;
    if(state.landing === false && state.landed === false) {
        const hazards = named(state.myGame.mc, "hazards_mc");
        state.hit1 = probe(scene, hazards, 0, -18, "hitTop");
        state.hit2 = probe(scene, hazards, -18, 5, "hitLeft");
        state.hit3 = probe(scene, hazards, 15, 5, "hitRight");
        state.hit4 = probe(scene, hazards, 0, 25, "hitBottom");
    }

    state.totalHits = state.hit1 + state.hit2 + state.hit3 + state.hit4;
    if(state.totalHits >= 3 && state.landing === false) {
        player.x = state.safeX;
        player.y = state.safeY;
    }
}

function probe(scene, hazards, offsetX, offsetY, flag) {
    const state = scene.gameState;
    if(hitTestPoint(hazards, state.locationX + offsetX, state.locationY + offsetY)) {
        hurtPlayer(scene);
        state[flag] = true;

        return 1;
    }

    state[flag] = false;

    return 0;
}

export function hurtPlayer(scene) {
    const state = scene.gameState;
    const player = named(state.myGame.mc, "player_mc");
    knockBack(scene, player);
    if(state.invisible === false) {
        state.toonHit_sfx.start();
        state.invisible = true;
        named(player, "peng").gotoAndPlay("crash");
        state.rocket_sfx.setVolume(0);
        state.fuelTank -= 25;
        setInterval(scene, () => {
            state.invisible = false;
        }, 2000);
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
        return;
    }

    if(state.landingHit === true) {
        moveBy(player, 0, state.yMove * -4 - 20);
        state.landingHit = false;
    }
}

function explode(scene, player) {
    const state = scene.gameState;
    const blast = state.myGame.mc.attach("explode", "explode_mc", 100);
    blast.x = player.x;
    blast.y = player.y;
    state.fuelTank = 100;
    state.fuelEmpty = false;
    named(player, "peng").gotoAndPlay("fuelCrash");
}

export function spawning(scene) {
    const state = scene.gameState;
    const player = named(state.myGame.mc, "player_mc");
    moveBy(player, 0, -12);
    state.gravity = 0;
    named(player, "flame").gotoAndStop(2);
    state.throttleOn = true;
    state.rocket_sfx.setVolume(45);
}

export function checkLanding(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    state.hazardTileX = Math.floor(player.x / game.tileSize2);
    state.hazardTileY = Math.floor(player.y / game.tileSize2);
    const hazard = named(named(game.mc, "hazards_mc"), `t_${state.hazardTileY}_${state.hazardTileX}`);
    const hit = named(player, "hit");
    state.landing = hitTest(named(hazard, "landingArea"), hit);
    if(!state.landing) {
        state.leftPad = true;
    }

    state.prevPos = player.y;
    state.landed = state.landing && hitTest(named(hazard, "landingPad"), hit);
    if(state.landed && state.hazardTileX <= 1 && state.leftPad && !state.haveStamp67) {
        sendStamp(scene, STAMPS.liftOff);
        state.haveStamp67 = true;
    }

    state.throttleOff = state.landed;
    if(state.landed) {
        touchDown(scene, player);
    }

    if(state.landed && state.hazardTileX > game.mapWidth2 / 2 && state.messagePlaying === false) {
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
    named(player, "flame").gotoAndStop(3);
    state.rocket_sfx.setVolume(0);
}

function finishLevel(scene, player) {
    const state = scene.gameState;
    const rootClip = root(scene);
    state.throttleOff = true;
    state.playerAlive = false;
    touchDown(scene, player);
    state.messagePlaying = true;
    named(rootClip, "messages")?.gotoAndPlay("levelComplete");
    if(state.levelNum === 5) {
        rootClip?.gotoAndStop("gameComplete");
        rootClip?.play();
        sendStamp(scene, STAMPS.jetPack5);
        state.levelNum = 1;
        scene.saveProgress({ level: 1 });

        return;
    }

    scene.saveProgress({ level: state.levelNum + 1 });
    rootClip?.gotoAndStop("levelComplete");
    rootClip?.play();
}
