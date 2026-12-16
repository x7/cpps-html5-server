import { SCENE_LOGIN, SCENE_LOGIN_SHARED_DEVICE, SCENE_LOGIN_SHARED_PASSWORD } from "../../../sceneNames.js";
import { hideDomElements } from "../../loginHelper.js";

export function openSavePasswordPrompt(scene) {
	scene.sceneManager.add({
		sceneKey: SCENE_LOGIN_SHARED_PASSWORD,
		scene: null,
		autoStart: false
	});

	hideDomElements(scene.sceneManager.get(SCENE_LOGIN));
	scene.sceneManager.stop(SCENE_LOGIN_SHARED_DEVICE);
	scene.sceneManager.launch(SCENE_LOGIN_SHARED_PASSWORD);
}
