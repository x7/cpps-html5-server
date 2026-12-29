import { getApiUrl } from "./serverUrl.js";

export async function postJson(path, body, token = null) {
    return sendRequest("POST", path, token, JSON.stringify(body));
}

export async function getJson(path, token) {
    return sendRequest("GET", path, token);
}

async function sendRequest(method, path, token, body) {
    const headers = { "Content-Type": "application/json" };
    if(token != null) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const request = await fetch(getApiUrl(path), { method, headers, body }).catch(() => null);
    const response = await request?.json().catch(() => null);

    return response ?? { "errorKey": "server_connection_failed" };
}
