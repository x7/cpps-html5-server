import Phaser from 'phaser';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, addCatalogSecretStars, buyCatalogItem, createCatalogClip, loadCatalogSecretStars, refreshCatalogInput, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { SCENE_CATALOG_COVE } from '../../sceneNames.js';

export class CoveCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_COVE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "covecatalog",
			paths: ["assets/catalogs/cove/covecatalog.json"]
		});

		loadCatalogSecretStars(this);
	}

	createContent() {
		// covecatalogBlocker
		const covecatalogBlocker = this.add.zone(0, 0, 1520, 960);
		covecatalogBlocker.setOrigin(0, 0);

		// covecatalogPage1Art1
		const covecatalogPage1Art1 = this.add.image(404, 57, "covecatalog", "covecatalog/page1Art1");
		covecatalogPage1Art1.setOrigin(0, 0);

		// covecatalogPage1Buy1
		const covecatalogPage1Buy1 = this.add.image(507, 267, "covecatalog", "covecatalog/page1Buy1");
		covecatalogPage1Buy1.setOrigin(0, 0);

		// covecatalogPage1Buy1Button
		const covecatalogPage1Buy1Button = this.add.zone(507, 267, 155, 124);
		covecatalogPage1Buy1Button.setOrigin(0, 0);

		// covecatalogPage1Buy2
		const covecatalogPage1Buy2 = this.add.image(605, 412, "covecatalog", "covecatalog/page1Buy2");
		covecatalogPage1Buy2.setOrigin(0, 0);

		// covecatalogPage1Buy2Button
		const covecatalogPage1Buy2Button = this.add.zone(605, 412, 187, 123);
		covecatalogPage1Buy2Button.setOrigin(0, 0);

		// covecatalogPage1Art2
		const covecatalogPage1Art2 = this.add.image(528, 103, "covecatalog", "covecatalog/page1Art2");
		covecatalogPage1Art2.setOrigin(0, 0);

		// covecatalogPage1Close
		const covecatalogPage1Close = this.add.image(981, 67, "covecatalog", "covecatalog/page1Close");
		covecatalogPage1Close.setOrigin(0, 0);

		// covecatalogPage1CloseButton
		const covecatalogPage1CloseButton = this.add.zone(950, 28, 169, 299);
		covecatalogPage1CloseButton.setOrigin(0, 0);

		// covecatalogPage1SecretClipFrame1
		const covecatalogPage1SecretClipFrame1 = this.add.container(0, 0);

		// covecatalogPage1SecretClipFrame2Art1
		const covecatalogPage1SecretClipFrame2Art1 = this.add.image(517, 323, "covecatalog", "covecatalog/page1SecretClipFrame2Art1");
		covecatalogPage1SecretClipFrame2Art1.setOrigin(0, 0);

		// covecatalogPage1SecretClipFrame2Buy
		const covecatalogPage1SecretClipFrame2Buy = this.add.image(787, 511, "covecatalog", "covecatalog/page1SecretClipFrame2Buy");
		covecatalogPage1SecretClipFrame2Buy.setOrigin(0, 0);

		// covecatalogPage1SecretClipFrame2BuyButton
		const covecatalogPage1SecretClipFrame2BuyButton = this.add.zone(787, 511, 130, 73);
		covecatalogPage1SecretClipFrame2BuyButton.setOrigin(0, 0);

		// covecatalogPage1SecretClipFrame2Secret
		const covecatalogPage1SecretClipFrame2Secret = this.add.image(934, 381, "covecatalog", "covecatalog/page1SecretClipFrame2Secret");
		covecatalogPage1SecretClipFrame2Secret.setOrigin(0, 0);
		covecatalogPage1SecretClipFrame2Secret.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// covecatalogPage1SecretClipFrame2SecretButton
		const covecatalogPage1SecretClipFrame2SecretButton = this.add.zone(934, 381, 47, 46);
		covecatalogPage1SecretClipFrame2SecretButton.setOrigin(0, 0);

		// covecatalogPage1SecretClipFrame2Art2
		const covecatalogPage1SecretClipFrame2Art2 = this.add.image(556, 358, "covecatalog", "covecatalog/page1SecretClipFrame2Art2");
		covecatalogPage1SecretClipFrame2Art2.setOrigin(0, 0);

		// covecatalogPage1SecretClipFrame2
		const covecatalogPage1SecretClipFrame2 = this.add.container(0, 0, [
			covecatalogPage1SecretClipFrame2Art1,
			covecatalogPage1SecretClipFrame2Buy,
			covecatalogPage1SecretClipFrame2BuyButton,
			covecatalogPage1SecretClipFrame2Secret,
			covecatalogPage1SecretClipFrame2SecretButton,
			covecatalogPage1SecretClipFrame2Art2
		]);

		// covecatalogPage1SecretButton
		const covecatalogPage1SecretButton = this.add.zone(793, 104, 187, 54);
		covecatalogPage1SecretButton.setOrigin(0, 0);

		// covecatalogPage1
		const covecatalogPage1 = this.add.container(0, 0, [
			covecatalogPage1Art1,
			covecatalogPage1Buy1,
			covecatalogPage1Buy1Button,
			covecatalogPage1Buy2,
			covecatalogPage1Buy2Button,
			covecatalogPage1Art2,
			covecatalogPage1Close,
			covecatalogPage1CloseButton,
			covecatalogPage1SecretClipFrame1,
			covecatalogPage1SecretClipFrame2,
			covecatalogPage1SecretButton
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			covecatalogPage1
		];
		this.catalogClips = {
			page1SecretClip: createCatalogClip(0, [covecatalogPage1SecretClipFrame1, covecatalogPage1SecretClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		covecatalogPage1SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, covecatalogPage1SecretClipFrame2SecretButton, "covecatalog/page1SecretClipFrame2SecretHit", 4);
		setCatalogHitArea(this, covecatalogPage1SecretClipFrame2BuyButton, "covecatalog/page1SecretClipFrame2BuyHit", 4);
		setCatalogHitArea(this, covecatalogPage1CloseButton, "covecatalog/page1CloseHit", 4);
		setCatalogHitArea(this, covecatalogPage1Buy2Button, "covecatalog/page1Buy2Hit", 4);
		setCatalogHitArea(this, covecatalogPage1Buy1Button, "covecatalog/page1Buy1Hit", 4);
		covecatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(covecatalogPage1Buy1Button, covecatalogPage1Buy1, "covecatalog/page1Buy1");

		covecatalogPage1Buy1Button.on("pointerup", () => {
			buyCatalogItem(702);
		});

		addCatalogButtonStates(covecatalogPage1Buy2Button, covecatalogPage1Buy2, "covecatalog/page1Buy2");

		covecatalogPage1Buy2Button.on("pointerup", () => {
			buyCatalogItem(701);
		});

		addCatalogButtonStates(covecatalogPage1CloseButton, covecatalogPage1Close, "covecatalog/page1Close");

		covecatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COVE);
		});

		addCatalogButtonStates(covecatalogPage1SecretClipFrame2BuyButton, covecatalogPage1SecretClipFrame2Buy, "covecatalog/page1SecretClipFrame2Buy");

		covecatalogPage1SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(703);
		});

		addCatalogButtonStates(covecatalogPage1SecretClipFrame2SecretButton, covecatalogPage1SecretClipFrame2Secret, "covecatalog/page1SecretClipFrame2Secret");

		covecatalogPage1SecretClipFrame2SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page1SecretClip, -1);
		});

		addCatalogSecretStars(this, covecatalogPage1SecretButton, "cove");

		covecatalogPage1SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page1SecretClip, 1);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_COVE);
	}
}
