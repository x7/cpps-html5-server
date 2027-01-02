import { PACKET_GET_PUCK, PACKET_PUCK_MOVE } from "../../packetTypes.js";
import { getGameClock } from "../../../../shared/game/penguin/walkReport.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function receivePuckPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.room === ClientPenguin.getClient().getCurrentRoom()) {
        getRoom()?.ballGame?.receivePuck(packet);
    }
}

export function sendGetPuckPacket() {
    sendGatewayPacket(PACKET_GET_PUCK);
}

export function sendPuckMovePacket(x, y, speedX, speedY) {
    sendGatewayPacket(PACKET_PUCK_MOVE, {
        "x": x,
        "y": y,
        "speedX": speedX,
        "speedY": speedY,
        "clock": getGameClock(ClientPenguin.getClient())
    });
}
