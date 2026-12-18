import { playMusic } from "../timeline/timelineGameHelper.js";

export const SONGS = [
    { name: "Penguin Band Boogie", millisPerBar: 2000, beats: 241, lengthMillis: 123000, recordColour: 0xee4444 },
    { name: "The Generic Way", millisPerBar: 2070, beats: 221, lengthMillis: 117000, recordColour: 0x33ccff },
    { name: "Epic Win!", millisPerBar: 2666, beats: 176, lengthMillis: 124000, recordColour: 0x33cc00 },
    { name: "Let's Bounce!", millisPerBar: 1714, beats: 288, lengthMillis: 130000, recordColour: 0xffccff },
    { name: "Go West", millisPerBar: 2181, beats: 248, lengthMillis: 139000, recordColour: 0xad5fc6 },
    { name: "Patrick's Jig", millisPerBar: 2790, beats: 168, lengthMillis: 118000, recordColour: 0xffff00 }
];

export const COLOURS = {
    white: 0xefefef,
    offWhite: 0xd9d9d9,
    green: 0xccff33,
    yellow: 0xffff00,
    lightOrange: 0xffcc00,
    darkOrange: 0xff8810,
    red: 0xff4b33,
    magenta: 0xda00da,
    purple: 0x7a7ad4,
    darkBlue: 0x5a85b4
};

export const DIFFICULTY_EASY = 0;
export const DIFFICULTY_MEDIUM = 1;
export const DIFFICULTY_HARD = 2;
export const DIFFICULTY_EXPERT = 3;

export const FIRST_MEMBER_SONG = 3;

const BEATS_PER_BAR = 4;

export function getTimer() {
    return Math.round(performance.now());
}

export function startMusic(scene, isFirst) {
    const clip = isFirst ? 1 : Math.floor(Math.random() * 7) + 1;
    const music = playMusic(scene, `musicclip${clip}`, 0.5, false);
    music.once("complete", () => {
        if(scene.gameState.music === music) {
            startMusic(scene, false);
        }
    });
}

export function showMultiplayerUnavailable(scene) {
    scene.showFeatureNotAdded();
    const errorScene = scene.sceneManager.get("ErrorScene");
    if(errorScene == null) {
        return;
    }

    scene.sceneManager.sendToTop("ErrorScene");
    scene.input.enabled = false;
    errorScene.events.once("shutdown", () => {
        scene.input.enabled = true;
    });
}

export function getBeatLength({ millisPerBar }) {
    return millisPerBar / BEATS_PER_BAR;
}

export function getSongNotes(scene, songId, difficulty) {
    const song = SONGS[songId];
    const beatLength = getBeatLength(song);
    if(difficulty === DIFFICULTY_EXPERT) {
        return createExpertNotes(beatLength, song.beats);
    }

    const { types, beats, lengths } = scene.timeline.data.songs[songId][difficulty];

    return types.map((type, position) => ({
        type: type,
        time: beats[position] * beatLength,
        length: lengths[position] * beatLength
    }));
}

function createExpertNotes(beatLength, songBeats) {
    const notes = [];
    const add = (beat, maxBeats) => addNote(notes, beatLength, beat, maxBeats);
    for(let beat = BEATS_PER_BAR; beat < songBeats; beat++) {
        addExpertBeat(beat, add);
    }

    add(songBeats, 0);

    return notes;
}

function chance(sides) {
    return Math.floor(Math.random() * sides) === 0;
}

function addExpertBeat(beat, add) {
    if(beat % 4 === 0) {
        add(beat, 4);
        if(chance(beat % 8 === 0 ? 2 : 4)) {
            add(beat, 0);
        }

        return;
    }

    if(beat % 2 === 0) {
        add(beat, 2);
        return;
    }

    if(chance(4)) {
        return;
    }

    add(beat, 0);
    if(chance(4)) {
        add(beat + 0.5, 0);
    }
}

function addNote(notes, beatLength, beat, maxBeats) {
    const length = Math.floor(Math.random() * maxBeats) * beatLength;
    const time = beat * beatLength;
    const type = Math.floor(Math.random() * 4);
    const lastNote = notes.findLast((note) => note.type === type);
    if(lastNote == null || time > lastNote.time + lastNote.length) {
        notes.push({ type, time, length });
    }
}

function totalNotes(engine) {
    return Object.values(engine.statsNoteBreakdown).reduce((total, item) => total + item, 0);
}

export function getNoteHitPercentage(engine) {
    return Math.round(engine.statsNotesHit / totalNotes(engine) * 1000) / 10;
}

export function getCoinsWon(score) {
    if(score <= 10000) {
        return Math.round(score / 25);
    }

    return 400 + Math.round((score - 10000) / 100);
}
