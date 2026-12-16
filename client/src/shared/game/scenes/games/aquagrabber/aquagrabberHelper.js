import * as sounds from "../movie/movieGameHelper.js";

export function addSFX(scene, name, loops = 1, volume = 100, delay) {
    scene.sfxTimer?.remove();
    scene.sfxTimer = null;
    if(delay != null) {
        scene.sfxTimer = scene.time.delayedCall(delay, () => addSFX(scene, name, loops, volume));
        return;
    }

    const playing = (scene.sfx.get(name) ?? []).filter((sound) => sound.isPlaying);
    if(loops > 1 && playing.length > 0) {
        return;
    }

    const started = sounds.playSound(scene, name, { volume: volume / 100, loop: loops > 1 });
    if(started != null) {
        scene.sfx.set(name, [...playing, started]);
    }
}

export function stopSFX(scene, name) {
    for(const sound of scene.sfx.get(name) ?? []) {
        sounds.stopSound(sound);
    }

    scene.sfx.delete(name);
}

export function stopAllSounds(scene) {
    scene.sfxTimer?.remove();
    scene.sfxTimer = null;
    scene.sfx.clear();
    sounds.stopAllSounds(scene);
}

export function playSound(scene, sound) {
    if(typeof sound === "string") {
        addSFX(scene, sound);
        return;
    }

    addSFX(scene, sound.n, 1, sound.v * 100);
}
