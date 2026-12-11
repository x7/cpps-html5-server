import { getSceneManager } from "../../../../main";
import { loadClothingTexture } from "../../../penguin/penguinClothing";
import { getCareIconFrame, TREASURE_CLOTHING, TREASURE_COINS, TREASURE_FOOD, TREASURE_FURNITURE } from "../../../puffles/puffleHelper";
import { SCENE_INTERFACE_TREASURE_NOTICE } from "../../sceneNames";

const NOTICE = {
    x: 721,
    hiddenY: -160,
    frameTime: 1000 / 24,
    showDelay: 1000,
    dropAt: 5,
    dropFrames: 7,
    sparklesAt: 12,
    fadeAt: 113,
    fadeFrames: 20,
    sparklesStart: 2,
    sparklesLoop: 21,
    sparklesEnd: 40
};

const TEXTS = {
    title: { x: 979.8, y: 23.2, font: "cpBurbankSmallItal", size: 26, color: "#644314", width: 384 },
    item: { x: 979.8, y: 57.2, font: "cpBurbankSmallBoldItal", size: 22, color: "#644314", width: 384 },
    coins: { x: 1004.2, y: 34.7, font: "cpBurbankSmallBoldItal", size: 22, color: "#000000", width: 352.6 }
};

const ICONS = {
    [TREASURE_FOOD]: { path: "assets/puffles/careicons", x: 831.9, y: 23.9, scale: 0.75, origin: 0 },
    [TREASURE_FURNITURE]: { prefix: "furniture_icons_", path: "assets/furniture/icons", x: 871.9, y: 73.9, scale: 1.1, origin: 0.5 },
    [TREASURE_CLOTHING]: { prefix: "icons_", path: "assets/clothing/icons", x: 871.9, y: 73.9, scale: 1.1, origin: 0.5 }
};

export function showTreasureNotice(packet) {
    const sceneManager = getSceneManager();
    const data = { launchScene: true, packet: packet };
    if(sceneManager.isActive(SCENE_INTERFACE_TREASURE_NOTICE)) {
        sceneManager.restart(SCENE_INTERFACE_TREASURE_NOTICE, data);
        return;
    }

    sceneManager.run(SCENE_INTERFACE_TREASURE_NOTICE, data);
}

export function createTreasureNotice(scene) {
    const packet = scene.packet;
    const notice = scene.add.container(0, NOTICE.hiddenY);
    if(packet.treasure === TREASURE_COINS) {
        notice.add(addFrame(scene, "coins"));
        notice.add(addText(scene, TEXTS.coins, `${packet.puffleName} found ${packet.quantity} coins!`));
        scene.time.delayedCall(NOTICE.showDelay, () => playNotice(scene, notice, null));
        return;
    }

    const badge = addFrame(scene, "badge");
    badge.visible = packet.member;
    const sparkles = addFrame(scene, "sparkles/1");
    notice.add([
        addFrame(scene, "item"),
        badge,
        sparkles,
        addText(scene, TEXTS.title, "Puffle Treasure"),
        addText(scene, TEXTS.item, `${packet.name} was added to your inventory!`)
    ]);

    loadNoticeIcon(scene, notice, packet, () => {
        scene.time.delayedCall(NOTICE.showDelay, () => playNotice(scene, notice, sparkles));
    });
}

function loadNoticeIcon(scene, notice, packet, callback) {
    const icon = getNoticeIcon(packet);
    loadClothingTexture(scene, icon.key, icon.url, icon.path, () => {
        if(!notice.active) {
            return;
        }

        const image = scene.add.image(icon.x, icon.y, icon.key, icon.frame);
        image.setOrigin(icon.origin);
        image.setScale(icon.scale);
        notice.addAt(image, 1);
        callback();
    });
}

function getNoticeIcon(packet) {
    const icon = ICONS[packet.treasure];
    if(packet.treasure === TREASURE_FOOD) {
        return { ...icon, key: "careicons", url: `${icon.path}/careicons.json`, frame: getCareIconFrame(packet.asset) };
    }

    return { ...icon, key: `${icon.prefix}${packet.item}`, url: `${icon.path}/${packet.item}.json`, frame: `icons/${packet.item}` };
}

function playNotice(scene, notice, sparkles) {
    scene.tweens.add({
        targets: notice,
        y: 0,
        delay: NOTICE.dropAt * NOTICE.frameTime,
        duration: NOTICE.dropFrames * NOTICE.frameTime,
        ease: "Quad.easeOut"
    });

    scene.tweens.add({
        targets: notice,
        alpha: 0,
        delay: NOTICE.fadeAt * NOTICE.frameTime,
        duration: NOTICE.fadeFrames * NOTICE.frameTime,
        ease: "Quad.easeIn",
        onComplete: () => scene.sceneManager.stop(SCENE_INTERFACE_TREASURE_NOTICE)
    });

    if(sparkles != null) {
        scene.time.delayedCall(NOTICE.sparklesAt * NOTICE.frameTime, () => playSparkles(scene, sparkles));
    }
}

function playSparkles(scene, sparkles) {
    let idx = NOTICE.sparklesStart;
    sparkles.setFrame(`treasurenotice/sparkles/${idx}`);
    scene.time.addEvent({
        delay: NOTICE.frameTime,
        loop: true,
        callback: () => {
            idx = idx >= NOTICE.sparklesEnd ? NOTICE.sparklesLoop : idx + 1;
            sparkles.setFrame(`treasurenotice/sparkles/${idx}`);
        }
    });
}

function addFrame(scene, frame) {
    const image = scene.add.image(NOTICE.x, 0, "treasurenotice", `treasurenotice/${frame}`);
    image.setOrigin(0, 0);

    return image;
}

function addText(scene, style, text) {
    return scene.add.text(style.x, style.y, text, {
        fontFamily: style.font,
        fontSize: `${style.size}px`,
        color: style.color,
        wordWrap: { width: style.width }
    });
}
