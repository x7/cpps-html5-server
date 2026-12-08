import { PACKET_PLAYER_MOVEMENT } from "../../packetTypes.js";
import { getOtherPlayer, getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function receiveMovementPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    getRoom().movementManager.moveTo(player, packet.x, packet.y);
}

export function sendMovementPacket(x, y, pose) {
    sendGatewayPacket(PACKET_PLAYER_MOVEMENT, { "x": x, "y": y, "pose": pose });
}
