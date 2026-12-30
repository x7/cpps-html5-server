import Phaser from "phaser";
import { getSceneManager } from "../../../../main";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getMyPuffles, getMyWalkingPuffle, getPuffleBaseColour } from "../../../puffles/puffleHelper";
import { offDigStateChange, onDigStateChange } from "../../../puffles/puffleDigHelper.js";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import eventEmitter from "../../../../util/eventEmitter";
import { SCENE_CLOSEUP_TRICK_PROMPT } from "../../sceneNames";
import { HUD_X, HUD_Y, addHudImage } from "./tricksHudImage";
import { createDigButton, showDigButton } from "./tricksHudDig";

const HUD_AREA = new Phaser.Geom.Rectangle(164, 466, 212, 442);
const CLOSE_DELAY = 2000;
const TRICKS = ["nuzzle", "speak", "jumpForward", "standOnHead", "roll", "jumpSpin"];

export function createTricksHud(scene, puffleIcon) {
    const container = scene.add.container(0, 0);
    container.visible = false;

    const hud = { scene, container, puffleIcon, enabled: true, hovered: false, closeTimer: null };
    scene.tricksHud = hud;
    addHudImage(hud, "base").setInteractive();
    hud.buttons = TRICKS.map((trick, index) => createTrickButton(hud, trick, index + 1));
    createDigButton(hud);
    updatePuffleIcon(hud);

    hud.onDigState = (enabled) => setHudEnabled(hud, enabled);
    hud.onWalkingPuffle = () => updatePuffleIcon(hud);
    hud.onPointerMove = (pointer) => checkHover(hud, pointer);
    onDigStateChange(hud.onDigState);
    eventEmitter.on("my-walking-puffle", hud.onWalkingPuffle);
    scene.input.on("pointermove", hud.onPointerMove);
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
    if(hud.container.visible) {
        return;
    }

    if(getMyPuffles().length === 0) {
        getSceneManager().launch(SCENE_CLOSEUP_TRICK_PROMPT, { prompt: "noPuffle" });
        return;
    }

    if(getMyWalkingPuffle() == null) {
        getSceneManager().launch(SCENE_CLOSEUP_TRICK_PROMPT, { prompt: "notWalking" });
        return;
    }

    hud.container.visible = true;
    hud.hovered = false;
    hud.closeTimer = scene.time.delayedCall(CLOSE_DELAY, () => closeHud(hud));
}

function checkHover(hud, pointer) {
    if(!hud.container.visible) {
        return;
    }

    const isInside = HUD_AREA.contains(pointer.x, pointer.y);
    if(isInside && !hud.hovered) {
        hud.hovered = true;
        hud.closeTimer.remove();
    }

    if(!isInside && hud.hovered) {
        closeHud(hud);
    }
}

function closeHud(hud) {
    hud.closeTimer.remove();
    hud.hovered = false;
    hud.container.visible = false;
}

function setHudEnabled(hud, enabled) {
    hud.enabled = enabled;
    for(const button of hud.buttons) {
        button.setFrame(enabled ? `trickshud/${button.trick}` : `trickshud/${button.trick}Off`);
        button.input.enabled = enabled;
    }

    showDigButton(hud);
}

function updatePuffleIcon({ puffleIcon }) {
    const puffle = getMyWalkingPuffle();
    const icon = puffle == null ? "disabled" : getPuffleBaseColour(puffle);
    puffleIcon.setTexture("trickshud", `trickshud/puffleIcon/${icon}`);
    puffleIcon.setOrigin(0, 0);
    puffleIcon.setPosition(HUD_X, HUD_Y);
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
