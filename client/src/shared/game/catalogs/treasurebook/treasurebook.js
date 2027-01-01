import { ASSET_TYPES } from "../../assets/assetTypes.js";
import { BaseScene } from "../../scenes/baseScene.js";
import { addButtonStates } from "../../scenes/buttonHelper.js";
import { askToLeave, createCodeMode, loadCodeAssets, showExclusivesUnlocked } from "./treasurebookCode.js";
import { addHeaderButton, showPage, unlockCode, viewToys } from "./treasurebookHelper.js";

export const SCENE_CATALOG_TREASURE_BOOK = "TreasureBookScene";

const SPREAD_FRAMES = [
	"treasurebook/interstitial",
	"treasurebook/page01",
	"treasurebook/page02",
	"treasurebook/page03",
	"treasurebook/page04",
	"treasurebook/page05",
	"treasurebook/exclusives",
	"treasurebook/puffles",
	"treasurebook/coins"
];

export class TreasureBookScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_TREASURE_BOOK);
	}

	init(data = {}) {
		super.init(data);
		this.book = data.book ?? null;
		this.onPicked = data.onPicked;
		this.onQuit = data.onQuit;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "treasurebook",
			paths: ["/shared/assets/catalogs/treasurebook/treasurebook.json"]
		});

		if(this.book != null) {
			loadCodeAssets(this);
		}
	}

	createContent() {
		// treasureBookBlocker
		const treasureBookBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		treasureBookBlocker.setOrigin(0, 0);

		// treasureBookBg
		const treasureBookBg = this.add.image(0, 0, "treasurebook", "treasurebook/bg");
		treasureBookBg.setOrigin(0, 0);

		// treasureBookCover
		const treasureBookCover = this.add.image(0, 0, "treasurebook", "treasurebook/cover");
		treasureBookCover.setOrigin(0, 0);

		// treasureBookOpenZone
		const treasureBookOpenZone = this.add.zone(756, 480, 740, 940);

		// treasureBookCoverClose
		const treasureBookCoverClose = this.add.image(1474.5, 40, "treasurebook", "treasurebook/cover_close");

		// treasureBookSpreads
		const treasureBookSpreads = [];
		for(const frame of SPREAD_FRAMES) {
			const spread = this.add.image(0, 0, "treasurebook", frame);
			spread.setOrigin(0, 0);
			treasureBookSpreads.push(spread);
		}

		// treasureBookViewToys
		const treasureBookViewToys = this.add.image(803, 72, "treasurebook", "treasurebook/viewToysOver");
		treasureBookViewToys.setOrigin(0, 0);

		// treasureBookGotCode
		const treasureBookGotCode = this.add.image(1090, 74, "treasurebook", "treasurebook/gotCodeOver");
		treasureBookGotCode.setOrigin(0, 0);

		// treasureBookPrevZone
		const treasureBookPrevZone = this.add.zone(110, 845, 120, 120);

		// treasureBookNextZone
		const treasureBookNextZone = this.add.zone(1388, 845, 120, 120);

		// treasureBookBgClose
		const treasureBookBgClose = this.add.image(1406, 74, "treasurebook", "treasurebook/bg_close");

		// Setting all interactives sprites starts here
		treasureBookBlocker.setInteractive();
		treasureBookOpenZone.setInteractive({ useHandCursor: true });
		treasureBookCoverClose.setInteractive({ useHandCursor: true });
		treasureBookPrevZone.setInteractive({ useHandCursor: true });
		treasureBookNextZone.setInteractive({ useHandCursor: true });
		treasureBookBgClose.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(treasureBookCoverClose, "treasurebook/cover_close");
		addButtonStates(treasureBookBgClose, "treasurebook/bg_close");

		treasureBookOpenZone.on("pointerup", () => {
			showPage(this, 1);
		});

		treasureBookPrevZone.on("pointerup", () => {
			showPage(this, this.page - 1);
		});

		treasureBookNextZone.on("pointerup", () => {
			showPage(this, this.page + 1);
		});

		treasureBookCoverClose.on("pointerup", () => {
			this.closeBook();
		});

		treasureBookBgClose.on("pointerup", () => {
			this.closeBook();
		});

		addHeaderButton(treasureBookViewToys, () => {
			viewToys(this);
		});

		addHeaderButton(treasureBookGotCode, () => {
			unlockCode(this);
		});
		// All interactive events end here

		this.coverObjects = [treasureBookCover, treasureBookOpenZone, treasureBookCoverClose];
		this.bookObjects = [treasureBookBg, treasureBookPrevZone, treasureBookBgClose];
		this.headerButtons = [treasureBookViewToys, treasureBookGotCode];
		this.spreads = treasureBookSpreads;
		this.prevZone = treasureBookPrevZone;
		this.nextZone = treasureBookNextZone;

		if(this.book != null) {
			treasureBookViewToys.destroy();
			treasureBookGotCode.destroy();
			createCodeMode(this);
		}

		showPage(this, 0);
		if(this.book?.unlockedExclusives) {
			showExclusivesUnlocked(this);
		}

		this.sceneManager.sendToTop(SCENE_CATALOG_TREASURE_BOOK);
	}

	closeBook() {
		if(this.book != null) {
			askToLeave(this);
			return;
		}

		this.sceneManager.stop(SCENE_CATALOG_TREASURE_BOOK);
	}
}
