import { PACKET_GET_PUCK, PACKET_PUCK_MOVE } from "../../packetTypes.js";
import { getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function receivePuckPacket(response) {
    getRoom()?.hockeyGame?.receivePuck(parsePacket(response.body));
}

export function sendGetPuckPacket() {
    sendGatewayPacket(PACKET_GET_PUCK);
}

export function sendPuckMovePacket(x, y, speedX, speedY) {
    sendGatewayPacket(PACKET_PUCK_MOVE, { "x": x, "y": y, "speedX": speedX, "speedY": speedY });
}
