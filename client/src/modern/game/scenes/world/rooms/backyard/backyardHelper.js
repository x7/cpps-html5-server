import Phaser from "phaser";
import { ClientPenguin } from "../../../../penguin/clientPenguin";
import { getBackyardRoom, getIglooRoom } from "../../../../../../shared/game/igloo/iglooHelper";
import { getSpots } from "../../../../../../shared/game/igloo/iglooFloor.js";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { closeHint } from "../../../hintHelper";
import { SCENE_INTERFACE_BACKYARD_INFO } from "../../../sceneNames";

let seenBackyard = false;

export function getBackyardSpots(petArea) {
    const bounds = petArea.getBounds();
    const area = new Phaser.Geom.Ellipse(bounds.centerX, bounds.centerY, bounds.width, bounds.height);

    return getSpots(bounds, (x, y) => area.contains(x, y));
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
