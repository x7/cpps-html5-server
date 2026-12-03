import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_SKI_LODGE } from "../../sceneNames";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class SkiLodgeCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SKI_LODGE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "skilodgecatalog",
			paths: ["assets/catalogs/skilodge/skilodgecatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// skilodgecatalog_overlay
		const skilodgecatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		skilodgecatalog_overlay.setOrigin(0, 0);

		// skilodgecatalog_catalog
		const skilodgecatalog_catalog = this.add.image(413, 2, "skilodgecatalog", "skilodgecatalog/catalog");
		skilodgecatalog_catalog.setOrigin(0, 0);

		// skilodgecatalog_rod_buy_button
		const skilodgecatalog_rod_buy_button = this.add.image(629, 473, "skilodgecatalog", "skilodgecatalog/rodBuy");
		skilodgecatalog_rod_buy_button.setOrigin(0, 0);

		// skilodgecatalog_close_button
		const skilodgecatalog_close_button = this.add.image(1060, 0, "skilodgecatalog", "skilodgecatalog/close");
		skilodgecatalog_close_button.setOrigin(0, 0);

		// skilodgecatalog_coins_text
		const skilodgecatalog_coins_text = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		skilodgecatalog_coins_text.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		skilodgecatalog_overlay.setInteractive();
		skilodgecatalog_rod_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgecatalog_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skilodgecatalog_rod_buy_button.on("pointerup", () => {
			// TODO: buy item 321 (flashing lure fishing rod)
			showFeatureNotAdded();
		});

		skilodgecatalog_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKI_LODGE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_SKI_LODGE);
	}
}
