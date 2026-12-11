import Phaser from "phaser";
import { getCareItems } from "../../../puffles/puffleHelper";
import { getSceneManager } from "../../../../main";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { SCENE_CATALOG_PET_SHOP, SCENE_INTERFACE_PUFFLE_CARE } from "../../sceneNames";
import { CARE_TEXTURE, addCareImage, addCareText, getCareBounds, setBrightness, setCareButton, tweenBrightness } from "./careImageHelper";
import { hideCareFlyout } from "./carePapersHelper";
import { getConsumptionReaction, getItemReaction, getPuffleArea, playCareReaction } from "./careRigHelper";

const TABS = ["food", "play", "care", "sleep", "head"];
const TAB_MENU = { x: 848, y: 130, width: 110, offset: 200, time: 250 };
const TAB_ICON = { selectedY: 22, deselectedY: 6, deselectedScale: 0.9, overBrightness: 1.3 };

const LIST = { fadeOut: 450, fadeIn: 250, x: 58, first: 1, itemWidth: 48.5, itemY: 24, itemsAtOnce: 13 };
const SCROLL = { step: 10, rate: 10 };
const ARROWS = { left: { x: 12, y: 16 }, right: { x: 1440, y: 16 }, overTint: 0x7DDAF0, pressScale: 0.9, time: 250 };
const ITEM = {
    whiteIcon: { x: 60, y: -11.6 },
    total: { x: 76.3, y: -3.2, font: "cpBurbankSmallBold", size: 18.4, color: "#666666", width: 60 },
    error: { x: 44, y: 44, scale: 0.5, brightness: 0.4 },
    sparkles: { scale: 0.3, delay: 4000, frames: 52 },
    iconScale: 0.5,
    overTime: 250,
    dislikedAlpha: 0.5
};

const EXTRA_FOOD = {
    x: 80,
    y: 60,
    text: { x: -1.6, y: 0, font: "cpBurbankSmallBold", size: 36, color: "#6BC0D9", width: 356, originX: 0, originY: 0.5 },
    catalogX: 414.4
};

const DRAG = { scale: 1, time: 250, dropTime: 200, delay: 200, snapMax: 500, snapMin: 100, shadow: { x: 14.1, y: 14.1, alpha: 0.5 } };
const STAGE_HYPOTENUSE = Math.hypot(1520, 960);
const FRAME_TIME = 1000 / 24;

const REACTION_DISLIKES = 0;
const REACTION_LIKES = 2;
const REACTION_FAVOURITE = 3;

export function createCareTabs(scene) {
    const menu = scene.add.container(TAB_MENU.x, TAB_MENU.y + TAB_MENU.offset);
    menu.setAlpha(0);
    scene.careTabs = [];
    for(let idx = 0; idx < TABS.length; idx++) {
        const tab = createTab(scene, TABS[idx]);
        tab.x = idx * TAB_MENU.width;
        menu.add(tab);
        scene.careTabs.push(tab);
    }

    scene.tweens.add({ targets: menu, y: TAB_MENU.y, alpha: 1, duration: TAB_MENU.time, ease: "Quad.easeInOut" });
    selectCareTab(scene, TABS[0]);
}

export function createCareList(scene, topMenu) {
    scene.careList = { topMenu: topMenu, view: null, tab: null };
}

function createTab(scene, name) {
    const deselected = addCareImage(scene, 0, 0, "tab/deselected");
    const selected = addCareImage(scene, 0, 0, "tab/selected");
    const icon = addCareImage(scene, 0, 0, `tabIcon/${name}`);
    const tab = scene.add.container(0, 0, [deselected, selected, icon]);
    tab.name = name;
    tab.parts = { deselected: deselected, selected: selected, icon: icon };
    for(const state of [deselected, selected]) {
        setCareButton(state);
        state.on("pointerover", () => tweenBrightness(tab, TAB_ICON.overBrightness));
        state.on("pointerout", () => tweenBrightness(tab, 1));
        state.on("pointerup", () => selectCareTab(scene, name));
    }

    return tab;
}

function setTabState(scene, tab, isSelected) {
    const parts = tab.parts;
    parts.selected.visible = isSelected;
    parts.deselected.visible = !isSelected;

    const state = getCareBounds(scene, isSelected ? "tab/selected" : "tab/deselected");
    const icon = getCareBounds(scene, `tabIcon/${tab.name}`);
    const scale = isSelected ? 1 : TAB_ICON.deselectedScale;
    parts.icon.setScale(scale);
    parts.icon.x = state.x + Math.floor((state.width - icon.width * scale) / 2) - icon.x * scale;
    parts.icon.y = isSelected ? TAB_ICON.selectedY : TAB_ICON.deselectedY;
}

export function selectCareTab(scene, name) {
    const list = scene.careList;
    if(list.tab === name || list.animating) {
        return;
    }

    list.tab = name;
    list.animating = true;
    hideCareFlyout(scene);
    for(const tab of scene.careTabs) {
        setTabState(scene, tab, tab.name === name);
    }

    if(list.view == null) {
        buildList(scene, false);
        return;
    }

    const old = list.view;
    scene.tweens.add({
        targets: old,
        alpha: 0,
        duration: LIST.fadeOut,
        onComplete: () => {
            destroyList(scene, old);
            buildList(scene, false);
        }
    });
}

export function refreshCareList(scene) {
    const list = scene.careList;
    if(list.view == null || list.animating) {
        return;
    }

    destroyList(scene, list.view);
    buildList(scene, true);
}

// list
function buildList(scene, instant) {
    const list = scene.careList;
    const entries = getTabItems(scene, list.tab);
    const view = scene.add.container(0, 0);
    view.setAlpha(instant ? 1 : 0);
    list.topMenu.add(view);
    list.view = view;

    if(entries.length === 0) {
        if(list.tab === "food") {
            view.add(createExtraFood(scene));
        }

        finishBuild(scene, view, instant);
        return;
    }

    const items = scene.add.container(LIST.x, 0);
    view.add(items);
    view.items = items;
    view.offset = 0;
    maskItems(scene, items);

    let x = LIST.first;
    for(let idx = 0; idx < entries.length; idx++) {
        x = idx === 0 ? LIST.first : Math.floor(x + LIST.itemWidth);
        items.add(createItem(scene, entries[idx], x * 2, LIST.itemY));
    }

    view.contentWidth = Math.floor(x + LIST.itemWidth) * 2;
    createArrows(scene, view, entries.length > LIST.itemsAtOnce);
    finishBuild(scene, view, instant);
}

function finishBuild(scene, view, instant) {
    if(instant) {
        scene.careList.animating = false;
        return;
    }

    scene.tweens.add({
        targets: view,
        alpha: 1,
        duration: LIST.fadeIn,
        onComplete: () => {
            scene.careList.animating = false;
        }
    });
}

function destroyList(scene, view) {
    view.scrollEvent?.remove();
    view.destroy();
    if(scene.careList.view === view) {
        scene.careList.view = null;
    }
}

function maskItems(scene, items) {
    const mask = new Phaser.GameObjects.Image(scene, 0, 0, CARE_TEXTURE, "pufflecare/itemListMask");
    mask.setDisplayOrigin(80, 80);
    items.enableFilters();
    items.filters.external.addMask(mask);
    items.maskArea = getCareBounds(scene, "itemListMask");
}

function getTabItems(scene, tab) {
    const owned = getCareItems();
    const ret = [];
    for(const id of Object.keys(owned)) {
        const info = scene.careItemData[id];
        if(info?.type === tab && owned[id] > 0) {
            ret.push({ id: Number(id), quantity: owned[id], info: info, reaction: info.reaction[scene.puffle.type] });
        }
    }

    if(tab !== "play") {
        return ret;
    }

    const liked = ret.filter((entry) => entry.reaction === REACTION_LIKES);

    return liked.concat(ret.filter((entry) => entry.reaction !== REACTION_LIKES));
}

function createExtraFood(scene) {
    const view = scene.add.container(EXTRA_FOOD.x, EXTRA_FOOD.y);
    const text = addCareText(scene, EXTRA_FOOD.text, "Buy more food from");
    const catalog = createCareCatalog(scene, EXTRA_FOOD.catalogX, 0, 1);
    view.add([text, catalog]);

    return view;
}

// items
function createItem(scene, entry, x, y) {
    const item = scene.add.container(x, y);
    const out = addCareImage(scene, 0, 0, "item/out");
    const over = addCareImage(scene, 0, 0, "item/over");
    over.setAlpha(0);
    item.add([out, over]);
    item.entry = entry;
    item.out = out;
    item.over = over;

    const frame = `care_icons/${entry.info.asset.replace(".swf", "")}`;
    const hasIcon = scene.textures.get("careicons").has(frame);
    if(hasIcon) {
        item.add(createItemIcon(scene, frame));
    }

    const counted = scene.careList.tab === "food" || scene.careList.tab === "head";
    if(counted) {
        item.add(addCareImage(scene, ITEM.whiteIcon.x, ITEM.whiteIcon.y, "whiteIcon"));
    }

    if(entry.reaction === REACTION_FAVOURITE) {
        item.add(createSparkles(scene));
    }

    if(counted && (hasIcon || scene.careList.tab === "head")) {
        item.total = addCareText(scene, ITEM.total, String(entry.quantity));
        item.add(item.total);
    }

    if(scene.careList.tab === "play" && entry.reaction === REACTION_DISLIKES) {
        scene.tweens.add({ targets: item, alpha: ITEM.dislikedAlpha, duration: ITEM.overTime });
    }

    if(!hasIcon) {
        // TODO: only the food and hat care_icons are archived, the rest show the original load error
        showItemError(scene, item);
        return item;
    }

    addItemInput(scene, item);

    return item;
}

function createItemIcon(scene, frame) {
    const icon = scene.add.image(0, 0, "careicons", frame);
    const out = getCareBounds(scene, "item/out");
    const trim = icon.frame.data.spriteSourceSize;
    icon.setOrigin(0, 0);
    icon.setScale(ITEM.iconScale);
    icon.x = Math.floor((out.width / 2 - trim.w / 4) / 2) * 2;
    icon.y = Math.floor((out.height / 2 - trim.h / 4) / 2) * 2;

    return icon;
}

function showItemError(scene, item) {
    setBrightness(item, ITEM.error.brightness);
    const error = addCareImage(scene, ITEM.error.x, ITEM.error.y, "errorIcon");
    error.setScale(ITEM.error.scale);
    item.add(error);
}

function createSparkles(scene) {
    const sparkles = addCareImage(scene, 0, 0, "sparkles/1");
    sparkles.setScale(ITEM.sparkles.scale);
    playSparkles(scene, sparkles);

    return sparkles;
}

function playSparkles(scene, sparkles) {
    let frame = 1;
    scene.time.addEvent({
        delay: FRAME_TIME,
        repeat: ITEM.sparkles.frames - 2,
        callback: () => {
            frame++;
            if(sparkles.active) {
                sparkles.setFrame(`pufflecare/sparkles/${frame}`);
            }
        }
    });

    scene.time.delayedCall(FRAME_TIME * ITEM.sparkles.frames + ITEM.sparkles.delay, () => {
        if(!sparkles.active) {
            return;
        }

        sparkles.setFrame("pufflecare/sparkles/1");
        playSparkles(scene, sparkles);
    });
}

function addItemInput(scene, item) {
    const out = item.out;
    setCareButton(out);
    out.on("pointerover", () => scene.tweens.add({ targets: item.over, alpha: 1, duration: ITEM.overTime }));
    out.on("pointerout", () => scene.tweens.add({ targets: item.over, alpha: 0, duration: ITEM.overTime }));
    out.on("pointerdown", (pointer) => {
        if(isInsideList(item, pointer)) {
            startDrag(scene, item, pointer);
        }
    });
}

function isInsideList(item, pointer) {
    const items = item.parentContainer;
    const area = items.maskArea;

    return pointer.x >= area.x && pointer.x <= area.x + area.width;
}

export function syncCareQuantities(scene) {
    const list = scene.careList;
    if(list?.view == null) {
        return;
    }

    const entries = getTabItems(scene, list.tab);
    const items = list.view.items?.list ?? [];
    if(entries.length !== items.length) {
        refreshCareList(scene);
        return;
    }

    for(let idx = 0; idx < items.length; idx++) {
        items[idx].total?.setText(String(entries[idx].quantity));
    }
}

export function createCareCatalog(scene, x, y, scale) {
    const catalog = scene.add.container(x, y);
    const over = addCareImage(scene, 0, 0, "catalogOver");
    const icon = addCareImage(scene, 0, 0, "catalog");
    over.visible = false;
    catalog.add([over, icon, addCareImage(scene, 0, 0, "catalogText")]);
    catalog.setScale(scale);

    setCareButton(icon);
    icon.on("pointerover", () => {
        over.visible = true;
    });

    icon.on("pointerout", () => {
        over.visible = false;
    });

    icon.on("pointerup", () => {
        const sceneManager = getSceneManager();
        sceneManager.launch(SCENE_CATALOG_PET_SHOP);
    });

    return catalog;
}

// arrows
function createArrows(scene, view, enabled) {
    const left = createArrow(scene, view, ARROWS.left, 1);
    const right = createArrow(scene, view, ARROWS.right, -1);
    view.arrows = { left: left, right: right };
    view.add([left, right]);
    setArrowShown(scene, right, enabled);
}

function createArrow(scene, view, position, direction) {
    const arrow = addCareImage(scene, position.x, position.y, "arrow");
    arrow.scaleX = direction;
    arrow.setAlpha(0);
    arrow.visible = false;
    arrow.direction = direction;
    arrow.setInteractive({ useHandCursor: true });
    arrow.on("pointerover", () => arrow.setTint(ARROWS.overTint));
    arrow.on("pointerout", () => {
        arrow.clearTint();
        stopScrolling(view, arrow);
    });

    arrow.on("pointerdown", () => {
        arrow.setScale(ARROWS.pressScale * direction, ARROWS.pressScale);
        view.scrollEvent = scene.time.addEvent({ delay: SCROLL.rate, loop: true, callback: () => scrollList(scene, view, direction) });
    });

    arrow.on("pointerup", () => stopScrolling(view, arrow));

    return arrow;
}

function stopScrolling(view, arrow) {
    arrow.setScale(arrow.direction, 1);
    view.scrollEvent?.remove();
    view.scrollEvent = null;
}

function scrollList(scene, view, direction) {
    const maxRight = -(view.contentWidth - view.items.maskArea.width);
    const offset = Phaser.Math.Clamp(view.offset + SCROLL.step * direction, maxRight, 0);
    view.offset = offset;
    view.items.x = LIST.x + offset;
    setArrowShown(scene, view.arrows.left, offset < 0);
    setArrowShown(scene, view.arrows.right, offset > maxRight);
}

function setArrowShown(scene, arrow, shown) {
    if(arrow.shown === shown) {
        return;
    }

    arrow.shown = shown;
    arrow.visible = true;
    scene.tweens.add({
        targets: arrow,
        alpha: shown ? 1 : 0,
        duration: ARROWS.time,
        onComplete: () => {
            arrow.visible = shown;
        }
    });
}

// drag
function startDrag(scene, item, pointer) {
    if(scene.careDrag != null) {
        return;
    }

    const frame = `care_icons/${item.entry.info.asset.replace(".swf", "")}`;
    const shadow = createDragImage(scene, frame, pointer);
    shadow.setTint(0x000000);
    shadow.setTintMode(Phaser.TintModes.FILL);
    shadow.enableFilters();
    shadow.filters.internal.addBlur(1, 2, 2, 1).setPaddingOverride(null);
    const icon = createDragImage(scene, frame, pointer);

    const drag = { item: item, entry: item.entry, icon: icon, shadow: shadow, startX: pointer.x, startY: pointer.y, ready: false, done: false };
    scene.careDrag = drag;
    scene.tweens.add({ targets: icon, scale: DRAG.scale, alpha: 1, duration: DRAG.time, ease: "Quad.easeInOut" });
    scene.tweens.add({ targets: shadow, scale: DRAG.scale, alpha: DRAG.shadow.alpha, duration: DRAG.time, ease: "Quad.easeInOut" });
    scene.time.delayedCall(DRAG.delay, () => {
        drag.ready = true;
    });

    if(scene.careList.tab !== "head") {
        playCareReaction(scene, getItemReaction(item.entry.reaction));
    }
}

function createDragImage(scene, frame, pointer) {
    const image = scene.add.image(pointer.x, pointer.y, "careicons", frame);
    const trim = image.frame.data.spriteSourceSize;
    image.setDisplayOrigin(trim.x + trim.w / 2, trim.y + trim.h / 2);
    image.setScale(ITEM.iconScale);
    image.setAlpha(0);
    scene.careDragLayer.add(image);

    return image;
}

export function moveCareDrag(scene, pointer) {
    const drag = scene.careDrag;
    if(drag == null || drag.done) {
        return;
    }

    drag.icon.setPosition(Math.floor(pointer.x), Math.floor(pointer.y));
    drag.shadow.setPosition(drag.icon.x + DRAG.shadow.x, drag.icon.y + DRAG.shadow.y);
}

export function dropCareDrag(scene, pointer) {
    const drag = scene.careDrag;
    if(drag == null || !drag.ready || drag.done) {
        return;
    }

    drag.done = true;
    moveCareDrag(scene, pointer);
    const overPuffle = scene.rig != null && Phaser.Geom.Intersects.RectangleToRectangle(drag.icon.getBounds(), getPuffleArea());
    if(overPuffle && isDeliverable(scene, drag.entry)) {
        sendIntoPuffle(scene, drag);
        deliverCareItem(scene, drag.entry);
        return;
    }

    snapBack(scene, drag);
    if(drag.entry.reaction === REACTION_LIKES || drag.entry.reaction === REACTION_FAVOURITE) {
        playCareReaction(scene, "Disappointment");
    }
}

function isDeliverable(scene, entry) {
    const tab = scene.careList.tab;
    if(tab === "head") {
        return scene.puffle.hat !== entry.id;
    }

    return tab !== "play" || entry.reaction === REACTION_LIKES;
}

function sendIntoPuffle(scene, drag) {
    scene.tweens.add({
        targets: [drag.icon, drag.shadow],
        scale: ITEM.iconScale,
        alpha: 0,
        duration: DRAG.dropTime,
        ease: "Quad.easeIn",
        onComplete: () => endDrag(scene, drag)
    });
}

function snapBack(scene, drag) {
    const distance = Phaser.Math.Distance.Between(drag.icon.x, drag.icon.y, drag.startX, drag.startY);
    const time = Math.max(DRAG.snapMin, DRAG.snapMax * distance / STAGE_HYPOTENUSE);
    scene.tweens.add({
        targets: drag.icon,
        x: drag.startX,
        y: drag.startY,
        duration: time,
        ease: "Quad.easeInOut"
    });

    scene.tweens.add({
        targets: drag.shadow,
        x: drag.startX + DRAG.shadow.x,
        y: drag.startY + DRAG.shadow.y,
        duration: time,
        ease: "Quad.easeInOut",
        onComplete: () => sendIntoPuffle(scene, drag)
    });
}

function endDrag(scene, drag) {
    drag.icon.destroy();
    drag.shadow.destroy();
    if(scene.careDrag === drag) {
        scene.careDrag = null;
    }
}

function deliverCareItem(scene, entry) {
    const puffleId = scene.puffle.id;
    if(entry.info.type === "head") {
        sendPuffleActionPacket(puffleId, "hat", { hat: entry.id });
        return;
    }

    playCareReaction(scene, getConsumptionReaction(entry.info.consumption));
    sendPuffleActionPacket(puffleId, "care", { item_id: entry.id });
    if(entry.info.play !== "none") {
        scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE);
    }
}
