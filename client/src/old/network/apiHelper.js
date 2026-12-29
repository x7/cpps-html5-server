import { postJson } from "../../shared/network/postJson.js";

export async function postApi(scene, path, body) {
    if(scene.submitting) {
        return null;
    }

    scene.submitting = true;
    const response = await postJson("old/" + path, body);
    scene.submitting = false;

    return response;
}
