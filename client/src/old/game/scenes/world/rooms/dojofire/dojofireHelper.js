import { setupWaddles } from "../../waddles/waddleHelper.js";
import { joinWithDeck } from "../dojo/dojoHelper.js";
import { SCENE_GAME_CARD_JITSU_FIRE } from "../../../sceneNames.js";
import { createFireGame, FIRE_DECK_PROMPT, FIRE_MATS } from "../../../../../../shared/game/scenes/waddle/fireMats.js";

const FIRE_DECK = 8006;

export function setupFireMats(scene) {
	setupWaddles(scene, createFireGame(SCENE_GAME_CARD_JITSU_FIRE), FIRE_MATS);
}

export function onFireWaddle(scene, id) {
	joinWithDeck(scene, id, FIRE_DECK, FIRE_DECK_PROMPT);
}
