import { getSceneManager } from "../../../../main";
import eventEmitter from "../../../../util/eventEmitter";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { getMyPuffle } from "../../../puffles/puffleHelper";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../sceneNames";
import { addCareImage, addCareText, cropCareImage, placeCarePiece, setCareButton } from "./careImageHelper";
import { createCareCatalog, createCareList, createCareTabs, dropCareDrag, moveCareDrag, syncCareQuantities } from "./careItemsHelper";
import { createCareRig, playCareReaction, updateCareRig } from "./careRigHelper";
import { showReturnSuccess } from "./careReturnHelper";
import { createPaperMenu } from "./carePapersHelper";

const WINDOW = { x: 760, y: 480, scaleX: 150 / 760, scaleY: 203 / 480, time: 250 };
const NAME = { x: 760, y: 855.2, offset: 480, font: "cpBurbankSmallBold", size: 62.4, color: "#000000", width: 504.7, time: 250 };
const CLOSE = { x: 1470, y: 40 };
const HANDBOOK = { x: 1418, y: 750, scale: 1.19 };
const CATALOG = { x: 1424, y: 870, scale: 1.26 };
const TOP_MENU_TIME = 250;

const STATS = { x: 20, y: 350, spacing: 50, icon: 2, time: 250, max: 100 };
const STAT_BARS = [
    { stat: "food", icon: "food" },
    { stat: "play", icon: "play" },
    { stat: "clean", icon: "care" },
    { stat: "rest", icon: "sleep" }
];

const GOLD = { left: 36.5, width: 116, caps: 12.1 };
const GOLD_PIECES = [
    { left: 36.5, width: 2.3 },
    { left: 38.8, width: 103.9 },
    { left: 142.7, width: 9.8 }
];

export function openPuffleCare(puffle) {
    const sceneManager = getSceneManager();
    if(sceneManager.isActive(SCENE_INTERFACE_PUFFLE_CARE)) {
        return;
    }

    sceneManager.launch(SCENE_INTERFACE_PUFFLE_CARE, { puffle: getMyPuffle(puffle.id) ?? puffle });
}

export function createPuffleCare(scene) {
    scene.careItemData = scene.cache.json.get("puffle_care_items");
    const background = addCareImage(scene, -WINDOW.x, -WINDOW.y, "bg");
    const careWindow = scene.add.container(WINDOW.x, WINDOW.y, [background]);
    careWindow.setScale(WINDOW.scaleX, WINDOW.scaleY);
    careWindow.setAlpha(0);

    scene.tweens.add({
        targets: careWindow,
        scaleX: 1,
        scaleY: 1,
        alpha: 1,
        duration: WINDOW.time,
        ease: "Quad.easeInOut",
        onComplete: () => buildCare(scene)
    });

    listenForUpdates(scene);
}

export function updatePuffleCare(scene, delta) {
    updateCareRig(scene, delta);
}

function buildCare(scene) {
    const puffleLayer = scene.add.container(0, 0);
    puffleLayer.add(createName(scene));
    createCareRig(scene, puffleLayer);

    createHandbook(scene);
    createCareCatalog(scene, CATALOG.x, CATALOG.y, CATALOG.scale);
    const topMenu = createTopMenu(scene);
    createClose(scene);
    createCareList(scene, topMenu);
    createCareTabs(scene);

    scene.careDialogLayer = scene.add.container(0, 0);
    scene.careDragLayer = scene.add.container(0, 0);
    scene.input.on("pointermove", (pointer) => moveCareDrag(scene, pointer));
    scene.input.on("pointerup", (pointer) => dropCareDrag(scene, pointer));
}

function listenForUpdates(scene) {
    const onUpdate = (packet) => onPuffleUpdate(scene, packet);
    const onItems = () => syncCareQuantities(scene);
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

    const wasFull = isFull(scene.puffle);
    scene.puffle = packet.puffle;
    updateStats(scene);
    if(packet.celebration && !wasFull) {
        playCareReaction(scene, "HundredPercent");
    }
}

function isFull(puffle) {
    for(const bar of STAT_BARS) {
        if(puffle[bar.stat] < STATS.max) {
            return false;
        }
    }

    return true;
}

function createName(scene) {
    const name = addCareText(scene, NAME, scene.puffle.name);
    name.y += NAME.offset;
    name.setAlpha(0);
    scene.tweens.add({ targets: name, y: NAME.y, alpha: 1, duration: NAME.time, ease: "Quad.easeInOut" });

    return name;
}

function createHandbook(scene) {
    const handbook = addCareImage(scene, HANDBOOK.x, HANDBOOK.y, "handbook/1");
    handbook.setScale(HANDBOOK.scale);
    setCareButton(handbook);
    handbook.on("pointerover", () => handbook.setFrame("pufflecare/handbook/2"));
    handbook.on("pointerout", () => handbook.setFrame("pufflecare/handbook/1"));
    // TODO: port the puffle handbook (puffle_manual.swf)
    handbook.on("pointerup", () => showFeatureNotAdded());
}

function createClose(scene) {
    const close = addCareImage(scene, CLOSE.x, CLOSE.y, "close");
    setCareButton(close);
    close.on("pointerup", () => scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE));
}

// top menu
function createTopMenu(scene) {
    const topMenu = scene.add.container(0, 0);
    topMenu.setAlpha(0);
    topMenu.add([createPaperMenu(scene), addCareImage(scene, 0, 0, "topBar"), createStats(scene), addCareImage(scene, 0, 0, "itemList")]);
    scene.tweens.add({ targets: topMenu, alpha: 1, duration: TOP_MENU_TIME });

    return topMenu;
}

// stats
function createStats(scene) {
    const stats = scene.add.container(STATS.x, STATS.y);
    scene.careStats = [];
    for(let idx = 0; idx < STAT_BARS.length; idx++) {
        const bar = createStatBar(scene, STAT_BARS[idx]);
        bar.y = idx * STATS.spacing;
        stats.add(bar);
        scene.careStats.push(bar);
        setGoldWidth(bar, getGoldWidth(scene, bar));
    }

    return stats;
}

function createStatBar(scene, style) {
    const gold = [];
    for(const piece of GOLD_PIECES) {
        const image = addCareImage(scene, 0, 0, "statsBar/gold");
        cropCareImage(image, piece.left, piece.width);
        gold.push(image);
    }

    const bar = scene.add.container(0, 0, [addCareImage(scene, 0, 0, "statsBar/back"), ...gold, addCareImage(scene, 0, 0, "statsBar/front"), addCareImage(scene, STATS.icon, STATS.icon, `statsIcon/${style.icon}`)]);
    bar.stat = style.stat;
    bar.gold = gold;
    bar.goldWidth = 0;

    return bar;
}

function getGoldWidth(scene, bar) {
    return GOLD.width * Math.min(scene.puffle[bar.stat], STATS.max) / STATS.max;
}

function updateStats(scene) {
    for(const bar of scene.careStats) {
        scene.tweens.add({
            targets: bar,
            goldWidth: getGoldWidth(scene, bar),
            duration: STATS.time,
            onUpdate: () => setGoldWidth(bar, bar.goldWidth)
        });
    }
}

function setGoldWidth(bar, width) {
    bar.goldWidth = width;
    for(const image of bar.gold) {
        image.visible = width > 0;
    }

    if(width < GOLD.caps) {
        const scale = width / GOLD.width;
        for(let idx = 0; idx < GOLD_PIECES.length; idx++) {
            const piece = GOLD_PIECES[idx];
            placeCarePiece(bar.gold[idx], piece.left, GOLD.left + (piece.left - GOLD.left) * scale, scale);
        }

        return;
    }

    const middle = GOLD_PIECES[1];
    const right = GOLD_PIECES[2];
    placeCarePiece(bar.gold[0], GOLD_PIECES[0].left, GOLD_PIECES[0].left, 1);
    placeCarePiece(bar.gold[1], middle.left, middle.left, (width - GOLD.caps) / middle.width);
    placeCarePiece(bar.gold[2], right.left, GOLD.left + width - right.width, 1);
}
