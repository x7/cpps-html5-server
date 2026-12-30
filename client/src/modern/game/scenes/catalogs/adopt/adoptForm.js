import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import eventEmitter from "../../../../util/eventEmitter";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { displayError } from "../../error/errorHelper";
import { showAdoptCongrats } from "./adoptCongratsHelper";
import { addTopCenteredText } from "./adoptText.js";
import { addNameInput, addNameMirror, hideNameUntilErrorClosed } from "./nameInput.js";

const NAME_DELAY = 1000;

export function createAdoptForm(scene, layout, addPuffle) {
    scene.layout = layout;
    scene.checkedNames = {};
    scene.nameApproved = false;

    const blocker = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    addFrame(scene, "background");
    addPuffle(scene);

    addLabel(scene, layout.title, "Ready to adopt\nyour new puffle?");
    addLabel(scene, layout.price, String(scene.puffle.price));

    scene.inputBackground = addFrame(scene, "input/userTypes");
    scene.spinner = addFrame(scene, "spinner/1");
    scene.spinner.visible = false;
    scene.defaultText = addLabel(scene, layout.defaultName, "Choose a name");
    createErrorBubble(scene);

    createAdoptButton(scene);
    createNameInput(scene);
    createCloseButton(scene);

    scene.onPuffleName = (packet) => onPuffleName(scene, packet);
    scene.onPuffleAdopted = (packet) => onPuffleAdopted(scene, packet);
    eventEmitter.on("puffle-name", scene.onPuffleName);
    eventEmitter.on("puffle-adopted", scene.onPuffleAdopted);
    scene.events.once("shutdown", () => {
        eventEmitter.off("puffle-name", scene.onPuffleName);
        eventEmitter.off("puffle-adopted", scene.onPuffleAdopted);
    });
}

function createErrorBubble(scene) {
    scene.errorBubble = addFrame(scene, "errorBubble");
    scene.errorBubble.visible = false;

    scene.errorText = addLabel(scene, scene.layout.error, "Please choose another name");
    scene.errorText.setDepth(1);
    scene.errorText.visible = false;
}

function createAdoptButton(scene) {
    const { adopt, hasBadge } = scene.layout;
    const button = addFrame(scene, "adoptOff");
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, getFrame(scene, "adopt"));
    button.on("pointerup", () => {
        if(scene.nameApproved) {
            sendPufflePacket("adopt", { type: scene.puffle.type, subtype: scene.puffle.subtype, name: scene.nameInput.node.value });
        }
    });

    const showBadge = hasBadge && ClientPenguin.getClient().isMember();
    if(showBadge) {
        addFrame(scene, "badge");
    }

    scene.adoptText = addLabel(scene, { ...adopt, x: showBadge ? adopt.memberX : adopt.x }, "Adopt");
    scene.adoptButton = button;
    setAdoptEnabled(scene, false);
}

function createCloseButton(scene) {
    const closeButton = addFrame(scene, "close");
    closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    if(closeButton.texture.has(getFrame(scene, "closeOver"))) {
        addButtonStates(closeButton, getFrame(scene, "close"));
    }

    closeButton.on("pointerup", () => scene.sceneManager.stop(scene.scene.key));
}

function setAdoptEnabled(scene, enabled) {
    const { style, disabledColor } = scene.layout.adopt;
    scene.nameApproved = enabled;
    scene.adoptButton.input.enabled = enabled;
    scene.adoptButton.setFrame(getFrame(scene, enabled ? "adopt" : "adoptOff"));
    scene.adoptText.setColor(enabled ? style.color : disabledColor);
}

function createNameInput(scene) {
    const { nameBox } = scene.layout;
    const input = addNameInput(scene, nameBox);
    input.node.addEventListener("input", () => onNameInput(scene));
    scene.nameInput = input;
    scene.nameMirror = addNameMirror(scene, nameBox);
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
    scene.nameTimer = scene.time.delayedCall(NAME_DELAY, () => sendPufflePacket("check_name", { name: node.value }));
}

function onPuffleName(scene, packet) {
    scene.checkedNames[packet.name] = packet.valid;
    if(packet.name !== scene.nameInput.node.value) {
        return;
    }

    setInputState(scene, packet.valid ? "nameApproved" : "nameRejected");
}

export function showAdoptionError(packet) {
    displayError({ key: packet.errorKey, replacements: { "%number%": packet.max } });
}

export function finishAdoption(packet, scenes, options = {}) {
    if(!packet.success) {
        showAdoptionError(packet);
        return false;
    }

    for(const name of scenes) {
        getSceneManager().stop(name);
    }

    showAdoptCongrats(packet.puffle, options);

    return true;
}

function onPuffleAdopted(scene, packet) {
    const adopted = finishAdoption(packet, scene.layout.closes);
    if(!adopted) {
        hideNameUntilErrorClosed(scene);
    }
}

function setInputState(scene, state) {
    scene.inputBackground.setFrame(getFrame(scene, `input/${state}`));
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
    const { atlas } = scene.layout;
    const key = `${atlas}_spinner`;
    if(!scene.anims.exists(key)) {
        const frames = scene.anims.generateFrameNames(atlas, { prefix: getFrame(scene, "spinner/"), start: 1, end: 20 });
        scene.anims.create({ key, frames, frameRate: 24, repeat: -1 });
    }

    scene.spinner.play(key);
}

function toTitleCase(text) {
    return text.toLowerCase().replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());
}

function addLabel(scene, { x, y, style, originX }, text) {
    const label = addTopCenteredText(scene, x, y, text, style);
    label.setOrigin(originX ?? 0.5, 0);

    return label;
}

function getFrame(scene, name) {
    return `${scene.layout.atlas}/${name}`;
}

export function addFrame(scene, name) {
    const image = scene.add.sprite(0, scene.layout.y, scene.layout.atlas, getFrame(scene, name));
    image.setOrigin(0, 0);

    return image;
}
