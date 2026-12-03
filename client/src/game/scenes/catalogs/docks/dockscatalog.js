import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_DOCKS } from "../../sceneNames";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class DocksCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_DOCKS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "dockscatalog",
			paths: ["assets/catalogs/docks/dockscatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// dockscatalog_overlay
		const dockscatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		dockscatalog_overlay.setOrigin(0, 0);

		// dockscatalog_catalog
		const dockscatalog_catalog = this.add.image(413, 4, "dockscatalog", "dockscatalog/catalog");
		dockscatalog_catalog.setOrigin(0, 0);

		// dockscatalog_yellow_board_buy_button
		const dockscatalog_yellow_board_buy_button = this.add.image(744, 496, "dockscatalog", "dockscatalog/yellowBoardBuy");
		dockscatalog_yellow_board_buy_button.setOrigin(0, 0);

		// dockscatalog_pink_board_buy_button
		const dockscatalog_pink_board_buy_button = this.add.image(890, 494, "dockscatalog", "dockscatalog/pinkBoardBuy");
		dockscatalog_pink_board_buy_button.setOrigin(0, 0);

		// dockscatalog_close_button
		const dockscatalog_close_button = this.add.image(1060, 0, "dockscatalog", "dockscatalog/close");
		dockscatalog_close_button.setOrigin(0, 0);

		// dockscatalog_coins_text
		const dockscatalog_coins_text = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		dockscatalog_coins_text.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		dockscatalog_overlay.setInteractive();
		dockscatalog_yellow_board_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dockscatalog_pink_board_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dockscatalog_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		dockscatalog_yellow_board_buy_button.on("pointerup", () => {
			// TODO: buy item 711 (yellow arrow wakeboard)
			showFeatureNotAdded();
		});

		dockscatalog_pink_board_buy_button.on("pointerup", () => {
			// TODO: buy item 712 (pink striped wakeboard)
			showFeatureNotAdded();
		});

		dockscatalog_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_DOCKS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_DOCKS);
	}
}
