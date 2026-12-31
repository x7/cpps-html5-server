import { getClip } from "../timeline/player/missingClip.js";
import { random } from "./wavesHelper.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

export function puffleTrick(game) {
    const puffle = getClip(game.root, "puffle");
    if(game.puffleY < -10) {
        puffle.gotoAndStop(Math.round(random(7) + 2));
        return;
    }

    puffle.gotoAndStop("air");
}

export function countDistance(game) {
    const points = Math.round(game.distanceTravelled / 100) * 200;
    const added = points - (game.survivalScoreCount ?? 0);
    game.survivalScoreCount = points;
    trackEarned("distance", added, added / 200);
}

export function puffleState(game) {
    game.puffleLastState = game.puffleCurrentState;
    game.puffleCurrentState = game.puffleOnwater;
    if(!(game.puffleLastState == false && game.puffleCurrentState == true)) {
        return;
    }

    const wake = getClip(game.root, "playerswake");
    const puffle = getClip(game.root, "puffle");
    game.pufflePointCount = random(3) + 1;
    const popup = wake.attach("popuppointspuffle", "popuppuffle", 201);
    getClip(popup, "points_mc.points_tf").text = String(game.pufflePointCount);
    popup.x = puffle.x - wake.x;
    popup.y = puffle.y - wake.y - 40;
    game.stylePointsCount += game.pufflePointCount;
    trackEarned("puffle", game.pufflePointCount);
    getClip(game.root, "screeninterface.displayscore.stylePoints_tf").text = String(game.stylePointsCount);
}

export function keepPuffleOnScreen(game) {
    const puffle = getClip(game.root, "puffle");
    if(game.gameplay != true) {
        return;
    }

    if(puffle.x < -40) {
        puffle.x = -30;
        game.puffleX = 20;
        game.puffleY = 0;
    }

    if(puffle.x > 800) {
        puffle.x = 799;
    }
}

export function steerPuffle(game) {
    const puffle = getClip(game.root, "puffle");
    const player = getClip(game.root, "player");
    steerPuffleY(game, puffle, player);
    steerPuffleX(game, puffle, player);
    game.puffleJumped = false;
}

function steerPuffleY(game, puffle, player) {
    if(puffle.y < player.y + 50) {
        if(game.puffleY < 4) {
            game.puffleY += (player.y - puffle.y) / 100;
            return;
        }

        if(game.puffleY > 4) {
            game.puffleY = 4;
        }

        return;
    }

    if(!(puffle.y > player.y + 50)) {
        return;
    }

    if(game.puffleY > -40) {
        game.puffleY -= (puffle.y - player.y) / 100;
        return;
    }

    if(game.puffleY < -40) {
        game.puffleY = -40;
    }
}

function steerPuffleX(game, puffle, player) {
    if(puffle.x > player.x - 100) {
        if(game.puffleX > -20) {
            game.puffleX -= (puffle.x + 100 - player.x) / 100;
        }

        return;
    }

    if(!(puffle.x < player.x - 100)) {
        return;
    }

    const limit = puffle.x < 170 ? 30 : 20;
    if(game.puffleX < limit) {
        game.puffleX += (player.x - (puffle.x + 100)) / 100;
        return;
    }

    if(puffle.x < 170 && game.puffleX > 30) {
        game.puffleX = 30;
    }
}

export function swapPuffle(game) {
    const puffle = getClip(game.root, "puffle");
    const swap = getClip(game.root, "puffleswap");
    if(puffle.removed || swap.removed) {
        return;
    }

    puffle.swapWith(swap);
}
