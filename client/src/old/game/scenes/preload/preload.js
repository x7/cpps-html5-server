import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { loadScene } from '../loading/loadingHelper.js';
import { takeLoginData } from '../../../../shared/game/login/loginRedirect.js';
import { SCENE_LOGIN, SCENE_PRELOAD, SCENE_START_SCREEN } from '../sceneNames.js';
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
		const loginData = takeLoginData();
		const firstScene = loginData == null ? SCENE_START_SCREEN : SCENE_LOGIN;

		loadScene(this, firstScene, "Loading Login Screen", loginData ?? {});
	}
}
