import { getSceneManager } from "../../../../main";
import { createAdoptForm } from "./adoptForm.js";
import { createPuffle } from "./adoptDialogPuffle.js";
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_ADOPT_DIALOG } from "../../sceneNames";

const DIALOG_LAYOUT = {
    atlas: "adoptdialog",
    y: 165,
    closes: [SCENE_CATALOG_ADOPT_DIALOG, SCENE_CATALOG_ADOPT],
    hasBadge: true,
    nameBox: { x: 1076, y: 536, width: 259, height: 43, fontSize: 28 },
    title: { x: 1106, y: 311, style: { fontFamily: "cpBurbankSmall", fontSize: "34px", color: "#000000" } },
    price: { x: 1127, y: 419, style: { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#000000" } },
    defaultName: { x: 1102, y: 516, style: { fontFamily: "cpBurbankSmall", fontSize: "30px", color: "#666666" } },
    error: { x: 1099, y: 410, style: { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000", wordWrap: { width: 307 } } },
    adopt: { x: 1103, memberX: 1157, y: 750, disabledColor: "#666666", style: { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#543810" } }
};

export function showAdoptDialog(catalog, puffle) {
    getSceneManager().launch(SCENE_CATALOG_ADOPT_DIALOG, { puffle, catalog });
}

export function createAdoptDialog(scene) {
    createAdoptForm(scene, DIALOG_LAYOUT, createPuffle);
}
