import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper";
import { refreshPaperDoll } from "../../../game/scenes/interfaces/playercard/playerCardDoll.js";
import { PACKET_UPDATE_CLOTHING } from "../../packetTypes";
import { getOtherPlayer, getWaitingPlayer, parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendUpdateClothingPacket(slot, itemId) {
    sendGatewayPacket(PACKET_UPDATE_CLOTHING, { "slot": slot, "item_id": itemId });
}

export function receiveUpdateClothingPacket(response) {
    const packet = parsePacket(response.body);
    const waiting = getWaitingPlayer(packet);
    if(waiting != null && packet.slot === "color") {
        waiting.color = packet.item_id;
        return;
    }

    if(waiting != null) {
        waiting.items = { ...waiting.items, [packet.slot]: packet.item_id };
        return;
    }

    const client = ClientPenguin.getClient();
    let player = getOtherPlayer(packet);
    if(packet.penguin.username === client.getUsername()) {
        player = client;
    }

    if(player == null) {
        return;
    }

    player.setItem(packet.slot, packet.item_id);

    const playerCard = getOpenPlayerCard(player.getUsername());
    if(playerCard != null) {
        refreshPaperDoll(playerCard);
    }
}
