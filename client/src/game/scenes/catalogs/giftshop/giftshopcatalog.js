import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_GIFT_SHOP } from "../../sceneNames";
import { hideCatalogSecrets, selectCatalogColour, selectCatalogHoodie, showCatalogSecret, turnCatalogPage } from "../catalogHelper";

const EYES_ITEMS = {
	1: 2109,
	2: 2110,
	3: 2108,
	4: 2111
};

const HOODIE_ITEMS = [
	[4495, 4582, 4583, 4584, 4585],
	[4500, 4586, 4587, 4588, 4589],
	[4591, 4590, 4592, 4593, 4594],
	[4596, 4595, 4597, 4598, 4599],
	[4601, 4600, 4602, 4603, 4604]
];

export class GiftShopCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_GIFT_SHOP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "giftcatalog",
			paths: ["assets/catalogs/giftshop/giftcatalog-pack.json"]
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

		// giftshopcatalog_overlay
		const giftshopcatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		giftshopcatalog_overlay.setOrigin(0, 0);

		// giftshopcatalog_page_1
		const giftshopcatalog_page_1 = this.add.image(420, 0, "giftcatalog", "giftcatalog/page1");
		giftshopcatalog_page_1.setOrigin(0, 0);

		// giftshopcatalog_next_button_1
		const giftshopcatalog_next_button_1 = this.add.zone(1092, 811, 134, 224);

		// giftshopcatalog_close_button_1
		const giftshopcatalog_close_button_1 = this.add.zone(1148.5, 25, 51, 50);

		// giftshopcatalog_page_2
		const giftshopcatalog_page_2 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page2");
		giftshopcatalog_page_2.setOrigin(0, 0);
		giftshopcatalog_page_2.visible = false;

		// giftshopcatalog_penguin_colours
		const giftshopcatalog_penguin_colours = this.add.container(0, 0);
		giftshopcatalog_penguin_colours.visible = false;
		giftshopcatalog_penguin_colours.colour = "1";

		// giftshopcatalog_penguin_colour_1
		const giftshopcatalog_penguin_colour_1 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin1");
		giftshopcatalog_penguin_colour_1.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_1.name = "1";
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_1);

		// giftshopcatalog_penguin_colour_2
		const giftshopcatalog_penguin_colour_2 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin2");
		giftshopcatalog_penguin_colour_2.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_2.name = "2";
		giftshopcatalog_penguin_colour_2.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_2);

		// giftshopcatalog_penguin_colour_3
		const giftshopcatalog_penguin_colour_3 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin3");
		giftshopcatalog_penguin_colour_3.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_3.name = "3";
		giftshopcatalog_penguin_colour_3.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_3);

		// giftshopcatalog_penguin_colour_4
		const giftshopcatalog_penguin_colour_4 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin4");
		giftshopcatalog_penguin_colour_4.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_4.name = "4";
		giftshopcatalog_penguin_colour_4.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_4);

		// giftshopcatalog_penguin_colour_5
		const giftshopcatalog_penguin_colour_5 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin5");
		giftshopcatalog_penguin_colour_5.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_5.name = "5";
		giftshopcatalog_penguin_colour_5.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_5);

		// giftshopcatalog_penguin_colour_6
		const giftshopcatalog_penguin_colour_6 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin6");
		giftshopcatalog_penguin_colour_6.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_6.name = "6";
		giftshopcatalog_penguin_colour_6.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_6);

		// giftshopcatalog_penguin_colour_7
		const giftshopcatalog_penguin_colour_7 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin7");
		giftshopcatalog_penguin_colour_7.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_7.name = "7";
		giftshopcatalog_penguin_colour_7.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_7);

		// giftshopcatalog_penguin_colour_8
		const giftshopcatalog_penguin_colour_8 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin8");
		giftshopcatalog_penguin_colour_8.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_8.name = "8";
		giftshopcatalog_penguin_colour_8.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_8);

		// giftshopcatalog_penguin_colour_9
		const giftshopcatalog_penguin_colour_9 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin9");
		giftshopcatalog_penguin_colour_9.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_9.name = "9";
		giftshopcatalog_penguin_colour_9.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_9);

		// giftshopcatalog_penguin_colour_10
		const giftshopcatalog_penguin_colour_10 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin10");
		giftshopcatalog_penguin_colour_10.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_10.name = "10";
		giftshopcatalog_penguin_colour_10.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_10);

		// giftshopcatalog_penguin_colour_11
		const giftshopcatalog_penguin_colour_11 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin11");
		giftshopcatalog_penguin_colour_11.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_11.name = "11";
		giftshopcatalog_penguin_colour_11.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_11);

		// giftshopcatalog_penguin_colour_12
		const giftshopcatalog_penguin_colour_12 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin12");
		giftshopcatalog_penguin_colour_12.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_12.name = "12";
		giftshopcatalog_penguin_colour_12.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_12);

		// giftshopcatalog_penguin_colour_13
		const giftshopcatalog_penguin_colour_13 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin13");
		giftshopcatalog_penguin_colour_13.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_13.name = "13";
		giftshopcatalog_penguin_colour_13.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_13);

		// giftshopcatalog_penguin_colour_14
		const giftshopcatalog_penguin_colour_14 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin14");
		giftshopcatalog_penguin_colour_14.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_14.name = "14";
		giftshopcatalog_penguin_colour_14.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_14);

		// giftshopcatalog_penguin_colour_15
		const giftshopcatalog_penguin_colour_15 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin15");
		giftshopcatalog_penguin_colour_15.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_15.name = "15";
		giftshopcatalog_penguin_colour_15.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_15);

		// giftshopcatalog_penguin_colour_16
		const giftshopcatalog_penguin_colour_16 = this.add.image(753, 95, "giftcatalog", "giftcatalog/penguin16");
		giftshopcatalog_penguin_colour_16.setOrigin(0, 0);
		giftshopcatalog_penguin_colour_16.name = "16";
		giftshopcatalog_penguin_colour_16.visible = false;
		giftshopcatalog_penguin_colours.add(giftshopcatalog_penguin_colour_16);

		// giftshopcatalog_close_button_2
		const giftshopcatalog_close_button_2 = this.add.zone(1480.5, 25, 51, 50);
		giftshopcatalog_close_button_2.visible = false;

		// giftshopcatalog_page_2_item_1_buy_button
		const giftshopcatalog_page_2_item_1_buy_button = this.add.zone(244.5, 262.5, 99, 99);
		giftshopcatalog_page_2_item_1_buy_button.visible = false;

		// giftshopcatalog_page_2_item_2_buy_button
		const giftshopcatalog_page_2_item_2_buy_button = this.add.zone(377, 262, 100, 100);
		giftshopcatalog_page_2_item_2_buy_button.visible = false;

		// giftshopcatalog_page_2_item_3_buy_button
		const giftshopcatalog_page_2_item_3_buy_button = this.add.zone(511.5, 262, 99, 100);
		giftshopcatalog_page_2_item_3_buy_button.visible = false;

		// giftshopcatalog_page_2_item_4_buy_button
		const giftshopcatalog_page_2_item_4_buy_button = this.add.zone(244.5, 748.5, 99, 99);
		giftshopcatalog_page_2_item_4_buy_button.visible = false;

		// giftshopcatalog_page_2_item_5_buy_button
		const giftshopcatalog_page_2_item_5_buy_button = this.add.zone(244.5, 627.5, 99, 99);
		giftshopcatalog_page_2_item_5_buy_button.visible = false;

		// giftshopcatalog_page_2_item_6_buy_button
		const giftshopcatalog_page_2_item_6_buy_button = this.add.zone(377.5, 627.5, 99, 99);
		giftshopcatalog_page_2_item_6_buy_button.visible = false;

		// giftshopcatalog_page_2_item_7_buy_button
		const giftshopcatalog_page_2_item_7_buy_button = this.add.zone(511.5, 627.5, 99, 99);
		giftshopcatalog_page_2_item_7_buy_button.visible = false;

		// giftshopcatalog_page_2_item_8_buy_button
		const giftshopcatalog_page_2_item_8_buy_button = this.add.zone(244.5, 383.5, 99, 99);
		giftshopcatalog_page_2_item_8_buy_button.visible = false;

		// giftshopcatalog_page_2_item_9_buy_button
		const giftshopcatalog_page_2_item_9_buy_button = this.add.zone(377.5, 383.5, 99, 99);
		giftshopcatalog_page_2_item_9_buy_button.visible = false;

		// giftshopcatalog_page_2_item_10_buy_button
		const giftshopcatalog_page_2_item_10_buy_button = this.add.zone(511.5, 383.5, 99, 99);
		giftshopcatalog_page_2_item_10_buy_button.visible = false;

		// giftshopcatalog_page_2_item_11_buy_button
		const giftshopcatalog_page_2_item_11_buy_button = this.add.zone(377.5, 748.5, 99, 99);
		giftshopcatalog_page_2_item_11_buy_button.visible = false;

		// giftshopcatalog_page_2_item_12_buy_button
		const giftshopcatalog_page_2_item_12_buy_button = this.add.zone(244.5, 505.5, 99, 99);
		giftshopcatalog_page_2_item_12_buy_button.visible = false;

		// giftshopcatalog_page_2_item_13_buy_button
		const giftshopcatalog_page_2_item_13_buy_button = this.add.zone(377.5, 505.5, 99, 99);
		giftshopcatalog_page_2_item_13_buy_button.visible = false;

		// giftshopcatalog_page_2_item_15_buy_button
		const giftshopcatalog_page_2_item_15_buy_button = this.add.zone(511.5, 505.5, 99, 99);
		giftshopcatalog_page_2_item_15_buy_button.visible = false;

		// giftshopcatalog_page_2_item_16_buy_button
		const giftshopcatalog_page_2_item_16_buy_button = this.add.zone(511.5, 748.5, 99, 99);
		giftshopcatalog_page_2_item_16_buy_button.visible = false;

		// giftshopcatalog_previous_button_1
		const giftshopcatalog_previous_button_1 = this.add.zone(88, 810, 134, 224);
		giftshopcatalog_previous_button_1.visible = false;

		// giftshopcatalog_next_button_2
		const giftshopcatalog_next_button_2 = this.add.zone(1424, 811, 134, 224);
		giftshopcatalog_next_button_2.visible = false;

		// giftshopcatalog_page_3
		const giftshopcatalog_page_3 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page3");
		giftshopcatalog_page_3.setOrigin(0, 0);
		giftshopcatalog_page_3.visible = false;

		// giftshopcatalog_page_3_item_9300_buy_button
		const giftshopcatalog_page_3_item_9300_buy_button = this.add.zone(228.5, 339, 271, 274);
		giftshopcatalog_page_3_item_9300_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9301_buy_button
		const giftshopcatalog_page_3_item_9301_buy_button = this.add.zone(514, 339, 274, 274);
		giftshopcatalog_page_3_item_9301_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9129_buy_button
		const giftshopcatalog_page_3_item_9129_buy_button = this.add.zone(228.5, 632.5, 271, 273);
		giftshopcatalog_page_3_item_9129_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9148_buy_button
		const giftshopcatalog_page_3_item_9148_buy_button = this.add.zone(514, 632.5, 274, 273);
		giftshopcatalog_page_3_item_9148_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9298_buy_button
		const giftshopcatalog_page_3_item_9298_buy_button = this.add.zone(972.5, 339, 271, 274);
		giftshopcatalog_page_3_item_9298_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9299_buy_button
		const giftshopcatalog_page_3_item_9299_buy_button = this.add.zone(1259.5, 339, 277, 274);
		giftshopcatalog_page_3_item_9299_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9248_buy_button
		const giftshopcatalog_page_3_item_9248_buy_button = this.add.zone(972.5, 632.5, 271, 273);
		giftshopcatalog_page_3_item_9248_buy_button.visible = false;

		// giftshopcatalog_page_3_item_9264_buy_button
		const giftshopcatalog_page_3_item_9264_buy_button = this.add.zone(1258, 632.5, 274, 273);
		giftshopcatalog_page_3_item_9264_buy_button.visible = false;

		// giftshopcatalog_page_4
		const giftshopcatalog_page_4 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page4");
		giftshopcatalog_page_4.setOrigin(0, 0);
		giftshopcatalog_page_4.visible = false;

		// giftshopcatalog_green_previews
		const giftshopcatalog_green_previews = this.add.container(0, 0);
		giftshopcatalog_green_previews.visible = false;
		giftshopcatalog_green_previews.colour = "1";

		// giftshopcatalog_green_preview_1
		const giftshopcatalog_green_preview_1 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green1");
		giftshopcatalog_green_preview_1.setOrigin(0, 0);
		giftshopcatalog_green_preview_1.name = "1";
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_1);

		// giftshopcatalog_green_preview_2
		const giftshopcatalog_green_preview_2 = this.add.image(795, 329, "giftcatalog", "giftcatalog/green2");
		giftshopcatalog_green_preview_2.setOrigin(0, 0);
		giftshopcatalog_green_preview_2.name = "2";
		giftshopcatalog_green_preview_2.visible = false;
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_2);

		// giftshopcatalog_green_preview_3
		const giftshopcatalog_green_preview_3 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green3");
		giftshopcatalog_green_preview_3.setOrigin(0, 0);
		giftshopcatalog_green_preview_3.name = "3";
		giftshopcatalog_green_preview_3.visible = false;
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_3);

		// giftshopcatalog_green_preview_4
		const giftshopcatalog_green_preview_4 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green4");
		giftshopcatalog_green_preview_4.setOrigin(0, 0);
		giftshopcatalog_green_preview_4.name = "4";
		giftshopcatalog_green_preview_4.visible = false;
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_4);

		// giftshopcatalog_green_preview_5
		const giftshopcatalog_green_preview_5 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green5");
		giftshopcatalog_green_preview_5.setOrigin(0, 0);
		giftshopcatalog_green_preview_5.name = "5";
		giftshopcatalog_green_preview_5.visible = false;
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_5);

		// giftshopcatalog_green_preview_6
		const giftshopcatalog_green_preview_6 = this.add.image(795, 344, "giftcatalog", "giftcatalog/green6");
		giftshopcatalog_green_preview_6.setOrigin(0, 0);
		giftshopcatalog_green_preview_6.name = "6";
		giftshopcatalog_green_preview_6.visible = false;
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_6);

		// giftshopcatalog_green_preview_7
		const giftshopcatalog_green_preview_7 = this.add.image(795, 327, "giftcatalog", "giftcatalog/green7");
		giftshopcatalog_green_preview_7.setOrigin(0, 0);
		giftshopcatalog_green_preview_7.name = "7";
		giftshopcatalog_green_preview_7.visible = false;
		giftshopcatalog_green_previews.add(giftshopcatalog_green_preview_7);

		// giftshopcatalog_page_4_preview_1_button
		const giftshopcatalog_page_4_preview_1_button = this.add.zone(1345.5, 617.5, 127, 111);
		giftshopcatalog_page_4_preview_1_button.visible = false;

		// giftshopcatalog_page_4_preview_2_button
		const giftshopcatalog_page_4_preview_2_button = this.add.zone(1166.5, 617.5, 127, 111);
		giftshopcatalog_page_4_preview_2_button.visible = false;

		// giftshopcatalog_page_4_preview_3_button
		const giftshopcatalog_page_4_preview_3_button = this.add.zone(1337.5, 173, 127, 108);
		giftshopcatalog_page_4_preview_3_button.visible = false;

		// giftshopcatalog_page_4_preview_4_button
		const giftshopcatalog_page_4_preview_4_button = this.add.zone(1337.5, 392.5, 127, 111);
		giftshopcatalog_page_4_preview_4_button.visible = false;

		// giftshopcatalog_page_4_preview_5_button
		const giftshopcatalog_page_4_preview_5_button = this.add.zone(1166.5, 392.5, 127, 111);
		giftshopcatalog_page_4_preview_5_button.visible = false;

		// giftshopcatalog_page_4_preview_6_button
		const giftshopcatalog_page_4_preview_6_button = this.add.zone(1002, 177, 126, 108);
		giftshopcatalog_page_4_preview_6_button.visible = false;

		// giftshopcatalog_page_4_preview_7_button
		const giftshopcatalog_page_4_preview_7_button = this.add.zone(1170.5, 181, 127, 108);
		giftshopcatalog_page_4_preview_7_button.visible = false;

		// giftshopcatalog_page_4_item_210_buy_button
		const giftshopcatalog_page_4_item_210_buy_button = this.add.zone(1002.5, 283.5, 127, 43);
		giftshopcatalog_page_4_item_210_buy_button.visible = false;

		// giftshopcatalog_page_4_item_1539_buy_button
		const giftshopcatalog_page_4_item_1539_buy_button = this.add.zone(1173.5, 283.5, 127, 43);
		giftshopcatalog_page_4_item_1539_buy_button.visible = false;

		// giftshopcatalog_page_4_item_717_buy_button
		const giftshopcatalog_page_4_item_717_buy_button = this.add.zone(1346, 283.5, 128, 43);
		giftshopcatalog_page_4_item_717_buy_button.visible = false;

		// giftshopcatalog_page_4_item_3154_buy_button
		const giftshopcatalog_page_4_item_3154_buy_button = this.add.zone(1173.5, 491.5, 127, 43);
		giftshopcatalog_page_4_item_3154_buy_button.visible = false;

		// giftshopcatalog_page_4_item_713_buy_button
		const giftshopcatalog_page_4_item_713_buy_button = this.add.zone(1346, 491.5, 128, 43);
		giftshopcatalog_page_4_item_713_buy_button.visible = false;

		// giftshopcatalog_page_4_item_653_buy_button
		const giftshopcatalog_page_4_item_653_buy_button = this.add.zone(1173.5, 723.5, 127, 43);
		giftshopcatalog_page_4_item_653_buy_button.visible = false;

		// giftshopcatalog_page_4_item_203_buy_button
		const giftshopcatalog_page_4_item_203_buy_button = this.add.zone(1346, 723.5, 128, 43);
		giftshopcatalog_page_4_item_203_buy_button.visible = false;

		// giftshopcatalog_page_5
		const giftshopcatalog_page_5 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page5");
		giftshopcatalog_page_5.setOrigin(0, 0);
		giftshopcatalog_page_5.visible = false;

		// giftshopcatalog_page_5_item_21020_buy_button
		const giftshopcatalog_page_5_item_21020_buy_button = this.add.zone(259.5, 374, 159, 48);
		giftshopcatalog_page_5_item_21020_buy_button.visible = false;

		// giftshopcatalog_page_5_item_24303_buy_button
		const giftshopcatalog_page_5_item_24303_buy_button = this.add.zone(259.5, 752, 159, 48);
		giftshopcatalog_page_5_item_24303_buy_button.visible = false;

		// giftshopcatalog_page_5_item_5527_buy_button
		const giftshopcatalog_page_5_item_5527_buy_button = this.add.zone(556.5, 567, 159, 48);
		giftshopcatalog_page_5_item_5527_buy_button.visible = false;

		// giftshopcatalog_page_5_secret_button
		const giftshopcatalog_page_5_secret_button = this.add.zone(551, 421.5, 100, 105);
		giftshopcatalog_page_5_secret_button.visible = false;

		// giftshopcatalog_page_6
		const giftshopcatalog_page_6 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page6");
		giftshopcatalog_page_6.setOrigin(0, 0);
		giftshopcatalog_page_6.visible = false;

		// giftshopcatalog_page_6_item_21016_buy_button
		const giftshopcatalog_page_6_item_21016_buy_button = this.add.zone(991.5, 386, 159, 48);
		giftshopcatalog_page_6_item_21016_buy_button.visible = false;

		// giftshopcatalog_page_6_item_24300_buy_button
		const giftshopcatalog_page_6_item_24300_buy_button = this.add.zone(991.5, 744, 159, 48);
		giftshopcatalog_page_6_item_24300_buy_button.visible = false;

		// giftshopcatalog_page_6_item_5528_buy_button
		const giftshopcatalog_page_6_item_5528_buy_button = this.add.zone(1308.5, 551, 159, 48);
		giftshopcatalog_page_6_item_5528_buy_button.visible = false;

		// giftshopcatalog_page_6_secret_button
		const giftshopcatalog_page_6_secret_button = this.add.zone(1368.5, 96.5, 101, 105);
		giftshopcatalog_page_6_secret_button.visible = false;

		// giftshopcatalog_page_7
		const giftshopcatalog_page_7 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page7");
		giftshopcatalog_page_7.setOrigin(0, 0);
		giftshopcatalog_page_7.visible = false;

		// giftshopcatalog_page_7_item_21019_buy_button
		const giftshopcatalog_page_7_item_21019_buy_button = this.add.zone(258.5, 376, 159, 48);
		giftshopcatalog_page_7_item_21019_buy_button.visible = false;

		// giftshopcatalog_page_7_item_24304_buy_button
		const giftshopcatalog_page_7_item_24304_buy_button = this.add.zone(258.5, 736, 159, 48);
		giftshopcatalog_page_7_item_24304_buy_button.visible = false;

		// giftshopcatalog_page_7_item_6262_buy_button
		const giftshopcatalog_page_7_item_6262_buy_button = this.add.zone(547.5, 526, 159, 48);
		giftshopcatalog_page_7_item_6262_buy_button.visible = false;

		// giftshopcatalog_page_7_item_5526_buy_button
		const giftshopcatalog_page_7_item_5526_buy_button = this.add.zone(1256.5, 435, 159, 48);
		giftshopcatalog_page_7_item_5526_buy_button.visible = false;

		// giftshopcatalog_page_7_item_6261_buy_button
		const giftshopcatalog_page_7_item_6261_buy_button = this.add.zone(1256.5, 681, 159, 48);
		giftshopcatalog_page_7_item_6261_buy_button.visible = false;

		// giftshopcatalog_page_7_item_21017_buy_button
		const giftshopcatalog_page_7_item_21017_buy_button = this.add.zone(995.5, 394, 159, 48);
		giftshopcatalog_page_7_item_21017_buy_button.visible = false;

		// giftshopcatalog_page_7_item_24302_buy_button
		const giftshopcatalog_page_7_item_24302_buy_button = this.add.zone(995.5, 737.5, 159, 47);
		giftshopcatalog_page_7_item_24302_buy_button.visible = false;

		// giftshopcatalog_page_7_secret_button
		const giftshopcatalog_page_7_secret_button = this.add.zone(1014.5, 827.5, 101, 105);
		giftshopcatalog_page_7_secret_button.visible = false;

		// giftshopcatalog_page_8
		const giftshopcatalog_page_8 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page8");
		giftshopcatalog_page_8.setOrigin(0, 0);
		giftshopcatalog_page_8.visible = false;

		// giftshopcatalog_page_8_item_24044_buy_button
		const giftshopcatalog_page_8_item_24044_buy_button = this.add.zone(242.5, 760, 159, 48);
		giftshopcatalog_page_8_item_24044_buy_button.visible = false;

		// giftshopcatalog_page_8_item_1786_buy_button
		const giftshopcatalog_page_8_item_1786_buy_button = this.add.zone(242.5, 430, 159, 48);
		giftshopcatalog_page_8_item_1786_buy_button.visible = false;

		// giftshopcatalog_page_8_item_376_buy_button
		const giftshopcatalog_page_8_item_376_buy_button = this.add.zone(563.5, 574, 159, 48);
		giftshopcatalog_page_8_item_376_buy_button.visible = false;

		// giftshopcatalog_page_8_item_5205_buy_button
		const giftshopcatalog_page_8_item_5205_buy_button = this.add.zone(553.5, 818, 159, 48);
		giftshopcatalog_page_8_item_5205_buy_button.visible = false;

		// giftshopcatalog_page_8_item_2075_buy_button
		const giftshopcatalog_page_8_item_2075_buy_button = this.add.zone(559.5, 344, 159, 48);
		giftshopcatalog_page_8_item_2075_buy_button.visible = false;

		// giftshopcatalog_page_8_item_4914_buy_button
		const giftshopcatalog_page_8_item_4914_buy_button = this.add.zone(1293.5, 771, 159, 48);
		giftshopcatalog_page_8_item_4914_buy_button.visible = false;

		// giftshopcatalog_page_8_item_3217_buy_button
		const giftshopcatalog_page_8_item_3217_buy_button = this.add.zone(977.5, 818, 159, 48);
		giftshopcatalog_page_8_item_3217_buy_button.visible = false;

		// giftshopcatalog_page_8_item_6150_buy_button
		const giftshopcatalog_page_8_item_6150_buy_button = this.add.zone(977.5, 548, 159, 48);
		giftshopcatalog_page_8_item_6150_buy_button.visible = false;

		// giftshopcatalog_page_8_item_2125_buy_button
		const giftshopcatalog_page_8_item_2125_buy_button = this.add.zone(977.5, 322, 159, 48);
		giftshopcatalog_page_8_item_2125_buy_button.visible = false;

		// giftshopcatalog_page_8_item_1836_buy_button
		const giftshopcatalog_page_8_item_1836_buy_button = this.add.zone(1293.5, 448, 159, 48);
		giftshopcatalog_page_8_item_1836_buy_button.visible = false;

		// giftshopcatalog_page_8_secret_12_button
		const giftshopcatalog_page_8_secret_12_button = this.add.zone(242, 285, 100, 104);
		giftshopcatalog_page_8_secret_12_button.visible = false;

		// giftshopcatalog_page_8_secret_13_button
		const giftshopcatalog_page_8_secret_13_button = this.add.zone(1428.5, 333, 101, 104);
		giftshopcatalog_page_8_secret_13_button.visible = false;

		// giftshopcatalog_page_9
		const giftshopcatalog_page_9 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page9");
		giftshopcatalog_page_9.setOrigin(0, 0);
		giftshopcatalog_page_9.visible = false;

		// giftshopcatalog_page_9_item_1139_buy_button
		const giftshopcatalog_page_9_item_1139_buy_button = this.add.zone(259.5, 305.5, 159, 47);
		giftshopcatalog_page_9_item_1139_buy_button.visible = false;

		// giftshopcatalog_page_9_item_4738_buy_button
		const giftshopcatalog_page_9_item_4738_buy_button = this.add.zone(259.5, 643, 159, 48);
		giftshopcatalog_page_9_item_4738_buy_button.visible = false;

		// giftshopcatalog_page_9_item_358_buy_button
		const giftshopcatalog_page_9_item_358_buy_button = this.add.zone(259.5, 846, 159, 48);
		giftshopcatalog_page_9_item_358_buy_button.visible = false;

		// giftshopcatalog_page_9_item_1497_buy_button
		const giftshopcatalog_page_9_item_1497_buy_button = this.add.zone(540.5, 329, 159, 48);
		giftshopcatalog_page_9_item_1497_buy_button.visible = false;

		// giftshopcatalog_page_9_item_4739_buy_button
		const giftshopcatalog_page_9_item_4739_buy_button = this.add.zone(550.5, 643, 159, 48);
		giftshopcatalog_page_9_item_4739_buy_button.visible = false;

		// giftshopcatalog_page_9_item_6208_buy_button
		const giftshopcatalog_page_9_item_6208_buy_button = this.add.zone(554.5, 846, 159, 48);
		giftshopcatalog_page_9_item_6208_buy_button.visible = false;

		// giftshopcatalog_page_10
		const giftshopcatalog_page_10 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page10");
		giftshopcatalog_page_10.setOrigin(0, 0);
		giftshopcatalog_page_10.visible = false;

		// giftshopcatalog_eyes_styles
		const giftshopcatalog_eyes_styles = this.add.container(0, 0);
		giftshopcatalog_eyes_styles.visible = false;
		giftshopcatalog_eyes_styles.colour = "1";

		// giftshopcatalog_eyes_style_1
		const giftshopcatalog_eyes_style_1 = this.add.image(785, 255, "giftcatalog", "giftcatalog/makeup1");
		giftshopcatalog_eyes_style_1.setOrigin(0, 0);
		giftshopcatalog_eyes_style_1.name = "1";
		giftshopcatalog_eyes_styles.add(giftshopcatalog_eyes_style_1);

		// giftshopcatalog_eyes_style_2
		const giftshopcatalog_eyes_style_2 = this.add.image(785, 141, "giftcatalog", "giftcatalog/makeup2");
		giftshopcatalog_eyes_style_2.setOrigin(0, 0);
		giftshopcatalog_eyes_style_2.name = "2";
		giftshopcatalog_eyes_style_2.visible = false;
		giftshopcatalog_eyes_styles.add(giftshopcatalog_eyes_style_2);

		// giftshopcatalog_eyes_style_3
		const giftshopcatalog_eyes_style_3 = this.add.image(785, 267, "giftcatalog", "giftcatalog/makeup3");
		giftshopcatalog_eyes_style_3.setOrigin(0, 0);
		giftshopcatalog_eyes_style_3.name = "3";
		giftshopcatalog_eyes_style_3.visible = false;
		giftshopcatalog_eyes_styles.add(giftshopcatalog_eyes_style_3);

		// giftshopcatalog_eyes_style_4
		const giftshopcatalog_eyes_style_4 = this.add.image(785, 267, "giftcatalog", "giftcatalog/makeup4");
		giftshopcatalog_eyes_style_4.setOrigin(0, 0);
		giftshopcatalog_eyes_style_4.name = "4";
		giftshopcatalog_eyes_style_4.visible = false;
		giftshopcatalog_eyes_styles.add(giftshopcatalog_eyes_style_4);

		// giftshopcatalog_page_10_eyes_style_1_button
		const giftshopcatalog_page_10_eyes_style_1_button = this.add.zone(1403, 305, 116, 108);
		giftshopcatalog_page_10_eyes_style_1_button.visible = false;

		// giftshopcatalog_page_10_eyes_style_2_button
		const giftshopcatalog_page_10_eyes_style_2_button = this.add.zone(1403, 194, 116, 108);
		giftshopcatalog_page_10_eyes_style_2_button.visible = false;

		// giftshopcatalog_page_10_eyes_style_3_button
		const giftshopcatalog_page_10_eyes_style_3_button = this.add.zone(1402, 418, 118, 108);
		giftshopcatalog_page_10_eyes_style_3_button.visible = false;

		// giftshopcatalog_page_10_eyes_style_4_button
		const giftshopcatalog_page_10_eyes_style_4_button = this.add.zone(1403, 529, 118, 108);
		giftshopcatalog_page_10_eyes_style_4_button.visible = false;

		// giftshopcatalog_page_10_eyes_buy_button
		const giftshopcatalog_page_10_eyes_buy_button = this.add.zone(908, 824, 168, 50);
		giftshopcatalog_page_10_eyes_buy_button.visible = false;

		// giftshopcatalog_page_10_item_4011_buy_button
		const giftshopcatalog_page_10_item_4011_buy_button = this.add.zone(231.5, 777, 159, 48);
		giftshopcatalog_page_10_item_4011_buy_button.visible = false;

		// giftshopcatalog_page_11
		const giftshopcatalog_page_11 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page11");
		giftshopcatalog_page_11.setOrigin(0, 0);
		giftshopcatalog_page_11.visible = false;

		// giftshopcatalog_hoodie_designs
		const giftshopcatalog_hoodie_designs = this.add.container(0, 0);
		giftshopcatalog_hoodie_designs.visible = false;
		giftshopcatalog_hoodie_designs.hoodieColour = 0;
		giftshopcatalog_hoodie_designs.hoodieDesign = 0;

		// giftshopcatalog_hoodie_0_0
		const giftshopcatalog_hoodie_0_0 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie1");
		giftshopcatalog_hoodie_0_0.setOrigin(0, 0);
		giftshopcatalog_hoodie_0_0.name = "0_0";
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_0_0);

		// giftshopcatalog_hoodie_0_1
		const giftshopcatalog_hoodie_0_1 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie2");
		giftshopcatalog_hoodie_0_1.setOrigin(0, 0);
		giftshopcatalog_hoodie_0_1.name = "0_1";
		giftshopcatalog_hoodie_0_1.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_0_1);

		// giftshopcatalog_hoodie_0_2
		const giftshopcatalog_hoodie_0_2 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie3");
		giftshopcatalog_hoodie_0_2.setOrigin(0, 0);
		giftshopcatalog_hoodie_0_2.name = "0_2";
		giftshopcatalog_hoodie_0_2.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_0_2);

		// giftshopcatalog_hoodie_0_3
		const giftshopcatalog_hoodie_0_3 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie4");
		giftshopcatalog_hoodie_0_3.setOrigin(0, 0);
		giftshopcatalog_hoodie_0_3.name = "0_3";
		giftshopcatalog_hoodie_0_3.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_0_3);

		// giftshopcatalog_hoodie_0_4
		const giftshopcatalog_hoodie_0_4 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie5");
		giftshopcatalog_hoodie_0_4.setOrigin(0, 0);
		giftshopcatalog_hoodie_0_4.name = "0_4";
		giftshopcatalog_hoodie_0_4.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_0_4);

		// giftshopcatalog_hoodie_1_0
		const giftshopcatalog_hoodie_1_0 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie6");
		giftshopcatalog_hoodie_1_0.setOrigin(0, 0);
		giftshopcatalog_hoodie_1_0.name = "1_0";
		giftshopcatalog_hoodie_1_0.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_1_0);

		// giftshopcatalog_hoodie_1_1
		const giftshopcatalog_hoodie_1_1 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie7");
		giftshopcatalog_hoodie_1_1.setOrigin(0, 0);
		giftshopcatalog_hoodie_1_1.name = "1_1";
		giftshopcatalog_hoodie_1_1.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_1_1);

		// giftshopcatalog_hoodie_1_2
		const giftshopcatalog_hoodie_1_2 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie8");
		giftshopcatalog_hoodie_1_2.setOrigin(0, 0);
		giftshopcatalog_hoodie_1_2.name = "1_2";
		giftshopcatalog_hoodie_1_2.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_1_2);

		// giftshopcatalog_hoodie_1_3
		const giftshopcatalog_hoodie_1_3 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie9");
		giftshopcatalog_hoodie_1_3.setOrigin(0, 0);
		giftshopcatalog_hoodie_1_3.name = "1_3";
		giftshopcatalog_hoodie_1_3.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_1_3);

		// giftshopcatalog_hoodie_1_4
		const giftshopcatalog_hoodie_1_4 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie10");
		giftshopcatalog_hoodie_1_4.setOrigin(0, 0);
		giftshopcatalog_hoodie_1_4.name = "1_4";
		giftshopcatalog_hoodie_1_4.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_1_4);

		// giftshopcatalog_hoodie_2_0
		const giftshopcatalog_hoodie_2_0 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie11");
		giftshopcatalog_hoodie_2_0.setOrigin(0, 0);
		giftshopcatalog_hoodie_2_0.name = "2_0";
		giftshopcatalog_hoodie_2_0.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_2_0);

		// giftshopcatalog_hoodie_2_1
		const giftshopcatalog_hoodie_2_1 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie12");
		giftshopcatalog_hoodie_2_1.setOrigin(0, 0);
		giftshopcatalog_hoodie_2_1.name = "2_1";
		giftshopcatalog_hoodie_2_1.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_2_1);

		// giftshopcatalog_hoodie_2_2
		const giftshopcatalog_hoodie_2_2 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie13");
		giftshopcatalog_hoodie_2_2.setOrigin(0, 0);
		giftshopcatalog_hoodie_2_2.name = "2_2";
		giftshopcatalog_hoodie_2_2.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_2_2);

		// giftshopcatalog_hoodie_2_3
		const giftshopcatalog_hoodie_2_3 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie14");
		giftshopcatalog_hoodie_2_3.setOrigin(0, 0);
		giftshopcatalog_hoodie_2_3.name = "2_3";
		giftshopcatalog_hoodie_2_3.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_2_3);

		// giftshopcatalog_hoodie_2_4
		const giftshopcatalog_hoodie_2_4 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie15");
		giftshopcatalog_hoodie_2_4.setOrigin(0, 0);
		giftshopcatalog_hoodie_2_4.name = "2_4";
		giftshopcatalog_hoodie_2_4.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_2_4);

		// giftshopcatalog_hoodie_3_0
		const giftshopcatalog_hoodie_3_0 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie16");
		giftshopcatalog_hoodie_3_0.setOrigin(0, 0);
		giftshopcatalog_hoodie_3_0.name = "3_0";
		giftshopcatalog_hoodie_3_0.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_3_0);

		// giftshopcatalog_hoodie_3_1
		const giftshopcatalog_hoodie_3_1 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie17");
		giftshopcatalog_hoodie_3_1.setOrigin(0, 0);
		giftshopcatalog_hoodie_3_1.name = "3_1";
		giftshopcatalog_hoodie_3_1.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_3_1);

		// giftshopcatalog_hoodie_3_2
		const giftshopcatalog_hoodie_3_2 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie18");
		giftshopcatalog_hoodie_3_2.setOrigin(0, 0);
		giftshopcatalog_hoodie_3_2.name = "3_2";
		giftshopcatalog_hoodie_3_2.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_3_2);

		// giftshopcatalog_hoodie_3_3
		const giftshopcatalog_hoodie_3_3 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie19");
		giftshopcatalog_hoodie_3_3.setOrigin(0, 0);
		giftshopcatalog_hoodie_3_3.name = "3_3";
		giftshopcatalog_hoodie_3_3.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_3_3);

		// giftshopcatalog_hoodie_3_4
		const giftshopcatalog_hoodie_3_4 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie20");
		giftshopcatalog_hoodie_3_4.setOrigin(0, 0);
		giftshopcatalog_hoodie_3_4.name = "3_4";
		giftshopcatalog_hoodie_3_4.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_3_4);

		// giftshopcatalog_hoodie_4_0
		const giftshopcatalog_hoodie_4_0 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie21");
		giftshopcatalog_hoodie_4_0.setOrigin(0, 0);
		giftshopcatalog_hoodie_4_0.name = "4_0";
		giftshopcatalog_hoodie_4_0.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_4_0);

		// giftshopcatalog_hoodie_4_1
		const giftshopcatalog_hoodie_4_1 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie22");
		giftshopcatalog_hoodie_4_1.setOrigin(0, 0);
		giftshopcatalog_hoodie_4_1.name = "4_1";
		giftshopcatalog_hoodie_4_1.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_4_1);

		// giftshopcatalog_hoodie_4_2
		const giftshopcatalog_hoodie_4_2 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie23");
		giftshopcatalog_hoodie_4_2.setOrigin(0, 0);
		giftshopcatalog_hoodie_4_2.name = "4_2";
		giftshopcatalog_hoodie_4_2.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_4_2);

		// giftshopcatalog_hoodie_4_3
		const giftshopcatalog_hoodie_4_3 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie24");
		giftshopcatalog_hoodie_4_3.setOrigin(0, 0);
		giftshopcatalog_hoodie_4_3.name = "4_3";
		giftshopcatalog_hoodie_4_3.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_4_3);

		// giftshopcatalog_hoodie_4_4
		const giftshopcatalog_hoodie_4_4 = this.add.image(895, 206, "giftcatalog", "giftcatalog/hoodie25");
		giftshopcatalog_hoodie_4_4.setOrigin(0, 0);
		giftshopcatalog_hoodie_4_4.name = "4_4";
		giftshopcatalog_hoodie_4_4.visible = false;
		giftshopcatalog_hoodie_designs.add(giftshopcatalog_hoodie_4_4);

		// giftshopcatalog_page_11_hoodie_colour_0_button
		const giftshopcatalog_page_11_hoodie_colour_0_button = this.add.zone(230, 303.5, 94, 95);
		giftshopcatalog_page_11_hoodie_colour_0_button.visible = false;

		// giftshopcatalog_page_11_hoodie_colour_1_button
		const giftshopcatalog_page_11_hoodie_colour_1_button = this.add.zone(321.5, 307.5, 95, 95);
		giftshopcatalog_page_11_hoodie_colour_1_button.visible = false;

		// giftshopcatalog_page_11_hoodie_colour_2_button
		const giftshopcatalog_page_11_hoodie_colour_2_button = this.add.zone(413.5, 311, 95, 94);
		giftshopcatalog_page_11_hoodie_colour_2_button.visible = false;

		// giftshopcatalog_page_11_hoodie_colour_3_button
		const giftshopcatalog_page_11_hoodie_colour_3_button = this.add.zone(506.5, 314.5, 95, 95);
		giftshopcatalog_page_11_hoodie_colour_3_button.visible = false;

		// giftshopcatalog_page_11_hoodie_colour_4_button
		const giftshopcatalog_page_11_hoodie_colour_4_button = this.add.zone(601, 318.5, 94, 95);
		giftshopcatalog_page_11_hoodie_colour_4_button.visible = false;

		// giftshopcatalog_page_11_hoodie_design_0_button
		const giftshopcatalog_page_11_hoodie_design_0_button = this.add.zone(232, 521.5, 156, 139);
		giftshopcatalog_page_11_hoodie_design_0_button.visible = false;

		// giftshopcatalog_page_11_hoodie_design_1_button
		const giftshopcatalog_page_11_hoodie_design_1_button = this.add.zone(320, 534.5, 114, 99);
		giftshopcatalog_page_11_hoodie_design_1_button.visible = false;

		// giftshopcatalog_page_11_hoodie_design_2_button
		const giftshopcatalog_page_11_hoodie_design_2_button = this.add.zone(432.5, 558, 155, 130);
		giftshopcatalog_page_11_hoodie_design_2_button.visible = false;

		// giftshopcatalog_page_11_hoodie_design_3_button
		const giftshopcatalog_page_11_hoodie_design_3_button = this.add.zone(500, 543.5, 100, 95);
		giftshopcatalog_page_11_hoodie_design_3_button.visible = false;

		// giftshopcatalog_page_11_hoodie_design_4_button
		const giftshopcatalog_page_11_hoodie_design_4_button = this.add.zone(654.5, 547, 221, 94);
		giftshopcatalog_page_11_hoodie_design_4_button.visible = false;

		// giftshopcatalog_page_11_hoodie_buy_button
		const giftshopcatalog_page_11_hoodie_buy_button = this.add.zone(1176, 266, 148, 90);
		giftshopcatalog_page_11_hoodie_buy_button.visible = false;

		// giftshopcatalog_page_11_secret_button
		const giftshopcatalog_page_11_secret_button = this.add.zone(827, 487, 100, 104);
		giftshopcatalog_page_11_secret_button.visible = false;

		// giftshopcatalog_page_12
		const giftshopcatalog_page_12 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page12");
		giftshopcatalog_page_12.setOrigin(0, 0);
		giftshopcatalog_page_12.visible = false;

		// giftshopcatalog_page_12_item_21002_buy_button
		const giftshopcatalog_page_12_item_21002_buy_button = this.add.zone(394.5, 396, 159, 48);
		giftshopcatalog_page_12_item_21002_buy_button.visible = false;

		// giftshopcatalog_page_12_item_24279_buy_button
		const giftshopcatalog_page_12_item_24279_buy_button = this.add.zone(393.5, 744, 159, 48);
		giftshopcatalog_page_12_item_24279_buy_button.visible = false;

		// giftshopcatalog_page_13
		const giftshopcatalog_page_13 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page13");
		giftshopcatalog_page_13.setOrigin(0, 0);
		giftshopcatalog_page_13.visible = false;

		// giftshopcatalog_page_13_item_24280_buy_button
		const giftshopcatalog_page_13_item_24280_buy_button = this.add.zone(1107.5, 764, 159, 48);
		giftshopcatalog_page_13_item_24280_buy_button.visible = false;

		// giftshopcatalog_page_13_item_1725_buy_button
		const giftshopcatalog_page_13_item_1725_buy_button = this.add.zone(1107.5, 418.5, 159, 47);
		giftshopcatalog_page_13_item_1725_buy_button.visible = false;

		// giftshopcatalog_page_13_secret_button
		const giftshopcatalog_page_13_secret_button = this.add.zone(398.5, 495, 101, 104);
		giftshopcatalog_page_13_secret_button.visible = false;

		// giftshopcatalog_page_14
		const giftshopcatalog_page_14 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page14");
		giftshopcatalog_page_14.setOrigin(0, 0);
		giftshopcatalog_page_14.visible = false;

		// giftshopcatalog_page_14_item_21007_buy_button
		const giftshopcatalog_page_14_item_21007_buy_button = this.add.zone(1308.5, 432, 159, 48);
		giftshopcatalog_page_14_item_21007_buy_button.visible = false;

		// giftshopcatalog_page_14_item_21006_buy_button
		const giftshopcatalog_page_14_item_21006_buy_button = this.add.zone(1131.5, 754, 159, 48);
		giftshopcatalog_page_14_item_21006_buy_button.visible = false;

		// giftshopcatalog_page_14_item_21008_buy_button
		const giftshopcatalog_page_14_item_21008_buy_button = this.add.zone(952.5, 432, 159, 48);
		giftshopcatalog_page_14_item_21008_buy_button.visible = false;

		// giftshopcatalog_page_14_item_24293_buy_button
		const giftshopcatalog_page_14_item_24293_buy_button = this.add.zone(387.5, 754, 159, 48);
		giftshopcatalog_page_14_item_24293_buy_button.visible = false;

		// giftshopcatalog_page_14_item_1722_buy_button
		const giftshopcatalog_page_14_item_1722_buy_button = this.add.zone(390.5, 432, 159, 48);
		giftshopcatalog_page_14_item_1722_buy_button.visible = false;

		// giftshopcatalog_page_15
		const giftshopcatalog_page_15 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page15");
		giftshopcatalog_page_15.setOrigin(0, 0);
		giftshopcatalog_page_15.visible = false;

		// giftshopcatalog_page_15_item_21004_buy_button
		const giftshopcatalog_page_15_item_21004_buy_button = this.add.zone(1308.5, 431, 159, 48);
		giftshopcatalog_page_15_item_21004_buy_button.visible = false;

		// giftshopcatalog_page_15_item_21003_buy_button
		const giftshopcatalog_page_15_item_21003_buy_button = this.add.zone(952.5, 431, 159, 48);
		giftshopcatalog_page_15_item_21003_buy_button.visible = false;

		// giftshopcatalog_page_15_item_21005_buy_button
		const giftshopcatalog_page_15_item_21005_buy_button = this.add.zone(1131.5, 755, 159, 48);
		giftshopcatalog_page_15_item_21005_buy_button.visible = false;

		// giftshopcatalog_page_15_item_24294_buy_button
		const giftshopcatalog_page_15_item_24294_buy_button = this.add.zone(387.5, 755, 159, 48);
		giftshopcatalog_page_15_item_24294_buy_button.visible = false;

		// giftshopcatalog_page_15_item_1721_buy_button
		const giftshopcatalog_page_15_item_1721_buy_button = this.add.zone(387.5, 431, 159, 48);
		giftshopcatalog_page_15_item_1721_buy_button.visible = false;

		// giftshopcatalog_page_16
		const giftshopcatalog_page_16 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page16");
		giftshopcatalog_page_16.setOrigin(0, 0);
		giftshopcatalog_page_16.visible = false;

		// giftshopcatalog_page_16_item_21009_buy_button
		const giftshopcatalog_page_16_item_21009_buy_button = this.add.zone(1097.5, 394, 159, 48);
		giftshopcatalog_page_16_item_21009_buy_button.visible = false;

		// giftshopcatalog_page_16_item_21010_buy_button
		const giftshopcatalog_page_16_item_21010_buy_button = this.add.zone(394.5, 394, 159, 48);
		giftshopcatalog_page_16_item_21010_buy_button.visible = false;

		// giftshopcatalog_page_16_item_24291_buy_button
		const giftshopcatalog_page_16_item_24291_buy_button = this.add.zone(393.5, 767, 159, 48);
		giftshopcatalog_page_16_item_24291_buy_button.visible = false;

		// giftshopcatalog_page_16_item_24292_buy_button
		const giftshopcatalog_page_16_item_24292_buy_button = this.add.zone(1103.5, 767, 159, 48);
		giftshopcatalog_page_16_item_24292_buy_button.visible = false;

		// giftshopcatalog_page_17
		const giftshopcatalog_page_17 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page17");
		giftshopcatalog_page_17.setOrigin(0, 0);
		giftshopcatalog_page_17.visible = false;

		// giftshopcatalog_page_17_item_24281_buy_button
		const giftshopcatalog_page_17_item_24281_buy_button = this.add.zone(186.5, 333, 159, 48);
		giftshopcatalog_page_17_item_24281_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24282_buy_button
		const giftshopcatalog_page_17_item_24282_buy_button = this.add.zone(591.5, 333, 159, 48);
		giftshopcatalog_page_17_item_24282_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24283_buy_button
		const giftshopcatalog_page_17_item_24283_buy_button = this.add.zone(908.5, 333, 159, 48);
		giftshopcatalog_page_17_item_24283_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24284_buy_button
		const giftshopcatalog_page_17_item_24284_buy_button = this.add.zone(1335.5, 333, 159, 48);
		giftshopcatalog_page_17_item_24284_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24285_buy_button
		const giftshopcatalog_page_17_item_24285_buy_button = this.add.zone(1123.5, 589.5, 159, 47);
		giftshopcatalog_page_17_item_24285_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24286_buy_button
		const giftshopcatalog_page_17_item_24286_buy_button = this.add.zone(186.5, 824, 159, 48);
		giftshopcatalog_page_17_item_24286_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24287_buy_button
		const giftshopcatalog_page_17_item_24287_buy_button = this.add.zone(591.5, 824, 159, 48);
		giftshopcatalog_page_17_item_24287_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24288_buy_button
		const giftshopcatalog_page_17_item_24288_buy_button = this.add.zone(388.5, 589.5, 159, 47);
		giftshopcatalog_page_17_item_24288_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24289_buy_button
		const giftshopcatalog_page_17_item_24289_buy_button = this.add.zone(908.5, 824, 159, 48);
		giftshopcatalog_page_17_item_24289_buy_button.visible = false;

		// giftshopcatalog_page_17_item_24290_buy_button
		const giftshopcatalog_page_17_item_24290_buy_button = this.add.zone(1335.5, 824, 159, 48);
		giftshopcatalog_page_17_item_24290_buy_button.visible = false;

		// giftshopcatalog_page_18
		const giftshopcatalog_page_18 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page18");
		giftshopcatalog_page_18.setOrigin(0, 0);
		giftshopcatalog_page_18.visible = false;

		// giftshopcatalog_page_18_item_1239_buy_button
		const giftshopcatalog_page_18_item_1239_buy_button = this.add.zone(269.5, 427.5, 161, 49);
		giftshopcatalog_page_18_item_1239_buy_button.visible = false;

		// giftshopcatalog_page_18_item_1759_buy_button
		const giftshopcatalog_page_18_item_1759_buy_button = this.add.zone(956.5, 427.5, 161, 49);
		giftshopcatalog_page_18_item_1759_buy_button.visible = false;

		// giftshopcatalog_page_18_item_1259_buy_button
		const giftshopcatalog_page_18_item_1259_buy_button = this.add.zone(1249.5, 427.5, 161, 49);
		giftshopcatalog_page_18_item_1259_buy_button.visible = false;

		// giftshopcatalog_page_18_item_5229_buy_button
		const giftshopcatalog_page_18_item_5229_buy_button = this.add.zone(542.5, 427.5, 161, 49);
		giftshopcatalog_page_18_item_5229_buy_button.visible = false;

		// giftshopcatalog_page_18_item_5197_buy_button
		const giftshopcatalog_page_18_item_5197_buy_button = this.add.zone(269.5, 720.5, 161, 49);
		giftshopcatalog_page_18_item_5197_buy_button.visible = false;

		// giftshopcatalog_page_18_item_5110_buy_button
		const giftshopcatalog_page_18_item_5110_buy_button = this.add.zone(542.5, 720.5, 161, 49);
		giftshopcatalog_page_18_item_5110_buy_button.visible = false;

		// giftshopcatalog_page_18_item_6171_buy_button
		const giftshopcatalog_page_18_item_6171_buy_button = this.add.zone(956.5, 720.5, 161, 49);
		giftshopcatalog_page_18_item_6171_buy_button.visible = false;

		// giftshopcatalog_page_18_item_6204_buy_button
		const giftshopcatalog_page_18_item_6204_buy_button = this.add.zone(1249.5, 720.5, 161, 49);
		giftshopcatalog_page_18_item_6204_buy_button.visible = false;

		// giftshopcatalog_page_19
		const giftshopcatalog_page_19 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page19");
		giftshopcatalog_page_19.setOrigin(0, 0);
		giftshopcatalog_page_19.visible = false;

		// giftshopcatalog_page_19_item_1774_buy_button
		const giftshopcatalog_page_19_item_1774_buy_button = this.add.zone(151.5, 425, 159, 48);
		giftshopcatalog_page_19_item_1774_buy_button.visible = false;

		// giftshopcatalog_page_19_item_1775_buy_button
		const giftshopcatalog_page_19_item_1775_buy_button = this.add.zone(351.5, 425, 159, 48);
		giftshopcatalog_page_19_item_1775_buy_button.visible = false;

		// giftshopcatalog_page_19_item_1782_buy_button
		const giftshopcatalog_page_19_item_1782_buy_button = this.add.zone(611.5, 425, 159, 48);
		giftshopcatalog_page_19_item_1782_buy_button.visible = false;

		// giftshopcatalog_page_19_item_24036_buy_button
		const giftshopcatalog_page_19_item_24036_buy_button = this.add.zone(240.5, 789, 159, 48);
		giftshopcatalog_page_19_item_24036_buy_button.visible = false;

		// giftshopcatalog_page_19_item_24039_buy_button
		const giftshopcatalog_page_19_item_24039_buy_button = this.add.zone(611.5, 789, 159, 48);
		giftshopcatalog_page_19_item_24039_buy_button.visible = false;

		// giftshopcatalog_page_19_secret_button
		const giftshopcatalog_page_19_secret_button = this.add.zone(1192, 218, 98, 104);
		giftshopcatalog_page_19_secret_button.visible = false;

		// giftshopcatalog_page_20
		const giftshopcatalog_page_20 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page20");
		giftshopcatalog_page_20.setOrigin(0, 0);
		giftshopcatalog_page_20.visible = false;

		// giftshopcatalog_page_20_item_1083_buy_button
		const giftshopcatalog_page_20_item_1083_buy_button = this.add.zone(271.5, 399.5, 159, 47);
		giftshopcatalog_page_20_item_1083_buy_button.visible = false;

		// giftshopcatalog_page_20_item_1776_buy_button
		const giftshopcatalog_page_20_item_1776_buy_button = this.add.zone(968.5, 399.5, 159, 47);
		giftshopcatalog_page_20_item_1776_buy_button.visible = false;

		// giftshopcatalog_page_20_item_4119_buy_button
		const giftshopcatalog_page_20_item_4119_buy_button = this.add.zone(271.5, 762, 159, 48);
		giftshopcatalog_page_20_item_4119_buy_button.visible = false;

		// giftshopcatalog_page_20_item_6035_buy_button
		const giftshopcatalog_page_20_item_6035_buy_button = this.add.zone(583.5, 762, 159, 48);
		giftshopcatalog_page_20_item_6035_buy_button.visible = false;

		// giftshopcatalog_page_20_item_5423_buy_button
		const giftshopcatalog_page_20_item_5423_buy_button = this.add.zone(583.5, 399.5, 159, 47);
		giftshopcatalog_page_20_item_5423_buy_button.visible = false;

		// giftshopcatalog_page_20_item_6260_buy_button
		const giftshopcatalog_page_20_item_6260_buy_button = this.add.zone(974.5, 762, 159, 48);
		giftshopcatalog_page_20_item_6260_buy_button.visible = false;

		// giftshopcatalog_page_20_item_4660_buy_button
		const giftshopcatalog_page_20_item_4660_buy_button = this.add.zone(1256.5, 399.5, 159, 47);
		giftshopcatalog_page_20_item_4660_buy_button.visible = false;

		// giftshopcatalog_page_20_item_24299_buy_button
		const giftshopcatalog_page_20_item_24299_buy_button = this.add.zone(1256.5, 762, 159, 48);
		giftshopcatalog_page_20_item_24299_buy_button.visible = false;

		// giftshopcatalog_page_21
		const giftshopcatalog_page_21 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page21");
		giftshopcatalog_page_21.setOrigin(0, 0);
		giftshopcatalog_page_21.visible = false;

		// giftshopcatalog_page_21_item_1154_buy_button
		const giftshopcatalog_page_21_item_1154_buy_button = this.add.zone(1264.5, 318, 159, 48);
		giftshopcatalog_page_21_item_1154_buy_button.visible = false;

		// giftshopcatalog_page_21_item_1157_buy_button
		const giftshopcatalog_page_21_item_1157_buy_button = this.add.zone(971.5, 425, 159, 48);
		giftshopcatalog_page_21_item_1157_buy_button.visible = false;

		// giftshopcatalog_page_21_item_4231_buy_button
		const giftshopcatalog_page_21_item_4231_buy_button = this.add.zone(965.5, 783, 159, 48);
		giftshopcatalog_page_21_item_4231_buy_button.visible = false;

		// giftshopcatalog_page_21_item_6216_buy_button
		const giftshopcatalog_page_21_item_6216_buy_button = this.add.zone(1264.5, 867, 159, 48);
		giftshopcatalog_page_21_item_6216_buy_button.visible = false;

		// giftshopcatalog_page_21_item_24040_buy_button
		const giftshopcatalog_page_21_item_24040_buy_button = this.add.zone(1269.5, 650, 159, 48);
		giftshopcatalog_page_21_item_24040_buy_button.visible = false;

		// giftshopcatalog_page_21_secret_button
		const giftshopcatalog_page_21_secret_button = this.add.zone(672.5, 615.5, 101, 107);
		giftshopcatalog_page_21_secret_button.visible = false;

		// giftshopcatalog_page_22
		const giftshopcatalog_page_22 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page22");
		giftshopcatalog_page_22.setOrigin(0, 0);
		giftshopcatalog_page_22.visible = false;

		// giftshopcatalog_page_22_item_1153_buy_button
		const giftshopcatalog_page_22_item_1153_buy_button = this.add.zone(1135.5, 399, 159, 48);
		giftshopcatalog_page_22_item_1153_buy_button.visible = false;

		// giftshopcatalog_page_22_item_4388_buy_button
		const giftshopcatalog_page_22_item_4388_buy_button = this.add.zone(1284.5, 737, 159, 48);
		giftshopcatalog_page_22_item_4388_buy_button.visible = false;

		// giftshopcatalog_page_22_item_4228_buy_button
		const giftshopcatalog_page_22_item_4228_buy_button = this.add.zone(957.5, 739, 159, 48);
		giftshopcatalog_page_22_item_4228_buy_button.visible = false;

		// giftshopcatalog_page_22_item_5109_buy_button
		const giftshopcatalog_page_22_item_5109_buy_button = this.add.zone(268.5, 400.5, 159, 47);
		giftshopcatalog_page_22_item_5109_buy_button.visible = false;

		// giftshopcatalog_page_22_item_5108_buy_button
		const giftshopcatalog_page_22_item_5108_buy_button = this.add.zone(479.5, 739, 159, 48);
		giftshopcatalog_page_22_item_5108_buy_button.visible = false;

		// giftshopcatalog_page_22_secret_button
		const giftshopcatalog_page_22_secret_button = this.add.zone(220.5, 841.5, 103, 105);
		giftshopcatalog_page_22_secret_button.visible = false;

		// giftshopcatalog_page_23
		const giftshopcatalog_page_23 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page23");
		giftshopcatalog_page_23.setOrigin(0, 0);
		giftshopcatalog_page_23.visible = false;

		// giftshopcatalog_page_23_item_1420_buy_button
		const giftshopcatalog_page_23_item_1420_buy_button = this.add.zone(379.5, 437.5, 159, 47);
		giftshopcatalog_page_23_item_1420_buy_button.visible = false;

		// giftshopcatalog_page_23_item_4634_buy_button
		const giftshopcatalog_page_23_item_4634_buy_button = this.add.zone(379.5, 756, 159, 48);
		giftshopcatalog_page_23_item_4634_buy_button.visible = false;

		// giftshopcatalog_page_23_item_1417_buy_button
		const giftshopcatalog_page_23_item_1417_buy_button = this.add.zone(975.5, 411, 159, 48);
		giftshopcatalog_page_23_item_1417_buy_button.visible = false;

		// giftshopcatalog_page_23_item_2065_buy_button
		const giftshopcatalog_page_23_item_2065_buy_button = this.add.zone(1299.5, 411, 159, 48);
		giftshopcatalog_page_23_item_2065_buy_button.visible = false;

		// giftshopcatalog_page_23_item_4630_buy_button
		const giftshopcatalog_page_23_item_4630_buy_button = this.add.zone(975.5, 786, 159, 48);
		giftshopcatalog_page_23_item_4630_buy_button.visible = false;

		// giftshopcatalog_page_23_item_3125_buy_button
		const giftshopcatalog_page_23_item_3125_buy_button = this.add.zone(1301.5, 776, 159, 48);
		giftshopcatalog_page_23_item_3125_buy_button.visible = false;

		// giftshopcatalog_page_24
		const giftshopcatalog_page_24 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page24");
		giftshopcatalog_page_24.setOrigin(0, 0);
		giftshopcatalog_page_24.visible = false;

		// giftshopcatalog_page_24_item_1418_buy_button
		const giftshopcatalog_page_24_item_1418_buy_button = this.add.zone(272.5, 409, 159, 48);
		giftshopcatalog_page_24_item_1418_buy_button.visible = false;

		// giftshopcatalog_page_24_item_4631_buy_button
		const giftshopcatalog_page_24_item_4631_buy_button = this.add.zone(272.5, 768, 159, 48);
		giftshopcatalog_page_24_item_4631_buy_button.visible = false;

		// giftshopcatalog_page_24_item_5155_buy_button
		const giftshopcatalog_page_24_item_5155_buy_button = this.add.zone(556.5, 609, 159, 48);
		giftshopcatalog_page_24_item_5155_buy_button.visible = false;

		// giftshopcatalog_page_24_item_1416_buy_button
		const giftshopcatalog_page_24_item_1416_buy_button = this.add.zone(992.5, 409, 159, 48);
		giftshopcatalog_page_24_item_1416_buy_button.visible = false;

		// giftshopcatalog_page_24_item_4628_buy_button
		const giftshopcatalog_page_24_item_4628_buy_button = this.add.zone(992.5, 768, 159, 48);
		giftshopcatalog_page_24_item_4628_buy_button.visible = false;

		// giftshopcatalog_page_24_item_5154_buy_button
		const giftshopcatalog_page_24_item_5154_buy_button = this.add.zone(1277.5, 609, 159, 48);
		giftshopcatalog_page_24_item_5154_buy_button.visible = false;

		// giftshopcatalog_page_25
		const giftshopcatalog_page_25 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page25");
		giftshopcatalog_page_25.setOrigin(0, 0);
		giftshopcatalog_page_25.visible = false;

		// giftshopcatalog_page_25_item_4632_buy_button
		const giftshopcatalog_page_25_item_4632_buy_button = this.add.zone(372.5, 750, 159, 48);
		giftshopcatalog_page_25_item_4632_buy_button.visible = false;

		// giftshopcatalog_page_25_item_1419_buy_button
		const giftshopcatalog_page_25_item_1419_buy_button = this.add.zone(372.5, 383, 159, 48);
		giftshopcatalog_page_25_item_1419_buy_button.visible = false;

		// giftshopcatalog_page_25_item_2066_buy_button
		const giftshopcatalog_page_25_item_2066_buy_button = this.add.zone(1127.5, 383, 159, 48);
		giftshopcatalog_page_25_item_2066_buy_button.visible = false;

		// giftshopcatalog_page_25_item_4633_buy_button
		const giftshopcatalog_page_25_item_4633_buy_button = this.add.zone(1128.5, 750, 159, 48);
		giftshopcatalog_page_25_item_4633_buy_button.visible = false;

		// giftshopcatalog_page_26
		const giftshopcatalog_page_26 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page26");
		giftshopcatalog_page_26.setOrigin(0, 0);
		giftshopcatalog_page_26.visible = false;

		// giftshopcatalog_page_26_item_1576_buy_button
		const giftshopcatalog_page_26_item_1576_buy_button = this.add.zone(373.5, 410, 159, 48);
		giftshopcatalog_page_26_item_1576_buy_button.visible = false;

		// giftshopcatalog_page_26_item_4830_buy_button
		const giftshopcatalog_page_26_item_4830_buy_button = this.add.zone(374.5, 755, 159, 48);
		giftshopcatalog_page_26_item_4830_buy_button.visible = false;

		// giftshopcatalog_page_26_item_1578_buy_button
		const giftshopcatalog_page_26_item_1578_buy_button = this.add.zone(1114.5, 410, 159, 48);
		giftshopcatalog_page_26_item_1578_buy_button.visible = false;

		// giftshopcatalog_page_26_item_4832_buy_button
		const giftshopcatalog_page_26_item_4832_buy_button = this.add.zone(1126.5, 755, 159, 48);
		giftshopcatalog_page_26_item_4832_buy_button.visible = false;

		// giftshopcatalog_page_27
		const giftshopcatalog_page_27 = this.add.image(7, 0, "giftcatalog", "giftcatalog/page27");
		giftshopcatalog_page_27.setOrigin(0, 0);
		giftshopcatalog_page_27.visible = false;

		// giftshopcatalog_page_27_item_7188_buy_button
		const giftshopcatalog_page_27_item_7188_buy_button = this.add.zone(517.5, 124.5, 97, 97);
		giftshopcatalog_page_27_item_7188_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7148_buy_button
		const giftshopcatalog_page_27_item_7148_buy_button = this.add.zone(634.5, 256.5, 97, 97);
		giftshopcatalog_page_27_item_7148_buy_button.visible = false;

		// giftshopcatalog_page_27_item_514_buy_button
		const giftshopcatalog_page_27_item_514_buy_button = this.add.zone(150.5, 383.5, 97, 97);
		giftshopcatalog_page_27_item_514_buy_button.visible = false;

		// giftshopcatalog_page_27_item_533_buy_button
		const giftshopcatalog_page_27_item_533_buy_button = this.add.zone(273.5, 383.5, 97, 97);
		giftshopcatalog_page_27_item_533_buy_button.visible = false;

		// giftshopcatalog_page_27_item_502_buy_button
		const giftshopcatalog_page_27_item_502_buy_button = this.add.zone(395.5, 383.5, 97, 97);
		giftshopcatalog_page_27_item_502_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7096_buy_button
		const giftshopcatalog_page_27_item_7096_buy_button = this.add.zone(512.5, 383.5, 97, 97);
		giftshopcatalog_page_27_item_7096_buy_button.visible = false;

		// giftshopcatalog_page_27_item_504_buy_button
		const giftshopcatalog_page_27_item_504_buy_button = this.add.zone(634.5, 383.5, 97, 97);
		giftshopcatalog_page_27_item_504_buy_button.visible = false;

		// giftshopcatalog_page_27_item_538_buy_button
		const giftshopcatalog_page_27_item_538_buy_button = this.add.zone(154.5, 517.5, 97, 97);
		giftshopcatalog_page_27_item_538_buy_button.visible = false;

		// giftshopcatalog_page_27_item_529_buy_button
		const giftshopcatalog_page_27_item_529_buy_button = this.add.zone(274.5, 517.5, 97, 97);
		giftshopcatalog_page_27_item_529_buy_button.visible = false;

		// giftshopcatalog_page_27_item_505_buy_button
		const giftshopcatalog_page_27_item_505_buy_button = this.add.zone(396.5, 517.5, 97, 97);
		giftshopcatalog_page_27_item_505_buy_button.visible = false;

		// giftshopcatalog_page_27_item_500_buy_button
		const giftshopcatalog_page_27_item_500_buy_button = this.add.zone(512.5, 517.5, 97, 97);
		giftshopcatalog_page_27_item_500_buy_button.visible = false;

		// giftshopcatalog_page_27_item_535_buy_button
		const giftshopcatalog_page_27_item_535_buy_button = this.add.zone(634.5, 517.5, 97, 97);
		giftshopcatalog_page_27_item_535_buy_button.visible = false;

		// giftshopcatalog_page_27_item_525_buy_button
		const giftshopcatalog_page_27_item_525_buy_button = this.add.zone(151.5, 653.5, 97, 97);
		giftshopcatalog_page_27_item_525_buy_button.visible = false;

		// giftshopcatalog_page_27_item_506_buy_button
		const giftshopcatalog_page_27_item_506_buy_button = this.add.zone(277.5, 653.5, 97, 97);
		giftshopcatalog_page_27_item_506_buy_button.visible = false;

		// giftshopcatalog_page_27_item_536_buy_button
		const giftshopcatalog_page_27_item_536_buy_button = this.add.zone(396.5, 653.5, 97, 97);
		giftshopcatalog_page_27_item_536_buy_button.visible = false;

		// giftshopcatalog_page_27_item_540_buy_button
		const giftshopcatalog_page_27_item_540_buy_button = this.add.zone(513.5, 653.5, 97, 97);
		giftshopcatalog_page_27_item_540_buy_button.visible = false;

		// giftshopcatalog_page_27_item_507_buy_button
		const giftshopcatalog_page_27_item_507_buy_button = this.add.zone(634.5, 653.5, 97, 97);
		giftshopcatalog_page_27_item_507_buy_button.visible = false;

		// giftshopcatalog_page_27_item_542_buy_button
		const giftshopcatalog_page_27_item_542_buy_button = this.add.zone(152.5, 792.5, 97, 97);
		giftshopcatalog_page_27_item_542_buy_button.visible = false;

		// giftshopcatalog_page_27_item_546_buy_button
		const giftshopcatalog_page_27_item_546_buy_button = this.add.zone(274.5, 792.5, 97, 97);
		giftshopcatalog_page_27_item_546_buy_button.visible = false;

		// giftshopcatalog_page_27_item_548_buy_button
		const giftshopcatalog_page_27_item_548_buy_button = this.add.zone(396.5, 792.5, 97, 97);
		giftshopcatalog_page_27_item_548_buy_button.visible = false;

		// giftshopcatalog_page_27_item_530_buy_button
		const giftshopcatalog_page_27_item_530_buy_button = this.add.zone(512.5, 792.5, 97, 97);
		giftshopcatalog_page_27_item_530_buy_button.visible = false;

		// giftshopcatalog_page_27_item_508_buy_button
		const giftshopcatalog_page_27_item_508_buy_button = this.add.zone(634.5, 792.5, 97, 97);
		giftshopcatalog_page_27_item_508_buy_button.visible = false;

		// giftshopcatalog_page_27_item_521_buy_button
		const giftshopcatalog_page_27_item_521_buy_button = this.add.zone(1341.5, 116.5, 97, 97);
		giftshopcatalog_page_27_item_521_buy_button.visible = false;

		// giftshopcatalog_page_27_item_516_buy_button
		const giftshopcatalog_page_27_item_516_buy_button = this.add.zone(1223.5, 116.5, 97, 97);
		giftshopcatalog_page_27_item_516_buy_button.visible = false;

		// giftshopcatalog_page_27_item_544_buy_button
		const giftshopcatalog_page_27_item_544_buy_button = this.add.zone(1106.5, 116.5, 97, 97);
		giftshopcatalog_page_27_item_544_buy_button.visible = false;

		// giftshopcatalog_page_27_item_515_buy_button
		const giftshopcatalog_page_27_item_515_buy_button = this.add.zone(993.5, 116.5, 97, 97);
		giftshopcatalog_page_27_item_515_buy_button.visible = false;

		// giftshopcatalog_page_27_item_523_buy_button
		const giftshopcatalog_page_27_item_523_buy_button = this.add.zone(880.5, 116.5, 97, 97);
		giftshopcatalog_page_27_item_523_buy_button.visible = false;

		// giftshopcatalog_page_27_item_519_buy_button
		const giftshopcatalog_page_27_item_519_buy_button = this.add.zone(1341.5, 246.5, 97, 97);
		giftshopcatalog_page_27_item_519_buy_button.visible = false;

		// giftshopcatalog_page_27_item_541_buy_button
		const giftshopcatalog_page_27_item_541_buy_button = this.add.zone(1220.5, 246.5, 97, 97);
		giftshopcatalog_page_27_item_541_buy_button.visible = false;

		// giftshopcatalog_page_27_item_503_buy_button
		const giftshopcatalog_page_27_item_503_buy_button = this.add.zone(1109.5, 246.5, 97, 97);
		giftshopcatalog_page_27_item_503_buy_button.visible = false;

		// giftshopcatalog_page_27_item_510_buy_button
		const giftshopcatalog_page_27_item_510_buy_button = this.add.zone(993.5, 246.5, 97, 97);
		giftshopcatalog_page_27_item_510_buy_button.visible = false;

		// giftshopcatalog_page_27_item_509_buy_button
		const giftshopcatalog_page_27_item_509_buy_button = this.add.zone(881.5, 246.5, 97, 97);
		giftshopcatalog_page_27_item_509_buy_button.visible = false;

		// giftshopcatalog_page_27_item_545_buy_button
		const giftshopcatalog_page_27_item_545_buy_button = this.add.zone(880.5, 378.5, 97, 97);
		giftshopcatalog_page_27_item_545_buy_button.visible = false;

		// giftshopcatalog_page_27_item_531_buy_button
		const giftshopcatalog_page_27_item_531_buy_button = this.add.zone(994.5, 378.5, 97, 97);
		giftshopcatalog_page_27_item_531_buy_button.visible = false;

		// giftshopcatalog_page_27_item_527_buy_button
		const giftshopcatalog_page_27_item_527_buy_button = this.add.zone(1111.5, 378.5, 97, 97);
		giftshopcatalog_page_27_item_527_buy_button.visible = false;

		// giftshopcatalog_page_27_item_524_buy_button
		const giftshopcatalog_page_27_item_524_buy_button = this.add.zone(1223.5, 378.5, 97, 97);
		giftshopcatalog_page_27_item_524_buy_button.visible = false;

		// giftshopcatalog_page_27_item_501_buy_button
		const giftshopcatalog_page_27_item_501_buy_button = this.add.zone(1338.5, 378.5, 97, 97);
		giftshopcatalog_page_27_item_501_buy_button.visible = false;

		// giftshopcatalog_page_27_item_511_buy_button
		const giftshopcatalog_page_27_item_511_buy_button = this.add.zone(881.5, 513.5, 97, 97);
		giftshopcatalog_page_27_item_511_buy_button.visible = false;

		// giftshopcatalog_page_27_item_528_buy_button
		const giftshopcatalog_page_27_item_528_buy_button = this.add.zone(994.5, 513.5, 97, 97);
		giftshopcatalog_page_27_item_528_buy_button.visible = false;

		// giftshopcatalog_page_27_item_534_buy_button
		const giftshopcatalog_page_27_item_534_buy_button = this.add.zone(1111.5, 513.5, 97, 97);
		giftshopcatalog_page_27_item_534_buy_button.visible = false;

		// giftshopcatalog_page_27_item_512_buy_button
		const giftshopcatalog_page_27_item_512_buy_button = this.add.zone(1223.5, 513.5, 97, 97);
		giftshopcatalog_page_27_item_512_buy_button.visible = false;

		// giftshopcatalog_page_27_item_520_buy_button
		const giftshopcatalog_page_27_item_520_buy_button = this.add.zone(1341.5, 513.5, 97, 97);
		giftshopcatalog_page_27_item_520_buy_button.visible = false;

		// giftshopcatalog_page_27_item_547_buy_button
		const giftshopcatalog_page_27_item_547_buy_button = this.add.zone(1341.5, 651.5, 97, 97);
		giftshopcatalog_page_27_item_547_buy_button.visible = false;

		// giftshopcatalog_page_27_item_522_buy_button
		const giftshopcatalog_page_27_item_522_buy_button = this.add.zone(1223.5, 651.5, 97, 97);
		giftshopcatalog_page_27_item_522_buy_button.visible = false;

		// giftshopcatalog_page_27_item_543_buy_button
		const giftshopcatalog_page_27_item_543_buy_button = this.add.zone(1110.5, 651.5, 97, 97);
		giftshopcatalog_page_27_item_543_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7095_buy_button
		const giftshopcatalog_page_27_item_7095_buy_button = this.add.zone(992.5, 651.5, 97, 97);
		giftshopcatalog_page_27_item_7095_buy_button.visible = false;

		// giftshopcatalog_page_27_item_513_buy_button
		const giftshopcatalog_page_27_item_513_buy_button = this.add.zone(881.5, 651.5, 97, 97);
		giftshopcatalog_page_27_item_513_buy_button.visible = false;

		// giftshopcatalog_page_27_item_537_buy_button
		const giftshopcatalog_page_27_item_537_buy_button = this.add.zone(877.5, 787.5, 97, 97);
		giftshopcatalog_page_27_item_537_buy_button.visible = false;

		// giftshopcatalog_page_27_item_517_buy_button
		const giftshopcatalog_page_27_item_517_buy_button = this.add.zone(994.5, 787.5, 97, 97);
		giftshopcatalog_page_27_item_517_buy_button.visible = false;

		// giftshopcatalog_page_27_item_526_buy_button
		const giftshopcatalog_page_27_item_526_buy_button = this.add.zone(1111.5, 787.5, 97, 97);
		giftshopcatalog_page_27_item_526_buy_button.visible = false;

		// giftshopcatalog_page_27_item_518_buy_button
		const giftshopcatalog_page_27_item_518_buy_button = this.add.zone(1223.5, 787.5, 97, 97);
		giftshopcatalog_page_27_item_518_buy_button.visible = false;

		// giftshopcatalog_page_27_item_539_buy_button
		const giftshopcatalog_page_27_item_539_buy_button = this.add.zone(1338.5, 787.5, 97, 97);
		giftshopcatalog_page_27_item_539_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7182_buy_button
		const giftshopcatalog_page_27_item_7182_buy_button = this.add.zone(512.5, 256.5, 97, 97);
		giftshopcatalog_page_27_item_7182_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7183_buy_button
		const giftshopcatalog_page_27_item_7183_buy_button = this.add.zone(395.5, 254.5, 97, 97);
		giftshopcatalog_page_27_item_7183_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7184_buy_button
		const giftshopcatalog_page_27_item_7184_buy_button = this.add.zone(276.5, 256.5, 97, 97);
		giftshopcatalog_page_27_item_7184_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7185_buy_button
		const giftshopcatalog_page_27_item_7185_buy_button = this.add.zone(152.5, 253.5, 97, 97);
		giftshopcatalog_page_27_item_7185_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7187_buy_button
		const giftshopcatalog_page_27_item_7187_buy_button = this.add.zone(396.5, 124.5, 97, 97);
		giftshopcatalog_page_27_item_7187_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7186_buy_button
		const giftshopcatalog_page_27_item_7186_buy_button = this.add.zone(283.5, 124.5, 97, 97);
		giftshopcatalog_page_27_item_7186_buy_button.visible = false;

		// giftshopcatalog_page_27_item_7189_buy_button
		const giftshopcatalog_page_27_item_7189_buy_button = this.add.zone(638.5, 124.5, 97, 97);
		giftshopcatalog_page_27_item_7189_buy_button.visible = false;

		// giftshopcatalog_page_28
		const giftshopcatalog_page_28 = this.add.image(435, 3, "giftcatalog", "giftcatalog/page28");
		giftshopcatalog_page_28.setOrigin(0, 0);
		giftshopcatalog_page_28.visible = false;

		// giftshopcatalog_close_button_3
		const giftshopcatalog_close_button_3 = this.add.zone(1167.5, 29, 51, 52);
		giftshopcatalog_close_button_3.visible = false;

		// giftshopcatalog_previous_button_2
		const giftshopcatalog_previous_button_2 = this.add.zone(502, 810, 134, 224);
		giftshopcatalog_previous_button_2.visible = false;

		// giftshopcatalog_cover_coins
		const giftshopcatalog_cover_coins = this.add.image(446, 887, "giftcatalog", "giftcatalog/coins");
		giftshopcatalog_cover_coins.setOrigin(0, 0);

		// giftshopcatalog_cover_coins_text
		const giftshopcatalog_cover_coins_text = this.add.text(635, 935.6, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300"
		});
		giftshopcatalog_cover_coins_text.setOrigin(0.5, 0.5);

		// giftshopcatalog_coins
		const giftshopcatalog_coins = this.add.image(779, 887, "giftcatalog", "giftcatalog/coins");
		giftshopcatalog_coins.setOrigin(0, 0);
		giftshopcatalog_coins.visible = false;

		// giftshopcatalog_coins_text
		const giftshopcatalog_coins_text = this.add.text(968, 935.6, "Your Coins: " + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#663300"
		});
		giftshopcatalog_coins_text.setOrigin(0.5, 0.5);
		giftshopcatalog_coins_text.visible = false;

		// giftshopcatalog_secret_overlay
		const giftshopcatalog_secret_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		giftshopcatalog_secret_overlay.setOrigin(0, 0);
		giftshopcatalog_secret_overlay.visible = false;

		// giftshopcatalog_secret_2
		const giftshopcatalog_secret_2 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret2");
		giftshopcatalog_secret_2.setOrigin(0, 0);
		giftshopcatalog_secret_2.visible = false;

		// giftshopcatalog_secret_2_item_5132_buy_button
		const giftshopcatalog_secret_2_item_5132_buy_button = this.add.zone(775.5, 573, 159, 48);
		giftshopcatalog_secret_2_item_5132_buy_button.visible = false;

		// giftshopcatalog_secret_3
		const giftshopcatalog_secret_3 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret3");
		giftshopcatalog_secret_3.setOrigin(0, 0);
		giftshopcatalog_secret_3.visible = false;

		// giftshopcatalog_secret_3_item_5196_buy_button
		const giftshopcatalog_secret_3_item_5196_buy_button = this.add.zone(758.5, 564, 159, 48);
		giftshopcatalog_secret_3_item_5196_buy_button.visible = false;

		// giftshopcatalog_secret_4
		const giftshopcatalog_secret_4 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret4");
		giftshopcatalog_secret_4.setOrigin(0, 0);
		giftshopcatalog_secret_4.visible = false;

		// giftshopcatalog_secret_4_item_368_buy_button
		const giftshopcatalog_secret_4_item_368_buy_button = this.add.zone(760.5, 449, 159, 48);
		giftshopcatalog_secret_4_item_368_buy_button.visible = false;

		// giftshopcatalog_secret_5
		const giftshopcatalog_secret_5 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret5");
		giftshopcatalog_secret_5.setOrigin(0, 0);
		giftshopcatalog_secret_5.visible = false;

		// giftshopcatalog_secret_5_item_4638_buy_button
		const giftshopcatalog_secret_5_item_4638_buy_button = this.add.zone(763.5, 524, 159, 48);
		giftshopcatalog_secret_5_item_4638_buy_button.visible = false;

		// giftshopcatalog_secret_6
		const giftshopcatalog_secret_6 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret6");
		giftshopcatalog_secret_6.setOrigin(0, 0);
		giftshopcatalog_secret_6.visible = false;

		// giftshopcatalog_secret_6_item_3229_buy_button
		const giftshopcatalog_secret_6_item_3229_buy_button = this.add.zone(766.5, 497, 159, 48);
		giftshopcatalog_secret_6_item_3229_buy_button.visible = false;

		// giftshopcatalog_secret_7
		const giftshopcatalog_secret_7 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret7");
		giftshopcatalog_secret_7.setOrigin(0, 0);
		giftshopcatalog_secret_7.visible = false;

		// giftshopcatalog_secret_7_item_6256_buy_button
		const giftshopcatalog_secret_7_item_6256_buy_button = this.add.zone(764.5, 403, 159, 48);
		giftshopcatalog_secret_7_item_6256_buy_button.visible = false;

		// giftshopcatalog_secret_8
		const giftshopcatalog_secret_8 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret8");
		giftshopcatalog_secret_8.setOrigin(0, 0);
		giftshopcatalog_secret_8.visible = false;

		// giftshopcatalog_secret_8_item_6257_buy_button
		const giftshopcatalog_secret_8_item_6257_buy_button = this.add.zone(761.5, 407, 159, 48);
		giftshopcatalog_secret_8_item_6257_buy_button.visible = false;

		// giftshopcatalog_secret_9
		const giftshopcatalog_secret_9 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret9");
		giftshopcatalog_secret_9.setOrigin(0, 0);
		giftshopcatalog_secret_9.visible = false;

		// giftshopcatalog_secret_9_item_24277_buy_button
		const giftshopcatalog_secret_9_item_24277_buy_button = this.add.zone(761.5, 604, 159, 48);
		giftshopcatalog_secret_9_item_24277_buy_button.visible = false;

		// giftshopcatalog_secret_10
		const giftshopcatalog_secret_10 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret10");
		giftshopcatalog_secret_10.setOrigin(0, 0);
		giftshopcatalog_secret_10.visible = false;

		// giftshopcatalog_secret_10_item_24278_buy_button
		const giftshopcatalog_secret_10_item_24278_buy_button = this.add.zone(761.5, 604, 159, 48);
		giftshopcatalog_secret_10_item_24278_buy_button.visible = false;

		// giftshopcatalog_secret_11
		const giftshopcatalog_secret_11 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret11");
		giftshopcatalog_secret_11.setOrigin(0, 0);
		giftshopcatalog_secret_11.visible = false;

		// giftshopcatalog_secret_11_item_21001_buy_button
		const giftshopcatalog_secret_11_item_21001_buy_button = this.add.zone(762.5, 522.5, 133, 45);
		giftshopcatalog_secret_11_item_21001_buy_button.visible = false;

		// giftshopcatalog_secret_12
		const giftshopcatalog_secret_12 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret12");
		giftshopcatalog_secret_12.setOrigin(0, 0);
		giftshopcatalog_secret_12.visible = false;

		// giftshopcatalog_secret_12_item_21000_buy_button
		const giftshopcatalog_secret_12_item_21000_buy_button = this.add.zone(762.5, 600.5, 133, 45);
		giftshopcatalog_secret_12_item_21000_buy_button.visible = false;

		// giftshopcatalog_secret_13
		const giftshopcatalog_secret_13 = this.add.image(476, 65, "giftcatalog", "giftcatalog/secret13");
		giftshopcatalog_secret_13.setOrigin(0, 0);
		giftshopcatalog_secret_13.visible = false;

		// giftshopcatalog_secret_13_item_21015_buy_button
		const giftshopcatalog_secret_13_item_21015_buy_button = this.add.zone(764.5, 524.5, 133, 45);
		giftshopcatalog_secret_13_item_21015_buy_button.visible = false;

		// giftshopcatalog_secret_close_button
		const giftshopcatalog_secret_close_button = this.add.zone(1047, 90, 52, 52);
		giftshopcatalog_secret_close_button.visible = false;

		const pages = [
			[giftshopcatalog_page_1, giftshopcatalog_next_button_1, giftshopcatalog_close_button_1, giftshopcatalog_cover_coins, giftshopcatalog_cover_coins_text],
			[giftshopcatalog_page_2, giftshopcatalog_penguin_colours, giftshopcatalog_close_button_2, giftshopcatalog_page_2_item_1_buy_button, giftshopcatalog_page_2_item_2_buy_button, giftshopcatalog_page_2_item_3_buy_button, giftshopcatalog_page_2_item_4_buy_button, giftshopcatalog_page_2_item_5_buy_button, giftshopcatalog_page_2_item_6_buy_button, giftshopcatalog_page_2_item_7_buy_button, giftshopcatalog_page_2_item_8_buy_button, giftshopcatalog_page_2_item_9_buy_button, giftshopcatalog_page_2_item_10_buy_button, giftshopcatalog_page_2_item_11_buy_button, giftshopcatalog_page_2_item_12_buy_button, giftshopcatalog_page_2_item_13_buy_button, giftshopcatalog_page_2_item_15_buy_button, giftshopcatalog_page_2_item_16_buy_button, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_3, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_3_item_9300_buy_button, giftshopcatalog_page_3_item_9301_buy_button, giftshopcatalog_page_3_item_9129_buy_button, giftshopcatalog_page_3_item_9148_buy_button, giftshopcatalog_page_3_item_9298_buy_button, giftshopcatalog_page_3_item_9299_buy_button, giftshopcatalog_page_3_item_9248_buy_button, giftshopcatalog_page_3_item_9264_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_4, giftshopcatalog_green_previews, giftshopcatalog_page_4_preview_1_button, giftshopcatalog_page_4_preview_2_button, giftshopcatalog_page_4_preview_3_button, giftshopcatalog_page_4_preview_4_button, giftshopcatalog_page_4_preview_5_button, giftshopcatalog_page_4_preview_6_button, giftshopcatalog_page_4_preview_7_button, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_4_item_210_buy_button, giftshopcatalog_page_4_item_1539_buy_button, giftshopcatalog_page_4_item_717_buy_button, giftshopcatalog_page_4_item_3154_buy_button, giftshopcatalog_page_4_item_713_buy_button, giftshopcatalog_page_4_item_653_buy_button, giftshopcatalog_page_4_item_203_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_5, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_5_item_21020_buy_button, giftshopcatalog_page_5_item_24303_buy_button, giftshopcatalog_page_5_item_5527_buy_button, giftshopcatalog_page_5_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_6, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_6_item_21016_buy_button, giftshopcatalog_page_6_item_24300_buy_button, giftshopcatalog_page_6_item_5528_buy_button, giftshopcatalog_page_6_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_7, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_7_item_21019_buy_button, giftshopcatalog_page_7_item_24304_buy_button, giftshopcatalog_page_7_item_6262_buy_button, giftshopcatalog_page_7_item_5526_buy_button, giftshopcatalog_page_7_item_6261_buy_button, giftshopcatalog_page_7_item_21017_buy_button, giftshopcatalog_page_7_item_24302_buy_button, giftshopcatalog_page_7_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_8, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_8_item_24044_buy_button, giftshopcatalog_page_8_item_1786_buy_button, giftshopcatalog_page_8_item_376_buy_button, giftshopcatalog_page_8_item_5205_buy_button, giftshopcatalog_page_8_item_2075_buy_button, giftshopcatalog_page_8_item_4914_buy_button, giftshopcatalog_page_8_item_3217_buy_button, giftshopcatalog_page_8_item_6150_buy_button, giftshopcatalog_page_8_item_2125_buy_button, giftshopcatalog_page_8_item_1836_buy_button, giftshopcatalog_page_8_secret_12_button, giftshopcatalog_page_8_secret_13_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_9, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_9_item_1139_buy_button, giftshopcatalog_page_9_item_4738_buy_button, giftshopcatalog_page_9_item_358_buy_button, giftshopcatalog_page_9_item_1497_buy_button, giftshopcatalog_page_9_item_4739_buy_button, giftshopcatalog_page_9_item_6208_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_10, giftshopcatalog_eyes_styles, giftshopcatalog_page_10_eyes_style_1_button, giftshopcatalog_page_10_eyes_style_2_button, giftshopcatalog_page_10_eyes_style_3_button, giftshopcatalog_page_10_eyes_style_4_button, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_10_eyes_buy_button, giftshopcatalog_page_10_item_4011_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_11, giftshopcatalog_hoodie_designs, giftshopcatalog_page_11_hoodie_colour_0_button, giftshopcatalog_page_11_hoodie_colour_1_button, giftshopcatalog_page_11_hoodie_colour_2_button, giftshopcatalog_page_11_hoodie_colour_3_button, giftshopcatalog_page_11_hoodie_colour_4_button, giftshopcatalog_page_11_hoodie_design_0_button, giftshopcatalog_page_11_hoodie_design_1_button, giftshopcatalog_page_11_hoodie_design_2_button, giftshopcatalog_page_11_hoodie_design_3_button, giftshopcatalog_page_11_hoodie_design_4_button, giftshopcatalog_page_11_hoodie_buy_button, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_11_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_12, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_12_item_21002_buy_button, giftshopcatalog_page_12_item_24279_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_13, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_13_item_24280_buy_button, giftshopcatalog_page_13_item_1725_buy_button, giftshopcatalog_page_13_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_14, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_14_item_21007_buy_button, giftshopcatalog_page_14_item_21006_buy_button, giftshopcatalog_page_14_item_21008_buy_button, giftshopcatalog_page_14_item_24293_buy_button, giftshopcatalog_page_14_item_1722_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_15, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_15_item_21004_buy_button, giftshopcatalog_page_15_item_21003_buy_button, giftshopcatalog_page_15_item_21005_buy_button, giftshopcatalog_page_15_item_24294_buy_button, giftshopcatalog_page_15_item_1721_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_16, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_16_item_21009_buy_button, giftshopcatalog_page_16_item_21010_buy_button, giftshopcatalog_page_16_item_24291_buy_button, giftshopcatalog_page_16_item_24292_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_17, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_17_item_24281_buy_button, giftshopcatalog_page_17_item_24282_buy_button, giftshopcatalog_page_17_item_24283_buy_button, giftshopcatalog_page_17_item_24284_buy_button, giftshopcatalog_page_17_item_24285_buy_button, giftshopcatalog_page_17_item_24286_buy_button, giftshopcatalog_page_17_item_24287_buy_button, giftshopcatalog_page_17_item_24288_buy_button, giftshopcatalog_page_17_item_24289_buy_button, giftshopcatalog_page_17_item_24290_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_18, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_18_item_1239_buy_button, giftshopcatalog_page_18_item_1759_buy_button, giftshopcatalog_page_18_item_1259_buy_button, giftshopcatalog_page_18_item_5229_buy_button, giftshopcatalog_page_18_item_5197_buy_button, giftshopcatalog_page_18_item_5110_buy_button, giftshopcatalog_page_18_item_6171_buy_button, giftshopcatalog_page_18_item_6204_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_19, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_19_item_1774_buy_button, giftshopcatalog_page_19_item_1775_buy_button, giftshopcatalog_page_19_item_1782_buy_button, giftshopcatalog_page_19_item_24036_buy_button, giftshopcatalog_page_19_item_24039_buy_button, giftshopcatalog_page_19_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_20, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_20_item_1083_buy_button, giftshopcatalog_page_20_item_1776_buy_button, giftshopcatalog_page_20_item_4119_buy_button, giftshopcatalog_page_20_item_6035_buy_button, giftshopcatalog_page_20_item_5423_buy_button, giftshopcatalog_page_20_item_6260_buy_button, giftshopcatalog_page_20_item_4660_buy_button, giftshopcatalog_page_20_item_24299_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_21, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_21_item_1154_buy_button, giftshopcatalog_page_21_item_1157_buy_button, giftshopcatalog_page_21_item_4231_buy_button, giftshopcatalog_page_21_item_6216_buy_button, giftshopcatalog_page_21_item_24040_buy_button, giftshopcatalog_page_21_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_22, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_22_item_1153_buy_button, giftshopcatalog_page_22_item_4388_buy_button, giftshopcatalog_page_22_item_4228_buy_button, giftshopcatalog_page_22_item_5109_buy_button, giftshopcatalog_page_22_item_5108_buy_button, giftshopcatalog_page_22_secret_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_23, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_23_item_1420_buy_button, giftshopcatalog_page_23_item_4634_buy_button, giftshopcatalog_page_23_item_1417_buy_button, giftshopcatalog_page_23_item_2065_buy_button, giftshopcatalog_page_23_item_4630_buy_button, giftshopcatalog_page_23_item_3125_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_24, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_24_item_1418_buy_button, giftshopcatalog_page_24_item_4631_buy_button, giftshopcatalog_page_24_item_5155_buy_button, giftshopcatalog_page_24_item_1416_buy_button, giftshopcatalog_page_24_item_4628_buy_button, giftshopcatalog_page_24_item_5154_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_25, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_25_item_4632_buy_button, giftshopcatalog_page_25_item_1419_buy_button, giftshopcatalog_page_25_item_2066_buy_button, giftshopcatalog_page_25_item_4633_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_26, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_26_item_1576_buy_button, giftshopcatalog_page_26_item_4830_buy_button, giftshopcatalog_page_26_item_1578_buy_button, giftshopcatalog_page_26_item_4832_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_27, giftshopcatalog_close_button_2, giftshopcatalog_previous_button_1, giftshopcatalog_next_button_2, giftshopcatalog_page_27_item_7188_buy_button, giftshopcatalog_page_27_item_7148_buy_button, giftshopcatalog_page_27_item_514_buy_button, giftshopcatalog_page_27_item_533_buy_button, giftshopcatalog_page_27_item_502_buy_button, giftshopcatalog_page_27_item_7096_buy_button, giftshopcatalog_page_27_item_504_buy_button, giftshopcatalog_page_27_item_538_buy_button, giftshopcatalog_page_27_item_529_buy_button, giftshopcatalog_page_27_item_505_buy_button, giftshopcatalog_page_27_item_500_buy_button, giftshopcatalog_page_27_item_535_buy_button, giftshopcatalog_page_27_item_525_buy_button, giftshopcatalog_page_27_item_506_buy_button, giftshopcatalog_page_27_item_536_buy_button, giftshopcatalog_page_27_item_540_buy_button, giftshopcatalog_page_27_item_507_buy_button, giftshopcatalog_page_27_item_542_buy_button, giftshopcatalog_page_27_item_546_buy_button, giftshopcatalog_page_27_item_548_buy_button, giftshopcatalog_page_27_item_530_buy_button, giftshopcatalog_page_27_item_508_buy_button, giftshopcatalog_page_27_item_521_buy_button, giftshopcatalog_page_27_item_516_buy_button, giftshopcatalog_page_27_item_544_buy_button, giftshopcatalog_page_27_item_515_buy_button, giftshopcatalog_page_27_item_523_buy_button, giftshopcatalog_page_27_item_519_buy_button, giftshopcatalog_page_27_item_541_buy_button, giftshopcatalog_page_27_item_503_buy_button, giftshopcatalog_page_27_item_510_buy_button, giftshopcatalog_page_27_item_509_buy_button, giftshopcatalog_page_27_item_545_buy_button, giftshopcatalog_page_27_item_531_buy_button, giftshopcatalog_page_27_item_527_buy_button, giftshopcatalog_page_27_item_524_buy_button, giftshopcatalog_page_27_item_501_buy_button, giftshopcatalog_page_27_item_511_buy_button, giftshopcatalog_page_27_item_528_buy_button, giftshopcatalog_page_27_item_534_buy_button, giftshopcatalog_page_27_item_512_buy_button, giftshopcatalog_page_27_item_520_buy_button, giftshopcatalog_page_27_item_547_buy_button, giftshopcatalog_page_27_item_522_buy_button, giftshopcatalog_page_27_item_543_buy_button, giftshopcatalog_page_27_item_7095_buy_button, giftshopcatalog_page_27_item_513_buy_button, giftshopcatalog_page_27_item_537_buy_button, giftshopcatalog_page_27_item_517_buy_button, giftshopcatalog_page_27_item_526_buy_button, giftshopcatalog_page_27_item_518_buy_button, giftshopcatalog_page_27_item_539_buy_button, giftshopcatalog_page_27_item_7182_buy_button, giftshopcatalog_page_27_item_7183_buy_button, giftshopcatalog_page_27_item_7184_buy_button, giftshopcatalog_page_27_item_7185_buy_button, giftshopcatalog_page_27_item_7187_buy_button, giftshopcatalog_page_27_item_7186_buy_button, giftshopcatalog_page_27_item_7189_buy_button, giftshopcatalog_coins, giftshopcatalog_coins_text],
			[giftshopcatalog_page_28, giftshopcatalog_close_button_3, giftshopcatalog_previous_button_2]
		];

		const secrets = {
			2: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_2, giftshopcatalog_secret_2_item_5132_buy_button, giftshopcatalog_secret_close_button],
			3: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_3, giftshopcatalog_secret_3_item_5196_buy_button, giftshopcatalog_secret_close_button],
			4: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_4, giftshopcatalog_secret_4_item_368_buy_button, giftshopcatalog_secret_close_button],
			5: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_5, giftshopcatalog_secret_5_item_4638_buy_button, giftshopcatalog_secret_close_button],
			6: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_6, giftshopcatalog_secret_6_item_3229_buy_button, giftshopcatalog_secret_close_button],
			7: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_7, giftshopcatalog_secret_7_item_6256_buy_button, giftshopcatalog_secret_close_button],
			8: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_8, giftshopcatalog_secret_8_item_6257_buy_button, giftshopcatalog_secret_close_button],
			9: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_9, giftshopcatalog_secret_9_item_24277_buy_button, giftshopcatalog_secret_close_button],
			10: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_10, giftshopcatalog_secret_10_item_24278_buy_button, giftshopcatalog_secret_close_button],
			11: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_11, giftshopcatalog_secret_11_item_21001_buy_button, giftshopcatalog_secret_close_button],
			12: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_12, giftshopcatalog_secret_12_item_21000_buy_button, giftshopcatalog_secret_close_button],
			13: [giftshopcatalog_secret_overlay, giftshopcatalog_secret_13, giftshopcatalog_secret_13_item_21015_buy_button, giftshopcatalog_secret_close_button]
		};

		// Setting all interactives sprites starts here
		giftshopcatalog_overlay.setInteractive();
		giftshopcatalog_secret_overlay.setInteractive();
		giftshopcatalog_next_button_1.setInteractive({ useHandCursor: true });
		giftshopcatalog_close_button_1.setInteractive({ useHandCursor: true });
		giftshopcatalog_close_button_2.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_1_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_2_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_3_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_4_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_5_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_6_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_7_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_8_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_9_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_10_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_11_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_12_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_13_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_15_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_2_item_16_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_previous_button_1.setInteractive({ useHandCursor: true });
		giftshopcatalog_next_button_2.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9300_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9301_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9129_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9148_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9298_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9299_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9248_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_3_item_9264_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_1_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_2_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_3_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_4_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_5_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_6_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_preview_7_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_210_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_1539_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_717_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_3154_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_713_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_653_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_4_item_203_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_5_item_21020_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_5_item_24303_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_5_item_5527_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_5_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_6_item_21016_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_6_item_24300_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_6_item_5528_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_6_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_21019_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_24304_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_6262_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_5526_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_6261_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_21017_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_item_24302_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_7_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_24044_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_1786_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_376_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_5205_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_2075_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_4914_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_3217_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_6150_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_2125_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_item_1836_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_secret_12_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_8_secret_13_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_9_item_1139_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_9_item_4738_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_9_item_358_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_9_item_1497_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_9_item_4739_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_9_item_6208_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_10_eyes_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_10_item_4011_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_12_item_21002_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_12_item_24279_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_13_item_24280_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_13_item_1725_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_13_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_14_item_21007_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_14_item_21006_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_14_item_21008_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_14_item_24293_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_14_item_1722_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_15_item_21004_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_15_item_21003_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_15_item_21005_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_15_item_24294_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_15_item_1721_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_16_item_21009_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_16_item_21010_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_16_item_24291_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_16_item_24292_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24281_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24282_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24283_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24284_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24285_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24286_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24287_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24288_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24289_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_17_item_24290_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_1239_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_1759_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_1259_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_5229_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_5197_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_5110_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_6171_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_18_item_6204_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_19_item_1774_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_19_item_1775_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_19_item_1782_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_19_item_24036_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_19_item_24039_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_19_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_1083_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_1776_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_4119_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_6035_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_5423_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_6260_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_4660_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_20_item_24299_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_21_item_1154_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_21_item_1157_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_21_item_4231_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_21_item_6216_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_21_item_24040_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_21_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_22_item_1153_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_22_item_4388_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_22_item_4228_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_22_item_5109_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_22_item_5108_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_22_secret_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_23_item_1420_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_23_item_4634_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_23_item_1417_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_23_item_2065_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_23_item_4630_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_23_item_3125_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_24_item_1418_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_24_item_4631_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_24_item_5155_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_24_item_1416_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_24_item_4628_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_24_item_5154_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_25_item_4632_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_25_item_1419_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_25_item_2066_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_25_item_4633_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_26_item_1576_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_26_item_4830_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_26_item_1578_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_26_item_4832_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7188_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7148_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_514_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_533_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_502_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7096_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_504_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_538_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_529_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_505_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_500_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_535_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_525_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_506_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_536_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_540_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_507_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_542_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_546_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_548_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_530_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_508_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_521_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_516_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_544_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_515_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_523_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_519_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_541_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_503_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_510_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_509_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_545_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_531_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_527_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_524_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_501_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_511_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_528_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_534_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_512_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_520_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_547_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_522_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_543_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7095_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_513_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_537_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_517_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_526_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_518_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_539_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7182_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7183_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7184_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7185_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7187_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7186_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_27_item_7189_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_close_button_3.setInteractive({ useHandCursor: true });
		giftshopcatalog_previous_button_2.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_2_item_5132_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_3_item_5196_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_4_item_368_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_5_item_4638_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_6_item_3229_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_7_item_6256_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_8_item_6257_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_9_item_24277_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_10_item_24278_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_11_item_21001_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_12_item_21000_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_13_item_21015_buy_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_secret_close_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_10_eyes_style_1_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_10_eyes_style_2_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_10_eyes_style_3_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_10_eyes_style_4_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_colour_0_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_colour_1_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_colour_2_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_colour_3_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_colour_4_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_design_0_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_design_1_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_design_2_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_design_3_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_design_4_button.setInteractive({ useHandCursor: true });
		giftshopcatalog_page_11_hoodie_buy_button.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		giftshopcatalog_page_2_item_1_buy_button.on("pointerup", () => {
			// TODO: buy item 1
		});

		giftshopcatalog_page_2_item_2_buy_button.on("pointerup", () => {
			// TODO: buy item 2
		});

		giftshopcatalog_page_2_item_3_buy_button.on("pointerup", () => {
			// TODO: buy item 3
		});

		giftshopcatalog_page_2_item_4_buy_button.on("pointerup", () => {
			// TODO: buy item 4
		});

		giftshopcatalog_page_2_item_5_buy_button.on("pointerup", () => {
			// TODO: buy item 5
		});

		giftshopcatalog_page_2_item_6_buy_button.on("pointerup", () => {
			// TODO: buy item 6
		});

		giftshopcatalog_page_2_item_7_buy_button.on("pointerup", () => {
			// TODO: buy item 7
		});

		giftshopcatalog_page_2_item_8_buy_button.on("pointerup", () => {
			// TODO: buy item 8
		});

		giftshopcatalog_page_2_item_9_buy_button.on("pointerup", () => {
			// TODO: buy item 9
		});

		giftshopcatalog_page_2_item_10_buy_button.on("pointerup", () => {
			// TODO: buy item 10
		});

		giftshopcatalog_page_2_item_11_buy_button.on("pointerup", () => {
			// TODO: buy item 11
		});

		giftshopcatalog_page_2_item_12_buy_button.on("pointerup", () => {
			// TODO: buy item 12
		});

		giftshopcatalog_page_2_item_13_buy_button.on("pointerup", () => {
			// TODO: buy item 13
		});

		giftshopcatalog_page_2_item_15_buy_button.on("pointerup", () => {
			// TODO: buy item 15
		});

		giftshopcatalog_page_2_item_16_buy_button.on("pointerup", () => {
			// TODO: buy item 16
		});

		giftshopcatalog_page_3_item_9300_buy_button.on("pointerup", () => {
			// TODO: buy item 9300
		});

		giftshopcatalog_page_3_item_9301_buy_button.on("pointerup", () => {
			// TODO: buy item 9301
		});

		giftshopcatalog_page_3_item_9129_buy_button.on("pointerup", () => {
			// TODO: buy item 9129
		});

		giftshopcatalog_page_3_item_9148_buy_button.on("pointerup", () => {
			// TODO: buy item 9148
		});

		giftshopcatalog_page_3_item_9298_buy_button.on("pointerup", () => {
			// TODO: buy item 9298
		});

		giftshopcatalog_page_3_item_9299_buy_button.on("pointerup", () => {
			// TODO: buy item 9299
		});

		giftshopcatalog_page_3_item_9248_buy_button.on("pointerup", () => {
			// TODO: buy item 9248
		});

		giftshopcatalog_page_3_item_9264_buy_button.on("pointerup", () => {
			// TODO: buy item 9264
		});

		giftshopcatalog_page_4_item_210_buy_button.on("pointerup", () => {
			// TODO: buy item 210
		});

		giftshopcatalog_page_4_item_1539_buy_button.on("pointerup", () => {
			// TODO: buy item 1539
		});

		giftshopcatalog_page_4_item_717_buy_button.on("pointerup", () => {
			// TODO: buy item 717
		});

		giftshopcatalog_page_4_item_3154_buy_button.on("pointerup", () => {
			// TODO: buy item 3154
		});

		giftshopcatalog_page_4_item_713_buy_button.on("pointerup", () => {
			// TODO: buy item 713
		});

		giftshopcatalog_page_4_item_653_buy_button.on("pointerup", () => {
			// TODO: buy item 653
		});

		giftshopcatalog_page_4_item_203_buy_button.on("pointerup", () => {
			// TODO: buy item 203
		});

		giftshopcatalog_page_5_item_21020_buy_button.on("pointerup", () => {
			// TODO: buy item 21020
		});

		giftshopcatalog_page_5_item_24303_buy_button.on("pointerup", () => {
			// TODO: buy item 24303
		});

		giftshopcatalog_page_5_item_5527_buy_button.on("pointerup", () => {
			// TODO: buy item 5527
		});

		giftshopcatalog_page_6_item_21016_buy_button.on("pointerup", () => {
			// TODO: buy item 21016
		});

		giftshopcatalog_page_6_item_24300_buy_button.on("pointerup", () => {
			// TODO: buy item 24300
		});

		giftshopcatalog_page_6_item_5528_buy_button.on("pointerup", () => {
			// TODO: buy item 5528
		});

		giftshopcatalog_page_7_item_21019_buy_button.on("pointerup", () => {
			// TODO: buy item 21019
		});

		giftshopcatalog_page_7_item_24304_buy_button.on("pointerup", () => {
			// TODO: buy item 24304
		});

		giftshopcatalog_page_7_item_6262_buy_button.on("pointerup", () => {
			// TODO: buy item 6262
		});

		giftshopcatalog_page_7_item_5526_buy_button.on("pointerup", () => {
			// TODO: buy item 5526
		});

		giftshopcatalog_page_7_item_6261_buy_button.on("pointerup", () => {
			// TODO: buy item 6261
		});

		giftshopcatalog_page_7_item_21017_buy_button.on("pointerup", () => {
			// TODO: buy item 21017
		});

		giftshopcatalog_page_7_item_24302_buy_button.on("pointerup", () => {
			// TODO: buy item 24302
		});

		giftshopcatalog_page_8_item_24044_buy_button.on("pointerup", () => {
			// TODO: buy item 24044
		});

		giftshopcatalog_page_8_item_1786_buy_button.on("pointerup", () => {
			// TODO: buy item 1786
		});

		giftshopcatalog_page_8_item_376_buy_button.on("pointerup", () => {
			// TODO: buy item 376
		});

		giftshopcatalog_page_8_item_5205_buy_button.on("pointerup", () => {
			// TODO: buy item 5205
		});

		giftshopcatalog_page_8_item_2075_buy_button.on("pointerup", () => {
			// TODO: buy item 2075
		});

		giftshopcatalog_page_8_item_4914_buy_button.on("pointerup", () => {
			// TODO: buy item 4914
		});

		giftshopcatalog_page_8_item_3217_buy_button.on("pointerup", () => {
			// TODO: buy item 3217
		});

		giftshopcatalog_page_8_item_6150_buy_button.on("pointerup", () => {
			// TODO: buy item 6150
		});

		giftshopcatalog_page_8_item_2125_buy_button.on("pointerup", () => {
			// TODO: buy item 2125
		});

		giftshopcatalog_page_8_item_1836_buy_button.on("pointerup", () => {
			// TODO: buy item 1836
		});

		giftshopcatalog_page_9_item_1139_buy_button.on("pointerup", () => {
			// TODO: buy item 1139
		});

		giftshopcatalog_page_9_item_4738_buy_button.on("pointerup", () => {
			// TODO: buy item 4738
		});

		giftshopcatalog_page_9_item_358_buy_button.on("pointerup", () => {
			// TODO: buy item 358
		});

		giftshopcatalog_page_9_item_1497_buy_button.on("pointerup", () => {
			// TODO: buy item 1497
		});

		giftshopcatalog_page_9_item_4739_buy_button.on("pointerup", () => {
			// TODO: buy item 4739
		});

		giftshopcatalog_page_9_item_6208_buy_button.on("pointerup", () => {
			// TODO: buy item 6208
		});

		giftshopcatalog_page_10_eyes_buy_button.on("pointerup", () => {
			// TODO: buy EYES_ITEMS[giftshopcatalog_eyes_styles.colour]
		});

		giftshopcatalog_page_10_item_4011_buy_button.on("pointerup", () => {
			// TODO: buy item 4011
		});

		giftshopcatalog_page_12_item_21002_buy_button.on("pointerup", () => {
			// TODO: buy item 21002
		});

		giftshopcatalog_page_12_item_24279_buy_button.on("pointerup", () => {
			// TODO: buy item 24279
		});

		giftshopcatalog_page_13_item_24280_buy_button.on("pointerup", () => {
			// TODO: buy item 24280
		});

		giftshopcatalog_page_13_item_1725_buy_button.on("pointerup", () => {
			// TODO: buy item 1725
		});

		giftshopcatalog_page_14_item_21007_buy_button.on("pointerup", () => {
			// TODO: buy item 21007
		});

		giftshopcatalog_page_14_item_21006_buy_button.on("pointerup", () => {
			// TODO: buy item 21006
		});

		giftshopcatalog_page_14_item_21008_buy_button.on("pointerup", () => {
			// TODO: buy item 21008
		});

		giftshopcatalog_page_14_item_24293_buy_button.on("pointerup", () => {
			// TODO: buy item 24293
		});

		giftshopcatalog_page_14_item_1722_buy_button.on("pointerup", () => {
			// TODO: buy item 1722
		});

		giftshopcatalog_page_15_item_21004_buy_button.on("pointerup", () => {
			// TODO: buy item 21004
		});

		giftshopcatalog_page_15_item_21003_buy_button.on("pointerup", () => {
			// TODO: buy item 21003
		});

		giftshopcatalog_page_15_item_21005_buy_button.on("pointerup", () => {
			// TODO: buy item 21005
		});

		giftshopcatalog_page_15_item_24294_buy_button.on("pointerup", () => {
			// TODO: buy item 24294
		});

		giftshopcatalog_page_15_item_1721_buy_button.on("pointerup", () => {
			// TODO: buy item 1721
		});

		giftshopcatalog_page_16_item_21009_buy_button.on("pointerup", () => {
			// TODO: buy item 21009
		});

		giftshopcatalog_page_16_item_21010_buy_button.on("pointerup", () => {
			// TODO: buy item 21010
		});

		giftshopcatalog_page_16_item_24291_buy_button.on("pointerup", () => {
			// TODO: buy item 24291
		});

		giftshopcatalog_page_16_item_24292_buy_button.on("pointerup", () => {
			// TODO: buy item 24292
		});

		giftshopcatalog_page_17_item_24281_buy_button.on("pointerup", () => {
			// TODO: buy item 24281
		});

		giftshopcatalog_page_17_item_24282_buy_button.on("pointerup", () => {
			// TODO: buy item 24282
		});

		giftshopcatalog_page_17_item_24283_buy_button.on("pointerup", () => {
			// TODO: buy item 24283
		});

		giftshopcatalog_page_17_item_24284_buy_button.on("pointerup", () => {
			// TODO: buy item 24284
		});

		giftshopcatalog_page_17_item_24285_buy_button.on("pointerup", () => {
			// TODO: buy item 24285
		});

		giftshopcatalog_page_17_item_24286_buy_button.on("pointerup", () => {
			// TODO: buy item 24286
		});

		giftshopcatalog_page_17_item_24287_buy_button.on("pointerup", () => {
			// TODO: buy item 24287
		});

		giftshopcatalog_page_17_item_24288_buy_button.on("pointerup", () => {
			// TODO: buy item 24288
		});

		giftshopcatalog_page_17_item_24289_buy_button.on("pointerup", () => {
			// TODO: buy item 24289
		});

		giftshopcatalog_page_17_item_24290_buy_button.on("pointerup", () => {
			// TODO: buy item 24290
		});

		giftshopcatalog_page_18_item_1239_buy_button.on("pointerup", () => {
			// TODO: buy item 1239
		});

		giftshopcatalog_page_18_item_1759_buy_button.on("pointerup", () => {
			// TODO: buy item 1759
		});

		giftshopcatalog_page_18_item_1259_buy_button.on("pointerup", () => {
			// TODO: buy item 1259
		});

		giftshopcatalog_page_18_item_5229_buy_button.on("pointerup", () => {
			// TODO: buy item 5229
		});

		giftshopcatalog_page_18_item_5197_buy_button.on("pointerup", () => {
			// TODO: buy item 5197
		});

		giftshopcatalog_page_18_item_5110_buy_button.on("pointerup", () => {
			// TODO: buy item 5110
		});

		giftshopcatalog_page_18_item_6171_buy_button.on("pointerup", () => {
			// TODO: buy item 6171
		});

		giftshopcatalog_page_18_item_6204_buy_button.on("pointerup", () => {
			// TODO: buy item 6204
		});

		giftshopcatalog_page_19_item_1774_buy_button.on("pointerup", () => {
			// TODO: buy item 1774
		});

		giftshopcatalog_page_19_item_1775_buy_button.on("pointerup", () => {
			// TODO: buy item 1775
		});

		giftshopcatalog_page_19_item_1782_buy_button.on("pointerup", () => {
			// TODO: buy item 1782
		});

		giftshopcatalog_page_19_item_24036_buy_button.on("pointerup", () => {
			// TODO: buy item 24036
		});

		giftshopcatalog_page_19_item_24039_buy_button.on("pointerup", () => {
			// TODO: buy item 24039
		});

		giftshopcatalog_page_20_item_1083_buy_button.on("pointerup", () => {
			// TODO: buy item 1083
		});

		giftshopcatalog_page_20_item_1776_buy_button.on("pointerup", () => {
			// TODO: buy item 1776
		});

		giftshopcatalog_page_20_item_4119_buy_button.on("pointerup", () => {
			// TODO: buy item 4119
		});

		giftshopcatalog_page_20_item_6035_buy_button.on("pointerup", () => {
			// TODO: buy item 6035
		});

		giftshopcatalog_page_20_item_5423_buy_button.on("pointerup", () => {
			// TODO: buy item 5423
		});

		giftshopcatalog_page_20_item_6260_buy_button.on("pointerup", () => {
			// TODO: buy item 6260
		});

		giftshopcatalog_page_20_item_4660_buy_button.on("pointerup", () => {
			// TODO: buy item 4660
		});

		giftshopcatalog_page_20_item_24299_buy_button.on("pointerup", () => {
			// TODO: buy item 24299
		});

		giftshopcatalog_page_21_item_1154_buy_button.on("pointerup", () => {
			// TODO: buy item 1154
		});

		giftshopcatalog_page_21_item_1157_buy_button.on("pointerup", () => {
			// TODO: buy item 1157
		});

		giftshopcatalog_page_21_item_4231_buy_button.on("pointerup", () => {
			// TODO: buy item 4231
		});

		giftshopcatalog_page_21_item_6216_buy_button.on("pointerup", () => {
			// TODO: buy item 6216
		});

		giftshopcatalog_page_21_item_24040_buy_button.on("pointerup", () => {
			// TODO: buy item 24040
		});

		giftshopcatalog_page_22_item_1153_buy_button.on("pointerup", () => {
			// TODO: buy item 1153
		});

		giftshopcatalog_page_22_item_4388_buy_button.on("pointerup", () => {
			// TODO: buy item 4388
		});

		giftshopcatalog_page_22_item_4228_buy_button.on("pointerup", () => {
			// TODO: buy item 4228
		});

		giftshopcatalog_page_22_item_5109_buy_button.on("pointerup", () => {
			// TODO: buy item 5109
		});

		giftshopcatalog_page_22_item_5108_buy_button.on("pointerup", () => {
			// TODO: buy item 5108
		});

		giftshopcatalog_page_23_item_1420_buy_button.on("pointerup", () => {
			// TODO: buy item 1420
		});

		giftshopcatalog_page_23_item_4634_buy_button.on("pointerup", () => {
			// TODO: buy item 4634
		});

		giftshopcatalog_page_23_item_1417_buy_button.on("pointerup", () => {
			// TODO: buy item 1417
		});

		giftshopcatalog_page_23_item_2065_buy_button.on("pointerup", () => {
			// TODO: buy item 2065
		});

		giftshopcatalog_page_23_item_4630_buy_button.on("pointerup", () => {
			// TODO: buy item 4630
		});

		giftshopcatalog_page_23_item_3125_buy_button.on("pointerup", () => {
			// TODO: buy item 3125
		});

		giftshopcatalog_page_24_item_1418_buy_button.on("pointerup", () => {
			// TODO: buy item 1418
		});

		giftshopcatalog_page_24_item_4631_buy_button.on("pointerup", () => {
			// TODO: buy item 4631
		});

		giftshopcatalog_page_24_item_5155_buy_button.on("pointerup", () => {
			// TODO: buy item 5155
		});

		giftshopcatalog_page_24_item_1416_buy_button.on("pointerup", () => {
			// TODO: buy item 1416
		});

		giftshopcatalog_page_24_item_4628_buy_button.on("pointerup", () => {
			// TODO: buy item 4628
		});

		giftshopcatalog_page_24_item_5154_buy_button.on("pointerup", () => {
			// TODO: buy item 5154
		});

		giftshopcatalog_page_25_item_4632_buy_button.on("pointerup", () => {
			// TODO: buy item 4632
		});

		giftshopcatalog_page_25_item_1419_buy_button.on("pointerup", () => {
			// TODO: buy item 1419
		});

		giftshopcatalog_page_25_item_2066_buy_button.on("pointerup", () => {
			// TODO: buy item 2066
		});

		giftshopcatalog_page_25_item_4633_buy_button.on("pointerup", () => {
			// TODO: buy item 4633
		});

		giftshopcatalog_page_26_item_1576_buy_button.on("pointerup", () => {
			// TODO: buy item 1576
		});

		giftshopcatalog_page_26_item_4830_buy_button.on("pointerup", () => {
			// TODO: buy item 4830
		});

		giftshopcatalog_page_26_item_1578_buy_button.on("pointerup", () => {
			// TODO: buy item 1578
		});

		giftshopcatalog_page_26_item_4832_buy_button.on("pointerup", () => {
			// TODO: buy item 4832
		});

		giftshopcatalog_page_27_item_7188_buy_button.on("pointerup", () => {
			// TODO: buy item 7188
		});

		giftshopcatalog_page_27_item_7148_buy_button.on("pointerup", () => {
			// TODO: buy item 7148
		});

		giftshopcatalog_page_27_item_514_buy_button.on("pointerup", () => {
			// TODO: buy item 514
		});

		giftshopcatalog_page_27_item_533_buy_button.on("pointerup", () => {
			// TODO: buy item 533
		});

		giftshopcatalog_page_27_item_502_buy_button.on("pointerup", () => {
			// TODO: buy item 502
		});

		giftshopcatalog_page_27_item_7096_buy_button.on("pointerup", () => {
			// TODO: buy item 7096
		});

		giftshopcatalog_page_27_item_504_buy_button.on("pointerup", () => {
			// TODO: buy item 504
		});

		giftshopcatalog_page_27_item_538_buy_button.on("pointerup", () => {
			// TODO: buy item 538
		});

		giftshopcatalog_page_27_item_529_buy_button.on("pointerup", () => {
			// TODO: buy item 529
		});

		giftshopcatalog_page_27_item_505_buy_button.on("pointerup", () => {
			// TODO: buy item 505
		});

		giftshopcatalog_page_27_item_500_buy_button.on("pointerup", () => {
			// TODO: buy item 500
		});

		giftshopcatalog_page_27_item_535_buy_button.on("pointerup", () => {
			// TODO: buy item 535
		});

		giftshopcatalog_page_27_item_525_buy_button.on("pointerup", () => {
			// TODO: buy item 525
		});

		giftshopcatalog_page_27_item_506_buy_button.on("pointerup", () => {
			// TODO: buy item 506
		});

		giftshopcatalog_page_27_item_536_buy_button.on("pointerup", () => {
			// TODO: buy item 536
		});

		giftshopcatalog_page_27_item_540_buy_button.on("pointerup", () => {
			// TODO: buy item 540
		});

		giftshopcatalog_page_27_item_507_buy_button.on("pointerup", () => {
			// TODO: buy item 507
		});

		giftshopcatalog_page_27_item_542_buy_button.on("pointerup", () => {
			// TODO: buy item 542
		});

		giftshopcatalog_page_27_item_546_buy_button.on("pointerup", () => {
			// TODO: buy item 546
		});

		giftshopcatalog_page_27_item_548_buy_button.on("pointerup", () => {
			// TODO: buy item 548
		});

		giftshopcatalog_page_27_item_530_buy_button.on("pointerup", () => {
			// TODO: buy item 530
		});

		giftshopcatalog_page_27_item_508_buy_button.on("pointerup", () => {
			// TODO: buy item 508
		});

		giftshopcatalog_page_27_item_521_buy_button.on("pointerup", () => {
			// TODO: buy item 521
		});

		giftshopcatalog_page_27_item_516_buy_button.on("pointerup", () => {
			// TODO: buy item 516
		});

		giftshopcatalog_page_27_item_544_buy_button.on("pointerup", () => {
			// TODO: buy item 544
		});

		giftshopcatalog_page_27_item_515_buy_button.on("pointerup", () => {
			// TODO: buy item 515
		});

		giftshopcatalog_page_27_item_523_buy_button.on("pointerup", () => {
			// TODO: buy item 523
		});

		giftshopcatalog_page_27_item_519_buy_button.on("pointerup", () => {
			// TODO: buy item 519
		});

		giftshopcatalog_page_27_item_541_buy_button.on("pointerup", () => {
			// TODO: buy item 541
		});

		giftshopcatalog_page_27_item_503_buy_button.on("pointerup", () => {
			// TODO: buy item 503
		});

		giftshopcatalog_page_27_item_510_buy_button.on("pointerup", () => {
			// TODO: buy item 510
		});

		giftshopcatalog_page_27_item_509_buy_button.on("pointerup", () => {
			// TODO: buy item 509
		});

		giftshopcatalog_page_27_item_545_buy_button.on("pointerup", () => {
			// TODO: buy item 545
		});

		giftshopcatalog_page_27_item_531_buy_button.on("pointerup", () => {
			// TODO: buy item 531
		});

		giftshopcatalog_page_27_item_527_buy_button.on("pointerup", () => {
			// TODO: buy item 527
		});

		giftshopcatalog_page_27_item_524_buy_button.on("pointerup", () => {
			// TODO: buy item 524
		});

		giftshopcatalog_page_27_item_501_buy_button.on("pointerup", () => {
			// TODO: buy item 501
		});

		giftshopcatalog_page_27_item_511_buy_button.on("pointerup", () => {
			// TODO: buy item 511
		});

		giftshopcatalog_page_27_item_528_buy_button.on("pointerup", () => {
			// TODO: buy item 528
		});

		giftshopcatalog_page_27_item_534_buy_button.on("pointerup", () => {
			// TODO: buy item 534
		});

		giftshopcatalog_page_27_item_512_buy_button.on("pointerup", () => {
			// TODO: buy item 512
		});

		giftshopcatalog_page_27_item_520_buy_button.on("pointerup", () => {
			// TODO: buy item 520
		});

		giftshopcatalog_page_27_item_547_buy_button.on("pointerup", () => {
			// TODO: buy item 547
		});

		giftshopcatalog_page_27_item_522_buy_button.on("pointerup", () => {
			// TODO: buy item 522
		});

		giftshopcatalog_page_27_item_543_buy_button.on("pointerup", () => {
			// TODO: buy item 543
		});

		giftshopcatalog_page_27_item_7095_buy_button.on("pointerup", () => {
			// TODO: buy item 7095
		});

		giftshopcatalog_page_27_item_513_buy_button.on("pointerup", () => {
			// TODO: buy item 513
		});

		giftshopcatalog_page_27_item_537_buy_button.on("pointerup", () => {
			// TODO: buy item 537
		});

		giftshopcatalog_page_27_item_517_buy_button.on("pointerup", () => {
			// TODO: buy item 517
		});

		giftshopcatalog_page_27_item_526_buy_button.on("pointerup", () => {
			// TODO: buy item 526
		});

		giftshopcatalog_page_27_item_518_buy_button.on("pointerup", () => {
			// TODO: buy item 518
		});

		giftshopcatalog_page_27_item_539_buy_button.on("pointerup", () => {
			// TODO: buy item 539
		});

		giftshopcatalog_page_27_item_7182_buy_button.on("pointerup", () => {
			// TODO: buy item 7182
		});

		giftshopcatalog_page_27_item_7183_buy_button.on("pointerup", () => {
			// TODO: buy item 7183
		});

		giftshopcatalog_page_27_item_7184_buy_button.on("pointerup", () => {
			// TODO: buy item 7184
		});

		giftshopcatalog_page_27_item_7185_buy_button.on("pointerup", () => {
			// TODO: buy item 7185
		});

		giftshopcatalog_page_27_item_7187_buy_button.on("pointerup", () => {
			// TODO: buy item 7187
		});

		giftshopcatalog_page_27_item_7186_buy_button.on("pointerup", () => {
			// TODO: buy item 7186
		});

		giftshopcatalog_page_27_item_7189_buy_button.on("pointerup", () => {
			// TODO: buy item 7189
		});

		giftshopcatalog_secret_2_item_5132_buy_button.on("pointerup", () => {
			// TODO: buy item 5132
		});

		giftshopcatalog_secret_3_item_5196_buy_button.on("pointerup", () => {
			// TODO: buy item 5196
		});

		giftshopcatalog_secret_4_item_368_buy_button.on("pointerup", () => {
			// TODO: buy item 368
		});

		giftshopcatalog_secret_5_item_4638_buy_button.on("pointerup", () => {
			// TODO: buy item 4638
		});

		giftshopcatalog_secret_6_item_3229_buy_button.on("pointerup", () => {
			// TODO: buy item 3229
		});

		giftshopcatalog_secret_7_item_6256_buy_button.on("pointerup", () => {
			// TODO: buy item 6256
		});

		giftshopcatalog_secret_8_item_6257_buy_button.on("pointerup", () => {
			// TODO: buy item 6257
		});

		giftshopcatalog_secret_9_item_24277_buy_button.on("pointerup", () => {
			// TODO: buy item 24277
		});

		giftshopcatalog_secret_10_item_24278_buy_button.on("pointerup", () => {
			// TODO: buy item 24278
		});

		giftshopcatalog_secret_11_item_21001_buy_button.on("pointerup", () => {
			// TODO: buy item 21001
		});

		giftshopcatalog_secret_12_item_21000_buy_button.on("pointerup", () => {
			// TODO: buy item 21000
		});

		giftshopcatalog_secret_13_item_21015_buy_button.on("pointerup", () => {
			// TODO: buy item 21015
		});

		giftshopcatalog_page_5_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 9);
		});

		giftshopcatalog_page_6_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 10);
		});

		giftshopcatalog_page_7_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 11);
		});

		giftshopcatalog_page_8_secret_13_button.on("pointerup", () => {
			showCatalogSecret(secrets, 13);
		});

		giftshopcatalog_page_8_secret_12_button.on("pointerup", () => {
			showCatalogSecret(secrets, 12);
		});

		giftshopcatalog_page_11_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 2);
		});

		giftshopcatalog_page_13_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 3);
		});

		giftshopcatalog_page_19_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 4);
		});

		giftshopcatalog_page_21_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 2);
		});

		giftshopcatalog_page_22_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 5);
		});

		giftshopcatalog_secret_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		giftshopcatalog_close_button_1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopcatalog_close_button_2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopcatalog_close_button_3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopcatalog_next_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		giftshopcatalog_next_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		giftshopcatalog_previous_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		giftshopcatalog_previous_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		giftshopcatalog_page_10_eyes_style_1_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_eyes_styles, "1");
		});

		giftshopcatalog_page_10_eyes_style_2_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_eyes_styles, "2");
		});

		giftshopcatalog_page_10_eyes_style_3_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_eyes_styles, "3");
		});

		giftshopcatalog_page_10_eyes_style_4_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_eyes_styles, "4");
		});

		giftshopcatalog_page_11_hoodie_colour_0_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, 0, null);
		});

		giftshopcatalog_page_11_hoodie_colour_1_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, 1, null);
		});

		giftshopcatalog_page_11_hoodie_colour_2_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, 2, null);
		});

		giftshopcatalog_page_11_hoodie_colour_3_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, 3, null);
		});

		giftshopcatalog_page_11_hoodie_colour_4_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, 4, null);
		});

		giftshopcatalog_page_11_hoodie_design_0_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, null, 0);
		});

		giftshopcatalog_page_11_hoodie_design_1_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, null, 1);
		});

		giftshopcatalog_page_11_hoodie_design_2_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, null, 2);
		});

		giftshopcatalog_page_11_hoodie_design_3_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, null, 3);
		});

		giftshopcatalog_page_11_hoodie_design_4_button.on("pointerup", () => {
			selectCatalogHoodie(giftshopcatalog_hoodie_designs, null, 4);
		});

		giftshopcatalog_page_11_hoodie_buy_button.on("pointerup", () => {
			// TODO: buy HOODIE_ITEMS[giftshopcatalog_hoodie_designs.hoodieColour][giftshopcatalog_hoodie_designs.hoodieDesign]
		});

		giftshopcatalog_page_2_item_1_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "1");
		});

		giftshopcatalog_page_2_item_2_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "2");
		});

		giftshopcatalog_page_2_item_3_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "3");
		});

		giftshopcatalog_page_2_item_4_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "4");
		});

		giftshopcatalog_page_2_item_5_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "5");
		});

		giftshopcatalog_page_2_item_6_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "6");
		});

		giftshopcatalog_page_2_item_7_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "7");
		});

		giftshopcatalog_page_2_item_8_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "8");
		});

		giftshopcatalog_page_2_item_9_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "9");
		});

		giftshopcatalog_page_2_item_10_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "10");
		});

		giftshopcatalog_page_2_item_11_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "11");
		});

		giftshopcatalog_page_2_item_12_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "12");
		});

		giftshopcatalog_page_2_item_13_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "13");
		});

		giftshopcatalog_page_2_item_15_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "15");
		});

		giftshopcatalog_page_2_item_16_buy_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_penguin_colours, "16");
		});

		giftshopcatalog_page_4_preview_1_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "1");
		});

		giftshopcatalog_page_4_preview_2_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "2");
		});

		giftshopcatalog_page_4_preview_3_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "3");
		});

		giftshopcatalog_page_4_preview_4_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "4");
		});

		giftshopcatalog_page_4_preview_5_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "5");
		});

		giftshopcatalog_page_4_preview_6_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "6");
		});

		giftshopcatalog_page_4_preview_7_button.on("pointerover", () => {
			selectCatalogColour(giftshopcatalog_green_previews, "7");
		});

		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_GIFT_SHOP);
	}
}
