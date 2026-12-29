import { getGameManager, getSceneManager } from "../../../main";
import { SCENE_ERROR, SCENE_LOADING } from "../sceneNames";
import { DEFAULT_ERROR, FEATURE_NOT_ADDED, LOAD_ERROR } from "./errorTypes";

let errors = null;
let errorCallback = null;

export function displayError({ errorMessage = null, key = null, replacements = {}, callback = null, button = "Okay" }) {
    const sceneManager = getSceneManager();

    errorCallback = callback;
    sceneManager.launch(SCENE_ERROR, { "message": getErrorText(key, replacements, errorMessage ?? getErrorText(DEFAULT_ERROR)), "button": button });
}

export function getErrorText(key, replacements = {}, errorMessage = "") {
    if(errors == null) {
        errors = getGameManager().getGame().cache.json.get("error-json");
    }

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
    if(errorCallback == null) {
        return;
    }

    const callback = errorCallback;
    errorCallback = null;
    callback();
}

export function showFeatureNotAdded() {
    displayError({ key: FEATURE_NOT_ADDED });
}

export function showLoadError(scene) {
    if(scene.scene.key === SCENE_ERROR) {
        return;
    }

    displayError({ key: LOAD_ERROR, callback: reloadIfStuck });
}

function reloadIfStuck() {
    if(getSceneManager().isActive(SCENE_LOADING)) {
        window.location.reload();
    }
}
