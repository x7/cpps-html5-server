import { getApiUrl } from "../../shared/network/serverUrl.js";
import { SERVER_CONNECTION_FAILED } from "../game/scenes/error/errorTypes.js";

export async function postApi(scene, path, body) {
    if(scene.submitting) {
        return null;
    }

    scene.submitting = true;
    const request = await fetch(getApiUrl("old/" + path), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    }).catch(() => null);
    scene.submitting = false;

    if(request == null) {
        return { "errorKey": SERVER_CONNECTION_FAILED };
    }

    return await request.json();
}
