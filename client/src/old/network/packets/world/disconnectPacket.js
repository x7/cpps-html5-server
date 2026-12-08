import { parsePacket, removePlayerByUsername } from "../packetUtil.js";

export function receiveDisconnectPacket(response) {
    const packet = parsePacket(response.body);
    removePlayerByUsername(packet.username);
}
