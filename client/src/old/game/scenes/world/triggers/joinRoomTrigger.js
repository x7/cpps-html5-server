import { showFeatureNotAdded } from "../../error/errorHelper.js";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket.js";

export function onJoinRoomTrigger(scene, room, x = null, y = null) {
    if(scene.sceneManager.get(room) == null) {
        showFeatureNotAdded();
        return;
    }

    sendJoinRoomPacket(room, x, y);
}
