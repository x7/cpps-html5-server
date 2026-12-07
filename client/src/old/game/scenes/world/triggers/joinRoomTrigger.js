import { showLoading, switchScene } from "../../loading/loadingHelper.js";
import { showFeatureNotAdded } from "../../error/errorHelper.js";

export function onJoinRoomTrigger(scene, room, x, y) {
    const nextRoom = scene.sceneManager.get(room);
    if(nextRoom == null) {
        showFeatureNotAdded();
        return;
    }

    const text = "Joining " + nextRoom.roomName;

    showLoading(scene, text);
    switchScene(scene, room, text, { x: x, y: y });
}
