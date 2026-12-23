import { currentFrame } from "./missionLayer.js";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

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

export function setTowerClock({ time, period, day }, inCapitals = false) {
    const now = getPenguinTime();
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    time.setText(`${hours % 12 || 12}:${minutes}`);
    period.setText(hours > 11 ? "PM" : "AM");

    const today = DAYS[now.getDay()];
    day.setText(inCapitals ? today.toUpperCase() : today);
}
