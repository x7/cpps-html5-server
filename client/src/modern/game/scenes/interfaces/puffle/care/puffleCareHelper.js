import { getSceneManager } from "../../../../../main";
import eventEmitter from "../../../../../util/eventEmitter";
import { getMyPuffle } from "../../../../puffles/puffleHelper";
import { SCENE_INTERFACE_PUFFLE_CARE, SCENE_INTERFACE_PUFFLE_HANDBOOK } from "../../../sceneNames";
import { addCareImage, addCareText, setCareButton } from "./careImageHelper";
import { createCareCatalog } from "./careCatalog";
import { dropItem, moveDraggedItem, takeOffHat } from "./careItemDrag";
import { refreshCareHat } from "./careHat";
import { createItemList, refreshItemQuantities } from "./careItemList";
import { createPetPapers } from "./carePetPapers";
import { createCarePuffle, playReaction } from "./carePuffle";
import { showReturnSuccess } from "./careReturnDialog";
import { areStatsFull, createStats, updateStats } from "./careStats";
import { createTabs } from "./careTabs";

const OPENING_SIZE = { width: 300, height: 406 };
const OPENING_TIME = 250;

const NAME_Y = 855;
const NAME_STYLE = {
    fontFamily: "cpBurbankSmallBold",
    fontSize: "62px",
    color: "#000000",
    align: "center",
    wordWrap: { width: 505 }
};

const CLOSE = { x: 1470, y: 40 };
const HANDBOOK = { x: 1418, y: 750, scale: 1.2 };
const CATALOG = { x: 1424, y: 870, scale: 1.25 };

export function openPuffleCare(puffle) {
    const sceneManager = getSceneManager();
    if(sceneManager.isActive(SCENE_INTERFACE_PUFFLE_CARE)) {
        return;
    }

    sceneManager.launch(SCENE_INTERFACE_PUFFLE_CARE, { puffle: getMyPuffle(puffle.id) ?? puffle });
}

export function createPuffleCare(scene) {
    const { width, height } = scene.scale;
    const background = addCareImage(scene, -width / 2, -height / 2, "bg");
    const careWindow = scene.add.container(width / 2, height / 2, [background]);
    careWindow.setScale(OPENING_SIZE.width / width, OPENING_SIZE.height / height);
    careWindow.setAlpha(0);

    scene.tweens.add({
        targets: careWindow,
        scaleX: 1,
        scaleY: 1,
        alpha: 1,
        duration: OPENING_TIME,
        ease: "Quad.easeInOut",
        onComplete: () => showCareScreen(scene)
    });

    listenForUpdates(scene);
}

function showCareScreen(scene) {
    createName(scene);
    createCarePuffle(scene, (pointer) => takeOffHat(scene, pointer));
    createHandbook(scene);
    createCareCatalog(scene, CATALOG.x, CATALOG.y).setScale(CATALOG.scale);

    const topMenu = createTopMenu(scene);
    createClose(scene);
    createItemList(scene, topMenu);
    createTabs(scene);

    scene.careDialogLayer = scene.add.container(0, 0);
    scene.careDragLayer = scene.add.container(0, 0);
    scene.input.on("pointermove", (pointer) => moveDraggedItem(scene, pointer));
    scene.input.on("pointerup", () => dropItem(scene));
}

function listenForUpdates(scene) {
    const onUpdate = (packet) => onPuffleUpdate(scene, packet);
    const onItems = () => refreshItemQuantities(scene);
    eventEmitter.on("puffle-update", onUpdate);
    eventEmitter.on("puffle-items", onItems);
    scene.events.once("shutdown", () => {
        eventEmitter.off("puffle-update", onUpdate);
        eventEmitter.off("puffle-items", onItems);
    });
}

function onPuffleUpdate(scene, packet) {
    if(packet.puffle_id !== scene.puffle.id || scene.careStats == null) {
        return;
    }

    if(packet.action === "return") {
        showReturnSuccess(scene);
        return;
    }

    const wasFull = areStatsFull(scene.puffle);
    scene.puffle = packet.puffle;
    updateStats(scene);
    refreshCareHat(scene);
    if(packet.celebration && !wasFull) {
        playReaction(scene, "HundredPercent");
    }
}

function createName(scene) {
    const { width, height } = scene.scale;
    const name = addCareText(scene, width / 2, NAME_Y + height / 2, scene.puffle.name, NAME_STYLE);
    name.setAlpha(0);
    scene.tweens.add({ targets: name, y: NAME_Y, alpha: 1, duration: OPENING_TIME, ease: "Quad.easeInOut" });
}

function createHandbook(scene) {
    const handbook = addCareImage(scene, HANDBOOK.x, HANDBOOK.y, "handbook/1");
    handbook.setScale(HANDBOOK.scale);
    setCareButton(handbook);
    handbook.on("pointerover", () => handbook.setFrame("pufflecare/handbook/2"));
    handbook.on("pointerout", () => handbook.setFrame("pufflecare/handbook/1"));
    handbook.on("pointerup", () => scene.sceneManager.launch(SCENE_INTERFACE_PUFFLE_HANDBOOK));
}

function createClose(scene) {
    const close = addCareImage(scene, CLOSE.x, CLOSE.y, "close");
    setCareButton(close);
    close.on("pointerup", () => scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE));
}

function createTopMenu(scene) {
    const topMenu = scene.add.container(0, 0, [
        createPetPapers(scene),
        addCareImage(scene, 0, 0, "topBar"),
        createStats(scene),
        addCareImage(scene, 0, 0, "itemList")
    ]);
    topMenu.setAlpha(0);
    scene.tweens.add({ targets: topMenu, alpha: 1, duration: OPENING_TIME });

    return topMenu;
}
