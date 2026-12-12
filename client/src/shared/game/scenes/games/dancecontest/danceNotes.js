import { mc } from "./danceHelper.js";
import { attachMovie, createEmptyMovieClip, removeMovieClip } from "./danceClip.js";

export const TYPE_LEFT = 0;
export const TYPE_RIGHT = 1;
export const TYPE_UP = 2;
export const TYPE_DOWN = 3;

export const RESULT_PERFECT = 0;
export const RESULT_GREAT = 1;
export const RESULT_GOOD = 2;
export const RESULT_ALMOST = 3;
export const RESULT_BOO = 4;
export const RESULT_MISS = 5;
export const RESULT_NOT_PRESSED = -1;
export const RESULT_ALREADY_PRESSED = -2;
export const RESULT_UNKNOWN = -3;

const SIDES = ["Left", "Right", "Up", "Down"];
const DOWN_ARROW_YSHIFT = 6;
const SUBDIVISION_MILLIS = 10000;
const MAX_DISTANCE_FROM_TARGET = 100;
const BUCKETS = 3;

// distance thresholds, anything further is a boo
const RESULT_LIMITS = [[5, RESULT_PERFECT], [10, RESULT_GREAT], [25, RESULT_GOOD], [50, RESULT_ALMOST]];

export function createNoteManager(movie) {
    movie.visible = false;

    return { movie: movie, noteData: [], timeOnScreen: 3500 };
}

function travel(manager) {
    return mc(manager.movie, "noteStart").y - mc(manager.movie, "noteTarget").y;
}

function newNote(manager, type, time, duration) {
    const movie = manager.movie;
    const note = {
        manager: manager,
        noteType: type,
        noteTime: time,
        noteDuration: duration ?? 0,
        autoReleased: false,
        movie: null,
        pressTime: RESULT_NOT_PRESSED,
        releaseTime: RESULT_NOT_PRESSED
    };

    note.noteHeight = travel(manager) * note.noteDuration / manager.timeOnScreen;
    note.noteYPos = mc(movie, "noteStart").y;
    note.noteXPos = mc(movie, `noteTarget${SIDES[type]}`).x;

    return note;
}

export function initNotes(manager, types, times, lengths, timeOnScreen) {
    manager.timeOnScreen = timeOnScreen;
    manager.noteData = [];
    for(let i = 0; i < types.length; i++) {
        const idx = Math.floor(times[i] / SUBDIVISION_MILLIS);
        if(manager.noteData[idx] == null) {
            manager.noteData[idx] = [];
        }

        manager.noteData[idx].push(newNote(manager, types[i], times[i], lengths[i]));
    }

    manager.movie.visible = true;
}

// notes in the 3 buckets around now
function nearNotes(manager, elapsed) {
    const first = Math.floor(elapsed / SUBDIVISION_MILLIS) - 1;
    const ret = [];
    for(let idx = first; idx < first + BUCKETS; idx++) {
        ret.push(...(manager.noteData[idx] ?? []));
    }

    return ret;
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
    let ret = null;
    let best = 0;
    for(const note of nearNotes(manager, elapsed)) {
        if(note.noteType !== type || getNotePressResult(note) !== RESULT_NOT_PRESSED) {
            continue;
        }

        const distance = Math.abs(getDistanceFromTarget(note, elapsed));
        if(ret == null || distance < best) {
            ret = note;
            best = distance;
        }
    }

    return ret;
}

export function handleNotePress(manager, type, elapsed, closest) {
    const note = closest ?? getClosestValidNote(manager, type, elapsed);
    if(note == null) {
        return RESULT_UNKNOWN;
    }

    if(Math.abs(getDistanceFromTarget(note, elapsed)) < MAX_DISTANCE_FROM_TARGET) {
        return handleNotePressEvent(note, elapsed);
    }

    return RESULT_MISS;
}

// note

function inView(note) {
    const movie = note.manager.movie;

    return note.noteYPos + note.noteHeight > mc(movie, "noteFade").y && note.noteYPos < mc(movie, "noteStart").y;
}

function updateNote(note, elapsed) {
    note.noteYPos = mc(note.manager.movie, "noteTarget").y + getDistanceFromTarget(note, elapsed);
    if(!inView(note)) {
        const missed = getNotePressResult(note) === RESULT_NOT_PRESSED && note.movie != null;
        destroyNote(note);

        return !missed;
    }

    if(note.movie == null) {
        addNote(note);
    }

    if(getNotePressResult(note) === RESULT_NOT_PRESSED) {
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
    const depth = parent.getNextHighestDepth();
    const side = SIDES[note.noteType];
    if(note.noteDuration <= 0) {
        note.movie = attachMovie(parent, `notePress${side}`, name, depth);
        return;
    }

    note.movie = createEmptyMovieClip(parent, name, depth);
    attachMovie(note.movie, `noteBase${side}`, "noteBase", 1);
    attachMovie(note.movie, `noteStem${side}`, "noteStem", 2);
    attachMovie(note.movie, `notePress${side}`, "noteTop", 3);
    const stem = mc(note.movie, "noteStem");
    stem.height = note.noteHeight;
    mc(note.movie, "noteBase").y = note.noteHeight;
    if(note.noteType === TYPE_DOWN) {
        stem.height -= DOWN_ARROW_YSHIFT;
        stem.y += DOWN_ARROW_YSHIFT;
    }
}

function hideHoldParts(note) {
    mc(note.movie, "noteStem").visible = false;
    mc(note.movie, "noteBase").visible = false;
}

function resizeNote(note, elapsed) {
    if(getNoteReleaseResult(note) !== RESULT_NOT_PRESSED) {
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

    const stem = mc(note.movie, "noteStem");
    stem.height = height;
    if(note.noteType === TYPE_DOWN) {
        stem.height -= DOWN_ARROW_YSHIFT;
    }

    if(note.noteType === TYPE_DOWN && stem.height <= DOWN_ARROW_YSHIFT) {
        hideHoldParts(note);
    }

    mc(note.movie, "noteBase").y = height;
}

function destroyNote(note) {
    if(note.movie == null) {
        return;
    }

    removeMovieClip(note.movie);
    note.movie = null;
}

function playParts(note, label) {
    for(const part of ["noteTop", "noteBase", "noteStem"]) {
        mc(note.movie, part).gotoAndPlay(label);
    }
}

function handleNotePressEvent(note, time) {
    if(note.pressTime !== RESULT_NOT_PRESSED) {
        return RESULT_ALREADY_PRESSED;
    }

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
    for(const [limit, result] of RESULT_LIMITS) {
        if(distance < limit) {
            return result;
        }
    }

    return RESULT_BOO;
}

export function getNotePressResult(note) {
    if(note.pressTime === RESULT_NOT_PRESSED) {
        return RESULT_NOT_PRESSED;
    }

    return resultFor(Math.abs(getDistanceFromTarget(note, note.pressTime)));
}

export function handleNoteReleaseEvent(note, time) {
    if(note.releaseTime !== RESULT_NOT_PRESSED) {
        return RESULT_ALREADY_PRESSED;
    }

    if(note.pressTime === RESULT_NOT_PRESSED) {
        return RESULT_NOT_PRESSED;
    }

    note.releaseTime = time;
    if(note.movie != null && note.noteDuration > 0) {
        playParts(note, "fade");
    }

    return getNoteHoldLength(note);
}

export function getNoteReleaseResult(note) {
    if(note.releaseTime === RESULT_NOT_PRESSED) {
        return RESULT_NOT_PRESSED;
    }

    return resultFor(Math.abs(getDistanceFromTarget(note, note.releaseTime - note.noteDuration)));
}

export function getNoteHoldLength(note) {
    return Math.min(note.releaseTime - note.pressTime, note.noteDuration);
}

function getDistanceFromTarget(note, time) {
    return travel(note.manager) * (note.noteTime - time) / note.manager.timeOnScreen;
}
