import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper.js";
import { PACKET_UPDATE_CLOTHING } from "../../packetTypes.js";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendUpdateClothingPacket(slot, itemId) {
    sendGatewayPacket(PACKET_UPDATE_CLOTHING, { "slot": slot, "item_id": itemId });
}

export function receiveUpdateClothingPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    if(packet.penguin.username !== client.getUsername()) {
        getOtherPlayer(packet)?.setItem(packet.slot, packet.item_id);
        return;
    }

    client.setItem(packet.slot, packet.item_id);
    getOpenPlayerCard()?.refreshPaperDoll();
}
