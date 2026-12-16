import { getManager } from "../../network.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { SERVER_SHUTDOWN } from "../../../game/scenes/error/errorTypes.js";

export function receiveServerShutdownPacket() {
    getManager().deactivate();

    displayError({
        key: SERVER_SHUTDOWN,
        callback: () => {
            window.location.reload();
        }
    });
}
