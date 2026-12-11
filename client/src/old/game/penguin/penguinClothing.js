import { getLoopFrame } from "../../../shared/game/penguin/frameHelper.js";

export const WORLD_SLOTS = ["feet", "body", "neck", "hand", "face", "head"];

export function getEmptyItems() {
    return { head: 0, face: 0, neck: 0, body: 0, hand: 0, feet: 0, pin: 0, background: 0 };
}

export function loadClothingTexture(scene, key, url, path, callback) {
    if(scene.textures.exists(key)) {
        callback();
        return;
    }

    scene.load.once(`filecomplete-multiatlas-${key}`, callback);
    scene.load.multiatlas(key, url, path);
    if(!scene.load.isLoading()) {
        scene.load.start();
    }
}

export function loadImageTexture(scene, key, url, callback) {
    if(scene.textures.exists(key)) {
        callback();
        return;
    }

    scene.load.once(`filecomplete-image-${key}`, callback);
    scene.load.image(key, url);
    if(!scene.load.isLoading()) {
        scene.load.start();
    }
}

export function loadSpriteItem(scene, itemId, callback) {
    const path = `assets/clothing/sprites/${itemId}`;
    loadClothingTexture(scene, `clothing_${itemId}`, `${path}/${itemId}.json`, path, callback);
}

export function loadItemIcon(scene, itemId, callback, folder = "icons") {
    loadClothingTexture(scene, `${folder}_${itemId}`, `assets/clothing/${folder}/${itemId}.json`, `assets/clothing/${folder}`, callback);
}

export function getItemFrame(texture, itemId, bodyFrame, tick) {
    return getLoopFrame(texture, `clothing/${itemId}/`, bodyFrame, tick);
}
