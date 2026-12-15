import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getOtherPlayer, parsePacket } from "../packetUtil";

export function receiveBannedMessagePacket(response) {
    const packet = parsePacket(response.body);
    const speaker = getOtherPlayer({ penguin: { username: packet.username } }) ?? ClientPenguin.getClient();
    speaker.showBannedChat(packet.message);
}
