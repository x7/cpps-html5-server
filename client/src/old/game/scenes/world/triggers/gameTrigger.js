import { showFeatureNotAdded } from "../../error/errorHelper.js";

const GAME_SCENES = {};

export function onGameTrigger(scene, game) {
    const sceneId = GAME_SCENES[game];
    if(sceneId == null) {
        showFeatureNotAdded();
        return;
    }

    scene.sceneManager.start(sceneId);
}
