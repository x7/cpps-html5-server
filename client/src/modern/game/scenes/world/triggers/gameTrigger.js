import { showFeatureNotAdded } from "../../error/errorHelper";
import { SCENE_GAME_CARD_JITSU_SNOW, SCENE_GAME_PROMPT } from "../../sceneNames";
import { isNewTriggerEntry } from "./triggerHelper";

const GAME_SCENES = {
    "snowdojo_card_jitsu_snow_game_trigger": SCENE_GAME_CARD_JITSU_SNOW
};

export function onGameTrigger(scene, game) {
    if(!isNewTriggerEntry(scene, game)) {
        return;
    }

    const sceneId = GAME_SCENES[game];
    if(sceneId == null) {
        showFeatureNotAdded();
        return;
    }

    scene.sceneManager.launch(sceneId);
}

export function onGamePromptTrigger(scene, trigger, message, game) {
    if(!isNewTriggerEntry(scene, trigger)) {
        return;
    }

    showGamePrompt(scene, message, game);
}

export function showGamePrompt(scene, message, game) {
    scene.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, targetScene: game });
}
