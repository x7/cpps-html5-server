import eventEmitter from "../../../../util/eventEmitter";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { displayError } from "../../error/errorHelper";
import { finishAdoption } from "../../catalogs/adopt/adoptDialogHelper";
import { addCenteredText } from "../../catalogs/adopt/adoptText.js";
import { addNameInput, addNameMirror } from "../../catalogs/adopt/nameInput.js";
import { sendRainbowPuffleQuestPacket } from "../../../../network/packets/quests/rainbowPuffleQuestPacket";
import { isQuestMember, isRainbowAdoptable } from "../../../quests/rainbowPuffleQuest";
import { SCENE_CLOSEUP_RAINBOW_ADOPTION, SCENE_ERROR } from "../../sceneNames";
import { walkToPoint } from "../../world/walkHelper";

const RAINBOW_TYPE = 10;

const NAME_BOX = {
    x: 1113,
    y: 471,
    width: 560,
    height: 56,
    fontSize: 40,
    align: "center"
};

export function trackChosenPuffle() {
    sendRainbowPuffleQuestPacket("get", {});
}

export function showChosenPuffle(scene, puffles) {
    walkToPoint(scene, 856, 406);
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
    addCenteredText(scene, 1134, 352, "This rainbow puffle has chosen you!", { fontFamily: "cpBurbankSmallBold", fontSize: "46px", color: "#2d2d58", wordWrap: { width: 748 } });
    addCenteredText(scene, 1135, 549, "Choose a name", { fontFamily: "cpBurbankSmall", fontSize: "40px", color: "#000000" });
    const adoptLabel = addCenteredText(scene, 1111, 671, "Adopt", { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
    scene.adoptParts = [adoptButton, adoptLabel];

    scene.nameInput = addNameInput(scene, NAME_BOX);
    scene.nameMirror = addNameMirror(scene, NAME_BOX);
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
    const adopted = finishAdoption(packet, [], {
        closeWith: [SCENE_CLOSEUP_RAINBOW_ADOPTION],
        walkIcon: { key: "rainbowadoption", frame: "rainbowadoption/puffleIcon" }
    });

    if(!adopted) {
        hideNameUntilErrorClosed(scene);
        return;
    }

    scene.nameInput.setVisible(false);
    for(const part of scene.adoptParts) {
        part.visible = false;
    }
}

function showNameError(scene) {
    displayError({ key: "redemption_puffle_invalid" });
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
