import { getSceneManager } from "../../../../main";
import { loadClothingTexture } from "../../../../../shared/game/penguin/clothingHelper.js";
import { getCareIconFrame, TREASURE_COINS, TREASURE_FOOD, TREASURE_FURNITURE, TREASURE_NUGGETS } from "../../../puffles/puffleHelper";
import { SCENE_INTERFACE_TREASURE_NOTICE } from "../../sceneNames";

const TEXTURE = "treasurenotice";
const NOTICE_X = 721;
const NOTICE_HEIGHT = 160;

const DROP_DELAY = 1200;
const DROP_TIME = 300;
const SPARKLES_DELAY = 1500;
const FADE_DELAY = 5700;
const FADE_TIME = 850;

const TITLE_STYLE = { fontFamily: "cpBurbankSmallItal", fontSize: "26px", color: "#644314", wordWrap: { width: 384 } };
const ITEM_STYLE = { fontFamily: "cpBurbankSmallBoldItal", fontSize: "22px", color: "#644314", wordWrap: { width: 384 } };
const COINS_STYLE = { fontFamily: "cpBurbankSmallBoldItal", fontSize: "22px", color: "#000000", wordWrap: { width: 353 } };

export function showTreasureNotice(packet) {
    const sceneManager = getSceneManager();
    const data = { launchScene: true, packet };
    if(sceneManager.isActive(SCENE_INTERFACE_TREASURE_NOTICE)) {
        sceneManager.restart(SCENE_INTERFACE_TREASURE_NOTICE, data);
        return;
    }

    sceneManager.run(SCENE_INTERFACE_TREASURE_NOTICE, data);
}

export function createTreasureNotice(scene) {
    if(scene.packet.treasure === TREASURE_COINS) {
        showCoinsNotice(scene);
        return;
    }

    showItemNotice(scene);
}

function showCoinsNotice(scene) {
    const { puffleName, quantity } = scene.packet;
    const notice = scene.add.container(0, -NOTICE_HEIGHT, [
        addNoticeImage(scene, "coins"),
        scene.add.text(1004, 35, `${puffleName} found ${quantity} coins!`, COINS_STYLE)
    ]);
    playNotice(scene, notice);
}

function showItemNotice(scene) {
    const { packet } = scene;
    const { title, message } = getNoticeText(packet);
    const badge = addNoticeImage(scene, "badge");
    badge.visible = packet.member;

    const sparkles = addNoticeImage(scene, "sparkles/1");
    const notice = scene.add.container(0, -NOTICE_HEIGHT, [
        addNoticeImage(scene, "item"),
        badge,
        sparkles,
        scene.add.text(980, 23, title, TITLE_STYLE),
        scene.add.text(980, 57, message, ITEM_STYLE)
    ]);

    const icon = getIcon(packet);
    loadClothingTexture(scene, icon.key, `${icon.path}/${icon.file}.json`, icon.path, () => {
        if(!notice.active) {
            return;
        }

        const image = scene.add.image(icon.x, icon.y, icon.key, icon.frame);
        image.setScale(icon.scale);
        notice.addAt(image, 1);
        playNotice(scene, notice);
        scene.time.delayedCall(SPARKLES_DELAY, () => playSparkles(sparkles));
    });
}

function getNoticeText({ treasure, puffleName, quantity, name }) {
    if(treasure !== TREASURE_NUGGETS) {
        return { title: "Puffle Treasure", message: `${name} was added to your inventory!` };
    }

    return { title: "Gold Puffle Quest", message: `${puffleName} found ${quantity} gold ${quantity === 1 ? "nugget" : "nuggets"}!` };
}

function getIcon({ treasure, item, asset }) {
    const careIcon = { key: "careicons", path: "assets/puffles/careicons", file: "careicons" };
    if(treasure === TREASURE_FOOD) {
        return { ...careIcon, frame: getCareIconFrame(asset), x: 884, y: 76, scale: 0.75 };
    }

    if(treasure === TREASURE_NUGGETS) {
        return { ...careIcon, frame: getCareIconFrame(asset), x: 872, y: 74, scale: 0.7 };
    }

    const itemIcon = { file: item, frame: `icons/${item}`, x: 872, y: 74, scale: 1.1 };
    if(treasure === TREASURE_FURNITURE) {
        return { ...itemIcon, key: `furniture_icons_${item}`, path: "assets/furniture/icons" };
    }

    return { ...itemIcon, key: `icons_${item}`, path: "assets/clothing/icons" };
}

function playNotice(scene, notice) {
    scene.tweens.add({ targets: notice, y: 0, delay: DROP_DELAY, duration: DROP_TIME, ease: "Quad.easeOut" });
    scene.tweens.add({
        targets: notice,
        alpha: 0,
        delay: FADE_DELAY,
        duration: FADE_TIME,
        ease: "Quad.easeIn",
        onComplete: () => scene.sceneManager.stop(SCENE_INTERFACE_TREASURE_NOTICE)
    });
}

function playSparkles(sparkles) {
    createSparklesAnimation(sparkles, "start", { start: 2, end: 20 }, 0);
    createSparklesAnimation(sparkles, "loop", { start: 21, end: 40 }, -1);
    sparkles.play("start");
    sparkles.chain("loop");
}

function createSparklesAnimation(sparkles, key, { start, end }, repeat) {
    sparkles.anims.create({
        key,
        frames: sparkles.anims.generateFrameNames(TEXTURE, { prefix: "treasurenotice/sparkles/", start, end }),
        frameRate: 24,
        repeat
    });
}

function addNoticeImage(scene, frame) {
    const image = scene.add.sprite(NOTICE_X, 0, TEXTURE, `treasurenotice/${frame}`);
    image.setOrigin(0, 0);

    return image;
}
