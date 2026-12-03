import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { roomManager } from "../../../game/rooms/roomManager";
import { getManager } from "../../network";
import { SERVER_VERIFY_PACKET } from "../../topics";
import { PACKET_THROW_SNOWBALL } from "../../types/packetTypes";

export function receiveThrowSnowballPacket(response) {
    const packet = JSON.parse(response.body);
    const username = packet.penguin.username;

    const clientPenguin = ClientPenguin.getClient();
    if(username === clientPenguin.getUsername()) {
        return;
    }

    const room = roomManager.getRoom();
    if(room == null) {
        return;
    }

    const player = room.getPlayerByUsername(username);
    if(player == null) {
        return;
    }

    player.throwSnowball(packet.x, packet.y);
}

export function throwSnowballPacket(x, y) {
    const networkManager = getManager();
    const data = { "packet_type": PACKET_THROW_SNOWBALL, "x": x, "y": y };
    networkManager.send(SERVER_VERIFY_PACKET, data);
}
