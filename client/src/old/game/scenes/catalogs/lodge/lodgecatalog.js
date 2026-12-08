import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, refreshCatalogInput, setCatalogHitArea } from '../catalogHelper.js';
import { SCENE_CATALOG_LODGE } from '../../sceneNames.js';

export class LodgeCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_LODGE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lodgecatalog",
			paths: ["assets/catalogs/lodge/lodgecatalog.json"]
		});
	}

	createContent() {
		// lodgecatalogBlocker
		const lodgecatalogBlocker = this.add.zone(0, 0, 1520, 960);
		lodgecatalogBlocker.setOrigin(0, 0);

		// lodgecatalogPage1Art1
		const lodgecatalogPage1Art1 = this.add.image(404, 57, "lodgecatalog", "lodgecatalog/page1Art1");
		lodgecatalogPage1Art1.setOrigin(0, 0);

		// lodgecatalogPage1Buy
		const lodgecatalogPage1Buy = this.add.image(783, 383, "lodgecatalog", "lodgecatalog/page1Buy");
		lodgecatalogPage1Buy.setOrigin(0, 0);

		// lodgecatalogPage1BuyButton
		const lodgecatalogPage1BuyButton = this.add.zone(783, 383, 179, 146);
		lodgecatalogPage1BuyButton.setOrigin(0, 0);

		// lodgecatalogPage1Art2
		const lodgecatalogPage1Art2 = this.add.image(642, 170, "lodgecatalog", "lodgecatalog/page1Art2");
		lodgecatalogPage1Art2.setOrigin(0, 0);

		// lodgecatalogPage1Close
		const lodgecatalogPage1Close = this.add.image(981, 67, "lodgecatalog", "lodgecatalog/page1Close");
		lodgecatalogPage1Close.setOrigin(0, 0);

		// lodgecatalogPage1CloseButton
		const lodgecatalogPage1CloseButton = this.add.zone(950, 28, 169, 299);
		lodgecatalogPage1CloseButton.setOrigin(0, 0);

		// lodgecatalogPage1
		const lodgecatalogPage1 = this.add.container(0, 0, [
			lodgecatalogPage1Art1,
			lodgecatalogPage1Buy,
			lodgecatalogPage1BuyButton,
			lodgecatalogPage1Art2,
			lodgecatalogPage1Close,
			lodgecatalogPage1CloseButton
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			lodgecatalogPage1
		];
		this.catalogClips = {};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, lodgecatalogPage1CloseButton, "lodgecatalog/page1CloseHit", 4);
		setCatalogHitArea(this, lodgecatalogPage1BuyButton, "lodgecatalog/page1BuyHit", 4);
		lodgecatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(lodgecatalogPage1BuyButton, lodgecatalogPage1Buy, "lodgecatalog/page1Buy");

		lodgecatalogPage1BuyButton.on("pointerup", () => {
			buyCatalogItem(321);
		});

		addCatalogButtonStates(lodgecatalogPage1CloseButton, lodgecatalogPage1Close, "lodgecatalog/page1Close");

		lodgecatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LODGE);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_LODGE);
	}
}
