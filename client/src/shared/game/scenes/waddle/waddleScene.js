import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { addWidgetDrag } from '../widgetDrag.js';

const ICON_PLAYER = "icon:3";
const ICON_NONE = "icon:4";
const ICON_WAIT = "icon:6";

export class WaddleScene extends BaseScene {
	constructor(key, style) {
		super(key);
		this.style = style;
	}

	init(data = {}) {
		super.init(data);
		this.room = data.room;
		this.waddle = data.waddle;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "waddle",
			paths: ["assets/interfaces/waddle/waddle.json"]
		});

		for(const font of this.style.fonts) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		const nameStyle = { fontFamily: this.style.nameFont, fontSize: "24px", color: "#ffffff" };

		// waddleBackground
		const waddleBackground = this.add.image(1104, 380.2, "waddle", "background");

		// waddleTitleText
		const waddleTitleText = this.add.text(1121.2, 193.9, this.getTitle(), { fontFamily: this.style.titleFont, fontSize: "32px", color: "#000000" });
		waddleTitleText.setOrigin(0.5, 0);

		// waddleRow0
		const waddleRow0 = this.add.image(1104, 277.7, "waddle", "row");

		// waddleIcon0
		const waddleIcon0 = this.add.image(967.7, 277.6, "waddle", ICON_WAIT);

		// waddleName0
		const waddleName0 = this.add.text(998.2, 277.7, "", nameStyle);
		waddleName0.setOrigin(0, 0.5);

		// waddleRow1
		const waddleRow1 = this.add.image(1104, 329.7, "waddle", "row");

		// waddleIcon1
		const waddleIcon1 = this.add.image(967.7, 329.6, "waddle", ICON_WAIT);

		// waddleName1
		const waddleName1 = this.add.text(998.2, 329.7, "", nameStyle);
		waddleName1.setOrigin(0, 0.5);

		// waddleRow2
		const waddleRow2 = this.add.image(1104, 381.7, "waddle", "row");

		// waddleIcon2
		const waddleIcon2 = this.add.image(967.7, 381.6, "waddle", ICON_WAIT);

		// waddleName2
		const waddleName2 = this.add.text(998.2, 381.7, "", nameStyle);
		waddleName2.setOrigin(0, 0.5);

		// waddleRow3
		const waddleRow3 = this.add.image(1104, 433.7, "waddle", "row");

		// waddleIcon3
		const waddleIcon3 = this.add.image(967.7, 433.6, "waddle", ICON_WAIT);

		// waddleName3
		const waddleName3 = this.add.text(998.2, 433.7, "", nameStyle);
		waddleName3.setOrigin(0, 0.5);

		// waddleCloseButton
		const waddleCloseButton = this.add.image(1280, 208, "waddle", "close/up");

		// waddleContainer
		const waddleContainer = this.add.container(0, 0);
		waddleContainer.add([waddleBackground, waddleTitleText, waddleRow0, waddleIcon0, waddleName0, waddleRow1, waddleIcon1, waddleName1, waddleRow2, waddleIcon2, waddleName2, waddleRow3, waddleIcon3, waddleName3, waddleCloseButton]);

		// Setting global instances starts here
		this.rows = [
			{ row: waddleRow0, icon: waddleIcon0, name: waddleName0 },
			{ row: waddleRow1, icon: waddleIcon1, name: waddleName1 },
			{ row: waddleRow2, icon: waddleIcon2, name: waddleName2 },
			{ row: waddleRow3, icon: waddleIcon3, name: waddleName3 }
		];
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		waddleBackground.setInteractive({ pixelPerfect: true });
		waddleCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		waddleCloseButton.on("pointerover", () => {
			waddleCloseButton.setFrame("close/over");
		});

		waddleCloseButton.on("pointerout", () => {
			waddleCloseButton.setFrame("close/up");
		});

		waddleCloseButton.on("pointerdown", () => {
			waddleCloseButton.setFrame("close/down");
		});

		waddleCloseButton.on("pointerup", () => {
			this.leaveWaddle();
			this.sceneManager.stop(this.scene.key);
		});

		addWidgetDrag(this, waddleContainer, waddleBackground);
		// All interactive events end here

		this.refresh();
		this.sceneManager.sendToTop(this.scene.key);
	}

	update(time, delta) {
		for(const row of this.rows) {
			if(row.icon.frame.name === ICON_WAIT) {
				row.icon.angle += delta * 0.432;
			}
		}
	}

	refresh() {
		const seats = this.room.waddles?.[this.waddle] ?? [];
		const me = this.getUsername();
		this.rows.forEach((row, idx) => {
			this.drawRow(row, idx < seats.length, seats[idx], me);
		});
	}

	drawRow(row, shown, seat, me) {
		row.row.visible = shown;
		row.icon.visible = shown;
		row.name.visible = shown;
		if(seat == null) {
			row.icon.setFrame(ICON_WAIT);
			row.name.setText("Empty");
			return;
		}

		row.icon.setFrame(seat.username === me ? ICON_PLAYER : ICON_NONE);
		row.icon.angle = 0;
		row.name.setText(seat.displayName);
	}
}
