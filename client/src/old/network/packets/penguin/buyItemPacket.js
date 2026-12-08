import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { refreshCoinTexts, showBuyItemError, showBuyItemPrompt } from "../../../game/scenes/prompt/buyItemHelper.js";
import { PACKET_BUY_ITEM } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendBuyItemPacket(itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_ITEM, { "item_id": itemId, "confirm": confirm });
}

export function receiveBuyItemPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setCoins(packet.coins);
    refreshCoinTexts();

    if(!packet.success) {
        showBuyItemError(packet.errorKey);
        return;
    }

    showBuyItemPrompt(packet.item, packet.bought);
}
