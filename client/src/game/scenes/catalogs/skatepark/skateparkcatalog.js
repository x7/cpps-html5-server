import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_SKATE_PARK } from "../../sceneNames";
import { turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class SkateParkCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SKATE_PARK);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "sportcatalog",
			paths: ["assets/catalogs/skatepark/sportcatalog-pack.json"]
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

		// skateparkcatalog_overlay
		const skateparkcatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		skateparkcatalog_overlay.setOrigin(0, 0);

		// skateparkcatalog_page_1
		const skateparkcatalog_page_1 = this.add.image(420, 0, "sportcatalog", "sportcatalog/page1");
		skateparkcatalog_page_1.setOrigin(0, 0);

		// skateparkcatalog_page_2
		const skateparkcatalog_page_2 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page2");
		skateparkcatalog_page_2.setOrigin(0, 0);
		skateparkcatalog_page_2.visible = false;

		// skateparkcatalog_item_958_buy_button
		const skateparkcatalog_item_958_buy_button = this.add.zone(245, 323, 258, 260);
		skateparkcatalog_item_958_buy_button.visible = false;

		// skateparkcatalog_item_993_buy_button
		const skateparkcatalog_item_993_buy_button = this.add.zone(518.5, 323.5, 263, 261);
		skateparkcatalog_item_993_buy_button.visible = false;

		// skateparkcatalog_item_918_buy_button
		const skateparkcatalog_item_918_buy_button = this.add.zone(244, 602.5, 260, 261);
		skateparkcatalog_item_918_buy_button.visible = false;

		// skateparkcatalog_item_920_buy_button
		const skateparkcatalog_item_920_buy_button = this.add.zone(517.5, 602.5, 261, 261);
		skateparkcatalog_item_920_buy_button.visible = false;

		// skateparkcatalog_item_3002_buy_button
		const skateparkcatalog_item_3002_buy_button = this.add.zone(897.5, 513, 159, 48);
		skateparkcatalog_item_3002_buy_button.visible = false;

		// skateparkcatalog_item_722_buy_button
		const skateparkcatalog_item_722_buy_button = this.add.zone(897.5, 230, 159, 48);
		skateparkcatalog_item_722_buy_button.visible = false;

		// skateparkcatalog_page_3
		const skateparkcatalog_page_3 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page3");
		skateparkcatalog_page_3.setOrigin(0, 0);
		skateparkcatalog_page_3.visible = false;

		// skateparkcatalog_item_1907_buy_button
		const skateparkcatalog_item_1907_buy_button = this.add.zone(255, 760, 158, 48);
		skateparkcatalog_item_1907_buy_button.visible = false;

		// skateparkcatalog_item_1906_buy_button
		const skateparkcatalog_item_1906_buy_button = this.add.zone(522, 760, 158, 48);
		skateparkcatalog_item_1906_buy_button.visible = false;

		// skateparkcatalog_item_5472_buy_button
		const skateparkcatalog_item_5472_buy_button = this.add.zone(983, 823.5, 158, 47);
		skateparkcatalog_item_5472_buy_button.visible = false;

		// skateparkcatalog_item_5473_buy_button
		const skateparkcatalog_item_5473_buy_button = this.add.zone(983, 427.5, 158, 47);
		skateparkcatalog_item_5473_buy_button.visible = false;

		// skateparkcatalog_item_5474_buy_button
		const skateparkcatalog_item_5474_buy_button = this.add.zone(1283, 428, 158, 48);
		skateparkcatalog_item_5474_buy_button.visible = false;

		// skateparkcatalog_item_5471_buy_button
		const skateparkcatalog_item_5471_buy_button = this.add.zone(1283, 823, 158, 48);
		skateparkcatalog_item_5471_buy_button.visible = false;

		// skateparkcatalog_page_4
		const skateparkcatalog_page_4 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page4");
		skateparkcatalog_page_4.setOrigin(0, 0);
		skateparkcatalog_page_4.visible = false;

		// skateparkcatalog_item_24204_buy_button
		const skateparkcatalog_item_24204_buy_button = this.add.zone(301.5, 706, 159, 48);
		skateparkcatalog_item_24204_buy_button.visible = false;

		// skateparkcatalog_item_24191_buy_button
		const skateparkcatalog_item_24191_buy_button = this.add.zone(304.5, 426, 159, 48);
		skateparkcatalog_item_24191_buy_button.visible = false;

		// skateparkcatalog_page_5
		const skateparkcatalog_page_5 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page5");
		skateparkcatalog_page_5.setOrigin(0, 0);
		skateparkcatalog_page_5.visible = false;

		// skateparkcatalog_item_4347_buy_button
		const skateparkcatalog_item_4347_buy_button = this.add.zone(978.5, 379, 159, 48);
		skateparkcatalog_item_4347_buy_button.visible = false;

		// skateparkcatalog_item_4348_buy_button
		const skateparkcatalog_item_4348_buy_button = this.add.zone(1261.5, 380, 159, 48);
		skateparkcatalog_item_4348_buy_button.visible = false;

		// skateparkcatalog_item_4349_buy_button
		const skateparkcatalog_item_4349_buy_button = this.add.zone(984.5, 743, 159, 48);
		skateparkcatalog_item_4349_buy_button.visible = false;

		// skateparkcatalog_item_4350_buy_button
		const skateparkcatalog_item_4350_buy_button = this.add.zone(1263.5, 742, 159, 48);
		skateparkcatalog_item_4350_buy_button.visible = false;

		// skateparkcatalog_page_6
		const skateparkcatalog_page_6 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page6");
		skateparkcatalog_page_6.setOrigin(0, 0);
		skateparkcatalog_page_6.visible = false;

		// skateparkcatalog_item_4091_buy_button
		const skateparkcatalog_item_4091_buy_button = this.add.zone(375.5, 685, 159, 48);
		skateparkcatalog_item_4091_buy_button.visible = false;

		// skateparkcatalog_item_727_buy_button
		const skateparkcatalog_item_727_buy_button = this.add.zone(380.5, 357, 159, 48);
		skateparkcatalog_item_727_buy_button.visible = false;

		// skateparkcatalog_page_7
		const skateparkcatalog_page_7 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page7");
		skateparkcatalog_page_7.setOrigin(0, 0);
		skateparkcatalog_page_7.visible = false;

		// skateparkcatalog_page_8
		const skateparkcatalog_page_8 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page8");
		skateparkcatalog_page_8.setOrigin(0, 0);
		skateparkcatalog_page_8.visible = false;

		// skateparkcatalog_item_255_buy_button
		const skateparkcatalog_item_255_buy_button = this.add.zone(985.5, 271, 159, 48);
		skateparkcatalog_item_255_buy_button.visible = false;

		// skateparkcatalog_item_254_buy_button
		const skateparkcatalog_item_254_buy_button = this.add.zone(987.5, 782, 159, 48);
		skateparkcatalog_item_254_buy_button.visible = false;

		// skateparkcatalog_item_4116_buy_button
		const skateparkcatalog_item_4116_buy_button = this.add.zone(983.5, 535, 159, 48);
		skateparkcatalog_item_4116_buy_button.visible = false;

		// skateparkcatalog_item_658_buy_button
		const skateparkcatalog_item_658_buy_button = this.add.zone(256.5, 407.5, 159, 47);
		skateparkcatalog_item_658_buy_button.visible = false;

		// skateparkcatalog_item_671_buy_button
		const skateparkcatalog_item_671_buy_button = this.add.zone(528.5, 407.5, 159, 47);
		skateparkcatalog_item_671_buy_button.visible = false;

		// skateparkcatalog_item_1079_buy_button
		const skateparkcatalog_item_1079_buy_button = this.add.zone(388.5, 710.5, 159, 47);
		skateparkcatalog_item_1079_buy_button.visible = false;

		// skateparkcatalog_item_5136_buy_button
		const skateparkcatalog_item_5136_buy_button = this.add.zone(1244.5, 784, 159, 48);
		skateparkcatalog_item_5136_buy_button.visible = false;

		// skateparkcatalog_item_329_buy_button
		const skateparkcatalog_item_329_buy_button = this.add.zone(1226.5, 271, 159, 48);
		skateparkcatalog_item_329_buy_button.visible = false;

		// skateparkcatalog_item_5048_buy_button
		const skateparkcatalog_item_5048_buy_button = this.add.zone(1232.5, 538.5, 159, 47);
		skateparkcatalog_item_5048_buy_button.visible = false;

		// skateparkcatalog_page_9
		const skateparkcatalog_page_9 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page9");
		skateparkcatalog_page_9.setOrigin(0, 0);
		skateparkcatalog_page_9.visible = false;

		// skateparkcatalog_item_462_buy_button
		const skateparkcatalog_item_462_buy_button = this.add.zone(987.5, 385, 159, 48);
		skateparkcatalog_item_462_buy_button.visible = false;

		// skateparkcatalog_item_721_buy_button
		const skateparkcatalog_item_721_buy_button = this.add.zone(990.5, 749, 159, 48);
		skateparkcatalog_item_721_buy_button.visible = false;

		// skateparkcatalog_item_1078_buy_button
		const skateparkcatalog_item_1078_buy_button = this.add.zone(1252.5, 385, 159, 48);
		skateparkcatalog_item_1078_buy_button.visible = false;

		// skateparkcatalog_item_4115_buy_button
		const skateparkcatalog_item_4115_buy_button = this.add.zone(1266.5, 749, 159, 48);
		skateparkcatalog_item_4115_buy_button.visible = false;

		// skateparkcatalog_page_10
		const skateparkcatalog_page_10 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page10");
		skateparkcatalog_page_10.setOrigin(0, 0);
		skateparkcatalog_page_10.visible = false;

		// skateparkcatalog_item_720_buy_button
		const skateparkcatalog_item_720_buy_button = this.add.zone(411.5, 720, 159, 48);
		skateparkcatalog_item_720_buy_button.visible = false;

		// skateparkcatalog_item_463_buy_button
		const skateparkcatalog_item_463_buy_button = this.add.zone(274.5, 331, 159, 48);
		skateparkcatalog_item_463_buy_button.visible = false;

		// skateparkcatalog_item_726_buy_button
		const skateparkcatalog_item_726_buy_button = this.add.zone(574.5, 329, 159, 48);
		skateparkcatalog_item_726_buy_button.visible = false;

		// skateparkcatalog_page_11
		const skateparkcatalog_page_11 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page11");
		skateparkcatalog_page_11.setOrigin(0, 0);
		skateparkcatalog_page_11.visible = false;

		// skateparkcatalog_item_5091_buy_button
		const skateparkcatalog_item_5091_buy_button = this.add.zone(265.5, 364, 159, 48);
		skateparkcatalog_item_5091_buy_button.visible = false;

		// skateparkcatalog_item_5093_buy_button
		const skateparkcatalog_item_5093_buy_button = this.add.zone(268.5, 695.5, 159, 47);
		skateparkcatalog_item_5093_buy_button.visible = false;

		// skateparkcatalog_item_5094_buy_button
		const skateparkcatalog_item_5094_buy_button = this.add.zone(496.5, 697, 159, 48);
		skateparkcatalog_item_5094_buy_button.visible = false;

		// skateparkcatalog_item_5092_buy_button
		const skateparkcatalog_item_5092_buy_button = this.add.zone(503.5, 363, 159, 48);
		skateparkcatalog_item_5092_buy_button.visible = false;

		// skateparkcatalog_page_12
		const skateparkcatalog_page_12 = this.add.image(7, 0, "sportcatalog", "sportcatalog/page12");
		skateparkcatalog_page_12.setOrigin(0, 0);
		skateparkcatalog_page_12.visible = false;

		// skateparkcatalog_item_4090_buy_button
		const skateparkcatalog_item_4090_buy_button = this.add.zone(1015.5, 389, 159, 48);
		skateparkcatalog_item_4090_buy_button.visible = false;

		// skateparkcatalog_item_4089_buy_button
		const skateparkcatalog_item_4089_buy_button = this.add.zone(1250.5, 387, 159, 48);
		skateparkcatalog_item_4089_buy_button.visible = false;

		// skateparkcatalog_item_313_buy_button
		const skateparkcatalog_item_313_buy_button = this.add.zone(1030.5, 736, 159, 48);
		skateparkcatalog_item_313_buy_button.visible = false;

		// skateparkcatalog_item_372_buy_button
		const skateparkcatalog_item_372_buy_button = this.add.zone(1266.5, 733, 159, 48);
		skateparkcatalog_item_372_buy_button.visible = false;

		// skateparkcatalog_page_13
		const skateparkcatalog_page_13 = this.add.image(435, 3, "sportcatalog", "sportcatalog/page13");
		skateparkcatalog_page_13.setOrigin(0, 0);
		skateparkcatalog_page_13.visible = false;

		// skateparkcatalog_cover_next_button
		const skateparkcatalog_cover_next_button = this.add.zone(1092.5, 810, 133, 224);

		// skateparkcatalog_cover_close_button
		const skateparkcatalog_cover_close_button = this.add.zone(1148.5, 25, 51, 50);

		// skateparkcatalog_previous_button
		const skateparkcatalog_previous_button = this.add.zone(88, 810, 134, 224);
		skateparkcatalog_previous_button.visible = false;

		// skateparkcatalog_next_button
		const skateparkcatalog_next_button = this.add.zone(1424, 811, 134, 224);
		skateparkcatalog_next_button.visible = false;

		// skateparkcatalog_close_button
		const skateparkcatalog_close_button = this.add.zone(1480.5, 25, 51, 50);
		skateparkcatalog_close_button.visible = false;

		// skateparkcatalog_back_cover_previous_button
		const skateparkcatalog_back_cover_previous_button = this.add.zone(502, 810, 134, 224);
		skateparkcatalog_back_cover_previous_button.visible = false;

		// skateparkcatalog_back_cover_close_button
		const skateparkcatalog_back_cover_close_button = this.add.zone(1167.5, 29, 51, 52);
		skateparkcatalog_back_cover_close_button.visible = false;

		// skateparkcatalog_cover_coins
		const skateparkcatalog_cover_coins = this.add.image(446, 887, "sportcatalog", "sportcatalog/coins");
		skateparkcatalog_cover_coins.setOrigin(0, 0);

		// skateparkcatalog_cover_coins_text
		const skateparkcatalog_cover_coins_text = this.add.text(635.7, 935.6, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300"
		});
		skateparkcatalog_cover_coins_text.setOrigin(0.5, 0.5);

		// skateparkcatalog_coins
		const skateparkcatalog_coins = this.add.image(779, 887, "sportcatalog", "sportcatalog/coins");
		skateparkcatalog_coins.setOrigin(0, 0);
		skateparkcatalog_coins.visible = false;

		// skateparkcatalog_coins_text
		const skateparkcatalog_coins_text = this.add.text(968, 935.6, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300"
		});
		skateparkcatalog_coins_text.setOrigin(0.5, 0.5);
		skateparkcatalog_coins_text.visible = false;

		const pages = [
			[skateparkcatalog_page_1, skateparkcatalog_cover_next_button, skateparkcatalog_cover_close_button, skateparkcatalog_cover_coins, skateparkcatalog_cover_coins_text],
			[skateparkcatalog_page_2, skateparkcatalog_item_958_buy_button, skateparkcatalog_item_993_buy_button, skateparkcatalog_item_918_buy_button, skateparkcatalog_item_920_buy_button, skateparkcatalog_item_3002_buy_button, skateparkcatalog_item_722_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_3, skateparkcatalog_item_1907_buy_button, skateparkcatalog_item_1906_buy_button, skateparkcatalog_item_5472_buy_button, skateparkcatalog_item_5473_buy_button, skateparkcatalog_item_5474_buy_button, skateparkcatalog_item_5471_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_4, skateparkcatalog_item_24204_buy_button, skateparkcatalog_item_24191_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_5, skateparkcatalog_item_4347_buy_button, skateparkcatalog_item_4348_buy_button, skateparkcatalog_item_4349_buy_button, skateparkcatalog_item_4350_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_6, skateparkcatalog_item_4091_buy_button, skateparkcatalog_item_727_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_7, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_8, skateparkcatalog_item_255_buy_button, skateparkcatalog_item_254_buy_button, skateparkcatalog_item_4116_buy_button, skateparkcatalog_item_658_buy_button, skateparkcatalog_item_671_buy_button, skateparkcatalog_item_1079_buy_button, skateparkcatalog_item_5136_buy_button, skateparkcatalog_item_329_buy_button, skateparkcatalog_item_5048_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_9, skateparkcatalog_item_462_buy_button, skateparkcatalog_item_721_buy_button, skateparkcatalog_item_1078_buy_button, skateparkcatalog_item_4115_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_10, skateparkcatalog_item_720_buy_button, skateparkcatalog_item_463_buy_button, skateparkcatalog_item_726_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_11, skateparkcatalog_item_5091_buy_button, skateparkcatalog_item_5093_buy_button, skateparkcatalog_item_5094_buy_button, skateparkcatalog_item_5092_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_12, skateparkcatalog_item_4090_buy_button, skateparkcatalog_item_4089_buy_button, skateparkcatalog_item_313_buy_button, skateparkcatalog_item_372_buy_button, skateparkcatalog_previous_button, skateparkcatalog_next_button, skateparkcatalog_close_button, skateparkcatalog_coins, skateparkcatalog_coins_text],
			[skateparkcatalog_page_13, skateparkcatalog_back_cover_previous_button, skateparkcatalog_back_cover_close_button]
		];

		// Setting all interactives sprites starts here
		skateparkcatalog_overlay.setInteractive();
		skateparkcatalog_item_958_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_993_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_918_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_920_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_3002_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_722_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_1907_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_1906_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5472_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5473_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5474_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5471_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_24204_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_24191_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4347_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4348_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4349_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4350_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4091_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_727_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_255_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_254_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4116_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_658_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_671_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_1079_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5136_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_329_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5048_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_462_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_721_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_1078_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4115_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_720_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_463_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_726_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5091_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5093_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5094_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_5092_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4090_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_4089_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_313_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_item_372_buy_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_cover_next_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_cover_close_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_previous_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_next_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_close_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_back_cover_previous_button.setInteractive({ useHandCursor: true });
		skateparkcatalog_back_cover_close_button.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skateparkcatalog_item_958_buy_button.on("pointerup", () => {
			// TODO: buy item 958
			showFeatureNotAdded();
		});

		skateparkcatalog_item_993_buy_button.on("pointerup", () => {
			// TODO: buy item 993
			showFeatureNotAdded();
		});

		skateparkcatalog_item_918_buy_button.on("pointerup", () => {
			// TODO: buy item 918
			showFeatureNotAdded();
		});

		skateparkcatalog_item_920_buy_button.on("pointerup", () => {
			// TODO: buy item 920
			showFeatureNotAdded();
		});

		skateparkcatalog_item_3002_buy_button.on("pointerup", () => {
			// TODO: buy item 3002
			showFeatureNotAdded();
		});

		skateparkcatalog_item_722_buy_button.on("pointerup", () => {
			// TODO: buy item 722
			showFeatureNotAdded();
		});

		skateparkcatalog_item_1907_buy_button.on("pointerup", () => {
			// TODO: buy item 1907
			showFeatureNotAdded();
		});

		skateparkcatalog_item_1906_buy_button.on("pointerup", () => {
			// TODO: buy item 1906
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5472_buy_button.on("pointerup", () => {
			// TODO: buy item 5472
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5473_buy_button.on("pointerup", () => {
			// TODO: buy item 5473
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5474_buy_button.on("pointerup", () => {
			// TODO: buy item 5474
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5471_buy_button.on("pointerup", () => {
			// TODO: buy item 5471
			showFeatureNotAdded();
		});

		skateparkcatalog_item_24204_buy_button.on("pointerup", () => {
			// TODO: buy item 24204
			showFeatureNotAdded();
		});

		skateparkcatalog_item_24191_buy_button.on("pointerup", () => {
			// TODO: buy item 24191
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4347_buy_button.on("pointerup", () => {
			// TODO: buy item 4347
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4348_buy_button.on("pointerup", () => {
			// TODO: buy item 4348
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4349_buy_button.on("pointerup", () => {
			// TODO: buy item 4349
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4350_buy_button.on("pointerup", () => {
			// TODO: buy item 4350
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4091_buy_button.on("pointerup", () => {
			// TODO: buy item 4091
			showFeatureNotAdded();
		});

		skateparkcatalog_item_727_buy_button.on("pointerup", () => {
			// TODO: buy item 727
			showFeatureNotAdded();
		});

		skateparkcatalog_item_255_buy_button.on("pointerup", () => {
			// TODO: buy item 255
			showFeatureNotAdded();
		});

		skateparkcatalog_item_254_buy_button.on("pointerup", () => {
			// TODO: buy item 254
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4116_buy_button.on("pointerup", () => {
			// TODO: buy item 4116
			showFeatureNotAdded();
		});

		skateparkcatalog_item_658_buy_button.on("pointerup", () => {
			// TODO: buy item 658
			showFeatureNotAdded();
		});

		skateparkcatalog_item_671_buy_button.on("pointerup", () => {
			// TODO: buy item 671
			showFeatureNotAdded();
		});

		skateparkcatalog_item_1079_buy_button.on("pointerup", () => {
			// TODO: buy item 1079
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5136_buy_button.on("pointerup", () => {
			// TODO: buy item 5136
			showFeatureNotAdded();
		});

		skateparkcatalog_item_329_buy_button.on("pointerup", () => {
			// TODO: buy item 329
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5048_buy_button.on("pointerup", () => {
			// TODO: buy item 5048
			showFeatureNotAdded();
		});

		skateparkcatalog_item_462_buy_button.on("pointerup", () => {
			// TODO: buy item 462
			showFeatureNotAdded();
		});

		skateparkcatalog_item_721_buy_button.on("pointerup", () => {
			// TODO: buy item 721
			showFeatureNotAdded();
		});

		skateparkcatalog_item_1078_buy_button.on("pointerup", () => {
			// TODO: buy item 1078
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4115_buy_button.on("pointerup", () => {
			// TODO: buy item 4115
			showFeatureNotAdded();
		});

		skateparkcatalog_item_720_buy_button.on("pointerup", () => {
			// TODO: buy item 720
			showFeatureNotAdded();
		});

		skateparkcatalog_item_463_buy_button.on("pointerup", () => {
			// TODO: buy item 463
			showFeatureNotAdded();
		});

		skateparkcatalog_item_726_buy_button.on("pointerup", () => {
			// TODO: buy item 726
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5091_buy_button.on("pointerup", () => {
			// TODO: buy item 5091
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5093_buy_button.on("pointerup", () => {
			// TODO: buy item 5093
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5094_buy_button.on("pointerup", () => {
			// TODO: buy item 5094
			showFeatureNotAdded();
		});

		skateparkcatalog_item_5092_buy_button.on("pointerup", () => {
			// TODO: buy item 5092
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4090_buy_button.on("pointerup", () => {
			// TODO: buy item 4090
			showFeatureNotAdded();
		});

		skateparkcatalog_item_4089_buy_button.on("pointerup", () => {
			// TODO: buy item 4089
			showFeatureNotAdded();
		});

		skateparkcatalog_item_313_buy_button.on("pointerup", () => {
			// TODO: buy item 313
			showFeatureNotAdded();
		});

		skateparkcatalog_item_372_buy_button.on("pointerup", () => {
			// TODO: buy item 372
			showFeatureNotAdded();
		});

		skateparkcatalog_cover_next_button.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		skateparkcatalog_next_button.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		skateparkcatalog_previous_button.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		skateparkcatalog_back_cover_previous_button.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		skateparkcatalog_cover_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKATE_PARK);
		});

		skateparkcatalog_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKATE_PARK);
		});

		skateparkcatalog_back_cover_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SKATE_PARK);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_SKATE_PARK);
	}
}
