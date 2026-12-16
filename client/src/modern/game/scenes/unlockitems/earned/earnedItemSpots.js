const MIDDLE_ROW = 270;
const TOP_ROW = 110;
const BOTTOM_ROW = 430;
const ROWS = [MIDDLE_ROW, TOP_ROW, BOTTOM_ROW];

const ITEMS_BEFORE_NEW_ROW = 5;
const MAX_ITEMS = 30;
const ITEM_SPACING = 150;

export function getItemSpots(scene, itemCount) {
	const shownItems = Math.min(itemCount, MAX_ITEMS);
	const rowsNeeded = Math.min(Math.ceil(shownItems / ITEMS_BEFORE_NEW_ROW), ROWS.length);
	const itemsPerRow = Math.ceil(shownItems / rowsNeeded);
	const spots = [];
	
	for(let item = 0; item < shownItems; item++) {
		const row = Math.floor(item / itemsPerRow);
		const column = item % itemsPerRow;
		const itemsInRow = Math.min(itemsPerRow, shownItems - row * itemsPerRow);
		const rowWidth = (itemsInRow - 1) * ITEM_SPACING;
		spots.push({ x: (scene.scale.width - rowWidth) / 2 + column * ITEM_SPACING, y: ROWS[row] });
	}

	return spots;
}
