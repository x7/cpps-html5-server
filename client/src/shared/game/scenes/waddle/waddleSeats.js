export function getMatSeats(matTrigger, distanceFromMiddle, seatHeight = 0) {
	const middle = matTrigger.getCenter();
	const y = middle.y - seatHeight;

	return [
		{ x: middle.x - distanceFromMiddle, y, facing: "right" },
		{ x: middle.x + distanceFromMiddle, y, facing: "left" }
	];
}
