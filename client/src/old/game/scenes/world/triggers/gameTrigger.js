import { showFeatureNotAdded } from "../../error/errorHelper.js";
import { SCENE_GAME_ASTRO_BARRIER, SCENE_GAME_BEAN_COUNTERS, SCENE_GAME_THIN_ICE } from "../../sceneNames.js";

const GAME_SCENES = {
    beans: SCENE_GAME_BEAN_COUNTERS,
    thinice: SCENE_GAME_THIN_ICE,
    astro: SCENE_GAME_ASTRO_BARRIER
};

export function onGameTrigger(scene, game) {
    const sceneId = GAME_SCENES[game];
    if(sceneId == null) {
        showFeatureNotAdded();
        return;
    }

    scene.sceneManager.launch(sceneId);
}
