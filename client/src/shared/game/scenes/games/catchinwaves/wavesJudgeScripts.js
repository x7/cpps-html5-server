import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";

const JUDGE_COUNT = 14;
const TRICK_TOTALS = [
    "totalGrindPoints",
    "totalTubePoints",
    "totalFlips",
    "basicTrickPoints",
    "totalSpinJumps",
    "totalTrickGrindPoints",
    "totalWaveStand",
    "totalSitStand",
    "totalHandDance",
    "totalWaveDance",
    "totalBreakdance",
    "totalSitWave"
];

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
    for(const total of TRICK_TOTALS) {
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
