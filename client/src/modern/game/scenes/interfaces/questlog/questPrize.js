import { claimQuest, getQuestData, onRewardCollected } from "../../../quests/introQuests.js";
import { removeQuestCard, setBackVisible, showCardArrows, showQuestList } from "./questLogHelper.js";

const DOCK_Y = 915;
const DOCK_HIDDEN_Y = 1145;
const DOCK_ICONS = { player: 1086, igloo: 1206 };
const DOCK_ICON_Y = 922.5;

const PRIZES = {
    shopping: { x: 191.5, y: 529.5, icon: "player" },
    puffle: { x: 205, y: 525.5, icon: "igloo" },
    igloo: { x: 205.5, y: 529, icon: "igloo" }
};

export function collectReward(scene, quest) {
    const { name } = getQuestData(quest);
    const { x, y, icon } = PRIZES[name];

    // questPrizeBlocker
    const questPrizeBlocker = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
    questPrizeBlocker.setOrigin(0, 0);
    questPrizeBlocker.setInteractive();

    // questDock
    const questDock = scene.add.container(0, DOCK_HIDDEN_Y - DOCK_Y);
    const icons = {};
    questDock.add(scene.add.image(760, DOCK_Y, "questlog", "questlog/dock/bar"));
    for(const [key, iconX] of Object.entries(DOCK_ICONS)) {
        icons[key] = scene.add.image(iconX, DOCK_ICON_Y, "questlog", `questlog/dock/${key}`);
        questDock.add(icons[key]);
    }

    // questPrizeFlying
    const questPrizeFlying = scene.add.image(scene.questPanel.x + 124 + x, 36 + y, "questlog", `questlog/${name}/flying`);

    const prize = { quest, image: questPrizeFlying, dock: questDock, button: icons[icon], blocker: questPrizeBlocker };
    setBackVisible(scene, false);
    scene.audioManager.play("questlog_reward");
    scene.tweens.add({ targets: questDock, y: 0, duration: 1000, ease: "Quad.easeOut" });
    scene.tweens.add({
        targets: questPrizeFlying,
        x: 760,
        y: 480,
        duration: 2000,
        ease: "Quad.easeOut",
        onComplete: () => flyToDock(scene, prize)
    });
}

function flyToDock(scene, prize) {
    const { image, button } = prize;
    scene.tweens.add({ targets: button, scale: 1.2, delay: 500, duration: 1000, ease: "Bounce.easeOut" });
    scene.tweens.add({
        targets: image,
        x: button.x,
        y: button.y,
        alpha: 0.4,
        scale: 0.1,
        duration: 1000,
        ease: "Quad.easeOut",
        onComplete: () => {
            image.destroy();
            scene.tweens.add({
                targets: button,
                scale: 1,
                delay: 1000,
                duration: 500,
                ease: "Quad.easeOut",
                onComplete: () => finishPrize(scene, prize)
            });
        }
    });
}

function finishPrize(scene, { quest, dock, blocker }) {
    scene.tweens.add({
        targets: dock,
        y: DOCK_HIDDEN_Y - DOCK_Y,
        delay: 500,
        duration: 1000,
        ease: "Quad.easeOut",
        onComplete: () => dock.destroy()
    });

    showQuestList(scene);
    claimQuest(quest);
    removeQuestCard(scene, quest, () => {
        blocker.destroy();
        showCardArrows(scene);
        onRewardCollected(scene);
    });
}
