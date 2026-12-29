import { getGameManager, getSceneManager } from "../../../main.js";
import { SCENE_ERROR, SCENE_LOADING } from "../sceneNames.js";
import { DEFAULT_ERROR, FEATURE_NOT_ADDED, LOAD_ERROR } from "./errorTypes.js";
import { hideInputs, showInputs } from "../inputHelper.js";

const MESSAGE_CENTER_Y = 431.7;
const LINE_OFFSET = 25;

let errors = null;
let errorCallback = null;

export function displayError({ errorMessage = null, key = null, replacements = {}, callback = null, button = "Okay" }) {
    let error = getError(key);
    if(errorMessage) {
        error = { "text": errorMessage, "code": "" };
    }

    errorCallback = callback;
    hideInputs(getGameManager().getGame());
    getSceneManager().launch(SCENE_ERROR, { "message": replaceAll(error.text, replacements), "code": error.code, "button": button });
}

export function getErrorText(key, replacements = {}) {
    return replaceAll(getError(key).text, replacements);
}

function getError(key) {
    if(errors == null) {
        errors = getGameManager().getGame().cache.json.get("error-json");
    }

    return errors[key] ?? errors[DEFAULT_ERROR];
}

function replaceAll(text, replacements) {
    let result = text;
    for(const [placeholder, value] of Object.entries(replacements)) {
        result = result.replaceAll(placeholder, value);
    }

    return result;
}

export function placeErrorMessage(text) {
    const lines = text.getWrappedText().length;
    text.y = MESSAGE_CENTER_Y - lines * LINE_OFFSET;
}

export function removeError() {
    getSceneManager().stop(SCENE_ERROR);
    showInputs(getGameManager().getGame());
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
