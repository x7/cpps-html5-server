import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_SKATE_PARK } from "../../sceneNames";
import { addCatalogTagIcons, buyCatalogItem, turnCatalogPage, loadCatalogTagIcons } from "../catalogHelper";

export class SkateParkCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SKATE_PARK);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "sportcatalog",
			paths: ["assets/catalogs/skatepark/sportcatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		loadCatalogTagIcons(this);
	}

	createContent() {
		this.catalogPage = 0;

		// skateparkcatalogOverlay
		const skateparkcatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		skateparkcatalogOverlay.setOrigin(0, 0);

		// skateparkcatalogPage1
		const skateparkcatalogPage1 = this.add.image(420, 0, "sportcatalog", "sportcatalog/page1");
		skateparkcatalogPage1.setOrigin(0, 0);

		// skateparkcatalogPage2
		const skateparkcatalogPage2 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page2");
		skateparkcatalogPage2.setOrigin(0, 0);
		skateparkcatalogPage2.visible = false;

		// skateparkcatalogItem958BuyButton
		const skateparkcatalogItem958BuyButton = this.add.zone(245, 323, 258, 260);
		skateparkcatalogItem958BuyButton.visible = false;

		// skateparkcatalogItem993BuyButton
		const skateparkcatalogItem993BuyButton = this.add.zone(518.5, 323.5, 263, 261);
		skateparkcatalogItem993BuyButton.visible = false;

		// skateparkcatalogItem918BuyButton
		const skateparkcatalogItem918BuyButton = this.add.zone(244, 602.5, 260, 261);
		skateparkcatalogItem918BuyButton.visible = false;

		// skateparkcatalogItem920BuyButton
		const skateparkcatalogItem920BuyButton = this.add.zone(517.5, 602.5, 261, 261);
		skateparkcatalogItem920BuyButton.visible = false;

		// skateparkcatalogItem3002BuyButton
		const skateparkcatalogItem3002BuyButton = this.add.zone(897.5, 513, 159, 48);
		skateparkcatalogItem3002BuyButton.visible = false;

		// skateparkcatalogItem722BuyButton
		const skateparkcatalogItem722BuyButton = this.add.zone(897.5, 230, 159, 48);
		skateparkcatalogItem722BuyButton.visible = false;

		// skateparkcatalogPage3
		const skateparkcatalogPage3 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page3");
		skateparkcatalogPage3.setOrigin(0, 0);
		skateparkcatalogPage3.visible = false;

		// skateparkcatalogItem1907BuyButton
		const skateparkcatalogItem1907BuyButton = this.add.zone(255, 760, 158, 48);
		skateparkcatalogItem1907BuyButton.visible = false;

		// skateparkcatalogItem1906BuyButton
		const skateparkcatalogItem1906BuyButton = this.add.zone(522, 760, 158, 48);
		skateparkcatalogItem1906BuyButton.visible = false;

		// skateparkcatalogItem5472BuyButton
		const skateparkcatalogItem5472BuyButton = this.add.zone(983, 823.5, 158, 47);
		skateparkcatalogItem5472BuyButton.visible = false;

		// skateparkcatalogItem5473BuyButton
		const skateparkcatalogItem5473BuyButton = this.add.zone(983, 427.5, 158, 47);
		skateparkcatalogItem5473BuyButton.visible = false;

		// skateparkcatalogItem5474BuyButton
		const skateparkcatalogItem5474BuyButton = this.add.zone(1283, 428, 158, 48);
		skateparkcatalogItem5474BuyButton.visible = false;

		// skateparkcatalogItem5471BuyButton
		const skateparkcatalogItem5471BuyButton = this.add.zone(1283, 823, 158, 48);
		skateparkcatalogItem5471BuyButton.visible = false;

		// skateparkcatalogPage4
		const skateparkcatalogPage4 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page4");
		skateparkcatalogPage4.setOrigin(0, 0);
		skateparkcatalogPage4.visible = false;

		// skateparkcatalogItem24204BuyButton
		const skateparkcatalogItem24204BuyButton = this.add.zone(301.5, 706, 159, 48);
		skateparkcatalogItem24204BuyButton.visible = false;

		// skateparkcatalogItem24191BuyButton
		const skateparkcatalogItem24191BuyButton = this.add.zone(304.5, 426, 159, 48);
		skateparkcatalogItem24191BuyButton.visible = false;

		// skateparkcatalogPage5
		const skateparkcatalogPage5 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page5");
		skateparkcatalogPage5.setOrigin(0, 0);
		skateparkcatalogPage5.visible = false;

		// skateparkcatalogItem4347BuyButton
		const skateparkcatalogItem4347BuyButton = this.add.zone(978.5, 379, 159, 48);
		skateparkcatalogItem4347BuyButton.visible = false;

		// skateparkcatalogItem4348BuyButton
		const skateparkcatalogItem4348BuyButton = this.add.zone(1261.5, 380, 159, 48);
		skateparkcatalogItem4348BuyButton.visible = false;

		// skateparkcatalogItem4349BuyButton
		const skateparkcatalogItem4349BuyButton = this.add.zone(984.5, 743, 159, 48);
		skateparkcatalogItem4349BuyButton.visible = false;

		// skateparkcatalogItem4350BuyButton
		const skateparkcatalogItem4350BuyButton = this.add.zone(1263.5, 742, 159, 48);
		skateparkcatalogItem4350BuyButton.visible = false;

		// skateparkcatalogPage6
		const skateparkcatalogPage6 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page6");
		skateparkcatalogPage6.setOrigin(0, 0);
		skateparkcatalogPage6.visible = false;

		// skateparkcatalogItem4091BuyButton
		const skateparkcatalogItem4091BuyButton = this.add.zone(375.5, 685, 159, 48);
		skateparkcatalogItem4091BuyButton.visible = false;

		// skateparkcatalogItem727BuyButton
		const skateparkcatalogItem727BuyButton = this.add.zone(380.5, 357, 159, 48);
		skateparkcatalogItem727BuyButton.visible = false;

		// skateparkcatalogPage7
		const skateparkcatalogPage7 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page7");
		skateparkcatalogPage7.setOrigin(0, 0);
		skateparkcatalogPage7.visible = false;

		// skateparkcatalogPage8
		const skateparkcatalogPage8 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page8");
		skateparkcatalogPage8.setOrigin(0, 0);
		skateparkcatalogPage8.visible = false;

		// skateparkcatalogItem255BuyButton
		const skateparkcatalogItem255BuyButton = this.add.zone(985.5, 271, 159, 48);
		skateparkcatalogItem255BuyButton.visible = false;

		// skateparkcatalogItem254BuyButton
		const skateparkcatalogItem254BuyButton = this.add.zone(987.5, 782, 159, 48);
		skateparkcatalogItem254BuyButton.visible = false;

		// skateparkcatalogItem4116BuyButton
		const skateparkcatalogItem4116BuyButton = this.add.zone(983.5, 535, 159, 48);
		skateparkcatalogItem4116BuyButton.visible = false;

		// skateparkcatalogItem658BuyButton
		const skateparkcatalogItem658BuyButton = this.add.zone(256.5, 407.5, 159, 47);
		skateparkcatalogItem658BuyButton.visible = false;

		// skateparkcatalogItem671BuyButton
		const skateparkcatalogItem671BuyButton = this.add.zone(528.5, 407.5, 159, 47);
		skateparkcatalogItem671BuyButton.visible = false;

		// skateparkcatalogItem1079BuyButton
		const skateparkcatalogItem1079BuyButton = this.add.zone(388.5, 710.5, 159, 47);
		skateparkcatalogItem1079BuyButton.visible = false;

		// skateparkcatalogItem5136BuyButton
		const skateparkcatalogItem5136BuyButton = this.add.zone(1244.5, 784, 159, 48);
		skateparkcatalogItem5136BuyButton.visible = false;

		// skateparkcatalogItem329BuyButton
		const skateparkcatalogItem329BuyButton = this.add.zone(1226.5, 271, 159, 48);
		skateparkcatalogItem329BuyButton.visible = false;

		// skateparkcatalogItem5048BuyButton
		const skateparkcatalogItem5048BuyButton = this.add.zone(1232.5, 538.5, 159, 47);
		skateparkcatalogItem5048BuyButton.visible = false;

		// skateparkcatalogPage9
		const skateparkcatalogPage9 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page9");
		skateparkcatalogPage9.setOrigin(0, 0);
		skateparkcatalogPage9.visible = false;

		// skateparkcatalogItem462BuyButton
		const skateparkcatalogItem462BuyButton = this.add.zone(987.5, 385, 159, 48);
		skateparkcatalogItem462BuyButton.visible = false;

		// skateparkcatalogItem721BuyButton
		const skateparkcatalogItem721BuyButton = this.add.zone(990.5, 749, 159, 48);
		skateparkcatalogItem721BuyButton.visible = false;

		// skateparkcatalogItem1078BuyButton
		const skateparkcatalogItem1078BuyButton = this.add.zone(1252.5, 385, 159, 48);
		skateparkcatalogItem1078BuyButton.visible = false;

		// skateparkcatalogItem4115BuyButton
		const skateparkcatalogItem4115BuyButton = this.add.zone(1266.5, 749, 159, 48);
		skateparkcatalogItem4115BuyButton.visible = false;

		// skateparkcatalogPage10
		const skateparkcatalogPage10 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page10");
		skateparkcatalogPage10.setOrigin(0, 0);
		skateparkcatalogPage10.visible = false;

		// skateparkcatalogItem720BuyButton
		const skateparkcatalogItem720BuyButton = this.add.zone(411.5, 720, 159, 48);
		skateparkcatalogItem720BuyButton.visible = false;

		// skateparkcatalogItem463BuyButton
		const skateparkcatalogItem463BuyButton = this.add.zone(274.5, 331, 159, 48);
		skateparkcatalogItem463BuyButton.visible = false;

		// skateparkcatalogItem726BuyButton
		const skateparkcatalogItem726BuyButton = this.add.zone(574.5, 329, 159, 48);
		skateparkcatalogItem726BuyButton.visible = false;

		// skateparkcatalogPage11
		const skateparkcatalogPage11 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page11");
		skateparkcatalogPage11.setOrigin(0, 0);
		skateparkcatalogPage11.visible = false;

		// skateparkcatalogItem5091BuyButton
		const skateparkcatalogItem5091BuyButton = this.add.zone(265.5, 364, 159, 48);
		skateparkcatalogItem5091BuyButton.visible = false;

		// skateparkcatalogItem5093BuyButton
		const skateparkcatalogItem5093BuyButton = this.add.zone(268.5, 695.5, 159, 47);
		skateparkcatalogItem5093BuyButton.visible = false;

		// skateparkcatalogItem5094BuyButton
		const skateparkcatalogItem5094BuyButton = this.add.zone(496.5, 697, 159, 48);
		skateparkcatalogItem5094BuyButton.visible = false;

		// skateparkcatalogItem5092BuyButton
		const skateparkcatalogItem5092BuyButton = this.add.zone(503.5, 363, 159, 48);
		skateparkcatalogItem5092BuyButton.visible = false;

		// skateparkcatalogPage12
		const skateparkcatalogPage12 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page12");
		skateparkcatalogPage12.setOrigin(0, 0);
		skateparkcatalogPage12.visible = false;

		// skateparkcatalogItem4090BuyButton
		const skateparkcatalogItem4090BuyButton = this.add.zone(1015.5, 389, 159, 48);
		skateparkcatalogItem4090BuyButton.visible = false;

		// skateparkcatalogItem4089BuyButton
		const skateparkcatalogItem4089BuyButton = this.add.zone(1250.5, 387, 159, 48);
		skateparkcatalogItem4089BuyButton.visible = false;

		// skateparkcatalogItem313BuyButton
		const skateparkcatalogItem313BuyButton = this.add.zone(1030.5, 736, 159, 48);
		skateparkcatalogItem313BuyButton.visible = false;

		// skateparkcatalogItem372BuyButton
		const skateparkcatalogItem372BuyButton = this.add.zone(1266.5, 733, 159, 48);
		skateparkcatalogItem372BuyButton.visible = false;

		// skateparkcatalogPage13
		const skateparkcatalogPage13 = this.add.image(435, 3, "sportcatalog", "sportcatalog/page13");
		skateparkcatalogPage13.setOrigin(0, 0);
		skateparkcatalogPage13.visible = false;

		// skateparkcatalogCoverNextButton
		const skateparkcatalogCoverNextButton = this.add.zone(1092.5, 810, 133, 224);

		// skateparkcatalogCoverCloseButton
		const skateparkcatalogCoverCloseButton = this.add.zone(1148.5, 25, 51, 50);

		// skateparkcatalogPreviousButton
		const skateparkcatalogPreviousButton = this.add.zone(88, 810, 134, 224);
		skateparkcatalogPreviousButton.visible = false;

		// skateparkcatalogNextButton
		const skateparkcatalogNextButton = this.add.zone(1424, 811, 134, 224);
		skateparkcatalogNextButton.visible = false;

		// skateparkcatalogCloseButton
		const skateparkcatalogCloseButton = this.add.zone(1480.5, 25, 51, 50);
		skateparkcatalogCloseButton.visible = false;

		// skateparkcatalogBackCoverPreviousButton
		const skateparkcatalogBackCoverPreviousButton = this.add.zone(502, 810, 134, 224);
		skateparkcatalogBackCoverPreviousButton.visible = false;

		// skateparkcatalogBackCoverCloseButton
		const skateparkcatalogBackCoverCloseButton = this.add.zone(1167.5, 29, 51, 52);
		skateparkcatalogBackCoverCloseButton.visible = false;

		// skateparkcatalogCoverCoins
		const skateparkcatalogCoverCoins = this.add.image(446, 887, "sportcatalog", "sportcatalog/coins");
		skateparkcatalogCoverCoins.setOrigin(0, 0);

		// skateparkcatalogCoverCoinsText
		const skateparkcatalogCoverCoinsText = this.add.text(637, 923.5, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300",
			padding: { x: 6 }
		});
		skateparkcatalogCoverCoinsText.setOrigin(0.5, 0.5);

		// skateparkcatalogCoins
		const skateparkcatalogCoins = this.add.image(779, 887, "sportcatalog", "sportcatalog/coins");
		skateparkcatalogCoins.setOrigin(0, 0);
		skateparkcatalogCoins.visible = false;

		// skateparkcatalogCoinsText
		const skateparkcatalogCoinsText = this.add.text(970, 923.5, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300",
			padding: { x: 6 }
		});
		skateparkcatalogCoinsText.setOrigin(0.5, 0.5);
		skateparkcatalogCoinsText.visible = false;

		const pages = [
			[skateparkcatalogPage1, skateparkcatalogCoverNextButton, skateparkcatalogCoverCloseButton, skateparkcatalogCoverCoins, skateparkcatalogCoverCoinsText],
			[skateparkcatalogPage2, skateparkcatalogItem958BuyButton, skateparkcatalogItem993BuyButton, skateparkcatalogItem918BuyButton, skateparkcatalogItem920BuyButton, skateparkcatalogItem3002BuyButton, skateparkcatalogItem722BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage3, skateparkcatalogItem1907BuyButton, skateparkcatalogItem1906BuyButton, skateparkcatalogItem5472BuyButton, skateparkcatalogItem5473BuyButton, skateparkcatalogItem5474BuyButton, skateparkcatalogItem5471BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage4, skateparkcatalogItem24204BuyButton, skateparkcatalogItem24191BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage5, skateparkcatalogItem4347BuyButton, skateparkcatalogItem4348BuyButton, skateparkcatalogItem4349BuyButton, skateparkcatalogItem4350BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage6, skateparkcatalogItem4091BuyButton, skateparkcatalogItem727BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage7, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage8, skateparkcatalogItem255BuyButton, skateparkcatalogItem254BuyButton, skateparkcatalogItem4116BuyButton, skateparkcatalogItem658BuyButton, skateparkcatalogItem671BuyButton, skateparkcatalogItem1079BuyButton, skateparkcatalogItem5136BuyButton, skateparkcatalogItem329BuyButton, skateparkcatalogItem5048BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage9, skateparkcatalogItem462BuyButton, skateparkcatalogItem721BuyButton, skateparkcatalogItem1078BuyButton, skateparkcatalogItem4115BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage10, skateparkcatalogItem720BuyButton, skateparkcatalogItem463BuyButton, skateparkcatalogItem726BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage11, skateparkcatalogItem5091BuyButton, skateparkcatalogItem5093BuyButton, skateparkcatalogItem5094BuyButton, skateparkcatalogItem5092BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage12, skateparkcatalogItem4090BuyButton, skateparkcatalogItem4089BuyButton, skateparkcatalogItem313BuyButton, skateparkcatalogItem372BuyButton, skateparkcatalogPreviousButton, skateparkcatalogNextButton, skateparkcatalogCloseButton, skateparkcatalogCoins, skateparkcatalogCoinsText],
			[skateparkcatalogPage13, skateparkcatalogBackCoverPreviousButton, skateparkcatalogBackCoverCloseButton]
		];

		addCatalogTagIcons(this, pages, [
			skateparkcatalogItem3002BuyButton,
			skateparkcatalogItem722BuyButton,
			skateparkcatalogItem1907BuyButton,
			skateparkcatalogItem1906BuyButton,
			skateparkcatalogItem5472BuyButton,
			skateparkcatalogItem5473BuyButton,
			skateparkcatalogItem5474BuyButton,
			skateparkcatalogItem5471BuyButton,
			skateparkcatalogItem24204BuyButton,
			skateparkcatalogItem24191BuyButton,
			skateparkcatalogItem4347BuyButton,
			skateparkcatalogItem4348BuyButton,
			skateparkcatalogItem4349BuyButton,
			skateparkcatalogItem4350BuyButton,
			skateparkcatalogItem4091BuyButton,
			skateparkcatalogItem727BuyButton,
			skateparkcatalogItem255BuyButton,
			skateparkcatalogItem254BuyButton,
			skateparkcatalogItem4116BuyButton,
			skateparkcatalogItem658BuyButton,
			skateparkcatalogItem671BuyButton,
			skateparkcatalogItem1079BuyButton,
			skateparkcatalogItem5136BuyButton,
			skateparkcatalogItem329BuyButton,
			skateparkcatalogItem5048BuyButton,
			skateparkcatalogItem462BuyButton,
			skateparkcatalogItem721BuyButton,
			skateparkcatalogItem1078BuyButton,
			skateparkcatalogItem4115BuyButton,
			skateparkcatalogItem720BuyButton,
			skateparkcatalogItem463BuyButton,
			skateparkcatalogItem726BuyButton,
			skateparkcatalogItem5091BuyButton,
			skateparkcatalogItem5093BuyButton,
			skateparkcatalogItem5094BuyButton,
			skateparkcatalogItem5092BuyButton,
			skateparkcatalogItem4090BuyButton,
			skateparkcatalogItem4089BuyButton,
			skateparkcatalogItem313BuyButton,
			skateparkcatalogItem372BuyButton
		], []);

		// Setting all interactives sprites starts here
		skateparkcatalogOverlay.setInteractive();
		skateparkcatalogItem958BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem993BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem918BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem920BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem3002BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem722BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem1907BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem1906BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5472BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5473BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5474BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5471BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem24204BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem24191BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4347BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4348BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4349BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4350BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4091BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem727BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem255BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem254BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4116BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem658BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem671BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem1079BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5136BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem329BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5048BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem462BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem721BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem1078BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4115BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem720BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem463BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem726BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5091BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5093BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5094BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem5092BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4090BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem4089BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem313BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogItem372BuyButton.setInteractive({ useHandCursor: true });
		skateparkcatalogCoverNextButton.setInteractive({ useHandCursor: true });
		skateparkcatalogCoverCloseButton.setInteractive({ useHandCursor: true });
		skateparkcatalogPreviousButton.setInteractive({ useHandCursor: true });
		skateparkcatalogNextButton.setInteractive({ useHandCursor: true });
		skateparkcatalogCloseButton.setInteractive({ useHandCursor: true });
		skateparkcatalogBackCoverPreviousButton.setInteractive({ useHandCursor: true });
		skateparkcatalogBackCoverCloseButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skateparkcatalogItem958BuyButton.on("pointerup", () => {
			buyCatalogItem(958);
		});

		skateparkcatalogItem993BuyButton.on("pointerup", () => {
			buyCatalogItem(993);
		});

		skateparkcatalogItem918BuyButton.on("pointerup", () => {
			buyCatalogItem(918);
		});

		skateparkcatalogItem920BuyButton.on("pointerup", () => {
			buyCatalogItem(920);
		});

		skateparkcatalogItem3002BuyButton.on("pointerup", () => {
			buyCatalogItem(3002);
		});

		skateparkcatalogItem722BuyButton.on("pointerup", () => {
			buyCatalogItem(722);
		});

		skateparkcatalogItem1907BuyButton.on("pointerup", () => {
			buyCatalogItem(1907);
		});

		skateparkcatalogItem1906BuyButton.on("pointerup", () => {
			buyCatalogItem(1906);
		});

		skateparkcatalogItem5472BuyButton.on("pointerup", () => {
			buyCatalogItem(5472);
		});

		skateparkcatalogItem5473BuyButton.on("pointerup", () => {
			buyCatalogItem(5473);
		});

		skateparkcatalogItem5474BuyButton.on("pointerup", () => {
			buyCatalogItem(5474);
		});

		skateparkcatalogItem5471BuyButton.on("pointerup", () => {
			buyCatalogItem(5471);
		});

		skateparkcatalogItem24204BuyButton.on("pointerup", () => {
			buyCatalogItem(24204);
		});

		skateparkcatalogItem24191BuyButton.on("pointerup", () => {
			buyCatalogItem(24191);
		});

		skateparkcatalogItem4347BuyButton.on("pointerup", () => {
			buyCatalogItem(4347);
		});

		skateparkcatalogItem4348BuyButton.on("pointerup", () => {
			buyCatalogItem(4348);
		});

		skateparkcatalogItem4349BuyButton.on("pointerup", () => {
			buyCatalogItem(4349);
		});

		skateparkcatalogItem4350BuyButton.on("pointerup", () => {
			buyCatalogItem(4350);
		});

		skateparkcatalogItem4091BuyButton.on("pointerup", () => {
			buyCatalogItem(4091);
		});

		skateparkcatalogItem727BuyButton.on("pointerup", () => {
			buyCatalogItem(727);
		});

		skateparkcatalogItem255BuyButton.on("pointerup", () => {
			buyCatalogItem(255);
		});

		skateparkcatalogItem254BuyButton.on("pointerup", () => {
			buyCatalogItem(254);
		});

		skateparkcatalogItem4116BuyButton.on("pointerup", () => {
			buyCatalogItem(4116);
		});

		skateparkcatalogItem658BuyButton.on("pointerup", () => {
			buyCatalogItem(658);
		});

		skateparkcatalogItem671BuyButton.on("pointerup", () => {
			buyCatalogItem(671);
		});

		skateparkcatalogItem1079BuyButton.on("pointerup", () => {
			buyCatalogItem(1079);
		});

		skateparkcatalogItem5136BuyButton.on("pointerup", () => {
			buyCatalogItem(5136);
		});

		skateparkcatalogItem329BuyButton.on("pointerup", () => {
			buyCatalogItem(329);
		});

		skateparkcatalogItem5048BuyButton.on("pointerup", () => {
			buyCatalogItem(5048);
		});

		skateparkcatalogItem462BuyButton.on("pointerup", () => {
			buyCatalogItem(462);
		});

		skateparkcatalogItem721BuyButton.on("pointerup", () => {
			buyCatalogItem(721);
		});

		skateparkcatalogItem1078BuyButton.on("pointerup", () => {
			buyCatalogItem(1078);
		});

		skateparkcatalogItem4115BuyButton.on("pointerup", () => {
			buyCatalogItem(4115);
		});

		skateparkcatalogItem720BuyButton.on("pointerup", () => {
			buyCatalogItem(720);
		});

		skateparkcatalogItem463BuyButton.on("pointerup", () => {
			buyCatalogItem(463);
		});

		skateparkcatalogItem726BuyButton.on("pointerup", () => {
			buyCatalogItem(726);
		});

		skateparkcatalogItem5091BuyButton.on("pointerup", () => {
			buyCatalogItem(5091);
		});

		skateparkcatalogItem5093BuyButton.on("pointerup", () => {
			buyCatalogItem(5093);
		});

		skateparkcatalogItem5094BuyButton.on("pointerup", () => {
			buyCatalogItem(5094);
		});

		skateparkcatalogItem5092BuyButton.on("pointerup", () => {
			buyCatalogItem(5092);
		});

		skateparkcatalogItem4090BuyButton.on("pointerup", () => {
			buyCatalogItem(4090);
		});

		skateparkcatalogItem4089BuyButton.on("pointerup", () => {
			buyCatalogItem(4089);
		});

		skateparkcatalogItem313BuyButton.on("pointerup", () => {
			buyCatalogItem(313);
		});

		skateparkcatalogItem372BuyButton.on("pointerup", () => {
			buyCatalogItem(372);
		});

		skateparkcatalogCoverNextButton.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		skateparkcatalogNextButton.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		skateparkcatalogPreviousButton.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		skateparkcatalogBackCoverPreviousButton.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		skateparkcatalogCoverCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKATE_PARK);
		});

		skateparkcatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKATE_PARK);
		});

		skateparkcatalogBackCoverCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKATE_PARK);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_SKATE_PARK);
	}
}
