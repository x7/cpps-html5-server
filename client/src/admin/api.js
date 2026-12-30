import { notify } from "./notify.js";

const BASE = "/api/admin";
const WORLD_KEY = "admin-world";

export const WORLDS = [
    { key: "modern", label: "Modern" },
    { key: "old", label: "Old" }
];

const linkedWorld = new URLSearchParams(window.location.search).get("world");
if(WORLDS.some((world) => world.key === linkedWorld)) {
    localStorage.setItem(WORLD_KEY, linkedWorld);
}

let currentWorld = localStorage.getItem(WORLD_KEY) ?? "modern";

export function getWorld() {
    return currentWorld;
}

export function setWorld(world) {
    currentWorld = world;
    localStorage.setItem(WORLD_KEY, world);
}

export async function request(method, path, body, world = currentWorld) {
    const options = {
        method: method,
        credentials: "same-origin",
        // keepalive requests cant carry a picture
        keepalive: method === "POST" && body?.picture == null,
        headers: { "Content-Type": "application/json", "X-Cpps-Admin": "1" }
    };
    if(body != null) {
        options.body = JSON.stringify(body);
    }

    const separator = path.includes("?") ? "&" : "?";
    const response = await fetch(BASE + path + separator + "world=" + world, options);
    const data = await response.json().catch(() => ({}));
    if(response.status === 401 && path !== "/login") {
        window.dispatchEvent(new Event("moderation-signed-out"));
    }

    if(!response.ok) {
        throw new Error(data.error ?? "Something went wrong");
    }

    return data;
}

export async function send(path, body, message) {
    try {
        await request("POST", path, body);
    } catch(error) {
        notify(error.message, "bad");
        return false;
    }

    notify(message, "good");
    window.dispatchEvent(new Event("moderation-changed"));

    return true;
}
