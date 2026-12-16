import { getSceneManager } from "../../../main.js";
import { postJson } from "../../../../shared/network/postJson.js";
import { getErrorText } from "../error/errorHelper.js";
import { SCENE_RENAME } from "../sceneNames.js";

export function openRename(data) {
    data.inputs.forEach((input) => input.setVisible(false));
    getSceneManager().launch(SCENE_RENAME, data);
}

export function closeRename(scene) {
    scene.inputs.forEach((input) => input.setVisible(true));
    scene.sceneManager.stop(SCENE_RENAME);
}

export function finishRename(scene) {
    scene.sceneManager.stop(SCENE_RENAME);
    scene.onRename(scene.username);
}

export async function saveName(scene) {
    if(scene.sending) {
        return;
    }

    scene.sending = true;
    scene.errorBubble.visible = false;
    const response = await postJson("rename", {
        "username": scene.username,
        "new_username": scene.nameInput.node.value,
        "token": scene.token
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

    showSavedName(scene, response.data.username);
}

function showSavedName(scene, username) {
    scene.savedName.setText(username);
    scene.popup.setFrame("activation/happy");
    scene.nameView.visible = false;
    scene.savedView.visible = true;
    scene.closeButton.visible = false;
    scene.nameInput.setVisible(false);
}
