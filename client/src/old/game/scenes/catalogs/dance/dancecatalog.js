import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, refreshCatalogInput, setCatalogHitArea } from '../catalogHelper.js';
import { SCENE_CATALOG_DANCE } from '../../sceneNames.js';

export class DanceCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_DANCE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dancecatalog",
			paths: ["assets/catalogs/dance/dancecatalog.json"]
		});
	}

	createContent() {
		// dancecatalogBlocker
		const dancecatalogBlocker = this.add.zone(0, 0, 1520, 960);
		dancecatalogBlocker.setOrigin(0, 0);

		// dancecatalogPage1Art1
		const dancecatalogPage1Art1 = this.add.image(404, 57, "dancecatalog", "dancecatalog/page1Art1");
		dancecatalogPage1Art1.setOrigin(0, 0);

		// dancecatalogPage1Art5
		const dancecatalogPage1Art5 = this.add.image(807, 471, "dancecatalog", "dancecatalog/page1Art5");
		dancecatalogPage1Art5.setOrigin(0, 0);

		// dancecatalogPage1Buy1
		const dancecatalogPage1Buy1 = this.add.image(643, 284, "dancecatalog", "dancecatalog/page1Buy1");
		dancecatalogPage1Buy1.setOrigin(0, 0);

		// dancecatalogPage1Buy1Button
		const dancecatalogPage1Buy1Button = this.add.zone(643, 284, 148, 145);
		dancecatalogPage1Buy1Button.setOrigin(0, 0);

		// dancecatalogPage1Art2
		const dancecatalogPage1Art2 = this.add.image(823, 281, "dancecatalog", "dancecatalog/page1Art2");
		dancecatalogPage1Art2.setOrigin(0, 0);

		// dancecatalogPage1Buy2
		const dancecatalogPage1Buy2 = this.add.image(503, 252, "dancecatalog", "dancecatalog/page1Buy2");
		dancecatalogPage1Buy2.setOrigin(0, 0);

		// dancecatalogPage1Buy2Button
		const dancecatalogPage1Buy2Button = this.add.zone(503, 252, 218, 92);
		dancecatalogPage1Buy2Button.setOrigin(0, 0);

		// dancecatalogPage1Art3
		const dancecatalogPage1Art3 = this.add.image(594, 440, "dancecatalog", "dancecatalog/page1Art3");
		dancecatalogPage1Art3.setOrigin(0, 0);

		// dancecatalogPage1Buy3
		const dancecatalogPage1Buy3 = this.add.image(493, 379, "dancecatalog", "dancecatalog/page1Buy3");
		dancecatalogPage1Buy3.setOrigin(0, 0);

		// dancecatalogPage1Buy3Button
		const dancecatalogPage1Buy3Button = this.add.zone(493, 379, 171, 131);
		dancecatalogPage1Buy3Button.setOrigin(0, 0);

		// dancecatalogPage1Buy4
		const dancecatalogPage1Buy4 = this.add.image(871, 404, "dancecatalog", "dancecatalog/page1Buy4");
		dancecatalogPage1Buy4.setOrigin(0, 0);

		// dancecatalogPage1Buy4Button
		const dancecatalogPage1Buy4Button = this.add.zone(871, 404, 147, 151);
		dancecatalogPage1Buy4Button.setOrigin(0, 0);

		// dancecatalogPage1Buy5
		const dancecatalogPage1Buy5 = this.add.image(773, 401, "dancecatalog", "dancecatalog/page1Buy5");
		dancecatalogPage1Buy5.setOrigin(0, 0);

		// dancecatalogPage1Buy5Button
		const dancecatalogPage1Buy5Button = this.add.zone(773, 401, 171, 140);
		dancecatalogPage1Buy5Button.setOrigin(0, 0);

		// dancecatalogPage1Art4
		const dancecatalogPage1Art4 = this.add.image(652, 544, "dancecatalog", "dancecatalog/page1Art4");
		dancecatalogPage1Art4.setOrigin(0, 0);

		// dancecatalogPage1Buy6
		const dancecatalogPage1Buy6 = this.add.image(653, 475, "dancecatalog", "dancecatalog/page1Buy6");
		dancecatalogPage1Buy6.setOrigin(0, 0);

		// dancecatalogPage1Buy6Button
		const dancecatalogPage1Buy6Button = this.add.zone(653, 475, 173, 113);
		dancecatalogPage1Buy6Button.setOrigin(0, 0);

		// dancecatalogPage1Buy7
		const dancecatalogPage1Buy7 = this.add.image(795, 468, "dancecatalog", "dancecatalog/page1Buy7");
		dancecatalogPage1Buy7.setOrigin(0, 0);

		// dancecatalogPage1Buy7Button
		const dancecatalogPage1Buy7Button = this.add.zone(795, 468, 241, 141);
		dancecatalogPage1Buy7Button.setOrigin(0, 0);

		// dancecatalogPage1Close
		const dancecatalogPage1Close = this.add.image(981, 67, "dancecatalog", "dancecatalog/page1Close");
		dancecatalogPage1Close.setOrigin(0, 0);

		// dancecatalogPage1CloseButton
		const dancecatalogPage1CloseButton = this.add.zone(950, 28, 169, 299);
		dancecatalogPage1CloseButton.setOrigin(0, 0);

		// dancecatalogPage1
		const dancecatalogPage1 = this.add.container(0, 0, [
			dancecatalogPage1Art1,
			dancecatalogPage1Art5,
			dancecatalogPage1Buy1,
			dancecatalogPage1Buy1Button,
			dancecatalogPage1Art2,
			dancecatalogPage1Buy2,
			dancecatalogPage1Buy2Button,
			dancecatalogPage1Art3,
			dancecatalogPage1Buy3,
			dancecatalogPage1Buy3Button,
			dancecatalogPage1Buy4,
			dancecatalogPage1Buy4Button,
			dancecatalogPage1Buy5,
			dancecatalogPage1Buy5Button,
			dancecatalogPage1Art4,
			dancecatalogPage1Buy6,
			dancecatalogPage1Buy6Button,
			dancecatalogPage1Buy7,
			dancecatalogPage1Buy7Button,
			dancecatalogPage1Close,
			dancecatalogPage1CloseButton
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			dancecatalogPage1
		];
		this.catalogClips = {};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, dancecatalogPage1CloseButton, "dancecatalog/page1CloseHit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy7Button, "dancecatalog/page1Buy7Hit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy6Button, "dancecatalog/page1Buy6Hit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy5Button, "dancecatalog/page1Buy5Hit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy4Button, "dancecatalog/page1Buy4Hit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy3Button, "dancecatalog/page1Buy3Hit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy2Button, "dancecatalog/page1Buy2Hit", 4);
		setCatalogHitArea(this, dancecatalogPage1Buy1Button, "dancecatalog/page1Buy1Hit", 4);
		dancecatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(dancecatalogPage1Buy1Button, dancecatalogPage1Buy1, "dancecatalog/page1Buy1");

		dancecatalogPage1Buy1Button.on("pointerup", () => {
			buyCatalogItem(5038);
		});

		addCatalogButtonStates(dancecatalogPage1Buy2Button, dancecatalogPage1Buy2, "dancecatalog/page1Buy2");

		dancecatalogPage1Buy2Button.on("pointerup", () => {
			buyCatalogItem(5037);
		});

		addCatalogButtonStates(dancecatalogPage1Buy3Button, dancecatalogPage1Buy3, "dancecatalog/page1Buy3");

		dancecatalogPage1Buy3Button.on("pointerup", () => {
			buyCatalogItem(5039);
		});

		addCatalogButtonStates(dancecatalogPage1Buy4Button, dancecatalogPage1Buy4, "dancecatalog/page1Buy4");

		dancecatalogPage1Buy4Button.on("pointerup", () => {
			buyCatalogItem(5070);
		});

		addCatalogButtonStates(dancecatalogPage1Buy5Button, dancecatalogPage1Buy5, "dancecatalog/page1Buy5");

		dancecatalogPage1Buy5Button.on("pointerup", () => {
			buyCatalogItem(5072);
		});

		addCatalogButtonStates(dancecatalogPage1Buy6Button, dancecatalogPage1Buy6, "dancecatalog/page1Buy6");

		dancecatalogPage1Buy6Button.on("pointerup", () => {
			buyCatalogItem(5071);
		});

		addCatalogButtonStates(dancecatalogPage1Buy7Button, dancecatalogPage1Buy7, "dancecatalog/page1Buy7");

		dancecatalogPage1Buy7Button.on("pointerup", () => {
			buyCatalogItem(5121);
		});

		addCatalogButtonStates(dancecatalogPage1CloseButton, dancecatalogPage1Close, "dancecatalog/page1Close");

		dancecatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_DANCE);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_DANCE);
	}
}
