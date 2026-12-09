import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { getSceneManager } from "../../../../main.js";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { getRoomScene } from "../../../../../shared/game/igloo/iglooHelper";

export function onJoinRoomTrigger(room, x, y) {
    if(getSceneManager().get(getRoomScene(room)) == null) {
        showFeatureNotAdded();
        return;
    }

    sendJoinRoomPacket(room, x, y);
}
