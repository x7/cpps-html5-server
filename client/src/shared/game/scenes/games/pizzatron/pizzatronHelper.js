import { ASSET_KEY, ASSET_PATH, ATLAS_NAME, uiData } from "./pizzatronData.js";

// sounds

export function soundKey(name) {
    return ASSET_KEY + name;
}

export function playSound(scene, name, loops = 1) {
    const key = soundKey(name);
    if(!scene.cache.audio.exists(key)) {
        return null;
    }

    const instance = scene.sound.add(key);
    let left = loops;
    instance.on("complete", () => {
        left--;
        if(left > 0 && !scene.closed) {
            instance.play();
            return;
        }

        instance.destroy();
    });
    instance.play();

    return instance;
}

export function stopSound(instance) {
    if(instance == null || !instance.isPlaying) {
        return;
    }

    instance.stop();
    instance.destroy();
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
    if(scene.music == null) {
        playMusicClip(scene, 0);
    }
}

function playMusicClip(scene, idx) {
    const music = uiData.music;
    const key = soundKey(music.clips[idx]);
    if(!scene.cache.audio.exists(key) || scene.closed) {
        return;
    }

    const track = scene.sound.add(key, { volume: music.volume });
    track.once("complete", () => {
        track.destroy();
        if(scene.music === track) {
            playMusicClip(scene, Math.floor(Math.random() * music.clips.length));
        }
    });
    track.play();
    scene.music = track;
}

// atlas groups

export function groupKey(group) {
    return ASSET_KEY + group;
}

export function queueGroup(scene, group) {
    scene.load.multiatlas(groupKey(group), `${ASSET_PATH}/atlas/${ATLAS_NAME}-${group}.json`, `${ASSET_PATH}/atlas/`);
}
