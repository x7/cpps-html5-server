import { getWorld, request } from "./api.js";
import { notify } from "./notify.js";

export const UNDO_TIME = 6000;
const RELOAD_TIME = 1500;
const waiting = new Map();

function announce() {
    window.dispatchEvent(new Event("moderation-waiting"));
}

function forget(key) {
    waiting.delete(key);
    announce();
}

async function finish(key) {
    const { path, world, timer, isSent } = waiting.get(key);
    if(isSent) {
        return;
    }

    clearTimeout(timer);
    waiting.get(key).isSent = true;

    try {
        await request("POST", path, {}, world);
        setTimeout(() => forget(key), RELOAD_TIME);
    } catch(error) {
        notify(error.message, "bad");
        forget(key);
    }

    window.dispatchEvent(new Event("moderation-changed"));
}

export function sendLater(path, message) {
    const key = getWorld() + path;
    if(waiting.has(key)) {
        return;
    }

    waiting.set(key, { path: path, world: getWorld(), timer: setTimeout(() => finish(key), UNDO_TIME) });
    announce();
    notify(message, "good", () => {
        if(waiting.has(key) && !waiting.get(key).isSent) {
            clearTimeout(waiting.get(key).timer);
            forget(key);
        }
    });
}

export function isWaiting(path) {
    return waiting.has(getWorld() + path);
}

export function countSending(world, prefix) {
    return [...waiting.keys()].filter((key) => key.startsWith(world + prefix)).length;
}

export function sendAllNow() {
    return Promise.all([...waiting.keys()].map(finish));
}

window.addEventListener("pagehide", sendAllNow);
