import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, refreshCatalogInput, setCatalogHitArea } from '../catalogHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { SCENE_CATALOG_PIRATE } from '../../sceneNames.js';

export class PirateCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_PIRATE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "piratecatalog",
			paths: ["assets/catalogs/pirate/piratecatalog.json"]
		});
	}

	createContent() {
		// piratecatalogBlocker
		const piratecatalogBlocker = this.add.zone(0, 0, 1520, 960);
		piratecatalogBlocker.setOrigin(0, 0);

		// piratecatalogPage1Art1
		const piratecatalogPage1Art1 = this.add.image(48, 26, "piratecatalog", "piratecatalog/page1Art1");
		piratecatalogPage1Art1.setOrigin(0, 0);

		// piratecatalogPage1Close
		const piratecatalogPage1Close = this.add.image(1387, 50, "piratecatalog", "piratecatalog/page1Close");
		piratecatalogPage1Close.setOrigin(0, 0);

		// piratecatalogPage1CloseButton
		const piratecatalogPage1CloseButton = this.add.zone(1387, 50, 56, 57);
		piratecatalogPage1CloseButton.setOrigin(0, 0);

		// piratecatalogPage1Buy1
		const piratecatalogPage1Buy1 = this.add.image(1046, 781, "piratecatalog", "piratecatalog/page1Buy1");
		piratecatalogPage1Buy1.setOrigin(0, 0);

		// piratecatalogPage1Buy1Button
		const piratecatalogPage1Buy1Button = this.add.zone(1046, 781, 127, 71);
		piratecatalogPage1Buy1Button.setOrigin(0, 0);

		// piratecatalogPage1Art2
		const piratecatalogPage1Art2 = this.add.image(148, 598, "piratecatalog", "piratecatalog/page1Art2");
		piratecatalogPage1Art2.setOrigin(0, 0);

		// piratecatalogPage1Buy2
		const piratecatalogPage1Buy2 = this.add.image(146, 684, "piratecatalog", "piratecatalog/page1Buy2");
		piratecatalogPage1Buy2.setOrigin(0, 0);

		// piratecatalogPage1Buy2Button
		const piratecatalogPage1Buy2Button = this.add.zone(146, 684, 238, 144);
		piratecatalogPage1Buy2Button.setOrigin(0, 0);

		// piratecatalogPage1Buy3
		const piratecatalogPage1Buy3 = this.add.image(493, 723, "piratecatalog", "piratecatalog/page1Buy3");
		piratecatalogPage1Buy3.setOrigin(0, 0);

		// piratecatalogPage1Buy3Button
		const piratecatalogPage1Buy3Button = this.add.zone(493, 723, 127, 71);
		piratecatalogPage1Buy3Button.setOrigin(0, 0);

		// piratecatalogPage1Art3
		const piratecatalogPage1Art3 = this.add.image(512, 367, "piratecatalog", "piratecatalog/page1Art3");
		piratecatalogPage1Art3.setOrigin(0, 0);

		// piratecatalogPage1Buy4
		const piratecatalogPage1Buy4 = this.add.image(578, 452, "piratecatalog", "piratecatalog/page1Buy4");
		piratecatalogPage1Buy4.setOrigin(0, 0);

		// piratecatalogPage1Buy4Button
		const piratecatalogPage1Buy4Button = this.add.zone(578, 452, 128, 72);
		piratecatalogPage1Buy4Button.setOrigin(0, 0);

		// piratecatalogPage1Buy5
		const piratecatalogPage1Buy5 = this.add.image(892, 460, "piratecatalog", "piratecatalog/page1Buy5");
		piratecatalogPage1Buy5.setOrigin(0, 0);

		// piratecatalogPage1Buy5Button
		const piratecatalogPage1Buy5Button = this.add.zone(892, 460, 128, 72);
		piratecatalogPage1Buy5Button.setOrigin(0, 0);

		// piratecatalogPage1Buy6
		const piratecatalogPage1Buy6 = this.add.image(1236, 452, "piratecatalog", "piratecatalog/page1Buy6");
		piratecatalogPage1Buy6.setOrigin(0, 0);

		// piratecatalogPage1Buy6Button
		const piratecatalogPage1Buy6Button = this.add.zone(1236, 452, 127, 72);
		piratecatalogPage1Buy6Button.setOrigin(0, 0);

		// piratecatalogPage1Art4
		const piratecatalogPage1Art4 = this.add.image(144, 7, "piratecatalog", "piratecatalog/page1Art4");
		piratecatalogPage1Art4.setOrigin(0, 0);

		// piratecatalogPage1
		const piratecatalogPage1 = this.add.container(0, 0, [
			piratecatalogPage1Art1,
			piratecatalogPage1Close,
			piratecatalogPage1CloseButton,
			piratecatalogPage1Buy1,
			piratecatalogPage1Buy1Button,
			piratecatalogPage1Art2,
			piratecatalogPage1Buy2,
			piratecatalogPage1Buy2Button,
			piratecatalogPage1Buy3,
			piratecatalogPage1Buy3Button,
			piratecatalogPage1Art3,
			piratecatalogPage1Buy4,
			piratecatalogPage1Buy4Button,
			piratecatalogPage1Buy5,
			piratecatalogPage1Buy5Button,
			piratecatalogPage1Buy6,
			piratecatalogPage1Buy6Button,
			piratecatalogPage1Art4
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			piratecatalogPage1
		];
		this.catalogClips = {};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, piratecatalogPage1Buy6Button, "piratecatalog/page1Buy6Hit", 4);
		setCatalogHitArea(this, piratecatalogPage1Buy5Button, "piratecatalog/page1Buy5Hit", 4);
		setCatalogHitArea(this, piratecatalogPage1Buy4Button, "piratecatalog/page1Buy4Hit", 4);
		setCatalogHitArea(this, piratecatalogPage1Buy3Button, "piratecatalog/page1Buy3Hit", 4);
		piratecatalogPage1Buy2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, piratecatalogPage1Buy1Button, "piratecatalog/page1Buy1Hit", 4);
		setCatalogHitArea(this, piratecatalogPage1CloseButton, "piratecatalog/page1CloseHit", 4);
		piratecatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(piratecatalogPage1CloseButton, piratecatalogPage1Close, "piratecatalog/page1Close");

		piratecatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PIRATE);
		});

		addCatalogButtonStates(piratecatalogPage1Buy1Button, piratecatalogPage1Buy1, "piratecatalog/page1Buy1");

		piratecatalogPage1Buy1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(piratecatalogPage1Buy2Button, piratecatalogPage1Buy2, "piratecatalog/page1Buy2");

		piratecatalogPage1Buy2Button.on("pointerup", () => {
			buyCatalogItem(1304);
		});

		addCatalogButtonStates(piratecatalogPage1Buy3Button, piratecatalogPage1Buy3, "piratecatalog/page1Buy3");

		piratecatalogPage1Buy3Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(piratecatalogPage1Buy4Button, piratecatalogPage1Buy4, "piratecatalog/page1Buy4");

		piratecatalogPage1Buy4Button.on("pointerup", () => {
			buyCatalogItem(2040);
		});

		addCatalogButtonStates(piratecatalogPage1Buy5Button, piratecatalogPage1Buy5, "piratecatalog/page1Buy5");

		piratecatalogPage1Buy5Button.on("pointerup", () => {
			buyCatalogItem(4423);
		});

		addCatalogButtonStates(piratecatalogPage1Buy6Button, piratecatalogPage1Buy6, "piratecatalog/page1Buy6");

		piratecatalogPage1Buy6Button.on("pointerup", () => {
			buyCatalogItem(5118);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_PIRATE);
	}
}
