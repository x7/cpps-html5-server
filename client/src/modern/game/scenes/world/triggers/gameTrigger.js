import { showFeatureNotAdded } from "../../error/errorHelper";
import { SCENE_GAME_PROMPT } from "../../sceneNames";
import { isNewTriggerEntry } from "./triggerHelper";

export function onGameTrigger(scene, trigger) {
    if(isNewTriggerEntry(scene, trigger)) {
        showFeatureNotAdded();
    }
}

export function onGamePromptTrigger(scene, trigger, message, game, gameData) {
    if(!isNewTriggerEntry(scene, trigger)) {
        return;
    }

    showGamePrompt(scene, message, game, gameData);
}

export function showGamePrompt(scene, message, game, gameData) {
    scene.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, targetScene: game, targetData: gameData });
}
