import { setupWaddles } from "../../../waddles/waddleHelper";
import { onCardWaddle } from "../dojoHelper.js";
import { SCENE_GAME_CARD_JITSU_FIRE, SCENE_INTERFACE_CARD_WADDLE } from "../../../../sceneNames.js";
import { createFireGame, FIRE_DECK_PROMPT, FIRE_MATS } from "../../../../../../../shared/game/scenes/waddle/fireMats.js";

export function setupFireMats(scene) {
	const fireGame = { ...createFireGame(SCENE_GAME_CARD_JITSU_FIRE), widget: SCENE_INTERFACE_CARD_WADDLE };
	setupWaddles(scene, fireGame, FIRE_MATS);
}

export function onFireWaddle(scene, id) {
	onCardWaddle(scene, id, FIRE_DECK_PROMPT);
}
