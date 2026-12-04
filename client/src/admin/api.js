const BASE = "/api/admin";

export async function request(method, path, body) {
    const options = {
        method: method,
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-Cpps-Admin": "1" }
    };
    if(body != null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(BASE + path, options);
    const data = await response.json().catch(() => ({}));
    if(response.status === 401 && path !== "/login") {
        window.dispatchEvent(new Event("moderation-signed-out"));
    }

    if(!response.ok) {
        throw new Error(data.error ?? "Something went wrong");
    }

    return data;
}
