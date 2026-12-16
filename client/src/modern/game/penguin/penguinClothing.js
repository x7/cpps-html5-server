import { loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";
import playerColors from "../gamedata/interfaces/playerColors.json";

export { WORLD_SLOTS } from "../../../shared/game/penguin/clothingHelper.js";

export function getColorTint(color) {
    const hex = playerColors[color] ?? playerColors[1];

    return parseInt(hex, 16);
}

export const CLOTHING_ICONS = [
    { path: "assets/clothing/icons_large", prefix: "icons_large", scale: 1 },
    { path: "assets/clothing/icons", prefix: "icons", scale: 2 }
];

export async function loadIcon(scene, id, sources, callback) {
    for(const source of sources) {
        const url = `${source.path}/${id}.json`;
        const response = await fetch(url, { method: "HEAD" });
        if(!response.headers.get("content-type")?.includes("json")) {
            continue;
        }

        const key = `${source.prefix}_${id}`;
        loadClothingTexture(scene, key, url, source.path, () => callback(key, source.scale));

        return true;
    }

    return false;
}
