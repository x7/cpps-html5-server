const CHORD_TIME = 150;

export function isEmoteChord(crosshairTime, event) {
    return crosshairTime != null && event.timeStamp - crosshairTime < CHORD_TIME;
}
