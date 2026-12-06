import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import ServerPenguin from "../../../game/penguin/serverPenguin";
import { roomManager } from "../../../game/rooms/roomManager";
import { parsePacket } from "../packetUtil";

export function receiveAddPlayerPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.username === ClientPenguin.getClient().getUsername()) {
        return;
    }

    const room = roomManager.getRoom();
    if(room == null) {
        return;
    }

    const penguin = new ServerPenguin(packet.username);
    penguin.setOutfit(packet.color, packet.items);
    penguin.setMember(packet.member);
    room.addPlayer(penguin, packet.x, packet.y, false, room.getRoomName());
}
