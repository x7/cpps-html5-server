import { setupWaddles } from "../../waddles/waddleHelper.js";
import { SCENE_GAME_SLED_RACING } from "../../../sceneNames.js";
import { getSledWaddles } from "../../../../../../shared/game/scenes/waddle/sledWaddles.js";

const SLED_RACING = {
	scene: SCENE_GAME_SLED_RACING,
	title: "Sled Racing",
	prompt: "Would you like to join this\nSled race?"
};

export function setupSleds(scene, seatImages) {
	setupWaddles(scene, SLED_RACING, getSledWaddles(seatImages), seatImages);
}
