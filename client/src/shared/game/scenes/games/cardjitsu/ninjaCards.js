const CARD_PATH = "/shared/assets/ninjaprogress/cards/";
const POWER_KEY = "ninjaprogress_power";

export function preloadCardPower(scene) {
    scene.load.json(POWER_KEY, CARD_PATH + "power.json");
}

export function getCardPower(scene) {
    return scene.cache.json.get(POWER_KEY) ?? {};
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
    const key = getCardKey(id);
    if(scene.textures.exists(key)) {
        onLoad(key);
        return;
    }

    scene.load.image(key, CARD_PATH + id + ".webp");
    scene.load.once("filecomplete-image-" + key, () => {
        onLoad(key);
    });
    scene.load.start();
}
