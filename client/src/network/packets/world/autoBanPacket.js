import { showBanPrompt } from "../../../game/scenes/banning/banPromptHelper";
import { getManager } from "../../network";
import { parsePacket } from "../packetUtil";

export function receiveAutoBanPacket(response) {
    const packet = parsePacket(response.body);
    getManager().deactivate();

    showBanPrompt({
        type: "inappropriate_words",
        hours: packet.hours,
        onClose: () => {
            window.location.reload();
        }
    });
}
