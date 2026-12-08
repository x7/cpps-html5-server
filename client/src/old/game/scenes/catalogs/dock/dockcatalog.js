import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, refreshCatalogInput, setCatalogHitArea } from '../catalogHelper.js';
import { SCENE_CATALOG_DOCK } from '../../sceneNames.js';

export class DockCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_DOCK);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dockcatalog",
			paths: ["assets/catalogs/dock/dockcatalog.json"]
		});
	}

	createContent() {
		// dockcatalogBlocker
		const dockcatalogBlocker = this.add.zone(0, 0, 1520, 960);
		dockcatalogBlocker.setOrigin(0, 0);

		// dockcatalogPage1Art1
		const dockcatalogPage1Art1 = this.add.image(404, 57, "dockcatalog", "dockcatalog/page1Art1");
		dockcatalogPage1Art1.setOrigin(0, 0);

		// dockcatalogPage1Buy1
		const dockcatalogPage1Buy1 = this.add.image(522, 324, "dockcatalog", "dockcatalog/page1Buy1");
		dockcatalogPage1Buy1.setOrigin(0, 0);

		// dockcatalogPage1Buy1Button
		const dockcatalogPage1Buy1Button = this.add.zone(522, 324, 155, 124);
		dockcatalogPage1Buy1Button.setOrigin(0, 0);

		// dockcatalogPage1Buy2
		const dockcatalogPage1Buy2 = this.add.image(576, 442, "dockcatalog", "dockcatalog/page1Buy2");
		dockcatalogPage1Buy2.setOrigin(0, 0);

		// dockcatalogPage1Buy2Button
		const dockcatalogPage1Buy2Button = this.add.zone(576, 442, 198, 115);
		dockcatalogPage1Buy2Button.setOrigin(0, 0);

		// dockcatalogPage1Art2
		const dockcatalogPage1Art2 = this.add.image(641, 171, "dockcatalog", "dockcatalog/page1Art2");
		dockcatalogPage1Art2.setOrigin(0, 0);

		// dockcatalogPage1Close
		const dockcatalogPage1Close = this.add.image(981, 67, "dockcatalog", "dockcatalog/page1Close");
		dockcatalogPage1Close.setOrigin(0, 0);

		// dockcatalogPage1CloseButton
		const dockcatalogPage1CloseButton = this.add.zone(950, 28, 169, 299);
		dockcatalogPage1CloseButton.setOrigin(0, 0);

		// dockcatalogPage1
		const dockcatalogPage1 = this.add.container(0, 0, [
			dockcatalogPage1Art1,
			dockcatalogPage1Buy1,
			dockcatalogPage1Buy1Button,
			dockcatalogPage1Buy2,
			dockcatalogPage1Buy2Button,
			dockcatalogPage1Art2,
			dockcatalogPage1Close,
			dockcatalogPage1CloseButton
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			dockcatalogPage1
		];
		this.catalogClips = {};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, dockcatalogPage1CloseButton, "dockcatalog/page1CloseHit", 4);
		setCatalogHitArea(this, dockcatalogPage1Buy2Button, "dockcatalog/page1Buy2Hit", 4);
		setCatalogHitArea(this, dockcatalogPage1Buy1Button, "dockcatalog/page1Buy1Hit", 4);
		dockcatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(dockcatalogPage1Buy1Button, dockcatalogPage1Buy1, "dockcatalog/page1Buy1");

		dockcatalogPage1Buy1Button.on("pointerup", () => {
			buyCatalogItem(711);
		});

		addCatalogButtonStates(dockcatalogPage1Buy2Button, dockcatalogPage1Buy2, "dockcatalog/page1Buy2");

		dockcatalogPage1Buy2Button.on("pointerup", () => {
			buyCatalogItem(712);
		});

		addCatalogButtonStates(dockcatalogPage1CloseButton, dockcatalogPage1Close, "dockcatalog/page1Close");

		dockcatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_DOCK);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_DOCK);
	}
}
