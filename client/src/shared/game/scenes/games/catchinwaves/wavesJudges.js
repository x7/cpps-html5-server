import { getClip } from "../timeline/player/missingClip.js";

const MAX_SCORE = 10;

const JUDGE_RATINGS = {
    1: { total: "totalGrindPoints", amountPerPoint: 20 },
    2: { total: "totalTubePoints", amountPerPoint: 150 },
    3: { total: "totalFlips", amountPerPoint: 2 },
    5: { total: "basicTrickPoints", amountPerPoint: 300 },
    6: { total: "totalSpinJumps", amountPerPoint: 4 },
    7: { total: "totalBalance", amountPerPoint: 10 },
    8: { total: "totalTrickGrindPoints", amountPerPoint: 30 },
    9: { total: "totalWaveStand", amountPerPoint: 110 },
    10: { total: "totalSitStand", amountPerPoint: 110 },
    11: { total: "totalHandDance", amountPerPoint: 110, hasNoLimit: true },
    12: { total: "totalWaveDance", amountPerPoint: 110 },
    13: { total: "totalBreakdance", amountPerPoint: 110 },
    14: { total: "totalSitWave", amountPerPoint: 110 }
};

const ALL_ROUND_RATINGS = [
    { total: "totalGrindPoints", amountPerPoint: 20 },
    { total: "totalTubePoints", amountPerPoint: 70 },
    { total: "totalFlips", amountPerPoint: 2 },
    { total: "basicTrickPoints", amountPerPoint: 100 },
    { total: "totalSpinJumps", amountPerPoint: 4 }
];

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
    let score = 0;
    for(const { total, amountPerPoint } of ALL_ROUND_RATINGS) {
        score += Math.min(2, Math.round(game[total] / amountPerPoint));
    }

    // TODO: this judge fills in the score of judge 1, same as the original
    game.judgerating1score = score;
    game.judgerating4score = Math.min(game.judgerating4score, MAX_SCORE);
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

    if(judge == 14 && game.totalSitWave == undefined) {
        game.totalSitWave = 0;
    }

    const score = Math.round(game[rating.total] / rating.amountPerPoint);
    game[`judgerating${judge}score`] = rating.hasNoLimit ? score : Math.min(score, MAX_SCORE);
}

function scoreOf(game, judge) {
    return game["judgerating" + judge + "score"];
}

export function updateJudgeScores(game) {
    for(const slot of judgeSlots(game)) {
        rateJudge(game, game[slot]);
    }

    let total = 0;
    for(let i = 1; i <= 9; i++) {
        total += scoreOf(game, game["judge" + i]);
    }

    game.judgeAverage = Math.round(total / 9);
}

function showBar(game, index, judge) {
    const scores = getClip(game.root, "screeninterface.judgescores");
    const score = scoreOf(game, judge);
    const bar = getClip(scores, "bar" + index);
    const face = getClip(scores, "judgebarface" + index);
    if(!(score > 0)) {
        bar.gotoAndStop(1);
        face.gotoAndStop("judge" + judge + "normal");

        return;
    }

    bar.gotoAndStop(score);
    face.gotoAndStop("judge" + judge + (score > 9 ? "impressed" : "normal"));
}

export function showJudgeScores(game) {
    const slots = judgeSlots(game);
    for(let i = 0; i < slots.length; i++) {
        showBar(game, i + 1, game[slots[i]]);
    }
}
