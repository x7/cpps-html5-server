import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import introData from "../../../gamedata/interfaces/introQuests.json";
import { getQuestData, isQuestComplete } from "../../../quests/introQuests.js";
import { addArrow } from "../introguide/introGuideHelper.js";
import { createCardIcon, createRays } from "./questLogHelper.js";
import { collectReward } from "./questPrize.js";

const SPARKLES = [{ x: 90, y: 440 }, { x: 315, y: 470 }, { x: 120, y: 630 }, { x: 300, y: 620 }];

const LAYOUTS = {
    shopping: { prize: [193, 531], ray: [199.5, 552], box: [65.5, 323.5], done: [69.5, 321.5], collect: 206.5, reward: 205, todoColor: "#34796e", collectColor: "#623084" },
    puffle: { prize: [204.5, 529], ray: [216, 552], box: [65.5, 323.5], done: [65.5, 323.5], collect: 206.5, reward: 205, todoColor: "#7c6640", collectColor: "#658532" },
    igloo: { prize: [206, 533.5], ray: [199, 535], box: [65.5, 323.5], done: [65.5, 323.5], collect: 209, reward: 207.5, todoColor: "#144068", collectColor: "#3b5f8f" }
};

export function createQuestDetails(scene) {
    scene.questDetails = scene.add.container(124, 36);
    scene.questDetails.visible = false;
    scene.questPanel.add(scene.questDetails);
}

export function hideQuestDetails(scene) {
    scene.questDetails.visible = false;
}

export function showQuestDetails(scene, quest) {
    const { name, task } = getQuestData(quest);
    const layout = LAYOUTS[name];
    const isComplete = isQuestComplete(quest);
    const addPart = (x, y, frame) => scene.add.image(x, y, "questlog", `questlog/${name}/${frame}`);

    scene.questDetails.removeAll(true);
    scene.questDetails.visible = true;
    scene.questDetails.add([
        addPart(205, 416.5, "bg"),
        addPart(205, 591, "rewardBg").setX(layout.reward),
        addPart(205, 238, "todo"),
        addPart(205, 317, "task"),
        isComplete ? addPart(...layout.done, "boxDone") : addPart(...layout.box, "box"),
        createText(scene, 205, 231, introData.log.todo, 26, layout.todoColor),
        createText(scene, 107, 323, task, 26, null).setOrigin(0, 0.5),
        scene.add.container(205, 95, [addPart(0, 0, "card"), ...createCardIcon(scene, quest)])
    ]);

    if(!isComplete) {
        scene.questDetails.add([addPart(...layout.prize, "prize"), addPart(layout.collect, 734, "locked")]);
        return;
    }

    addReadyReward(scene, quest, layout);
}

function addReadyReward(scene, quest, layout) {
    const { name } = getQuestData(quest);
    const frame = `questlog/${name}/collect`;

    // questPrize
    const questPrize = scene.add.image(...layout.prize, "questlog", `questlog/${name}/prizeReady`);

    // questCollect
    const questCollect = scene.add.image(layout.collect, 734, "questlog", frame);
    questCollect.setInteractive({ useHandCursor: true });
    addButtonStates(questCollect, frame);

    // questCollectLabel
    const questCollectLabel = createText(scene, layout.collect, 734, introData.log.collect, 32, layout.collectColor);

    // questClaimedLabel
    const questClaimedLabel = scene.add.text(layout.collect, 734, introData.log.claimed, {
        fontFamily: "cpBurbankSmall",
        fontSize: "30px",
        color: "#1f4161",
        align: "center",
        wordWrap: { width: 350 }
    });
    questClaimedLabel.setOrigin(0.5, 0.5);
    questClaimedLabel.visible = false;

    const arrow = addArrow(scene, { x: -26, y: 734 }, "questlog", "questlog/shopping/arrow", { x: -4 });
    const sparkles = SPARKLES.map((spot, idx) => createSparkle(scene, spot, idx));

    scene.questDetails.add([...createRays(scene, ...layout.ray, `questlog/${name}/ray`), questPrize, ...sparkles, questCollect, questCollectLabel, questClaimedLabel, arrow]);
    questCollect.on("pointerup", () => {
        questCollect.visible = false;
        arrow.visible = false;
        questPrize.setFrame(`questlog/${name}/prizeDone`);
        questCollectLabel.visible = false;
        questClaimedLabel.visible = true;
        collectReward(scene, quest);
    });
}

function createSparkle(scene, { x, y }, idx) {
    const sparkle = scene.add.image(x, y, "questlog", "questlog/star");
    sparkle.setScale(0);
    scene.tweens.add({
        targets: sparkle,
        scale: 0.8,
        angle: 90,
        delay: idx * 450,
        duration: 400,
        yoyo: true,
        repeat: -1,
        repeatDelay: 1000
    });

    return sparkle;
}

function createText(scene, x, y, text, size, stroke) {
    const label = scene.add.text(x, y, text, { fontFamily: "cpBurbankSmallBold", fontSize: `${size}px`, color: "#ffffff" });
    label.setOrigin(0.5, 0.5);
    if(stroke) {
        label.setStroke(stroke, 8);
    }

    return label;
}
