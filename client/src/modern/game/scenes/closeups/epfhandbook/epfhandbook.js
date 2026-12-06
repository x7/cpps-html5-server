import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_EPF_HANDBOOK } from "../../sceneNames";
import { loadPage, setCurlState, showPage, turnPage, unloadPage } from "./epfhandbookHelper";

export class EpfHandbookScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_EPF_HANDBOOK);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "epfhandbook",
			paths: ["assets/closeups/epfhandbook/epfhandbook.json"]
		});

		loadPage(this, 0);
	}

	createContent() {
		this.pageIndex = null;
		this.loadingPage = false;

		// epfHandbookDim
		const epfHandbookDim = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		epfHandbookDim.setOrigin(0, 0);

		// epfHandbookPage
		const epfHandbookPage = this.add.image(0, 0, "epfhandbook_page1");
		epfHandbookPage.setOrigin(0, 0);

		// epfHandbookPrev
		const epfHandbookPrev = this.add.image(0, 0, "epfhandbook", "page2_prev");
		epfHandbookPrev.setOrigin(0, 0);

		// epfHandbookNext
		const epfHandbookNext = this.add.image(0, 0, "epfhandbook", "page1_next");
		epfHandbookNext.setOrigin(0, 0);

		// epfHandbookClose
		const epfHandbookClose = this.add.zone(0, 0, 47, 54);
		epfHandbookClose.setOrigin(0, 0);

		const curls = { prev: epfHandbookPrev, next: epfHandbookNext };

		// Setting all interactives sprites starts here
		epfHandbookDim.setInteractive();
		epfHandbookPrev.setInteractive({ useHandCursor: true });
		epfHandbookNext.setInteractive({ useHandCursor: true });
		epfHandbookClose.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		for(const name in curls) {
			curls[name].on("pointerover", () => {
				setCurlState(this, name, "Over");
			});

			curls[name].on("pointerout", () => {
				setCurlState(this, name, "");
			});

			curls[name].on("pointerdown", () => {
				setCurlState(this, name, "Down");
			});

			curls[name].on("pointerup", () => {
				turnPage(this, name);
			});
		}

		epfHandbookClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_EPF_HANDBOOK);
		});
		// All interactive events end here

		this.pageImage = epfHandbookPage;
		this.closeZone = epfHandbookClose;
		this.curls = curls;
		this.events.once("shutdown", () => {
			unloadPage(this);
		});

		showPage(this, 0);
		this.sceneManager.sendToTop(SCENE_CLOSEUP_EPF_HANDBOOK);
	}
}
