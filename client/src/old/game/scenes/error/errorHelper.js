import { getGameManager, getSceneManager } from "../../../main.js";
import { SCENE_ERROR } from "../sceneNames.js";
import { DEFAULT_ERROR, FEATURE_NOT_ADDED } from "./errorTypes.js";
import { hideInputs, showInputs } from "../inputHelper.js";

const MESSAGE_CENTER_Y = 431.7;
const LINE_OFFSET = 25;

let errors = null;
let errorCallback = null;

export function displayError({ errorMessage = null, key = null, replacements = {}, callback = null }) {
    const game = getGameManager().getGame();
    if(errors == null) {
        errors = game.cache.json.get("error-json");
    }

    let error = errors[key] ?? errors[DEFAULT_ERROR];
    if(errorMessage) {
        error = { "text": errorMessage, "code": "" };
    }

    let text = error.text;
    for(const [placeholder, value] of Object.entries(replacements)) {
        text = text.replaceAll(placeholder, value);
    }

    errorCallback = callback;
    hideInputs(game);
    getSceneManager().launch(SCENE_ERROR, { "message": text, "code": error.code });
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
