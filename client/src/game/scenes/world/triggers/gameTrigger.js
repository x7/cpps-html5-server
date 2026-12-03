import { showFeatureNotAdded } from "../../error/errorHelper";
import { SCENE_GAME_PROMPT } from "../../sceneNames";
import { isNewTriggerEntry } from "./triggerHelper";

// TODO: launch the actual minigames once they exist
export function onGameTrigger(scene, game) {
    if(!isNewTriggerEntry(scene, game)) {
        return;
    }

    showFeatureNotAdded();
}

export function onGamePromptTrigger(scene, trigger, message, game) {
    if(!isNewTriggerEntry(scene, trigger)) {
        return;
    }

    scene.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, targetScene: game });
}
