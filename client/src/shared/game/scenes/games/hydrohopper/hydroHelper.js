import { ASSET_KEY, hydroData } from "./hydroData.js";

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
    gotoAndStop: nothing,
    gotoAndPlay: nothing,
    play: nothing,
    stop: nothing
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

export function colorChannels(color) {
    return [(color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff];
}

export function setBodyColor(scene, node) {
    if(node == null || node.removed || node.setColor == null) {
        return;
    }

    node.setColor([0, 0, 0, 1, ...scene.gameState.bodyChannels, 0]);
}

export function soundKey(name) {
    return ASSET_KEY + name;
}

export function playSound(scene, name, volume) {
    if(!scene.cache.audio.exists(soundKey(name))) {
        return;
    }

    scene.sound.play(soundKey(name), { volume: volume ?? 1 });
}

export function setupMusic(scene) {
    scene.gameState.music = scene.sound.add(soundKey("backgroundLoop"), { loop: true, volume: 0.45 });
    scene.gameState.music.play();
}

export function closeGame(scene) {
    if(scene.gameState.closed) {
        return;
    }

    scene.gameState.closed = true;
    scene.gameState.music?.stop();
    scene.gameState.music?.destroy();
    scene.input.setDefaultCursor("default");
    scene.showWorld();

    scene.sceneManager.stop(scene.sys.settings.key);
}

export function localeText(key) {
    return hydroData.locale[key];
}
