import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { refreshCoinTexts, showBuyItemPrompt } from "../../../game/scenes/prompt/buyItemHelper";
import { PACKET_BUY_ITEM } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendBuyItemPacket(itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_ITEM, { "item_id": itemId, "confirm": confirm });
}

export function sendMascotItemPacket(mascot, confirm) {
    sendGatewayPacket(PACKET_BUY_ITEM, { "mascot": mascot, "confirm": confirm });
}

export function receiveBuyItemPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setCoins(packet.coins);
    refreshCoinTexts();

    if(!packet.success) {
        displayError({ key: packet.errorKey, replacements: { "%type%": "this item" } });
        return;
    }

    showBuyItemPrompt(packet.item, packet.bought);
}
