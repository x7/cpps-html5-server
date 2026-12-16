const MOST_SEATS = 4;
const FIRST_ROW_Y = 278;
const ROW_SPACING = 52;

const OWN_ICON = "icon:3";
const PLAYER_ICON = "icon:4";
const WAITING_ICON = "icon:6";
const DEGREES_PER_SECOND = 432;

export function createRows(scene, nameStyle) {
	const rows = [];
	for(let seat = 0; seat < MOST_SEATS; seat++) {
		rows.push(createRow(scene, FIRST_ROW_Y + seat * ROW_SPACING, nameStyle));
	}

	return rows;
}

function createRow(scene, y, nameStyle) {
	const background = scene.add.image(1104, y, "waddle", "row");
	const icon = scene.add.image(968, y, "waddle", WAITING_ICON);
	const name = scene.add.text(998, y, "", nameStyle);
	name.setOrigin(0, 0.5);

	return { background, icon, name };
}

export function refreshWaddle(scene) {
	const players = scene.room.waddles?.[scene.waddle] ?? [];
	scene.rows.forEach((row, seat) => {
		const hasSeat = seat < players.length;
		row.background.visible = hasSeat;
		row.icon.visible = hasSeat;
		row.name.visible = hasSeat;
		showPlayer(scene, row, players[seat]);
	});
}

function showPlayer(scene, row, player) {
	if(player == null) {
		row.icon.setFrame(WAITING_ICON);
		row.name.setText("Empty");
		return;
	}

	row.icon.setFrame(player.username === scene.getUsername() ? OWN_ICON : PLAYER_ICON);
	row.icon.angle = 0;
	row.name.setText(player.displayName);
}

export function spinWaitingIcons(scene, delta) {
	const waitingRows = scene.rows.filter((row) => row.icon.frame.name === WAITING_ICON);
	for(const row of waitingRows) {
		row.icon.angle += DEGREES_PER_SECOND * delta / 1000;
	}
}
