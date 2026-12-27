import { getSceneManager } from "../../../main.js";
import { postJson } from "../../../../shared/network/postJson.js";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper.js";
import { displayError, getErrorText } from "../error/errorHelper.js";
import { SCENE_ACTIVATION } from "../sceneNames.js";

export function openActivation(data) {
    const inputs = (data.inputs ?? []).filter((input) => input.visible);
    inputs.forEach((input) => input.setVisible(false));
    getSceneManager().launch(SCENE_ACTIVATION, { ...data, inputs });
}

export function closeActivation(scene) {
    scene.inputs.forEach((input) => input.setVisible(true));
    scene.sceneManager.stop(SCENE_ACTIVATION);
}

export function addActivationButton(scene, view, x, y, art, label, onClick) {
    const button = scene.add.image(x, y, "activation", `activation/${art}`);
    button.setOrigin(0, 0);
    button.setInteractive({ useHandCursor: true });
    addButtonStates(button, `activation/${art}`);
    button.on("pointerup", () => scene.time.delayedCall(0, onClick));

    const center = button.getCenter();
    const text = scene.add.text(center.x, center.y, label, { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#f0ffe8" });
    text.setOrigin(0.5, 0.5);
    view.add([button, text]);
}

export function addActivationInput(scene, y, placeholder, maxLength, value = "") {
    const input = scene.add.dom(702, y, "input", "width: 508px; height: 54px; line-height: 54px; padding: 0; border: none; outline: none; background: transparent; font-family: cpBurbankSmallBold, Arial, sans-serif; font-size: 26px; text-align: center; color: #000000;");
    input.setOrigin(0, 0);
    input.node.type = "text";
    input.node.autocomplete = "off";
    input.node.spellcheck = false;
    input.node.maxLength = maxLength;
    input.node.placeholder = placeholder;
    input.node.value = value;

    return input;
}

export function showActivationView(scene, viewName) {
    for(const name in scene.views) {
        scene.views[name].visible = name === viewName;
    }

    scene.popup.setFrame(viewName === "oops" ? "activation/sad" : "activation/happy");
    scene.emailInput.setVisible(viewName === "change");
    scene.errorBubble.visible = false;
    showForgotInputs(scene, viewName === "forgot");
}

function showForgotInputs(scene, shown) {
    scene.forgotName.setVisible(shown);
    scene.forgotEmail.setVisible(shown);
}

async function postEmail(scene, path, body) {
    if(scene.sending) {
        return null;
    }

    scene.sending = true;
    const response = await postJson(path, body);
    scene.sending = false;

    return scene.sys.isActive() ? response : null;
}

export async function sendEmail(scene) {
    scene.errorBubble.visible = false;
    const response = await postEmail(scene, "activate/resend", {
        "username": scene.username,
        "password": scene.password,
        "email": scene.emailInput.node.value
    });

    if(response == null) {
        return;
    }

    if(response.errorKey) {
        scene.errorText.setText(getErrorText(response.errorKey));
        scene.errorBubble.visible = true;
        return;
    }

    showConfirm(scene, "An activation link was sent to", response.data.email);
}

export async function sendForgotPassword(scene) {
    const response = await postEmail(scene, "forgot-password", {
        "username": scene.forgotName.node.value,
        "email": scene.forgotEmail.node.value
    });

    if(response == null) {
        return;
    }

    if(response.errorKey) {
        showForgotInputs(scene, false);
        displayError({ key: response.errorKey, callback: () => showForgotInputs(scene, true) });
        return;
    }

    showConfirm(scene, "A link to create a new password was sent to", response.data.email);
}

function showConfirm(scene, message, email) {
    scene.confirmSentTo.setText(message);
    scene.confirmEmail.setText(email);
    showActivationView(scene, "confirm");
}
