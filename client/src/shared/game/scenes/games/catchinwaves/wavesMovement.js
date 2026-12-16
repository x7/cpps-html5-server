import { getClip } from "../timeline/player/missingClip.js";
import { hitTestPoint } from "../timeline/player/timelineHits.js";
import { flyThroughAir } from "./wavesFlips.js";
import { stopGrinding, grindingfunction } from "./wavesGrind.js";
import { behindWave } from "./wavesLoop.js";
import { updateFriction, updatePlayerSpeed, keepOnScreen, movePlayerRight, movePlayerVertically } from "./wavesPhysics.js";
import { keepPuffleOnScreen, puffleTrick, steerPuffle, swapPuffle } from "./wavesPuffle.js";
import { loopWaterSurface, scalePlayer, scalePuffle, pullAhead, raiseWave } from "./wavesWater.js";

export function surfaceState(game, view) {
    const { player, puffle, water } = view;
    game.puffleOnwater = hitTestPoint(water, puffle.x, puffle.y - 20);
    const grindLimit = -1200 - (game.wavespeed - 4) * 10;
    const canGrind = game.mouseIsDown == true && game.jumped == true && player.angle < 80 && player.angle > -80;
    const ready = canGrind && behindWave(view, grindLimit) && game.balance == 100 && game.waveEnding == false;
    if(ready && hitTestPoint(water, player.x, player.y)) {
        grindingfunction(game);
        return;
    }

    if(game.grinding == true) {
        stopGrinding(game);
        return;
    }

    if(hitTestPoint(water, player.x, player.y - 10)) {
        game.onWater = true;
        game.grinding = false;

        return;
    }

    flyThroughAir(game);
}

export function puffleSteering(game, view) {
    const { player, puffle } = view;
    if(game.puffleOnwater == true && game.wipeout == false) {
        steerPuffle(game);
    }

    if(game.wipeout == true) {
        puffle.x += 100 - game.playerX;
    }

    if(game.hasPuffle == true) {
        keepPuffleOnScreen(game);
    }

    if(puffle.y > player.y && game.puffleBehindPlayer == true) {
        swapPuffle(game);
        game.puffleBehindPlayer = false;
    }

    if(puffle.y < player.y && game.puffleBehindPlayer == false) {
        swapPuffle(game);
        game.puffleBehindPlayer = true;
    }
}

function applyMomentum(game) {
    if(game.wipeout == false) {
        game.playerY += game.playerYmomentum;
        game.playerX += game.playerXmomentum;

        return;
    }

    game.playerYmomentum = 0;
    game.playerXmomentum = 0;
    if(Math.round(game.playerX) == 0) {
        game.playerX = 0;
        return;
    }

    if(game.playerX > 0) {
        game.playerX -= 1;
    }
}

export function movement(game) {
    if(game.doingTrick == true) {
        game.basicTrickPoints += 1;
    }

    if(game.playerX > 0) {
        game.playerDirection = "RIGHT";
    }

    if(game.playerX < 0) {
        game.playerDirection = "LEFT";
    }

    if(game.onWater == false && game.grinding == false) {
        game.playerY += game.gravity;
        game.playerYmomentum = 0;
        game.playerXmomentum = 0;
    }

    if(game.puffleOnwater == false) {
        game.puffleY += game.gravity;
    }

    if(game.puffleOnwater == false && game.puffleJumped == false) {
        game.puffleJumped = true;
        puffleTrick(game);
    }

    updateFriction(game);
    applyMomentum(game);
    updatePlayerSpeed(game);
    movePlayerRight(game);
}

export function verticalMove(game, view) {
    const { player, puffle, water } = view;
    const sinking = player.y > 380 && game.playerY > 0;
    if(sinking && water.y > -150) {
        movePlayerVertically(game);
    }

    const rising = !sinking && player.y < 100 && game.playerY < 0;
    if(rising) {
        movePlayerVertically(game);
    }

    if(!sinking && !rising) {
        player.y += game.playerY;
    }

    puffle.x += game.puffleX;
    puffle.y += game.puffleY;
}

export function waveMove(game, view) {
    const { player, wave, map, water } = view;
    if(game.gameplay == false) {
        raiseWave(game);
    }

    getClip(game.root, "playerswake.watermask").y = water.y;
    loopWaterSurface(game);
    wave.y = water.y;
    wave.x += game.wavespeed + game.tubePoints / 1000;
    if(game.wipeout == false) {
        pullAhead(game);
    }

    if(game.wipeout != false) {
        wave.x += 100 - game.playerX;
    }

    game.lastPlayerY = player.y;
    if(wave.x < game.waveLimitX) {
        wave.x = game.waveLimitX;
    }

    const curl = getClip(game.root, "wavecurl");
    curl.x = wave.x + 1510;
    curl.y = water.y - map.y;
    keepOnScreen(game);
    scalePlayer(game);
    if(game.hasPuffle == true) {
        scalePuffle(game);
    }
}
