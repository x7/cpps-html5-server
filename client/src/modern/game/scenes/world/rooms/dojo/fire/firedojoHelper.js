import { setupWaddles } from "../../../waddles/waddleHelper";
import { onCardWaddle } from "../dojoHelper.js";
import { SCENE_GAME_CARD_JITSU_FIRE } from "../../../../sceneNames.js";
import { createFireGame, FIRE_DECK_PROMPT, FIRE_MATS } from "../../../../../../../shared/game/scenes/waddle/fireMats.js";

export function setupFireMats(scene) {
	setupWaddles(scene, createFireGame(SCENE_GAME_CARD_JITSU_FIRE), FIRE_MATS);
}

export function onFireWaddle(scene, id) {
	onCardWaddle(scene, id, FIRE_DECK_PROMPT);
}
