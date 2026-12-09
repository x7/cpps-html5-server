import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { getSceneManager } from "../../../../main.js";
import { showFeatureNotAdded } from "../../error/errorHelper";

export function onJoinRoomTrigger(room, x, y) {
    if(getSceneManager().get(room) == null) {
        showFeatureNotAdded();
        return;
    }

    sendJoinRoomPacket(room, x, y);
}
