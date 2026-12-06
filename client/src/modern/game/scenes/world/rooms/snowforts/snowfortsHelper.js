import { getCurrentDay, getCurrentHour, getCurrentMinute } from "../../../../../util/timeHelper";

const timezone = "America/Los_Angeles";

export function getClockTowerTime() {
    let currentMin = getCurrentMinute(timezone);
    let currentHour = getCurrentHour(timezone) % 12;

    if(currentHour == 0) {
        currentHour = 12;
    }

    if(currentMin < 10) {
        currentMin = `0${currentMin}`
    }

    return `${currentHour}:${currentMin}`;
}

export function getClockTowerMeridiem() {
    if(getCurrentHour(timezone) < 12) {
        return "AM";
    }

    return "PM";
}

export function getClockTowerDay() {
    const currentDay = getCurrentDay(timezone);
    return currentDay.toUpperCase();
}

export function updateClockTower(timeText, meridiemText, dayText) {
    timeText.text = getClockTowerTime();
    meridiemText.text = getClockTowerMeridiem();
    dayText.text = getClockTowerDay();
}

export function hitClockTarget(clocktower, snowBallManager, snowball, x, y) {
    const targetX = 1301;
    const targetY = 150;
    const radiusX = 18;
    const radiusY = 22;

    const dx = (x - targetX) / radiusX;
    const dy = (y - targetY) / radiusY;
    if(dx * dx + dy * dy > 1) {
        return;
    }

    snowBallManager.removeSnowball(snowball);
    clocktower.play("snowforts_clocktower_hit_animation_play", true);
}
