import Phaser from "phaser";
import { ALL_CATEGORY_ID, closeCategoryMenu, closeToolMenu, createTools, pressCategoryButton, pressTool, showTools } from "./coverMenus.js";
import { MAX_COVER_ITEMS, addCoverItem, getColourHighlights, getCoverSave, isBlocked, showCoverStyle } from "./stampbookCover.js";

const LIST_SIZE = 10;
const LIST_X = 288.9;
const LIST_Y = 59.8;
const LIST_SPACING = 114;
const LIST_SCALE = 0.5;
const ROTATION_STEP = 15;
const ACTIVE_ALPHA = 1;
const INACTIVE_ALPHA = 0.5;
const SHADOW_ALPHA = 0.6;
const SHADOW_OFFSET = 5.7;
const DROP_RECT = new Phaser.Geom.Rectangle(161.3, 0, 1358, 116);
const BUTTON_LABEL = { fontFamily: "cpBurbankSmallBold", fontSize: "19.4px", align: "center" };

export function createCoverEditor(scene, onSave) {
    const cover = scene.cover;
    const editor = { scene, onSave, style: null, categoryMenus: [], category: null, categoryId: ALL_CATEGORY_ID, listPage: 0, drag: null, placeable: false, removeStamp: false };

    const editBackground = scene.add.image(0, 0, "stampbookEdit", "cover/editBackground");
    cover.addAt(editBackground, 0);

    const save = scene.add.image(1435.9, 857.9, "stampbookEdit", "cover/save");
    save.setInteractive({ pixelPerfect: true, useHandCursor: true });
    cover.add(save);

    const list = scene.add.container(0, 0);
    const listBg = scene.add.image(166.9, -0.2, "stampbookEdit", "cover/listBg");
    const listPrevious = scene.add.image(166.9, -0.2, "stampbookEdit", "cover/listPrevious");
    const listNext = scene.add.image(1384.2, -0.2, "stampbookEdit", "cover/listNext");
    const listItems = scene.add.container(0, 0);
    listPrevious.setInteractive({ pixelPerfect: true, useHandCursor: true });
    listNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
    list.add([listBg, listPrevious, listNext, listItems]);
    cover.add(list);

    const dropArea = scene.add.image(161.3, 0, "stampbookEdit", "cover/dropArea");
    cover.add(dropArea);

    cover.bringToTop(scene.coverItemLayer);

    const toolbar = scene.add.container(0, 0);
    toolbar.add(scene.add.image(0, 0, "stampbookEdit", "cover/toolbar"));
    cover.add(toolbar);

    const toolMenuBlocker = scene.add.zone(0, 0, 1520, 960);
    toolMenuBlocker.setOrigin(0, 0);
    toolMenuBlocker.setInteractive();
    toolbar.add(toolMenuBlocker);

    const toolMenu = scene.add.container(0, 0);
    toolbar.add(toolMenu);

    Object.assign(editor, { editBackground, save, list, listPrevious, listNext, listItems, dropArea, toolbar, toolMenuBlocker, toolMenu });
    createTools(editor, (tool) => pressTool(editor, tool));
    createCategoryButton(editor);

    editor.onStyle = (type, value) => chooseStyle(editor, type, value);
    editor.onCategory = (category) => chooseCategory(editor, category);

    toolMenuBlocker.on("pointerup", () => closeToolMenu(editor));
    save.on("pointerup", () => saveCover(editor));
    listPrevious.on("pointerup", () => pageList(editor, listPrevious, -1));
    listNext.on("pointerup", () => pageList(editor, listNext, 1));

    showEditControls(editor, false);

    return editor;
}

function createCategoryButton(editor) {
    const scene = editor.scene;
    const button = scene.add.container(0, 0);
    const specificBg = scene.add.image(-71.2, -48.6, "stampbookEdit", "cover/specificBg");
    const specificArrow = scene.add.image(146.2, 63.7, "stampbookEdit", "cover/specificArrow");
    const header = scene.add.image(79, 96.8, "stampbookEdit", `header/${ALL_CATEGORY_ID}`);
    const allLabel = scene.add.text(81.5, 20, "All Stamps", { ...BUTTON_LABEL, color: "#4c4c4c" });
    const labelShadow = scene.add.text(80.7, 14.2, "", { ...BUTTON_LABEL, color: "#000000", wordWrap: { width: 142 } });
    const label = scene.add.text(81.7, 13.2, "", { ...BUTTON_LABEL, color: "#ffffff", wordWrap: { width: 142 } });
    for(const text of [allLabel, labelShadow, label]) {
        text.setOrigin(0.5, 0);
    }

    const hit = scene.add.zone(0, 0, 166, 144);
    hit.setOrigin(0, 0);
    hit.setInteractive({ useHandCursor: true });
    hit.on("pointerdown", () => pressCategoryButton(editor));

    button.add([specificBg, specificArrow, header, allLabel, labelShadow, label, hit]);
    editor.toolbar.add(button);
    Object.assign(editor, { categoryButton: button, specificBg, specificArrow, header, allLabel, labelShadow, label });
    showCategoryButton(editor);
}

function showCategoryButton(editor) {
    const isAll = editor.categoryId === ALL_CATEGORY_ID;
    const name = isAll ? "" : editor.category.name;
    editor.specificBg.visible = !isAll;
    editor.specificArrow.visible = !isAll;
    editor.allLabel.visible = isAll;
    editor.labelShadow.setText(name);
    editor.label.setText(name);
    editor.header.setFrame(`header/${editor.categoryId}`);
}

function showEditControls(editor, editing) {
    const scene = editor.scene;
    for(const part of [editor.editBackground, editor.save, editor.list, editor.toolbar]) {
        part.visible = editing;
    }

    editor.dropArea.visible = false;
    scene.coverEdit.visible = !editing;
    scene.editing = editing;
    if(editing) {
        scene.coverClasp.disableInteractive();
        return;
    }

    scene.coverClasp.setInteractive();
    closeToolMenu(editor);
    closeCategoryMenu(editor);
}

export function enterEditMode(editor) {
    const scene = editor.scene;
    const { colour, highlight, pattern, clasp } = scene.savedCover;
    editor.style = { colour, highlight, pattern, clasp };
    showEditControls(editor, true);
    showTools(editor);
    showList(editor);
    for(const item of scene.coverItems) {
        enableItem(editor, item);
    }
}

function saveCover(editor) {
    const scene = editor.scene;
    if(closeOpenCategoryMenu(editor)) {
        return;
    }

    const cover = getCoverSave(scene, editor.style);
    scene.savedCover = cover;
    editor.onSave(cover);
    showEditControls(editor, false);
    for(const item of scene.coverItems) {
        item.disableInteractive();
    }
}

function closeOpenCategoryMenu(editor) {
    if(editor.categoryMenus.length === 0) {
        return false;
    }

    closeCategoryMenu(editor);

    return true;
}

function chooseStyle(editor, type, value) {
    const style = { ...editor.style };
    if(type === "colour") {
        style.colour = value;
        style.highlight = getColourHighlights(value)[0];
    }

    if(type === "highlight") {
        style.highlight = value;
    }

    if(type === "pattern") {
        style.pattern = value === style.pattern ? 0 : value;
    }

    if(type === "icon") {
        style.clasp = value;
    }

    editor.style = style;
    closeToolMenu(editor);
    showTools(editor);
    showCoverStyle(editor.scene, style);
}

function chooseCategory(editor, category) {
    editor.category = category;
    editor.categoryId = category?.id ?? ALL_CATEGORY_ID;
    editor.listPage = 0;
    showCategoryButton(editor);
    closeCategoryMenu(editor);
    showList(editor);
}

function getCategoryStamps(category) {
    const subStamps = (category.categories ?? []).flatMap(getCategoryStamps);

    return [...subStamps, ...(category.stamps ?? [])];
}

function getListStamps(editor) {
    const scene = editor.scene;
    const categories = editor.category == null ? scene.book.categories : [editor.category];
    const onCover = new Set(scene.coverItems.map((item) => item.stamp.id));

    return categories.flatMap(getCategoryStamps).filter((stamp) => scene.owned.has(stamp.id) && !onCover.has(stamp.id));
}

function showList(editor) {
    const scene = editor.scene;
    const stamps = getListStamps(editor);
    const pages = Math.ceil(stamps.length / LIST_SIZE);
    editor.listNext.enabled = editor.listPage + 1 < pages;
    editor.listPrevious.enabled = editor.listPage > 0;
    editor.listNext.visible = stamps.length > LIST_SIZE;
    editor.listPrevious.visible = stamps.length > LIST_SIZE;

    editor.listItems.removeAll(true);
    const start = editor.listPage * LIST_SIZE;
    stamps.slice(start, start + LIST_SIZE).forEach((stamp, idx) => {
        const icon = scene.add.image(LIST_X + idx * LIST_SPACING, LIST_Y, "stampbook", `stampbook/stamp/${stamp.id}`);
        icon.setScale(LIST_SCALE);
        icon.setInteractive({ pixelPerfect: true, useHandCursor: true });
        icon.on("pointerdown", (pointer) => pressListStamp(editor, stamp, pointer));
        editor.listItems.add(icon);
    });
}

function pageList(editor, button, direction) {
    if(!button.enabled) {
        return;
    }

    editor.listPage += direction;
    showList(editor);
}

function pressListStamp(editor, stamp, pointer) {
    const scene = editor.scene;
    if(closeOpenCategoryMenu(editor) || editor.drag != null) {
        return;
    }

    if(scene.coverItems.length >= MAX_COVER_ITEMS) {
        scene.showCoverLimit(MAX_COVER_ITEMS);
        return;
    }

    const item = addCoverItem(scene, stamp, pointer.x, pointer.y);
    enableItem(editor, item);
    showList(editor);
    pressItem(editor, item, pointer);
}

function enableItem(editor, item) {
    item.setInteractive({ pixelPerfect: true, useHandCursor: true });
    item.off("pointerdown");
    item.on("pointerdown", (pointer) => pressItem(editor, item, pointer));
}

function pressItem(editor, item, pointer) {
    const scene = editor.scene;
    if(closeOpenCategoryMenu(editor) || editor.drag != null) {
        return;
    }

    scene.coverItemLayer.bringToTop(item);
    const shadow = scene.add.image(item.x + SHADOW_OFFSET, item.y + SHADOW_OFFSET, item.texture.key, item.frame.name);
    shadow.setScale(item.scaleX);
    shadow.setAngle(item.angle);
    shadow.setAlpha(SHADOW_ALPHA);
    shadow.setTint(0x000000);
    shadow.setTintMode(Phaser.TintModes.FILL);
    shadow.enableFilters();
    shadow.filters.internal.addBlur(1, 4, 4, 1).setPaddingOverride(null);
    scene.coverItemLayer.addAt(shadow, scene.coverItemLayer.getIndex(item));

    const drag = { item, shadow, offsetX: Math.round(pointer.x - item.x), offsetY: Math.round(pointer.y - item.y), moved: false, clickMode: false };
    drag.onMove = (movePointer) => dragItem(editor, movePointer);
    drag.onUp = () => releaseItem(editor);
    drag.onDown = () => pressWhileDragging(editor);
    drag.onLeft = () => rotateItem(editor, -ROTATION_STEP);
    drag.onRight = () => rotateItem(editor, ROTATION_STEP);
    editor.drag = drag;
    editor.dropArea.visible = true;

    scene.input.on("pointermove", drag.onMove);
    scene.input.on("pointerup", drag.onUp);
    scene.input.on("pointerdown", drag.onDown);
    scene.input.keyboard.on("keydown-LEFT", drag.onLeft);
    scene.input.keyboard.on("keydown-RIGHT", drag.onRight);
}

function dragItem(editor, pointer) {
    const { item, shadow } = editor.drag;
    item.setPosition(Math.round(pointer.x - editor.drag.offsetX), Math.round(pointer.y - editor.drag.offsetY));
    shadow.setPosition(item.x + SHADOW_OFFSET, item.y + SHADOW_OFFSET);

    const bounds = item.getBounds();
    editor.placeable = !isBlocked(editor.scene, item, bounds);
    editor.removeStamp = Phaser.Geom.Intersects.RectangleToRectangle(DROP_RECT, bounds);
    item.setAlpha(editor.placeable || editor.removeStamp ? ACTIVE_ALPHA : INACTIVE_ALPHA);
    editor.drag.moved = true;
}

function rotateItem(editor, step) {
    const { item, shadow } = editor.drag;
    item.angle = (item.angle + step) % 360;
    shadow.setAngle(item.angle);
}

function releaseItem(editor) {
    const drag = editor.drag;
    if(drag.moved && !drag.clickMode) {
        dropItem(editor);
        return;
    }

    drag.clickMode = true;
}

function pressWhileDragging(editor) {
    if(!editor.drag.clickMode) {
        return;
    }

    dropItem(editor);
}

function dropItem(editor) {
    const scene = editor.scene;
    const drag = editor.drag;
    scene.input.off("pointermove", drag.onMove);
    scene.input.off("pointerup", drag.onUp);
    scene.input.off("pointerdown", drag.onDown);
    scene.input.keyboard.off("keydown-LEFT", drag.onLeft);
    scene.input.keyboard.off("keydown-RIGHT", drag.onRight);
    drag.shadow.destroy();
    editor.drag = null;
    editor.dropArea.visible = false;

    if(editor.removeStamp || !editor.placeable) {
        scene.coverItems.splice(scene.coverItems.indexOf(drag.item), 1);
        drag.item.destroy();
        showList(editor);
    }
}
