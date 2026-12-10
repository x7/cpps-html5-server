import { getManager } from "../../network.js";
import { parsePacket } from "../packetUtil.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { AUTO_BAN } from "../../../game/scenes/error/errorTypes.js";

export function receiveModerationPacket(response) {
    const packet = parsePacket(response.body);
    getManager().deactivate();

    displayError({
        key: AUTO_BAN,
        replacements: { "%badword%": packet.badword },
        callback: () => {
            window.location.reload();
        }
    });
}
