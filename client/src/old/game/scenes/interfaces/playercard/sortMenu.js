import { resetInventoryPage } from './inventoryHelper.js';

let lastSort = "all";

export function showLastSort(scene) {
    scene.sortType = lastSort;
    scene.sortText.setFrame(`playercard/sortText_${lastSort}`);
}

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
        lastSort = type;
        showLastSort(scene);
        closeSortMenu(scene);
        resetInventoryPage(scene);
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

export function setInputShown(container, shown) {
    for(const child of container.list) {
        if(child.input) {
            child.input.enabled = shown;
        }
    }
}
