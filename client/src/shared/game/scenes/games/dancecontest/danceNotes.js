import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { COLOURS } from "./danceHelper.js";

const SIDES = ["Left", "Right", "Up", "Down"];
const DOWN_ARROW_YSHIFT = 6;
const SUBDIVISION_MILLIS = 10000;

const NOTES_PER_LEVEL = 10;
const COMBO_LEVELS = [
    { multiplier: 1, colour: COLOURS.white },
    { multiplier: 2, colour: COLOURS.green },
    { multiplier: 3, colour: COLOURS.yellow },
    { multiplier: 4, colour: COLOURS.lightOrange },
    { multiplier: 5, colour: COLOURS.darkOrange },
    { multiplier: 6, colour: COLOURS.red },
    { multiplier: 8, colour: COLOURS.magenta },
    { multiplier: 10, colour: COLOURS.purple }
];

const RATING_LABELS = ["danceBad", "danceOK", "danceGreat"];

export function createNoteManager(movie) {
    movie.visible = false;

    return { movie: movie, noteData: [], timeOnScreen: 3500 };
}

function travel(manager) {
    return getClip(manager.movie, "noteStart").y - getClip(manager.movie, "noteTarget").y;
}

function newNote(manager, { type, time, length }) {
    const movie = manager.movie;
    const note = {
        manager: manager,
        noteType: type,
        noteTime: time,
        noteDuration: length,
        autoReleased: false,
        movie: null,
        pressTime: null,
        releaseTime: null
    };

    note.noteHeight = travel(manager) * note.noteDuration / manager.timeOnScreen;
    note.noteYPos = getClip(movie, "noteStart").y;
    note.noteXPos = getClip(movie, `noteTarget${SIDES[type]}`).x;

    return note;
}

export function initNotes(manager, notes, timeOnScreen) {
    manager.timeOnScreen = timeOnScreen;
    manager.noteData = [];
    for(const note of notes) {
        const part = Math.floor(note.time / SUBDIVISION_MILLIS);
        manager.noteData[part] = manager.noteData[part] ?? [];
        manager.noteData[part].push(newNote(manager, note));
    }

    manager.movie.visible = true;
}

function nearNotes(manager, elapsed) {
    const first = Math.floor(elapsed / SUBDIVISION_MILLIS) - 1;
    const result = [];
    for(let index = first; index < first + 3; index++) {
        result.push(...(manager.noteData[index] ?? []));
    }

    return result;
}

export function updateNotes(manager, elapsed) {
    const missed = [];
    for(const note of nearNotes(manager, elapsed)) {
        if(!updateNote(note, elapsed)) {
            missed.push(note);
        }
    }

    return missed;
}

export function destroyNotes(manager) {
    for(const bucket of manager.noteData) {
        for(const note of bucket ?? []) {
            destroyNote(note);
        }
    }
}

export function hideNotes(manager) {
    manager.movie.visible = false;
}

export function getClosestValidNote(manager, type, elapsed) {
    let result = null;
    let best = 0;
    for(const note of nearNotes(manager, elapsed)) {
        if(note.noteType !== type || note.pressTime != null) {
            continue;
        }

        const distance = Math.abs(getDistanceFromTarget(note, elapsed));
        if(result == null || distance < best) {
            result = note;
            best = distance;
        }
    }

    return result;
}

export function handleNotePress(manager, type, elapsed, closest) {
    const note = closest ?? getClosestValidNote(manager, type, elapsed);
    if(note == null) {
        return null;
    }

    if(Math.abs(getDistanceFromTarget(note, elapsed)) < 100) {
        return handleNotePressEvent(note, elapsed);
    }

    return "miss";
}

function inView(note) {
    const movie = note.manager.movie;

    return note.noteYPos + note.noteHeight > getClip(movie, "noteFade").y && note.noteYPos < getClip(movie, "noteStart").y;
}

function updateNote(note, elapsed) {
    note.noteYPos = getClip(note.manager.movie, "noteTarget").y + getDistanceFromTarget(note, elapsed);
    if(!inView(note)) {
        const missed = note.pressTime == null && note.movie != null;
        destroyNote(note);

        return !missed;
    }

    if(note.movie == null) {
        addNote(note);
    }

    if(note.pressTime == null) {
        note.movie.x = note.noteXPos;
        note.movie.y = note.noteYPos;

        return true;
    }

    if(note.noteDuration > 0) {
        resizeNote(note, elapsed);
    }

    return true;
}

function addNote(note) {
    const parent = note.manager.movie;
    const name = `note_${note.noteType}_${Math.round(note.noteTime)}`;
    const depth = parent.nextLayer;
    const side = SIDES[note.noteType];
    if(note.noteDuration <= 0) {
        note.movie = parent.attach(`notePress${side}`, name, depth);
        return;
    }

    note.movie = parent.createEmpty(name, depth);
    note.movie.attach(`noteBase${side}`, "noteBase", 1);
    note.movie.attach(`noteStem${side}`, "noteStem", 2);
    note.movie.attach(`notePress${side}`, "noteTop", 3);
    const stem = getClip(note.movie, "noteStem");
    stem.height = note.noteHeight;
    getClip(note.movie, "noteBase").y = note.noteHeight;
    if(SIDES[note.noteType] === "Down") {
        stem.height -= DOWN_ARROW_YSHIFT;
        stem.y += DOWN_ARROW_YSHIFT;
    }
}

function hideHoldParts(note) {
    getClip(note.movie, "noteStem").visible = false;
    getClip(note.movie, "noteBase").visible = false;
}

function resizeNote(note, elapsed) {
    if(note.releaseTime != null) {
        return;
    }

    const left = note.noteDuration + note.pressTime - elapsed;
    const height = travel(note.manager) * left / note.manager.timeOnScreen;
    if(height < 0) {
        hideHoldParts(note);
        handleNoteReleaseEvent(note, elapsed);
        note.autoReleased = true;

        return;
    }

    const stem = getClip(note.movie, "noteStem");
    stem.height = height;
    if(SIDES[note.noteType] === "Down") {
        stem.height -= DOWN_ARROW_YSHIFT;
    }

    if(SIDES[note.noteType] === "Down" && stem.height <= DOWN_ARROW_YSHIFT) {
        hideHoldParts(note);
    }

    getClip(note.movie, "noteBase").y = height;
}

function destroyNote(note) {
    if(note.movie == null) {
        return;
    }

    note.movie.remove();
    note.movie = null;
}

function playParts(note, label) {
    for(const part of ["noteTop", "noteBase", "noteStem"]) {
        getClip(note.movie, part).gotoAndPlay(label);
    }
}

function handleNotePressEvent(note, time) {
    note.pressTime = time;
    if(note.movie != null && note.noteDuration === 0) {
        note.movie.gotoAndPlay("hit");
    }

    if(note.movie != null && note.noteDuration > 0) {
        playParts(note, "hold");
    }

    return getNotePressResult(note);
}

function resultFor(distance) {
    if(distance < 5) {
        return "perfect";
    }

    if(distance < 10) {
        return "great";
    }

    if(distance < 25) {
        return "good";
    }

    return distance < 50 ? "almost" : "boo";
}

export function getNotePressResult(note) {
    if(note.pressTime == null) {
        return null;
    }

    return resultFor(Math.abs(getDistanceFromTarget(note, note.pressTime)));
}

export function handleNoteReleaseEvent(note, time) {
    if(note.releaseTime != null || note.pressTime == null) {
        return;
    }

    note.releaseTime = time;
    if(note.movie != null && note.noteDuration > 0) {
        playParts(note, "fade");
    }
}

export function getNoteHoldLength(note) {
    return Math.min(note.releaseTime - note.pressTime, note.noteDuration);
}

function getDistanceFromTarget(note, time) {
    return travel(note.manager) * (note.noteTime - time) / note.manager.timeOnScreen;
}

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
            animation.specialMove = "danceSpecial4";
        }

        startDiscoBall(animation, score);

        return;
    }

    const streakType = Math.round(Math.random() * 100) % 2 + 1;
    const streaks = {
        25: { specialMove: "danceSpecial1", frame: `25NoteStreak${streakType}` },
        50: { specialMove: "danceSpecial2", frame: "50NoteStreak" }
    };

    const streak = streaks[count] ?? { specialMove: "danceSpecial3", frame: "100NoteStreak" };
    animation.specialMove = streak.specialMove;
    playStreak(score, streak.frame);
    getClip(score, "streakPopup.tween.message").text = getText(animation.movie, "ui_noteCombo", count).toUpperCase();
}

function startDiscoBall(animation, score) {
    if(animation.qualityMode !== "high") {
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
    getClip(score, "notePopup").gotoAndPlay(result === "good" ? "okPopup" : `${result}Popup`);

    if(isStreak(count)) {
        handleStreak(animation, score, count);
    }

    if(comboLost) {
        animation.specialMove = "comboLost";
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

    getClip(score, "streakPopup.cadence.speedLines").visible = animation.qualityMode === "high";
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
