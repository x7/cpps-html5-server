import Phaser from "phaser";
import { sendUpdateClothingPacket } from "../../../../network/packets/penguin/updateClothingPacket";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { getColorTint } from "../../../penguin/penguinClothing";
import { loadClothingTexture, loadImageTexture, WORLD_SLOTS } from "../../../../../shared/game/penguin/clothingHelper.js";
import { getPuffleColour } from "../../../puffles/puffleHelper";
import { loadPuffleHat } from "../../../puffles/puffleHat";
import { roomManager } from "../../../rooms/roomManager";
import { PAPER_DOLL } from "./playerCardData";
import { getItemFrame } from "../../../../../shared/game/penguin/amulet.js";
import { isMascot } from "../../../../../shared/game/penguin/mascots.js";
import { getCardPenguin } from "./playerCardHelper.js";

const PUFFLE_PAPER = { key: "pufflepaper", url: "assets/puffles/paper/pufflepaper.json", path: "assets/puffles/paper" };
const PUFFLE_HAT = { x: 27, y: 62.6, scale: 0.319, artMiddle: { x: 144, y: 240 } };

export function drawPaperDoll(scene, penguin) {
    const paperDoll = scene.paperDoll;
    paperDoll.photo.removeAll(true);
    paperDoll.items.removeAll(true);
    if(penguin == null) {
        return;
    }

    const items = penguin.getItems();
    if(items.background) {
        addPhoto(scene, paperDoll.photo, items.background);
    }

    dressPaperDoll(scene, paperDoll, scene.username, penguin.getColor(), items);
    if(items.pin) {
        addPin(scene, paperDoll.items, items.pin);
    }

    const puffle = roomManager.getRoom()?.getPlayerByUsername(scene.username)?.puffle;
    if(puffle != null) {
        addPufflePaper(scene, paperDoll.items, puffle);
    }
}

// a penguin like the one on the player card, but on its own

export function createPaperDoll(scene, username, { color, items }) {
    const { body, outline } = PAPER_DOLL;

    // dollBody
    const dollBody = scene.add.image(body.x, body.y, "playercard", "playercard/body");
    dollBody.setOrigin(0, 0);
    dollBody.setTintMode(Phaser.TintModes.FILL);

    // dollOutline
    const dollOutline = scene.add.image(outline.x, outline.y, "playercard", "playercard/outline");
    dollOutline.setOrigin(0, 0);

    const dollItems = scene.add.container(0, 0);
    dressPaperDoll(scene, { body: dollBody, outline: dollOutline, items: dollItems }, username, color, items);

    return scene.add.container(0, 0, [dollBody, dollOutline, dollItems]);
}

function dressPaperDoll(scene, paperDoll, username, color, items) {
    const mascot = isMascot(username);
    paperDoll.body.setTint(getColorTint(color));
    paperDoll.body.setVisible(!mascot);
    paperDoll.outline.setVisible(!mascot);

    for(const slot of getPaperSlots(items, mascot)) {
        if(items[slot]) {
            addPaperItem(scene, paperDoll.items, slot, items[slot], username);
        }
    }
}

export function getPaperSlots(items, mascot) {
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

function addPaperItem(scene, parent, slot, itemId, username) {
    const key = `paper_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", () => {
        if(!parent.active) {
            return;
        }

        const paper = scene.add.image(PAPER_DOLL.origin.x, PAPER_DOLL.origin.y, key, getItemFrame("paper", itemId, username));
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
        const paper = scene.add.image(PAPER_DOLL.origin.x, PAPER_DOLL.origin.y, PUFFLE_PAPER.key, `paper/${getPuffleColour(puffle)}`);
        paper.setOrigin(0.5, 0.5);
        paper.depth = WORLD_SLOTS.length;
        parent.add(paper);
        parent.sort("depth");
        const isCreature = puffle.subtype > 0;
        if(puffle.hat > 0 && !isCreature) {
            addPuffleHat(scene, parent, puffle.hat);
        }

        if(!scene.isMine) {
            return;
        }

        paper.setInteractive({ pixelPerfect: true, useHandCursor: true });
        paper.on("pointerup", () => {
            sendPuffleActionPacket(puffle.id, "walk", { walking: false });
        });
    });
}

function addPuffleHat(scene, parent, hatId) {
    loadPuffleHat(scene, hatId, (texture) => {
        if(!parent.active) {
            return;
        }

        const puffleDepth = WORLD_SLOTS.length;
        addHatPaper(scene, parent, texture, "care/back", puffleDepth - 0.5);
        addHatPaper(scene, parent, texture, "care/front", puffleDepth + 0.5);
        parent.sort("depth");
    });
}

function addHatPaper(scene, parent, texture, frame, depth) {
    if(!scene.textures.get(texture).has(frame)) {
        return;
    }

    const paper = scene.add.image(PAPER_DOLL.origin.x + PUFFLE_HAT.x, PAPER_DOLL.origin.y + PUFFLE_HAT.y, texture, frame);
    paper.setDisplayOrigin(PUFFLE_HAT.artMiddle.x, PUFFLE_HAT.artMiddle.y);
    paper.setScale(PUFFLE_HAT.scale);
    paper.depth = depth;
    parent.add(paper);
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
