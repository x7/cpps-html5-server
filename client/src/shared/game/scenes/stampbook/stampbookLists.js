import { addButtonStates } from "../buttonHelper.js";
import { createPin } from "./stampbookPins.js";
import { createStamp, hideDescription } from "./stampDescription.js";

const LIST_COLOUR = "#5E5E5E";
const LIST_OVER_COLOUR = "#333333";

const CONTENTS = { left: 186, top: 214, columns: 2, columnWidth: 399, rowHeight: 80 };
const SUBCATEGORIES = { left: 0, top: 0, columns: 3, columnWidth: 358, rowHeight: 90, perPage: 15 };
const STAMPS = { left: 58, top: 54, columns: 4, columnWidth: 176, rowHeight: 168, perPage: 16 };
const PINS = { left: 55.85, top: 51.9, columns: 7, columnWidth: 151.7, rowHeight: 143.8, perPage: 28 };

const TAB_X = 1433;
const FIRST_TAB_Y = 241;
const TAB_SPACING = 83;

function getGridSpot(grid, position) {
    const column = position % grid.columns;
    const row = Math.floor(position / grid.columns);

    return { x: grid.left + column * grid.columnWidth, y: grid.top + row * grid.rowHeight };
}

export function createContents(scene, openCategory) {
    scene.book.categories.forEach((category, position) => {
        const spot = getGridSpot(CONTENTS, position);
        scene.contentsView.add(createListButton(scene, category, spot, openCategory));
    });
}

function createListButton(scene, category, spot, openCategory) {
    const icon = scene.add.image(30, 28, "stampbook", `stampbook/iconFaded/${category.id}`);
    const label = scene.add.text(73, scene.listLabelY, category.name, { ...scene.styles.list, color: LIST_COLOUR });
    label.setScale(1.035);

    const hit = scene.add.zone(0, -2, label.x + label.displayWidth + 20, 60);
    hit.setOrigin(0, 0);
    hit.setInteractive({ useHandCursor: true });

    hit.on("pointerover", () => {
        icon.setFrame(`stampbook/icon/${category.id}`);
        label.setColor(LIST_OVER_COLOUR);
    });

    hit.on("pointerout", () => {
        icon.setFrame(`stampbook/iconFaded/${category.id}`);
        label.setColor(LIST_COLOUR);
    });

    hit.on("pointerup", () => {
        openCategory(category);
    });

    return scene.add.container(spot.x, spot.y, [hit, icon, label]);
}

export function createTabs(scene, openCategory) {
    scene.tabs = new Map();
    scene.book.categories.forEach((category, position) => {
        const tab = createTab(scene, category, FIRST_TAB_Y + position * TAB_SPACING, openCategory);
        scene.tabs.set(category, tab);
    });
}

function createTab(scene, category, y, openCategory) {
    const iconFrame = `stampbook/tabIcon/${category.id}`;
    const tab = scene.add.image(TAB_X, y, "stampbook", "stampbook/tab");
    tab.setOrigin(0, 0);
    tab.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(tab, "stampbook/tab");

    const icon = scene.add.image(TAB_X + 32, y + 42, "stampbook", iconFrame);
    scene.inside.add([tab, icon]);

    tab.on("pointerover", () => {
        icon.setFrame(`stampbook/tabIconOver/${category.id}`);
    });

    tab.on("pointerout", () => {
        icon.setFrame(iconFrame);
    });

    tab.on("pointerup", () => {
        icon.setFrame(iconFrame);
        openCategory(category);
    });

    return tab;
}

export function showSelectedTab(scene, selectedCategory) {
    for(const [category, tab] of scene.tabs) {
        const isSelected = category === selectedCategory;
        setEnabled(tab, isSelected ? "stampbook/tabSelected" : "stampbook/tab", !isSelected);
    }
}

function setEnabled(button, frame, enabled) {
    button.setFrame(frame);
    if(!enabled) {
        button.disableInteractive();
        return;
    }

    button.setInteractive();
}

export function scrollList(scene, category, direction, openCategory) {
    scene.listPage += direction;
    hideDescription(scene);
    showList(scene, category, openCategory);
}

export function showList(scene, category, openCategory) {
    if(category.categories) {
        showSubcategories(scene, category.categories, openCategory);
        return;
    }

    if(category.pins) {
        showPins(scene);
        return;
    }

    showStamps(scene, category.stamps);
}

function showSubcategories(scene, categories, openCategory) {
    const { hasPrevious, hasNext } = fillList(scene, scene.subList, categories, SUBCATEGORIES, (category, spot) => {
        return createListButton(scene, category, spot, openCategory);
    });

    const canScroll = hasPrevious || hasNext;
    scene.subScrollUp.visible = canScroll;
    scene.subScrollDown.visible = canScroll;
    setEnabled(scene.subScrollUp, "stampbook/scrollUp", hasPrevious);
    setEnabled(scene.subScrollDown, "stampbook/scrollDown", hasNext);
}

function showStamps(scene, stamps) {
    const { hasPrevious, hasNext } = fillList(scene, scene.stampsList, stamps, STAMPS, (stamp, spot) => {
        const descriptionSpot = { x: scene.stampsList.x + spot.x - 144, y: scene.stampsList.y + spot.y - 212 };

        return createStamp(scene, stamp, spot.x, spot.y, () => descriptionSpot);
    });

    setScrollShown(scene.stampsScrollUp, "stampbook/scrollUp", hasPrevious);
    setScrollShown(scene.stampsScrollDown, "stampbook/scrollDown", hasNext);
}

function showPins(scene) {
    const { hasPrevious, hasNext } = fillList(scene, scene.pinsList, scene.pins, PINS, (pin, spot) => createPin(scene, pin, spot.x, spot.y));

    setScrollShown(scene.pinsScrollUp, "stampbook/scrollUp", hasPrevious);
    setScrollShown(scene.pinsScrollDown, "stampbook/scrollDown", hasNext);
}

function setScrollShown(button, frame, shown) {
    button.visible = shown;
    setEnabled(button, frame, shown);
}

function fillList(scene, list, items, grid, createItem) {
    const firstItem = scene.listPage * grid.perPage;
    const pageEnd = firstItem + grid.perPage;

    list.removeAll(true);
    items.slice(firstItem, pageEnd).forEach((item, position) => {
        list.add(createItem(item, getGridSpot(grid, position)));
    });

    return { hasPrevious: scene.listPage > 0, hasNext: pageEnd < items.length };
}
