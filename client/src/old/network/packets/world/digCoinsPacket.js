import { showDugCoins } from "../../../../shared/game/scenes/world/rooms/coinDigging.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { PACKET_DIG_COINS } from "../../packetTypes.js";
import { getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendDigCoinsPacket() {
    sendGatewayPacket(PACKET_DIG_COINS);
}

export function receiveDigCoinsPacket(response) {
    const { amount, coins } = parsePacket(response.body);
    ClientPenguin.getClient().setCoins(coins);
    showDugCoins(getRoom(), amount);
}
