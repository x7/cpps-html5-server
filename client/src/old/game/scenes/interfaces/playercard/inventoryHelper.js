import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { loadItemIcon } from '../../../penguin/penguinClothing.js';
import { sendUpdateClothingPacket } from '../../../../network/packets/penguin/updateClothingPacket.js';

const GRID = { x: 688, y: 186, spacing: 132, columns: 3, rows: 4 };
const SLOT_SIZE = 124;

// server item type ids to sort menu types
const ITEM_TYPES = { 1: "head", 2: "face", 3: "neck", 4: "body", 5: "hand", 6: "feet", 7: "flag", 8: "photo", 9: "award", 10: "colour" };
const OTHER_TYPES = ["flag", "award", "photo"];
const WEAR_SLOTS = { flag: "pin", photo: "background", colour: "color" };

export function drawInventory(scene) {
    const perPage = GRID.columns * GRID.rows;
    const start = scene.inventoryPage * perPage;
    const items = getSortedItems(scene).slice(start, start + perPage);
    const open = scene.inventoryGrid.visible;

    scene.inventoryGrid.removeAll(true);
    for(let idx = 0; idx < items.length; idx++) {
        const slot = addInventorySlot(scene, idx, items[idx]);
        slot.input.enabled = open;
    }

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
    const perPage = GRID.columns * GRID.rows;
    const count = Math.ceil(getSortedItems(scene).length / perPage);

    return Math.max(count, 1);
}

function addInventorySlot(scene, idx, item) {
    const x = GRID.x + (idx % GRID.columns) * GRID.spacing;
    const y = GRID.y + Math.floor(idx / GRID.columns) * GRID.spacing;

    const slot = scene.add.image(x, y, "playercard", "playercard/slot");
    slot.setOrigin(0, 0);
    slot.setInteractive({ useHandCursor: true });
    addButtonStates(slot, "playercard/slot");
    slot.on("pointerup", () => {
        wearItem(item);
    });

    scene.inventoryGrid.add(slot);
    addInventoryIcon(scene, slot, item.id);

    return slot;
}

function addInventoryIcon(scene, slot, itemId) {
    loadItemIcon(scene, itemId, () => {
        if(!slot.active) {
            return;
        }

        const icon = scene.add.image(slot.x + SLOT_SIZE / 2, slot.y + SLOT_SIZE / 2, `icons_${itemId}`, `icons/${itemId}`);
        scene.inventoryGrid.add(icon);
    });
}

function wearItem(item) {
    const type = ITEM_TYPES[item.type];
    // TODO: awards need their own packet
    if(type === "award") {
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
