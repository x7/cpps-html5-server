import { getSceneManager } from '../../../../main.js';
import { SCENE_INTERFACE_PLAYER_CARD } from '../../sceneNames.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { WORLD_SLOTS, loadClothingTexture, loadImageTexture, loadItemIcon } from '../../../penguin/penguinClothing.js';
import { sendUpdateClothingPacket } from '../../../../network/packets/penguin/updateClothingPacket.js';
import { drawInventory, resetInventoryPage } from './inventoryHelper.js';

// where the swf paper_doll_mc, photo_mc and flag_mc sit on the 2x card
const PAPER_DOLL = { x: 441.5, y: 445.8 };
const PHOTO = { x: 236.1, y: 240 };
const PIN = { x: 288.5, y: 326, scale: 0.66 };

let inventoryOpen = true;
let sortType = "all";

export function showPlayerCard() {
    getSceneManager().launch(SCENE_INTERFACE_PLAYER_CARD);
}

export function getOpenPlayerCard() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        return null;
    }

    return sceneManager.get(SCENE_INTERFACE_PLAYER_CARD);
}

export function showInventory(scene, open) {
    inventoryOpen = open;
    setPartsShown(scene.closedParts, !open);
    setPartsShown(scene.openParts, open);
    closeSortMenu(scene);
    drawInventory(scene);
}

export function showLastInventoryState(scene) {
    scene.sortType = sortType;
    scene.sortText.setFrame(`playercard/sortText_${sortType}`);
    showInventory(scene, inventoryOpen);
}

function setPartsShown(parts, shown) {
    for(const part of parts) {
        part.visible = shown;
        if(part.input) {
            part.input.enabled = shown;
        }

        if(part.list) {
            setInputShown(part, shown);
        }
    }
}

// paper doll
export function drawPaperDoll(scene) {
    const client = ClientPenguin.getClient();
    const items = client.getItems();
    const paperDoll = scene.paperDoll;

    paperDoll.photo.removeAll(true);
    paperDoll.items.removeAll(true);
    paperDoll.body.setTint(getColorTint(client.getColor()));

    if(items.background) {
        addPhoto(scene, paperDoll.photo, items.background);
    }

    for(const slot of WORLD_SLOTS) {
        if(items[slot]) {
            addPaperItem(scene, paperDoll.items, slot, items[slot]);
        }
    }

    if(items.pin) {
        addPin(scene, paperDoll.items, items.pin);
    }
}

function addPhoto(scene, parent, itemId) {
    const key = `photo_${itemId}`;
    loadImageTexture(scene, key, `assets/clothing/photos/${itemId}.webp`, () => {
        const photo = scene.add.image(PHOTO.x, PHOTO.y, key);
        photo.setOrigin(0, 0);
        addRemoveOnClick(photo, "background");
        parent.add(photo);
    });
}

function addPaperItem(scene, parent, slot, itemId) {
    const key = `paper_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", () => {
        const paper = scene.add.image(PAPER_DOLL.x, PAPER_DOLL.y, key, `paper/${itemId}`);
        paper.depth = WORLD_SLOTS.indexOf(slot);
        addRemoveOnClick(paper, slot);
        parent.add(paper);
        parent.sort("depth");
    });
}

function addPin(scene, parent, itemId) {
    loadItemIcon(scene, itemId, () => {
        const pin = scene.add.image(PIN.x, PIN.y, `icons_${itemId}`, `icons/${itemId}`);
        pin.setScale(PIN.scale);
        pin.depth = WORLD_SLOTS.length;
        addRemoveOnClick(pin, "pin");
        parent.add(pin);
        parent.sort("depth");
    });
}

function addRemoveOnClick(image, slot) {
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    image.on("pointerup", () => {
        sendUpdateClothingPacket(slot, 0);
    });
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
        scene.sortType = type;
        scene.sortText.setFrame(`playercard/sortText_${type}`);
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

function setInputShown(container, shown) {
    for(const child of container.list) {
        if(child.input) {
            child.input.enabled = shown;
        }
    }
}
