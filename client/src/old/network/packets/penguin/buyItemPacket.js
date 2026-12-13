import { handleBuyResponse, showBuyItemError, showBuyItemPrompt } from "../../../game/scenes/prompt/buyItemHelper.js";
import { PACKET_BUY_ITEM } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendBuyItemPacket(itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_ITEM, { "item_id": itemId, "confirm": confirm });
}

export function sendMascotItemPacket(mascot, confirm) {
    sendGatewayPacket(PACKET_BUY_ITEM, { "mascot": mascot, "confirm": confirm });
}

export function receiveBuyItemPacket(response) {
    handleBuyResponse(parsePacket(response.body), showBuyItemError, showBuyItemPrompt);
}
