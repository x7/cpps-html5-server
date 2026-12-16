import { getClip } from "../timeline/player/missingClip.js";
import { CLIPS_ON_WATER, SURFACES } from "./wavesWater.js";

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

export function updateFriction(game) {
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

export function updatePlayerSpeed(game) {
    if(game.playerX != 0) {
        game.speedX = Math.abs(game.playerX);
    }

    if(game.playerY != 0) {
        game.speedY = Math.abs(game.playerY);
    }

    game.playerSpeed = (game.speedX + game.speedY) / 2;
}

export function movePlayerRight(game) {
    getClip(game.root, "puffle").x -= game.playerX / 2;
    getClip(game.root, "playerswake.ripples").x -= game.playerX;
    for(const { name, driftSpeed } of SURFACES) {
        getClip(game.root, name).x -= game.playerX * driftSpeed;
    }
}

export function movePlayerVertically(game) {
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

export function keepOnScreen(game) {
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
