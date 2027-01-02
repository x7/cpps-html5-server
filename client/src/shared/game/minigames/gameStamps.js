import { sendCheckpoint } from "./gameTracker.js";

const sentStamps = new Set();
let stampDeps = null;

export function setGameStamps(deps) {
    stampDeps = deps;
}

export function resetGameStamps() {
    sentStamps.clear();
}

export function hasStamp(id) {
    return sentStamps.has(id) || stampDeps.getStamps().includes(id);
}

export function earnStamp(id) {
    if(id == null || hasStamp(id)) {
        return;
    }

    sentStamps.add(id);
    // the server needs the game data first to see that the stamp was earned
    sendCheckpoint();
    stampDeps.sendEarnStamp(id);
}
