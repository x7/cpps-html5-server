import { showFeatureNotAdded } from "../../error/errorHelper.js";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket.js";
import { getIglooRoom, getRoomScene } from "../../../../../shared/game/igloo/iglooHelper.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";

export function onJoinRoomTrigger(scene, room, x = null, y = null) {
    if(scene.sceneManager.get(getRoomScene(room)) == null) {
        showFeatureNotAdded();
        return;
    }

    sendJoinRoomPacket(room, x, y);
}

export function onJoinIglooTrigger(username) {
    const room = getIglooRoom(username);
    if(ClientPenguin.getClient().getCurrentRoom() === room) {
        return;
    }

    sendJoinRoomPacket(room);
}
