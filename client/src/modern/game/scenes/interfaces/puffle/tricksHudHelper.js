import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getDigCooldown, getMyPuffles, getMyWalkingPuffle, getPuffleBaseColour, setDigCooldown } from "../../../puffles/puffleHelper";
import { getMyPenguin, offDigStateChange, onDigStateChange } from "../../../puffles/puffleTrickHelper";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { showFeatureNotAdded } from "../../error/errorHelper";
import eventEmitter from "../../../../util/eventEmitter";

const ORIGIN = { x: 188, y: 491 };
const BACKGROUND = { x: 164, y: 466, right: 376, bottom: 908 };
const TRICKS = ["nuzzle", "speak", "jumpForward", "standOnHead", "roll", "jumpSpin"];
const CLOSE_DELAY = 2000;
const DIG_COOLDOWN = 120;
const COOLDOWN_FRAMES = 101;
const CONGRATS_START = 102;
const CONGRATS_END = 110;
const FRAME_TIME = 1000 / 24;

export function createTricksHud(scene, puffleIcon) {
    const hud = {
        scene,
        puffleIcon,
        visible: false,
        enabled: true,
        coolDown: false,
        closeTimer: null,
        coolDownTimer: null,
        buttons: [],
        container: scene.add.container(0, 0)
    };
    scene.tricksHud = hud;

    addHudImage(hud, "base").setInteractive();

    for(let i = 0; i < TRICKS.length; i++) {
        hud.buttons.push(createTrickButton(hud, TRICKS[i], i + 1));
    }

    hud.dig = addHudImage(hud, "dig");
    hud.dig.setInteractive({ pixelPerfect: true, useHandCursor: true });
    hud.dig.on("pointerover", () => setDigFrame(hud, "Over"));
    hud.dig.on("pointerout", () => setDigFrame(hud, ""));
    hud.dig.on("pointerup", () => onDigClicked(hud));
    hud.digIcon = addHudImage(hud, "digIcon/1");

    hud.container.visible = false;
    hud.onDigState = (enabled) => setHudEnabled(hud, enabled);
    hud.onWalkingPuffle = () => updatePuffleIcon(hud);
    hud.onPointerMove = (pointer) => checkPointerOut(hud, pointer);
    onDigStateChange(hud.onDigState);
    eventEmitter.on("my-walking-puffle", hud.onWalkingPuffle);
    scene.input.on("pointermove", hud.onPointerMove);

    updatePuffleIcon(hud);
    updateCoolDown(hud);
}

function addHudImage(hud, frame) {
    const image = hud.scene.add.image(ORIGIN.x, ORIGIN.y, "trickshud", `trickshud/${frame}`);
    image.setOrigin(0, 0);
    hud.container.add(image);

    return image;
}

function createTrickButton(hud, trick, trickId) {
    const button = addHudImage(hud, trick);
    button.trick = trick;
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, `trickshud/${trick}`);
    button.on("pointerup", () => {
        if(hud.enabled) {
            sendPufflePacket("trick", { trick: trickId });
        }
    });

    return button;
}

export function openTricksHud(scene) {
    const hud = scene.tricksHud;
    // TODO: puffle_tricks_no_puffle.swf and puffle_tricks_not_walking.swf prompts aren't archived
    if(getMyPuffles().length === 0 || getMyWalkingPuffle() == null) {
        showFeatureNotAdded();
        return;
    }

    if(hud.visible) {
        return;
    }

    hud.visible = true;
    hud.focused = false;
    hud.container.visible = true;
    hud.closeTimer = scene.time.delayedCall(CLOSE_DELAY, () => hideHud(hud));
}

function checkPointerOut(hud, pointer) {
    if(!hud.visible) {
        return;
    }

    const inside = pointer.x > BACKGROUND.x && pointer.x < BACKGROUND.right && pointer.y > BACKGROUND.y && pointer.y < BACKGROUND.bottom;
    if(!hud.focused && inside) {
        hud.focused = true;
        hud.closeTimer?.remove();
        return;
    }

    if(hud.focused && !inside) {
        hideHud(hud);
    }
}

function hideHud(hud) {
    hud.closeTimer?.remove();
    hud.visible = false;
    hud.focused = false;
    hud.container.visible = false;
}

function onDigClicked(hud) {
    if(!hud.enabled) {
        return;
    }

    if(hud.coolDown) {
        getMyPenguin()?.walkingPuffle.showEmote("digFail");
        return;
    }

    sendPufflePacket("dig", { command: true });
    setDigCooldown(DIG_COOLDOWN);
    updateCoolDown(hud);
}

function updateCoolDown(hud) {
    const remaining = getDigCooldown();
    hud.coolDownTimer?.remove();
    hud.coolDown = remaining > 0;
    setDigFrame(hud, "");
    if(!hud.coolDown) {
        return;
    }

    setDigIconFrame(hud, getCoolDownFrame(remaining));
    hud.coolDownTimer = hud.scene.time.addEvent({
        delay: DIG_COOLDOWN * 1000 / COOLDOWN_FRAMES,
        loop: true,
        callback: () => tickCoolDown(hud)
    });
}

function tickCoolDown(hud) {
    const remaining = getDigCooldown();
    if(remaining > 0) {
        setDigIconFrame(hud, getCoolDownFrame(remaining));
        return;
    }

    hud.coolDownTimer.remove();
    hud.coolDown = false;
    setDigFrame(hud, "");
    playCongrats(hud, CONGRATS_START);
}

function getCoolDownFrame(remaining) {
    return Math.min(COOLDOWN_FRAMES, Math.floor(COOLDOWN_FRAMES + 2 - remaining / DIG_COOLDOWN * COOLDOWN_FRAMES));
}

function playCongrats(hud, frame) {
    if(frame > CONGRATS_END) {
        setDigIconFrame(hud, 1);
        return;
    }

    setDigIconFrame(hud, frame);
    hud.scene.time.delayedCall(FRAME_TIME, () => playCongrats(hud, frame + 1));
}

function setDigIconFrame(hud, frame) {
    const name = `trickshud/digIcon/${frame}`;
    hud.digIcon.visible = hud.digIcon.texture.has(name);
    if(hud.digIcon.visible) {
        hud.digIcon.setFrame(name);
    }
}

function setDigFrame(hud, state) {
    if(!hud.enabled) {
        hud.dig.setFrame("trickshud/digOff");
        return;
    }

    const over = state === "Over" && !hud.coolDown;
    hud.dig.setFrame(over ? "trickshud/digOver" : "trickshud/dig");
    hud.dig.input.cursor = hud.coolDown ? "default" : "pointer";
}

function setHudEnabled(hud, enabled) {
    hud.enabled = enabled;
    for(const button of hud.buttons) {
        button.setFrame(enabled ? `trickshud/${button.trick}` : `trickshud/${button.trick}Off`);
        button.input.enabled = enabled;
    }

    setDigFrame(hud, "");
}

function updatePuffleIcon(hud) {
    const puffle = getMyWalkingPuffle();
    const frame = puffle == null ? "disabled" : getPuffleBaseColour(puffle);
    hud.puffleIcon.setTexture("trickshud", `trickshud/puffleIcon/${frame}`);
    hud.puffleIcon.setOrigin(0, 0);
    hud.puffleIcon.setPosition(ORIGIN.x, ORIGIN.y);
}

export function destroyTricksHud(scene) {
    const hud = scene.tricksHud;
    if(hud == null) {
        return;
    }

    offDigStateChange(hud.onDigState);
    eventEmitter.off("my-walking-puffle", hud.onWalkingPuffle);
    scene.input.off("pointermove", hud.onPointerMove);
    scene.tricksHud = null;
}
