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

		// adoptcatalogOverlay
		const adoptcatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		adoptcatalogOverlay.setOrigin(0, 0);

		// adoptcatalogPage1
		const adoptcatalogPage1 = this.add.image(477, 32, "adoptcatalog", "adoptcatalog/page1");
		adoptcatalogPage1.setOrigin(0, 0);

		// adoptcatalogNextButton1
		const adoptcatalogNextButton1 = this.add.zone(766.5, 429.5, 575, 793);

		// adoptcatalogCloseButton1
		const adoptcatalogCloseButton1 = this.add.zone(988.5, 148.5, 133, 223);

		// adoptcatalogPage2
		const adoptcatalogPage2 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page2");
		adoptcatalogPage2.setOrigin(0, 0);
		adoptcatalogPage2.visible = false;

		// adoptcatalogCloseButton2
		const adoptcatalogCloseButton2 = this.add.zone(1267.5, 151.5, 133, 225);
		adoptcatalogCloseButton2.visible = false;

		// adoptcatalogPreviousButton1
		const adoptcatalogPreviousButton1 = this.add.zone(256, 702, 134, 224);
		adoptcatalogPreviousButton1.visible = false;

		// adoptcatalogNextButton2
		const adoptcatalogNextButton2 = this.add.zone(1266, 702, 134, 224);
		adoptcatalogNextButton2.visible = false;

		// adoptcatalogPage3
		const adoptcatalogPage3 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page3");
		adoptcatalogPage3.setOrigin(0, 0);
		adoptcatalogPage3.visible = false;

		// adoptcatalogPage3AdoptPuffle5Button
		const adoptcatalogPage3AdoptPuffle5Button = this.add.zone(940.5, 533.5, 217, 91);
		adoptcatalogPage3AdoptPuffle5Button.visible = false;

		// adoptcatalogPage3AdoptPuffle0Button
		const adoptcatalogPage3AdoptPuffle0Button = this.add.zone(356.5, 562, 215, 90);
		adoptcatalogPage3AdoptPuffle0Button.visible = false;

		// adoptcatalogPage4
		const adoptcatalogPage4 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page4");
		adoptcatalogPage4.setOrigin(0, 0);
		adoptcatalogPage4.visible = false;

		// adoptcatalogPage4AdoptPuffle1Button
		const adoptcatalogPage4AdoptPuffle1Button = this.add.zone(597.5, 503.5, 217, 91);
		adoptcatalogPage4AdoptPuffle1Button.visible = false;

		// adoptcatalogPage4AdoptPuffle2Button
		const adoptcatalogPage4AdoptPuffle2Button = this.add.zone(1157, 539.5, 216, 91);
		adoptcatalogPage4AdoptPuffle2Button.visible = false;

		// adoptcatalogPage5
		const adoptcatalogPage5 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page5");
		adoptcatalogPage5.setOrigin(0, 0);
		adoptcatalogPage5.visible = false;

		// adoptcatalogPage5AdoptPuffle3Button
		const adoptcatalogPage5AdoptPuffle3Button = this.add.zone(353.5, 534.5, 217, 91);
		adoptcatalogPage5AdoptPuffle3Button.visible = false;

		// adoptcatalogPage5AdoptPuffle6Button
		const adoptcatalogPage5AdoptPuffle6Button = this.add.zone(913, 526.5, 216, 91);
		adoptcatalogPage5AdoptPuffle6Button.visible = false;

		// adoptcatalogPage6
		const adoptcatalogPage6 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page6");
		adoptcatalogPage6.setOrigin(0, 0);
		adoptcatalogPage6.visible = false;

		// adoptcatalogPage6AdoptPuffle7Button
		const adoptcatalogPage6AdoptPuffle7Button = this.add.zone(1166.5, 531.5, 217, 91);
		adoptcatalogPage6AdoptPuffle7Button.visible = false;

		// adoptcatalogPage6AdoptPuffle4Button
		const adoptcatalogPage6AdoptPuffle4Button = this.add.zone(587, 532.5, 216, 91);
		adoptcatalogPage6AdoptPuffle4Button.visible = false;

		// adoptcatalogPage7
		const adoptcatalogPage7 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page7");
		adoptcatalogPage7.setOrigin(0, 0);
		adoptcatalogPage7.visible = false;

		// adoptcatalogPage7AdoptPuffle8Button
		const adoptcatalogPage7AdoptPuffle8Button = this.add.zone(362.5, 513.5, 217, 91);
		adoptcatalogPage7AdoptPuffle8Button.visible = false;

		// adoptcatalogPage7AdoptPuffle9Button
		const adoptcatalogPage7AdoptPuffle9Button = this.add.zone(911, 542.5, 216, 91);
		adoptcatalogPage7AdoptPuffle9Button.visible = false;

		// adoptcatalogPage8
		const adoptcatalogPage8 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page8");
		adoptcatalogPage8.setOrigin(0, 0);
		adoptcatalogPage8.visible = false;

		// adoptcatalogPage9
		const adoptcatalogPage9 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page9");
		adoptcatalogPage9.setOrigin(0, 0);
		adoptcatalogPage9.visible = false;

		// adoptcatalogPage10
		const adoptcatalogPage10 = this.add.image(176, 34, "adoptcatalog", "adoptcatalog/page10");
		adoptcatalogPage10.setOrigin(0, 0);
		adoptcatalogPage10.visible = false;

		// adoptcatalogPage11
		const adoptcatalogPage11 = this.add.image(477, 32, "adoptcatalog", "adoptcatalog/page11");
		adoptcatalogPage11.setOrigin(0, 0);
		adoptcatalogPage11.visible = false;

		// adoptcatalogCloseButton3
		const adoptcatalogCloseButton3 = this.add.zone(556, 149.5, 134, 225);
		adoptcatalogCloseButton3.visible = false;

		// adoptcatalogPreviousButton2
		const adoptcatalogPreviousButton2 = this.add.zone(556.5, 701, 133, 224);
		adoptcatalogPreviousButton2.visible = false;

		const pages = [
			[adoptcatalogPage1, adoptcatalogNextButton1, adoptcatalogCloseButton1],
			[adoptcatalogPage2, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2],
			[adoptcatalogPage3, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2, adoptcatalogPage3AdoptPuffle5Button, adoptcatalogPage3AdoptPuffle0Button],
			[adoptcatalogPage4, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2, adoptcatalogPage4AdoptPuffle1Button, adoptcatalogPage4AdoptPuffle2Button],
			[adoptcatalogPage5, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2, adoptcatalogPage5AdoptPuffle3Button, adoptcatalogPage5AdoptPuffle6Button],
			[adoptcatalogPage6, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2, adoptcatalogPage6AdoptPuffle7Button, adoptcatalogPage6AdoptPuffle4Button],
			[adoptcatalogPage7, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2, adoptcatalogPage7AdoptPuffle8Button, adoptcatalogPage7AdoptPuffle9Button],
			[adoptcatalogPage8, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2],
			[adoptcatalogPage9, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2],
			[adoptcatalogPage10, adoptcatalogCloseButton2, adoptcatalogPreviousButton1, adoptcatalogNextButton2],
			[adoptcatalogPage11, adoptcatalogCloseButton3, adoptcatalogPreviousButton2]
		];

		// Setting all interactives sprites starts here
		adoptcatalogOverlay.setInteractive();
		adoptcatalogNextButton1.setInteractive({ useHandCursor: true });
		adoptcatalogCloseButton1.setInteractive({ useHandCursor: true });
		adoptcatalogCloseButton2.setInteractive({ useHandCursor: true });
		adoptcatalogPreviousButton1.setInteractive({ useHandCursor: true });
		adoptcatalogNextButton2.setInteractive({ useHandCursor: true });
		adoptcatalogPage3AdoptPuffle5Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage3AdoptPuffle0Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage4AdoptPuffle1Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage4AdoptPuffle2Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage5AdoptPuffle3Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage5AdoptPuffle6Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage6AdoptPuffle7Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage6AdoptPuffle4Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage7AdoptPuffle8Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage7AdoptPuffle9Button.setInteractive({ useHandCursor: true });
		adoptcatalogCloseButton3.setInteractive({ useHandCursor: true });
		adoptcatalogPreviousButton2.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		adoptcatalogPage3AdoptPuffle5Button.on("pointerup", () => {
			// TODO: adopt puffle 5
			showFeatureNotAdded();
		});

		adoptcatalogPage3AdoptPuffle0Button.on("pointerup", () => {
			// TODO: adopt puffle 0
			showFeatureNotAdded();
		});

		adoptcatalogPage4AdoptPuffle1Button.on("pointerup", () => {
			// TODO: adopt puffle 1
			showFeatureNotAdded();
		});

		adoptcatalogPage4AdoptPuffle2Button.on("pointerup", () => {
			// TODO: adopt puffle 2
			showFeatureNotAdded();
		});

		adoptcatalogPage5AdoptPuffle3Button.on("pointerup", () => {
			// TODO: adopt puffle 3
			showFeatureNotAdded();
		});

		adoptcatalogPage5AdoptPuffle6Button.on("pointerup", () => {
			// TODO: adopt puffle 6
			showFeatureNotAdded();
		});

		adoptcatalogPage6AdoptPuffle7Button.on("pointerup", () => {
			// TODO: adopt puffle 7
			showFeatureNotAdded();
		});

		adoptcatalogPage6AdoptPuffle4Button.on("pointerup", () => {
			// TODO: adopt puffle 4
			showFeatureNotAdded();
		});

		adoptcatalogPage7AdoptPuffle8Button.on("pointerup", () => {
			// TODO: adopt puffle 8
			showFeatureNotAdded();
		});

		adoptcatalogPage7AdoptPuffle9Button.on("pointerup", () => {
			// TODO: adopt puffle 9
			showFeatureNotAdded();
		});

		adoptcatalogNextButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		adoptcatalogCloseButton1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalogCloseButton2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalogPreviousButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		adoptcatalogNextButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		adoptcatalogCloseButton3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalogPreviousButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_ADOPT);
	}
}
