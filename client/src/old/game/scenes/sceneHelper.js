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

    sceneManager.launch(sceneKey, sceneData);
}
