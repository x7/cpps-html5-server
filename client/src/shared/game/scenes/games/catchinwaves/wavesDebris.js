import { getClip } from "../timeline/player/missingClip.js";
import { hitTestClip } from "../timeline/player/timelineHits.js";
import { random } from "./wavesHelper.js";

function debrisX(game, ripples) {
    if(game.debrisWarning == false) {
        return 1280 - ripples.x;
    }

    if(game.debrisWarning == true) {
        return 1600 - ripples.x;
    }

    return undefined;
}

function placePiece(game, ripples, debri, hazardName, hazardDepth) {
    debri.x = debrisX(game, ripples);
    debri.y = random(300) + 301;
    debri.gotoAndStop(random(3) + 1);
    const hazard = game.root.attach("hazard", hazardName, hazardDepth);
    hazard.x = 700;
    hazard.y = debri.y + ripples.y;
}

function spawnDebris(game, ripples, flag, name, depth) {
    if(game[flag] != true) {
        return;
    }

    const debri = ripples.attach("debrisice", name, depth);
    placePiece(game, ripples, debri, name === "debri" ? "hazard" : "hazard2", depth);
    game[flag] = "placed";
}

function recycleDebris(game, ripples, flag, name) {
    const debri = getClip(ripples, name);
    if(!(debri.x < -800 - ripples.x) || game[flag] == false) {
        return;
    }

    placePiece(game, ripples, debri, name === "debri" ? "hazard" : "hazard2", 6000);
}

function debrisHit(game, name) {
    const debri = getClip(game.root, "playerswake.ripples." + name);
    const player = getClip(game.root, "player");
    if(debri.removed || !hitTestClip(debri, getClip(player, "board"))) {
        return;
    }

    if(game.doingTrick == true) {
        game.balance -= 100;
        return;
    }

    game.balance -= player.x < 200 ? 20 : 10;
}

export function placeDebris(game) {
    if(!(game.gameplay == true && game.wipeout == false)) {
        return;
    }

    const ripples = getClip(game.root, "playerswake.ripples");
    if(ripples.removed) {
        return;
    }

    spawnDebris(game, ripples, "debris", "debri", 6000);
    spawnDebris(game, ripples, "debris2", "debri2", 6001);
    recycleDebris(game, ripples, "debris", "debri");
    recycleDebris(game, ripples, "debris2", "debri2");
    debrisHit(game, "debri");
    debrisHit(game, "debri2");
}
