import { hasCoins, hasDoubleCoins, isJustCompleted } from '../../../../../shared/game/minigames/minigames.js';

const GAUGE_X = 760;
const GAUGE_WIDTH = 477;
const GAUGE_LEFT = 512;
const LABEL_PADDING = 13;

const LEFT_COLUMN = 440;
const WINDOW_TOP = { completed: 212, noStamps: 378 };
const FULL_WINDOW_TOP = 130;

const CARD_LAYOUTS = {
	progress: { frame: "frame/cardProgress", top: 226, stampList: 626 },
	congrats: { frame: "frame/cardCongrats", top: 228, stampList: 544 }
};

export function showEndFrame(scene, frame) {
	const view = scene.endView;
	const isHowto = frame === "howto";
	const hasGauge = frame === "progress" || frame === "noNewStamps";

	view.frame.setFrame(`frame/${frame}`);
	setPiecesVisible([view.title, view.coins], !isHowto);
	setPiecesVisible([view.stamps], !isHowto && frame !== "noStamps");
	setPiecesVisible([view.stampList], frame === "progress" || frame === "congrats");
	setPiecesVisible([view.gaugeBar, view.gaugeText], hasGauge);
	setPiecesVisible([view.howtoButton, view.howtoText], frame === "noNewStamps");
	setPiecesVisible([view.howtoPage], isHowto);
	setPiecesVisible([view.info], frame === "congrats" || frame === "completed");

	if(isHowto) {
		view.close.setPosition(1069, 148);
		return;
	}

	placePieces(view, WINDOW_TOP[frame] ?? FULL_WINDOW_TOP);
	view.stampList.y = frame === "congrats" ? 581 : 666;
	placeInfo(view.info, frame);
}

export function showCardFrame(scene, frame) {
	const view = scene.endView;
	const layout = CARD_LAYOUTS[frame];
	const hasGauge = frame === "progress";

	view.frame.setFrame(layout.frame);
	setPiecesVisible([view.coins, view.howtoButton, view.howtoText, view.howtoPage], false);
	setPiecesVisible([view.gaugeBar, view.gaugeText], hasGauge);
	setPiecesVisible([view.info], !hasGauge);

	view.title.setPosition(432, layout.top);
	view.close.setPosition(1077, layout.top + 2);
	view.stamps.setPosition(LEFT_COLUMN, layout.top + 105);
	view.stampList.y = layout.stampList;
	view.gaugeBar.y = 474;
	view.gaugeMask.y = 474;
	view.gaugeText.y = 459.8;
	view.info.setPosition(762, 647);
}

function setPiecesVisible(pieces, visible) {
	for(const piece of pieces) {
		piece.visible = visible;
	}
}

function placePieces(view, top) {
	const isSmallWindow = top !== FULL_WINDOW_TOP;

	view.title.setPosition(432, top);
	view.close.setPosition(1077, top + 2);
	view.coins.setPosition(LEFT_COLUMN, isSmallWindow ? top + 108 : top + 96);
	view.stamps.setPosition(LEFT_COLUMN, isSmallWindow ? top + 254 : top + 241);
}

function placeInfo(info, frame) {
	if(frame === "completed") {
		info.setPosition(765, 617);
		info.setWordWrapWidth(686);
		return;
	}

	info.setPosition(762, 685);
	info.setWordWrapWidth(584);
}

export function getCoinsText(packet) {
	if(hasDoubleCoins(packet)) {
		return `${packet.earned / 2} x 2 = ${packet.earned} coins`;
	}

	return packet.earned === 1 ? "1 coin" : `${packet.earned} coins`;
}

export function getInfoText(packet, gameName) {
	if(!hasCoins(packet)) {
		return `Congratulations, all ${gameName} stamps earned.`;
	}

	if(!hasDoubleCoins(packet)) {
		return "";
	}

	if(isJustCompleted(packet)) {
		return `Congratulations, all ${gameName} stamps earned. Double coin bonus!`;
	}

	return "Congratulations, double coin bonus!";
}

export function setGauge(scene, packet) {
	const { gaugeBar, gaugeText } = scene.endView;
	const percent = Math.floor(100 * packet.gameStamps / packet.totalGameStamps);
	const filledWidth = GAUGE_WIDTH * percent / 100;
	const barEnd = GAUGE_LEFT + filledWidth;

	gaugeBar.x = GAUGE_X - (GAUGE_WIDTH - filledWidth);
	gaugeText.setText(`${percent}%`);

	const fitsAfterBar = GAUGE_WIDTH - filledWidth >= gaugeText.width + LABEL_PADDING;
	if(fitsAfterBar) {
		gaugeText.x = barEnd + LABEL_PADDING;
		gaugeText.setColor("#ffffff");
		return;
	}

	gaugeText.x = barEnd - gaugeText.width - LABEL_PADDING;
	gaugeText.setColor("#333333");
}

export function closeEndGame(scene) {
	scene.sceneManager.stop(scene.sys.settings.key);
	scene.onClose();
}
