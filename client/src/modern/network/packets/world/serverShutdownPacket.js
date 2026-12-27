import { getManager } from "../../network";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { SERVER_SHUTDOWN, TIME_OUT } from "../../../game/scenes/error/errorTypes";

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
