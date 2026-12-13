import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import eventEmitter from "../../../../util/eventEmitter";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { displayError } from "../../error/errorHelper";
import { showAdoptCongrats } from "./adoptCongratsHelper";
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_ADOPT_DIALOG } from "../../sceneNames";

const DIALOG_ORIGIN = { x: 0, y: -165 };
const TEXT = {
    title: "Ready to adopt\nyour new puffle?",
    enterName: "Choose a name",
    nameError: "Please choose another name",
    adopt: "Adopt"
};
const COLORS = { active: "#543810", inactive: "#666666", input: "#181a2c" };
const PUFFLE_HOLDER = { x: 470, y: 980, scale: 2.5 };
const ANIMATION_WEIGHTS = [["amb", 5], ["amb2", 2], ["sel", 2]];
const MAX_NAME = 12;
const NAME_INPUT = { x: 1076, y: 536, width: 259, height: 43, fontSize: 28 };

export function showAdoptDialog(catalog, puffle) {
    getSceneManager().launch(SCENE_CATALOG_ADOPT_DIALOG, { puffle, catalog });
}

export function createAdoptDialog(scene) {
    const blocker = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    addFrame(scene, "background");
    createPuffle(scene);

    scene.add.text(1106, 311, TEXT.title, { fontFamily: "cpBurbankSmall", fontSize: "34px", color: "#000000", align: "center" }).setOrigin(0.5, 0);
    scene.add.text(1127, 419, String(scene.puffle.price), { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#000000", align: "center" }).setOrigin(0.5, 0);

    scene.inputBackground = addFrame(scene, "input/userTypes");
    scene.spinner = addFrame(scene, "spinner/1");
    scene.spinner.visible = false;
    scene.defaultText = scene.add.text(1102, 516, TEXT.enterName, { fontFamily: "cpBurbankSmall", fontSize: "30px", color: COLORS.inactive }).setOrigin(0.5, 0);
    scene.errorText = scene.add.text(1099, 410, TEXT.nameError, { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000", align: "center", wordWrap: { width: 307 } }).setOrigin(0.5, 0);
    scene.errorBubble = addFrame(scene, "errorBubble");
    scene.errorBubble.visible = false;
    scene.errorText.setDepth(1);
    scene.errorText.visible = false;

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

function createPuffle(scene) {
    const sprite = scene.add.sprite(PUFFLE_HOLDER.x, PUFFLE_HOLDER.y, "adoptcatalog", `puffle_${scene.puffle.key}_amb_0`);
    sprite.setOrigin(0.5, 0.95);
    sprite.setScale(PUFFLE_HOLDER.scale);
    scene.puffleSprite = sprite;
    playPuffleAnimation(scene);
}

function playPuffleAnimation(scene) {
    const key = `puffle_${scene.puffle.key}_${getWeightedAnimation()}`;
    if(!scene.anims.exists(key)) {
        return;
    }

    scene.puffleSprite.play({ key, repeat: 0 });
    scene.puffleSprite.once("animationcomplete", () => {
        scene.time.delayedCall(scene.animationDelay, () => playPuffleAnimation(scene));
    });
}

function getWeightedAnimation() {
    let total = 0;
    for(const [, weight] of ANIMATION_WEIGHTS) {
        total += weight;
    }

    let roll = Math.floor(Math.random() * total);
    for(const [name, weight] of ANIMATION_WEIGHTS) {
        if(roll < weight) {
            return name;
        }

        roll -= weight;
    }

    return ANIMATION_WEIGHTS[0][0];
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
    scene.adoptText = scene.add.text(textX, 750, TEXT.adopt, { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: COLORS.inactive }).setOrigin(0.5, 0);
    scene.adoptButton = button;
    setAdoptEnabled(scene, false);
}

function setAdoptEnabled(scene, enabled) {
    scene.nameApproved = enabled;
    scene.adoptButton.input.enabled = enabled;
    scene.adoptButton.setFrame(enabled ? "adoptdialog/adopt" : "adoptdialog/adoptOff");
    scene.adoptText.setColor(enabled ? COLORS.active : COLORS.inactive);
}

export function addNameInput(scene, layout) {
    const style = `
        box-sizing: border-box;
        width: ${layout.width}px;
        height: ${layout.height}px;
        font-size: ${layout.fontSize}px;
        font-family: cpBurbankSmallBold;
        text-align: ${layout.align ?? "left"};
        color: ${COLORS.input};
        background: transparent;
        border: none;
        outline: none;
        box-shadow: none;
    `;

    scene.game.domContainer.style.display = "block";
    const input = scene.add.dom(layout.x, layout.y, "input", style);
    input.node.type = "text";
    input.node.autocomplete = "off";
    input.node.spellcheck = false;
    input.node.maxLength = MAX_NAME;
    scene.events.once("shutdown", () => input.destroy());

    return input;
}

export function addNameMirror(scene, layout) {
    const text = scene.add.text(layout.x, layout.y, "", {
        fontFamily: "cpBurbankSmallBold",
        fontSize: `${layout.fontSize}px`,
        color: COLORS.input
    });
    text.setOrigin(layout.align === "center" ? 0.5 : 0, 0.5);
    text.visible = false;

    return text;
}

function createNameInput(scene) {
    const input = addNameInput(scene, NAME_INPUT);
    input.node.addEventListener("input", () => onNameInput(scene));
    scene.nameInput = input;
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
    finishAdoption(packet, [SCENE_CATALOG_ADOPT_DIALOG, SCENE_CATALOG_ADOPT]);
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
    const image = scene.add.sprite(0, 0, "adoptdialog", `adoptdialog/${frame}`);
    image.setDisplayOrigin(DIALOG_ORIGIN.x, DIALOG_ORIGIN.y);

    return image;
}
