import { addCatalogPrice, buyCatalogItem } from "../catalogHelper";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_SKI_LODGE } from "../../sceneNames";

export class SkiLodgeCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SKI_LODGE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skilodgecatalog",
			paths: ["assets/catalogs/skilodge/skilodgecatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// skilodgecatalogOverlay
		const skilodgecatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		skilodgecatalogOverlay.setOrigin(0, 0);

		// skilodgecatalogCatalog
		const skilodgecatalogCatalog = this.add.image(413, 2, "skilodgecatalog", "skilodgecatalog/catalog");
		skilodgecatalogCatalog.setOrigin(0, 0);

		// skilodgecatalogRodBuyButton
		const skilodgecatalogRodBuyButton = this.add.image(629, 473, "skilodgecatalog", "skilodgecatalog/rodBuy");
		skilodgecatalogRodBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, skilodgecatalogRodBuyButton, 200);

		// skilodgecatalogCloseButton
		const skilodgecatalogCloseButton = this.add.image(1060, 0, "skilodgecatalog", "skilodgecatalog/close");
		skilodgecatalogCloseButton.setOrigin(0, 0);

		// skilodgecatalogCoinsText
		const skilodgecatalogCoinsText = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		skilodgecatalogCoinsText.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		skilodgecatalogOverlay.setInteractive();
		skilodgecatalogRodBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgecatalogCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skilodgecatalogRodBuyButton.on("pointerup", () => {
			buyCatalogItem(321);
		});

		skilodgecatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKI_LODGE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_SKI_LODGE);
	}
}
