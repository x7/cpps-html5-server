import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_SKI_HILL } from "../../sceneNames";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class SkiHillCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SKI_HILL);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "skihillcatalog",
			paths: ["assets/catalogs/skihill/skihillcatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// skihillcatalog_overlay
		const skihillcatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		skihillcatalog_overlay.setOrigin(0, 0);

		// skihillcatalog_catalog
		const skihillcatalog_catalog = this.add.image(412, 4, "skihillcatalog", "skihillcatalog/catalog");
		skihillcatalog_catalog.setOrigin(0, 0);

		// skihillcatalog_toboggan_buy_button
		const skihillcatalog_toboggan_buy_button = this.add.image(895, 537, "skihillcatalog", "skihillcatalog/tobogganBuy");
		skihillcatalog_toboggan_buy_button.setOrigin(0, 0);

		// skihillcatalog_pink_sled_buy_button
		const skihillcatalog_pink_sled_buy_button = this.add.image(577, 598, "skihillcatalog", "skihillcatalog/pinkSledBuy");
		skihillcatalog_pink_sled_buy_button.setOrigin(0, 0);

		// skihillcatalog_green_sled_buy_button
		const skihillcatalog_green_sled_buy_button = this.add.image(754, 774, "skihillcatalog", "skihillcatalog/greenSledBuy");
		skihillcatalog_green_sled_buy_button.setOrigin(0, 0);

		// skihillcatalog_close_button
		const skihillcatalog_close_button = this.add.image(1060, 0, "skihillcatalog", "skihillcatalog/close");
		skihillcatalog_close_button.setOrigin(0, 0);

		// skihillcatalog_coins_text
		const skihillcatalog_coins_text = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		skihillcatalog_coins_text.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		skihillcatalog_overlay.setInteractive();
		skihillcatalog_toboggan_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillcatalog_pink_sled_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillcatalog_green_sled_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillcatalog_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skihillcatalog_toboggan_buy_button.on("pointerup", () => {
			// TODO: buy item 5021 (toboggan)
			showFeatureNotAdded();
		});

		skihillcatalog_pink_sled_buy_button.on("pointerup", () => {
			// TODO: buy item 5047 (pink racing sled)
			showFeatureNotAdded();
		});

		skihillcatalog_green_sled_buy_button.on("pointerup", () => {
			// TODO: buy item 5046 (green racing sled)
			showFeatureNotAdded();
		});

		skihillcatalog_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKI_HILL);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_SKI_HILL);
	}
}
