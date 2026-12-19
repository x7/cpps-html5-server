import Phaser from "phaser";
import { SCROLL_BAR_SIZE, createScrollBar, showScrollBar } from "./iglooScrollBar";
import { setIglooFrame } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { useDisplayInputOrder } from "../../../../../shared/game/scenes/inputOrderHelper";
import { setIglooIcon } from "./iglooIcons";
import { beginInventoryDrag } from "./iglooDrag";
import { useSpecialItem } from "./iglooEditorHelper";
import { getEditRoom } from "./iglooEditorRoom";
import { isMember, showMembersOnly } from "../../../../../shared/game/membership/membership.js";

const STRIP = { x: 72.8, y: 17.9, width: 1300, height: 118 };
const CELL = { width: 110, x: 4, y: 24 };
const ICON_SCALE = 0.7;
const ITEMS_PER_ROW = 11;
const POOL_SIZE = 14;
const COLORS = { line: 0x3F83BF, fill: 0xB6D5F0, over: 0xFFFFFF, down: 0xA8C6DE, track: 0xB6D5F0 };
const QUANTITY_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#666666", align: "center" };
const BUY_MORE_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#3f83bf" };
const BUY_MORE_LABEL = { x: 192, y: 85 };

const DEFAULT_BUILDING = 1;
const DEFAULT_LOCATION = 1;
const NO_FLOORING = 0;
const IGLOO_REMOVAL = 0;

const FURNITURE_TYPES = { 1: "furniture_room", 2: "furniture_wall", 3: "furniture_room", 4: "furniture_pet" };
const FREE_MEMBER_FURNITURE = [43, 76, 78, 97];

const FURNITURE_CATALOG = "the Furniture Catalog";
const IGLOO_CATALOG = "the Igloo Catalog";

export const INVENTORY_TABS = [
    { name: "all", buyMore: null, types: null },
    { name: "location", buyMore: null, types: ["location"] },
    { name: "building", buyMore: { icon: "buyMoreBuilding", label: `Buy more igloos from ${IGLOO_CATALOG}`, igloo: true }, types: ["igloo"] },
    { name: "flooring", buyMore: { icon: "buyMoreFlooring", label: `Buy more flooring from ${FURNITURE_CATALOG}` }, types: ["flooring"] },
    { name: "room", buyMore: { icon: "buyMoreRoom", label: `Buy more furniture from ${FURNITURE_CATALOG}` }, types: ["furniture_room"] },
    { name: "wall", buyMore: { icon: "buyMoreWall", label: `Buy more wall items from ${FURNITURE_CATALOG}` }, types: ["furniture_wall"] },
    { name: "pets", buyMore: { icon: "buyMorePets", label: `Buy more pet furniture from ${FURNITURE_CATALOG}` }, types: ["furniture_pet"] }
];

export function createIglooInventory(scene, parent) {
    const strip = scene.add.container(STRIP.x, STRIP.y);
    parent.add(strip);

    const cells = [];
    for(let index = 0; index < POOL_SIZE; index++) {
        cells.push(createCell(scene, strip));
    }

    const mask = new Phaser.GameObjects.Rectangle(scene, STRIP.x, STRIP.y, STRIP.width, STRIP.height, 0xFFFFFF);
    mask.setOrigin(0, 0);
    strip.enableFilters();
    strip.filters.external.addMask(mask);
    useDisplayInputOrder(scene);

    const bar = createScrollBar(scene, parent, {
        x: STRIP.x,
        y: STRIP.y + STRIP.height,
        length: STRIP.width,
        colors: COLORS,
        onScroll: (position) => {
            scene.inventoryView.position = position;
            drawInventory(scene);
        }
    });

    scene.inventoryView = { strip, cells, mask, bar, position: 0, items: [] };
    createBuyMore(scene, parent);
    scene.inventory = null;
    scene.inventoryTab = 0;
}

function createBuyMore(scene, parent) {
    const icon = scene.iglooBuyMore;
    icon.setTexture("iglooeditor16", "iglooeditor16/buyMoreRoom");

    const label = scene.add.text(BUY_MORE_LABEL.x, BUY_MORE_LABEL.y, "", BUY_MORE_STYLE);
    label.setOrigin(0, 0.5);
    label.setInteractive({ useHandCursor: true });
    label.on("pointerup", () => {
        icon.emit("pointerup");
    });

    parent.addAt(label, parent.getIndex(icon) + 1);
    scene.iglooBuyMore = [icon, label];
}

export function setIglooInventory(scene, packet) {
    const items = [];
    const add = (type, ids) => {
        ids.forEach((id, order) => {
            items.push({ type, id, order, total: 1, used: 0, typeValue: type });
        });
    };

    add("location", withDefault(packet.locations, DEFAULT_LOCATION));
    add("igloo", withDefault(packet.igloos, DEFAULT_BUILDING));
    add("flooring", packet.floors ?? []);
    items.push(createSpecialItem("igloo", IGLOO_REMOVAL));
    if(packet.floors?.length > 0) {
        items.push(createSpecialItem("flooring", NO_FLOORING));
    }

    for(const [order, item] of (packet.furniture ?? []).entries()) {
        items.push({ type: "furniture", id: item.id, order, total: item.quantity, used: 0, sort: item.sort, placement: item.placement, member: item.member, typeValue: FURNITURE_TYPES[item.sort] ?? "furniture_room" });
    }

    items.sort(compareItems);
    scene.inventory = items;
    selectInventoryTab(scene, scene.inventoryTab);
}

function createSpecialItem(type, id) {
    return { type, id, order: -1, total: 1, used: 0, typeValue: type, special: true };
}

export function selectInventoryTab(scene, index) {
    scene.inventoryTab = index;
    const tabs = scene.iglooTabs;
    for(const other of tabs) {
        setIglooFrame(other, 1);
    }

    setIglooFrame(tabs[index], 2);
    const pane = tabs[index].parentContainer;
    pane.bringToTop(scene.iglooTabArt);
    pane.bringToTop(tabs[index]);
    for(const other of tabs) {
        other.input.cursor = other === tabs[index] ? "default" : "pointer";
    }

    scene.inventoryView.position = 0;
    refreshIglooInventory(scene);
}

export function refreshIglooInventory(scene) {
    const view = scene.inventoryView;
    if(scene.inventory == null) {
        view.items = [];
        drawInventory(scene);

        return;
    }

    countUsedItems(scene);
    const types = INVENTORY_TABS[scene.inventoryTab].types;
    view.items = scene.inventory.filter((item) => types == null || types.includes(item.typeValue));
    drawInventory(scene);
}

export function getInventoryItem(scene, type, id) {
    return scene.inventory?.find((item) => item.type === type && item.id === id) ?? null;
}

function showBuyMore(scene, tab) {
    const view = scene.inventoryView;
    const empty = scene.inventory != null && view.items.every((item) => item.total - item.used <= 0);
    const shown = empty && tab.buyMore != null;
    view.strip.visible = !empty;
    for(const part of scene.iglooBuyMore) {
        part.visible = shown;
        part.input.enabled = shown;
    }

    if(shown) {
        const [icon, label] = scene.iglooBuyMore;
        icon.setFrame(`iglooeditor16/${tab.buyMore.icon}`);
        label.setText(tab.buyMore.label);
    }

    return empty;
}

function countUsedItems(scene) {
    const room = getEditRoom(scene);
    const counts = new Map();
    for(const { data } of room.furniture ?? []) {
        counts.set(data.id, (counts.get(data.id) ?? 0) + 1);
    }

    const { building, flooring, location } = scene.editIgloo;
    const current = { igloo: building, flooring, location };
    for(const item of scene.inventory) {
        if(item.type === "furniture") {
            item.used = counts.get(item.id) ?? 0;
            continue;
        }

        item.used = current[item.type] === item.id ? 1 : 0;
    }
}

function drawInventory(scene) {
    const view = scene.inventoryView;
    const total = view.items.length;
    const empty = showBuyMore(scene, INVENTORY_TABS[scene.inventoryTab]);
    const scrolls = total > ITEMS_PER_ROW && !empty;
    view.strip.y = STRIP.y + (scrolls ? 0 : SCROLL_BAR_SIZE / 2);
    updateInventoryMask(scene);
    showScrollBar(view.bar, scrolls, Math.round(ITEMS_PER_ROW / total * 100) / 100, view.position);

    const offset = getScrollOffset(view, total);
    const first = Math.max(0, Math.floor(offset / CELL.width) - 1);
    view.cells.forEach((cell, index) => {
        showCell(scene, cell, view.items[first + index], CELL.x - offset + CELL.width * (first + index));
    });
}

export function updateInventoryMask(scene) {
    const view = scene.inventoryView;
    view.mask.y = view.strip.parentContainer.y + view.strip.y;
}

function getScrollOffset(view, total) {
    const overflow = total * CELL.width + CELL.x * 2 - STRIP.width;

    return view.position * Math.max(0, overflow);
}

function createCell(scene, strip) {
    const background = scene.add.image(-2, -1.4, "iglooeditor16", "iglooeditor16/inventoryCellBackground1");
    background.setOrigin(0, 0);

    const icon = scene.add.image(42, 42, "iglooeditor16", "iglooeditor16/loadingArrows");
    const disabled = scene.add.image(0, 0, "iglooeditor16", "iglooeditor16/inventoryCellDisabled");
    disabled.setOrigin(0, 0);

    const quantityBackground = scene.add.image(66, -18, "iglooeditor16", "iglooeditor16/inventoryQuantity");
    quantityBackground.setOrigin(0, 0);

    const quantity = scene.add.text(83, -1, "", QUANTITY_STYLE);
    quantity.setOrigin(0.5, 0.5);

    const cell = scene.add.container(0, CELL.y, [background, icon, disabled, quantityBackground, quantity]);
    strip.add(cell);

    background.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, background.width, background.height),
        hitAreaCallback: (area, x, y) => Phaser.Geom.Rectangle.Contains(area, x, y) && isInsideStrip(cell.x + background.x + x),
        useHandCursor: true
    });
    background.on("pointerover", () => {
        if(cell.enabled) {
            background.setFrame("iglooeditor16/inventoryCellBackground2");
        }
    });

    background.on("pointerout", () => {
        background.setFrame("iglooeditor16/inventoryCellBackground1");
    });

    background.on("pointerdown", (pointer) => {
        background.setFrame("iglooeditor16/inventoryCellBackground1");
        if(cell.memberLocked) {
            showMembersOnly(scene, "igloo_access_invintory");
            return;
        }

        if(!cell.enabled || cell.item == null) {
            return;
        }

        if(cell.item.special) {
            useSpecialItem(scene, cell.item);
            return;
        }

        beginInventoryDrag(scene, cell.item, pointer);
    });

    return Object.assign(cell, { background, icon, disabled, quantityBg: quantityBackground, quantity, item: null, enabled: false });
}

function showCell(scene, cell, item, x) {
    cell.item = item ?? null;
    cell.visible = item != null;
    if(item == null) {
        return;
    }

    cell.x = x;
    setIglooIcon(cell.icon, item.type, item.id);
    cell.icon.setScale(ICON_SCALE);

    const available = item.total - item.used;
    cell.memberLocked = isMemberLocked(item);
    cell.enabled = available > 0 && !cell.memberLocked;
    cell.disabled.alpha = cell.enabled ? 0 : 0.75;
    cell.background.input.enabled = true;
    cell.background.input.cursor = cell.enabled || cell.memberLocked ? "pointer" : "default";

    const count = available <= 0 ? 0 : available;
    const shown = available !== 1;
    cell.quantityBg.visible = shown;
    cell.quantity.visible = shown;
    cell.quantity.setText(String(count));
}

function isInsideStrip(x) {
    return x >= 0 && x <= STRIP.width;
}

function isMemberLocked(item) {
    return item.member === true && !isMember() && !FREE_MEMBER_FURNITURE.includes(item.id);
}

function withDefault(ids = [], fallback) {
    if(ids.includes(fallback)) {
        return ids;
    }

    return [...ids, fallback];
}

function compareItems(first, second) {
    if(first.typeValue !== second.typeValue) {
        return first.typeValue < second.typeValue ? 1 : -1;
    }

    return first.order - second.order;
}
