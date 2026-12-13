import { ASSET_KEY, ASSET_PATH, ATLAS_NAME } from "./aquagrabberData.js";

// sounds

export function soundKey(name) {
    return ASSET_KEY + name;
}

// one shots stack, a looping sound only ever runs once
export function addSFX(scene, name, loops = 1, volume = 100, delay) {
    scene.sfxTimer?.remove();
    scene.sfxTimer = null;
    if(delay != null) {
        scene.sfxTimer = scene.time.delayedCall(delay, () => addSFX(scene, name, loops, volume));
        return;
    }

    const key = soundKey(name);
    if(scene.closed || !scene.cache.audio.exists(key)) {
        return;
    }

    scene.sfx ??= new Map();
    const playing = (scene.sfx.get(name) ?? []).filter((instance) => instance.isPlaying);
    if(loops > 1 && playing.length > 0) {
        return;
    }

    const instance = scene.sound.add(key, { volume: volume / 100, loop: loops > 1 });
    instance.once("complete", () => instance.destroy());
    instance.play();
    playing.push(instance);
    scene.sfx.set(name, playing);
}

export function stopSFX(scene, name) {
    const playing = scene.sfx?.get(name) ?? [];
    for(const instance of playing) {
        instance.stop();
        instance.destroy();
    }

    scene.sfx?.delete(name);
}

export function playSound(scene, entry) {
    if(typeof entry === "string") {
        addSFX(scene, entry);
        return;
    }

    addSFX(scene, entry.n, 1, entry.v * 100);
}

// only the game's own sounds, the paused room music has to survive
export function stopAllSounds(scene) {
    scene.sfxTimer?.remove();
    scene.sfxTimer = null;
    scene.sfx?.clear();
    const ours = scene.sound.getAllPlaying().filter((sound) => sound.key.startsWith(ASSET_KEY));
    for(const sound of ours) {
        sound.stop();
        sound.destroy();
    }

    scene.music = null;
}

// music

export function startMusic(scene, name) {
    stopMusic(scene);
    if(name == null || !scene.cache.audio.exists(soundKey(name))) {
        return;
    }

    const track = scene.sound.add(soundKey(name), { volume: 1, loop: true });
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
        done();
    });
    scene.load.start();
}

export function releaseAllGroups(scene) {
    for(const key of scene.textures.getTextureKeys()) {
        if(key.startsWith(ASSET_KEY)) {
            scene.textures.remove(key);
        }
    }
}
