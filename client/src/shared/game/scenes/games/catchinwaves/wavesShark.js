import { getClip } from "../timeline/player/missingClip.js";
import { hitTestPoint } from "../timeline/player/timelineHits.js";
import { earnStamp, STAMPS } from "./wavesStamps.js";

function removeShark(game) {
    game.sharkAttack = false;
    getClip(game.root, "shark").gotoAndStop("gone");
    getClip(game.root, "shark").remove();
    delete game.sharkcount;
}

function sharkChase(game, shark, player) {
    if(shark.x < -100) {
        shark.x = -100;
    }

    shark.x += game.wavespeed;
    shark.gotoAndStop("normal");
    if(shark.x < player.x) {
        shark.x += game.sharkSpeed;
        game.sharkSpeed += 0.01;

        return;
    }

    if(shark.x >= player.x) {
        game.sharkcount += 1;
    }
}

function sharkBite(game, shark, player) {
    shark.gotoAndStop("bite");
    shark.x += game.wavespeed / 2;
    if(shark.x < player.x - 1600) {
        removeShark(game);
    }

    if(game.sharkEnergy < 1) {
        removeShark(game);
    }
}

function sharkMove(game, shark, player) {
    if(game.sharkcount < 1) {
        sharkChase(game, shark, player);
        return;
    }

    if(game.sharkcount < 2) {
        sharkBite(game, shark, player);
    }
}

export function runSharkChase(game) {
    earnStamp(game, STAMPS.shark);
    const shark = getClip(game.root, "shark");
    const player = getClip(game.root, "player");
    getClip(game.root, "wave").x -= 6;
    shark.y = getClip(game.root, "map.water").y + 400;
    if(game.wipeout == true) {
        shark.x += 100 - game.playerX;
    }

    sharkMove(game, shark, player);
    if(hitTestPoint(getClip(game.root, "shark.shark.shark"), player.x, player.y)) {
        game.falling = true;
        player.angle = 0;
        game.balance = 80;
        if(game.onWater == true) {
            game.sharkBite = true;
        }
    }
}
