import { PACKET_THROW_SNOWBALL } from "../../packetTypes.js";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function receiveThrowSnowballPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    player.throwSnowball(packet.x, packet.y);
}

export function sendThrowSnowballPacket(x, y) {
    sendGatewayPacket(PACKET_THROW_SNOWBALL, { "x": x, "y": y });
}
