import eventEmitter from "../../../../util/eventEmitter";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { displayError } from "../../error/errorHelper";
import { showAdoptionError } from "./adoptForm.js";
import { addNameInput, addNameMirror, hideNameUntilErrorClosed } from "./nameInput.js";

// naming and adopting the puffles you get from a quest

export function setupQuestAdoption(scene, { type, popup, nameBox, onAdopted }) {
    scene.adoption = { type, popup, onAdopted, pendingName: null };
    scene.nameInput = addNameInput(scene, nameBox);
    scene.nameMirror = addNameMirror(scene, nameBox);

    const onPuffleName = (packet) => adoptNamedPuffle(scene, packet);
    const onPuffleAdopted = (packet) => finishQuestAdoption(scene, packet);
    eventEmitter.on("puffle-name", onPuffleName);
    eventEmitter.on("puffle-adopted", onPuffleAdopted);
    scene.events.once("shutdown", () => {
        eventEmitter.off("puffle-name", onPuffleName);
        eventEmitter.off("puffle-adopted", onPuffleAdopted);
    });
}

export function adoptQuestPuffle(scene) {
    const { adoption } = scene;
    const name = scene.nameInput.node.value.trim();
    if(adoption.pendingName != null) {
        return;
    }

    if(name.length === 0) {
        showNameError(scene);
        return;
    }

    if(!checkMember(scene, adoption.popup)) {
        return;
    }

    adoption.pendingName = name;
    sendPufflePacket("check_name", { name: name });
}

function adoptNamedPuffle(scene, packet) {
    const { adoption } = scene;
    if(packet.name !== adoption.pendingName) {
        return;
    }

    if(!packet.valid) {
        adoption.pendingName = null;
        showNameError(scene);
        return;
    }

    sendPufflePacket("adopt", { type: adoption.type, subtype: 0, name: packet.name });
}

function finishQuestAdoption(scene, packet) {
    scene.adoption.pendingName = null;
    if(!packet.success) {
        showAdoptionError(packet);
        hideNameUntilErrorClosed(scene);
        return;
    }

    scene.adoption.onAdopted(packet);
}

function showNameError(scene) {
    displayError({ key: "redemption_puffle_invalid" });
    hideNameUntilErrorClosed(scene);
}
