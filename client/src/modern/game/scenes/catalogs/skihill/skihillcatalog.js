import { addCatalogPrice, buyCatalogItem } from "../catalogHelper";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_SKI_HILL } from "../../sceneNames";

export class SkiHillCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SKI_HILL);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skihillcatalog",
			paths: ["assets/catalogs/skihill/skihillcatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// skihillcatalogOverlay
		const skihillcatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		skihillcatalogOverlay.setOrigin(0, 0);

		// skihillcatalogCatalog
		const skihillcatalogCatalog = this.add.image(412, 4, "skihillcatalog", "skihillcatalog/catalog");
		skihillcatalogCatalog.setOrigin(0, 0);

		// skihillcatalogTobogganBuyButton
		const skihillcatalogTobogganBuyButton = this.add.image(895, 537, "skihillcatalog", "skihillcatalog/tobogganBuy");
		skihillcatalogTobogganBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, skihillcatalogTobogganBuyButton, 200);

		// skihillcatalogPinkSledBuyButton
		const skihillcatalogPinkSledBuyButton = this.add.image(577, 598, "skihillcatalog", "skihillcatalog/pinkSledBuy");
		skihillcatalogPinkSledBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, skihillcatalogPinkSledBuyButton, 300);

		// skihillcatalogGreenSledBuyButton
		const skihillcatalogGreenSledBuyButton = this.add.image(754, 774, "skihillcatalog", "skihillcatalog/greenSledBuy");
		skihillcatalogGreenSledBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, skihillcatalogGreenSledBuyButton, 300);

		// skihillcatalogCloseButton
		const skihillcatalogCloseButton = this.add.image(1060, 0, "skihillcatalog", "skihillcatalog/close");
		skihillcatalogCloseButton.setOrigin(0, 0);

		// skihillcatalogCoinsText
		const skihillcatalogCoinsText = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		skihillcatalogCoinsText.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		skihillcatalogOverlay.setInteractive();
		skihillcatalogTobogganBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillcatalogPinkSledBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillcatalogGreenSledBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillcatalogCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skihillcatalogTobogganBuyButton.on("pointerup", () => {
			buyCatalogItem(5021);
		});

		skihillcatalogPinkSledBuyButton.on("pointerup", () => {
			buyCatalogItem(5047);
		});

		skihillcatalogGreenSledBuyButton.on("pointerup", () => {
			buyCatalogItem(5046);
		});

		skihillcatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKI_HILL);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_SKI_HILL);
	}
}
