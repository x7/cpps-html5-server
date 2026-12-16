const INPUT_EVENTS = ["pointermove", "pointerdown", "wheel", "keydown"];
const CHECK_DELAY = 30 * 1000;

let timer = null;
let active = false;

function markActive() {
    active = true;
}

export function watchActivity(sendActive) {
    if(timer != null) {
        return;
    }

    for(const inputEvent of INPUT_EVENTS) {
        window.addEventListener(inputEvent, markActive, { capture: true, passive: true });
    }

    timer = setInterval(() => {
        if(active) {
            active = false;
            sendActive();
        }
    }, CHECK_DELAY);
}
