import { isCurrentRoom, parsePacket, removePlayerByUsername } from "../packetUtil";

export function receiveLeaveRoomPacket(response) {
    const packet = parsePacket(response.body);
    if(!isCurrentRoom(packet)) {
        return;
    }

    removePlayerByUsername(packet.penguin.username);
}
