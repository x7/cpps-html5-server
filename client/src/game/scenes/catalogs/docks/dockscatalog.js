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
		// dockscatalogOverlay
		const dockscatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		dockscatalogOverlay.setOrigin(0, 0);

		// dockscatalogCatalog
		const dockscatalogCatalog = this.add.image(413, 4, "dockscatalog", "dockscatalog/catalog");
		dockscatalogCatalog.setOrigin(0, 0);

		// dockscatalogYellowBoardBuyButton
		const dockscatalogYellowBoardBuyButton = this.add.image(744, 496, "dockscatalog", "dockscatalog/yellowBoardBuy");
		dockscatalogYellowBoardBuyButton.setOrigin(0, 0);

		// dockscatalogPinkBoardBuyButton
		const dockscatalogPinkBoardBuyButton = this.add.image(890, 494, "dockscatalog", "dockscatalog/pinkBoardBuy");
		dockscatalogPinkBoardBuyButton.setOrigin(0, 0);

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
			// TODO: buy item 711 (yellow arrow wakeboard)
			showFeatureNotAdded();
		});

		dockscatalogPinkBoardBuyButton.on("pointerup", () => {
			// TODO: buy item 712 (pink striped wakeboard)
			showFeatureNotAdded();
		});

		dockscatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_DOCKS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_DOCKS);
	}
}
