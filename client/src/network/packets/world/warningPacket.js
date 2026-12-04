import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { showBanPrompt } from "../../../game/scenes/banning/banPromptHelper";
import { parsePacket } from "../packetUtil";

export function receiveWarningPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().showBannedChat(packet.message);
    showBanPrompt({ type: "warning", hours: null, onClose: null });
}
