import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { parsePacket, removePlayerByUsername } from "../packetUtil.js";

export function receiveLeaveRoomPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.room !== ClientPenguin.getClient().getCurrentRoom()) {
        return;
    }

    removePlayerByUsername(packet.penguin.username);
}
