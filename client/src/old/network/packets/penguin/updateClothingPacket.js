import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getOpenPlayerCard, isLocalCard } from "../../../game/scenes/interfaces/playercard/cardPlayer.js";
import { drawPaperDoll } from "../../../game/scenes/interfaces/playercard/paperDoll.js";
import { PACKET_UPDATE_CLOTHING } from "../../packetTypes.js";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendUpdateClothingPacket(slot, itemId) {
    sendGatewayPacket(PACKET_UPDATE_CLOTHING, { "slot": slot, "item_id": itemId });
}

export function receiveUpdateClothingPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    const penguin = packet.penguin.username === client.getUsername() ? client : getOtherPlayer(packet);

    penguin?.setItem(packet.slot, packet.item_id);

    const card = getOpenPlayerCard();
    if(card == null) {
        return;
    }

    if(packet.slot === "color" && !isLocalCard(card) && card.cardPlayer.username === packet.penguin.username) {
        card.cardPlayer.color = packet.item_id;
    }

    drawPaperDoll(card);
}
