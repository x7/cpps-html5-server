import { displayError } from "../error/errorHelper.js";
import { loadScene } from "../loading/loadingHelper.js";
import { postApi } from "../../../network/apiHelper.js";
import { SCENE_LOGIN } from "../sceneNames.js";

export function addActivateInput(scene, y, maxLength, value) {
    const input = scene.add.dom(780, y, "input", "width: 514px; height: 60px; line-height: 60px; padding: 0; border: none; outline: none; background: transparent; font-family: Arial, sans-serif; font-size: 28px; color: #666666; caret-color: #000000;");
    input.setOrigin(0, 0);
    input.node.type = "text";
    input.node.autocomplete = "off";
    input.node.spellcheck = false;
    input.node.maxLength = maxLength;
    input.node.value = value;

    return input;
}

export function resendEmail(scene) {
    return postEmail(scene, "activate/resend", "activation_email_sent", {
        "username": scene.username,
        "password": scene.password,
        "email": scene.emailInput.node.value
    });
}

export function sendForgotPassword(scene) {
    return postEmail(scene, "forgot-password", "password_email_sent", {
        "username": scene.nameInput.node.value,
        "email": scene.emailInput.node.value
    });
}

async function postEmail(scene, path, sentKey, body) {
    const response = await postApi(scene, path, body);

    if(response == null) {
        return;
    }

    if(response.errorKey) {
        displayError({ key: response.errorKey });
        return;
    }

    displayError({
        key: sentKey,
        replacements: { "%0": response.data.email },
        callback: () => goToLogin(scene)
    });
}

export function goToLogin(scene) {
    loadScene(scene, SCENE_LOGIN, "Loading Login Screen");
}
