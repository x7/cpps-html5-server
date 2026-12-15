const BASE = "/api/admin";
const WORLD_KEY = "admin-world";

const WORLDS = ["modern", "old"];
let currentWorld = localStorage.getItem(WORLD_KEY) ?? "modern";

const linkedWorld = new URLSearchParams(window.location.search).get("world");
if(WORLDS.includes(linkedWorld)) {
    currentWorld = linkedWorld;
    localStorage.setItem(WORLD_KEY, linkedWorld);
}

export function getWorld() {
    return currentWorld;
}

export function setWorld(world) {
    currentWorld = world;
    localStorage.setItem(WORLD_KEY, world);
}

export async function request(method, path, body) {
    const options = {
        method: method,
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-Cpps-Admin": "1" }
    };
    if(body != null) {
        options.body = JSON.stringify(body);
    }

    const sep = path.includes("?") ? "&" : "?";
    const response = await fetch(BASE + path + sep + "world=" + currentWorld, options);
    const data = await response.json().catch(() => ({}));
    if(response.status === 401 && path !== "/login") {
        window.dispatchEvent(new Event("moderation-signed-out"));
    }

    if(!response.ok) {
        throw new Error(data.error ?? "Something went wrong");
    }

    return data;
}
