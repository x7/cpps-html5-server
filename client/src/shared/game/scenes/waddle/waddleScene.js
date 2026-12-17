import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { addWidgetDrag } from '../widgetDrag.js';
import { createRows, refreshWaddle, spinWaitingIcons } from "./waddleSceneHelper.js";

export class WaddleScene extends BaseScene {
	constructor(key, style) {
		super(key);
		this.style = style;
	}

	init(data = {}) {
		super.init(data);
		this.room = data.room;
		this.waddle = data.waddle;
		this.title = data.title;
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
		const waddleBackground = this.add.image(1104, 380, "waddle", "background");

		// waddleTitleText
		const waddleTitleText = this.add.text(1121, 194, this.title, { fontFamily: this.style.titleFont, fontSize: "32px", color: "#000000" });
		waddleTitleText.setOrigin(0.5, 0);

		// waddleRows
		this.rows = createRows(this, nameStyle);

		// waddleCloseButton
		const waddleCloseButton = this.add.image(1280, 208, "waddle", "close/up");

		// waddleContainer
		const waddleContainer = this.add.container(0, 0);
		waddleContainer.add([waddleBackground, waddleTitleText]);
		for(const { background, icon, name } of this.rows) {
			waddleContainer.add([background, icon, name]);
		}

		waddleContainer.add(waddleCloseButton);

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

		this.refreshWaddle();
		this.sceneManager.sendToTop(this.scene.key);
	}

	refreshWaddle() {
		refreshWaddle(this);
	}

	update(time, delta) {
		spinWaitingIcons(this, delta);
	}
}
