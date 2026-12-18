import { WATER_BOTTOM_LEFT_MAT, WATER_BOTTOM_RIGHT_MAT, WATER_TOP_LEFT_MAT, WATER_TOP_RIGHT_MAT } from "./waddleIds.js";

export const WATER_DECK_PROMPT = "You need a Water Booster Deck to play.\nPlease see the Sensei first.";

export const WATER_MATS = {
	[WATER_TOP_LEFT_MAT]: {
		seats: [
			{ x: 292, y: 563, facing: "top_right" },
			{ x: 392, y: 533, facing: "bottom_left" }
		],
		exit: { x: 560, y: 515 }
	},
	[WATER_BOTTOM_LEFT_MAT]: {
		seats: [
			{ x: 502, y: 661, facing: "bottom_right" },
			{ x: 555, y: 596, facing: "top_left" }
		],
		exit: { x: 690, y: 640 }
	},
	[WATER_BOTTOM_RIGHT_MAT]: {
		seats: [
			{ x: 1034, y: 672, facing: "bottom_right" },
			{ x: 971, y: 592, facing: "top_left" },
			{ x: 996, y: 629, facing: "down" }
		],
		exit: { x: 835, y: 640 }
	},
	[WATER_TOP_RIGHT_MAT]: {
		seats: [
			{ x: 1117, y: 548, facing: "top_right" },
			{ x: 1152, y: 520, facing: "bottom_left" },
			{ x: 1247, y: 546, facing: "top_right" },
			{ x: 1215, y: 577, facing: "bottom_left" }
		],
		exit: { x: 965, y: 515 }
	}
};

export function createWaterGame(scene) {
	return {
		scene,
		title: "Card-Jitsu Water",
		prompt: "Would you like to practice\nCard-Jitsu Water?",
		loading: "Loading Card-Jitsu Water"
	};
}
