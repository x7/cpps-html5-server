import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper";
import { setInventoryItems } from "../../../game/scenes/interfaces/playercard/inventoryHelper";
import { PACKET_GET_INVENTORY } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendGetInventoryPacket() {
    sendGatewayPacket(PACKET_GET_INVENTORY);
}

export function receiveInventoryPacket(response) {
    const packet = parsePacket(response.body);
    const playerCard = getOpenPlayerCard(ClientPenguin.getClient().getUsername());
    if(playerCard == null || !playerCard.isMine) {
        return;
    }

    setInventoryItems(playerCard, packet.items);
}
