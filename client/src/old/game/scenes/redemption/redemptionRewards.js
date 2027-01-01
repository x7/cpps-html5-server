import { getAwardList } from "../../../../shared/game/redemption/awardList.js";
import { sendRedemptionPufflePacket } from "../../../network/packets/penguin/redemptionPacket.js";
import { showEarned } from "./earnedAwards.js";
import { clearInput, hideWait, openGoldenCode, openTreasureBook, showError, showView, showWait } from "./redemptionHelper.js";

export const BLOCKED_NAME_CHARACTERS = /[^A-Za-z]/g;

export function handleRedeemResponse(scene, packet) {
    hideWait(scene);

    if(!packet.success) {
        showError(scene, packet.errorKey);
        return;
    }

    if(packet.book != null) {
        openTreasureBook(scene, packet.book);
        return;
    }

    if(packet.golden != null) {
        openGoldenCode(scene, { ranks: packet.golden.ranks });
        return;
    }

    if(packet.goldenReward != null) {
        openGoldenCode(scene, { reward: packet.goldenReward });
        return;
    }

    scene.awards = getAwardList(packet.awards);
    scene.unnamedPuffles = [...packet.awards.puffles];
    if(scene.unnamedPuffles.length > 0 && !packet.puffleRoom) {
        showPufflesMax(scene);
        return;
    }

    showNextReward(scene);
}

export function showNextReward(scene) {
    if(scene.unnamedPuffles.length > 0) {
        showPuffleName(scene);
        return;
    }

    if(scene.awards.length > 0) {
        showEarned(scene, scene.awards);
        return;
    }

    showView(scene, "start");
}

export function skipPuffles(scene) {
    scene.unnamedPuffles = [];
    showNextReward(scene);
}

function showPuffleView(scene, name) {
    for(const image of scene.rewardPuffles) {
        image.setFrame(`redemption/puffle/${scene.unnamedPuffles[0]}`);
    }

    showView(scene, name);
}

function showPuffleName(scene) {
    showPuffleView(scene, "puffleName");
    scene.nameError.visible = false;
    clearInput(scene.puffleNameInput);
}

function showPufflesMax(scene) {
    showPuffleView(scene, "puffleMax");
}

export function submitPuffleName(scene) {
    const name = scene.puffleNameInput.node.value;
    if(name.length == 0) {
        scene.nameError.visible = true;
        return;
    }

    showWait(scene);
    sendRedemptionPufflePacket(scene.unnamedPuffles[0], name);
}

export function handlePuffleResponse(scene, packet) {
    hideWait(scene);

    if(packet.success) {
        showPuffleView(scene, "puffleAdded");
        scene.unnamedPuffles.shift();
        return;
    }

    if(packet.errorKey == "redemption_puffle_invalid") {
        scene.nameError.visible = true;
        clearInput(scene.puffleNameInput);
        return;
    }

    if(packet.errorKey == "redemption_puffles_max") {
        showPufflesMax(scene);
        return;
    }

    showError(scene, packet.errorKey);
    skipPuffles(scene);
}
