import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_COVE } from "../../sceneNames";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class CoveCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_COVE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "covecatalog",
			paths: ["assets/catalogs/cove/covecatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// covecatalog_overlay
		const covecatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		covecatalog_overlay.setOrigin(0, 0);

		// covecatalog_catalog
		const covecatalog_catalog = this.add.image(413, 10, "covecatalog", "covecatalog/catalog");
		covecatalog_catalog.setOrigin(0, 0);

		// covecatalog_daisy_buy_button
		const covecatalog_daisy_buy_button = this.add.image(723, 499, "covecatalog", "covecatalog/daisyBuy");
		covecatalog_daisy_buy_button.setOrigin(0, 0);

		// covecatalog_flame_buy_button
		const covecatalog_flame_buy_button = this.add.image(889, 499, "covecatalog", "covecatalog/flameBuy");
		covecatalog_flame_buy_button.setOrigin(0, 0);

		// covecatalog_secret_button
		const covecatalog_secret_button = this.add.zone(838.5, 98.5, 101, 105);

		// covecatalog_close_button
		const covecatalog_close_button = this.add.image(1060, 0, "covecatalog", "covecatalog/close");
		covecatalog_close_button.setOrigin(0, 0);

		// covecatalog_coins_text
		const covecatalog_coins_text = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		covecatalog_coins_text.setOrigin(0.5, 0.5);

		// covecatalog_secret_overlay
		const covecatalog_secret_overlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		covecatalog_secret_overlay.setOrigin(0, 0);
		covecatalog_secret_overlay.visible = false;

		// covecatalog_secret_panel
		const covecatalog_secret_panel = this.add.image(563, 214, "covecatalog", "covecatalog/secretPanel");
		covecatalog_secret_panel.setOrigin(0, 0);
		covecatalog_secret_panel.visible = false;

		// covecatalog_secret_buy_button
		const covecatalog_secret_buy_button = this.add.image(647, 638, "covecatalog", "covecatalog/secretBuy");
		covecatalog_secret_buy_button.setOrigin(0, 0);
		covecatalog_secret_buy_button.visible = false;

		// covecatalog_secret_close_button
		const covecatalog_secret_close_button = this.add.image(917, 222, "covecatalog", "covecatalog/secretX");
		covecatalog_secret_close_button.setOrigin(0, 0);
		covecatalog_secret_close_button.visible = false;

		const secret = [covecatalog_secret_overlay, covecatalog_secret_panel, covecatalog_secret_buy_button, covecatalog_secret_close_button];

		// Setting all interactives sprites starts here
		covecatalog_overlay.setInteractive();
		covecatalog_daisy_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalog_flame_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalog_secret_button.setInteractive({ useHandCursor: true });
		covecatalog_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalog_secret_overlay.setInteractive();
		covecatalog_secret_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		covecatalog_secret_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		covecatalog_daisy_buy_button.on("pointerup", () => {
			// TODO: buy item 701 (daisy surfboard)
			showFeatureNotAdded();
		});

		covecatalog_flame_buy_button.on("pointerup", () => {
			// TODO: buy item 702 (flame surfboard)
			showFeatureNotAdded();
		});

		covecatalog_secret_buy_button.on("pointerup", () => {
			// TODO: buy item 703 (silver surfboard)
			showFeatureNotAdded();
		});

		covecatalog_secret_button.on("pointerup", () => {
			for(const object of secret) {
				object.visible = true;
			}
		});

		covecatalog_secret_overlay.on("pointerup", () => {
			for(const object of secret) {
				object.visible = false;
			}
		});

		covecatalog_secret_close_button.on("pointerup", () => {
			for(const object of secret) {
				object.visible = false;
			}
		});

		covecatalog_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COVE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_COVE);
	}
}
