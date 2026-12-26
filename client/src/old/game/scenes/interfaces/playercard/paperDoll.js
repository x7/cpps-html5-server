import { sendUpdateClothingPacket } from '../../../../network/packets/penguin/updateClothingPacket.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { loadItemIcon } from '../../../penguin/penguinClothing.js';
import { WORLD_SLOTS, loadClothingTexture, loadImageTexture } from '../../../../../shared/game/penguin/clothingHelper.js';
import { getItemFrame } from '../../../../../shared/game/penguin/amulet.js';
import { getCardPlayer, isLocalCard } from './cardPlayer.js';

const DOLL_X = 441.5;
const DOLL_Y = 445.8;
const PHOTO_X = 236;
const PHOTO_Y = 240;
const PIN_X = 288;
const PIN_Y = 326;
const PIN_SCALE = 0.66;

export function drawPaperDoll(scene) {
    const player = getCardPlayer(scene);
    const items = player.items;
    const paperDoll = scene.paperDoll;
    scene.paperDollDraw = (scene.paperDollDraw ?? 0) + 1;

    paperDoll.photo.removeAll(true);
    paperDoll.items.removeAll(true);
    paperDoll.body.setTint(getColorTint(player.color));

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
    loadImageTexture(scene, key, `assets/clothing/photos/${itemId}.webp`, whenCurrent(scene, parent, () => {
        const photo = scene.add.image(PHOTO_X, PHOTO_Y, key);
        photo.setOrigin(0, 0);
        addRemoveOnClick(scene, photo, "background");
        parent.add(photo);
    }));
}

function addPaperItem(scene, parent, slot, itemId) {
    const key = `paper_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", whenCurrent(scene, parent, () => {
        const paper = scene.add.image(DOLL_X, DOLL_Y, key, getItemFrame("paper", itemId, getCardPlayer(scene).username));
        paper.depth = WORLD_SLOTS.indexOf(slot);
        addRemoveOnClick(scene, paper, slot);
        parent.add(paper);
        parent.sort("depth");
    }));
}

function addPin(scene, parent, itemId) {
    loadItemIcon(scene, itemId, whenCurrent(scene, parent, () => {
        const pin = scene.add.image(PIN_X, PIN_Y, `icons_${itemId}`, `icons/${itemId}`);
        pin.setScale(PIN_SCALE);
        pin.depth = WORLD_SLOTS.length;
        addRemoveOnClick(scene, pin, "pin");
        parent.add(pin);
        parent.sort("depth");
    }));
}

function whenCurrent(scene, parent, callback) {
    const draw = scene.paperDollDraw;

    return () => {
        if(parent.active && draw === scene.paperDollDraw) {
            callback();
        }
    };
}

function addRemoveOnClick(scene, image, slot) {
    if(!isLocalCard(scene)) {
        return;
    }

    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    image.on("pointerup", () => {
        sendUpdateClothingPacket(slot, 0);
    });
}
