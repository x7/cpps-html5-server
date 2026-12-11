import { showLoadingScene, hideLoadingScene } from "../../../../shared/game/scenes/loadingHelper.js";
import { hideInputs, showInputs } from "../inputHelper.js";

export function loadScene(scene, goToScene, text, data = {}) {
    showLoading(scene, text);
    switchScene(scene, goToScene, null, data);
}

export function showLoading(scene, text) {
    hideInputs(scene.game);
    showLoadingScene(scene.sceneManager, scene.scene.key, text);
}

export function hideLoading(scene, callback = null) {
    hideLoadingScene(scene.sceneManager, {
        "currentScene": scene.scene.key,
        "callback": () => {
            showInputs(scene.game);
            callback?.();
        }
    });
}

export function switchScene(scene, goToScene, text = null, data = {}) {
    showInputs(scene.game);
    hideLoadingScene(scene.sceneManager, {
        "currentScene": scene.scene.key,
        "goToScene": goToScene,
        "goToSceneText": text,
        "goToSceneData": data,
        "callback": null
    });
}

export function updateProgress(scene) {
    const currentScene = scene.sceneManager.getCurrentScene();
    if(currentScene == null || currentScene === scene || !currentScene.load.isLoading()) {
        return;
    }

    scene.loadingBar.scaleX = currentScene.load.progress;
}
