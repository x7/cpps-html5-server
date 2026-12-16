import { getSceneManager } from "../../../main.js";
import { postJson } from "../../../../shared/network/postJson.js";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper.js";
import { getErrorText } from "../error/errorHelper.js";
import { SCENE_ACTIVATION } from "../sceneNames.js";

export function openActivation(data) {
    data.inputs?.forEach((input) => input.setVisible(false));
    getSceneManager().launch(SCENE_ACTIVATION, data);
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

export function showActivationView(scene, viewName) {
    for(const name in scene.views) {
        scene.views[name].visible = name === viewName;
    }

    scene.popup.setFrame(viewName === "oops" ? "activation/sad" : "activation/happy");
    scene.emailInput.setVisible(viewName === "change");
    scene.errorBubble.visible = false;
}

export async function sendEmail(scene) {
    if(scene.sending) {
        return;
    }

    scene.sending = true;
    scene.errorBubble.visible = false;
    const response = await postJson("activate/resend", {
        "username": scene.username,
        "password": scene.password,
        "email": scene.emailInput.node.value
    });
    scene.sending = false;

    if(!scene.sys.isActive()) {
        return;
    }

    if(response.errorKey) {
        scene.errorText.setText(getErrorText(response.errorKey));
        scene.errorBubble.visible = true;
        return;
    }

    scene.confirmEmail.setText(response.data.email);
    showActivationView(scene, "confirm");
}
