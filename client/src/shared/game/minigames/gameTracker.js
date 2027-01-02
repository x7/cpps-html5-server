import { clearMoves, takeMoves } from "./gameRecorder.js";

const CHECKPOINT_TIME = 5000;

let earned = {};
let startedAt = 0;
let timer = null;
let sendPacket = null;

export function startTracking(scene, send) {
    stopTracking();
    earned = {};
    clearMoves();
    startedAt = performance.now();
    sendPacket = send;
    timer = setInterval(sendCheckpoint, CHECKPOINT_TIME);
    scene.events.once("shutdown", stopTracking);
}

export function stopTracking() {
    clearInterval(timer);
    timer = null;
}

export function trackEarned(type, points, count = 1) {
    if(!(points > 0)) {
        return;
    }

    earned[type] ??= { count: 0, points: 0 };
    earned[type].count += count;
    earned[type].points += points;
}

export function sendCheckpoint() {
    if(timer != null) {
        sendPacket(Math.floor((performance.now() - startedAt) / 1000), earned, takeMoves());
    }
}
