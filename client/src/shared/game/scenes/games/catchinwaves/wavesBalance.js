import { getClip } from "../timeline/player/missingClip.js";
import { behindWave, waveGap } from "./wavesLoop.js";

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
