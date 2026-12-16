function lockedCamera(player, target) {
    if(Math.round(player.x) == target) {
        player.x = target;
        return;
    }

    player.x += player.x > target ? -1 : 1;
}

function easingCamera(game, player) {
    if(player.x > game.playercamera) {
        player.x -= (player.x - game.playercamera) / 20;
        return;
    }

    if(player.x < game.playercamera) {
        player.x += 1;
        return;
    }

    if(player.x == game.playercamera) {
        game.playercamera = "freeroam";
    }
}

function freeCamera(game, player) {
    if(game.balance < 100) {
        player.x += (game.balance - 100) / 10;
    }

    if(!(game.balance < 100) && game.playerY > 0 && game.onWater == true) {
        player.x += game.playerY / 4;
    }

    if(player.x >= 480) {
        player.x = 480;
    }

    if(!(game.challengecount < game.challengecountgoal)) {
        return;
    }

    if(player.x >= 480 && game.playerY > 0) {
        game.challengecount += Math.round(game.playerY / 10);
        return;
    }

    if(game.stylePointsCount > game.challengecount) {
        game.challengecount += 1;
    }
}

export function camera(game, player) {
    if(!(game.gameplay == true && game.wipeout == false)) {
        return;
    }

    if(game.playercamera == 480) {
        lockedCamera(player, 480);
    }

    if(game.playercamera == 200) {
        easingCamera(game, player);
    }

    if(game.playercamera == "freeroam") {
        freeCamera(game, player);
    }
}
