import { getGameManager, getSceneManager } from '../../../main.js';
import { hideInputs, showInputs } from '../inputHelper.js';
import { showScene } from '../sceneHelper.js';
import { loadClothingTexture } from '../../penguin/penguinClothing.js';
import { SCENE_PROMPT } from '../sceneNames.js';

const PROMPT_ICONS = {
    clothing: { key: "icons_large", path: "assets/clothing/icons_large" },
    furniture: { key: "furniture_icons_large", path: "assets/furniture/icons_large" }
};

export function showPrompt(style, message = "", itemId = null, onConfirm = null, iconSet = "clothing") {
    hideInputs(getGameManager().getGame());
    showScene(SCENE_PROMPT, { style, message, itemId, onConfirm, iconSet });
}

export function closePrompt() {
    getSceneManager().stop(SCENE_PROMPT);
    showInputs(getGameManager().getGame());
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
