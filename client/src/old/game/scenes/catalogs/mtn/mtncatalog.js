import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, refreshCatalogInput, setCatalogHitArea } from '../catalogHelper.js';
import { SCENE_CATALOG_MTN } from '../../sceneNames.js';

export class MtnCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_MTN);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "mtncatalog",
			paths: ["assets/catalogs/mtn/mtncatalog.json"]
		});
	}

	createContent() {
		// mtncatalogBlocker
		const mtncatalogBlocker = this.add.zone(0, 0, 1520, 960);
		mtncatalogBlocker.setOrigin(0, 0);

		// mtncatalogPage1Art1
		const mtncatalogPage1Art1 = this.add.image(419, 72, "mtncatalog", "mtncatalog/page1Art1");
		mtncatalogPage1Art1.setOrigin(0, 0);

		// mtncatalogPage1Buy1
		const mtncatalogPage1Buy1 = this.add.image(541, 371, "mtncatalog", "mtncatalog/page1Buy1");
		mtncatalogPage1Buy1.setOrigin(0, 0);

		// mtncatalogPage1Buy1Button
		const mtncatalogPage1Buy1Button = this.add.zone(541, 371, 222, 139);
		mtncatalogPage1Buy1Button.setOrigin(0, 0);

		// mtncatalogPage1Art2
		const mtncatalogPage1Art2 = this.add.image(447, 84, "mtncatalog", "mtncatalog/page1Art2");
		mtncatalogPage1Art2.setOrigin(0, 0);

		// mtncatalogPage1Buy2
		const mtncatalogPage1Buy2 = this.add.image(520, 703, "mtncatalog", "mtncatalog/page1Buy2");
		mtncatalogPage1Buy2.setOrigin(0, 0);

		// mtncatalogPage1Buy2Button
		const mtncatalogPage1Buy2Button = this.add.zone(520, 703, 319, 114);
		mtncatalogPage1Buy2Button.setOrigin(0, 0);

		// mtncatalogPage1Buy3
		const mtncatalogPage1Buy3 = this.add.image(730, 564, "mtncatalog", "mtncatalog/page1Buy3");
		mtncatalogPage1Buy3.setOrigin(0, 0);

		// mtncatalogPage1Buy3Button
		const mtncatalogPage1Buy3Button = this.add.zone(730, 564, 296, 137);
		mtncatalogPage1Buy3Button.setOrigin(0, 0);

		// mtncatalogPage1Art3
		const mtncatalogPage1Art3 = this.add.image(404, 59, "mtncatalog", "mtncatalog/page1Art3");
		mtncatalogPage1Art3.setOrigin(0, 0);

		// mtncatalogPage1Close
		const mtncatalogPage1Close = this.add.image(981, 67, "mtncatalog", "mtncatalog/page1Close");
		mtncatalogPage1Close.setOrigin(0, 0);

		// mtncatalogPage1CloseButton
		const mtncatalogPage1CloseButton = this.add.zone(950, 28, 169, 299);
		mtncatalogPage1CloseButton.setOrigin(0, 0);

		// mtncatalogPage1
		const mtncatalogPage1 = this.add.container(0, 0, [
			mtncatalogPage1Art1,
			mtncatalogPage1Buy1,
			mtncatalogPage1Buy1Button,
			mtncatalogPage1Art2,
			mtncatalogPage1Buy2,
			mtncatalogPage1Buy2Button,
			mtncatalogPage1Buy3,
			mtncatalogPage1Buy3Button,
			mtncatalogPage1Art3,
			mtncatalogPage1Close,
			mtncatalogPage1CloseButton
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			mtncatalogPage1
		];
		this.catalogClips = {};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, mtncatalogPage1CloseButton, "mtncatalog/page1CloseHit", 4);
		setCatalogHitArea(this, mtncatalogPage1Buy3Button, "mtncatalog/page1Buy3Hit", 4);
		setCatalogHitArea(this, mtncatalogPage1Buy2Button, "mtncatalog/page1Buy2Hit", 4);
		setCatalogHitArea(this, mtncatalogPage1Buy1Button, "mtncatalog/page1Buy1Hit", 4);
		mtncatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(mtncatalogPage1Buy1Button, mtncatalogPage1Buy1, "mtncatalog/page1Buy1");

		mtncatalogPage1Buy1Button.on("pointerup", () => {
			buyCatalogItem(5021);
		});

		addCatalogButtonStates(mtncatalogPage1Buy2Button, mtncatalogPage1Buy2, "mtncatalog/page1Buy2");

		mtncatalogPage1Buy2Button.on("pointerup", () => {
			buyCatalogItem(5046);
		});

		addCatalogButtonStates(mtncatalogPage1Buy3Button, mtncatalogPage1Buy3, "mtncatalog/page1Buy3");

		mtncatalogPage1Buy3Button.on("pointerup", () => {
			buyCatalogItem(5047);
		});

		addCatalogButtonStates(mtncatalogPage1CloseButton, mtncatalogPage1Close, "mtncatalog/page1Close");

		mtncatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_MTN);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_MTN);
	}
}
