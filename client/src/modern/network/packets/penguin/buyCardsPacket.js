import { readPurchase, showPowerCardsPrompt } from "../../../game/scenes/prompt/buyItemHelper";
import { PACKET_BUY_CARDS } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendBuyCardsPacket(confirm) {
    sendGatewayPacket(PACKET_BUY_CARDS, { "confirm": confirm });
}

export function receiveBuyCardsPacket(response) {
    const packet = parsePacket(response.body);
    if(!readPurchase(packet, "Power Cards")) {
        return;
    }

    showPowerCardsPrompt(packet);
}
