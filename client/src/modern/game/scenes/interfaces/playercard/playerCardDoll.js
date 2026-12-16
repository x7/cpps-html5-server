import { sendUpdateClothingPacket } from "../../../../network/packets/penguin/updateClothingPacket";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { getColorTint } from "../../../penguin/penguinClothing";
import { loadClothingTexture, loadImageTexture, WORLD_SLOTS } from "../../../../../shared/game/penguin/clothingHelper.js";
import { getPuffleColour } from "../../../puffles/puffleHelper";
import { roomManager } from "../../../rooms/roomManager";
import { PAPER_DOLL } from "./playerCardData";
import { isMascot } from "../../../../../shared/game/penguin/mascots.js";
import { getCardPenguin } from "./playerCardHelper.js";

const PUFFLE_PAPER = { key: "pufflepaper", url: "assets/puffles/paper/pufflepaper.json", path: "assets/puffles/paper" };

export function drawPaperDoll(scene, penguin) {
    const paperDoll = scene.paperDoll;
    paperDoll.photo.removeAll(true);
    paperDoll.items.removeAll(true);
    if(penguin == null) {
        return;
    }

    const items = penguin.getItems();
    const mascot = isMascot(scene.username);
    paperDoll.body.setTint(getColorTint(penguin.getColor()));
    paperDoll.body.setVisible(!mascot);
    paperDoll.outline.setVisible(!mascot);

    if(items.background) {
        addPhoto(scene, paperDoll.photo, items.background);
    }

    for(const slot of getPaperSlots(items, mascot)) {
        if(items[slot]) {
            addPaperItem(scene, paperDoll.items, slot, items[slot]);
        }
    }

    if(items.pin) {
        addPin(scene, paperDoll.items, items.pin);
    }

    const puffle = roomManager.getRoom()?.getPlayerByUsername(scene.username)?.puffle;
    if(puffle != null) {
        addPufflePaper(scene, paperDoll.items, puffle);
    }
}

function getPaperSlots(items, mascot) {
    if(!mascot) {
        return WORLD_SLOTS;
    }

    if(items.head) {
        return ["head"];
    }

    return ["face"];
}

function addPhoto(scene, parent, itemId) {
    const key = `photo_${itemId}`;
    loadImageTexture(scene, key, `assets/clothing/photos/${itemId}.webp`, () => {
        const photo = scene.add.image(PAPER_DOLL.photo.x, PAPER_DOLL.photo.y, key);
        photo.setOrigin(0, 0);
        addRemoveOnClick(scene, photo, "background");
        parent.add(photo);
    });
}

function addPaperItem(scene, parent, slot, itemId) {
    const key = `paper_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", () => {
        const paper = scene.add.image(PAPER_DOLL.origin.x, PAPER_DOLL.origin.y, key, `paper/${itemId}`);
        paper.setOrigin(0.5, 0.5);
        paper.depth = WORLD_SLOTS.indexOf(slot);
        addRemoveOnClick(scene, paper, slot);
        parent.add(paper);
        parent.sort("depth");
    });
}

function addPin(scene, parent, itemId) {
    const key = `icons_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/icons/${itemId}.json`, "assets/clothing/icons", () => {
        const pin = scene.add.image(PAPER_DOLL.pin.x, PAPER_DOLL.pin.y, key, `icons/${itemId}`);
        pin.setOrigin(0.5, 0.5);
        pin.setScale(PAPER_DOLL.pin.scale);
        pin.depth = WORLD_SLOTS.length;
        addRemoveOnClick(scene, pin, "pin");
        parent.add(pin);
        parent.sort("depth");
    });
}

function addPufflePaper(scene, parent, puffle) {
    loadClothingTexture(scene, PUFFLE_PAPER.key, PUFFLE_PAPER.url, PUFFLE_PAPER.path, () => {
        // TODO: puffle hats go in the paper's hatBackground_mc/hatForeground_mc once hats are added
        const paper = scene.add.image(PAPER_DOLL.origin.x, PAPER_DOLL.origin.y, PUFFLE_PAPER.key, `paper/${getPuffleColour(puffle)}`);
        paper.setOrigin(0.5, 0.5);
        paper.depth = WORLD_SLOTS.length;
        parent.add(paper);
        parent.sort("depth");
        if(!scene.isMine) {
            return;
        }

        paper.setInteractive({ pixelPerfect: true, useHandCursor: true });
        paper.on("pointerup", () => {
            sendPuffleActionPacket(puffle.id, "walk", { walking: false });
        });
    });
}

function addRemoveOnClick(scene, image, slot) {
    if(!scene.isMine) {
        return;
    }

    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    image.on("pointerup", () => {
        sendUpdateClothingPacket(slot, 0);
    });
}

export function refreshPaperDoll(scene) {
    drawPaperDoll(scene, getCardPenguin(scene.username, scene.isMine));
}
