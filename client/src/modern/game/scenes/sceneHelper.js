import { getSceneManager } from "../../main";

export function getOpenScene(sceneKey) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(sceneKey)) {
        return null;
    }

    return sceneManager.get(sceneKey);
}
