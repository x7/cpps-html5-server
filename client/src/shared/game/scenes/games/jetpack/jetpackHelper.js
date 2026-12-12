import { ASSET_KEY, ASSET_PATH, ATLAS_NAME, uiData } from "./jetpackData.js";

// sounds

export function soundKey(name) {
    return ASSET_KEY + name;
}

export function createSound(scene, name, volume = 100) {
    const sound = { scene: scene, name: soundKey(name), volume: volume, playing: [] };
    sound.start = (loop) => startSound(sound, loop === true);
    sound.setVolume = (value) => setSoundVolume(sound, value);

    return sound;
}

function startSound(sound, loop) {
    const scene = sound.scene;
    if(!scene.cache.audio.exists(sound.name)) {
        return;
    }

    sound.playing = sound.playing.filter((instance) => instance.isPlaying);

    const instance = scene.sound.add(sound.name, { volume: sound.volume / 100, loop: loop });
    instance.once("complete", () => instance.destroy());
    instance.play();
    sound.playing.push(instance);
}

function setSoundVolume(sound, value) {
    sound.volume = value;
    for(const instance of sound.playing) {
        instance.setVolume(value / 100);
    }
}

export function stopAllSounds(scene) {
    const ours = scene.sound.getAllPlaying().filter((sound) => sound.key.startsWith(ASSET_KEY));
    for(const sound of ours) {
        sound.stop();
        sound.destroy();
    }

    scene.music = null;
}

// music

export function startMusic(scene) {
    stopMusic(scene);
    scene.musicChoice = 0;
    playTrack(scene);
}

function playTrack(scene) {
    const music = uiData.music;
    const key = soundKey(music.prefix + music.path[scene.musicChoice]);
    if(!scene.cache.audio.exists(key)) {
        return;
    }

    const track = scene.sound.add(key, { volume: music.volume });
    track.once("complete", () => {
        track.destroy();
        if(scene.music !== track) {
            return;
        }

        scene.musicChoice++;
        if(scene.musicChoice >= music.path.length) {
            scene.musicChoice = 1;
        }

        playTrack(scene);
    });
    track.play();
    scene.music = track;
}

export function stopMusic(scene) {
    const track = scene.music;
    scene.music = null;
    if(track == null) {
        return;
    }

    track.stop();
    track.destroy();
}

// atlas groups

export function groupKey(group) {
    return ASSET_KEY + group;
}

export function queueGroup(scene, group) {
    scene.load.multiatlas(groupKey(group), `${ASSET_PATH}/atlas/${ATLAS_NAME}-${group}.json`, `${ASSET_PATH}/atlas/`);
}

export function loadGroups(scene, groups, done) {
    const missing = groups.filter((group) => !scene.textures.exists(groupKey(group)));
    if(missing.length === 0) {
        done();
        return;
    }

    scene.loadingGroups ??= new Set();
    for(const group of missing) {
        if(scene.loadingGroups.has(group)) {
            continue;
        }

        scene.loadingGroups.add(group);
        queueGroup(scene, group);
    }

    scene.load.once("complete", () => {
        scene.loadingGroups.clear();
        if(scene.closed) {
            return;
        }

        done();
    });
    scene.load.start();
}
