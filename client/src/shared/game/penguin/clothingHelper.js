export const WORLD_SLOTS = ["feet", "body", "neck", "hand", "face", "head"];

export function getEmptyItems() {
    return { head: 0, face: 0, neck: 0, body: 0, hand: 0, feet: 0, pin: 0, background: 0 };
}

export function loadClothingTexture(scene, key, url, path, callback) {
    trackClothing(scene, key, url);

    if(scene.textures.exists(key)) {
        callback();
        return;
    }

    scene.load.once(`filecomplete-multiatlas-${key}`, callback);
    scene.load.multiatlas(key, url, path);
    startLoading(scene);
}

export function loadImageTexture(scene, key, url, callback) {
    trackClothing(scene, key, url);

    if(scene.textures.exists(key)) {
        callback();
        return;
    }

    scene.load.once(`filecomplete-image-${key}`, callback);
    scene.load.image(key, url);
    startLoading(scene);
}

function trackClothing(scene, key, url) {
    if(url.startsWith("assets/clothing/")) {
        scene.game.registry.get("assetManager").memory.trackClothing(key);
    }
}

function startLoading(scene) {
    if(!scene.load.isLoading()) {
        scene.load.start();
    }
}

export function loadSpriteItem(scene, itemId, callback) {
    const path = `assets/clothing/sprites/${itemId}`;
    loadClothingTexture(scene, `clothing_${itemId}`, `${path}/${itemId}.json`, path, callback);
}
