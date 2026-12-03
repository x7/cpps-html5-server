import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_ADOPT } from "../../sceneNames";
import { turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class AdoptCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_ADOPT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "adoptcatalog",
			paths: ["assets/catalogs/adopt/adoptcatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		this.catalogPage = 0;

		// adoptcatalog_overlay
		const adoptcatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		adoptcatalog_overlay.setOrigin(0, 0);

		// adoptcatalog_page_1
		const adoptcatalog_page_1 = this.add.image(477, 32, "adoptcatalog", "adoptcatalog/page1");
		adoptcatalog_page_1.setOrigin(0, 0);

		// adoptcatalog_next_button_1
		const adoptcatalog_next_button_1 = this.add.zone(766.5, 429.5, 575, 793);

		// adoptcatalog_close_button_1
		const adoptcatalog_close_button_1 = this.add.zone(988.5, 148.5, 133, 223);

		// adoptcatalog_page_2
		const adoptcatalog_page_2 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page2");
		adoptcatalog_page_2.setOrigin(0, 0);
		adoptcatalog_page_2.visible = false;

		// adoptcatalog_close_button_2
		const adoptcatalog_close_button_2 = this.add.zone(1267.5, 151.5, 133, 225);
		adoptcatalog_close_button_2.visible = false;

		// adoptcatalog_previous_button_1
		const adoptcatalog_previous_button_1 = this.add.zone(256, 702, 134, 224);
		adoptcatalog_previous_button_1.visible = false;

		// adoptcatalog_next_button_2
		const adoptcatalog_next_button_2 = this.add.zone(1266, 702, 134, 224);
		adoptcatalog_next_button_2.visible = false;

		// adoptcatalog_page_3
		const adoptcatalog_page_3 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page3");
		adoptcatalog_page_3.setOrigin(0, 0);
		adoptcatalog_page_3.visible = false;

		// adoptcatalog_page_3_adopt_puffle_5_button
		const adoptcatalog_page_3_adopt_puffle_5_button = this.add.zone(940.5, 533.5, 217, 91);
		adoptcatalog_page_3_adopt_puffle_5_button.visible = false;

		// adoptcatalog_page_3_adopt_puffle_0_button
		const adoptcatalog_page_3_adopt_puffle_0_button = this.add.zone(356.5, 562, 215, 90);
		adoptcatalog_page_3_adopt_puffle_0_button.visible = false;

		// adoptcatalog_page_4
		const adoptcatalog_page_4 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page4");
		adoptcatalog_page_4.setOrigin(0, 0);
		adoptcatalog_page_4.visible = false;

		// adoptcatalog_page_4_adopt_puffle_1_button
		const adoptcatalog_page_4_adopt_puffle_1_button = this.add.zone(597.5, 503.5, 217, 91);
		adoptcatalog_page_4_adopt_puffle_1_button.visible = false;

		// adoptcatalog_page_4_adopt_puffle_2_button
		const adoptcatalog_page_4_adopt_puffle_2_button = this.add.zone(1157, 539.5, 216, 91);
		adoptcatalog_page_4_adopt_puffle_2_button.visible = false;

		// adoptcatalog_page_5
		const adoptcatalog_page_5 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page5");
		adoptcatalog_page_5.setOrigin(0, 0);
		adoptcatalog_page_5.visible = false;

		// adoptcatalog_page_5_adopt_puffle_3_button
		const adoptcatalog_page_5_adopt_puffle_3_button = this.add.zone(353.5, 534.5, 217, 91);
		adoptcatalog_page_5_adopt_puffle_3_button.visible = false;

		// adoptcatalog_page_5_adopt_puffle_6_button
		const adoptcatalog_page_5_adopt_puffle_6_button = this.add.zone(913, 526.5, 216, 91);
		adoptcatalog_page_5_adopt_puffle_6_button.visible = false;

		// adoptcatalog_page_6
		const adoptcatalog_page_6 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page6");
		adoptcatalog_page_6.setOrigin(0, 0);
		adoptcatalog_page_6.visible = false;

		// adoptcatalog_page_6_adopt_puffle_7_button
		const adoptcatalog_page_6_adopt_puffle_7_button = this.add.zone(1166.5, 531.5, 217, 91);
		adoptcatalog_page_6_adopt_puffle_7_button.visible = false;

		// adoptcatalog_page_6_adopt_puffle_4_button
		const adoptcatalog_page_6_adopt_puffle_4_button = this.add.zone(587, 532.5, 216, 91);
		adoptcatalog_page_6_adopt_puffle_4_button.visible = false;

		// adoptcatalog_page_7
		const adoptcatalog_page_7 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page7");
		adoptcatalog_page_7.setOrigin(0, 0);
		adoptcatalog_page_7.visible = false;

		// adoptcatalog_page_7_adopt_puffle_8_button
		const adoptcatalog_page_7_adopt_puffle_8_button = this.add.zone(362.5, 513.5, 217, 91);
		adoptcatalog_page_7_adopt_puffle_8_button.visible = false;

		// adoptcatalog_page_7_adopt_puffle_9_button
		const adoptcatalog_page_7_adopt_puffle_9_button = this.add.zone(911, 542.5, 216, 91);
		adoptcatalog_page_7_adopt_puffle_9_button.visible = false;

		// adoptcatalog_page_8
		const adoptcatalog_page_8 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page8");
		adoptcatalog_page_8.setOrigin(0, 0);
		adoptcatalog_page_8.visible = false;

		// adoptcatalog_page_9
		const adoptcatalog_page_9 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page9");
		adoptcatalog_page_9.setOrigin(0, 0);
		adoptcatalog_page_9.visible = false;

		// adoptcatalog_page_10
		const adoptcatalog_page_10 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page10");
		adoptcatalog_page_10.setOrigin(0, 0);
		adoptcatalog_page_10.visible = false;

		// adoptcatalog_page_11
		const adoptcatalog_page_11 = this.add.image(477, 32, "adoptcatalog", "adoptcatalog/page11");
		adoptcatalog_page_11.setOrigin(0, 0);
		adoptcatalog_page_11.visible = false;

		// adoptcatalog_close_button_3
		const adoptcatalog_close_button_3 = this.add.zone(556, 149.5, 134, 225);
		adoptcatalog_close_button_3.visible = false;

		// adoptcatalog_previous_button_2
		const adoptcatalog_previous_button_2 = this.add.zone(556.5, 701, 133, 224);
		adoptcatalog_previous_button_2.visible = false;

		const pages = [
			[adoptcatalog_page_1, adoptcatalog_next_button_1, adoptcatalog_close_button_1],
			[adoptcatalog_page_2, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2],
			[adoptcatalog_page_3, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2, adoptcatalog_page_3_adopt_puffle_5_button, adoptcatalog_page_3_adopt_puffle_0_button],
			[adoptcatalog_page_4, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2, adoptcatalog_page_4_adopt_puffle_1_button, adoptcatalog_page_4_adopt_puffle_2_button],
			[adoptcatalog_page_5, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2, adoptcatalog_page_5_adopt_puffle_3_button, adoptcatalog_page_5_adopt_puffle_6_button],
			[adoptcatalog_page_6, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2, adoptcatalog_page_6_adopt_puffle_7_button, adoptcatalog_page_6_adopt_puffle_4_button],
			[adoptcatalog_page_7, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2, adoptcatalog_page_7_adopt_puffle_8_button, adoptcatalog_page_7_adopt_puffle_9_button],
			[adoptcatalog_page_8, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2],
			[adoptcatalog_page_9, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2],
			[adoptcatalog_page_10, adoptcatalog_close_button_2, adoptcatalog_previous_button_1, adoptcatalog_next_button_2],
			[adoptcatalog_page_11, adoptcatalog_close_button_3, adoptcatalog_previous_button_2]
		];

		// Setting all interactives sprites starts here
		adoptcatalog_overlay.setInteractive();
		adoptcatalog_next_button_1.setInteractive({ useHandCursor: true });
		adoptcatalog_close_button_1.setInteractive({ useHandCursor: true });
		adoptcatalog_close_button_2.setInteractive({ useHandCursor: true });
		adoptcatalog_previous_button_1.setInteractive({ useHandCursor: true });
		adoptcatalog_next_button_2.setInteractive({ useHandCursor: true });
		adoptcatalog_page_3_adopt_puffle_5_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_3_adopt_puffle_0_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_4_adopt_puffle_1_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_4_adopt_puffle_2_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_5_adopt_puffle_3_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_5_adopt_puffle_6_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_6_adopt_puffle_7_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_6_adopt_puffle_4_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_7_adopt_puffle_8_button.setInteractive({ useHandCursor: true });
		adoptcatalog_page_7_adopt_puffle_9_button.setInteractive({ useHandCursor: true });
		adoptcatalog_close_button_3.setInteractive({ useHandCursor: true });
		adoptcatalog_previous_button_2.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		adoptcatalog_page_3_adopt_puffle_5_button.on("pointerup", () => {
			// TODO: adopt puffle 5
			showFeatureNotAdded();
		});

		adoptcatalog_page_3_adopt_puffle_0_button.on("pointerup", () => {
			// TODO: adopt puffle 0
			showFeatureNotAdded();
		});

		adoptcatalog_page_4_adopt_puffle_1_button.on("pointerup", () => {
			// TODO: adopt puffle 1
			showFeatureNotAdded();
		});

		adoptcatalog_page_4_adopt_puffle_2_button.on("pointerup", () => {
			// TODO: adopt puffle 2
			showFeatureNotAdded();
		});

		adoptcatalog_page_5_adopt_puffle_3_button.on("pointerup", () => {
			// TODO: adopt puffle 3
			showFeatureNotAdded();
		});

		adoptcatalog_page_5_adopt_puffle_6_button.on("pointerup", () => {
			// TODO: adopt puffle 6
			showFeatureNotAdded();
		});

		adoptcatalog_page_6_adopt_puffle_7_button.on("pointerup", () => {
			// TODO: adopt puffle 7
			showFeatureNotAdded();
		});

		adoptcatalog_page_6_adopt_puffle_4_button.on("pointerup", () => {
			// TODO: adopt puffle 4
			showFeatureNotAdded();
		});

		adoptcatalog_page_7_adopt_puffle_8_button.on("pointerup", () => {
			// TODO: adopt puffle 8
			showFeatureNotAdded();
		});

		adoptcatalog_page_7_adopt_puffle_9_button.on("pointerup", () => {
			// TODO: adopt puffle 9
			showFeatureNotAdded();
		});

		adoptcatalog_next_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		adoptcatalog_close_button_1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalog_close_button_2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalog_previous_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		adoptcatalog_next_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		adoptcatalog_close_button_3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalog_previous_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_ADOPT);
	}
}
