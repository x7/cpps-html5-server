import { SCENE_CATALOG_PET_SHOP } from "../../../sceneNames";
import { addCareImage, setCareButton } from "./careImageHelper";

export function createCareCatalog(scene, x, y) {
    const book = addCareImage(scene, 0, 0, "catalogText");
    setCareButton(book);
    book.on("pointerover", () => book.setFrame("pufflecare/catalogOver"));
    book.on("pointerout", () => book.setFrame("pufflecare/catalogText"));
    book.on("pointerup", () => scene.sceneManager.launch(SCENE_CATALOG_PET_SHOP));

    return scene.add.container(x, y, [book]);
}
