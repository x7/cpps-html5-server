import { setupWaddles } from "../../../waddles/waddleHelper";
import { onCardWaddle } from "../dojoHelper.js";
import { SCENE_GAME_CARD_JITSU_WATER, SCENE_INTERFACE_CARD_WADDLE } from "../../../../sceneNames.js";
import { createWaterGame, WATER_DECK_PROMPT, WATER_MATS } from "../../../../../../../shared/game/scenes/waddle/waterMats.js";

export function setupWaterMats(scene) {
	const waterGame = { ...createWaterGame(SCENE_GAME_CARD_JITSU_WATER), widget: SCENE_INTERFACE_CARD_WADDLE };
	setupWaddles(scene, waterGame, WATER_MATS);
}

export function onWaterWaddle(scene, id) {
	onCardWaddle(scene, id, WATER_DECK_PROMPT);
}
