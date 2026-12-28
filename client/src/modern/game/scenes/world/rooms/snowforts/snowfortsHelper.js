import { getCurrentDay, getCurrentHour, getCurrentMinute } from "../../../../../util/timeHelper";

// If you wanna change timezone just update it here
const TIMEZONE = "America/Los_Angeles";

function getClockTowerTime() {
    const hour = getCurrentHour(TIMEZONE) % 12 || 12;
    const minute = String(getCurrentMinute(TIMEZONE)).padStart(2, "0");

    return `${hour}:${minute}`;
}

export function updateClockTower(timeText, meridiemText, dayText) {
    timeText.text = getClockTowerTime();
    meridiemText.text = getCurrentHour(TIMEZONE) < 12 ? "AM" : "PM";
    dayText.text = getCurrentDay(TIMEZONE).toUpperCase();
}
