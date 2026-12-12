import { mc, localeText } from "./wavesHelper.js";
import { detectAchievement } from "./wavesTricks.js";
import { hitTestPoint } from "./wavesClip.js";

const TIP_STEPS = [
    ["playerhasCompletednothing", "tips_steer", "still", checkSteering],
    ["playerhasCompletedsteerupdown", "tips_steer", "show", checkUpDown],
    ["playerhasCompletedleanforwardback", "tips_lean", "showslow", checkLean],
    ["playerhasCompletedshootingthetube", "tips_shoot_tube", "showslow", checkTube],
    ["playerhasCompletedpullahead", "tips_speed", "show", checkPull],
    ["playerhasCompletedbackflip", "tips_backflip", "showbackflip", checkBackflip],
    ["playerhasCompletedfrontflip", "tips_frontflip", "showfrontflip", checkFrontflip],
    ["playerhasCompletedgrinding", "tips_grind", "hide", checkGrinding],
    ["playerhasCompletedwave", "tips_wave", null, (game) => checkTrick(game, "wave", "playerhasCompletedwave")],
    ["playerhasCompletedsit", "tips_lay_back", null, (game) => checkTrick(game, "sit", "playerhasCompletedsit")],
    ["playerhasCompletedhandstand", "tips_handstand", null, (game) => checkTrick(game, "handstand", "playerhasCompletedhandstand")],
    ["playerhasCompleteddance", "tips_dance", null, checkDance],
    ["playerhasCompletedspin", "tips_spin", null, checkSpin],
    ["playerhasCompletedtrickgrind", "tips_trick_grind", null, checkTrickGrind]
];

function finishTip(game) {
    mc(game.root, "screeninterface.tips").gotoAndPlay("donetip");
}

function checkSteering(game) {
    const helper = mc(game.root, "screeninterface.speedhelper");
    const hovering = !helper.removed && hitTestPoint(helper, game.mouseX, game.mouseY, true);
    game.steeringtest += hovering && game.gameplay == true ? 1 : 0.1;
    if(game.steeringtest > 20) {
        finishTip(game);
        game.playerhasCompletednothing = true;
        game.steeringtest = 0;
    }
}

function checkUpDown(game) {
    if(game.playerY > 14 && game.gameplay == true) {
        game.steeringtest += 1;
    }

    if(game.playerY < -14 && game.gameplay == true) {
        game.steeringtest += 1;
    }

    if(game.steeringtest > 400) {
        finishTip(game);
        game.playerhasCompletedsteerupdown = true;
        game.steeringtest = 0;
    }
}

function checkLean(game) {
    if(game.playerX > 38 && game.gameplay == true) {
        game.forwardtest = true;
    }

    if(game.playerX < 21 && game.gameplay == true) {
        game.backtest = true;
    }

    if(game.forwardtest == true && game.backtest == true) {
        finishTip(game);
        delete game.backtest;
        delete game.forwardtest;
        game.playerhasCompletedleanforwardback = true;
    }
}

function checkTube(game) {
    if(game.gameplay == true && game.shotthetube == true) {
        finishTip(game);
        delete game.shotthetube;
        game.playerhasCompletedshootingthetube = true;
    }
}

function checkPull(game) {
    if(game.pulledahead == true && game.gameplay == true) {
        finishTip(game);
        delete game.pulledahead;
        game.playerhasCompletedpullahead = true;
    }
}

function fallBackToPull(game) {
    game.pulledahead = false;
    game.playerhasCompletedpullahead = false;
    finishTip(game);
    mc(game.root, "screeninterface.speedhelper").gotoAndStop("show");
    game.steeringtest = 0;
}

function checkFlip(game, flags, direction) {
    const turns = Math.round(game.flipdegree / 360);
    if(game.flipspeed * direction > 0 && turns * direction > 0) {
        game[flags.did] = true;
    }

    const gap = mc(game.root, "player").x - mc(game.root, "wave").x;
    const finished = game[flags.done] == true && game.gameplay == true;
    if(finished) {
        finishTip(game);
        delete game[flags.did];
        delete game[flags.done];
        game[flags.complete] = true;
    }

    if(!finished && gap < 2000) {
        fallBackToPull(game);
    }

    if(game.onwater == true && game.playerY > -20 && game.showmouseuparrow == true) {
        mc(game.root, "screeninterface.gouparrow").gotoAndPlay("show");
    }
}

function checkBackflip(game) {
    checkFlip(game, { did: "didabackflip", done: "doneabackflip", complete: "playerhasCompletedbackflip" }, -1);
}

function checkFrontflip(game) {
    checkFlip(game, { did: "didafrontflip", done: "doneafrontflip", complete: "playerhasCompletedfrontflip" }, 1);
}

function checkGrinding(game) {
    if(game.mostgrindpoints > 2 && game.grindpoints > 2 && game.gameplay == true) {
        finishTip(game);
        game.playerhasCompletedgrinding = true;
        delete game.showmouseuparrow;
    }
}

function checkTrick(game, trickType, flag) {
    if(game.trickType == trickType && game.gameplay == true) {
        finishTip(game);
        game[flag] = true;
    }
}

function checkDance(game) {
    if(game.trickType == "dance" && game.gameplay == true) {
        game.totalspinjumps = 0;
        finishTip(game);
        game.playerhasCompleteddance = true;
    }
}

function checkSpin(game) {
    if(game.totalspinjumps > 0 && game.gameplay == true) {
        finishTip(game);
        game.playerhasCompletedspin = true;
    }
}

function checkTrickGrind(game) {
    if(game.holdpoints > 0 && game.grindpoints >= 10 && game.gameplay == true) {
        finishTip(game);
        game.playerhasCompletedtrickgrind = true;
        game.finaltipwait = 0;
    }
}

function checkComplete(game) {
    if(game.finaltipwait < 200) {
        game.finaltipwait += 1;
        return;
    }

    finishTip(game);
    delete game.finaltipwait;
    game.playerhasCompletedtips = true;
    if(game.didLessonDone == false) {
        game.didLessonDone = true;
        detectAchievement(game, 98);
    }
}

function chooseTip(game, tip) {
    game.currentTip = localeText(game.balance < 80 ? "tips_balance" : tip);
}

function showHelper(game, frame) {
    if(frame == null) {
        return;
    }

    const helper = mc(game.root, "screeninterface.speedhelper");
    if(frame === "hide" || game.wipeout != false) {
        helper.gotoAndStop("hide");
        return;
    }

    helper.gotoAndStop(frame);
    helper.y = mc(game.root, "map.water").y;
}

export function displaytips(game) {
    for(const [flag, tip, helper, check] of TIP_STEPS) {
        if(game[flag] == false) {
            chooseTip(game, tip);
            showHelper(game, helper);
            check(game);

            return;
        }
    }

    chooseTip(game, "tips_complete");
    checkComplete(game);
}
