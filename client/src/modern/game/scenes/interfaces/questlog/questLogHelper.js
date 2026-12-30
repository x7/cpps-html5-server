import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getOpenQuests, getQuestData, isQuestComplete, startIntroQuests } from "../../../quests/introQuests.js";
import { addArrow } from "../introguide/introGuideHelper.js";
import { hideQuestDetails, showQuestDetails } from "./questDetails.js";
import { hideQuestPlace, moveQuestMap, showQuestPlace } from "./questMap.js";

const PANEL_CLOSED_X = 1410;
const PANEL_OPEN_X = 920;
const PANEL_TWEEN = 600;
const PANEL_LOCK = 2000;

const CARD_X = 329;
const CARD_Y = 129;
const CARD_GAP = 210;
const RAY_SPEED = 0.47;

export function togglePanel(scene) {
    if(scene.isOpen) {
        closePanel(scene);
        return;
    }

    openPanel(scene);
}

export function openPanel(scene) {
    if(!movePanel(scene, true)) {
        return;
    }

    if(scene.guideScene) {
        startIntroQuests();
        drawCards(scene);
        scene.guideScene.leave();
        scene.guideScene = null;
        showCardArrows(scene);
        return;
    }

    const rewards = getOpenQuests().filter(isQuestComplete);
    if(rewards.length === 1) {
        scene.audioManager.play("questlog_select");
        openQuest(scene, rewards[0]);
    }
}

export function closePanel(scene) {
    if(!movePanel(scene, false)) {
        return;
    }

    showQuestList(scene);
}

function movePanel(scene, isOpen) {
    if(scene.isLocked || scene.isOpen === isOpen) {
        return false;
    }

    scene.isOpen = isOpen;
    scene.isLocked = true;
    scene.time.delayedCall(PANEL_LOCK, () => {
        scene.isLocked = false;
    });

    scene.tweens.add({
        targets: scene.questPanel,
        x: isOpen ? PANEL_OPEN_X : PANEL_CLOSED_X,
        duration: PANEL_TWEEN,
        ease: "Quad.easeOut"
    });
    moveQuestMap(scene, isOpen);

    return true;
}

export function openQuest(scene, quest) {
    scene.selectedQuest = quest;
    scene.questList.visible = false;
    setBackVisible(scene, true);
    showQuestDetails(scene, quest);
    showQuestPlace(scene, quest);
}

export function showQuestList(scene) {
    scene.selectedQuest = 0;
    scene.questList.visible = true;
    setBackVisible(scene, false);
    hideQuestDetails(scene);
    hideQuestPlace(scene);
    drawCards(scene);
}

export function setBackVisible(scene, visible) {
    for(const part of scene.questBack) {
        part.visible = visible;
    }
}

export function createQuestList(scene) {
    scene.questList = scene.add.container(0, 0);
    scene.questPanel.add(scene.questList);
    scene.questCards = {};
}

function drawCards(scene) {
    scene.questList.removeAll(true);
    scene.questCards = {};
    getOpenQuests().forEach((quest, idx) => {
        scene.questCards[quest] = createQuestCard(scene, quest, idx);
    });
}

function createQuestCard(scene, quest, idx) {
    const frame = `questlog/${getQuestData(quest).name}/card`;

    // questCard
    const questCard = scene.add.container(CARD_X, CARD_Y + CARD_GAP * idx);
    const background = scene.add.image(0, 0, "questlog", frame);
    background.setInteractive({ useHandCursor: true });
    addButtonStates(background, frame);
    background.on("pointerup", () => openQuest(scene, quest));

    questCard.add([background, ...createCardIcon(scene, quest)]);
    scene.questList.add(questCard);

    return questCard;
}

export function createCardIcon(scene, quest) {
    const { name } = getQuestData(quest);
    const icon = scene.add.image(-151, -1, "questlog", `questlog/${name}/cardIcon`);
    if(!isQuestComplete(quest)) {
        return [icon];
    }

    const check = scene.add.image(-103.5, -39.5, "questlog", `questlog/${name}/check`);

    return [...createRays(scene, -150, -4, "questlog/cardRay"), icon, check];
}

export function createRays(scene, x, y, frame) {
    return [RAY_SPEED, -RAY_SPEED * 2].map((speed) => {
        const ray = scene.add.image(x, y, "questlog", frame);
        scene.tweens.add({ targets: ray, rotation: Math.sign(speed) * Math.PI * 2, duration: (Math.PI * 2000) / Math.abs(speed), repeat: -1 });

        return ray;
    });
}

// arrows point at the cards that still have to be done
export function showCardArrows(scene) {
    for(const [quest, card] of Object.entries(scene.questCards)) {
        if(!isQuestComplete(Number(quest))) {
            const arrow = addArrow(scene, { x: -232, y: 0 }, "questlog", "questlog/arrow1", { x: -206 });
            card.add(arrow);
        }
    }
}

export function removeQuestCard(scene, quest, onDone) {
    const cards = scene.questCards;
    const claimed = cards[quest];
    delete cards[quest];
    scene.tweens.add({ targets: claimed, alpha: 0, duration: 500, onComplete: () => claimed.destroy() });

    Object.values(cards).forEach((card, idx) => {
        scene.tweens.add({ targets: card, y: CARD_Y + CARD_GAP * idx, duration: 500 });
    });
    scene.time.delayedCall(550, onDone);
}
