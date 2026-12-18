import { setupWaddles } from "../../waddles/waddleHelper.js";
import { joinWithDeck } from "../dojo/dojoHelper.js";
import { SCENE_GAME_CARD_JITSU_WATER } from "../../../sceneNames.js";
import { createWaterGame, WATER_DECK_PROMPT, WATER_MATS } from "../../../../../../shared/game/scenes/waddle/waterMats.js";

const WATER_DECK = 8010;

export function setupWaterMats(scene) {
	setupWaddles(scene, createWaterGame(SCENE_GAME_CARD_JITSU_WATER), WATER_MATS);
}

export function onWaterWaddle(scene, id) {
	joinWithDeck(scene, id, WATER_DECK, WATER_DECK_PROMPT);
}
