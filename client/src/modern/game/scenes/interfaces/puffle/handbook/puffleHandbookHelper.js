import { getSceneManager } from "../../../../../main";
import { runAfterRoomJoin, sendJoinRoomPacket } from "../../../../../network/packets/world/joinRoomPacket.js";
import { ClientPenguin } from "../../../../penguin/clientPenguin";
import { SCENE_CATALOG_ADOPT, SCENE_INTERFACE_PUFFLE_HANDBOOK, SCENE_ROOM_PET_SHOP } from "../../../sceneNames";

export function adoptFromHandbook(puffleName) {
    getSceneManager().stop(SCENE_INTERFACE_PUFFLE_HANDBOOK);
    if(ClientPenguin.getClient().getCurrentRoom() === SCENE_ROOM_PET_SHOP) {
        openAdoptCatalog(puffleName);
        return;
    }

    runAfterRoomJoin(() => openAdoptCatalog(puffleName));
    sendJoinRoomPacket(SCENE_ROOM_PET_SHOP);
}

function openAdoptCatalog(puffleName) {
    getSceneManager().launch(SCENE_CATALOG_ADOPT, { puffleName: puffleName });
}
