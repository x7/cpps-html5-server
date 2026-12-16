import { getClip } from "../timeline/player/missingClip.js";
import { puffleState } from "./wavesPuffle.js";

export function scoring(game) {
    if(game.hasPuffle == true && game.gameplay == true) {
        puffleState(game);
    }

    if(game.gameplay != true) {
        return;
    }

    if(game.playstyle != "survival") {
        game.coinsCountTotal = Math.round(game.stylePointsCount / 10);
        return;
    }

    game.survivalScoreCount = Math.round(game.distanceTravelled / 100) * 200;
    getClip(game.root, "screeninterface.displayscore.survivalScore_tf").text = String(Math.round(game.stylePointsCount) + Math.round(game.survivalScoreCount));
    game.coinsCountTotal = Math.round(game.stylePointsCount / 10) + Math.round(game.survivalScoreCount / 10);
}

function trickFrame(game, suffix, fallback) {
    return game.doingTrick == true ? game.trickType + suffix : fallback;
}

export function playerFrame(game, player) {
    const boardFrame = game.boardArt + 1;
    if(game.wipeout == true) {
        player.gotoAndStop(game.sharkBite == true ? "sharkattacked" : "wipeout");
        return;
    }

    if(game.stabilizing == true) {
        player.gotoAndStop(trickFrame(game, "stabilizing", "stabilizing"));
        return;
    }

    if(game.grinding == true) {
        player.gotoAndStop(trickFrame(game, "grinding", "grinding"));
        getClip(player, "penguin.board").gotoAndStop(boardFrame);

        return;
    }

    if(game.balance < 100) {
        offBalanceFrame(game, player);
        return;
    }

    if(game.doingTrick == true) {
        player.gotoAndStop(game.trickType);
        return;
    }

    if(game.doingTrick == false) {
        player.gotoAndStop("normal" + game.lean);
        game.trickType = "none";
    }
}

function offBalanceFrame(game, player) {
    if(game.onWater == true) {
        player.gotoAndStop("offbalance");
        getClip(player, "penguin").gotoAndStop(Math.round(game.balance + 1));

        return;
    }

    if(game.onWater == false) {
        player.gotoAndStop("falling");
    }
}

function puffleMood(game, view) {
    const { puffle, wave } = view;
    if(wave.x > -150 && game.balance < 1) {
        puffle.gotoAndStop("gone");
        return;
    }

    if(game.puffleOnwater != true) {
        return;
    }

    const scared = game.wavespeed > game.defaultwavespeed || wave.x - puffle.x > -1500;
    puffle.gotoAndStop(scared ? "scared" : "normal");
}

export function puffleFrame(game, view) {
    puffleMood(game, view);
    if(game.puffleOnwater == true) {
        view.puffle.angle = game.puffleY * 1.5;
    }
}
