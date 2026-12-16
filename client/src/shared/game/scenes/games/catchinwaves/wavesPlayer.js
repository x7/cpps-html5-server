import { getClip } from "../timeline/player/missingClip.js";
import { hitTestPoint } from "../timeline/player/timelineHits.js";
import { behindWave, waveGap } from "./wavesGame.js";
import { stopGrinding, grindingfunction } from "./wavesLanding.js";
import { keepPuffleOnScreen, puffleTrick, steerPuffle, swapPuffle } from "./wavesPuffle.js";
import { flyThroughAir } from "./wavesTricks.js";
import { CLIPS_ON_WATER, SURFACES, loopWaterSurface, scalePlayer, scalePuffle, pullAhead, raiseWave } from "./wavesWater.js";

export function mouseAngle(game) {
    const player = getClip(game.root, "player");
    game.horizontalSide = game.mouseX - player.x;
    game.verticalSide = -1 * (game.mouseY - player.y);
    game.angle = Math.atan2(game.verticalSide, game.horizontalSide);
    game.angle = Math.round(game.angle / Math.PI * 180);
    game.angle = -1 * game.angle;
}

export function leanTowardAngle(player, angle) {
    if(player.angle > Math.round(angle)) {
        player.angle -= (player.angle - Math.round(angle)) / 6;
    }

    if(player.angle < Math.round(angle)) {
        player.angle += (Math.round(angle) - player.angle) / 6;
    }
}

export function lowestCount(game) {
    if(game.doingAdvancedTrick == true) {
        return 0;
    }

    if(game.doingTrick == true) {
        return 1;
    }

    return 2;
}

export function easeDefault(current, lowest) {
    if(current > lowest) {
        return current - 1;
    }

    if(current < lowest) {
        return current + 1;
    }

    return current;
}

export function followMouse(game) {
    const player = getClip(game.root, "player");
    const mouseX = game.mouseX;
    const mouseY = game.mouseY;
    if(player.y > mouseY && player.x > mouseX && game.grinding == false) {
        game.playerXmomentum = (mouseY - player.y + (mouseX - player.x)) / 200 + game.boardupgrade * 2;
    }

    if(player.y < mouseY && game.grinding == false) {
        game.playerYmomentum = (mouseY - player.y) / 100 + game.boardupgrade;
        game.playerXmomentum = (mouseY - player.y + (mouseX - player.x)) / 200 + game.boardupgrade * 2;
    }

    if(player.y > mouseY && game.grinding == false) {
        game.playerYmomentum = -(player.y - mouseY) / 100 - game.boardupgrade * 2;
    }

    if(player.x < mouseX) {
        game.lean = "forward";
    }

    if(player.x > mouseX) {
        game.lean = "back";
    }
}

function frictionOf(value, high, step) {
    if(value > high) {
        return value * 0.9;
    }

    if(value > 0) {
        return value - step;
    }

    if(value < 0) {
        return value + step;
    }

    return value;
}

function frictionX(value) {
    if(value < -40) {
        return value * 0.9;
    }

    return frictionOf(value, 40, 0.5);
}

function updateFriction(game) {
    game.puffleY = frictionOf(game.puffleY, 20, 0.5);
    game.playerY = frictionOf(game.playerY, 30, 0.5);
    game.playerX = frictionX(game.playerX);
    if(game.playerY < -52) {
        game.playerY = -52;
    }

    if(game.playerX > 52) {
        game.playerX = 52;
    }
}

function updatePlayerSpeed(game) {
    if(game.playerX != 0) {
        game.speedX = Math.abs(game.playerX);
    }

    if(game.playerY != 0) {
        game.speedY = Math.abs(game.playerY);
    }

    game.playerSpeed = (game.speedX + game.speedY) / 2;
}

function movePlayerRight(game) {
    getClip(game.root, "puffle").x -= game.playerX / 2;
    getClip(game.root, "playerswake.ripples").x -= game.playerX;
    for(const { name, driftSpeed } of SURFACES) {
        getClip(game.root, name).x -= game.playerX * driftSpeed;
    }
}

function movePlayerVertically(game) {
    for(const path of CLIPS_ON_WATER) {
        getClip(game.root, path).y -= game.playerY;
    }
}

function clampAxis(node, axis, low, high, lowValue, highValue) {
    if(node[axis] > high) {
        node[axis] = highValue;
        return;
    }

    if(lowValue != null && node[axis] < low) {
        node[axis] = lowValue;
    }
}

function keepOnScreen(game) {
    const player = getClip(game.root, "player");
    const puffle = getClip(game.root, "puffle");
    clampAxis(player, "x", 0, 760, 1, 759);
    clampAxis(player, "y", 0, 480, 1, 479);
    clampAxis(puffle, "x", -100, 860, -99, 859);
    clampAxis(puffle, "y", -100, 680, null, 679);
}

export function steerTowardMouse(game) {
    mouseAngle(game);
}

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

export function riskAndDanger(game, view) {
    const { player, water } = view;
    game.canDoWeakTrick = game.onWater == true && game.gameplay == true;
    if(game.riskLevel > 0 && game.shootingthetube == false) {
        game.riskLevel -= 1;
        if(game.onWater == true) {
            game.riskLevel = 0;
        }
    }

    const penalty = game.doingTrick == true ? 100 : 1;
    if(waveGap(view, -550) > 0 && game.onWater == true) {
        game.balance -= penalty;
    }

    const tooDeep = player.y > 380 && water.y + game.baseOffset < -150;
    if(tooDeep) {
        game.balance -= 100;
    }

    if(!tooDeep && player.y - water.y - game.baseOffset > 410) {
        game.balance -= penalty;
    }

    if(game.balanceCount > 0) {
        game.balanceCount -= 1;
    }

    if(game.balance < 0) {
        game.balance = 0;
    }
}

function speedRecovery(game) {
    if(game.playerSpeed <= 11) {
        return 6;
    }

    if(game.playerSpeed <= 16) {
        return 4;
    }

    if(game.playerSpeed <= 20) {
        return 2;
    }

    return game.balance < 50 ? -0.5 : 1;
}

function recoverBalance(game, view) {
    const { player, water } = view;
    if(game.totalBalance > 0) {
        game.totalBalance -= 0.5;
    }

    const steady = player.y - water.y < 410 && behindWave(view, -500) && game.onWater == true;
    if(steady) {
        game.balance += game.mouseIsDown == true ? 4 : 0;
        game.balance += game.lean == "back" ? 4 : 0;
        game.balance += speedRecovery(game);
    }

    if(!steady && game.playerSpeed > 20 && game.balance < 50) {
        game.balance -= 0.5;
    }

    game.balanceCount = 2;
}

export function balanceCheck(game, view) {
    if(game.balance < 1) {
        game.wipeout = true;
        view.player.angle = 0;
        getClip(game.root, "screeninterface.livesRemaining.boardRemaining").gotoAndStop("break");
    }

    if(!(game.balance < 1) && game.balance < 100 && game.balanceCount <= 0) {
        recoverBalance(game, view);
    }

    if(game.balance > 100) {
        game.balance = 100;
    }
}
