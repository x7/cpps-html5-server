import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { DIFFICULTY_EXPERT, DIFFICULTY_HARD, getCoinsWon, getNoteHitPercentage } from "./danceSongs.js";
import { RESULT_GREAT, RESULT_PERFECT } from "./danceNotes.js";

const NOTE_STATS = {
    perfectNotes: "game_note_perfect",
    greatNotes: "game_note_great",
    goodNotes: "game_note_good",
    almostNotes: "game_note_almost",
    booNotes: "game_note_boo",
    missNotes: "game_note_miss"
};

export function getPostGameStatsSpeechBubble(engine) {
    const percent = `${getNoteHitPercentage(engine)}%`;
    const lines = [
        getText(engine, "menu_singleplayer_rating"),
        getText(engine, "menu_multiplayer_postgame_score", engine.currentScore),
        getText(engine, "menu_singleplayer_rating_note_percent", percent),
        getText(engine, "menu_singleplayer_rating_biggest_combo", engine.statsLongestChain)
    ];

    return lines.join("\n");
}

function ratingKey(engine, percent) {
    const breakdown = engine.statsNoteBreakdown;
    if(percent < 50) {
        return "menu_singleplayer_rating_D";
    }

    if(percent < 75) {
        return "menu_singleplayer_rating_C";
    }

    if(percent < 100) {
        return "menu_singleplayer_rating_B";
    }

    if(breakdown[RESULT_PERFECT] === engine.statsTotalNotes) {
        return "menu_singleplayer_rating_AAA";
    }

    if(breakdown[RESULT_PERFECT] + breakdown[RESULT_GREAT] === engine.statsTotalNotes) {
        return "menu_singleplayer_rating_AA";
    }

    return "menu_singleplayer_rating_A";
}

export function showStats(clip, engine) {
    const rating = getText(engine, ratingKey(engine, getNoteHitPercentage(engine)));
    getClip(clip, "overallRating").text = `${rating}\n`.toUpperCase();
    Object.entries(NOTE_STATS).forEach(([field, textKey], result) => {
        getClip(clip, field).text = `${getText(engine, textKey)}: ${engine.statsNoteBreakdown[result]}`.toUpperCase();
    });
}

function levelUpText(engine, percent) {
    const difficulty = engine.currentDifficulty;
    if(percent >= 85 && percent < 95 && difficulty !== DIFFICULTY_EXPERT && difficulty !== DIFFICULTY_HARD) {
        return ` ${getText(engine, "menu_singleplayer_level_up")}`;
    }

    if(percent < 95) {
        return "";
    }

    const keys = { [DIFFICULTY_HARD]: "menu_singleplayer_level_up_hard", [DIFFICULTY_EXPERT]: "menu_singleplayer_level_up_expert" };

    return ` ${getText(engine, keys[difficulty] ?? "menu_singleplayer_level_up")}`;
}

function resultKey(percent) {
    if(percent < 66) {
        return "menu_singleplayer_result_bad";
    }

    if(percent < 85) {
        return "menu_singleplayer_result_OK";
    }

    return percent < 95 ? "menu_singleplayer_result_great" : "menu_singleplayer_result_awesome";
}

export function getJudgesOpinion(engine) {
    const percent = getNoteHitPercentage(engine);
    const coins = getText(engine, "menu_singleplayer_coinswon", getCoinsWon(engine.currentScore));

    return `${getText(engine, resultKey(percent))} ${coins}${levelUpText(engine, percent)}`;
}
