import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getRoom, parsePacket } from "../packetUtil.js";
import { addPlayer } from "../../../game/scenes/world/rooms/roomSceneHelper.js";

export function receiveAddPlayerPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    const room = getRoom();
    if(room == null || packet.username === client.getUsername() || packet.room !== client.getCurrentRoom()) {
        return;
    }

    addPlayer(room, packet);
}
