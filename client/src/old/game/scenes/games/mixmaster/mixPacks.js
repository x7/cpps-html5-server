const ASSET_PATH = "assets/games/mixmaster/sound";
const START = 100;
const STOP = 0;
const MUTE = -1;

export const MIX_PACKS = [
    { name: "classic", id: 500, label: 0xee4444, loopSeconds: 3.5556, barLength: 889 },
    { name: "festival", id: 506, item: 5038, label: 0x33ccff, loopSeconds: 7.1111, barLength: 889 },
    { name: "jungle", id: 505, item: 5039, label: 0x33cc00, loopSeconds: 6.1936, barLength: 774 },
    { name: "funky", id: 504, item: 5037, label: 0xad5fc6, loopSeconds: 8.3478, barLength: 1043.5 },
    { name: "desibel", id: 503, item: 5071, label: 0xffff00, loopSeconds: 7.5, barLength: 937.5 },
    { name: "houseblend", id: 502, item: 5072, label: 0xc01298, loopSeconds: 7.5, barLength: 937.5 },
    { name: "reggaetron", id: 501, item: 5070, label: 0xff9900, loopSeconds: 9.6, barLength: 1200 },
    { name: "halloween", id: 507, item: 5121, label: 0xff9900, loopSeconds: 13.7143, barLength: 889 }
];

export const DRUM_LOOPS = ["drumLoopHihatMinimal", "drumLoopBongos", "drumLoopHihats", "drumLoopFlatBeats", "drumLoopFunkyHouse", "drumLoopDeepHouse"];
export const MELODY_LOOPS = ["melodyTrumpet", "melodyGuitarWahwah", "melodyGuitar", "melodyRhodesLowpitch", "melodyRhodesHighpitch"];
export const BASS_LOOPS = ["bassLineLive", "bassLineFilter", "bassLineSynth"];
const LOOPS = [...DRUM_LOOPS, ...MELODY_LOOPS, ...BASS_LOOPS];

// the place in this list is the number a saved mix uses
const SOUNDS = [
    null, "effectCowbell", "effectKlaxon", "effectCops", "effectEep", "effectWhistle",
    "effectRewindDeck10", "effectRewindDeck4", "effectRewindDeck6", "effectRewindDeck8", "effectRewindDeck2",
    "effectRewindDeck7", "effectRewindDeck11", "effectRewindDeck3", "effectRewindDeck5", "effectRewindDeck1", "effectRewindDeck9",
    "keyCLow", null, "keyCSharp", "keyD", "keyDSharp", "keyE", "keyF", "keyFSharp", "keyG", "keyGSharp", "keyA", "keyASharp", "keyB", "keyCHigh",
    ...BASS_LOOPS, ...DRUM_LOOPS, ...MELODY_LOOPS,
    "effectChopDmShort", "effectWahDmShort", "effectChopAmShort", "effectRideReverse", "effectJungleBird", "effectWahDm7Long", "effectWahAm7Long", "effectRide"
];

export function getSoundKey(pack, sound) {
    return `mixmaster_${pack.name}_${sound}`;
}

export function getLoops(pack) {
    return Object.fromEntries(LOOPS.map((name) => [name, { key: getSoundKey(pack, name), seconds: pack.loopSeconds }]));
}

export function getPackSounds(pack) {
    return SOUNDS.filter((sound) => sound != null).map((sound) => ({ key: getSoundKey(pack, sound), path: `${ASSET_PATH}/${pack.name}/${sound}.mp3` }));
}

export class MixRecording {
    constructor(pack, startTime) {
        this.startTime = startTime;
        this.actions = [[0, pack.id], [0, START]];
    }

    add(sound, time) {
        this.addAction(SOUNDS.indexOf(sound), time);
    }

    addMute(time) {
        this.addAction(MUTE, time);
    }

    finish(time) {
        this.addAction(STOP, time);

        return this.actions.map((action) => action.join(",")).join("|");
    }

    addAction(id, time) {
        this.actions.push([Math.round(time - this.startTime), id]);
    }
}

export function readMix(song) {
    const [[, packId], ...actions] = song.split("|").map((action) => action.split(",").map(Number));
    const pack = MIX_PACKS.find(({ id }) => id === packId) ?? MIX_PACKS[0];
    const [duration] = actions[actions.length - 1];
    const events = actions.filter(([, id]) => id === MUTE || SOUNDS[id] != null).map(([time, id]) => readAction(pack, time, id));

    return { sounds: getPackSounds(pack), loops: getLoops(pack), events: events, duration: duration };
}

function readAction(pack, time, id) {
    if(id === MUTE) {
        return { time: time, mute: true };
    }

    const sound = SOUNDS[id];

    return LOOPS.includes(sound) ? { time: time, loop: sound } : { time: time, sound: getSoundKey(pack, sound) };
}
