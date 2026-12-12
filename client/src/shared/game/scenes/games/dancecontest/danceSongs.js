import { danceData } from "./danceData.js";

export const MILLIS_PER_BAR = [2000, 2070, 2666, 1714, 2181, 2790];
export const SONG_LENGTH = [241, 221, 176, 288, 248, 168];
export const SONG_LENGTH_MILLIS = [123000, 117000, 124000, 130000, 139000, 118000];
export const TOTAL_SONGS = 6;
export const DIFFICULTY_EXPERT = 3;

const BEATS_PER_BAR = 4;

// [types, times, lengths] like SongData.getSongData
export function getSongData(song, difficulty) {
    const beat = MILLIS_PER_BAR[song] / BEATS_PER_BAR;
    if(difficulty === DIFFICULTY_EXPERT) {
        return getExpertSongData(beat, SONG_LENGTH[song]);
    }

    const data = danceData.songs[song][difficulty];

    return [data.types.slice(), data.beats.map((item) => item * beat), data.lengths.map((item) => item * beat)];
}

function getExpertSongData(beat, length) {
    const out = [[], [], []];
    const lastTimes = [0, 0, 0, 0];
    const add = (time, maxLength) => addNote(time, maxLength, lastTimes, beat, out);
    for(let idx = 4; idx < length; idx++) {
        expertBeat(idx, add);
    }

    add(length, 0);

    return out;
}

function chance(sides) {
    return Math.floor(Math.random() * sides) === 0;
}

function expertBeat(idx, add) {
    if(idx % 8 === 0) {
        add(idx, 4);
        if(chance(2)) {
            add(idx, 0);
        }

        return;
    }

    if(idx % 4 === 0) {
        add(idx, 4);
        if(chance(4)) {
            add(idx, 0);
        }

        return;
    }

    if(idx % 2 === 0) {
        add(idx, 2);
        return;
    }

    if(chance(4)) {
        return;
    }

    add(idx, 0);
    if(chance(4)) {
        add(idx + 0.5, 0);
    }
}

function addNote(time, maxLength, lastTimes, beat, out) {
    const length = Math.floor(Math.random() * maxLength) * beat;
    const start = time * beat;
    const type = Math.floor(Math.random() * 4);
    if(start <= lastTimes[type]) {
        return;
    }

    out[0].push(type);
    out[1].push(start);
    out[2].push(length);
    lastTimes[type] = start + length;
}

export function totalNotes(engine) {
    return engine.statsNoteBreakdown.reduce((sum, item) => sum + item, 0);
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
