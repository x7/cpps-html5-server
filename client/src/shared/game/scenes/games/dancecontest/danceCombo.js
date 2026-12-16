import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { QUALITY_HIGH } from "./danceAnim.js";
import { COLOUR_DARK_ORANGE, COLOUR_GREEN, COLOUR_LIGHT_ORANGE, COLOUR_MAGENTA, COLOUR_PURPLE, COLOUR_RED, COLOUR_WHITE, COLOUR_YELLOW } from "./danceLights.js";
import { SPECIAL_COMBO_LOST, SPECIAL_PUFFLESPIN } from "./danceMoves.js";
import { RESULT_ALMOST, RESULT_BOO, RESULT_GOOD, RESULT_GREAT, RESULT_MISS, RESULT_PERFECT } from "./danceNotes.js";

const NOTES_PER_LEVEL = 10;
const COMBO_LEVELS = [
    { multiplier: 1, colour: COLOUR_WHITE },
    { multiplier: 2, colour: COLOUR_GREEN },
    { multiplier: 3, colour: COLOUR_YELLOW },
    { multiplier: 4, colour: COLOUR_LIGHT_ORANGE },
    { multiplier: 5, colour: COLOUR_DARK_ORANGE },
    { multiplier: 6, colour: COLOUR_RED },
    { multiplier: 8, colour: COLOUR_MAGENTA },
    { multiplier: 10, colour: COLOUR_PURPLE }
];

const POPUPS = {
    [RESULT_PERFECT]: "perfectPopup",
    [RESULT_GREAT]: "greatPopup",
    [RESULT_GOOD]: "okPopup",
    [RESULT_ALMOST]: "almostPopup",
    [RESULT_MISS]: "missPopup",
    [RESULT_BOO]: "booPopup"
};

const RATING_LABELS = ["danceBad", "danceOK", "danceGreat"];

function getComboLevel(count) {
    return Math.min(Math.floor(count / NOTES_PER_LEVEL), COMBO_LEVELS.length - 1);
}

export function getMultiplier(count) {
    return COMBO_LEVELS[getComboLevel(count)].multiplier;
}

export function updateNoteBonus(animation, type, value, score) {
    const popup = getClip(animation.movie, `score.noteHoldPopup${type}`);
    popup.gotoAndPlay(2);
    getClip(popup, "bonus").text = `+${value}`;
    getClip(animation.movie, "score.score").text = `${getText(animation.movie, "ui_score")}:`;
    getClip(animation.movie, "score.scoreValue").text = score;
}

function playStreak(score, cadenceFrame) {
    const popup = getClip(score, "streakPopup");
    popup.gotoAndPlay("animation");
    getClip(popup, "cadence").gotoAndStop(cadenceFrame);
}

function isStreak(count) {
    return (count >= 100 && count % 100 === 0) || count === 25 || count === 50 || count === 75;
}

function handleStreak(animation, score, count) {
    if(count === 75) {
        if(animation.hasPurplePuffle) {
            animation.specialMove = SPECIAL_PUFFLESPIN;
        }

        startDiscoBall(animation, score);

        return;
    }

    const streakType = Math.round(Math.random() * 100) % 2 + 1;
    const streaks = {
        25: { specialMove: 1, frame: `25NoteStreak${streakType}` },
        50: { specialMove: 2, frame: "50NoteStreak" }
    };

    const streak = streaks[count] ?? { specialMove: 3, frame: "100NoteStreak" };
    animation.specialMove = streak.specialMove;
    playStreak(score, streak.frame);
    getClip(score, "streakPopup.tween.message").text = getText(animation.movie, "ui_noteCombo", count).toUpperCase();
}

function startDiscoBall(animation, score) {
    if(animation.qualityMode !== QUALITY_HIGH) {
        return;
    }

    const ball = getClip(animation.movie, "background.discoBall");
    if(ball.currentFrame === 1) {
        ball.gotoAndPlay("75NoteStreak");
    }

    getClip(score, "streakPopup").gotoAndStop(1);
}

export function updateNoteCombo(animation, result, count, comboLost, currentScore, rating) {
    const score = getClip(animation.movie, "score");
    if(POPUPS[result] != null) {
        getClip(score, "notePopup").gotoAndPlay(POPUPS[result]);
    }

    if(isStreak(count)) {
        handleStreak(animation, score, count);
    }

    if(comboLost) {
        animation.specialMove = SPECIAL_COMBO_LOST;
        playStreak(score, "NoteStreakLost");
        getClip(score, "streakPopup.tween.message").text = getText(animation.movie, "ui_noteComboLost").toUpperCase();
    }

    const level = getComboLevel(count);
    const multiplierFrame = level + 1;
    const { colour } = COMBO_LEVELS[level];
    const shown = count >= NOTES_PER_LEVEL;
    getClip(score, "streakLabel").text = shown ? getText(animation.movie, "ui_combo").toUpperCase() : "";
    getClip(score, "streakValue").text = shown ? count : "";
    getClip(score, "multiplier").gotoAndStop(multiplierFrame);
    getClip(score, "streakLabel").setTextColor(colour);
    getClip(score, "streakValue").setTextColor(colour);
    getClip(score, "score").text = `${getText(animation.movie, "ui_score")}:`;
    getClip(score, "scoreValue").text = currentScore;

    const lit = count % NOTES_PER_LEVEL;
    for(let i = 1; i <= NOTES_PER_LEVEL; i++) {
        getClip(score, `combo.light${i}`).gotoAndStop(i <= lit ? multiplierFrame + 1 : multiplierFrame);
    }

    getClip(score, "streakPopup.cadence.speedLines").visible = animation.qualityMode === QUALITY_HIGH;
    updateCurrentRating(animation, rating, count);
}

export function updateCurrentRating(animation, rating, count) {
    const background = getClip(animation.movie, "background");
    const label = RATING_LABELS[rating];
    if(label != null) {
        getClip(background, "speakerLeft").gotoAndStop(label);
        getClip(background, "speakerRight").gotoAndStop(label);
        getClip(background, "lights").gotoAndStop(label);
    }

    let crowd = 1;
    if(count > 15) {
        crowd = 2;
    }

    if(count > 35) {
        crowd = 3;
    }

    getClip(background, "crowd").gotoAndStop(crowd);
}

export function setMultiplayerScoreVisibility(animation, visible) {
    const score = getClip(animation.movie, "score");
    getClip(score, "multiplayerLabel").text = visible ? getText(animation.movie, "ui_allScores") : "";
    getClip(score, "multiplayerNames").visible = visible;
}
