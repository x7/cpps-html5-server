import { getGameClock } from "../../../../shared/game/penguin/walkReport.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { PACKET_PLAYER_MOVEMENT, PACKET_WALK_DONE } from "../../packetTypes.js";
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
