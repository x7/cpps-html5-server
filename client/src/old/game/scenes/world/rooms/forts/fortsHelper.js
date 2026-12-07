export function updateClockTower(timeText, meridiemText, dayText) {
    const format = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        weekday: "long",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

    const parts = {};
    for(const part of format.formatToParts(new Date())) {
        parts[part.type] = part.value;
    }

    timeText.text = parts.hour + ":" + parts.minute;
    meridiemText.text = parts.dayPeriod;
    dayText.text = parts.weekday.toUpperCase();
}
