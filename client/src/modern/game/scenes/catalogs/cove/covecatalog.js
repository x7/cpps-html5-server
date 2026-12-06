import { addCatalogPrice, addCatalogSecretStars, buyCatalogItem, loadCatalogSecretStars } from "../catalogHelper";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_COVE } from "../../sceneNames";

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

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// covecatalogOverlay
		const covecatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		covecatalogOverlay.setOrigin(0, 0);

		// covecatalogCatalog
		const covecatalogCatalog = this.add.image(413, 10, "covecatalog", "covecatalog/catalog");
		covecatalogCatalog.setOrigin(0, 0);

		// covecatalogDaisyBuyButton
		const covecatalogDaisyBuyButton = this.add.image(723, 499, "covecatalog", "covecatalog/daisyBuy");
		covecatalogDaisyBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, covecatalogDaisyBuyButton, 400);

		// covecatalogFlameBuyButton
		const covecatalogFlameBuyButton = this.add.image(889, 499, "covecatalog", "covecatalog/flameBuy");
		covecatalogFlameBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, covecatalogFlameBuyButton, 400);

		// covecatalogSecretButton
		const covecatalogSecretButton = this.add.zone(838.5, 98.5, 101, 105);
		addCatalogSecretStars(this, covecatalogSecretButton, "cove");

		// covecatalogCloseButton
		const covecatalogCloseButton = this.add.image(1060, 0, "covecatalog", "covecatalog/close");
		covecatalogCloseButton.setOrigin(0, 0);

		// covecatalogCoinsText
		const covecatalogCoinsText = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		covecatalogCoinsText.setOrigin(0.5, 0.5);

		// covecatalogSecretOverlay
		const covecatalogSecretOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		covecatalogSecretOverlay.setOrigin(0, 0);
		covecatalogSecretOverlay.visible = false;

		// covecatalogSecretPanel
		const covecatalogSecretPanel = this.add.image(563, 214, "covecatalog", "covecatalog/secretPanel");
		covecatalogSecretPanel.setOrigin(0, 0);
		covecatalogSecretPanel.visible = false;

		// covecatalogSecretBuyButton
		const covecatalogSecretBuyButton = this.add.image(647, 638, "covecatalog", "covecatalog/secretBuy");
		covecatalogSecretBuyButton.setOrigin(0, 0);
		covecatalogSecretBuyButton.visible = false;
		const covecatalogSecretBuyButtonPrice = addCatalogPrice(this, covecatalogSecretBuyButton, 800);

		// covecatalogSecretCloseButton
		const covecatalogSecretCloseButton = this.add.image(917, 222, "covecatalog", "covecatalog/secretX");
		covecatalogSecretCloseButton.setOrigin(0, 0);
		covecatalogSecretCloseButton.visible = false;

		const secret = [covecatalogSecretOverlay, covecatalogSecretPanel, covecatalogSecretBuyButton, covecatalogSecretBuyButtonPrice, covecatalogSecretCloseButton];

		// Setting all interactives sprites starts here
		covecatalogOverlay.setInteractive();
		covecatalogDaisyBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalogFlameBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalogSecretButton.setInteractive({ useHandCursor: true });
		covecatalogCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalogSecretOverlay.setInteractive();
		covecatalogSecretBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalogSecretCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		covecatalogDaisyBuyButton.on("pointerup", () => {
			buyCatalogItem(702);
		});

		covecatalogFlameBuyButton.on("pointerup", () => {
			buyCatalogItem(701);
		});

		covecatalogSecretBuyButton.on("pointerup", () => {
			buyCatalogItem(703);
		});

		covecatalogSecretButton.on("pointerup", () => {
			for(const object of secret) {
				object.visible = true;
			}
		});

		covecatalogSecretOverlay.on("pointerup", () => {
			for(const object of secret) {
				object.visible = false;
			}
		});

		covecatalogSecretCloseButton.on("pointerup", () => {
			for(const object of secret) {
				object.visible = false;
			}
		});

		covecatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COVE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_COVE);
	}
}
