import challenges from "../../../gamedata/games/catchinwaves/challenges.json";
import { getClip } from "../timeline/player/missingClip.js";
import { finishGame, resetLevel } from "./wavesGame.js";
import { runSharkChase, changeWeather } from "./wavesWater.js";

function runChallenge(game, name) {
    const challenge = challenges[name];
    const stage = challenge.stages.find(({ until }) => game.challengecount < until);
    if(stage != null) {
        runStage(game, stage);
    }

    if(stage == null) {
        finishChallenge(game, challenge.finish);
    }

    if(game.playstyle == "survival" && game.shootingthetube == true) {
        game.wavespeed -= 1;
    }
}

function runStage(game, stage) {
    if(stage.speed != null) {
        game.wavespeed = getStageSpeed(game, stage);
    }

    if(stage.countsUp) {
        game.challengecount += 1;
    }

    if(stage.weather != null) {
        changeWeather(game, stage.weather);
    }

    game.challengecountgoal = stage.goal ?? game.challengecountgoal;
    game.playercamera = stage.camera ?? game.playercamera;
    game.debrisWarning = stage.debrisWarning ?? game.debrisWarning;
    changeDebris(game, "debris", stage.debris);
    changeDebris(game, "debris2", stage.debris2);
}

function getStageSpeed(game, { speed, sameForEveryBoard }) {
    return sameForEveryBoard ? speed : speed + game.boardupgrade;
}

function changeDebris(game, name, isShown) {
    const isAlreadyShown = isShown === true && game[name] != false;
    if(isShown != null && !isAlreadyShown) {
        game[name] = isShown;
    }
}

function finishChallenge(game, finish) {
    if(finish.speed != null) {
        game.defaultwavespeed = getStageSpeed(game, finish);
    }

    if(finish.weather != null) {
        changeWeather(game, finish.weather);
    }

    if(finish.startsShark) {
        game.sharkcount = 0;
    }

    game.wavespeed = game.defaultwavespeed;
    game.challengecount = finish.count ?? game.challengecount;
    game[finish.completes] = true;
}

function waveEndCompletion(game) {
    if(game.playstyle == "freestyle") {
        if(game.challenge1Complete == true) {
            game.wave1Complete = true;
        }

        finishOrReset(game, game.wave1Complete == true);
        return;
    }

    const last = game.playstyle == "survival" ? 4 : 3;
    for(let i = last; i >= 1; i--) {
        if(game["challenge" + i + "Complete"] == true) {
            game["wave" + i + "Complete"] = true;
            break;
        }
    }

    finishOrReset(game, game.playstyle == "survival" && game.wave4Complete == true);
}

function finishOrReset(game, finished) {
    if(finished) {
        finishGame(game.scene);
        return;
    }

    resetLevel(game.scene);
}

function sinkWave(game) {
    const water = getClip(game.root, "map.water");
    const surface = getClip(game.root, "watersurface");
    water.y += 2;
    getClip(game.root, "map.wave").y += 2;
    game.wavespeed -= 1;
    game.baseOffset -= 2;
    game.waveLimitX = -8000;
    water.gotoAndStop("waveend");
    if(game.grinding == true || game.onWater == true) {
        getClip(game.root, "player").y += 2;
    }

    if(surface.scaleY < 0.5) {
        surface.gotoAndStop("end");
        surface.x += game.playerX;
    }

    if(surface.scaleY > 0.4) {
        surface.scaleY -= 0.004;
        return;
    }

    if(game.gameplay == true) {
        game.waveOver = true;
        waveEndCompletion(game);
    }
}

function endWave(game) {
    const counting = game.challengecount < 1000;
    if(counting) {
        game.challengecount += 1;
    }

    if(!counting) {
        game.waveEnding = true;
    }

    if(game.waveOver == false && game.wipeout == false && game.waveEnding == true && game.gameplay == true) {
        sinkWave(game);
    }
}

function survivalChallenge(game) {
    if(game.challenge4Complete == true) {
        if(game.wave4Complete == false && game.wipeout == false) {
            endWave(game);
        }

        return;
    }

    if(game.challenge3Complete == true) {
        survivalFinale(game);
        return;
    }

    if(game.wipeout == false) {
        runChallenge(game, findSurvivalChallenge(game));
    }
}

function findSurvivalChallenge(game) {
    if(game.challenge2Complete == true) {
        return "challenge3survival";
    }

    return game.challenge1Complete == true ? "challenge2survival" : "challenge1survival";
}

function survivalFinale(game) {
    if(game.sharkAttack == true) {
        runSharkChase(game);
        return;
    }

    if(game.wipeout == false) {
        game.wavespeed = game.defaultwavespeed;
        game.challenge4Complete = true;
        getClip(game.root, "watersurface.watertop").gotoAndStop("show");
    }
}

export function runSurvival(game) {
    survivalChallenge(game);
    if(game.distanceTravelled < game.challengecount) {
        game.distanceTravelled = game.challengecount;
    }
}

export function runCompetition(game) {
    if(game.wipeout == true) {
        return;
    }

    const challenge = findCompetitionChallenge(game);
    if(challenge == null) {
        endWave(game);
        return;
    }

    runChallenge(game, challenge);
}

function findCompetitionChallenge(game) {
    if(game.challenge3Complete == true) {
        return null;
    }

    if(game.wave2Complete == true) {
        return "challenge3competition";
    }

    if(game.challenge2Complete == true) {
        return null;
    }

    if(game.wave1Complete == true) {
        return "challenge2competition";
    }

    return game.challenge1Complete == true ? null : "challenge1competition";
}

export function runFreestyle(game) {
    if(game.wave1Complete == false && game.challenge1Complete == true && game.wipeout == false) {
        const ui = getClip(game.root, "screeninterface");
        getClip(ui, "tips").visible = false;
        getClip(ui, "speedhelper").visible = false;
        getClip(ui, "gouparrow").visible = false;
        endWave(game);

        return;
    }

    if(game.challenge1Complete == false && game.wipeout == false) {
        runChallenge(game, "challenge1freestyle");
    }
}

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
