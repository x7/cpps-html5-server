import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_NINJA, SCENE_INTERFACE_NINJA_PROGRESS } from "../../sceneNames";
import { CARD_PANEL } from "../../interfaces/ninjaprogress/ninjaProgressData";
import { buyCatalogItem, buyIglooItem, buyPowerCards, goToCatalogPage, hideCatalogSecrets, showCatalogSecret, turnCatalogPage } from "../catalogHelper";

export class NinjaCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_NINJA);
	}

	init(data = {}) {
		super.init(data);
		this.startPage = data.page ?? 0;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "ninjacatalog",
			paths: ["assets/catalogs/ninja/ninjacatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		this.catalogPage = 0;

		// ninjacatalogOverlay
		const ninjacatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		ninjacatalogOverlay.setOrigin(0, 0);

		// ninjacatalogPage1
		const ninjacatalogPage1 = this.add.image(449, 61, "ninjacatalog", "ninjacatalog/page1");
		ninjacatalogPage1.setOrigin(0, 0);

		// ninjacatalogCoverButton1
		const ninjacatalogCoverButton1 = this.add.zone(768.5, 459.5, 639, 797);

		// ninjacatalogCloseButton1
		const ninjacatalogCloseButton1 = this.add.zone(1063.5, 85.5, 49, 49);

		// ninjacatalogNextButton1
		const ninjacatalogNextButton1 = this.add.zone(1031.5, 778, 49, 122);

		// ninjacatalogPage2
		const ninjacatalogPage2 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page2");
		ninjacatalogPage2.setOrigin(0, 0);
		ninjacatalogPage2.visible = false;

		// ninjacatalogCloseButton2
		const ninjacatalogCloseButton2 = this.add.zone(1338.5, 91, 49, 50);
		ninjacatalogCloseButton2.visible = false;

		// ninjacatalogCardsButton1
		const ninjacatalogCardsButton1 = this.add.zone(1110, 841.5, 158, 117);
		ninjacatalogCardsButton1.visible = false;

		// ninjacatalogBuyCardsButton1
		const ninjacatalogBuyCardsButton1 = this.add.zone(1053, 702.5, 204, 99);
		ninjacatalogBuyCardsButton1.visible = false;

		// ninjacatalogNextButton2
		const ninjacatalogNextButton2 = this.add.zone(1319, 748, 50, 122);
		ninjacatalogNextButton2.visible = false;

		// ninjacatalogPreviousButton1
		const ninjacatalogPreviousButton1 = this.add.zone(197, 747, 50, 122);
		ninjacatalogPreviousButton1.visible = false;

		// ninjacatalogCardGlow
		const ninjacatalogCardGlow = this.add.sprite(793, 314, "ninjacatalog", "ninjacatalog/cardglow/cardglow0001");
		ninjacatalogCardGlow.setOrigin(0, 0);
		ninjacatalogCardGlow.visible = false;

		// ninjacatalogPage3
		const ninjacatalogPage3 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page3");
		ninjacatalogPage3.setOrigin(0, 0);
		ninjacatalogPage3.visible = false;

		// ninjacatalogPage3Item5040BuyButton
		const ninjacatalogPage3Item5040BuyButton = this.add.zone(1059, 724.5, 204, 99);
		ninjacatalogPage3Item5040BuyButton.visible = false;

		// ninjacatalogPage3Item4034BuyButton
		const ninjacatalogPage3Item4034BuyButton = this.add.zone(463, 724.5, 204, 99);
		ninjacatalogPage3Item4034BuyButton.visible = false;

		// ninjacatalogPage4
		const ninjacatalogPage4 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page4");
		ninjacatalogPage4.setOrigin(0, 0);
		ninjacatalogPage4.visible = false;

		// ninjacatalogPage4Item1230BuyButton
		const ninjacatalogPage4Item1230BuyButton = this.add.zone(1200.5, 315.5, 203, 99);
		ninjacatalogPage4Item1230BuyButton.visible = false;

		// ninjacatalogPage4Item4332BuyButton
		const ninjacatalogPage4Item4332BuyButton = this.add.zone(1200.5, 612.5, 203, 99);
		ninjacatalogPage4Item4332BuyButton.visible = false;

		// ninjacatalogPage4Item4132BuyButton
		const ninjacatalogPage4Item4132BuyButton = this.add.zone(581, 370.5, 204, 99);
		ninjacatalogPage4Item4132BuyButton.visible = false;

		// ninjacatalogPage4Item5012BuyButton
		const ninjacatalogPage4Item5012BuyButton = this.add.zone(581, 651, 204, 100);
		ninjacatalogPage4Item5012BuyButton.visible = false;

		// ninjacatalogPage4Secret885Button
		const ninjacatalogPage4Secret885Button = this.add.zone(714, 130.5, 102, 101);
		ninjacatalogPage4Secret885Button.visible = false;

		// ninjacatalogPage5
		const ninjacatalogPage5 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page5");
		ninjacatalogPage5.setOrigin(0, 0);
		ninjacatalogPage5.visible = false;

		// ninjacatalogPage5Secret979Button
		const ninjacatalogPage5Secret979Button = this.add.zone(824.5, 130.5, 105, 101);
		ninjacatalogPage5Secret979Button.visible = false;

		// ninjacatalogPage5Item4337BuyButton
		const ninjacatalogPage5Item4337BuyButton = this.add.zone(338, 630, 204, 100);
		ninjacatalogPage5Item4337BuyButton.visible = false;

		// ninjacatalogPage5Item1232BuyButton
		const ninjacatalogPage5Item1232BuyButton = this.add.zone(338, 333.5, 204, 99);
		ninjacatalogPage5Item1232BuyButton.visible = false;

		// ninjacatalogPage5Item4335BuyButton
		const ninjacatalogPage5Item4335BuyButton = this.add.zone(1196.5, 356.5, 203, 99);
		ninjacatalogPage5Item4335BuyButton.visible = false;

		// ninjacatalogPage5Item4075BuyButton
		const ninjacatalogPage5Item4075BuyButton = this.add.zone(1196, 622.5, 204, 99);
		ninjacatalogPage5Item4075BuyButton.visible = false;

		// ninjacatalogPage5Secret887Button
		const ninjacatalogPage5Secret887Button = this.add.zone(714, 734, 102, 100);
		ninjacatalogPage5Secret887Button.visible = false;

		// ninjacatalogPage6
		const ninjacatalogPage6 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page6");
		ninjacatalogPage6.setOrigin(0, 0);
		ninjacatalogPage6.visible = false;

		// ninjacatalogPage6Furniture786BuyButton
		const ninjacatalogPage6Furniture786BuyButton = this.add.zone(1171.5, 364, 131, 66);
		ninjacatalogPage6Furniture786BuyButton.visible = false;

		// ninjacatalogPage6Furniture525BuyButton
		const ninjacatalogPage6Furniture525BuyButton = this.add.zone(903, 692, 132, 66);
		ninjacatalogPage6Furniture525BuyButton.visible = false;

		// ninjacatalogPage6Igloo24BuyButton
		const ninjacatalogPage6Igloo24BuyButton = this.add.zone(466.5, 702.5, 196, 84);
		ninjacatalogPage6Igloo24BuyButton.visible = false;

		// ninjacatalogPage6Furniture461BuyButton
		const ninjacatalogPage6Furniture461BuyButton = this.add.zone(1073.5, 692, 132, 66);
		ninjacatalogPage6Furniture461BuyButton.visible = false;

		// ninjacatalogPage6Furniture460BuyButton
		const ninjacatalogPage6Furniture460BuyButton = this.add.zone(1239.5, 692, 132, 66);
		ninjacatalogPage6Furniture460BuyButton.visible = false;

		// ninjacatalogPage7
		const ninjacatalogPage7 = this.add.image(450, 61, "ninjacatalog", "ninjacatalog/page7");
		ninjacatalogPage7.setOrigin(0, 0);
		ninjacatalogPage7.visible = false;

		// ninjacatalogPreviousButton2
		const ninjacatalogPreviousButton2 = this.add.zone(492, 773, 50, 122);
		ninjacatalogPreviousButton2.visible = false;

		// ninjacatalogCloseButton3
		const ninjacatalogCloseButton3 = this.add.zone(1073.5, 85.5, 49, 49);
		ninjacatalogCloseButton3.visible = false;

		// ninjacatalogCoinsText
		const ninjacatalogCoinsText = this.add.text(936, 837, ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "22px",
			color: "#312412"
		});
		ninjacatalogCoinsText.setOrigin(0.5, 0.5);
		ninjacatalogCoinsText.angle = 0.7;
		ninjacatalogCoinsText.visible = false;
		ninjacatalogCoinsText.isCoinText = true;

		// ninjacatalogSecretOverlay
		const ninjacatalogSecretOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		ninjacatalogSecretOverlay.setOrigin(0, 0);
		ninjacatalogSecretOverlay.visible = false;

		// ninjacatalogSecret48
		const ninjacatalogSecret48 = this.add.image(528, 116, "ninjacatalog", "ninjacatalog/secret_4_8");
		ninjacatalogSecret48.setOrigin(0, 0);
		ninjacatalogSecret48.visible = false;

		// ninjacatalogSecret48CloseButton
		const ninjacatalogSecret48CloseButton = this.add.zone(1004, 139, 46, 46);
		ninjacatalogSecret48CloseButton.visible = false;

		// ninjacatalogSecret48Item1231BuyButton
		const ninjacatalogSecret48Item1231BuyButton = this.add.zone(671.5, 317.5, 187, 91);
		ninjacatalogSecret48Item1231BuyButton.visible = false;

		// ninjacatalogSecret48Item4333BuyButton
		const ninjacatalogSecret48Item4333BuyButton = this.add.zone(672, 612.5, 186, 91);
		ninjacatalogSecret48Item4333BuyButton.visible = false;

		// ninjacatalogSecret59
		const ninjacatalogSecret59 = this.add.image(526, 123, "ninjacatalog", "ninjacatalog/secret_5_9");
		ninjacatalogSecret59.setOrigin(0, 0);
		ninjacatalogSecret59.visible = false;

		// ninjacatalogSecret59Item4334BuyButton
		const ninjacatalogSecret59Item4334BuyButton = this.add.zone(773, 619.5, 186, 91);
		ninjacatalogSecret59Item4334BuyButton.visible = false;

		// ninjacatalogSecret59CloseButton
		const ninjacatalogSecret59CloseButton = this.add.zone(1003, 146, 46, 46);
		ninjacatalogSecret59CloseButton.visible = false;

		// ninjacatalogSecret58
		const ninjacatalogSecret58 = this.add.image(525, 124, "ninjacatalog", "ninjacatalog/secret_5_8");
		ninjacatalogSecret58.setOrigin(0, 0);
		ninjacatalogSecret58.visible = false;

		// ninjacatalogSecret58CloseButton
		const ninjacatalogSecret58CloseButton = this.add.zone(1001, 147, 46, 46);
		ninjacatalogSecret58CloseButton.visible = false;

		// ninjacatalogSecret58Item1233BuyButton
		const ninjacatalogSecret58Item1233BuyButton = this.add.zone(660.5, 325.5, 187, 91);
		ninjacatalogSecret58Item1233BuyButton.visible = false;

		// ninjacatalogSecret58Item4336BuyButton
		const ninjacatalogSecret58Item4336BuyButton = this.add.zone(660.5, 620.5, 187, 91);
		ninjacatalogSecret58Item4336BuyButton.visible = false;

		const pages = [
			[ninjacatalogPage1, ninjacatalogCoverButton1, ninjacatalogCloseButton1, ninjacatalogNextButton1],
			[ninjacatalogPage2, ninjacatalogCardGlow, ninjacatalogCloseButton2, ninjacatalogCardsButton1, ninjacatalogBuyCardsButton1, ninjacatalogNextButton2, ninjacatalogPreviousButton1, ninjacatalogCoinsText],
			[ninjacatalogPage3, ninjacatalogCloseButton2, ninjacatalogNextButton2, ninjacatalogPreviousButton1, ninjacatalogPage3Item5040BuyButton, ninjacatalogPage3Item4034BuyButton, ninjacatalogCoinsText],
			[ninjacatalogPage4, ninjacatalogCloseButton2, ninjacatalogNextButton2, ninjacatalogPreviousButton1, ninjacatalogPage4Item1230BuyButton, ninjacatalogPage4Item4332BuyButton, ninjacatalogPage4Item4132BuyButton, ninjacatalogPage4Item5012BuyButton, ninjacatalogPage4Secret885Button, ninjacatalogCoinsText],
			[ninjacatalogPage5, ninjacatalogCloseButton2, ninjacatalogNextButton2, ninjacatalogPreviousButton1, ninjacatalogPage5Secret979Button, ninjacatalogPage5Item4337BuyButton, ninjacatalogPage5Item1232BuyButton, ninjacatalogPage5Item4335BuyButton, ninjacatalogPage5Item4075BuyButton, ninjacatalogPage5Secret887Button, ninjacatalogCoinsText],
			[ninjacatalogPage6, ninjacatalogCloseButton2, ninjacatalogNextButton2, ninjacatalogPreviousButton1, ninjacatalogPage6Furniture786BuyButton, ninjacatalogPage6Furniture525BuyButton, ninjacatalogPage6Igloo24BuyButton, ninjacatalogPage6Furniture461BuyButton, ninjacatalogPage6Furniture460BuyButton, ninjacatalogCoinsText],
			[ninjacatalogPage7, ninjacatalogPreviousButton2, ninjacatalogCloseButton3]
		];

		const secrets = {
			"4_8": [ninjacatalogSecretOverlay, ninjacatalogSecret48, ninjacatalogSecret48CloseButton, ninjacatalogSecret48Item1231BuyButton, ninjacatalogSecret48Item4333BuyButton],
			"5_9": [ninjacatalogSecretOverlay, ninjacatalogSecret59, ninjacatalogSecret59Item4334BuyButton, ninjacatalogSecret59CloseButton],
			"5_8": [ninjacatalogSecretOverlay, ninjacatalogSecret58, ninjacatalogSecret58CloseButton, ninjacatalogSecret58Item1233BuyButton, ninjacatalogSecret58Item4336BuyButton]
		};

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ninjacatalog_card_glow_animation",
			"phaserAnimationKey": "ninjacatalog_card_glow_animation_play",
			"textureKey": "ninjacatalog",
			"framePrefix": "ninjacatalog/cardglow/cardglow",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		ninjacatalogCardGlow.play("ninjacatalog_card_glow_animation_play");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		ninjacatalogOverlay.setInteractive();
		ninjacatalogSecretOverlay.setInteractive();
		ninjacatalogCoverButton1.setInteractive({ useHandCursor: true });
		ninjacatalogCloseButton1.setInteractive({ useHandCursor: true });
		ninjacatalogNextButton1.setInteractive({ useHandCursor: true });
		ninjacatalogCloseButton2.setInteractive({ useHandCursor: true });
		ninjacatalogCardsButton1.setInteractive({ useHandCursor: true });
		ninjacatalogBuyCardsButton1.setInteractive({ useHandCursor: true });
		ninjacatalogNextButton2.setInteractive({ useHandCursor: true });
		ninjacatalogPreviousButton1.setInteractive({ useHandCursor: true });
		ninjacatalogPage3Item5040BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage3Item4034BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage4Item1230BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage4Item4332BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage4Item4132BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage4Item5012BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage4Secret885Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage5Secret979Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage5Item4337BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage5Item1232BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage5Item4335BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage5Item4075BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage5Secret887Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage6Furniture786BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage6Furniture525BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage6Igloo24BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage6Furniture461BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage6Furniture460BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogPreviousButton2.setInteractive({ useHandCursor: true });
		ninjacatalogCloseButton3.setInteractive({ useHandCursor: true });
		ninjacatalogSecret48CloseButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret48Item1231BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret48Item4333BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret59Item4334BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret59CloseButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret58CloseButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret58Item1233BuyButton.setInteractive({ useHandCursor: true });
		ninjacatalogSecret58Item4336BuyButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		ninjacatalogPage3Item5040BuyButton.on("pointerup", () => {
			buyCatalogItem(5040);
		});

		ninjacatalogPage3Item4034BuyButton.on("pointerup", () => {
			buyCatalogItem(4034);
		});

		ninjacatalogPage4Item1230BuyButton.on("pointerup", () => {
			buyCatalogItem(1230);
		});

		ninjacatalogPage4Item4332BuyButton.on("pointerup", () => {
			buyCatalogItem(4332);
		});

		ninjacatalogPage4Item4132BuyButton.on("pointerup", () => {
			buyCatalogItem(4132);
		});

		ninjacatalogPage4Item5012BuyButton.on("pointerup", () => {
			buyCatalogItem(5012);
		});

		ninjacatalogPage5Item4337BuyButton.on("pointerup", () => {
			buyCatalogItem(4337);
		});

		ninjacatalogPage5Item1232BuyButton.on("pointerup", () => {
			buyCatalogItem(1232);
		});

		ninjacatalogPage5Item4335BuyButton.on("pointerup", () => {
			buyCatalogItem(4335);
		});

		ninjacatalogPage5Item4075BuyButton.on("pointerup", () => {
			buyCatalogItem(4075);
		});

		ninjacatalogPage6Furniture786BuyButton.on("pointerup", () => {
			buyIglooItem("Furniture", 786);
		});

		ninjacatalogPage6Furniture525BuyButton.on("pointerup", () => {
			buyIglooItem("Furniture", 525);
		});

		ninjacatalogPage6Igloo24BuyButton.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 24);
		});

		ninjacatalogPage6Furniture461BuyButton.on("pointerup", () => {
			buyIglooItem("Furniture", 461);
		});

		ninjacatalogPage6Furniture460BuyButton.on("pointerup", () => {
			buyIglooItem("Furniture", 460);
		});

		ninjacatalogSecret48CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		ninjacatalogSecret48Item1231BuyButton.on("pointerup", () => {
			buyCatalogItem(1231);
		});

		ninjacatalogSecret48Item4333BuyButton.on("pointerup", () => {
			buyCatalogItem(4333);
		});

		ninjacatalogSecret59Item4334BuyButton.on("pointerup", () => {
			buyCatalogItem(4334);
		});

		ninjacatalogSecret59CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		ninjacatalogSecret58CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		ninjacatalogSecret58Item1233BuyButton.on("pointerup", () => {
			buyCatalogItem(1233);
		});

		ninjacatalogSecret58Item4336BuyButton.on("pointerup", () => {
			buyCatalogItem(4336);
		});

		ninjacatalogPage4Secret885Button.on("pointerup", () => {
			showCatalogSecret(secrets, "4_885");
		});

		ninjacatalogPage5Secret979Button.on("pointerup", () => {
			showCatalogSecret(secrets, "5_979");
		});

		ninjacatalogPage5Secret887Button.on("pointerup", () => {
			showCatalogSecret(secrets, "5_887");
		});

		ninjacatalogCoverButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		ninjacatalogCloseButton1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		ninjacatalogNextButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		ninjacatalogCloseButton2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		ninjacatalogCardsButton1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS, { panel: CARD_PANEL });
		});

		ninjacatalogBuyCardsButton1.on("pointerup", () => {
			buyPowerCards();
		});

		ninjacatalogNextButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		ninjacatalogPreviousButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		ninjacatalogPreviousButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		ninjacatalogCloseButton3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});
		// All interactive events end here

		goToCatalogPage(this, pages, this.startPage);
		this.sceneManager.sendToTop(SCENE_CATALOG_NINJA);
	}
}
