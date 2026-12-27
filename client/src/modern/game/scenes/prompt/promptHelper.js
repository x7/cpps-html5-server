import { launchMinigame } from "../../../../shared/game/minigames/minigames";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import { CLOTHING_ICONS, loadIcon } from "../../penguin/penguinClothing";

export function addPromptButton(scene, x, y, label, onClick) {
    const button = scene.add.image(x, y, "interface", "prompt_btn");
    button.setOrigin(0, 0);
    button.setInteractive({ useHandCursor: true });
    addButtonStates(button, "prompt_btn");
    button.on("pointerup", () => scene.time.delayedCall(0, onClick));

    const text = scene.add.text(x + 101.5, y + 55, label, { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
    text.setOrigin(0.5, 0.5);
}

export function closePrompt(scene) {
    scene.sceneManager.stop(scene.scene.key);
}

export function addPromptCover(scene) {
    const promptCover = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
    promptCover.setOrigin(0, 0);
    promptCover.setInteractive();
}

export function addQuestionButtons(scene, y = 384) {
    if(scene.promptType === "ok") {
        addPromptButton(scene, 659, y, "Ok", () => closePrompt(scene));
        return;
    }

    addPromptButton(scene, 549, y, "Yes", () => {
        closePrompt(scene);
        confirmPrompt(scene);
    });

    addPromptButton(scene, 769, y, "No", () => closePrompt(scene));
}

function confirmPrompt(scene) {
    if(scene.onConfirm) {
        scene.onConfirm();
        return;
    }

    launchMinigame(scene.sceneManager, scene.targetScene, scene.targetData);
}

export function addBuyButtons(scene) {
    if(scene.onConfirm == null) {
        addPromptButton(scene, 658.5, 557, "Ok", () => closePrompt(scene));
        return;
    }

    addPromptButton(scene, 550, 557, "Yes", () => {
        closePrompt(scene);
        scene.onConfirm(scene.item.id);
    });

    addPromptButton(scene, 770, 557, "No", () => closePrompt(scene));
}

export function addBuyIcon(scene) {
    const { id, iconPath, iconPrefix } = scene.item;
    const sources = iconPath == null ? CLOTHING_ICONS : [{ path: iconPath, prefix: iconPrefix, scale: 1 }];

    loadIcon(scene, id, sources, (key, scale) => {
        if(!scene.sys.isActive()) {
            return;
        }

        const icon = scene.add.image(763, 299, key, `icons/${id}`);
        icon.setScale(scale);
    });
}

export function closeWalkPrompt(scene) {
    for(const sceneName of scene.closeWith) {
        scene.sceneManager.stop(sceneName);
    }

    closePrompt(scene);
}
