import { DOWN, LEFT, RIGHT, UP } from "../keys.js";
import { pressMenuKey } from "./danceMenu.js";
import {
    getClosestValidNote,
    getNoteHoldLength,
    getNotePressResult,
    getNoteReleaseResult,
    handleNotePress,
    handleNoteReleaseEvent,
    RESULT_NOT_PRESSED,
    RESULT_UNKNOWN,
    TYPE_DOWN,
    TYPE_LEFT,
    TYPE_RIGHT,
    TYPE_UP
} from "./danceNotes.js";
import { handleHoldBonus, handleScoreUpdate } from "./danceScore.js";

const KEY_TYPES = {
    [LEFT]: TYPE_LEFT,
    [RIGHT]: TYPE_RIGHT,
    [UP]: TYPE_UP,
    [DOWN]: TYPE_DOWN
};

export function handleKeyDown(engine, code) {
    if(engine.closed) {
        return;
    }

    if(!engine.isPlayingGame) {
        pressMenuKey(engine.menu, code);
        return;
    }

    const type = KEY_TYPES[code];
    if(type == null || engine.keysDown[code]) {
        return;
    }

    engine.keysDown[code] = true;
    const closest = getClosestValidNote(engine.notes, type, engine.elapsedTimeMillis);
    const result = handleNotePress(engine.notes, type, engine.elapsedTimeMillis, closest);
    if(result === RESULT_UNKNOWN) {
        return;
    }

    engine.keyPresses.push(closest);
    handleScoreUpdate(engine, result);
}

export function handleKeyUp(engine, code) {
    const type = KEY_TYPES[code];
    if(!engine.isPlayingGame || type == null || !engine.keysDown[code]) {
        return;
    }

    engine.keysDown[code] = false;

    for(let index = engine.keyPresses.length - 1; index > 0; index--) {
        const note = engine.keyPresses[index];
        if(note.noteType === type && releaseNote(engine, note)) {
            break;
        }
    }
}

function releaseNote(engine, note) {
    let release = note.autoReleased;
    note.autoReleased = false;
    if(getNoteReleaseResult(note) === RESULT_NOT_PRESSED && note.noteDuration > 0) {
        release = true;
    }

    if(!release) {
        return false;
    }

    handleNoteReleaseEvent(note, engine.elapsedTimeMillis);
    handleHoldBonus(engine, note.noteType, getNotePressResult(note), getNoteHoldLength(note));

    return true;
}
