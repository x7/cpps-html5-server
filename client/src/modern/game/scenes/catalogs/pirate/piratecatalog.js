import { buyCatalogItem } from "../catalogHelper";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_PIRATE } from "../../sceneNames";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";

export class PirateCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_PIRATE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "piratecatalog",
			paths: ["assets/catalogs/pirate/piratecatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// piratecatalogOverlay
		const piratecatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		piratecatalogOverlay.setOrigin(0, 0);

		// piratecatalogCatalog
		const piratecatalogCatalog = this.add.image(51, 1, "piratecatalog", "piratecatalog/catalog");
		piratecatalogCatalog.setOrigin(0, 0);

		// piratecatalogTeddyHeadBuyButton
		const piratecatalogTeddyHeadBuyButton = this.add.image(176, 508, "piratecatalog", "piratecatalog/teddyHeadBuy");
		piratecatalogTeddyHeadBuyButton.setOrigin(0, 0);

		// piratecatalogCandyCaneHookBuyButton
		const piratecatalogCandyCaneHookBuyButton = this.add.image(534, 415, "piratecatalog", "piratecatalog/candyCaneHookBuy");
		piratecatalogCandyCaneHookBuyButton.setOrigin(0, 0);

		// piratecatalogSpringHatBuyButton
		const piratecatalogSpringHatBuyButton = this.add.image(790, 605, "piratecatalog", "piratecatalog/springHatBuy");
		piratecatalogSpringHatBuyButton.setOrigin(0, 0);

		// piratecatalogTeddyCostumeBuyButton
		const piratecatalogTeddyCostumeBuyButton = this.add.image(341, 844, "piratecatalog", "piratecatalog/teddyCostumeBuy");
		piratecatalogTeddyCostumeBuyButton.setOrigin(0, 0);

		// piratecatalogLanternBuyButton
		const piratecatalogLanternBuyButton = this.add.image(645, 830, "piratecatalog", "piratecatalog/lanternBuy");
		piratecatalogLanternBuyButton.setOrigin(0, 0);

		// piratecatalogJollyRogerBuyButton
		const piratecatalogJollyRogerBuyButton = this.add.image(1169, 738, "piratecatalog", "piratecatalog/jollyRogerBuy");
		piratecatalogJollyRogerBuyButton.setOrigin(0, 0);

		// piratecatalogCloseButton
		const piratecatalogCloseButton = this.add.image(1414, 0, "piratecatalog", "piratecatalog/close");
		piratecatalogCloseButton.setOrigin(0, 0);

		// piratecatalogCoinsText
		const piratecatalogCoinsText = this.add.text(1120, 880, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "28px",
			color: "#000000"
		});
		piratecatalogCoinsText.setOrigin(0.5, 0.5);

		const buyButtons = [
			{ button: piratecatalogTeddyHeadBuyButton, frame: "teddyHeadBuy", item: 1752 },
			{ button: piratecatalogCandyCaneHookBuyButton, frame: "candyCaneHookBuy", item: 5559 },
			{ button: piratecatalogSpringHatBuyButton, frame: "springHatBuy", item: 21064 },
			{ button: piratecatalogTeddyCostumeBuyButton, frame: "teddyCostumeBuy", item: 24015 },
			{ button: piratecatalogLanternBuyButton, frame: "lanternBuy", item: 5397 },
			{ button: piratecatalogJollyRogerBuyButton, frame: "jollyRogerBuy", item: 21063 }
		];

		// Setting all interactives sprites starts here
		piratecatalogOverlay.setInteractive();
		piratecatalogCatalog.setInteractive({ pixelPerfect: true });
		piratecatalogCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });

		for(const entry of buyButtons) {
			entry.button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		for(const entry of buyButtons) {
			addButtonStates(entry.button, "piratecatalog/" + entry.frame);
			entry.button.on("pointerup", () => {
				buyCatalogItem(entry.item);
			});
		}

		addButtonStates(piratecatalogCloseButton, "piratecatalog/close");
		piratecatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PIRATE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_PIRATE);
	}
}
