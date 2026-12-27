import { getManager } from "../../network.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { SERVER_SHUTDOWN, TIME_OUT } from "../../../game/scenes/error/errorTypes.js";

export function receiveServerShutdownPacket() {
    showDisconnected(SERVER_SHUTDOWN);
}

export function receiveTimeOutPacket() {
    showDisconnected(TIME_OUT);
}

export function showDisconnected(errorKey) {
    getManager().deactivate();

    displayError({
        key: errorKey,
        callback: () => {
            window.location.reload();
        }
    });
}
