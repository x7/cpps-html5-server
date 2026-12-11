import { uiData } from "./icefishingData.js";

export const SOUND_PREFIX = "icefishing_";

export function getText(id) {
    return uiData.strings[id] ?? "";
}

export function getTextReplaced(id, values) {
    let text = getText(id);
    for(let i = 0; i < values.length; i++) {
        text = text.replace(`%${i}`, values[i]);
    }

    return text;
}

export function playSound(scene, key, volume) {
    const soundKey = SOUND_PREFIX + key;
    if(!scene.cache.audio.exists(soundKey)) {
        return;
    }

    scene.sound.play(soundKey, { volume: volume });
}

export function setupMusic(scene) {
    const music = uiData.music;
    scene.music = scene.sound.add(SOUND_PREFIX + music.key, { loop: true, volume: music.volume });
    scene.music.play();
}

export function closeGame(scene) {
    scene.music.stop();
    scene.music.destroy();
    scene.input.setDefaultCursor("default");
    scene.showWorld();

    scene.sceneManager.stop(scene.sys.settings.key);
}
