const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getDate(timezone) {
    return new Date(new Date().toLocaleString("en-US", { timeZone: timezone }));
}

export function getCurrentDay(timezone) {
    return DAYS[getDate(timezone).getDay()];
}

export function getCurrentHour(timezone) {
    return getDate(timezone).getHours();
}

export function getCurrentMinute(timezone) {
    return getDate(timezone).getMinutes();
}
