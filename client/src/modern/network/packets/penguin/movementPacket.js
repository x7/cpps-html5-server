import { getSceneManager } from "../../../main";
import { getGameClock } from "../../../../shared/game/penguin/walkReport.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { PACKET_PLAYER_MOVEMENT, PACKET_WALK_DONE } from "../../packetTypes";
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
    const client = ClientPenguin.getClient();

    sendGatewayPacket(PACKET_PLAYER_MOVEMENT, {
        "x": x,
        "y": y,
        "pose": pose,
        "fromX": client.getX(),
        "fromY": client.getY(),
        "clock": getGameClock(client)
    });
}

export function sendWalkDonePacket(x, y, time, clock) {
    sendGatewayPacket(PACKET_WALK_DONE, { "x": x, "y": y, "time": time, "clock": clock });
}
