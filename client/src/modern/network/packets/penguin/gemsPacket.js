import { refreshAmulet, setPlayerGems } from "../../../../shared/game/penguin/amulet.js";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper.js";
import { PACKET_GET_GEMS } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendGetGemsPacket(username) {
    sendGatewayPacket(PACKET_GET_GEMS, { "target": username });
}

export function receiveGemsPacket(response) {
    const { username, gems } = parsePacket(response.body);
    setPlayerGems(username, gems);
    const card = getOpenPlayerCard(username);
    if(card == null) {
        return;
    }

    refreshAmulet(card.paperDoll.items, "paper", username);
    if(card.isMine) {
        refreshAmulet(card.inventoryGrid, "icons", username);
    }
}
