import { refreshAmulet, setPlayerGems } from "../../../../shared/game/penguin/amulet.js";
import { getCardPlayer, getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/cardPlayer.js";
import { PACKET_GET_GEMS } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendGetGemsPacket(username) {
    sendGatewayPacket(PACKET_GET_GEMS, { "target": username });
}

export function receiveGemsPacket(response) {
    const { username, gems } = parsePacket(response.body);
    setPlayerGems(username, gems);
    const card = getOpenPlayerCard();
    if(card == null || getCardPlayer(card).username !== username) {
        return;
    }

    refreshAmulet(card.paperDoll.items, "paper", username);
    refreshAmulet(card.inventoryGrid, "icons", username);
}
