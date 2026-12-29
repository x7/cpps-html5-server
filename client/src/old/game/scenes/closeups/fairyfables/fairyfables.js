import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { turnBookPage } from '../../../../../shared/game/scenes/closeups/closeupHelper.js';
import { SCENE_CLOSEUP_FAIRY_FABLES } from '../../sceneNames.js';

export class FairyFablesScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_FAIRY_FABLES);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "fairyfables",
			paths: ["assets/closeups/fairyfables/fairyfables.json"]
		});
	}

	createContent() {
		// fairyfablesBlocker
		const fairyfablesBlocker = this.add.zone(0, 0, 1520, 960);
		fairyfablesBlocker.setOrigin(0, 0);

		// fairyfablesCover
		const fairyfablesCover = this.add.image(488, 37, "fairyfables", "fairyfables/page1");
		fairyfablesCover.setOrigin(0, 0);

		// fairyfablesCoverNextButton
		const fairyfablesCoverNextButton = this.add.image(978, 601, "fairyfables", "fairyfables/coverNext");
		fairyfablesCoverNextButton.setOrigin(0, 0);

		// fairyfablesCoverCloseButton
		const fairyfablesCoverCloseButton = this.add.image(960, 35, "fairyfables", "fairyfables/coverClose");
		fairyfablesCoverCloseButton.setOrigin(0, 0);

		// fairyfablesCoverPage
		const fairyfablesCoverPage = this.add.container(0, 0, [
			fairyfablesCover,
			fairyfablesCoverNextButton,
			fairyfablesCoverCloseButton
		]);

		// fairyfablesSpread
		const fairyfablesSpread = this.add.image(162, 46, "fairyfables", "fairyfables/page2");
		fairyfablesSpread.setOrigin(0, 0);

		// fairyfablesPrevButton
		const fairyfablesPrevButton = this.add.image(194, 569, "fairyfables", "fairyfables/prev");
		fairyfablesPrevButton.setOrigin(0, 0);

		// fairyfablesNextButton
		const fairyfablesNextButton = this.add.image(1220, 568, "fairyfables", "fairyfables/next");
		fairyfablesNextButton.setOrigin(0, 0);

		// fairyfablesCloseButton
		const fairyfablesCloseButton = this.add.image(1226, 53, "fairyfables", "fairyfables/close");
		fairyfablesCloseButton.setOrigin(0, 0);

		// fairyfablesSpreadPage
		const fairyfablesSpreadPage = this.add.container(0, 0, [
			fairyfablesSpread,
			fairyfablesPrevButton,
			fairyfablesNextButton,
			fairyfablesCloseButton
		]);

		// fairyfablesBack
		const fairyfablesBack = this.add.image(500, 37, "fairyfables", "fairyfables/page12");
		fairyfablesBack.setOrigin(0, 0);

		// fairyfablesBackPrevButton
		const fairyfablesBackPrevButton = this.add.image(508, 601, "fairyfables", "fairyfables/backPrev");
		fairyfablesBackPrevButton.setOrigin(0, 0);

		// fairyfablesBackCloseButton
		const fairyfablesBackCloseButton = this.add.image(510, 35, "fairyfables", "fairyfables/backClose");
		fairyfablesBackCloseButton.setOrigin(0, 0);

		// fairyfablesBackPage
		const fairyfablesBackPage = this.add.container(0, 0, [
			fairyfablesBack,
			fairyfablesBackPrevButton,
			fairyfablesBackCloseButton
		]);

		// Setting global instances starts here
		this.book = {
			name: "fairyfables",
			page: 1,
			count: 12,
			art: fairyfablesSpread,
			cover: fairyfablesCoverPage,
			spread: fairyfablesSpreadPage,
			back: fairyfablesBackPage
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		fairyfablesBlocker.setInteractive();
		fairyfablesCoverNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		fairyfablesCoverCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		fairyfablesPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		fairyfablesNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		fairyfablesCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		fairyfablesBackPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		fairyfablesBackCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(fairyfablesCoverNextButton, "fairyfables/coverNext");
		addButtonStates(fairyfablesCoverCloseButton, "fairyfables/coverClose");
		addButtonStates(fairyfablesPrevButton, "fairyfables/prev");
		addButtonStates(fairyfablesNextButton, "fairyfables/next");
		addButtonStates(fairyfablesCloseButton, "fairyfables/close");
		addButtonStates(fairyfablesBackPrevButton, "fairyfables/backPrev");
		addButtonStates(fairyfablesBackCloseButton, "fairyfables/backClose");

		fairyfablesCoverNextButton.on("pointerup", () => {
			turnBookPage(this.book, 1);
		});

		fairyfablesNextButton.on("pointerup", () => {
			turnBookPage(this.book, 1);
		});

		fairyfablesPrevButton.on("pointerup", () => {
			turnBookPage(this.book, -1);
		});

		fairyfablesBackPrevButton.on("pointerup", () => {
			turnBookPage(this.book, -1);
		});

		fairyfablesCoverCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FAIRY_FABLES);
		});

		fairyfablesCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FAIRY_FABLES);
		});

		fairyfablesBackCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FAIRY_FABLES);
		});
		// All interactive events end here

		turnBookPage(this.book, 0);

		this.sceneManager.sendToTop(SCENE_CLOSEUP_FAIRY_FABLES);
	}
}
