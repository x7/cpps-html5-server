import { getDigCooldown, setDigCooldown } from "../../../puffles/puffleHelper";
import { getMyPenguin } from "../../../puffles/puffleTrickHelper";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { addHudImage } from "./tricksHudImage";

const COOLDOWN_SECONDS = 120;
const COOLDOWN_FRAMES = 101;
const READY_FRAMES = { start: 102, end: 110 };

export function createDigButton(hud) {
    hud.dig = addHudImage(hud, "dig");
    hud.dig.setInteractive({ pixelPerfect: true, useHandCursor: true });
    hud.dig.on("pointerover", () => showDigButton(hud, true));
    hud.dig.on("pointerout", () => showDigButton(hud));
    hud.dig.on("pointerup", () => dig(hud));

    hud.digIcon = addHudImage(hud, "digIcon/1");
    hud.digIcon.anims.create({
        key: "ready",
        frames: hud.digIcon.anims.generateFrameNames("trickshud", { prefix: "trickshud/digIcon/", ...READY_FRAMES }),
        frameRate: 24
    });
    hud.digIcon.on("animationcomplete", () => hud.digIcon.setFrame("trickshud/digIcon/1"));
    startCooldown(hud);
}

export function showDigButton(hud, isOver = false) {
    if(!hud.enabled) {
        hud.dig.setFrame("trickshud/digOff");
        return;
    }

    const isReady = getDigCooldown() === 0;
    hud.dig.setFrame(isOver && isReady ? "trickshud/digOver" : "trickshud/dig");
    hud.dig.input.cursor = isReady ? "pointer" : "default";
}

function dig(hud) {
    if(!hud.enabled) {
        return;
    }

    if(getDigCooldown() > 0) {
        getMyPenguin()?.walkingPuffle.showEmote("digFail");
        return;
    }

    sendPufflePacket("dig", { command: true });
    setDigCooldown(COOLDOWN_SECONDS);
    startCooldown(hud);
}

function startCooldown(hud) {
    hud.cooldownTimer?.remove();
    showDigButton(hud);
    if(getDigCooldown() === 0) {
        return;
    }

    showCooldown(hud);
    hud.cooldownTimer = hud.scene.time.addEvent({
        delay: COOLDOWN_SECONDS * 1000 / COOLDOWN_FRAMES,
        loop: true,
        callback: () => updateCooldown(hud)
    });
}

function updateCooldown(hud) {
    if(getDigCooldown() > 0) {
        showCooldown(hud);
        return;
    }

    hud.cooldownTimer.remove();
    showDigButton(hud);
    hud.digIcon.play("ready");
}

function showCooldown(hud) {
    const finished = 1 - getDigCooldown() / COOLDOWN_SECONDS;
    const frame = Math.min(Math.floor(finished * COOLDOWN_FRAMES) + 2, COOLDOWN_FRAMES);
    hud.digIcon.stop();
    hud.digIcon.setFrame(`trickshud/digIcon/${frame}`);
}
