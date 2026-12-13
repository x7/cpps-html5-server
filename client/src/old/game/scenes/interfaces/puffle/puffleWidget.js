import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { addWidgetDrag } from '../../../../../shared/game/scenes/widgetDrag.js';
import { addHint } from '../../hintHelper.js';
import { buyPuffleTreat, closePuffleWidget, drawPuffleWidget, loadPuffleToys, sendPuffleAction, showPuffleTray } from './puffleWidgetHelper.js';
import { SCENE_INTERFACE_PUFFLE } from '../../sceneNames.js';

export class InterfacePuffleScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_PUFFLE);

		this.lastPaperType = 8;
	}

	init(data = {}) {
		super.init(data);

		this.puffle = data.puffle;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflewidget",
			paths: ["assets/puffles/widget/pufflewidget.json"]
		});
	}

	createContent() {
		const nameStyle = { fontFamily: "Arial", fontSize: "32px", fontStyle: "bold", color: "#000000" };

		// puffleWidgetTray
		const puffleWidgetTray = this.add.image(0, 0, "pufflewidget", "pufflewidget/tab");
		puffleWidgetTray.setOrigin(0, 0);

		// puffleWidgetGumButton
		const puffleWidgetGumButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/gum");
		puffleWidgetGumButton.setOrigin(0, 0);

		// puffleWidgetCookieButton
		const puffleWidgetCookieButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/cookie");
		puffleWidgetCookieButton.setOrigin(0, 0);

		// puffleWidgetFoodButton
		const puffleWidgetFoodButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/food");
		puffleWidgetFoodButton.setOrigin(0, 0);

		// puffleWidgetBathButton
		const puffleWidgetBathButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/bath");
		puffleWidgetBathButton.setOrigin(0, 0);

		// puffleWidgetTraySlots
		const puffleWidgetTraySlots = this.add.image(0, 0, "pufflewidget", "pufflewidget/tabSlots");
		puffleWidgetTraySlots.setOrigin(0, 0);

		// puffleWidgetTrayIcons
		const puffleWidgetTrayIcons = this.add.image(0, 0, "pufflewidget", "pufflewidget/tabIcons");
		puffleWidgetTrayIcons.setOrigin(0, 0);

		// puffleWidgetToySlot
		const puffleWidgetToySlot = this.add.container(546, 406);

		// puffleWidgetBase
		const puffleWidgetBase = this.add.image(0, 0, "pufflewidget", "pufflewidget/base");
		puffleWidgetBase.setOrigin(0, 0);

		// puffleWidgetHungerBar
		const puffleWidgetHungerBar = this.add.image(0, 0, "pufflewidget", "pufflewidget/bar10");
		puffleWidgetHungerBar.setOrigin(0, 0);

		// puffleWidgetHealthBar
		const puffleWidgetHealthBar = this.add.image(0, 44, "pufflewidget", "pufflewidget/bar10");
		puffleWidgetHealthBar.setOrigin(0, 0);

		// puffleWidgetRestBar
		const puffleWidgetRestBar = this.add.image(0, 88, "pufflewidget", "pufflewidget/bar10");
		puffleWidgetRestBar.setOrigin(0, 0);

		// puffleWidgetPaper
		const puffleWidgetPaper = this.add.image(0, 0, "pufflewidget", "pufflewidget/paper0_1");
		puffleWidgetPaper.setOrigin(0, 0);

		// puffleWidgetPlayButton
		const puffleWidgetPlayButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/play");
		puffleWidgetPlayButton.setOrigin(0, 0);

		// puffleWidgetRestButton
		const puffleWidgetRestButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/rest");
		puffleWidgetRestButton.setOrigin(0, 0);

		// puffleWidgetFeedButton
		const puffleWidgetFeedButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/feed");
		puffleWidgetFeedButton.setOrigin(0, 0);

		// puffleWidgetWalkButton
		const puffleWidgetWalkButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/walk");
		puffleWidgetWalkButton.setOrigin(0, 0);

		// puffleWidgetIcons
		const puffleWidgetIcons = this.add.image(0, 0, "pufflewidget", "pufflewidget/icons");
		puffleWidgetIcons.setOrigin(0, 0);

		// puffleWidgetName
		const puffleWidgetName = this.add.text(233.5, 76, "", nameStyle);
		puffleWidgetName.setOrigin(0.5, 0);

		// puffleWidgetCloseButton
		const puffleWidgetCloseButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/close");
		puffleWidgetCloseButton.setOrigin(0, 0);

		// puffleWidgetTabButton
		const puffleWidgetTabButton = this.add.image(0, 0, "pufflewidget", "pufflewidget/tabButton");
		puffleWidgetTabButton.setOrigin(0, 0);

		// puffleWidgetTabButtonOpen
		const puffleWidgetTabButtonOpen = this.add.image(0, 0, "pufflewidget", "pufflewidget/tabButtonOpen");
		puffleWidgetTabButtonOpen.setOrigin(0, 0);

		// puffleWidgetContainer
		const puffleWidgetContainer = this.add.container(250, 118, [
			puffleWidgetTray,
			puffleWidgetGumButton,
			puffleWidgetCookieButton,
			puffleWidgetFoodButton,
			puffleWidgetBathButton,
			puffleWidgetTraySlots,
			puffleWidgetTrayIcons,
			puffleWidgetToySlot,
			puffleWidgetBase,
			puffleWidgetHungerBar,
			puffleWidgetHealthBar,
			puffleWidgetRestBar,
			puffleWidgetPaper,
			puffleWidgetPlayButton,
			puffleWidgetRestButton,
			puffleWidgetFeedButton,
			puffleWidgetWalkButton,
			puffleWidgetIcons,
			puffleWidgetName,
			puffleWidgetCloseButton,
			puffleWidgetTabButton,
			puffleWidgetTabButtonOpen
		]);

		// Setting global instances starts here
		this.trayObjects = [
			puffleWidgetTray,
			puffleWidgetGumButton,
			puffleWidgetCookieButton,
			puffleWidgetFoodButton,
			puffleWidgetBathButton,
			puffleWidgetTraySlots,
			puffleWidgetTrayIcons,
			puffleWidgetToySlot,
			puffleWidgetTabButtonOpen
		];
		this.toySlot = puffleWidgetToySlot;
		this.tabButton = puffleWidgetTabButton;
		this.bars = { hunger: puffleWidgetHungerBar, health: puffleWidgetHealthBar, rest: puffleWidgetRestBar };
		this.paper = puffleWidgetPaper;
		this.nameText = puffleWidgetName;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		puffleWidgetBase.setInteractive({ pixelPerfect: true });
		puffleWidgetTray.setInteractive({ pixelPerfect: true });
		puffleWidgetGumButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetCookieButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetFoodButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetBathButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetPlayButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetRestButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetFeedButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetWalkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetTabButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleWidgetTabButtonOpen.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(puffleWidgetGumButton, "pufflewidget/gum");
		addButtonStates(puffleWidgetCookieButton, "pufflewidget/cookie");
		addButtonStates(puffleWidgetFoodButton, "pufflewidget/food");
		addButtonStates(puffleWidgetBathButton, "pufflewidget/bath");
		addButtonStates(puffleWidgetPlayButton, "pufflewidget/play");
		addButtonStates(puffleWidgetRestButton, "pufflewidget/rest");
		addButtonStates(puffleWidgetFeedButton, "pufflewidget/feed");
		addButtonStates(puffleWidgetWalkButton, "pufflewidget/walk");
		addButtonStates(puffleWidgetCloseButton, "pufflewidget/close");

		addWidgetDrag(this, puffleWidgetContainer, puffleWidgetBase);
		addWidgetDrag(this, puffleWidgetContainer, puffleWidgetTray);

		addHint(puffleWidgetPlayButton, "play_puffle_hint", 150, 528);
		addHint(puffleWidgetRestButton, "rest_puffle_hint", 210, 528);
		addHint(puffleWidgetFeedButton, "feed_puffle_hint", 270, 528);
		addHint(puffleWidgetWalkButton, "walk_puffle_hint", 332, 528);

		puffleWidgetPlayButton.on("pointerup", () => {
			sendPuffleAction(this, "play");
		});

		puffleWidgetRestButton.on("pointerup", () => {
			sendPuffleAction(this, "rest");
		});

		puffleWidgetWalkButton.on("pointerup", () => {
			sendPuffleAction(this, "walk");
		});

		puffleWidgetFeedButton.on("pointerup", () => {
			showPuffleTray(this, true);
		});

		puffleWidgetTabButton.on("pointerup", () => {
			showPuffleTray(this, true);
		});

		puffleWidgetTabButtonOpen.on("pointerup", () => {
			showPuffleTray(this, false);
		});

		puffleWidgetGumButton.on("pointerup", () => {
			buyPuffleTreat(this, "gum");
		});

		puffleWidgetCookieButton.on("pointerup", () => {
			buyPuffleTreat(this, "cookie");
		});

		puffleWidgetFoodButton.on("pointerup", () => {
			buyPuffleTreat(this, "food");
		});

		puffleWidgetBathButton.on("pointerup", () => {
			buyPuffleTreat(this, "bath");
		});

		puffleWidgetCloseButton.on("pointerup", () => {
			closePuffleWidget(this);
		});
		// All interactive events end here

		showPuffleTray(this, false);
		drawPuffleWidget(this);
		loadPuffleToys();

		this.sceneManager.sendToTop(SCENE_INTERFACE_PUFFLE);
	}
}
