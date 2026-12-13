import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { isCurrentRoom, parsePacket, removePlayerByUsername } from "../packetUtil";

export function receiveLeaveRoomPacket(response) {
    const packet = parsePacket(response.body);
    if(!isCurrentRoom(packet) || packet.penguin.username === ClientPenguin.getClient().getUsername()) {
        return;
    }

    removePlayerByUsername(packet.penguin.username);
}
