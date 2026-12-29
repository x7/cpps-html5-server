import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { INVENTORY_GRID, INVENTORY_AWARD_TYPES, INVENTORY_TYPE_SLOTS, INVENTORY_TYPES } from "./playerCardData";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getItemFrame } from "../../../../../shared/game/penguin/amulet.js";
import { loadClothingTexture } from "../../../../../shared/game/penguin/clothingHelper.js";
import { addLoadingSpinner } from "../../../../../shared/game/scenes/loadingSpinner.js";
import { sendUpdateClothingPacket } from "../../../../network/packets/penguin/updateClothingPacket";
import { showMembersOnly } from "../../../../../shared/game/membership/membership.js";
import { openAward } from "../../../../../shared/game/scenes/closeups/awards/awards.js";
import { SCENE_CLOSEUP_AWARD, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { fadeLockedIcon, isLockedItem } from "../../../../../shared/game/membership/lockedItems.js";

const AWARD_SCENES = { awardScene: SCENE_CLOSEUP_AWARD, cardScene: SCENE_INTERFACE_PLAYER_CARD, progressScene: SCENE_INTERFACE_NINJA_PROGRESS };
const LOADING_SPINNER = { texture: "load", frame: "load/spinner0001", animation: "load_spinner_animation" };

export function createInventoryGrid(scene, parent) {
    scene.inventoryGrid = scene.add.container(0, 0);
    scene.inventoryPage = 0;
    scene.inventoryItems = [];
    parent.add(scene.inventoryGrid);
}

export function setInventoryItems(scene, items) {
    scene.inventoryItems = items.map((item) => ({ id: item.id, type: INVENTORY_TYPES[item.type], member: item.member }));
    drawInventory(scene);
}

function getFilteredItems(scene) {
    const type = scene.inventoryType;
    return scene.inventoryItems.filter((item) => {
        if(type === "all") {
            return true;
        }

        if(type === "award") {
            return INVENTORY_AWARD_TYPES.includes(item.type);
        }

        return item.type === type;
    });
}

function getPageCount(scene) {
    const perPage = INVENTORY_GRID.columns * INVENTORY_GRID.rows;
    const count = Math.ceil(getFilteredItems(scene).length / perPage);

    return Math.max(count, 1);
}

export function drawInventory(scene) {
    const perPage = INVENTORY_GRID.columns * INVENTORY_GRID.rows;
    const start = scene.inventoryPage * perPage;
    const pageItems = getFilteredItems(scene).slice(start, start + perPage);

    scene.inventoryGrid.removeAll(true);
    for(let index = 0; index < perPage; index++) {
        addInventorySlot(scene, index, pageItems[index]);
    }

    scene.pageButtons.prev.input.enabled = scene.inventoryPage > 0;
    scene.pageButtons.next.input.enabled = scene.inventoryPage < getPageCount(scene) - 1;
}

export function changeInventoryPage(scene, step) {
    const page = scene.inventoryPage + step;
    if(page < 0 || page >= getPageCount(scene)) {
        return;
    }

    scene.inventoryPage = page;
    drawInventory(scene);
}

export function resetInventoryPage(scene) {
    scene.inventoryPage = 0;
    drawInventory(scene);
}

function addInventorySlot(scene, index, item) {
    const x = INVENTORY_GRID.x + (index % INVENTORY_GRID.columns) * INVENTORY_GRID.spacing;
    const y = INVENTORY_GRID.y + Math.floor(index / INVENTORY_GRID.columns) * INVENTORY_GRID.spacing;

    if(item == null) {
        const empty = scene.add.image(x, y, "playercard", "playercard/inventorySlotEmpty");
        scene.inventoryGrid.add(empty);
        return;
    }

    const frame = isLockedItem(item) ? "playercard/inventorySlotLocked" : "playercard/inventorySlot";
    const slot = scene.add.image(x, y, "playercard", frame);
    slot.setInteractive({ useHandCursor: true });
    addButtonStates(slot, frame);
    slot.on("pointerup", () => {
        wearItem(scene, item);
    });

    scene.inventoryGrid.add(slot);
    addInventoryIcon(scene, slot, item);
}

function addInventoryIcon(scene, slot, item) {
    const key = `icons_${item.id}`;
    const spinner = scene.textures.exists(key) ? null : addLoadingSpinner(scene, scene.inventoryGrid, slot.x, slot.y, LOADING_SPINNER);

    loadClothingTexture(scene, key, `assets/clothing/icons/${item.id}.json`, "assets/clothing/icons", () => {
        spinner?.destroy();
        if(!slot.active) {
            return;
        }

        const icon = scene.add.image(slot.x, slot.y, key, getItemFrame("icons", item.id, scene.username));
        scene.inventoryGrid.add(icon);
        if(isLockedItem(item)) {
            fadeLockedIcon(icon);
        }
    });
}

function wearItem(scene, item) {
    if(isLockedItem(item)) {
        showMembersOnly(scene, "inventory_equip");
        return;
    }

    const slot = INVENTORY_TYPE_SLOTS[item.type] ?? item.type;
    if(slot === "other") {
        openAward(scene, item.id, AWARD_SCENES);
        return;
    }

    const client = ClientPenguin.getClient();
    if(slot === "color") {
        sendColor(client, item.id);
        return;
    }

    const worn = client.getItems()[slot] === item.id;
    if(worn) {
        sendUpdateClothingPacket(slot, 0);
        return;
    }

    sendUpdateClothingPacket(slot, item.id);
}

function sendColor(client, colorId) {
    if(client.getColor() === colorId) {
        return;
    }

    sendUpdateClothingPacket("color", colorId);
}
