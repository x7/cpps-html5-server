import { addCatalogPrice, buyCatalogItem } from "../catalogHelper";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_DOCKS } from "../../sceneNames";

export class DocksCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_DOCKS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dockscatalog",
			paths: ["assets/catalogs/docks/dockscatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// dockscatalogOverlay
		const dockscatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		dockscatalogOverlay.setOrigin(0, 0);

		// dockscatalogCatalog
		const dockscatalogCatalog = this.add.image(413, 4, "dockscatalog", "dockscatalog/catalog");
		dockscatalogCatalog.setOrigin(0, 0);

		// dockscatalogYellowBoardBuyButton
		const dockscatalogYellowBoardBuyButton = this.add.image(744, 496, "dockscatalog", "dockscatalog/yellowBoardBuy");
		dockscatalogYellowBoardBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, dockscatalogYellowBoardBuyButton, 300);

		// dockscatalogPinkBoardBuyButton
		const dockscatalogPinkBoardBuyButton = this.add.image(890, 494, "dockscatalog", "dockscatalog/pinkBoardBuy");
		dockscatalogPinkBoardBuyButton.setOrigin(0, 0);
		addCatalogPrice(this, dockscatalogPinkBoardBuyButton, 300);

		// dockscatalogCloseButton
		const dockscatalogCloseButton = this.add.image(1060, 0, "dockscatalog", "dockscatalog/close");
		dockscatalogCloseButton.setOrigin(0, 0);

		// dockscatalogCoinsText
		const dockscatalogCoinsText = this.add.text(770, 923, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		dockscatalogCoinsText.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		dockscatalogOverlay.setInteractive();
		dockscatalogYellowBoardBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dockscatalogPinkBoardBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dockscatalogCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		dockscatalogYellowBoardBuyButton.on("pointerup", () => {
			buyCatalogItem(711);
		});

		dockscatalogPinkBoardBuyButton.on("pointerup", () => {
			buyCatalogItem(712);
		});

		dockscatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_DOCKS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_DOCKS);
	}
}
