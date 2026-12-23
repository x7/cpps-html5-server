import { getManager } from "../../network.js";
import { parsePacket } from "../packetUtil.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { AUTO_BAN, BAN_DURATION, BAN_FOREVER, KICK } from "../../../game/scenes/error/errorTypes.js";

export function receiveModerationPacket(response) {
    const packet = parsePacket(response.body);
    getManager().deactivate();

    displayError({
        ...getModerationError(packet),
        callback: () => {
            window.location.reload();
        }
    });
}

function getModerationError({ prompt, badword, hours }) {
    if(prompt === AUTO_BAN) {
        return { key: AUTO_BAN, replacements: { "%badword%": badword } };
    }

    if(prompt === KICK) {
        return { key: KICK };
    }

    if(hours == null) {
        return { key: BAN_FOREVER };
    }

    return { key: BAN_DURATION, replacements: { "%0": hours, "%1": hours === 1 ? "hour" : "hours" } };
}
