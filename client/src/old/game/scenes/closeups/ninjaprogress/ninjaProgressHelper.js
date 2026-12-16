import { openBook } from "./ninjaProgressBook.js";

const BELTS = ["white", "yellow", "orange", "green", "blue", "red", "purple", "brown", "black"];
const BLACK_BELT = 9;
export const NO_BELT_ALPHA = 0.25;
export const BAR = { x: 507.8, scale: 2.56, fillX: 518, fillY: 467, first: -198.3, end: 4.05, step: 202.35 / 99, textRight: 24.4 };

export function showBook(scene) {
	scene.view.visible = false;
	openBook(scene.book, () => {
		scene.view.visible = true;
	});
}

export function setNinjaLevel(scene, rank, percent) {
	scene.currentBelt.alpha = rank > 0 ? 1 : NO_BELT_ALPHA;
	scene.currentBelt.setFrame("ninjaprogress/belt_" + BELTS[Math.max(rank, 1) - 1]);
	scene.nextBelt.setFrame("ninjaprogress/belt_" + BELTS[Math.min(rank, BLACK_BELT - 1)]);
	setProgress(scene, percent);

	if(rank < BLACK_BELT) {
		return;
	}

	for(const part of [scene.barTrack, scene.barFill, scene.percent, scene.nextBelt, scene.nextBeltLabel]) {
		part.visible = false;
	}

	scene.blackBelt.visible = true;
}

function setProgress(scene, percent) {
	const barEnd = BAR.first + BAR.step * (Math.max(percent, 1) - 1);
	scene.barFill.x = BAR.fillX + (barEnd - BAR.end) * BAR.scale;
	scene.percent.text = `${percent}%`;
	scene.percent.x = BAR.x + (BAR.textRight + barEnd - BAR.first) * BAR.scale;
}
