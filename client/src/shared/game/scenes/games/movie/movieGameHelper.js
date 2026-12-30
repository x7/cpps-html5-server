import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { createMovie, createMovieView, destroyMasks, listGroups, releaseGroup, renderMovie, resetMaskTextures, useMovie } from "./moviePlayer.js";

const MAX_TICKS_PER_FRAME = 5;

export function createGameMovie(scene) {
    scene.ui = scene.cache.json.get(scene.assetKey + "ui");
    useMovie(scene.ui, scene.cache.json.get(scene.assetKey + "movie"), scene.assetKey, scene.movieOptions);

    scene.waiting = false;
    scene.music = null;
    scene.tickAccumulator = 0;
    scene.bodyColor = scene.getBodyColor();
    scene.loadingGroups = new Set();
    scene.keys = addKeys(scene);

    const movieHolder = scene.add.container(0, 0);
    scene.startGame(movieHolder);
    scene.movieHolder = movieHolder;

    scene.input.on("pointermove", (pointer) => scene.moveMouse(pointer));
    scene.input.on("pointerdown", (pointer) => scene.pressMouse(pointer));
    scene.input.on("pointerup", (pointer) => scene.releaseMouse(pointer));
    scene.events.once("shutdown", () => {
        scene.closed = true;
        scene.input.setDefaultCursor("default");
        removeKeys(scene);
        releaseAllGroups(scene);
    });

    render(scene);
    scene.afterRender();
}

export function startMovie(scene, parent, scripts, settings) {
    const movieScripts = useReadableNames({ ops: {}, ...scripts }, settings?.names);
    const movie = createMovie(scene, movieScripts, settings);
    movie.view = createMovieView(scene, parent);

    return movie;
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}

export function countTicks(scene, delta) {
    const tickTime = 1000 / scene.ui.frameRate;
    const waited = Math.min(scene.tickAccumulator + delta, tickTime * MAX_TICKS_PER_FRAME);
    const ticks = Math.floor(waited / tickTime);
    scene.tickAccumulator = waited - ticks * tickTime;

    return ticks;
}

function addKeys(scene) {
    const { keyboard } = scene.input;
    if(scene.keyCodes.length > 0) {
        keyboard.addCapture(scene.keyCodes);
    }

    return Object.fromEntries(scene.keyCodes.map((code) => [code, keyboard.addKey(code, false)]));
}

function removeKeys(scene) {
    const { keyboard } = scene.input;
    if(scene.keyCodes.length > 0) {
        keyboard.removeCapture(scene.keyCodes);
    }

    for(const code of scene.keyCodes) {
        keyboard.removeKey(code);
    }
}

export function isKeyDown(scene, code) {
    return scene.keys[code]?.isDown === true;
}

export function queueMovie(scene) {
    const uiKey = scene.assetKey + "ui";
    if(scene.cache.json.exists(uiKey)) {
        queueAssets(scene, scene.cache.json.get(uiKey));
        return;
    }

    scene.load.json(uiKey, `${scene.assetPath}/data/ui.json`);
    scene.load.json(scene.assetKey + "movie", `${scene.assetPath}/data/movie.json`);
    scene.load.once(`filecomplete-json-${uiKey}`, (key, type, ui) => {
        queueAssets(scene, ui);
    });
}

function queueAssets(scene, ui) {
    for(const group of getFirstGroups(scene, ui)) {
        queueGroup(scene, group);
    }

    for(const [name, file] of Object.entries(ui.sounds)) {
        if(!scene.cache.audio.exists(scene.assetKey + name)) {
            scene.load.audio(scene.assetKey + name, `${scene.assetPath}/sound/${file}`);
        }
    }

    for(const font of ui.fonts) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.FONT,
            name: (scene.movieOptions.fontKey ?? "") + font,
            paths: [`${scene.fontPath}/${font}.ttf`]
        });
    }
}

function getFirstGroups(scene, ui) {
    const pages = ui.pages?.slice(0, 2).flat() ?? [];

    return new Set(ui.commonGroups.concat(scene.firstGroups, pages));
}

export function queueGroup(scene, group) {
    if(hasGroup(scene, group)) {
        return;
    }

    const { path, prefix } = scene.getGroupFolder(group);
    scene.load.multiatlas(scene.assetKey + group, `${path}/atlas/${prefix}${group}.json`, `${path}/atlas/`);
}

export function hasGroup(scene, group) {
    return scene.textures.exists(scene.assetKey + group);
}

export function loadGroups(scene, groups, onLoaded = () => {}) {
    const missing = groups.filter((group) => !hasGroup(scene, group));
    if(missing.length === 0) {
        onLoaded();
        return;
    }

    for(const group of missing.filter((name) => !scene.loadingGroups.has(name))) {
        scene.loadingGroups.add(group);
        queueGroup(scene, group);
    }

    scene.load.once("complete", () => {
        scene.loadingGroups.clear();
        if(!scene.closed) {
            onLoaded();
        }
    });
    scene.load.start();
}

export function releaseGroups(scene, keptGroups) {
    const unused = [...listGroups()].filter((group) => !keptGroups.includes(group) && hasGroup(scene, group));
    for(const group of unused) {
        releaseGroup(scene.movie, group);
    }
}

function releaseAllGroups(scene) {
    destroyMasks(scene.movie.view);
    resetMaskTextures();
    const ours = scene.textures.getTextureKeys().filter((key) => key.startsWith(scene.assetKey));
    for(const key of ours) {
        scene.textures.remove(key);
    }
}

export function loadMissing(scene) {
    const { missing, used } = scene.movie.view;
    if(missing.size === 0 || scene.waiting) {
        return;
    }

    const groups = [...missing];
    if(scene.movieOptions.releasesUnused) {
        releaseGroups(scene, scene.ui.commonGroups.concat([...used], groups));
    }

    scene.waiting = true;
    loadGroups(scene, groups, () => {
        scene.waiting = false;
        render(scene);
    });
}

export function playSound(scene, name, { loops = 1, part = null, ...config } = {}) {
    const key = scene.assetKey + name;
    if(scene.closed || !scene.cache.audio.exists(key)) {
        return null;
    }

    const sound = scene.sound.add(key, config);
    const marker = part == null ? "" : addPart(sound, part, config);
    let left = loops;
    sound.on("complete", () => {
        left--;
        if(left > 0 && !scene.closed) {
            sound.play(marker);
            return;
        }

        sound.destroy();
    });
    sound.play(marker);

    return sound;
}

function addPart(sound, { start = 0, end = sound.totalDuration }, config) {
    const duration = Math.min(end, sound.totalDuration) - start;
    sound.addMarker({ name: "part", start: start, duration: duration, config: config });

    return "part";
}

export function playFrameSound(scene, sound) {
    if(typeof sound === "string") {
        return playSound(scene, sound);
    }

    const { name, volume = 1, loops = 1, single = false, start, end } = sound;
    const key = scene.assetKey + name;
    if(single && scene.sound.getAllPlaying().some((playing) => playing.key === key)) {
        return null;
    }

    const part = start == null && end == null ? null : { start, end };

    return playSound(scene, name, { volume: volume, loops: loops, part: part });
}

export function createSound(scene, name, volume = 100, pan = 0) {
    let playing = [];

    return {
        start: (loop) => {
            const started = playSound(scene, name, { volume: volume / 100, pan: pan, loop: loop === true });
            playing = [...playing, started].filter((sound) => sound?.isPlaying);
        },
        setVolume: (value) => {
            volume = value;
            for(const sound of playing) {
                if(sound.manager == null) {
                    continue;
                }

                sound.setVolume(value / 100);
            }
        }
    };
}

export function stopSound(sound) {
    if(sound?.isPlaying) {
        sound.stop();
        sound.destroy();
    }
}

export function stopAllSounds(scene) {
    const ours = scene.sound.getAllPlaying().filter((sound) => sound.key.startsWith(scene.assetKey));
    for(const sound of ours) {
        stopSound(sound);
    }

    scene.music = null;
}

export function playMusic(scene, name, volume = 1) {
    stopMusic(scene);
    if(name != null) {
        scene.music = playSound(scene, name, { volume: volume, loop: true });
    }
}

export function playMusicClips(scene, clips, volume, pickNext, index = 0) {
    const track = playSound(scene, clips[index], { volume: volume });
    scene.music = track;
    track?.once("complete", () => {
        if(scene.music === track) {
            playMusicClips(scene, clips, volume, pickNext, pickNext(index));
        }
    });
}

export function stopMusic(scene) {
    scene.music?.stop();
    scene.music?.destroy();
    scene.music = null;
}

export function useReadableNames(scripts, names = {}) {
    const { sprites = {}, clips = {}, buttons = {} } = names;

    return {
        ...scripts,
        frames: renameKeys(scripts.frames, (key) => getFrameKeys(key, sprites)),
        clipEvents: renameKeys(scripts.clipEvents, (name) => [clips[name] ?? name].flat()),
        buttons: renameKeys(scripts.buttons, (name) => [buttons[name] ?? name].flat())
    };
}

function getFrameKeys(key, sprites) {
    const [name, frame] = key.split(":");
    const spriteIds = [sprites[name] ?? name].flat();

    return spriteIds.map((id) => `${id}:${frame}`);
}

function renameKeys(scripts, getKeys) {
    const renamed = {};
    for(const [name, script] of Object.entries(scripts ?? {})) {
        for(const key of getKeys(name)) {
            renamed[key] = script;
        }
    }

    return renamed;
}
