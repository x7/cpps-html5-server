import { getGameManager, getSceneManager } from "../../../main";
import { SCENE_ERROR } from "../sceneNames";
import { FEATURE_NOT_ADDED } from "./errorTypes";

let errors = null;

export function displayError({ errorMessage = "No error message provided", key = null, replacements = {} }) {
    const sceneManager = getSceneManager();
    const gameManager = getGameManager();

    if(errors == null) {
        errors = gameManager.getGame().cache.json.get("error-json");
    }

    sceneManager.launch(SCENE_ERROR, { "message": getErrorText(key, errorMessage, replacements) });
}

function getErrorText(key, errorMessage, replacements) {
    if(key == null || errors[key] == null) {
        return errorMessage;
    }

    let text = errors[key].text;
    for(const placeholder in replacements) {
        text = text.replaceAll(placeholder, replacements[placeholder]);
    }

    return text;
}

export function removeError() {
    const sceneManager = getSceneManager();

    sceneManager.stop(SCENE_ERROR);
}

export function showFeatureNotAdded() {
    displayError({ key: FEATURE_NOT_ADDED });
}
