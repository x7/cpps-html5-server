import { SCENE_ROOM_IGLOO } from "../../sceneNames";

export function getEditRoom(scene) {
    return scene.sceneManager.get(SCENE_ROOM_IGLOO);
}
