import { currentFrame } from "./missionLayer.js";

export function getPenguinTime() {
    return new Date(new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
}

export function setClock(room, hands, cuckoo) {
    const now = getPenguinTime();
    const minutes = now.getMinutes();
    hands.hour.setAngle(now.getHours() * 30 - 90);
    hands.minute.setAngle(minutes * 6);
    const halfHour = minutes % 30 === 0 && now.getSeconds() === 0;
    if(halfHour && currentFrame(cuckoo) === 1) {
        room.play(cuckoo, 2);
    }
}
