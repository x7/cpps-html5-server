import { getSceneManager } from "../../../main";
import { PACKET_PLAYER_MOVEMENT } from "../../packetTypes";
import { getOtherPlayer, getWaitingPlayer, parsePacket, sendGatewayPacket } from "../packetUtil";

export function receiveMovementPacket(response) {
    const packet = parsePacket(response.body);
    const waiting = getWaitingPlayer(packet);
    if(waiting != null) {
        waiting.x = packet.x;
        waiting.y = packet.y;
        waiting.animation = null;
        return;
    }

    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    const scene = getSceneManager().getCurrentScene();
    scene.movementManager.moveTo(player, packet.pose, packet.x, packet.y);
}

export function sendMovementPacket(x, y, pose) {
    sendGatewayPacket(PACKET_PLAYER_MOVEMENT, { "x": x, "y": y, "pose": pose });
}
