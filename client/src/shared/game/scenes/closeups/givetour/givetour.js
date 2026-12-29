import Phaser from "phaser";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import { turnBookPage } from "../closeupHelper.js";

export const SCENE_CLOSEUP_GIVE_TOUR = "GiveTourScene";

const CORNER_AREA = [126, 221, 0, 4, 126, 2];
const BACK_CORNER_AREA = [4, 221, 130, 4, 4, 2];

export class GiveTourScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_GIVE_TOUR);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "givetour",
			paths: ["/shared/assets/closeups/givetour/givetour.json"]
		});
	}

	createContent() {
		// giveTourBlocker
		const giveTourBlocker = this.add.zone(0, 0, 1520, 960);
		giveTourBlocker.setOrigin(0, 0);

		// giveTourCover
		const giveTourCover = this.add.image(491, 40, "givetour", "givetour/page1");
		giveTourCover.setOrigin(0, 0);

		// giveTourCoverNextButton
		const giveTourCoverNextButton = this.add.image(988, 636, "givetour", "givetour/coverNext");
		giveTourCoverNextButton.setOrigin(0, 0);

		// giveTourCoverCloseButton
		const giveTourCoverCloseButton = this.add.image(943, 36, "givetour", "givetour/close");
		giveTourCoverCloseButton.setOrigin(0, 0);

		// giveTourCoverPage
		const giveTourCoverPage = this.add.container(0, 0, [giveTourCover, giveTourCoverNextButton, giveTourCoverCloseButton]);

		// giveTourSpread
		const giveTourSpread = this.add.image(164, 49, "givetour", "givetour/page2");
		giveTourSpread.setOrigin(0, 0);

		// giveTourPrevButton
		const giveTourPrevButton = this.add.image(196, 600, "givetour", "givetour/prev");
		giveTourPrevButton.setOrigin(0, 0);

		// giveTourNextButton
		const giveTourNextButton = this.add.image(1231, 600, "givetour", "givetour/next");
		giveTourNextButton.setOrigin(0, 0);

		// giveTourCloseButton
		const giveTourCloseButton = this.add.image(1209, 54, "givetour", "givetour/close");
		giveTourCloseButton.setOrigin(0, 0);

		// giveTourSpreadPage
		const giveTourSpreadPage = this.add.container(0, 0, [giveTourSpread, giveTourPrevButton, giveTourNextButton, giveTourCloseButton]);

		// giveTourBack
		const giveTourBack = this.add.image(503, 40, "givetour", "givetour/page4");
		giveTourBack.setOrigin(0, 0);

		// giveTourBackPrevButton
		const giveTourBackPrevButton = this.add.image(511, 636, "givetour", "givetour/backPrev");
		giveTourBackPrevButton.setOrigin(0, 0);

		// giveTourBackCloseButton
		const giveTourBackCloseButton = this.add.image(511, 36, "givetour", "givetour/backClose");
		giveTourBackCloseButton.setOrigin(0, 0);

		// giveTourBackPage
		const giveTourBackPage = this.add.container(0, 0, [giveTourBack, giveTourBackPrevButton, giveTourBackCloseButton]);

		// Setting global instances starts here
		this.book = {
			name: "givetour",
			page: 1,
			count: 4,
			art: giveTourSpread,
			cover: giveTourCoverPage,
			spread: giveTourSpreadPage,
			back: giveTourBackPage
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		giveTourBlocker.setInteractive();
		giveTourCoverNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giveTourPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giveTourNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giveTourBackPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		this.setupCorner(giveTourCoverCloseButton, "close", CORNER_AREA);
		this.setupCorner(giveTourCloseButton, "close", CORNER_AREA);
		this.setupCorner(giveTourBackCloseButton, "backClose", BACK_CORNER_AREA);

		for(const button of [giveTourCoverNextButton, giveTourNextButton]) {
			button.on("pointerup", () => {
				turnBookPage(this.book, 1);
			});
		}

		for(const button of [giveTourPrevButton, giveTourBackPrevButton]) {
			button.on("pointerup", () => {
				turnBookPage(this.book, -1);
			});
		}
		// All interactive events end here

		turnBookPage(this.book, 0);
		this.sceneManager.sendToTop(SCENE_CLOSEUP_GIVE_TOUR);
	}

	setupCorner(button, frame, area) {
		button.setInteractive({ hitArea: new Phaser.Geom.Polygon(area), hitAreaCallback: Phaser.Geom.Polygon.Contains, useHandCursor: true });
		addButtonStates(button, `givetour/${frame}`);
		button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_GIVE_TOUR);
		});
	}
}
