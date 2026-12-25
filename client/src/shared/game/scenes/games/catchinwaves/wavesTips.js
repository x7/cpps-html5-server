import { getText } from "../timeline/timelineGameHelper.js";
import { getClip } from "../timeline/player/missingClip.js";
import { hitTestPoint } from "../timeline/player/timelineHits.js";
import { STAMPS } from "./wavesHelper.js";
import { earnStamp } from "../../../minigames/gameStamps.js";

const TIPS = [
    { flag: "completedNothing", text: "tips_steer", helper: "still", check: checkSteering },
    { flag: "completedSteering", text: "tips_steer", helper: "show", check: checkUpDown },
    { flag: "completedLeaning", text: "tips_lean", helper: "showslow", check: checkLean },
    { flag: "completedTube", text: "tips_shoot_tube", helper: "showslow", check: checkTube },
    { flag: "completedPullAhead", text: "tips_speed", helper: "show", check: checkPull },
    { flag: "completedBackflip", text: "tips_backflip", helper: "showbackflip", check: checkBackflip },
    { flag: "completedFrontflip", text: "tips_frontflip", helper: "showfrontflip", check: checkFrontflip },
    { flag: "completedGrinding", text: "tips_grind", helper: "hide", check: checkGrinding },
    { flag: "completedWave", text: "tips_wave", check: (game) => checkTrick(game, "wave", "completedWave") },
    { flag: "completedSit", text: "tips_lay_back", check: (game) => checkTrick(game, "sit", "completedSit") },
    { flag: "completedHandstand", text: "tips_handstand", check: (game) => checkTrick(game, "handstand", "completedHandstand") },
    { flag: "completedDance", text: "tips_dance", check: checkDance },
    { flag: "completedSpin", text: "tips_spin", check: checkSpin },
    { flag: "completedTrickGrind", text: "tips_trick_grind", check: checkTrickGrind }
];

export function resetTips(game) {
    game.steeringTest = 0;
    game.completedTips = false;
    for(const { flag } of TIPS) {
        game[flag] = false;
    }
}

function finishTip(game) {
    getClip(game.root, "screeninterface.tips").gotoAndPlay("donetip");
}

function checkSteering(game) {
    const helper = getClip(game.root, "screeninterface.speedhelper");
    const hovering = !helper.removed && hitTestPoint(helper, game.mouseX, game.mouseY);
    game.steeringTest += hovering && game.gameplay == true ? 1 : 0.1;
    if(game.steeringTest > 20) {
        finishTip(game);
        game.completedNothing = true;
        game.steeringTest = 0;
    }
}

function checkUpDown(game) {
    if(game.playerY > 14 && game.gameplay == true) {
        game.steeringTest += 1;
    }

    if(game.playerY < -14 && game.gameplay == true) {
        game.steeringTest += 1;
    }

    if(game.steeringTest > 400) {
        finishTip(game);
        game.completedSteering = true;
        game.steeringTest = 0;
    }
}

function checkLean(game) {
    if(game.playerX > 38 && game.gameplay == true) {
        game.forwardTest = true;
    }

    if(game.playerX < 21 && game.gameplay == true) {
        game.backTest = true;
    }

    if(game.forwardTest == true && game.backTest == true) {
        finishTip(game);
        delete game.backTest;
        delete game.forwardTest;
        game.completedLeaning = true;
    }
}

function checkTube(game) {
    if(game.gameplay == true && game.shotTheTube == true) {
        finishTip(game);
        delete game.shotTheTube;
        game.completedTube = true;
    }
}

function checkPull(game) {
    if(game.pulledAhead == true && game.gameplay == true) {
        finishTip(game);
        delete game.pulledAhead;
        game.completedPullAhead = true;
    }
}

function fallBackToPull(game) {
    game.pulledAhead = false;
    game.completedPullAhead = false;
    finishTip(game);
    getClip(game.root, "screeninterface.speedhelper").gotoAndStop("show");
    game.steeringTest = 0;
}

function checkFlip(game, flags, direction) {
    const turns = Math.round(game.flipAngle / 360);
    if(game.flipSpeed * direction > 0 && turns * direction > 0) {
        game[flags.did] = true;
    }

    const gap = getClip(game.root, "player").x - getClip(game.root, "wave").x;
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

    if(game.onWater == true && game.playerY > -20 && game.showsMouseUpArrow == true) {
        getClip(game.root, "screeninterface.gouparrow").gotoAndPlay("show");
    }
}

function checkBackflip(game) {
    checkFlip(game, { did: "didBackflip", done: "doneBackflip", complete: "completedBackflip" }, -1);
}

function checkFrontflip(game) {
    checkFlip(game, { did: "didFrontflip", done: "doneFrontflip", complete: "completedFrontflip" }, 1);
}

function checkGrinding(game) {
    if(game.mostGrindPoints > 2 && game.grindPoints > 2 && game.gameplay == true) {
        finishTip(game);
        game.completedGrinding = true;
        delete game.showsMouseUpArrow;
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
        game.totalSpinJumps = 0;
        finishTip(game);
        game.completedDance = true;
    }
}

function checkSpin(game) {
    if(game.totalSpinJumps > 0 && game.gameplay == true) {
        finishTip(game);
        game.completedSpin = true;
    }
}

function checkTrickGrind(game) {
    if(game.holdPoints > 0 && game.grindPoints >= 10 && game.gameplay == true) {
        finishTip(game);
        game.completedTrickGrind = true;
        game.finalTipWait = 0;
    }
}

function checkComplete(game) {
    if(game.finalTipWait < 200) {
        game.finalTipWait += 1;
        return;
    }

    finishTip(game);
    delete game.finalTipWait;
    game.completedTips = true;
    earnStamp(STAMPS.graduate);
}

function chooseTip(game, tip) {
    game.currentTip = getText(game, game.balance < 80 ? "tips_balance" : tip);
}

function showHelper(game, frame) {
    if(frame == null) {
        return;
    }

    const helper = getClip(game.root, "screeninterface.speedhelper");
    if(frame === "hide" || game.wipeout != false) {
        helper.gotoAndStop("hide");
        return;
    }

    helper.gotoAndStop(frame);
    helper.y = getClip(game.root, "map.water").y;
}

export function showTips(game) {
    const tip = TIPS.find(({ flag }) => game[flag] == false);
    if(tip != null) {
        chooseTip(game, tip.text);
        showHelper(game, tip.helper);
        tip.check(game);

        return;
    }

    chooseTip(game, "tips_complete");
    checkComplete(game);
}
