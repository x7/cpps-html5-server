import puffleFurniture from "../gamedata/puffles/puffleFurniture.json";

export function hasInteractiveFurniture(scene, kind) {
    return scene.furniture.some((item) => isPuffleFurniture(item, kind));
}

export function findInteractiveFurniture(scene, kind, puffle) {
    const freeFurniture = scene.furniture.filter((item) => canInteractWith(scene, item, kind, puffle));
    if(freeFurniture.length === 0) {
        return -1;
    }

    const picked = freeFurniture[Math.floor(Math.random() * freeFurniture.length)];

    return scene.furniture.indexOf(picked);
}

function canInteractWith(scene, item, kind, puffle) {
    if(!isPuffleFurniture(item, kind) || item.puffleInteraction) {
        return false;
    }

    const isWalkable = scene.collisionMap.isWalkable;

    return isWalkable(puffle.sprite.x, puffle.sprite.y) && isWalkable(item.data.x, item.data.y + puffle.depthPadding);
}

function isPuffleFurniture(item, kind) {
    return puffleFurniture[kind].some((furniture) => furniture.id === item.data.id);
}

export function hasFurnitureAnimation(furnitureId) {
    const allFurniture = Object.values(puffleFurniture).flat();
    const furniture = allFurniture.find(({ id }) => id === furnitureId);

    return furniture?.animated !== false;
}
