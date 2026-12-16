import { getApiUrl } from "./serverUrl.js";

export async function postJson(path, body) {
    const request = await fetch(getApiUrl(path), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    }).catch(() => null);

    if(request == null) {
        return { "errorKey": "server_connection_failed" };
    }

    return await request.json();
}
