import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import eventEmitter from "../../../../util/eventEmitter";
import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { continueIntro, countRewards, isIntroActive } from "../../../quests/introQuests.js";
import { SCENE_INTERFACE } from "../../sceneNames";
import { addArrow } from "../introguide/introGuideHelper.js";

const FOUND_FRAMES = 34;
const FOUND_FLIGHT = 600;
const FOUND_END = { x: 100, y: 980 };
const TIP_DELAY = 1000;

export function queueQuestHud(scene) {
    if(!isIntroActive()) {
        return;
    }

    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: "questhud",
        paths: ["assets/interfaces/questhud/questhud.json"]
    });
}

export function createQuestHud(scene) {
    if(!scene.textures.exists("questhud")) {
        return;
    }

    // questRewardsBadge
    const questRewardsBadge = scene.add.image(123.5, 844, "questhud", "questhud/rewards");

    // questRewardsShine
    const questRewardsShine = scene.add.image(122, 842.5, "questhud", "questhud/rewardsShine");
    questRewardsShine.alpha = 0;

    // questRewardsCount
    const questRewardsCount = scene.add.text(122, 842, "", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#ffffff" });
    questRewardsCount.setOrigin(0.5, 0.5);

    scene.questBadge = { image: questRewardsBadge, shine: questRewardsShine, count: questRewardsCount };
    showRewardCount(scene);

    const update = () => showRewardCount(scene);
    eventEmitter.on("intro-quests", update);
    scene.events.once("shutdown", () => eventEmitter.off("intro-quests", update));
    scene.events.once("sceneReady", () => continueIntro());
}

function showRewardCount(scene) {
    const { image, shine, count } = scene.questBadge;
    const rewards = countRewards();
    const grew = rewards > Number(count.text);

    image.visible = rewards > 0;
    count.visible = rewards > 0;
    count.setText(`${rewards}`);
    if(grew) {
        shine.setAlpha(1);
        shine.setScale(1);
        scene.tweens.add({ targets: shine, alpha: 0, scale: 1.8, duration: 500 });
    }
}

export function showDoorArrow(spot) {
    const scene = getSceneManager().get(SCENE_INTERFACE);
    if(scene.textures.exists("questhud")) {
        const arrow = addArrow(scene, spot, "questhud", "questhud/arrow");
        scene.children.sendToBack(arrow);
    }
}

export function playFoundEffect(onLanded, onDone) {
    const scene = getSceneManager().get(SCENE_INTERFACE);
    if(!scene.textures.exists("questhud")) {
        onLanded();
        onDone();
        return;
    }

    const penguin = ClientPenguin.getClient();
    const blocker = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    // questFound
    const questFound = scene.add.sprite(penguin.getX(), penguin.getY(), "questhud", "questhud/found/1");
    questFound.setOrigin(0.5, 240 / 280);
    questFound.play(getFoundAnimation(scene));
    questFound.once("animationcomplete", () => {
        scene.tweens.add({
            targets: questFound,
            ...FOUND_END,
            duration: FOUND_FLIGHT,
            onComplete: () => {
                questFound.destroy();
                onLanded();
                scene.time.delayedCall(TIP_DELAY, () => {
                    blocker.destroy();
                    onDone();
                });
            }
        });
    });
}

function getFoundAnimation(scene) {
    if(!scene.anims.exists("quest_found")) {
        scene.anims.create({
            key: "quest_found",
            frames: scene.anims.generateFrameNames("questhud", { prefix: "questhud/found/", start: 1, end: FOUND_FRAMES }),
            frameRate: 24
        });
    }

    return "quest_found";
}
