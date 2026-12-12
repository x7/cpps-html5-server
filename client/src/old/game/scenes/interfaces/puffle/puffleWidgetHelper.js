import { getOpenScene, showScene } from '../../sceneHelper.js';
import { buyPuffleCare } from '../../prompt/buyPuffleHelper.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { loadClothingTexture } from '../../../penguin/penguinClothing.js';
import { sendGetInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket.js';
import { SCENE_INTERFACE_PUFFLE } from '../../sceneNames.js';

const PUFFLE_TOYS = [15, 21, 19, 16, 17, 14, 18, 20, 23, 22];
const TOY_SIZE = 116;
const TOY_SLOT_Y = 264;
const TREAT_ITEMS = { food: [3, 6, 7], gum: [5], cookie: [4] };

export function showPuffleWidget(puffle) {
    const open = getOpenScene(SCENE_INTERFACE_PUFFLE);
    if(open != null) {
        open.puffle.interactionEnabled = true;
    }

    puffle.interactionEnabled = false;
    showScene(SCENE_INTERFACE_PUFFLE, { puffle });
}

export function closePuffleWidget(scene) {
    scene.puffle.interactionEnabled = true;
    scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE);
}

export function drawPuffleWidget(scene) {
    const puffle = scene.puffle;
    const paper = `pufflewidget/paper${Math.min(puffle.data.type, scene.lastPaperType)}_${getMoodFrame(puffle.getHappy())}`;

    scene.nameText.setText(puffle.data.name);
    for(const [stat, bar] of Object.entries(scene.bars)) {
        bar.setFrame(getBarFrame(puffle.data[stat]));
    }

    scene.paper.setFrame(paper);

    puffle.scene.events.once("shutdown", () => {
        if(getOpenScene(SCENE_INTERFACE_PUFFLE)?.puffle === puffle) {
            closePuffleWidget(scene);
        }
    });
}

export function showPuffleTray(scene, open) {
    for(const object of scene.trayObjects) {
        object.visible = open;
        if(object.input) {
            object.input.enabled = open;
        }
    }

    scene.tabButton.visible = !open;
    scene.tabButton.input.enabled = !open;
}

export function sendPuffleAction(scene, action, itemId = null) {
    const puffle = scene.puffle;
    closePuffleWidget(scene);

    if(action === "play") {
        puffle.requestPlay();
        return;
    }

    if(action === "walk") {
        puffle.requestWalk();
        return;
    }

    puffle.requestCare(action, itemId);
}

export function loadPuffleToys() {
    refreshPuffleToy();
    sendGetInventoryPacket();
}

export function refreshPuffleToy() {
    const scene = getOpenScene(SCENE_INTERFACE_PUFFLE);
    if(scene?.toySlot == null) {
        return;
    }

    const toy = PUFFLE_TOYS[scene.puffle.data.type];
    scene.toySlot.removeAll(true);
    if(ClientPenguin.getClient().getCareItemCount(toy) < 1) {
        return;
    }

    const key = `puffle_care_icons_${toy}`;
    loadClothingTexture(scene, key, `assets/puffles/care_icons/${toy}.json`, "assets/puffles/care_icons", () => {
        addToyIcon(scene, key, toy);
    });
}

function addToyIcon(scene, key, toy) {
    if(!scene.toySlot.scene || scene.toySlot.length > 0) {
        return;
    }

    const slot = scene.add.image(-scene.toySlot.x, TOY_SLOT_Y - scene.toySlot.y, "pufflewidget", "pufflewidget/gum");
    slot.setOrigin(0, 0);
    slot.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(slot, "pufflewidget/gum");
    slot.on("pointerup", () => {
        sendPuffleAction(scene, "superplay", toy);
    });

    const icon = scene.add.image(0, 0, key, `icons/${toy}`);
    icon.setScale(Math.min(1, TOY_SIZE / Math.max(icon.width, icon.height)));

    scene.toySlot.add([slot, icon]);
}

export function buyPuffleTreat(scene, action) {
    const client = ClientPenguin.getClient();
    const owned = TREAT_ITEMS[action]?.find((rootId) => client.getCareItemCount(rootId) > 0);
    if(owned != null) {
        client.useCareItem(owned);
        sendPuffleAction(scene, action, owned);
        return;
    }

    buyPuffleCare(action, () => {
        sendPuffleAction(scene, action);
    });
}

function getBarFrame(value) {
    return `pufflewidget/bar${Math.max(1, Math.round(value / 10))}`;
}

function getMoodFrame(happy) {
    const moods = [75, 50, 25];
    for(let i = 0; i < moods.length; i++) {
        if(happy > moods[i]) {
            return i + 1;
        }
    }

    return moods.length + 1;
}
