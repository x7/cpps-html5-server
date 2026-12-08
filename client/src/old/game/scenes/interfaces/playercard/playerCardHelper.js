import { getSceneManager } from '../../../../main.js';
import { SCENE_INTERFACE_PLAYER_CARD } from '../../sceneNames.js';

let inventoryOpen = true;
let sortType = "all";

export function showPlayerCard() {
    getSceneManager().launch(SCENE_INTERFACE_PLAYER_CARD);
}

export function showInventory(scene, open) {
    inventoryOpen = open;
    setPartsShown(scene.closedParts, !open);
    setPartsShown(scene.openParts, open);
    closeSortMenu(scene);
}

export function showLastInventoryState(scene) {
    scene.sortText.setFrame(`playercard/sortText_${sortType}`);
    showInventory(scene, inventoryOpen);
}

function setPartsShown(parts, shown) {
    for(const part of parts) {
        part.visible = shown;
        if(part.input) {
            part.input.enabled = shown;
        }
    }
}

// sort menu
export function addSortRowEvents(scene, row, highlight, type, showOther) {
    row.on("pointerover", () => {
        highlight.y = row.y + 3;
        highlight.visible = type != "other";
        setOtherMenuShown(scene, showOther);
    });

    row.on("pointerout", () => {
        highlight.visible = false;
    });

    row.on("pointerup", () => {
        sortType = type;
        scene.sortText.setFrame(`playercard/sortText_${type}`);
        closeSortMenu(scene);
    });
}

export function toggleSortMenu(scene) {
    if(scene.sortMenu.menu.visible) {
        closeSortMenu(scene);
        return;
    }

    scene.sortMenu.menu.visible = true;
    setInputShown(scene.sortMenu.menu, true);
    setOtherMenuShown(scene, false);
}

export function closeSortMenu(scene) {
    scene.sortMenu.menu.visible = false;
    setInputShown(scene.sortMenu.menu, false);
    setOtherMenuShown(scene, false);
}

function setOtherMenuShown(scene, shown) {
    scene.sortMenu.other.visible = shown;
    scene.sortMenu.arrowHighlight.visible = shown;
    setInputShown(scene.sortMenu.other, shown);
}

function setInputShown(container, shown) {
    for(const child of container.list) {
        if(child.input) {
            child.input.enabled = shown;
        }
    }
}
