import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { parsePacket, removePlayerByUsername } from "../packetUtil.js";

export function receiveLeaveRoomPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    if(packet.room !== client.getCurrentRoom() || packet.penguin.username === client.getUsername()) {
        return;
    }

    removePlayerByUsername(packet.penguin.username);
}
