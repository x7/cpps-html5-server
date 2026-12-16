import { FIRE_BOTTOM_LEFT_MAT, FIRE_BOTTOM_RIGHT_MAT, FIRE_TOP_LEFT_MAT, FIRE_TOP_RIGHT_MAT } from "./waddleIds.js";

export const FIRE_DECK_PROMPT = "You need a Fire Booster Deck to play.\nPlease see the Sensei first.";

export const FIRE_MATS = {
	[FIRE_TOP_LEFT_MAT]: {
		seats: [
			{ x: 424, y: 532, facing: "top_right" },
			{ x: 526, y: 500, facing: "bottom_left" }
		],
		stepOff: { x: 105, y: 54 }
	},
	[FIRE_TOP_RIGHT_MAT]: {
		seats: [
			{ x: 992, y: 502, facing: "bottom_right" },
			{ x: 1085, y: 536, facing: "top_left" }
		],
		stepOff: { x: -100, y: 51 }
	},
	[FIRE_BOTTOM_LEFT_MAT]: {
		seats: [
			{ x: 403, y: 725, facing: "bottom_right" },
			{ x: 465, y: 756, facing: "top_left" },
			{ x: 547, y: 783, facing: "down" }
		],
		stepOff: { x: 60, y: -90 }
	},
	[FIRE_BOTTOM_RIGHT_MAT]: {
		seats: [
			{ x: 966, y: 751, facing: "top_right" },
			{ x: 1073, y: 715, facing: "bottom_left" },
			{ x: 1026, y: 794, facing: "top_right" },
			{ x: 1139, y: 751, facing: "bottom_left" }
		],
		stepOff: { x: -30, y: -130 }
	}
};

export function createFireGame(scene) {
	return {
		scene,
		title: "Card-Jitsu Fire",
		prompt: "Would you like to practice\nCard-Jitsu Fire?",
		loading: "Loading Card-Jitsu Fire"
	};
}
