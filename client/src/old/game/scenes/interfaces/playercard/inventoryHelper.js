import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { addLoadingSpinner } from '../../../../../shared/game/scenes/loadingSpinner.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getItemFrame } from '../../../../../shared/game/penguin/amulet.js';
import { getCardPlayer } from './cardPlayer.js';
import { loadItemIcon } from '../../../../../shared/game/penguin/clothingHelper.js';
import { sendUpdateClothingPacket } from '../../../../network/packets/penguin/updateClothingPacket.js';
import { showMembersOnly } from '../../../../../shared/game/membership/membership.js';
import { openAward } from '../../../../../shared/game/scenes/closeups/awards/awards.js';
import { SCENE_CLOSEUP_AWARD, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_INTERFACE_PLAYER_CARD } from '../../sceneNames.js';
import { fadeLockedIcon, isLockedItem } from '../../../../../shared/game/membership/lockedItems.js';

const GRID_LEFT = 688;
const GRID_TOP = 186;
const COLUMNS = 3;
const ITEMS_PER_PAGE = 12;
const SLOT_SPACING = 132;
const SLOT_SIZE = 124;
const LOADING_SPINNER = { texture: "loading", frame: "loading/spinner0001", animation: "loading_spinner_play" };

const ITEM_TYPES = {
    1: "head",
    2: "face",
    3: "neck",
    4: "body",
    5: "hand",
    6: "feet",
    7: "flag",
    8: "photo",
    9: "award",
    10: "colour"
};

const OTHER_TYPES = ["flag", "award", "photo"];
const AWARD_SCENES = { awardScene: SCENE_CLOSEUP_AWARD, cardScene: SCENE_INTERFACE_PLAYER_CARD, progressScene: SCENE_INTERFACE_NINJA_PROGRESS };
const WEAR_SLOTS = { flag: "pin", photo: "background", colour: "color" };

export function drawInventory(scene) {
    const firstItem = scene.inventoryPage * ITEMS_PER_PAGE;
    const items = getSortedItems(scene).slice(firstItem, firstItem + ITEMS_PER_PAGE);
    const open = scene.inventoryGrid.visible;

    scene.inventoryGrid.removeAll(true);
    items.forEach((item, position) => {
        const slot = addInventorySlot(scene, position, item);
        slot.input.enabled = open;
    });

    scene.pageButtons.back.input.enabled = open && scene.inventoryPage > 0;
    scene.pageButtons.next.input.enabled = open && scene.inventoryPage < getPageCount(scene) - 1;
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

function getSortedItems(scene) {
    const sort = scene.sortType;
    const items = ClientPenguin.getClient().getInventory();

    return items.filter((item) => isSortType(ITEM_TYPES[item.type], sort));
}

function isSortType(type, sort) {
    if(sort === "all") {
        return true;
    }

    if(sort === "other") {
        return OTHER_TYPES.includes(type);
    }

    return type === sort;
}

function getPageCount(scene) {
    const count = Math.ceil(getSortedItems(scene).length / ITEMS_PER_PAGE);

    return Math.max(count, 1);
}

function addInventorySlot(scene, position, item) {
    const column = position % COLUMNS;
    const row = Math.floor(position / COLUMNS);
    const x = GRID_LEFT + column * SLOT_SPACING;
    const y = GRID_TOP + row * SLOT_SPACING;

    const frame = isLockedItem(item) ? "playercard/slotLocked" : "playercard/slot";
    const slot = scene.add.image(x, y, "playercard", frame);
    slot.setOrigin(0, 0);
    slot.setInteractive({ useHandCursor: true });
    addButtonStates(slot, frame);
    slot.on("pointerup", () => {
        wearItem(scene, item);
    });

    scene.inventoryGrid.add(slot);
    addInventoryIcon(scene, slot, item);

    return slot;
}

function addInventoryIcon(scene, slot, item) {
    const key = `icons_${item.id}`;
    const x = slot.x + SLOT_SIZE / 2;
    const y = slot.y + SLOT_SIZE / 2;
    const spinner = scene.textures.exists(key) ? null : addLoadingSpinner(scene, scene.inventoryGrid, x, y, LOADING_SPINNER);

    loadItemIcon(scene, item.id, () => {
        spinner?.destroy();
        if(!slot.active) {
            return;
        }

        const icon = scene.add.image(x, y, key, getItemFrame("icons", item.id, getCardPlayer(scene).username));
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

    const type = ITEM_TYPES[item.type];
    if(type === "award") {
        openAward(scene, item.id, AWARD_SCENES);
        return;
    }

    const slot = WEAR_SLOTS[type] ?? type;
    const client = ClientPenguin.getClient();
    if(slot === "color") {
        sendColor(client, item.id);
        return;
    }

    if(client.getItems()[slot] === item.id) {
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
