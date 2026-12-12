import { mc } from "./wavesHelper.js";

const JUDGE_RATINGS = {
    1: ["totalgrindpoints", 20, true],
    2: ["totaltubepoints", 150, true],
    3: ["totalflips", 2, true],
    5: ["basictrickpoints", 300, true],
    6: ["totalspinjumps", 4, true],
    7: ["totalbalance", 10, true],
    8: ["totaltrickgrindpoints", 30, true],
    9: ["totalwavestand", 110, true],
    10: ["totalsitstand", 110, true],
    11: ["totalhanddance", 110, false],
    12: ["totalwavedance", 110, true],
    13: ["totalbreakdance", 110, true],
    14: ["totalsitwave", 110, true]
};

const EVERYTHING_PARTS = [["totalgrindpoints", 20], ["totaltubepoints", 70], ["totalflips", 2], ["basictrickpoints", 100], ["totalspinjumps", 4]];

function judgeSlots(game) {
    if(game.wave2Complete == true) {
        return ["judge7", "judge8", "judge9"];
    }

    if(game.wave1Complete == true) {
        return ["judge4", "judge5", "judge6"];
    }

    return ["judge1", "judge2", "judge3"];
}

function rateEverything(game) {
    let total = 0;
    for(const [name, divisor] of EVERYTHING_PARTS) {
        total += Math.min(2, Math.round(game[name] / divisor));
    }

    game.judgerating1score = total;
    if(game.judgerating4score > 10) {
        game.judgerating4score = 10;
    }
}

function rateJudge(game, judge) {
    if(judge == 4) {
        rateEverything(game);
        return;
    }

    const rating = JUDGE_RATINGS[judge];
    if(rating == null) {
        return;
    }

    const [name, divisor, capped] = rating;
    if(judge == 14 && game.totalsitwave == undefined) {
        game.totalsitwave = 0;
    }

    const key = "judgerating" + judge + "score";
    game[key] = Math.round(game[name] / divisor);
    if(game[key] > 10 && capped) {
        game[key] = 10;
    }

    if(game[key] > 10) {
        game.judgerating11scoree = 10;
    }
}

function scoreOf(game, judge) {
    return game["judgerating" + judge + "score"];
}

export function determinejudgescores(game) {
    for(const slot of judgeSlots(game)) {
        rateJudge(game, game[slot]);
    }

    let total = 0;
    for(let i = 1; i <= 9; i++) {
        total += scoreOf(game, game["judge" + i]);
    }

    game.judgeaverage = Math.round(total / 9);
}

function showBar(game, index, judge) {
    const scores = mc(game.root, "screeninterface.judgescores");
    const score = scoreOf(game, judge);
    const bar = mc(scores, "bar" + index);
    const face = mc(scores, "judgebarface" + index);
    if(!(score > 0)) {
        bar.gotoAndStop(1);
        face.gotoAndStop("judge" + judge + "normal");

        return;
    }

    bar.gotoAndStop(score);
    face.gotoAndStop("judge" + judge + (score > 9 ? "impressed" : "normal"));
}

export function displayjudgescores(game) {
    const slots = judgeSlots(game);
    for(let i = 0; i < slots.length; i++) {
        showBar(game, i + 1, game[slots[i]]);
    }
}
