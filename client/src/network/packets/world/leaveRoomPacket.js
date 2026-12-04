import { parsePacket, removePlayerByUsername } from "../packetUtil";

export function receiveLeaveRoomPacket(response) {
    const packet = parsePacket(response.body);
    removePlayerByUsername(packet.penguin.username);
}
