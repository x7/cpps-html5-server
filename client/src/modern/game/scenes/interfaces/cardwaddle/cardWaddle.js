import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { addWidgetDrag } from "../../../../../shared/game/scenes/widgetDrag.js";
import { SCENE_INTERFACE_CARD_WADDLE } from "../../sceneNames";
import { leaveWaddle } from "../../world/waddles/waddleHelper";
import { createCards, refreshCards, showVersus } from "./cardWaddleHelper.js";

export class InterfaceCardWaddleScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_CARD_WADDLE);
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
			name: "cardwaddle",
			paths: ["assets/interfaces/cardwaddle/cardwaddle.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCComicrazy",
			paths: ["assets/fonts/cpCCComicrazy.ttf"]
		});
	}

	createContent() {
		// windowBackground
		this.windowBackground = this.add.image(0, 0, "cardwaddle", "background/waiting");

		// flash
		this.flash = this.add.sprite(0, 0, "cardwaddle", "flash:0");
		this.flash.visible = false;

		// cards
		this.cards = createCards(this);

		// windowFrame
		const windowFrame = this.add.image(0, 0, "cardwaddle", "frame");

		// versusText
		this.versusText = this.add.image(0, 0, "cardwaddle", "versus");
		this.versusText.visible = false;

		// closeButton
		this.closeButton = this.add.image(205, -147, "cardwaddle", "close/up");

		// cardWaddleContainer
		const cardWaddleContainer = this.add.container(1099, 378);
		cardWaddleContainer.add([this.windowBackground, this.flash]);
		cardWaddleContainer.add(this.cards.map((card) => card.art));
		cardWaddleContainer.add([windowFrame, this.versusText, this.closeButton]);
		cardWaddleContainer.add(this.cards.map((card) => card.name));

		// Setting all interactives sprites starts here
		this.windowBackground.setInteractive();
		this.closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		this.closeButton.on("pointerover", () => {
			this.closeButton.setFrame("close/over");
		});

		this.closeButton.on("pointerout", () => {
			this.closeButton.setFrame("close/up");
		});

		this.closeButton.on("pointerdown", () => {
			this.closeButton.setFrame("close/down");
		});

		this.closeButton.on("pointerup", () => {
			leaveWaddle(this.room);
			this.sceneManager.stop(this.scene.key);
		});

		addWidgetDrag(this, cardWaddleContainer, this.windowBackground);
		// All interactive events end here

		this.sceneManager.sendToTop(this.scene.key);
		refreshCards(this);
		this.showVersus();
	}

	refreshWaddle() {
		if(this.room.waddleStart == null) {
			refreshCards(this);
		}
	}

	showVersus() {
		if(this.room.waddleStart != null) {
			showVersus(this);
		}
	}
}
