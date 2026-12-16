import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";

export const JUDGE_COUNT = 14;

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
    const rate = (total, amountPerPoint) => Math.min(2, Math.round(total / amountPerPoint));
    const score = rate(game.totalGrindPoints, 20)
        + rate(game.totalTubePoints, 70)
        + rate(game.totalFlips, 2)
        + rate(game.basicTrickPoints, 100)
        + rate(game.totalSpinJumps, 4);

    // TODO: this judge fills in the score of judge 1, same as the original
    game.judgerating1score = score;
    game.judgerating4score = Math.min(game.judgerating4score, 10);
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
    game[`judgerating${judge}score`] = rating.hasNoLimit ? score : Math.min(score, 10);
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

function showJudgeName(judge) {
    return (clip, game) => {
        const nameAndScore = getClip(clip, "nameAndScore");
        if(Number(getClip(nameAndScore, "scoreBoard").text) > 5) {
            getClip(clip, "judgeface").gotoAndStop("impressed");
        }

        getClip(nameAndScore, "trickName").text = getText(game, `game_hud_judge${judge}`);
        nameAndScore.visible = true;
    };
}

function showHudJudge(judge) {
    return (clip, game) => {
        getClip(clip, "label").text = getText(game, `game_hud_judge${judge}`);
    };
}

export function judgeStops(clip, game, slots) {
    const seats = ["one", "two", "three"];
    seats.forEach((seat, position) => {
        const judge = game[slots[position]];
        getClip(clip, `judge${seat}`).gotoAndStop(judge);
        getClip(clip, `judgefront${seat}`).gotoAndStop(judge);
    });
}

function resetCompetitionTotals(game) {
    for(const { total } of Object.values(JUDGE_RATINGS)) {
        game[total] = 0;
    }

    game.challengecount = 0;
    game.totalBalance = 100;
}

export function endWaveJudges(clip, game) {
    clip.stop();
    const cutscene = getClip(clip, "cutscene");
    if(game.wave2Complete == true) {
        judgeStops(cutscene, game, ["judge7", "judge8", "judge9"]);
        resetCompetitionTotals(game);

        return;
    }

    if(game.wave1Complete == true) {
        judgeStops(cutscene, game, ["judge4", "judge5", "judge6"]);
    }

    resetCompetitionTotals(game);
}

function createHudJudgeScripts() {
    const scripts = { "hudJudge:14": showHudJudge(7) };
    for(let judge = 1; judge <= JUDGE_COUNT; judge++) {
        scripts[`hudJudge:${judge * 2 - 1}`] = showHudJudge(judge);
    }

    return scripts;
}

export const JUDGE_SCRIPTS = {
    ...createHudJudgeScripts(),
    "judges:1": (clip) => {
        getClip(clip, "nameAndScore").visible = false;
    },
    "judge1:29": showJudgeName(1),
    "judge2:28": showJudgeName(2),
    "judge3:26": showJudgeName(3),
    "judge4:27": showJudgeName(4),
    "judge5:25": showJudgeName(5),
    "judge6:25": showJudgeName(6),
    "judge7:27": showJudgeName(7),
    "judge8:26": showJudgeName(8),
    "judge9:28": showJudgeName(9),
    "judge10:25": showJudgeName(10),
    "judge11:27": showJudgeName(11),
    "judge12:28": showJudgeName(12),
    "judge13:26": showJudgeName(13),
    "judge14:30": showJudgeName(14)
};
