import { SceneManager as BaseSceneManager } from '../../../shared/game/scenes/sceneManager.js';
import { classScenes } from './sceneClasses.js';
import { SCENE_LOADING, SCENE_LOADING_POPUP } from './sceneNames.js';
import { needsLoadingPopup } from './loading/loadingpopup/loadingPopupHelper.js';

export class SceneManager extends BaseSceneManager {
    constructor(game) {
        super(game, classScenes, SCENE_LOADING);
    }

    onLaunch(scene, sceneId) {
        if(needsLoadingPopup(sceneId)) {
            this.showLoadingPopup(scene, sceneId, SCENE_LOADING_POPUP);
        }
    }
}
