import Phaser from "phaser";
import { ART_ORIGIN, CARE_TEXTURE, getCareBounds } from "./careImageHelper";
import { createCareCatalog } from "./careCatalog";
import { createItem } from "./careItem";
import { getTabItems } from "./careItemData";
import { createScrollArrows } from "./careListScroll";

const LIST_X = 60;
const ITEM_Y = 24;
const ITEM_SPACING = 96;
const FADE_OUT_TIME = 450;
const FADE_IN_TIME = 250;

const BUY_FOOD = { x: 80, y: 60, catalogX: 494 };
const BUY_FOOD_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#6BC0D9" };

export function createItemList(scene, topMenu) {
    scene.careList = { topMenu, view: null, tab: null, animating: false };
}

export function showTabItems(scene, tab) {
    const list = scene.careList;
    const oldView = list.view;
    list.tab = tab;
    list.animating = true;
    if(oldView == null) {
        fadeInView(scene);
        return;
    }

    scene.tweens.add({
        targets: oldView,
        alpha: 0,
        duration: FADE_OUT_TIME,
        onComplete: () => {
            oldView.destroy();
            fadeInView(scene);
        }
    });
}

function fadeInView(scene) {
    const view = createView(scene);
    view.setAlpha(0);
    scene.tweens.add({
        targets: view,
        alpha: 1,
        duration: FADE_IN_TIME,
        onComplete: () => {
            scene.careList.animating = false;
        }
    });
}

function createView(scene) {
    const list = scene.careList;
    const items = getTabItems(scene, list.tab);
    list.view = scene.add.container(0, 0);
    list.topMenu.add(list.view);
    if(items.length > 0) {
        addItems(scene, list.view, items);
        return list.view;
    }

    if(list.tab === "food") {
        addBuyFood(scene, list.view);
    }

    return list.view;
}

function addItems(scene, view, items) {
    const itemRow = scene.add.container(LIST_X, 0);
    view.itemRow = itemRow;
    view.add(itemRow);
    items.forEach((item, index) => {
        itemRow.add(createItem(scene, item, index * ITEM_SPACING, ITEM_Y));
    });

    const mask = new Phaser.GameObjects.Image(scene, 0, 0, CARE_TEXTURE, "pufflecare/itemListMask");
    mask.setDisplayOrigin(ART_ORIGIN, ART_ORIGIN);
    itemRow.enableFilters();
    itemRow.filters.external.addMask(mask);

    const hiddenWidth = items.length * ITEM_SPACING - getCareBounds(scene, "itemListMask").width;
    createScrollArrows(scene, view, Math.max(hiddenWidth, 0));
}

function addBuyFood(scene, view) {
    const text = scene.add.text(BUY_FOOD.x, BUY_FOOD.y, "Buy more food from", BUY_FOOD_STYLE);
    text.setOrigin(0, 0.5);
    view.add([text, createCareCatalog(scene, BUY_FOOD.catalogX, BUY_FOOD.y)]);
}

export function refreshItemQuantities(scene) {
    const list = scene.careList;
    if(list?.view == null) {
        return;
    }

    const items = getTabItems(scene, list.tab);
    const shownItems = list.view.itemRow?.list ?? [];
    if(items.length === shownItems.length) {
        shownItems.forEach((shownItem, index) => shownItem.quantity?.setText(String(items[index].quantity)));
        return;
    }

    if(!list.animating) {
        list.view.destroy();
        createView(scene);
    }
}
