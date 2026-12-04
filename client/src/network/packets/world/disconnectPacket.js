import { parsePacket, removePlayerByUsername } from "../packetUtil";

export function receiveDisconnectPacket(response) {
    const packet = parsePacket(response.body);
    removePlayerByUsername(packet.username);
}
