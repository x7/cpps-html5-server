import { PLACEMENT } from "./iglooFurniture.js";

const FULL_COLOUR = 128;

export function isFurnitureArea(scene, areasKey, placement, x, y) {
    return isAreaColour(scene, areasKey, x, y, placement === PLACEMENT.wall ? "green" : "red");
}

export function isTrashArea(scene, areasKey, x, y) {
    return isAreaColour(scene, areasKey, x, y, "blue");
}

function isAreaColour(scene, areasKey, x, y, colour) {
    const pixel = scene.textures.getPixel(Math.floor(x), Math.floor(y), areasKey);

    return pixel != null && pixel[colour] >= FULL_COLOUR;
}
