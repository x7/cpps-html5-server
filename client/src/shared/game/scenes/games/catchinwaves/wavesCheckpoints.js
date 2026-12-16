import { getClip } from "../timeline/player/missingClip.js";

function competitionCount(game) {
    const checkpoint = getCompetitionCheckpoint(game);
    if(checkpoint != null) {
        game.challengecount = game.challengecount > checkpoint ? checkpoint : 0;
    }
}

function getCompetitionCheckpoint(game) {
    if(game.challenge1Complete == false) {
        return 1000;
    }

    if(game.wave1Complete == false) {
        return 900;
    }

    if(game.challenge2Complete == false) {
        return 1400;
    }

    if(game.wave2Complete == false) {
        return 900;
    }

    if(game.challenge3Complete == false) {
        return 1400;
    }

    return game.wave3Complete == false ? 900 : null;
}

function survivalSecondCount(game) {
    if(game.challengecount > 8300) {
        game.challengecount = 8301;
    }

    game.challengecount = game.challengecount > 6999 ? 7000 : 5900;
}

function survivalFirstCount(game) {
    if(game.challengecount > 4500) {
        game.challengecount = 4501;
        return;
    }

    if(game.challengecount > 3100) {
        game.challengecount = 3101;
        game.debris = true;
        game.debrisWarning = false;

        return;
    }

    game.challengecount = 2100;
}

function survivalCount(game) {
    game.playercamera = "freeroam";
    getClip(game.root, "playerswake.ripples").y = 0;
    game.debris = false;
    game.debris2 = false;
    if(game.challenge3Complete == true) {
        game.challengecount = 10000;
        return;
    }

    if(game.challenge2Complete == true) {
        survivalSecondCount(game);
        return;
    }

    if(game.challenge1Complete == true) {
        survivalFirstCount(game);
        return;
    }

    game.challengecount = game.challengecount > 1000 ? 1001 : 0;
}

export function resetCounts(game) {
    if(game.playstyle == "freestyle" && game.challenge1Complete == true) {
        game.challengecount = 900;
    }

    if(game.playstyle == "competition") {
        competitionCount(game);
    }

    if(game.playstyle == "survival") {
        survivalCount(game);
    }
}
