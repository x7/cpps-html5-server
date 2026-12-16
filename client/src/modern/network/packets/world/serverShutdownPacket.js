import { getManager } from "../../network";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { SERVER_SHUTDOWN } from "../../../game/scenes/error/errorTypes";

export function receiveServerShutdownPacket() {
    getManager().deactivate();

    displayError({
        key: SERVER_SHUTDOWN,
        callback: () => {
            window.location.reload();
        }
    });
}
