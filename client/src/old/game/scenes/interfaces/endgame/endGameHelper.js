import { hasDoubleCoins, isJustCompleted } from '../../../../../shared/game/minigames/minigames.js';

const GAUGE_X = 760;
const GAUGE_SCALE = 2.56;
const GAUGE_SLIDE = 186.3;
const LABEL_START = -97;
const LABEL_PADDING = 5;

const TOP = { title: [432.5, 130.1], coins: [440, 226.4], stamps: [439.8, 371.4], close: [1077.2, 132.1] };
const LAYOUT = {
	progress: { ...TOP, gauge: true },
	congrats: { ...TOP, info: [761.9, 684.9, 584] },
	completed: { title: [432.5, 212.1], coins: [440, 320.4], stamps: [439.8, 466], close: [1077.2, 214.1], info: [765, 616.9, 686] },
	noNewStamps: { ...TOP, gauge: true, howto: true },
	howto: { close: [1069.2, 147.7] },
	noStamps: { title: [432.5, 378.1], coins: [440, 486.4], close: [1077.2, 380.1] }
};

export function showEndFrame(scene, frame) {
	const layout = LAYOUT[frame];
	const view = scene.endView;
	view.frame.setFrame(`frame/${frame}`);
	view.howtoButton.visible = layout.howto === true;
	view.howtoText.visible = layout.howto === true;
	for(const piece of view.gauge) {
		piece.visible = layout.gauge === true;
	}

	placeGroup(view.title, layout.title);
	placeGroup(view.coins, layout.coins);
	placeGroup(view.stamps, layout.stamps);
	placeGroup(view.close, layout.close);

	view.info.visible = layout.info != null;
	if(layout.info != null) {
		view.info.setPosition(layout.info[0], layout.info[1]);
		view.info.setWordWrapWidth(layout.info[2]);
	}
}

function placeGroup(group, pos) {
	group.visible = pos != null;
	if(pos != null) {
		group.setPosition(pos[0], pos[1]);
	}
}

export function getCoinsText(packet) {
	if(hasDoubleCoins(packet)) {
		return `${packet.earned / 2} x 2 = ${packet.earned} coins`;
	}

	return packet.earned === 1 ? "1 coin" : `${packet.earned} coins`;
}

export function getInfoText(packet, gameName) {
	if(!hasDoubleCoins(packet)) {
		return "";
	}

	if(isJustCompleted(packet)) {
		return `Congratulations, all ${gameName} stamps earned. Double coin bonus!`;
	}

	return "Congratulations, double coin bonus!";
}

export function setGauge(scene, packet) {
	const view = scene.endView;
	const percent = Math.floor(100 * packet.gameStamps / packet.totalGameStamps);
	const slide = GAUGE_SLIDE * (1 - percent / 100);
	view.gaugeBar.x = GAUGE_X - slide * GAUGE_SCALE;

	const label = view.gaugeText;
	label.setText(`${percent}%`);

	const right = GAUGE_SLIDE - slide;
	const width = label.width / GAUGE_SCALE;
	if(slide < width + LABEL_PADDING) {
		label.x = GAUGE_X + (LABEL_START + right - width - LABEL_PADDING) * GAUGE_SCALE;
		label.setColor("#333333");
		return;
	}

	label.x = GAUGE_X + (right + LABEL_START + LABEL_PADDING) * GAUGE_SCALE;
	label.setColor("#ffffff");
}
