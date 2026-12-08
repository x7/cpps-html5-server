import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getRoom, parsePacket } from "../packetUtil.js";

export function receiveAddPlayerPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    if(packet.username === client.getUsername() || packet.room !== client.getCurrentRoom()) {
        return;
    }

    getRoom()?.addPlayer(packet);
}
