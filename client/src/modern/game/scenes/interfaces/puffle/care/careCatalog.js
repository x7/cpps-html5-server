import { SCENE_CATALOG_PET_SHOP } from "../../../sceneNames";
import { addCareImage, setCareButton } from "./careImageHelper";

export function createCareCatalog(scene, x, y) {
    const over = addCareImage(scene, 0, 0, "catalogOver");
    over.visible = false;

    const icon = addCareImage(scene, 0, 0, "catalog");
    setCareButton(icon);
    icon.on("pointerover", () => {
        over.visible = true;
    });

    icon.on("pointerout", () => {
        over.visible = false;
    });

    icon.on("pointerup", () => scene.sceneManager.launch(SCENE_CATALOG_PET_SHOP));

    return scene.add.container(x, y, [over, icon, addCareImage(scene, 0, 0, "catalogText")]);
}
