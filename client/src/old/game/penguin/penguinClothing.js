import { loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";

export function loadItemIcon(scene, itemId, callback, folder = "icons") {
    loadClothingTexture(scene, `${folder}_${itemId}`, `assets/clothing/${folder}/${itemId}.json`, `assets/clothing/${folder}`, callback);
}
