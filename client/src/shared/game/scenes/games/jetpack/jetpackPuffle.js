import { random } from "../movie/moviePlayer.js";
import { cellAt, clearTile, collectCoins, collectFuel, collectLife } from "./jetpackCollisions.js";
import { getTimer, moveBy, named, sendStamp } from "./jetpackState.js";
import { STAMPS } from "./jetpackStamps.js";
import { canCollect, getCollectedTile, TILES } from "./jetpackTiles.js";

export function setupPuffle(scene) {
    const state = scene.gameState;
    const game = state.myGame;
    Object.assign(state, structuredClone(scene.ui.puffle));
    state.hasPuffle = false;
    if(!scene.hasPuffle()) {
        return;
    }

    state.hasPuffle = true;
    const puffle = game.mc.attach("puffle", "puffle_mc", 5);
    puffle.x = game.playerx;
    puffle.y = game.playery;
    puffle.onEnterFrame = () => puffleUpdate(scene);
    sendStamp(scene, STAMPS.pufflePilot);
}

function puffleClip(scene) {
    return named(scene.gameState.myGame.mc, "puffle_mc");
}

function puffleUpdate(scene) {
    const state = scene.gameState;
    const now = getTimer(scene);
    state.dt_global = now - state.puffle_lastUpdate;
    state.dt_vector += state.dt_global;
    state.dt_art += state.dt_global;
    state.puffle_lastUpdate = now;
    movePuffle(scene);
    puffleCollectSomething(scene);
    checkPuffleCollisions(scene);
    updatePuffleVector(scene);
    updatePuffleArt(scene);
}

function updatePuffleArt(scene) {
    const state = scene.gameState;
    const puffle = puffleClip(scene);
    if(puffle.vars.animating) {
        return;
    }

    if(state.dt_art >= state.updateInterval_art) {
        state.dt_art = 0;
        choosePuffleAnimation(scene, puffle);

        return;
    }

    if(state.fuelTank > 30) {
        state.puffle_tileSearch.x = 3;
        state.puffle_tileSearch.y = 3;
        puffle.gotoAndPlay("normal");
        named(puffle, "puffle").gotoAndPlay(state.puffle_vector.dx < 0 ? "left" : "right");
    }
}

function choosePuffleAnimation(scene, puffle) {
    const state = scene.gameState;
    puffle.vars.animating = true;
    if(state.fuelTank <= 30) {
        state.puffle_anim = "concerned";
        state.puffle_tileSearch.x = 6;
        state.puffle_tileSearch.y = 6;
        puffle.gotoAndPlay("concerned");
        named(puffle, "puffle").gotoAndPlay("moving");

        return;
    }

    if(!puffleTooFarAway(scene) && random(3) < 0.01) {
        state.puffle_anim = "bubbling";
        puffle.gotoAndPlay("bubbling");

        return;
    }

    state.puffle_anim = "move" + Math.ceil(random(9) + 1);
    puffle.gotoAndPlay(state.puffle_anim);
    if(state.puffle_anim === "move5") {
        state.puffle_vector.dx = 0;
        state.puffle_vector.dy = 0;
        state.puffle_vector.scalar = 0;
        state.puffle_acceleration.x = 1.5;
        state.puffle_acceleration.y = 1.5;
        state.current_step = 0;
    }
}

function updatePuffleVector(scene) {
    const state = scene.gameState;
    if(state.dt_vector < state.updateInterval_vector) {
        return;
    }

    state.dt_vector = 0;
    if(state.puffle_anim === "move5") {
        return;
    }

    const player = named(state.myGame.mc, "player_mc");
    pickBreadCrumb(scene, player);

    const puffle = puffleClip(scene);
    const phi = Math.atan2(state.puffle_breadCrumb.y - puffle.y, state.puffle_breadCrumb.x - puffle.x);
    const udx = Math.cos(phi) * state.puffle_vector.scalar;
    const udy = Math.sin(phi) * state.puffle_vector.scalar;
    state.puffle_acceleration.x = (udx - state.puffle_vector.dx) / state.puffle_acceleration.steps;
    state.puffle_acceleration.y = (udy - state.puffle_vector.dy) / state.puffle_acceleration.steps;
    state.current_step = 0;
    state.puffle_udx = udx;
}

function pickBreadCrumb(scene, player) {
    const state = scene.gameState;
    const game = state.myGame;
    const speed = state.puffle_speedBounds;
    if(puffleTooFarAway(scene)) {
        state.puffle_isCollecting = false;
        state.puffle_breadCrumb = { x: player.x, y: player.y };
        state.puffle_vector.scalar = speed.catchup;
        state.puffle_acceleration.steps = 10;
        state.updateInterval_vector = 1000;

        return;
    }

    state.puffle_vector.scalar = random(speed.max - speed.min + 1) + speed.min;
    if(state.puffle_isCollecting) {
        state.puffle_breadCrumb = { x: state.puffle_targetTile.b * game.tileSize + game.tileSize / 2, y: state.puffle_targetTile.a * game.tileSize + game.tileSize / 2 };
        state.puffle_acceleration.steps = 3;
        state.updateInterval_vector = 200;

        return;
    }

    state.puffle_breadCrumb = { x: player.x + (random(3) - 1) * state.puffle_leash, y: player.y + (random(3) - 1) * state.puffle_leash };
    state.updateInterval_vector = 800;
}

function movePuffle(scene) {
    const state = scene.gameState;
    const game = state.myGame;
    const puffle = puffleClip(scene);
    if(state.current_step < state.puffle_acceleration.steps) {
        state.puffle_vector.dx += state.puffle_acceleration.x;
        state.puffle_vector.dy += state.puffle_acceleration.y;
        state.current_step++;
    }

    moveBy(puffle, state.puffle_vector.dx, state.puffle_vector.dy);
    state.puffle_currentTile.b = Math.floor(puffle.x / game.tileSize);
    state.puffle_currentTile.a = Math.floor(puffle.y / game.tileSize);
}

function puffleTooFarAway(scene) {
    const state = scene.gameState;
    const player = named(state.myGame.mc, "player_mc");
    const puffle = puffleClip(scene);
    const distance = (player.x - puffle.x) ** 2 + (player.y - puffle.y) ** 2;

    return distance > state.puffle_leash * state.puffle_leash;
}

function checkPuffleCollisions(scene) {
    const state = scene.gameState;
    const game = state.myGame;
    const row = state.puffle_currentTile.a;
    const column = state.puffle_currentTile.b;
    const type = cellAt(scene, row, column)?.link;
    const hitTile = named(named(game.mc, "tiles_mc"), `t_${row}_${column}`);
    const pickups = {
        [TILES.fuel]: () => collectFuel(scene, STAMPS.puffleBoost),
        [TILES.coin]: () => puffleCoins(scene, 1, state.levelNum === 5 && state.coinsCollected + 1 === state.totalCoins),
        [TILES.bigCoin]: () => puffleCoins(scene, 10, state.levelNum === 5 && state.coinsCollected + 10 === state.totalCoins),
        [TILES.life]: () => collectLife(scene),
        [TILES.coinInLeftWind]: () => puffleCoins(scene, 1, state.levelNum === 5 && state.coinsCollected + 1 === state.totalCoins),
        [TILES.coinInRightWind]: () => puffleCoins(scene, 1, state.coins + 1 === scene.ui.totals.gameCoins)
    };
    const pickup = pickups[type];
    if(pickup != null) {
        clearTile(scene, row, column, hitTile, getCollectedTile(type));
        pickup();
    }

    if(state.puffleCoins >= 200) {
        sendStamp(scene, STAMPS.puffleBonus);
    }

    if(state.puffleCoins >= 450) {
        sendStamp(scene, STAMPS.pufflePlus);
    }
}

function puffleCoins(scene, amount, stamped) {
    collectCoins(scene, amount, stamped);
    scene.gameState.puffleCoins += amount;
}

function puffleCollectSomething(scene) {
    const state = scene.gameState;
    const row = state.puffle_currentTile.a;
    const column = state.puffle_currentTile.b;
    if(!state.puffle_isCollecting) {
        searchRings(scene, row, column);
        return;
    }

    if(column === state.puffle_targetTile.b && row === state.puffle_targetTile.a) {
        state.puffle_isCollecting = false;
    }
}

function searchRings(scene, row, column) {
    const search = scene.gameState.puffle_tileSearch;
    for(let ring = -1; ring > -search.x && ring > -search.y; ring--) {
        if(searchRing(scene, row, column, ring)) {
            return;
        }
    }
}

function searchRing(scene, row, column, ring) {
    for(let offset = ring; offset <= -ring; offset++) {
        if(puffleAttemptTargetTile(scene, row + ring, column + offset) || puffleAttemptTargetTile(scene, row - ring, column + offset)) {
            return true;
        }
    }

    for(let offset = ring + 1; offset < -ring; offset++) {
        if(puffleAttemptTargetTile(scene, row + offset, column + ring) || puffleAttemptTargetTile(scene, row + offset, column - ring)) {
            return true;
        }
    }

    return false;
}

function puffleAttemptTargetTile(scene, row, column) {
    const state = scene.gameState;
    const game = state.myGame;
    const type = cellAt(scene, row, column)?.link;
    if(!canCollect(type)) {
        return state.puffle_isCollecting;
    }

    if(type !== TILES.fuel && state.puffle_anim === "concerned") {
        return false;
    }

    const player = named(game.mc, "player_mc");
    const distanceX = (column - Math.floor(player.x / game.tileSize)) * game.tileSize;
    const distanceY = (row - Math.floor(player.y / game.tileSize)) * game.tileSize;
    if(distanceX * distanceX + distanceY * distanceY < state.puffle_leash * state.puffle_leash) {
        state.puffle_isCollecting = true;
        state.puffle_targetTile.b = column;
        state.puffle_targetTile.a = row;
    }

    return state.puffle_isCollecting;
}
