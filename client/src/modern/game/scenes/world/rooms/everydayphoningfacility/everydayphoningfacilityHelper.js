const PHONE_OPEN_ANIMATION = "everydayphoningfacility_phone_screen_open_play";
const PHONE_CLOSE_ANIMATION = "everydayphoningfacility_phone_screen_close_play";
const PHONE_OPEN_START = 11;
const PHONE_OPEN_STOP = 45;
const PHONE_EXPAND = 24;

export function setupPhoneScreen(scene, screen) {
    scene.phoneHovered = false;

    screen.on("animationcomplete", (animation) => {
        if(animation.key === PHONE_CLOSE_ANIMATION) {
            setPhoneFrame(screen, 1);
            return;
        }

        if(!scene.phoneHovered) {
            screen.play(PHONE_CLOSE_ANIMATION);
        }
    });
}

export function phoneRollOver(scene, screen) {
    scene.phoneHovered = true;
    const frame = getPhoneFrame(screen);

    if(frame > 1 && frame <= PHONE_OPEN_STOP) {
        return;
    }

    if(frame > PHONE_OPEN_STOP && frame <= 120) {
        screen.stop();
        setPhoneFrame(screen, PHONE_OPEN_STOP);
        return;
    }

    if(frame > 120 && frame <= 131) {
        screen.play({ key: PHONE_OPEN_ANIMATION, startFrame: PHONE_EXPAND - PHONE_OPEN_START });
        return;
    }

    screen.play(PHONE_OPEN_ANIMATION);
}

export function phoneRollOut(scene, screen) {
    scene.phoneHovered = false;

    if(getPhoneFrame(screen) >= PHONE_OPEN_STOP) {
        screen.play(PHONE_CLOSE_ANIMATION);
    }
}

function getPhoneFrame(screen) {
    return parseInt(screen.frame.name.slice(-4), 10);
}

function setPhoneFrame(screen, frame) {
    screen.setFrame(`phoneScreen/phoneScreen${String(frame).padStart(4, "0")}`);
}
