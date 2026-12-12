import { ASSET_KEY, danceData } from "./danceData.js";

const MUSIC_CLIPS = 7;
const MUSIC_VOLUME = 0.5;

function nothing() {
}

export const NULL_CLIP = {
    removed: true,
    named: {},
    vars: {},
    children: [],
    x: 0,
    y: 0,
    text: "",
    visible: false,
    totalFrames: 0,
    currentFrame: 0,
    gotoAndStop: nothing,
    gotoAndPlay: nothing,
    play: nothing,
    stop: nothing,
    setRGB: nothing,
    setTextFormat: nothing
};

export function mc(base, path) {
    let target = base;
    for(const part of path.split(".")) {
        if(target == null || target.removed || target.named == null) {
            return NULL_CLIP;
        }

        target = part === "_parent" ? target.parent : target.named[part];
    }

    if(target == null || target.removed) {
        return NULL_CLIP;
    }

    return target;
}

export function localeText(key) {
    return danceData.locale[key] ?? "";
}

// %0, %1... in the locale strings
export function localeReplaced(key, values) {
    let ret = localeText(key);
    for(let i = 0; i < values.length; i++) {
        ret = ret.split(`%${i}`).join(String(values[i]));
    }

    return ret;
}

export function getTimer() {
    return Math.round(performance.now());
}

export function soundKey(name) {
    return ASSET_KEY + name;
}

export function playSound(scene, name, volume) {
    const key = soundKey(name);
    if(!scene.cache.audio.exists(key)) {
        return null;
    }

    const sound = scene.sound.add(key, { volume: volume ?? 1 });
    sound.once("complete", () => sound.destroy());
    sound.play();

    return sound;
}

// night club music: clip 1 first, then random clips back to back
export function startMusic(scene, first) {
    const game = scene.gameState;
    stopMusic(scene);
    const idx = first ? 1 : Math.floor(Math.random() * MUSIC_CLIPS) + 1;
    const music = scene.sound.add(soundKey(`musicclip${idx}`), { volume: MUSIC_VOLUME });
    music.once("complete", () => {
        if(game.music === music) {
            startMusic(scene, false);
        }
    });

    game.music = music;
    music.play();
}

export function stopMusic(scene) {
    const game = scene.gameState;
    if(game.music == null) {
        return;
    }

    const music = game.music;
    game.music = null;
    music.stop();
    music.destroy();
}

// only the game's own sounds, the paused room music has to keep its place
function stopGameSounds(scene) {
    for(const sound of [...scene.sound.getAllPlaying()]) {
        if(sound.key.startsWith(ASSET_KEY)) {
            sound.stop();
            sound.destroy();
        }
    }
}

export function releaseGame(scene) {
    const game = scene.gameState;
    if(game.closed) {
        return;
    }

    game.closed = true;
    stopMusic(scene);
    stopGameSounds(scene);
    scene.input.setDefaultCursor("default");
    scene.showWorld();
}

export function closeGame(scene) {
    if(scene.gameState.closed) {
        return;
    }

    releaseGame(scene);
    scene.sceneManager.stop(scene.sys.settings.key);
}
