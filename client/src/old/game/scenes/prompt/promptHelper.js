import { getGameManager, getSceneManager } from '../../../main.js';
import { getVisibleInputs, hideInputs, showInputs } from '../inputHelper.js';
import { showScene } from '../sceneHelper.js';
import { loadClothingTexture } from '../../../../shared/game/penguin/clothingHelper.js';
import { SCENE_PROMPT } from '../sceneNames.js';

const PROMPT_ICONS = {
    clothing: { key: "icons_large", path: "assets/clothing/icons_large" },
    furniture: { key: "furniture_icons_large", path: "assets/furniture/icons_large" },
    puffle: { key: "puffle_icons", path: "assets/puffles/icons" },
    care: { key: "puffle_care_icons", path: "assets/puffles/care_icons" }
};

let hiddenInputs = null;

export function showPrompt(style, message = "", itemId = null, onConfirm = null, iconSet = "clothing") {
    const game = getGameManager().getGame();
    restoreHiddenInputs(game);
    hideInputs(game);
    showScene(SCENE_PROMPT, { style, message, itemId, onConfirm, iconSet });
}

export function closePrompt() {
    const game = getGameManager().getGame();
    getSceneManager().stop(SCENE_PROMPT);
    restoreHiddenInputs(game);
    showInputs(game);
}

export function showPromptInput(scene, input, style) {
    if(style !== "input") {
        return;
    }

    const game = getGameManager().getGame();
    hiddenInputs = [];
    for(const other of game.scene.getScenes(true)) {
        if(other !== scene) {
            hiddenInputs.push(...getVisibleInputs(other));
        }
    }

    for(const other of hiddenInputs) {
        other.visible = false;
    }

    game.domContainer.style.display = "";
    input.node.focus();
}

function restoreHiddenInputs(game) {
    if(hiddenInputs == null) {
        return;
    }

    game.domContainer.style.display = "none";
    for(const input of hiddenInputs) {
        input.visible = true;
    }

    hiddenInputs = null;
}

export function showPromptStyle(scene, style) {
    for(const objects of Object.values(scene.promptStyles)) {
        setObjectsShown(objects, false);
    }

    setObjectsShown(scene.promptStyles[style], true);
}

function setObjectsShown(objects, shown) {
    for(const object of objects) {
        object.visible = shown;
        if(object.input) {
            object.input.enabled = shown;
        }
    }
}

export function addPromptIcon(scene, container, itemId, iconSet) {
    const icons = PROMPT_ICONS[iconSet];
    if(itemId == null || icons == null) {
        return;
    }

    const key = `${icons.key}_${itemId}`;
    loadClothingTexture(scene, key, `${icons.path}/${itemId}.json`, icons.path, () => {
        if(!container.scene) {
            return;
        }

        const icon = scene.add.image(0, 0, key, `icons/${itemId}`);
        container.add(icon);
    });
}
