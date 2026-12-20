import { showMembersOnly } from "../../../../../shared/game/membership/membership.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { displayError } from "../../error/errorHelper";
import { showBuyItemPrompt } from "../../prompt/buyItemHelper";
import { sendBuyEpfItemPacket } from "../../../../network/packets/world/drillsPacket.js";

const GEAR_DIALOGS = { item_in_house: "exists", not_enough_medals: "insufficient" };

export function pressGear(scene, itemId) {
    scene.pendingItem = itemId;
    sendBuyEpfItemPacket(itemId, false);
}

export function confirmGear(scene) {
    setDialog(scene, "confirm", false);
    sendBuyEpfItemPacket(scene.pendingItem, true);
}

export function setDialog(scene, name, visible) {
    for(const part of scene.dialogs[name]) {
        part.visible = visible;
    }
}

export function receiveGearPurchase(scene, packet) {
    const client = ClientPenguin.getClient();
    client.setEpfMedals(packet.medals, client.getEpfCareerMedals());
    if(scene == null || !scene.sys.isActive()) {
        return;
    }

    scene.medalsText.setText(String(packet.medals));
    if(!packet.success) {
        showGearError(scene, packet.errorKey);
        return;
    }

    if(packet.bought) {
        showBuyItemPrompt(packet.item, true);
        return;
    }

    setDialog(scene, "confirm", true);
}

function showGearError(scene, errorKey) {
    if(errorKey === "not_member") {
        showMembersOnly(scene, "epf_gear");
        return;
    }

    if(GEAR_DIALOGS[errorKey]) {
        setDialog(scene, GEAR_DIALOGS[errorKey], true);
        return;
    }

    displayError({ key: errorKey });
}
