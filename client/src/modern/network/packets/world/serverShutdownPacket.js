import { getManager } from "../../network";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { SERVER_SHUTDOWN, SESSION_EXPIRED, TIME_OUT } from "../../../game/scenes/error/errorTypes";
import { reloadToLogin } from "../../../../shared/game/login/loginRedirect.js";

export function receiveServerShutdownPacket() {
    showDisconnected(SERVER_SHUTDOWN);
}

export function receiveTimeOutPacket() {
    showDisconnected(TIME_OUT);
}

export function showSessionExpired() {
    showDisconnected(SESSION_EXPIRED, reloadToLogin);
}

export function showDisconnected(errorKey, callback = () => window.location.reload()) {
    getManager().deactivate();

    displayError({ key: errorKey, callback });
}
