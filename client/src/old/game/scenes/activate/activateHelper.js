import { displayError } from "../error/errorHelper.js";
import { loadScene } from "../loading/loadingHelper.js";
import { postApi } from "../../../network/apiHelper.js";
import { SCENE_LOGIN } from "../sceneNames.js";

export async function resendEmail(scene) {
    const response = await postApi(scene, "activate/resend", {
        "username": scene.username,
        "password": scene.password,
        "email": scene.emailInput.node.value
    });

    if(response == null) {
        return;
    }

    if(response.errorKey) {
        displayError({ key: response.errorKey });
        return;
    }

    displayError({
        key: "activation_email_sent",
        replacements: { "%0": response.data.email },
        callback: () => goToLogin(scene)
    });
}

export function goToLogin(scene) {
    loadScene(scene, SCENE_LOGIN, "Loading Login Screen");
}
