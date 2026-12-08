import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper.js";
import { PACKET_GET_INVENTORY } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendGetInventoryPacket() {
    sendGatewayPacket(PACKET_GET_INVENTORY);
}

export function receiveInventoryPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setInventory(packet.items);
    getOpenPlayerCard()?.refreshInventory();
}
