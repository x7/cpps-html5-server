import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { parsePacket } from "../packetUtil";

export function receiveBannedMessagePacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().showBannedChat(packet.message);
}
