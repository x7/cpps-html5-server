import { ClientPenguin } from "../../../../penguin/clientPenguin";
import { getBackyardRoom, getIglooRoom } from "../../../../../../shared/game/igloo/iglooHelper";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { closeHint } from "../../../hintHelper";
import { SCENE_INTERFACE_BACKYARD_INFO } from "../../../sceneNames";

const PET_AREA = [776, 550, 1188, 460];

let seenBackyard = false;

export function getBackyardPetArea() {
    return PET_AREA;
}

export function joinBackyard() {
    joinOwnRoom(getBackyardRoom);
}

export function leaveBackyard(scene) {
    closeHint(scene);
    joinOwnRoom(getIglooRoom);
}

export function showBackyardInfo(scene) {
    closeHint(scene);
    scene.sceneManager.launch(SCENE_INTERFACE_BACKYARD_INFO);
}

export function showFirstBackyardInfo(scene) {
    if(seenBackyard) {
        return;
    }

    seenBackyard = true;
    showBackyardInfo(scene);
}

export function closeBackyardInfo(scene) {
    scene.sceneManager.stop(SCENE_INTERFACE_BACKYARD_INFO);
}

function joinOwnRoom(getRoom) {
    onJoinRoomTrigger(getRoom(ClientPenguin.getClient().getUsername()));
}
