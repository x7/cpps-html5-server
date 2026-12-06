import { showBanPrompt } from "../../../game/scenes/banning/banPromptHelper";
import { getManager } from "../../network";
import { parsePacket } from "../packetUtil";

export function receiveModerationPacket(response) {
    const packet = parsePacket(response.body);
    getManager().deactivate();

    showBanPrompt({
        type: packet.prompt,
        hours: packet.hours,
        onClose: () => {
            window.location.reload();
        }
    });
}
