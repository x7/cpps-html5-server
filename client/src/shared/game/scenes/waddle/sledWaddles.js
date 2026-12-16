import { FOUR_SEAT_SLED, LEFT_TWO_SEAT_SLED, RIGHT_TWO_SEAT_SLED, THREE_SEAT_SLED } from "./waddleIds.js";

const SIT_HEIGHT = 11;
const STEP_OFF_DISTANCE = 75;

const UP = { x: 0, y: -STEP_OFF_DISTANCE };
const UP_LEFT = { x: -STEP_OFF_DISTANCE, y: -STEP_OFF_DISTANCE };
const UP_RIGHT = { x: STEP_OFF_DISTANCE, y: -STEP_OFF_DISTANCE };

const SLEDS = {
	[FOUR_SEAT_SLED]: { facing: "bottom_left", stepOff: UP_RIGHT },
	[THREE_SEAT_SLED]: { facing: "bottom_left", stepOff: UP_RIGHT },
	[LEFT_TWO_SEAT_SLED]: { facing: "down", stepOff: UP },
	[RIGHT_TWO_SEAT_SLED]: { facing: "bottom_right", stepOff: UP_LEFT }
};

export function getSledWaddles(seatImages) {
	const waddles = {};
	for(const [id, { facing, stepOff }] of Object.entries(SLEDS)) {
		waddles[id] = { seats: getSledSeats(seatImages[id], facing), stepOff };
	}

	return waddles;
}

function getSledSeats(seatImages, facing) {
	return seatImages.map((seatImage) => {
		const center = seatImage.getCenter();

		return { x: center.x, y: center.y - SIT_HEIGHT, facing };
	});
}
