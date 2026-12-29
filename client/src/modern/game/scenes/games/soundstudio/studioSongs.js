const ASSET_PATH = "assets/games/soundstudio/sound";
const END = "ffff";

export const SOUND_COUNT = 40;
export const LOOP_COUNT = 25;
export const MAX_SONG_TIME = 180000;

export const STUDIO_MOVIE = {
    assetKey: "soundstudio",
    assetPath: "assets/games/soundstudio",
    fontPath: "assets/fonts",
    options: { masksText: true, masksHits: true }
};

const GENRES = [
    { name: "pop", loopSeconds: 7.559 },
    { name: "rock", loopSeconds: 7.1111 },
    { name: "dance", loopSeconds: 7.68 },
    { name: "dubstep", loopSeconds: 6.7605 },
    { name: "spooky", loopSeconds: 16 }
];

export function getSoundKey(genreId, sound) {
    return `soundstudio_${GENRES[genreId].name}_${sound}`;
}

export function getGenreSounds(genreId) {
    const { name } = GENRES[genreId];

    return Array.from({ length: SOUND_COUNT }, (_, sound) => ({ key: getSoundKey(genreId, sound), path: `${ASSET_PATH}/${name}/${sound}.mp3` }));
}

export function getGenreLoops(genreId) {
    const { loopSeconds } = GENRES[genreId];

    return Object.fromEntries(Array.from({ length: LOOP_COUNT }, (_, sound) => [sound, { key: getSoundKey(genreId, sound), seconds: loopSeconds }]));
}

// a song is the genre and then the pressed buttons with their time, both as hex

export class StudioRecording {
    constructor(genreId, startTime) {
        this.startTime = startTime;
        this.parts = [genreId];
    }

    add(grid, time) {
        const buttons = parseInt(grid.map(Number).join(""), 2).toString(16);
        this.addPart(buttons, time);
    }

    finish(time) {
        this.addPart(END, time);

        return this.parts.join(",");
    }

    addPart(buttons, time) {
        const songTime = Math.min(Math.round(time - this.startTime), MAX_SONG_TIME);
        this.parts.push(`${buttons}|${songTime.toString(16)}`);
    }
}

export function readStudioSong(song) {
    const [genre, ...parts] = song.split(",");
    const genreId = Number(genre);
    const [, endTime] = parts.pop().split("|");
    const events = [];
    let lastGrid = [];
    for(const part of parts) {
        const [buttons, time] = part.split("|");
        const grid = readGrid(buttons);
        events.push(...getChanges(genreId, lastGrid, grid, parseInt(time, 16)));
        lastGrid = grid;
    }

    return { sounds: getGenreSounds(genreId), loops: getGenreLoops(genreId), events: events, duration: parseInt(endTime, 16) };
}

function readGrid(buttons) {
    const bits = parseInt(buttons, 16).toString(2).padStart(SOUND_COUNT, "0");

    return Array.from(bits, (bit) => bit === "1");
}

function getChanges(genreId, lastGrid, grid, time) {
    const changes = [];
    grid.forEach((isOn, sound) => {
        if(sound < LOOP_COUNT && isOn !== (lastGrid[sound] ?? false)) {
            changes.push({ time: time, loop: String(sound), isOn: isOn });
        }

        if(sound >= LOOP_COUNT && isOn) {
            changes.push({ time: time, sound: getSoundKey(genreId, sound), cutsLast: true });
        }
    });

    return changes;
}
