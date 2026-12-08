import { getGameManager, getSceneManager } from '../../../main.js';
import { hideInputs, showInputs } from '../inputHelper.js';
import { loadItemIcon } from '../../penguin/penguinClothing.js';
import { SCENE_PROMPT } from '../sceneNames.js';

const ICON_SCALE = 2;

export function showPrompt(style, message = "", itemId = null, onConfirm = null) {
    const sceneManager = getSceneManager();
    const data = { style, message, itemId, onConfirm, launchScene: true };

    hideInputs(getGameManager().getGame());
    if(sceneManager.isActive(SCENE_PROMPT)) {
        sceneManager.restart(SCENE_PROMPT, data);
        return;
    }

    sceneManager.launch(SCENE_PROMPT, data);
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

export function addPromptIcon(scene, container, itemId) {
    if(itemId == null) {
        return;
    }

    loadItemIcon(scene, itemId, () => {
        if(!scene.sys.isActive()) {
            return;
        }

        const icon = scene.add.image(0, 0, `icons_${itemId}`, `icons/${itemId}`);
        icon.setScale(ICON_SCALE);
        container.add(icon);
    });
}
