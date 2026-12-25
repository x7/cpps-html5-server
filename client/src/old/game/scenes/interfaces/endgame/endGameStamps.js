import { findStamp } from '../../../../../shared/game/scenes/stampbook/stampCounts.js';
import { hideDescription, showDescription } from '../../../../../shared/game/scenes/stampbook/stampDescription.js';
import stampsData from '../../../gamedata/interfaces/stamps.json';

const STAMPS_PER_PAGE = 3;
const STAMP_GAP = 160;
const FIRST_STAMP_X = { 1: 774.8, 2: 690.8, 3: 608.8 };

export function setupStampList(scene, stampIds) {
	const stamps = stampIds.map((id) => findStamp(stampsData.categories, id)).filter((stamp) => stamp != null);
	if(stamps.length === 0) {
		return;
	}

	scene.listedStamps = stamps;
	scene.stampListBg.setFrame(`list/${Math.min(stamps.length, STAMPS_PER_PAGE)}`);
	showStampPage(scene, 0);
}

export function showStampPage(scene, page) {
	const stamps = scene.listedStamps;
	const firstStamp = page * STAMPS_PER_PAGE;
	const pageEnd = firstStamp + STAMPS_PER_PAGE;
	const startX = FIRST_STAMP_X[Math.min(stamps.length, STAMPS_PER_PAGE)];

	scene.stampPage = page;
	scene.stampItems.removeAll(true);
	hideDescription(scene);
	stamps.slice(firstStamp, pageEnd).forEach((stamp, position) => {
		addStamp(scene, stamp, startX + position * STAMP_GAP);
	});

	scene.stampPrev.visible = page > 0;
	scene.stampNext.visible = pageEnd < stamps.length;
}

function addStamp(scene, stamp, x) {
	const image = scene.add.image(x, 0, "endgameStamps", `stamp/${stamp.id}`);
	image.setInteractive({ pixelPerfect: true });
	image.on("pointerover", () => showDescription(scene, stamp, x - 164, scene.endView.stampList.y - 220));
	image.on("pointerout", () => hideDescription(scene));
	scene.stampItems.add(image);
}
