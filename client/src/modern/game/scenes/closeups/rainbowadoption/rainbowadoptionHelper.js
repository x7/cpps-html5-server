import eventEmitter from "../../../../util/eventEmitter";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { displayError } from "../../error/errorHelper";
import { addNameInput, addNameMirror, finishAdoption } from "../../catalogs/adopt/adoptDialogHelper";
import { sendRainbowPuffleQuestPacket } from "../../../../network/packets/quests/rainbowPuffleQuestPacket";
import { isQuestMember, isRainbowAdoptable } from "../../../quests/rainbowPuffleQuest";
import { SCENE_CLOSEUP_RAINBOW_ADOPTION, SCENE_ERROR } from "../../sceneNames";
import { walkToPoint } from "../../world/walkHelper";

const RAINBOW_TYPE = 10;
const STUMP_POINT = { x: 856, y: 406 };
const WALK_ICON = { key: "rainbowadoption", frame: "rainbowadoption/puffleIcon" };
const INVALID_NAME = "redemption_puffle_invalid";
const NAME_INPUT = { x: 1113, y: 471, width: 560, height: 56, fontSize: 40, align: "center" };
const TEXTS = [
    { text: "This rainbow puffle has chosen you!", x: 1134, y: 352, size: 46, width: 748, color: "#2d2d58", font: "cpBurbankSmallBold" },
    { text: "Choose a name", x: 1135, y: 549, size: 40, width: 748, color: "#000000", font: "cpBurbankSmall" },
    { text: "Adopt", x: 1111, y: 671, size: 40, width: 252, color: "#ffffff", font: "cpBurbankSmallBold" }
];

export function trackChosenPuffle() {
    sendRainbowPuffleQuestPacket("get", {});
}

export function showChosenPuffle(scene, puffles) {
    walkToPoint(scene, STUMP_POINT.x, STUMP_POINT.y);
    if(!isRainbowAdoptable() || !isQuestMember() || scene.chosenPuffleShown) {
        return;
    }

    scene.chosenPuffleShown = true;
    for(const [sprite, prefix] of puffles) {
        sprite.play(`${prefix}_cave_btn_down_in_play`);
    }

    const [first, firstPrefix] = puffles[0];
    first.once(`animationcomplete-${firstPrefix}_cave_btn_down_in_play`, () => {
        scene.chosenPuffleShown = false;
        scene.sceneManager.launch(SCENE_CLOSEUP_RAINBOW_ADOPTION);
        for(const [sprite, prefix] of puffles) {
            sprite.play(`${prefix}_idle_play`);
        }
    });
}

export function createRainbowAdoption(scene, adoptButton) {
    scene.adoptParts = [adoptButton];
    for(const line of TEXTS) {
        const text = scene.add.text(line.x, line.y, line.text, {
            fontFamily: line.font,
            fontSize: `${line.size}px`,
            color: line.color,
            align: "center",
            wordWrap: { width: line.width }
        });
        text.setOrigin(0.5, 0.5);
        if(line.text === "Adopt") {
            scene.adoptParts.push(text);
        }
    }

    scene.nameInput = addNameInput(scene, NAME_INPUT);
    scene.nameMirror = addNameMirror(scene, NAME_INPUT);
    scene.pendingName = null;
    scene.onPuffleName = (packet) => onPuffleName(scene, packet);
    scene.onPuffleAdopted = (packet) => onRainbowAdopted(scene, packet);
    eventEmitter.on("puffle-name", scene.onPuffleName);
    eventEmitter.on("puffle-adopted", scene.onPuffleAdopted);
    scene.events.once("shutdown", () => {
        eventEmitter.off("puffle-name", scene.onPuffleName);
        eventEmitter.off("puffle-adopted", scene.onPuffleAdopted);
    });
}

export function adoptRainbowPuffle(scene) {
    const name = scene.nameInput.node.value.trim();
    if(scene.pendingName != null) {
        return;
    }

    if(name.length === 0) {
        showNameError(scene);
        return;
    }

    // TODO: non-members got the members only oops prompt here
    if(!ClientPenguin.getClient().isMember()) {
        return;
    }

    scene.pendingName = name;
    sendPufflePacket("check_name", { name: name });
}

function onPuffleName(scene, packet) {
    if(packet.name !== scene.pendingName) {
        return;
    }

    if(!packet.valid) {
        scene.pendingName = null;
        showNameError(scene);
        return;
    }

    sendPufflePacket("adopt", { type: RAINBOW_TYPE, subtype: 0, name: packet.name });
}

function onRainbowAdopted(scene, packet) {
    scene.pendingName = null;
    if(!finishAdoption(packet, [], { closeWith: [SCENE_CLOSEUP_RAINBOW_ADOPTION], walkIcon: WALK_ICON })) {
        hideNameUntilErrorClosed(scene);
        return;
    }

    scene.nameInput.setVisible(false);
    for(const part of scene.adoptParts) {
        part.visible = false;
    }
}

function showNameError(scene) {
    displayError({ key: INVALID_NAME });
    hideNameUntilErrorClosed(scene);
}

function hideNameUntilErrorClosed(scene) {
    scene.nameMirror.setText(scene.nameInput.node.value);
    scene.nameMirror.visible = true;
    scene.nameInput.setVisible(false);
    scene.scene.get(SCENE_ERROR).events.once("shutdown", () => {
        if(!scene.sys.isActive()) {
            return;
        }

        scene.nameMirror.visible = false;
        scene.nameInput.setVisible(true);
        scene.nameInput.node.focus();
    });
}
