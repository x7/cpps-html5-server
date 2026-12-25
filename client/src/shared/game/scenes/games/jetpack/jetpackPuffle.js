import { random } from "../movie/moviePlayer.js";
import { cellAt, collectPickup, getTileClip } from "./jetpackCollisions.js";
import { getTimer, moveBy } from "./jetpackGame.js";
import { STAMPS } from "./jetpackEffects.js";
import { canCollect, TILES } from "./jetpackMap.js";
import { earnStamp } from "../../../minigames/gameStamps.js";

export function setupPuffle(scene) {
    const state = scene.gameState;
    const world = state.world;
    state.puffle = structuredClone(scene.ui.puffle);
    state.hasPuffle = false;
    if(!scene.hasPuffle()) {
        return;
    }

    state.hasPuffle = true;
    const puffleClip = world.clip.attach("puffle", "puffle_mc", 5);
    puffleClip.x = world.startX;
    puffleClip.y = world.startY;
    puffleClip.onEnterFrame = () => updatePuffle(scene, puffleClip);
    earnStamp(STAMPS.pufflePilot);
}

function updatePuffle(scene, puffleClip) {
    const puffle = scene.gameState.puffle;
    const now = getTimer(scene);
    const elapsed = now - puffle.lastUpdate;
    puffle.sinceMove += elapsed;
    puffle.sinceAnimation += elapsed;
    puffle.lastUpdate = now;
    movePuffle(scene, puffleClip);
    findPickup(scene);
    collectWithPuffle(scene);
    steerPuffle(scene, puffleClip);
    animatePuffle(scene, puffleClip);
}

function animatePuffle(scene, puffleClip) {
    const state = scene.gameState;
    const puffle = state.puffle;
    if(puffleClip.vars.animating) {
        return;
    }

    if(puffle.sinceAnimation >= puffle.animationInterval) {
        puffle.sinceAnimation = 0;
        pickAnimation(scene, puffleClip);

        return;
    }

    if(state.fuelTank > 30) {
        puffle.searchSize.x = 3;
        puffle.searchSize.y = 3;
        puffleClip.gotoAndPlay("normal");
        puffleClip.child("puffle").gotoAndPlay(puffle.velocity.x < 0 ? "left" : "right");
    }
}

function pickAnimation(scene, puffleClip) {
    const state = scene.gameState;
    const puffle = state.puffle;
    puffleClip.vars.animating = true;
    if(state.fuelTank <= 30) {
        puffle.animation = "concerned";
        puffle.searchSize.x = 6;
        puffle.searchSize.y = 6;
        puffleClip.gotoAndPlay("concerned");
        puffleClip.child("puffle").gotoAndPlay("moving");

        return;
    }

    if(!isTooFarAway(scene, puffleClip) && random(3) < 0.01) {
        puffle.animation = "bubbling";
        puffleClip.gotoAndPlay("bubbling");

        return;
    }

    puffle.animation = "move" + Math.ceil(random(9) + 1);
    puffleClip.gotoAndPlay(puffle.animation);
    if(puffle.animation === "move5") {
        puffle.velocity.x = 0;
        puffle.velocity.y = 0;
        puffle.velocity.speed = 0;
        puffle.acceleration.x = 1.5;
        puffle.acceleration.y = 1.5;
        puffle.step = 0;
    }
}

function steerPuffle(scene, puffleClip) {
    const puffle = scene.gameState.puffle;
    if(puffle.sinceMove < puffle.moveInterval) {
        return;
    }

    puffle.sinceMove = 0;
    if(puffle.animation === "move5") {
        return;
    }

    pickTarget(scene, puffleClip);

    const angle = Math.atan2(puffle.target.y - puffleClip.y, puffle.target.x - puffleClip.x);
    const wantedX = Math.cos(angle) * puffle.velocity.speed;
    const wantedY = Math.sin(angle) * puffle.velocity.speed;
    puffle.acceleration.x = (wantedX - puffle.velocity.x) / puffle.acceleration.steps;
    puffle.acceleration.y = (wantedY - puffle.velocity.y) / puffle.acceleration.steps;
    puffle.step = 0;
}

function pickTarget(scene, puffleClip) {
    const state = scene.gameState;
    const puffle = state.puffle;
    const world = state.world;
    const player = world.clip.child("player_mc");
    if(isTooFarAway(scene, puffleClip)) {
        puffle.isCollecting = false;
        puffle.target = { x: player.x, y: player.y };
        puffle.velocity.speed = puffle.speed.catchup;
        puffle.acceleration.steps = 10;
        puffle.moveInterval = 1000;

        return;
    }

    puffle.velocity.speed = random(puffle.speed.max - puffle.speed.min + 1) + puffle.speed.min;
    if(puffle.isCollecting) {
        puffle.target = {
            x: puffle.targetTile.column * world.tileSize + world.tileSize / 2,
            y: puffle.targetTile.row * world.tileSize + world.tileSize / 2
        };
        puffle.acceleration.steps = 3;
        puffle.moveInterval = 200;

        return;
    }

    puffle.target = {
        x: player.x + (random(3) - 1) * puffle.leash,
        y: player.y + (random(3) - 1) * puffle.leash
    };
    puffle.moveInterval = 800;
}

function movePuffle(scene, puffleClip) {
    const state = scene.gameState;
    const puffle = state.puffle;
    if(puffle.step < puffle.acceleration.steps) {
        puffle.velocity.x += puffle.acceleration.x;
        puffle.velocity.y += puffle.acceleration.y;
        puffle.step++;
    }

    moveBy(puffleClip, puffle.velocity.x, puffle.velocity.y);
    puffle.tile.column = Math.floor(puffleClip.x / state.world.tileSize);
    puffle.tile.row = Math.floor(puffleClip.y / state.world.tileSize);
}

function isTooFarAway(scene, puffleClip) {
    const state = scene.gameState;
    const player = state.world.clip.child("player_mc");
    const distance = (player.x - puffleClip.x) ** 2 + (player.y - puffleClip.y) ** 2;

    return distance > state.puffle.leash * state.puffle.leash;
}

function collectWithPuffle(scene) {
    const state = scene.gameState;
    const row = state.puffle.tile.row;
    const column = state.puffle.tile.column;
    collectPickup(scene, cellAt(scene, row, column)?.tile, row, column, getTileClip(scene, row, column), true);
    if(state.puffleCoins >= 200) {
        earnStamp(STAMPS.puffleBonus);
    }

    if(state.puffleCoins >= 450) {
        earnStamp(STAMPS.pufflePlus);
    }
}

function findPickup(scene) {
    const puffle = scene.gameState.puffle;
    const row = puffle.tile.row;
    const column = puffle.tile.column;
    if(puffle.isCollecting) {
        if(column === puffle.targetTile.column && row === puffle.targetTile.row) {
            puffle.isCollecting = false;
        }

        return;
    }

    for(let distance = 1; distance < puffle.searchSize.x && distance < puffle.searchSize.y; distance++) {
        if(searchRing(scene, row, column, distance)) {
            return;
        }
    }
}

function searchRing(scene, row, column, distance) {
    for(let offset = -distance; offset <= distance; offset++) {
        if(tryTarget(scene, row - distance, column + offset) || tryTarget(scene, row + distance, column + offset)) {
            return true;
        }
    }

    for(let offset = -distance + 1; offset < distance; offset++) {
        if(tryTarget(scene, row + offset, column - distance) || tryTarget(scene, row + offset, column + distance)) {
            return true;
        }
    }

    return false;
}

function tryTarget(scene, row, column) {
    const state = scene.gameState;
    const puffle = state.puffle;
    const world = state.world;
    const tile = cellAt(scene, row, column)?.tile;
    if(!canCollect(tile)) {
        return puffle.isCollecting;
    }

    if(tile !== TILES.fuel && puffle.animation === "concerned") {
        return false;
    }

    const player = world.clip.child("player_mc");
    const distanceX = (column - Math.floor(player.x / world.tileSize)) * world.tileSize;
    const distanceY = (row - Math.floor(player.y / world.tileSize)) * world.tileSize;
    if(distanceX * distanceX + distanceY * distanceY < puffle.leash * puffle.leash) {
        puffle.isCollecting = true;
        puffle.targetTile.column = column;
        puffle.targetTile.row = row;
    }

    return puffle.isCollecting;
}
