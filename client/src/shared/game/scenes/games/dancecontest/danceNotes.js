import { getClip } from "../timeline/player/missingClip.js";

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
const RESULT_ALREADY_PRESSED = -2;
export const RESULT_UNKNOWN = -3;

const SIDES = ["Left", "Right", "Up", "Down"];
const DOWN_ARROW_YSHIFT = 6;
const SUBDIVISION_MILLIS = 10000;
const MAX_DISTANCE_FROM_TARGET = 100;
const BUCKETS = 3;

const RESULT_DISTANCES = [
    { closerThan: 5, result: RESULT_PERFECT },
    { closerThan: 10, result: RESULT_GREAT },
    { closerThan: 25, result: RESULT_GOOD },
    { closerThan: 50, result: RESULT_ALMOST }
];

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
        pressTime: RESULT_NOT_PRESSED,
        releaseTime: RESULT_NOT_PRESSED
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
    for(let index = first; index < first + BUCKETS; index++) {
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
        if(note.noteType !== type || getNotePressResult(note) !== RESULT_NOT_PRESSED) {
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
        return RESULT_UNKNOWN;
    }

    if(Math.abs(getDistanceFromTarget(note, elapsed)) < MAX_DISTANCE_FROM_TARGET) {
        return handleNotePressEvent(note, elapsed);
    }

    return RESULT_MISS;
}

function inView(note) {
    const movie = note.manager.movie;

    return note.noteYPos + note.noteHeight > getClip(movie, "noteFade").y && note.noteYPos < getClip(movie, "noteStart").y;
}

function updateNote(note, elapsed) {
    note.noteYPos = getClip(note.manager.movie, "noteTarget").y + getDistanceFromTarget(note, elapsed);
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
    if(note.noteType === TYPE_DOWN) {
        stem.height -= DOWN_ARROW_YSHIFT;
        stem.y += DOWN_ARROW_YSHIFT;
    }
}

function hideHoldParts(note) {
    getClip(note.movie, "noteStem").visible = false;
    getClip(note.movie, "noteBase").visible = false;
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

    const stem = getClip(note.movie, "noteStem");
    stem.height = height;
    if(note.noteType === TYPE_DOWN) {
        stem.height -= DOWN_ARROW_YSHIFT;
    }

    if(note.noteType === TYPE_DOWN && stem.height <= DOWN_ARROW_YSHIFT) {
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
    const match = RESULT_DISTANCES.find(({ closerThan }) => distance < closerThan);

    return match?.result ?? RESULT_BOO;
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
