import Phaser from 'phaser';
import { getSceneManager } from '../../main.js';

export function getOpenScene(sceneKey) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(sceneKey)) {
        return null;
    }

    return sceneManager.get(sceneKey);
}

export function showScene(sceneKey, data = {}) {
    const sceneManager = getSceneManager();
    const sceneData = { ...data, launchScene: true };
    if(sceneManager.isActive(sceneKey)) {
        sceneManager.restart(sceneKey, sceneData);
        return;
    }

    const scene = sceneManager.get(sceneKey);
    if(isStarting(scene)) {
        scene.events.once("sceneReady", () => sceneManager.restart(sceneKey, sceneData));
        return;
    }

    sceneManager.launch(sceneKey, sceneData);
}

function isStarting(scene) {
    const status = scene?.sys.settings.status;

    return status >= Phaser.Scenes.START && status < Phaser.Scenes.RUNNING;
}
