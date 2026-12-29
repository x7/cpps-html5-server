import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import eventEmitter from "../../../../util/eventEmitter";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { displayError } from "../../error/errorHelper";
import { showAdoptCongrats } from "./adoptCongratsHelper";
import { createPuffle } from "./adoptDialogPuffle.js";
import { addTopCenteredText } from "./adoptText.js";
import { addNameInput, addNameMirror, hideNameUntilErrorClosed } from "./nameInput.js";
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_ADOPT_DIALOG } from "../../sceneNames";

const ENABLED_COLOR = "#543810";
const DISABLED_COLOR = "#666666";

const NAME_BOX = {
    x: 1076,
    y: 536,
    width: 259,
    height: 43,
    fontSize: 28
};

export function showAdoptDialog(catalog, puffle) {
    getSceneManager().launch(SCENE_CATALOG_ADOPT_DIALOG, { puffle, catalog });
}

export function createAdoptDialog(scene) {
    const blocker = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    addFrame(scene, "background");
    createPuffle(scene);

    addTopCenteredText(scene, 1106, 311, "Ready to adopt\nyour new puffle?", { fontFamily: "cpBurbankSmall", fontSize: "34px", color: "#000000" });
    addTopCenteredText(scene, 1127, 419, String(scene.puffle.price), { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#000000" });

    scene.inputBackground = addFrame(scene, "input/userTypes");
    scene.spinner = addFrame(scene, "spinner/1");
    scene.spinner.visible = false;
    scene.defaultText = addTopCenteredText(scene, 1102, 516, "Choose a name", { fontFamily: "cpBurbankSmall", fontSize: "30px", color: DISABLED_COLOR });
    createErrorBubble(scene);

    createAdoptButton(scene);
    createNameInput(scene);

    const closeButton = addFrame(scene, "close");
    closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    closeButton.on("pointerup", () => scene.sceneManager.stop(SCENE_CATALOG_ADOPT_DIALOG));

    scene.onPuffleName = (packet) => onPuffleName(scene, packet);
    scene.onPuffleAdopted = (packet) => onPuffleAdopted(scene, packet);
    eventEmitter.on("puffle-name", scene.onPuffleName);
    eventEmitter.on("puffle-adopted", scene.onPuffleAdopted);
}

export function closeAdoptDialog(scene) {
    eventEmitter.off("puffle-name", scene.onPuffleName);
    eventEmitter.off("puffle-adopted", scene.onPuffleAdopted);
}

function createErrorBubble(scene) {
    scene.errorBubble = addFrame(scene, "errorBubble");
    scene.errorBubble.visible = false;

    scene.errorText = addTopCenteredText(scene, 1099, 410, "Please choose another name", { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000", wordWrap: { width: 307 } });
    scene.errorText.setDepth(1);
    scene.errorText.visible = false;
}

function createAdoptButton(scene) {
    const member = ClientPenguin.getClient().isMember();
    const button = addFrame(scene, "adoptOff");
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, "adoptdialog/adopt");
    button.on("pointerup", () => {
        if(scene.nameApproved) {
            sendPufflePacket("adopt", { type: scene.puffle.type, subtype: scene.puffle.subtype, name: scene.nameInput.node.value });
        }
    });

    const badge = addFrame(scene, "badge");
    badge.visible = member;

    const textX = member ? 1157 : 1103;
    scene.adoptText = addTopCenteredText(scene, textX, 750, "Adopt", { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: DISABLED_COLOR });
    scene.adoptButton = button;
    setAdoptEnabled(scene, false);
}

function setAdoptEnabled(scene, enabled) {
    scene.nameApproved = enabled;
    scene.adoptButton.input.enabled = enabled;
    scene.adoptButton.setFrame(enabled ? "adoptdialog/adopt" : "adoptdialog/adoptOff");
    scene.adoptText.setColor(enabled ? ENABLED_COLOR : DISABLED_COLOR);
}

function createNameInput(scene) {
    const input = addNameInput(scene, NAME_BOX);
    input.node.addEventListener("input", () => onNameInput(scene));
    scene.nameInput = input;
    scene.nameMirror = addNameMirror(scene, NAME_BOX);
}

function onNameInput(scene) {
    const node = scene.nameInput.node;
    scene.nameTimer?.remove();
    if(node.value.length === 0) {
        setInputState(scene, "userTypes");
        return;
    }

    const position = node.selectionStart;
    node.value = toTitleCase(node.value);
    node.setSelectionRange(position, position);
    if(node.value.startsWith(" ")) {
        setInputState(scene, "nameRejected");
        return;
    }

    const cached = scene.checkedNames[node.value];
    if(cached != null) {
        setInputState(scene, cached ? "nameApproved" : "nameRejected");
        return;
    }

    setInputState(scene, "loading");
    scene.nameTimer = scene.time.delayedCall(scene.nameDelay, () => sendPufflePacket("check_name", { name: node.value }));
}

function onPuffleName(scene, packet) {
    scene.checkedNames[packet.name] = packet.valid;
    if(packet.name !== scene.nameInput.node.value) {
        return;
    }

    setInputState(scene, packet.valid ? "nameApproved" : "nameRejected");
}

export function finishAdoption(packet, scenes, options = {}) {
    if(!packet.success) {
        displayError({ key: packet.errorKey, replacements: { "%number%": packet.max } });
        return false;
    }

    for(const name of scenes) {
        getSceneManager().stop(name);
    }

    showAdoptCongrats(packet.puffle, options);

    return true;
}

function onPuffleAdopted(scene, packet) {
    const adopted = finishAdoption(packet, [SCENE_CATALOG_ADOPT_DIALOG, SCENE_CATALOG_ADOPT]);
    if(!adopted) {
        hideNameUntilErrorClosed(scene);
    }
}

function setInputState(scene, state) {
    scene.inputBackground.setFrame(`adoptdialog/input/${state}`);
    scene.defaultText.visible = state === "userTypes";
    scene.errorText.visible = state === "nameRejected";
    scene.errorBubble.visible = state === "nameRejected";
    scene.spinner.visible = state === "loading";
    if(state === "loading") {
        playSpinner(scene);
    }

    setAdoptEnabled(scene, state === "nameApproved");
}

function playSpinner(scene) {
    if(!scene.anims.exists("adoptdialog_spinner")) {
        const frames = scene.anims.generateFrameNames("adoptdialog", { prefix: "adoptdialog/spinner/", start: 1, end: 20 });
        scene.anims.create({ key: "adoptdialog_spinner", frames, frameRate: 24, repeat: -1 });
    }

    scene.spinner.play("adoptdialog_spinner");
}

function toTitleCase(text) {
    return text.toLowerCase().replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());
}

function addFrame(scene, frame) {
    const image = scene.add.sprite(0, 165, "adoptdialog", `adoptdialog/${frame}`);
    image.setOrigin(0, 0);

    return image;
}
