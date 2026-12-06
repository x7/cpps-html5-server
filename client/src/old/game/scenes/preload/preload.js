import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { loadScene } from '../loading/loadingHelper.js';
import { SCENE_PRELOAD, SCENE_START_SCREEN } from '../sceneNames.js';
import errorsJson from '../../gamedata/interfaces/errors.json';

export class PreloadScene extends BaseScene {
	constructor() {
		super(SCENE_PRELOAD);
	}

	preloadContent() {
		if(!this.cache.json.exists("error-json")) {
			this.cache.json.add("error-json", errorsJson);
		}
	}

	createContent() {
		loadScene(this, SCENE_START_SCREEN, "Loading Login Screen");
	}
}
