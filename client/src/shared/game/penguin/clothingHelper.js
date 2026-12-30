export const WORLD_SLOTS = ["feet", "body", "neck", "hand", "face", "head"];

export function getEmptyItems() {
    return { head: 0, face: 0, neck: 0, body: 0, hand: 0, feet: 0, pin: 0, background: 0 };
}

export function loadClothingTexture(scene, key, url, path, callback) {
    loadTexture(scene, "multiatlas", key, [url, path], callback);
}

export function loadImageTexture(scene, key, url, callback) {
    loadTexture(scene, "image", key, [url], callback);
}

function loadTexture(scene, type, key, [url, path], callback) {
    trackClothing(scene, key, url);

    if(scene.textures.exists(key)) {
        callback();
        return;
    }

    const loaded = `filecomplete-${type}-${key}`;
    const isLoading = scene.load.isLoading() && scene.load.listenerCount(loaded) > 0;
    scene.load.once(loaded, callback);
    if(isLoading) {
        return;
    }

    scene.load[type](key, url, path);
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

export function loadItemIcon(scene, itemId, callback, folder = "icons") {
    const path = `assets/clothing/${folder}`;
    loadClothingTexture(scene, `${folder}_${itemId}`, `${path}/${itemId}.json`, path, callback);
}
