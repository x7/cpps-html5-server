const CARD_PATH = "/shared/assets/ninjaprogress/cards/";
const POWER_KEY = "ninjaprogress_power";

export function preloadCardPower(scene) {
    scene.load.json(POWER_KEY, CARD_PATH + "power.json");
}

export function getCardPower(scene) {
    return scene.cache.json.get(POWER_KEY) ?? {};
}

export function createPowerOutline(scene, atlas) {
    const key = atlas + "_power_outline";
    if(!scene.anims.exists(key)) {
        scene.anims.create({
            key: key,
            frames: scene.anims.generateFrameNames(atlas, { prefix: atlas + "/powerOutline", start: 1, end: 10, zeroPad: 2 }),
            frameRate: 24,
            repeat: -1
        });
    }

    return key;
}

export function toCardList(cards) {
    const result = Object.entries(cards ?? {}).map(([id, quantity]) => ({ id: Number(id), quantity: quantity }));
    result.sort((a, b) => a.id - b.id);

    return result;
}

export function getCardKey(id) {
    return "npcard_" + id;
}

export function loadCardArt(scene, id, onLoad) {
    loadCardImage(scene, getCardKey(id), CARD_PATH + id + ".webp", onLoad);
}

export function loadCardImage(scene, key, path, onLoad) {
    if(scene.textures.exists(key)) {
        onLoad(key);
        return;
    }

    scene.load.image(key, path);
    scene.load.once("filecomplete-image-" + key, () => {
        onLoad(key);
    });
    scene.load.start();
}
