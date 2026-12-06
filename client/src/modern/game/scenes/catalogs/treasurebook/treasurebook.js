import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { SCENE_CATALOG_TREASURE_BOOK } from "../../sceneNames";
import { showPage } from "./treasurebookHelper";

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

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "treasurebook",
			paths: ["assets/catalogs/treasurebook/treasurebook.json"]
		});
	}

	createContent() {
		// treasureBookBlocker
		const treasureBookBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		treasureBookBlocker.setOrigin(0, 0);

		// treasureBookBg
		const treasureBookBg = this.add.image(0, 0, "treasurebook", "treasurebook/bg");
		treasureBookBg.setOrigin(0, 0);

		// treasureBookCover
		const treasureBookCover = this.add.image(380, 3, "treasurebook", "treasurebook/cover");
		treasureBookCover.setOrigin(0, 0);

		// treasureBookOpenZone
		const treasureBookOpenZone = this.add.zone(756, 480, 740, 940);

		// treasureBookCoverClose
		const treasureBookCoverClose = this.add.image(1474.5, 40, "treasurebook", "treasurebook/cover_close");

		// treasureBookSpreads
		const treasureBookSpreads = [];
		for(const frame of SPREAD_FRAMES) {
			const spread = this.add.image(56, 195, "treasurebook", frame);
			spread.setOrigin(0, 0);
			treasureBookSpreads.push(spread);
		}

		// treasureBookUnlockZone
		const treasureBookUnlockZone = this.add.zone(756, 540, 1360, 680);

		// treasureBookViewToysZone
		const treasureBookViewToysZone = this.add.zone(932.5, 109, 265, 80);

		// treasureBookGotCodeZone
		const treasureBookGotCodeZone = this.add.zone(1218.5, 111, 265, 80);

		// treasureBookPrevZone
		const treasureBookPrevZone = this.add.zone(110, 845, 120, 120);

		// treasureBookNextZone
		const treasureBookNextZone = this.add.zone(1388, 845, 120, 120);

		// treasureBookBgClose
		const treasureBookBgClose = this.add.image(1406, 74, "treasurebook", "treasurebook/bg_close");

		const featureZones = [treasureBookUnlockZone, treasureBookViewToysZone, treasureBookGotCodeZone];

		// Setting all interactives sprites starts here
		treasureBookBlocker.setInteractive();
		treasureBookOpenZone.setInteractive({ useHandCursor: true });
		treasureBookCoverClose.setInteractive({ useHandCursor: true });
		treasureBookPrevZone.setInteractive({ useHandCursor: true });
		treasureBookNextZone.setInteractive({ useHandCursor: true });
		treasureBookBgClose.setInteractive({ useHandCursor: true });

		for(const zone of featureZones) {
			zone.setInteractive({ useHandCursor: true });
		}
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
			this.sceneManager.stop(SCENE_CATALOG_TREASURE_BOOK);
		});

		treasureBookBgClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_TREASURE_BOOK);
		});

		for(const zone of featureZones) {
			zone.on("pointerup", () => {
				showFeatureNotAdded();
			});
		}
		// All interactive events end here

		this.coverObjects = [treasureBookCover, treasureBookOpenZone, treasureBookCoverClose];
		this.bookObjects = [treasureBookBg, treasureBookViewToysZone, treasureBookGotCodeZone, treasureBookPrevZone, treasureBookBgClose];
		this.spreads = treasureBookSpreads;
		this.unlockZone = treasureBookUnlockZone;
		this.nextZone = treasureBookNextZone;

		showPage(this, 0);
		this.sceneManager.sendToTop(SCENE_CATALOG_TREASURE_BOOK);
	}
}
