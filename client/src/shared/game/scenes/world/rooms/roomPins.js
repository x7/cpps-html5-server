import { loadItemIcon } from "../../../penguin/clothingHelper.js";

const PIN_DEPTH = 960000;

export function addRoomPins(scene, buyItem) {
    for(const pin of scene.pins) {
        loadItemIcon(scene, pin.id, () => addPin(scene, pin, buyItem));
    }
}

function addPin(scene, pin, buyItem) {
    const image = scene.add.image(pin.x, pin.y, `icons_${pin.id}`, `icons/${pin.id}`);
    image.setDepth(PIN_DEPTH);
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    image.on("pointerup", () => {
        buyItem(pin.id);
    });
}
