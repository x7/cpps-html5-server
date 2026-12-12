import { PACKET_ADOPT_PUFFLE, PACKET_BUY_PUFFLE_CARE_ITEM, PACKET_PUFFLE_CARE, PACKET_PUFFLE_FRAME, PACKET_PUFFLE_INTERACT, PACKET_PUFFLE_MOVE, PACKET_PUFFLE_WALK } from "../../packetTypes.js";
import { getOwnerIgloo, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { showAdoptResult, showCareError, showCareItemPrompt } from "../../../game/scenes/prompt/buyPuffleHelper.js";
import { handleBuyResponse, refreshCoinTexts } from "../../../game/scenes/prompt/buyItemHelper.js";
import { refreshPuffleToy } from "../../../game/scenes/interfaces/puffle/puffleWidgetHelper.js";
import { movePuffle, showPuffleFrame, updatePuffle } from "../../../game/puffles/puffleRoomHelper.js";

export function sendAdoptPufflePacket(type, name, confirm) {
    sendGatewayPacket(PACKET_ADOPT_PUFFLE, { "type": type, "name": name, "confirm": confirm });
}

export function sendPuffleCarePacket(puffleId, action, itemId = null) {
    sendGatewayPacket(PACKET_PUFFLE_CARE, { "puffle_id": puffleId, "action": action, "item_id": itemId });
}

export function sendBuyPuffleCareItemPacket(itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_PUFFLE_CARE_ITEM, { "item_id": itemId, "confirm": confirm });
}

export function receiveBuyPuffleCareItemPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setCareItems(packet.careItems);
    refreshPuffleToy();
    handleBuyResponse(packet, showCareError, showCareItemPrompt);
}

export function sendPuffleInteractPacket(puffleId, kind, furniture, self) {
    sendGatewayPacket(PACKET_PUFFLE_INTERACT, { "puffle_id": puffleId, "kind": kind, "furniture": furniture, "self": self });
}

export function sendPuffleMovePacket(puffleId, x, y) {
    sendGatewayPacket(PACKET_PUFFLE_MOVE, { "puffle_id": puffleId, "x": x, "y": y });
}

export function sendPuffleFramePacket(puffleId, frame) {
    sendGatewayPacket(PACKET_PUFFLE_FRAME, { "puffle_id": puffleId, "frame": frame });
}

export function sendPuffleWalkPacket(puffleId, walking) {
    sendGatewayPacket(PACKET_PUFFLE_WALK, { "puffle_id": puffleId, "walking": walking });
}

export function receiveAdoptPufflePacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setCoins(packet.coins);
    refreshCoinTexts();
    showAdoptResult(packet);
}

export function receivePuffleUpdatePacket(response) {
    const packet = parsePacket(response.body);
    if(packet.coins != null) {
        ClientPenguin.getClient().setCoins(packet.coins);
        refreshCoinTexts();
    }

    if(packet.errorKey != null) {
        showCareError(packet.errorKey);
        return;
    }

    const scene = getOwnerIgloo(packet.owner);
    if(scene == null) {
        return;
    }

    updatePuffle(scene, packet);
}

export function receivePuffleMovePacket(response) {
    const packet = parsePacket(response.body);
    const scene = getOwnerIgloo(packet.owner);
    if(scene == null) {
        return;
    }

    if(packet.frame != null) {
        showPuffleFrame(scene, packet.puffle_id, packet.frame);
        return;
    }

    movePuffle(scene, packet.puffle_id, packet.x, packet.y);
}
