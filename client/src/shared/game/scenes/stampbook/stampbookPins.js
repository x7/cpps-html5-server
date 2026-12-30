import { loadItemIcon } from "../../penguin/clothingHelper.js";
import { hideDescription, showPinDescription } from "./stampDescription.js";

const CELL_WIDTH = 95.3;
const CELL_HEIGHT = 105.9;
const DESCRIPTION_X = 50;
const DESCRIPTION_Y = 14;

export function createPin(scene, pin, x, y) {
    const hit = scene.add.zone(0, 0, CELL_WIDTH, CELL_HEIGHT);
    hit.setInteractive();

    hit.on("pointerover", () => {
        showPinDescription(scene, pin, x + DESCRIPTION_X, y + DESCRIPTION_Y);
    });

    hit.on("pointerout", () => {
        hideDescription(scene);
    });

    const holder = scene.add.container(x, y, [hit]);
    loadItemIcon(scene, pin.id, () => {
        if(holder.active) {
            holder.add(scene.add.image(0, 0, `icons_${pin.id}`, `icons/${pin.id}`));
        }
    });

    return holder;
}
