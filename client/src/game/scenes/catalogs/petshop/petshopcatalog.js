import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_PET_SHOP } from "../../sceneNames";
import { hideCatalogSecrets, selectCatalogColour, showCatalogSecret, turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

const PUFFLE_HOUSE_ITEMS = {
	red: 223,
	orange: 618,
	yellow: 228,
	green: 208,
	blue: 207,
	purple: 209,
	pink: 206,
	brown: 665,
	white: 233
};

const PUFFLE_BED_ITEMS = {
	red: 222,
	orange: 619,
	yellow: 227,
	green: 203,
	blue: 200,
	purple: 221,
	pink: 201,
	brown: 682,
	white: 232
};

export class PetShopCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_PET_SHOP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "petcatalog",
			paths: ["assets/catalogs/petshop/petcatalog-pack.json"]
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

		// petshopcatalog_overlay
		const petshopcatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		petshopcatalog_overlay.setOrigin(0, 0);

		// petshopcatalog_page_1
		const petshopcatalog_page_1 = this.add.image(434, 12, "petcatalog", "petcatalog/page1");
		petshopcatalog_page_1.setOrigin(0, 0);

		// petshopcatalog_close_button_1
		const petshopcatalog_close_button_1 = this.add.zone(1117.5, 40.5, 57, 57);

		// petshopcatalog_next_button_1
		const petshopcatalog_next_button_1 = this.add.zone(1077.5, 753, 89, 194);

		// petshopcatalog_page_2
		const petshopcatalog_page_2 = this.add.image(40, 11, "petcatalog", "petcatalog/page2");
		petshopcatalog_page_2.setOrigin(0, 0);
		petshopcatalog_page_2.visible = false;

		// petshopcatalog_page_2_secret_0_button
		const petshopcatalog_page_2_secret_0_button = this.add.zone(441, 438.5, 90, 65);
		petshopcatalog_page_2_secret_0_button.visible = false;

		// petshopcatalog_close_button_2
		const petshopcatalog_close_button_2 = this.add.zone(1433.5, 39.5, 57, 57);
		petshopcatalog_close_button_2.visible = false;

		// petshopcatalog_next_button_2
		const petshopcatalog_next_button_2 = this.add.zone(1397.5, 752, 89, 194);
		petshopcatalog_next_button_2.visible = false;

		// petshopcatalog_page_2_item_0_26_buy_button
		const petshopcatalog_page_2_item_0_26_buy_button = this.add.zone(275, 295.5, 134, 45);
		petshopcatalog_page_2_item_0_26_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_10_buy_button
		const petshopcatalog_page_2_item_0_10_buy_button = this.add.zone(568.5, 295.5, 133, 45);
		petshopcatalog_page_2_item_0_10_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_76_buy_button
		const petshopcatalog_page_2_item_0_76_buy_button = this.add.zone(275.5, 528, 133, 44);
		petshopcatalog_page_2_item_0_76_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_75_buy_button
		const petshopcatalog_page_2_item_0_75_buy_button = this.add.zone(568.5, 528, 133, 44);
		petshopcatalog_page_2_item_0_75_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_138_buy_button
		const petshopcatalog_page_2_item_0_138_buy_button = this.add.zone(275.5, 773, 133, 44);
		petshopcatalog_page_2_item_0_138_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_136_buy_button
		const petshopcatalog_page_2_item_0_136_buy_button = this.add.zone(567.5, 773, 133, 44);
		petshopcatalog_page_2_item_0_136_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_137_buy_button
		const petshopcatalog_page_2_item_0_137_buy_button = this.add.zone(950, 258.5, 134, 45);
		petshopcatalog_page_2_item_0_137_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_135_buy_button
		const petshopcatalog_page_2_item_0_135_buy_button = this.add.zone(950, 490.5, 134, 45);
		petshopcatalog_page_2_item_0_135_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_154_buy_button
		const petshopcatalog_page_2_item_0_154_buy_button = this.add.zone(950, 735.5, 134, 45);
		petshopcatalog_page_2_item_0_154_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_12_buy_button
		const petshopcatalog_page_2_item_0_12_buy_button = this.add.zone(1248, 258.5, 134, 45);
		petshopcatalog_page_2_item_0_12_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_74_buy_button
		const petshopcatalog_page_2_item_0_74_buy_button = this.add.zone(1248, 491.5, 134, 45);
		petshopcatalog_page_2_item_0_74_buy_button.visible = false;

		// petshopcatalog_page_2_item_0_156_buy_button
		const petshopcatalog_page_2_item_0_156_buy_button = this.add.zone(1248, 735.5, 134, 45);
		petshopcatalog_page_2_item_0_156_buy_button.visible = false;

		// petshopcatalog_previous_button_1
		const petshopcatalog_previous_button_1 = this.add.zone(121, 751, 90, 194);
		petshopcatalog_previous_button_1.visible = false;

		// petshopcatalog_page_3
		const petshopcatalog_page_3 = this.add.image(40, 11, "petcatalog", "petcatalog/page3");
		petshopcatalog_page_3.setOrigin(0, 0);
		petshopcatalog_page_3.visible = false;

		// petshopcatalog_page_3_item_4_71_buy_button
		const petshopcatalog_page_3_item_4_71_buy_button = this.add.zone(955.5, 344, 159, 48);
		petshopcatalog_page_3_item_4_71_buy_button.visible = false;

		// petshopcatalog_page_3_item_4_73_buy_button
		const petshopcatalog_page_3_item_4_73_buy_button = this.add.zone(955.5, 691, 159, 48);
		petshopcatalog_page_3_item_4_73_buy_button.visible = false;

		// petshopcatalog_page_3_item_4_72_buy_button
		const petshopcatalog_page_3_item_4_72_buy_button = this.add.zone(1259.5, 344, 159, 48);
		petshopcatalog_page_3_item_4_72_buy_button.visible = false;

		// petshopcatalog_page_3_item_4_47_buy_button
		const petshopcatalog_page_3_item_4_47_buy_button = this.add.zone(1259.5, 691, 159, 48);
		petshopcatalog_page_3_item_4_47_buy_button.visible = false;

		// petshopcatalog_page_4
		const petshopcatalog_page_4 = this.add.image(40, 11, "petcatalog", "petcatalog/page4");
		petshopcatalog_page_4.setOrigin(0, 0);
		petshopcatalog_page_4.visible = false;

		// petshopcatalog_page_4_item_4_48_buy_button
		const petshopcatalog_page_4_item_4_48_buy_button = this.add.zone(251.5, 372, 159, 48);
		petshopcatalog_page_4_item_4_48_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_68_buy_button
		const petshopcatalog_page_4_item_4_68_buy_button = this.add.zone(251.5, 719, 159, 48);
		petshopcatalog_page_4_item_4_68_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_49_buy_button
		const petshopcatalog_page_4_item_4_49_buy_button = this.add.zone(555.5, 372, 159, 48);
		petshopcatalog_page_4_item_4_49_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_51_buy_button
		const petshopcatalog_page_4_item_4_51_buy_button = this.add.zone(555.5, 719, 159, 48);
		petshopcatalog_page_4_item_4_51_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_52_buy_button
		const petshopcatalog_page_4_item_4_52_buy_button = this.add.zone(949.5, 372, 159, 48);
		petshopcatalog_page_4_item_4_52_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_54_buy_button
		const petshopcatalog_page_4_item_4_54_buy_button = this.add.zone(949.5, 719, 159, 48);
		petshopcatalog_page_4_item_4_54_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_53_buy_button
		const petshopcatalog_page_4_item_4_53_buy_button = this.add.zone(1253.5, 372, 159, 48);
		petshopcatalog_page_4_item_4_53_buy_button.visible = false;

		// petshopcatalog_page_4_item_4_55_buy_button
		const petshopcatalog_page_4_item_4_55_buy_button = this.add.zone(1253.5, 719, 159, 48);
		petshopcatalog_page_4_item_4_55_buy_button.visible = false;

		// petshopcatalog_page_5
		const petshopcatalog_page_5 = this.add.image(40, 11, "petcatalog", "petcatalog/page5");
		petshopcatalog_page_5.setOrigin(0, 0);
		petshopcatalog_page_5.visible = false;

		// petshopcatalog_page_5_secret_0_button
		const petshopcatalog_page_5_secret_0_button = this.add.zone(1326, 684, 124, 110);
		petshopcatalog_page_5_secret_0_button.visible = false;

		// petshopcatalog_page_5_item_4_56_buy_button
		const petshopcatalog_page_5_item_4_56_buy_button = this.add.zone(266.5, 388, 159, 48);
		petshopcatalog_page_5_item_4_56_buy_button.visible = false;

		// petshopcatalog_page_5_item_4_141_buy_button
		const petshopcatalog_page_5_item_4_141_buy_button = this.add.zone(266.5, 735, 159, 48);
		petshopcatalog_page_5_item_4_141_buy_button.visible = false;

		// petshopcatalog_page_5_item_4_140_buy_button
		const petshopcatalog_page_5_item_4_140_buy_button = this.add.zone(570.5, 388, 159, 48);
		petshopcatalog_page_5_item_4_140_buy_button.visible = false;

		// petshopcatalog_page_5_item_4_139_buy_button
		const petshopcatalog_page_5_item_4_139_buy_button = this.add.zone(570.5, 735, 159, 48);
		petshopcatalog_page_5_item_4_139_buy_button.visible = false;

		// petshopcatalog_page_5_item_4_102_buy_button
		const petshopcatalog_page_5_item_4_102_buy_button = this.add.zone(951.5, 419, 159, 48);
		petshopcatalog_page_5_item_4_102_buy_button.visible = false;

		// petshopcatalog_page_5_item_4_101_buy_button
		const petshopcatalog_page_5_item_4_101_buy_button = this.add.zone(1255.5, 419, 159, 48);
		petshopcatalog_page_5_item_4_101_buy_button.visible = false;

		// petshopcatalog_page_6
		const petshopcatalog_page_6 = this.add.image(40, 11, "petcatalog", "petcatalog/page6");
		petshopcatalog_page_6.setOrigin(0, 0);
		petshopcatalog_page_6.visible = false;

		// petshopcatalog_page_6_item_4_149_buy_button
		const petshopcatalog_page_6_item_4_149_buy_button = this.add.zone(950.5, 388, 159, 48);
		petshopcatalog_page_6_item_4_149_buy_button.visible = false;

		// petshopcatalog_page_6_item_4_152_buy_button
		const petshopcatalog_page_6_item_4_152_buy_button = this.add.zone(950.5, 735, 159, 48);
		petshopcatalog_page_6_item_4_152_buy_button.visible = false;

		// petshopcatalog_page_6_item_4_151_buy_button
		const petshopcatalog_page_6_item_4_151_buy_button = this.add.zone(1254.5, 388, 159, 48);
		petshopcatalog_page_6_item_4_151_buy_button.visible = false;

		// petshopcatalog_page_6_item_4_150_buy_button
		const petshopcatalog_page_6_item_4_150_buy_button = this.add.zone(1254.5, 735, 159, 48);
		petshopcatalog_page_6_item_4_150_buy_button.visible = false;

		// petshopcatalog_page_7
		const petshopcatalog_page_7 = this.add.image(40, 11, "petcatalog", "petcatalog/page7");
		petshopcatalog_page_7.setOrigin(0, 0);
		petshopcatalog_page_7.visible = false;

		// petshopcatalog_page_7_item_0_14_buy_button
		const petshopcatalog_page_7_item_0_14_buy_button = this.add.zone(284.5, 709, 159, 48);
		petshopcatalog_page_7_item_0_14_buy_button.visible = false;

		// petshopcatalog_page_7_item_0_15_buy_button
		const petshopcatalog_page_7_item_0_15_buy_button = this.add.zone(578, 709, 158, 48);
		petshopcatalog_page_7_item_0_15_buy_button.visible = false;

		// petshopcatalog_page_7_item_0_16_buy_button
		const petshopcatalog_page_7_item_0_16_buy_button = this.add.zone(952, 372, 158, 48);
		petshopcatalog_page_7_item_0_16_buy_button.visible = false;

		// petshopcatalog_page_7_item_0_18_buy_button
		const petshopcatalog_page_7_item_0_18_buy_button = this.add.zone(952, 728, 158, 48);
		petshopcatalog_page_7_item_0_18_buy_button.visible = false;

		// petshopcatalog_page_7_item_0_20_buy_button
		const petshopcatalog_page_7_item_0_20_buy_button = this.add.zone(1245.5, 728, 159, 48);
		petshopcatalog_page_7_item_0_20_buy_button.visible = false;

		// petshopcatalog_page_7_item_0_17_buy_button
		const petshopcatalog_page_7_item_0_17_buy_button = this.add.zone(1245.5, 372, 159, 48);
		petshopcatalog_page_7_item_0_17_buy_button.visible = false;

		// petshopcatalog_page_8
		const petshopcatalog_page_8 = this.add.image(40, 11, "petcatalog", "petcatalog/page8");
		petshopcatalog_page_8.setOrigin(0, 0);
		petshopcatalog_page_8.visible = false;

		// petshopcatalog_page_8_secret_1_button
		const petshopcatalog_page_8_secret_1_button = this.add.zone(1161.5, 594.5, 93, 133);
		petshopcatalog_page_8_secret_1_button.visible = false;

		// petshopcatalog_page_8_item_0_19_buy_button
		const petshopcatalog_page_8_item_0_19_buy_button = this.add.zone(268, 397.5, 158, 47);
		petshopcatalog_page_8_item_0_19_buy_button.visible = false;

		// petshopcatalog_page_8_item_0_22_buy_button
		const petshopcatalog_page_8_item_0_22_buy_button = this.add.zone(268, 729.5, 158, 47);
		petshopcatalog_page_8_item_0_22_buy_button.visible = false;

		// petshopcatalog_page_8_item_0_23_buy_button
		const petshopcatalog_page_8_item_0_23_buy_button = this.add.zone(561.5, 729.5, 159, 47);
		petshopcatalog_page_8_item_0_23_buy_button.visible = false;

		// petshopcatalog_page_8_item_0_21_buy_button
		const petshopcatalog_page_8_item_0_21_buy_button = this.add.zone(561.5, 397, 159, 48);
		petshopcatalog_page_8_item_0_21_buy_button.visible = false;

		// petshopcatalog_page_8_item_0_134_buy_button
		const petshopcatalog_page_8_item_0_134_buy_button = this.add.zone(958, 362, 158, 48);
		petshopcatalog_page_8_item_0_134_buy_button.visible = false;

		// petshopcatalog_page_8_item_0_133_buy_button
		const petshopcatalog_page_8_item_0_133_buy_button = this.add.zone(1251.5, 362, 159, 48);
		petshopcatalog_page_8_item_0_133_buy_button.visible = false;

		// petshopcatalog_page_9
		const petshopcatalog_page_9 = this.add.image(40, 11, "petcatalog", "petcatalog/page9");
		petshopcatalog_page_9.setOrigin(0, 0);
		petshopcatalog_page_9.visible = false;

		// petshopcatalog_house_colours
		const petshopcatalog_house_colours = this.add.container(0, 0);
		petshopcatalog_house_colours.visible = false;
		petshopcatalog_house_colours.colour = "red";

		// petshopcatalog_house_big_red
		const petshopcatalog_house_big_red = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_red");
		petshopcatalog_house_big_red.setOrigin(0, 0);
		petshopcatalog_house_big_red.name = "red";
		petshopcatalog_house_colours.add(petshopcatalog_house_big_red);

		// petshopcatalog_house_small_red
		const petshopcatalog_house_small_red = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_red");
		petshopcatalog_house_small_red.setOrigin(0, 0);
		petshopcatalog_house_small_red.name = "red";
		petshopcatalog_house_colours.add(petshopcatalog_house_small_red);

		// petshopcatalog_house_big_orange
		const petshopcatalog_house_big_orange = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_orange");
		petshopcatalog_house_big_orange.setOrigin(0, 0);
		petshopcatalog_house_big_orange.name = "orange";
		petshopcatalog_house_big_orange.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_orange);

		// petshopcatalog_house_small_orange
		const petshopcatalog_house_small_orange = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_orange");
		petshopcatalog_house_small_orange.setOrigin(0, 0);
		petshopcatalog_house_small_orange.name = "orange";
		petshopcatalog_house_small_orange.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_orange);

		// petshopcatalog_house_big_yellow
		const petshopcatalog_house_big_yellow = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_yellow");
		petshopcatalog_house_big_yellow.setOrigin(0, 0);
		petshopcatalog_house_big_yellow.name = "yellow";
		petshopcatalog_house_big_yellow.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_yellow);

		// petshopcatalog_house_small_yellow
		const petshopcatalog_house_small_yellow = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_yellow");
		petshopcatalog_house_small_yellow.setOrigin(0, 0);
		petshopcatalog_house_small_yellow.name = "yellow";
		petshopcatalog_house_small_yellow.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_yellow);

		// petshopcatalog_house_big_green
		const petshopcatalog_house_big_green = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_green");
		petshopcatalog_house_big_green.setOrigin(0, 0);
		petshopcatalog_house_big_green.name = "green";
		petshopcatalog_house_big_green.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_green);

		// petshopcatalog_house_small_green
		const petshopcatalog_house_small_green = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_green");
		petshopcatalog_house_small_green.setOrigin(0, 0);
		petshopcatalog_house_small_green.name = "green";
		petshopcatalog_house_small_green.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_green);

		// petshopcatalog_house_big_blue
		const petshopcatalog_house_big_blue = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_blue");
		petshopcatalog_house_big_blue.setOrigin(0, 0);
		petshopcatalog_house_big_blue.name = "blue";
		petshopcatalog_house_big_blue.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_blue);

		// petshopcatalog_house_small_blue
		const petshopcatalog_house_small_blue = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_blue");
		petshopcatalog_house_small_blue.setOrigin(0, 0);
		petshopcatalog_house_small_blue.name = "blue";
		petshopcatalog_house_small_blue.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_blue);

		// petshopcatalog_house_big_purple
		const petshopcatalog_house_big_purple = this.add.image(1078, 207, "petcatalog", "petcatalog/puffleHouse_Big_purple");
		petshopcatalog_house_big_purple.setOrigin(0, 0);
		petshopcatalog_house_big_purple.name = "purple";
		petshopcatalog_house_big_purple.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_purple);

		// petshopcatalog_house_small_purple
		const petshopcatalog_house_small_purple = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_purple");
		petshopcatalog_house_small_purple.setOrigin(0, 0);
		petshopcatalog_house_small_purple.name = "purple";
		petshopcatalog_house_small_purple.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_purple);

		// petshopcatalog_house_big_pink
		const petshopcatalog_house_big_pink = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_pink");
		petshopcatalog_house_big_pink.setOrigin(0, 0);
		petshopcatalog_house_big_pink.name = "pink";
		petshopcatalog_house_big_pink.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_pink);

		// petshopcatalog_house_small_pink
		const petshopcatalog_house_small_pink = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_pink");
		petshopcatalog_house_small_pink.setOrigin(0, 0);
		petshopcatalog_house_small_pink.name = "pink";
		petshopcatalog_house_small_pink.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_pink);

		// petshopcatalog_house_big_brown
		const petshopcatalog_house_big_brown = this.add.image(1077, 84, "petcatalog", "petcatalog/puffleHouse_Big_brown");
		petshopcatalog_house_big_brown.setOrigin(0, 0);
		petshopcatalog_house_big_brown.name = "brown";
		petshopcatalog_house_big_brown.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_brown);

		// petshopcatalog_house_small_brown
		const petshopcatalog_house_small_brown = this.add.image(869, 479, "petcatalog", "petcatalog/puffleHouse_brown");
		petshopcatalog_house_small_brown.setOrigin(0, 0);
		petshopcatalog_house_small_brown.name = "brown";
		petshopcatalog_house_small_brown.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_brown);

		// petshopcatalog_house_big_white
		const petshopcatalog_house_big_white = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_white");
		petshopcatalog_house_big_white.setOrigin(0, 0);
		petshopcatalog_house_big_white.name = "white";
		petshopcatalog_house_big_white.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_big_white);

		// petshopcatalog_house_small_white
		const petshopcatalog_house_small_white = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_white");
		petshopcatalog_house_small_white.setOrigin(0, 0);
		petshopcatalog_house_small_white.name = "white";
		petshopcatalog_house_small_white.visible = false;
		petshopcatalog_house_colours.add(petshopcatalog_house_small_white);

		// petshopcatalog_page_9_red_colour_button
		const petshopcatalog_page_9_red_colour_button = this.add.zone(871, 247, 76, 76);
		petshopcatalog_page_9_red_colour_button.visible = false;

		// petshopcatalog_page_9_orange_colour_button
		const petshopcatalog_page_9_orange_colour_button = this.add.zone(949, 247, 76, 76);
		petshopcatalog_page_9_orange_colour_button.visible = false;

		// petshopcatalog_page_9_yellow_colour_button
		const petshopcatalog_page_9_yellow_colour_button = this.add.zone(1027, 247, 76, 76);
		petshopcatalog_page_9_yellow_colour_button.visible = false;

		// petshopcatalog_page_9_green_colour_button
		const petshopcatalog_page_9_green_colour_button = this.add.zone(871, 323, 76, 76);
		petshopcatalog_page_9_green_colour_button.visible = false;

		// petshopcatalog_page_9_blue_colour_button
		const petshopcatalog_page_9_blue_colour_button = this.add.zone(949, 323, 76, 76);
		petshopcatalog_page_9_blue_colour_button.visible = false;

		// petshopcatalog_page_9_purple_colour_button
		const petshopcatalog_page_9_purple_colour_button = this.add.zone(1027, 323, 76, 76);
		petshopcatalog_page_9_purple_colour_button.visible = false;

		// petshopcatalog_page_9_pink_colour_button
		const petshopcatalog_page_9_pink_colour_button = this.add.zone(871, 405, 76, 76);
		petshopcatalog_page_9_pink_colour_button.visible = false;

		// petshopcatalog_page_9_brown_colour_button
		const petshopcatalog_page_9_brown_colour_button = this.add.zone(949, 405, 76, 76);
		petshopcatalog_page_9_brown_colour_button.visible = false;

		// petshopcatalog_page_9_white_colour_button
		const petshopcatalog_page_9_white_colour_button = this.add.zone(1027, 405, 76, 76);
		petshopcatalog_page_9_white_colour_button.visible = false;

		// petshopcatalog_page_9_secret_0_button
		const petshopcatalog_page_9_secret_0_button = this.add.zone(1262, 539.5, 160, 149);
		petshopcatalog_page_9_secret_0_button.visible = false;

		// petshopcatalog_page_9_house_buy_button
		const petshopcatalog_page_9_house_buy_button = this.add.zone(948.5, 710, 159, 48);
		petshopcatalog_page_9_house_buy_button.visible = false;

		// petshopcatalog_page_9_item_1_225_buy_button
		const petshopcatalog_page_9_item_1_225_buy_button = this.add.zone(540.5, 755.5, 159, 47);
		petshopcatalog_page_9_item_1_225_buy_button.visible = false;

		// petshopcatalog_page_9_item_1_214_buy_button
		const petshopcatalog_page_9_item_1_214_buy_button = this.add.zone(279.5, 754.5, 159, 47);
		petshopcatalog_page_9_item_1_214_buy_button.visible = false;

		// petshopcatalog_page_10
		const petshopcatalog_page_10 = this.add.image(40, 11, "petcatalog", "petcatalog/page10");
		petshopcatalog_page_10.setOrigin(0, 0);
		petshopcatalog_page_10.visible = false;

		// petshopcatalog_bed_colours
		const petshopcatalog_bed_colours = this.add.container(0, 0);
		petshopcatalog_bed_colours.visible = false;
		petshopcatalog_bed_colours.colour = "red";

		// petshopcatalog_bed_big_red
		const petshopcatalog_bed_big_red = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_red");
		petshopcatalog_bed_big_red.setOrigin(0, 0);
		petshopcatalog_bed_big_red.name = "red";
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_red);

		// petshopcatalog_bed_small_red
		const petshopcatalog_bed_small_red = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_red");
		petshopcatalog_bed_small_red.setOrigin(0, 0);
		petshopcatalog_bed_small_red.name = "red";
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_red);

		// petshopcatalog_bed_big_orange
		const petshopcatalog_bed_big_orange = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_orange");
		petshopcatalog_bed_big_orange.setOrigin(0, 0);
		petshopcatalog_bed_big_orange.name = "orange";
		petshopcatalog_bed_big_orange.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_orange);

		// petshopcatalog_bed_small_orange
		const petshopcatalog_bed_small_orange = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_orange");
		petshopcatalog_bed_small_orange.setOrigin(0, 0);
		petshopcatalog_bed_small_orange.name = "orange";
		petshopcatalog_bed_small_orange.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_orange);

		// petshopcatalog_bed_big_yellow
		const petshopcatalog_bed_big_yellow = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_yellow");
		petshopcatalog_bed_big_yellow.setOrigin(0, 0);
		petshopcatalog_bed_big_yellow.name = "yellow";
		petshopcatalog_bed_big_yellow.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_yellow);

		// petshopcatalog_bed_small_yellow
		const petshopcatalog_bed_small_yellow = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_yellow");
		petshopcatalog_bed_small_yellow.setOrigin(0, 0);
		petshopcatalog_bed_small_yellow.name = "yellow";
		petshopcatalog_bed_small_yellow.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_yellow);

		// petshopcatalog_bed_big_green
		const petshopcatalog_bed_big_green = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_green");
		petshopcatalog_bed_big_green.setOrigin(0, 0);
		petshopcatalog_bed_big_green.name = "green";
		petshopcatalog_bed_big_green.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_green);

		// petshopcatalog_bed_small_green
		const petshopcatalog_bed_small_green = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_green");
		petshopcatalog_bed_small_green.setOrigin(0, 0);
		petshopcatalog_bed_small_green.name = "green";
		petshopcatalog_bed_small_green.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_green);

		// petshopcatalog_bed_big_blue
		const petshopcatalog_bed_big_blue = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_blue");
		petshopcatalog_bed_big_blue.setOrigin(0, 0);
		petshopcatalog_bed_big_blue.name = "blue";
		petshopcatalog_bed_big_blue.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_blue);

		// petshopcatalog_bed_small_blue
		const petshopcatalog_bed_small_blue = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_blue");
		petshopcatalog_bed_small_blue.setOrigin(0, 0);
		petshopcatalog_bed_small_blue.name = "blue";
		petshopcatalog_bed_small_blue.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_blue);

		// petshopcatalog_bed_big_purple
		const petshopcatalog_bed_big_purple = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_purple");
		petshopcatalog_bed_big_purple.setOrigin(0, 0);
		petshopcatalog_bed_big_purple.name = "purple";
		petshopcatalog_bed_big_purple.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_purple);

		// petshopcatalog_bed_small_purple
		const petshopcatalog_bed_small_purple = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_purple");
		petshopcatalog_bed_small_purple.setOrigin(0, 0);
		petshopcatalog_bed_small_purple.name = "purple";
		petshopcatalog_bed_small_purple.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_purple);

		// petshopcatalog_bed_big_pink
		const petshopcatalog_bed_big_pink = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_pink");
		petshopcatalog_bed_big_pink.setOrigin(0, 0);
		petshopcatalog_bed_big_pink.name = "pink";
		petshopcatalog_bed_big_pink.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_pink);

		// petshopcatalog_bed_small_pink
		const petshopcatalog_bed_small_pink = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_pink");
		petshopcatalog_bed_small_pink.setOrigin(0, 0);
		petshopcatalog_bed_small_pink.name = "pink";
		petshopcatalog_bed_small_pink.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_pink);

		// petshopcatalog_bed_big_brown
		const petshopcatalog_bed_big_brown = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_brown");
		petshopcatalog_bed_big_brown.setOrigin(0, 0);
		petshopcatalog_bed_big_brown.name = "brown";
		petshopcatalog_bed_big_brown.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_brown);

		// petshopcatalog_bed_small_brown
		const petshopcatalog_bed_small_brown = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_brown");
		petshopcatalog_bed_small_brown.setOrigin(0, 0);
		petshopcatalog_bed_small_brown.name = "brown";
		petshopcatalog_bed_small_brown.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_brown);

		// petshopcatalog_bed_big_white
		const petshopcatalog_bed_big_white = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_white");
		petshopcatalog_bed_big_white.setOrigin(0, 0);
		petshopcatalog_bed_big_white.name = "white";
		petshopcatalog_bed_big_white.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_big_white);

		// petshopcatalog_bed_small_white
		const petshopcatalog_bed_small_white = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_white");
		petshopcatalog_bed_small_white.setOrigin(0, 0);
		petshopcatalog_bed_small_white.name = "white";
		petshopcatalog_bed_small_white.visible = false;
		petshopcatalog_bed_colours.add(petshopcatalog_bed_small_white);

		// petshopcatalog_page_10_red_colour_button
		const petshopcatalog_page_10_red_colour_button = this.add.zone(545, 197, 76, 76);
		petshopcatalog_page_10_red_colour_button.visible = false;

		// petshopcatalog_page_10_orange_colour_button
		const petshopcatalog_page_10_orange_colour_button = this.add.zone(623, 197, 76, 76);
		petshopcatalog_page_10_orange_colour_button.visible = false;

		// petshopcatalog_page_10_yellow_colour_button
		const petshopcatalog_page_10_yellow_colour_button = this.add.zone(545, 275, 76, 76);
		petshopcatalog_page_10_yellow_colour_button.visible = false;

		// petshopcatalog_page_10_green_colour_button
		const petshopcatalog_page_10_green_colour_button = this.add.zone(623, 275, 76, 76);
		petshopcatalog_page_10_green_colour_button.visible = false;

		// petshopcatalog_page_10_blue_colour_button
		const petshopcatalog_page_10_blue_colour_button = this.add.zone(545, 353, 76, 76);
		petshopcatalog_page_10_blue_colour_button.visible = false;

		// petshopcatalog_page_10_purple_colour_button
		const petshopcatalog_page_10_purple_colour_button = this.add.zone(623, 353, 76, 76);
		petshopcatalog_page_10_purple_colour_button.visible = false;

		// petshopcatalog_page_10_pink_colour_button
		const petshopcatalog_page_10_pink_colour_button = this.add.zone(545, 431, 76, 76);
		petshopcatalog_page_10_pink_colour_button.visible = false;

		// petshopcatalog_page_10_brown_colour_button
		const petshopcatalog_page_10_brown_colour_button = this.add.zone(623, 431, 76, 76);
		petshopcatalog_page_10_brown_colour_button.visible = false;

		// petshopcatalog_page_10_white_colour_button
		const petshopcatalog_page_10_white_colour_button = this.add.zone(583, 507, 76, 76);
		petshopcatalog_page_10_white_colour_button.visible = false;

		// petshopcatalog_page_10_secret_0_button
		const petshopcatalog_page_10_secret_0_button = this.add.zone(424.5, 250, 85, 150);
		petshopcatalog_page_10_secret_0_button.visible = false;

		// petshopcatalog_page_10_bed_buy_button
		const petshopcatalog_page_10_bed_buy_button = this.add.zone(576.5, 742, 159, 48);
		petshopcatalog_page_10_bed_buy_button.visible = false;

		// petshopcatalog_page_10_item_1_617_buy_button
		const petshopcatalog_page_10_item_1_617_buy_button = this.add.zone(1239.5, 324, 159, 48);
		petshopcatalog_page_10_item_1_617_buy_button.visible = false;

		// petshopcatalog_page_10_item_1_211_buy_button
		const petshopcatalog_page_10_item_1_211_buy_button = this.add.zone(954.5, 323, 159, 48);
		petshopcatalog_page_10_item_1_211_buy_button.visible = false;

		// petshopcatalog_page_10_item_1_226_buy_button
		const petshopcatalog_page_10_item_1_226_buy_button = this.add.zone(953.5, 633, 159, 48);
		petshopcatalog_page_10_item_1_226_buy_button.visible = false;

		// petshopcatalog_page_11
		const petshopcatalog_page_11 = this.add.image(423, 28, "petcatalog", "petcatalog/page11");
		petshopcatalog_page_11.setOrigin(0, 0);
		petshopcatalog_page_11.visible = false;

		// petshopcatalog_close_button_3
		const petshopcatalog_close_button_3 = this.add.zone(1143.5, 63.5, 57, 57);
		petshopcatalog_close_button_3.visible = false;

		// petshopcatalog_previous_button_2
		const petshopcatalog_previous_button_2 = this.add.zone(506.5, 756, 89, 194);
		petshopcatalog_previous_button_2.visible = false;

		// petshopcatalog_coins
		const petshopcatalog_coins = this.add.image(777, 832, "petcatalog", "petcatalog/coins");
		petshopcatalog_coins.setOrigin(0, 0);
		petshopcatalog_coins.visible = false;

		// petshopcatalog_coins_text
		const petshopcatalog_coins_text = this.add.text(895, 885, "Your Coins:\n" + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#312412",
			align: "center"
		});
		petshopcatalog_coins_text.setOrigin(0.5, 0.5);
		petshopcatalog_coins_text.angle = -5.95;
		petshopcatalog_coins_text.visible = false;

		// petshopcatalog_secret_overlay
		const petshopcatalog_secret_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		petshopcatalog_secret_overlay.setOrigin(0, 0);
		petshopcatalog_secret_overlay.visible = false;

		// petshopcatalog_secret_2_secret_0
		const petshopcatalog_secret_2_secret_0 = this.add.image(466, 153, "petcatalog", "petcatalog/secret_2_secret_0");
		petshopcatalog_secret_2_secret_0.setOrigin(0, 0);
		petshopcatalog_secret_2_secret_0.visible = false;

		// petshopcatalog_secret_2_secret_0_item_0_24_buy_button
		const petshopcatalog_secret_2_secret_0_item_0_24_buy_button = this.add.zone(872.5, 525, 133, 44);
		petshopcatalog_secret_2_secret_0_item_0_24_buy_button.visible = false;

		// petshopcatalog_secret_2_secret_0_item_0_25_buy_button
		const petshopcatalog_secret_2_secret_0_item_0_25_buy_button = this.add.zone(638.5, 525, 133, 44);
		petshopcatalog_secret_2_secret_0_item_0_25_buy_button.visible = false;

		// petshopcatalog_secret_2_secret_0_close_button
		const petshopcatalog_secret_2_secret_0_close_button = this.add.zone(1043.5, 181.5, 57, 57);
		petshopcatalog_secret_2_secret_0_close_button.visible = false;

		// petshopcatalog_secret_5_secret_0
		const petshopcatalog_secret_5_secret_0 = this.add.image(466, 153, "petcatalog", "petcatalog/secret_5_secret_0");
		petshopcatalog_secret_5_secret_0.setOrigin(0, 0);
		petshopcatalog_secret_5_secret_0.visible = false;

		// petshopcatalog_secret_5_secret_0_item_1_220_buy_button
		const petshopcatalog_secret_5_secret_0_item_1_220_buy_button = this.add.zone(751.5, 616, 159, 48);
		petshopcatalog_secret_5_secret_0_item_1_220_buy_button.visible = false;

		// petshopcatalog_secret_5_secret_0_close_button
		const petshopcatalog_secret_5_secret_0_close_button = this.add.zone(1043.5, 181.5, 57, 57);
		petshopcatalog_secret_5_secret_0_close_button.visible = false;

		// petshopcatalog_secret_8_secret_1
		const petshopcatalog_secret_8_secret_1 = this.add.image(503, 140, "petcatalog", "petcatalog/secret_8_secret_1");
		petshopcatalog_secret_8_secret_1.setOrigin(0, 0);
		petshopcatalog_secret_8_secret_1.visible = false;

		// petshopcatalog_secret_8_secret_1_item_1_212_buy_button
		const petshopcatalog_secret_8_secret_1_item_1_212_buy_button = this.add.zone(788.5, 541, 159, 48);
		petshopcatalog_secret_8_secret_1_item_1_212_buy_button.visible = false;

		// petshopcatalog_secret_8_secret_1_close_button
		const petshopcatalog_secret_8_secret_1_close_button = this.add.zone(1080.5, 168.5, 57, 57);
		petshopcatalog_secret_8_secret_1_close_button.visible = false;

		// petshopcatalog_secret_9_secret_0
		const petshopcatalog_secret_9_secret_0 = this.add.image(502, 115, "petcatalog", "petcatalog/secret_9_secret_0");
		petshopcatalog_secret_9_secret_0.setOrigin(0, 0);
		petshopcatalog_secret_9_secret_0.visible = false;

		// petshopcatalog_secret_9_secret_0_item_1_204_buy_button
		const petshopcatalog_secret_9_secret_0_item_1_204_buy_button = this.add.zone(787.5, 515, 159, 48);
		petshopcatalog_secret_9_secret_0_item_1_204_buy_button.visible = false;

		// petshopcatalog_secret_9_secret_0_close_button
		const petshopcatalog_secret_9_secret_0_close_button = this.add.zone(1079.5, 143, 57, 56);
		petshopcatalog_secret_9_secret_0_close_button.visible = false;

		// petshopcatalog_secret_10_secret_0
		const petshopcatalog_secret_10_secret_0 = this.add.image(468, 129, "petcatalog", "petcatalog/secret_10_secret_0");
		petshopcatalog_secret_10_secret_0.setOrigin(0, 0);
		petshopcatalog_secret_10_secret_0.visible = false;

		// petshopcatalog_secret_10_secret_0_item_1_202_buy_button
		const petshopcatalog_secret_10_secret_0_item_1_202_buy_button = this.add.zone(753.5, 530, 159, 48);
		petshopcatalog_secret_10_secret_0_item_1_202_buy_button.visible = false;

		// petshopcatalog_secret_10_secret_0_close_button
		const petshopcatalog_secret_10_secret_0_close_button = this.add.zone(1045.5, 157.5, 57, 57);
		petshopcatalog_secret_10_secret_0_close_button.visible = false;

		const pages = [
			[petshopcatalog_page_1, petshopcatalog_close_button_1, petshopcatalog_next_button_1],
			[petshopcatalog_page_2, petshopcatalog_page_2_secret_0_button, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_page_2_item_0_26_buy_button, petshopcatalog_page_2_item_0_10_buy_button, petshopcatalog_page_2_item_0_76_buy_button, petshopcatalog_page_2_item_0_75_buy_button, petshopcatalog_page_2_item_0_138_buy_button, petshopcatalog_page_2_item_0_136_buy_button, petshopcatalog_page_2_item_0_137_buy_button, petshopcatalog_page_2_item_0_135_buy_button, petshopcatalog_page_2_item_0_154_buy_button, petshopcatalog_page_2_item_0_12_buy_button, petshopcatalog_page_2_item_0_74_buy_button, petshopcatalog_page_2_item_0_156_buy_button, petshopcatalog_previous_button_1, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_3, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_3_item_4_71_buy_button, petshopcatalog_page_3_item_4_73_buy_button, petshopcatalog_page_3_item_4_72_buy_button, petshopcatalog_page_3_item_4_47_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_4, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_4_item_4_48_buy_button, petshopcatalog_page_4_item_4_68_buy_button, petshopcatalog_page_4_item_4_49_buy_button, petshopcatalog_page_4_item_4_51_buy_button, petshopcatalog_page_4_item_4_52_buy_button, petshopcatalog_page_4_item_4_54_buy_button, petshopcatalog_page_4_item_4_53_buy_button, petshopcatalog_page_4_item_4_55_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_5, petshopcatalog_page_5_secret_0_button, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_5_item_4_56_buy_button, petshopcatalog_page_5_item_4_141_buy_button, petshopcatalog_page_5_item_4_140_buy_button, petshopcatalog_page_5_item_4_139_buy_button, petshopcatalog_page_5_item_4_102_buy_button, petshopcatalog_page_5_item_4_101_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_6, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_6_item_4_149_buy_button, petshopcatalog_page_6_item_4_152_buy_button, petshopcatalog_page_6_item_4_151_buy_button, petshopcatalog_page_6_item_4_150_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_7, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_7_item_0_14_buy_button, petshopcatalog_page_7_item_0_15_buy_button, petshopcatalog_page_7_item_0_16_buy_button, petshopcatalog_page_7_item_0_18_buy_button, petshopcatalog_page_7_item_0_20_buy_button, petshopcatalog_page_7_item_0_17_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_8, petshopcatalog_page_8_secret_1_button, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_8_item_0_19_buy_button, petshopcatalog_page_8_item_0_22_buy_button, petshopcatalog_page_8_item_0_23_buy_button, petshopcatalog_page_8_item_0_21_buy_button, petshopcatalog_page_8_item_0_134_buy_button, petshopcatalog_page_8_item_0_133_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_9, petshopcatalog_house_colours, petshopcatalog_page_9_red_colour_button, petshopcatalog_page_9_orange_colour_button, petshopcatalog_page_9_yellow_colour_button, petshopcatalog_page_9_green_colour_button, petshopcatalog_page_9_blue_colour_button, petshopcatalog_page_9_purple_colour_button, petshopcatalog_page_9_pink_colour_button, petshopcatalog_page_9_brown_colour_button, petshopcatalog_page_9_white_colour_button, petshopcatalog_page_9_secret_0_button, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_9_house_buy_button, petshopcatalog_page_9_item_1_225_buy_button, petshopcatalog_page_9_item_1_214_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_10, petshopcatalog_bed_colours, petshopcatalog_page_10_red_colour_button, petshopcatalog_page_10_orange_colour_button, petshopcatalog_page_10_yellow_colour_button, petshopcatalog_page_10_green_colour_button, petshopcatalog_page_10_blue_colour_button, petshopcatalog_page_10_purple_colour_button, petshopcatalog_page_10_pink_colour_button, petshopcatalog_page_10_brown_colour_button, petshopcatalog_page_10_white_colour_button, petshopcatalog_page_10_secret_0_button, petshopcatalog_close_button_2, petshopcatalog_next_button_2, petshopcatalog_previous_button_1, petshopcatalog_page_10_bed_buy_button, petshopcatalog_page_10_item_1_617_buy_button, petshopcatalog_page_10_item_1_211_buy_button, petshopcatalog_page_10_item_1_226_buy_button, petshopcatalog_coins, petshopcatalog_coins_text],
			[petshopcatalog_page_11, petshopcatalog_close_button_3, petshopcatalog_previous_button_2]
		];

		const secrets = {
			"2_secret_0": [petshopcatalog_secret_overlay, petshopcatalog_secret_2_secret_0, petshopcatalog_secret_2_secret_0_item_0_24_buy_button, petshopcatalog_secret_2_secret_0_item_0_25_buy_button, petshopcatalog_secret_2_secret_0_close_button],
			"5_secret_0": [petshopcatalog_secret_overlay, petshopcatalog_secret_5_secret_0, petshopcatalog_secret_5_secret_0_item_1_220_buy_button, petshopcatalog_secret_5_secret_0_close_button],
			"8_secret_1": [petshopcatalog_secret_overlay, petshopcatalog_secret_8_secret_1, petshopcatalog_secret_8_secret_1_item_1_212_buy_button, petshopcatalog_secret_8_secret_1_close_button],
			"9_secret_0": [petshopcatalog_secret_overlay, petshopcatalog_secret_9_secret_0, petshopcatalog_secret_9_secret_0_item_1_204_buy_button, petshopcatalog_secret_9_secret_0_close_button],
			"10_secret_0": [petshopcatalog_secret_overlay, petshopcatalog_secret_10_secret_0, petshopcatalog_secret_10_secret_0_item_1_202_buy_button, petshopcatalog_secret_10_secret_0_close_button]
		};

		// Setting all interactives sprites starts here
		petshopcatalog_overlay.setInteractive();
		petshopcatalog_secret_overlay.setInteractive();
		petshopcatalog_close_button_1.setInteractive({ useHandCursor: true });
		petshopcatalog_next_button_1.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_secret_0_button.setInteractive({ useHandCursor: true });
		petshopcatalog_close_button_2.setInteractive({ useHandCursor: true });
		petshopcatalog_next_button_2.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_26_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_10_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_76_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_75_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_138_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_136_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_137_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_135_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_154_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_12_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_74_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_2_item_0_156_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_previous_button_1.setInteractive({ useHandCursor: true });
		petshopcatalog_page_3_item_4_71_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_3_item_4_73_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_3_item_4_72_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_3_item_4_47_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_48_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_68_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_49_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_51_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_52_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_54_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_53_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_4_item_4_55_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_secret_0_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_item_4_56_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_item_4_141_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_item_4_140_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_item_4_139_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_item_4_102_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_5_item_4_101_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_6_item_4_149_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_6_item_4_152_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_6_item_4_151_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_6_item_4_150_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_7_item_0_14_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_7_item_0_15_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_7_item_0_16_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_7_item_0_18_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_7_item_0_20_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_7_item_0_17_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_secret_1_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_item_0_19_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_item_0_22_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_item_0_23_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_item_0_21_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_item_0_134_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_8_item_0_133_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_secret_0_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_house_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_item_1_225_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_item_1_214_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_secret_0_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_bed_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_item_1_617_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_item_1_211_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_item_1_226_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_close_button_3.setInteractive({ useHandCursor: true });
		petshopcatalog_previous_button_2.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_2_secret_0_item_0_24_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_2_secret_0_item_0_25_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_2_secret_0_close_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_5_secret_0_item_1_220_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_5_secret_0_close_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_8_secret_1_item_1_212_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_8_secret_1_close_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_9_secret_0_item_1_204_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_9_secret_0_close_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_10_secret_0_item_1_202_buy_button.setInteractive({ useHandCursor: true });
		petshopcatalog_secret_10_secret_0_close_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_red_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_orange_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_yellow_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_green_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_blue_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_purple_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_pink_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_brown_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_9_white_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_red_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_orange_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_yellow_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_green_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_blue_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_purple_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_pink_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_brown_colour_button.setInteractive({ useHandCursor: true });
		petshopcatalog_page_10_white_colour_button.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		petshopcatalog_page_2_secret_0_button.on("pointerup", () => {
			showCatalogSecret(secrets, "2_secret_0");
		});

		petshopcatalog_page_2_item_0_26_buy_button.on("pointerup", () => {
			// TODO: buy item 26 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_10_buy_button.on("pointerup", () => {
			// TODO: buy item 10 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_76_buy_button.on("pointerup", () => {
			// TODO: buy item 76 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_75_buy_button.on("pointerup", () => {
			// TODO: buy item 75 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_138_buy_button.on("pointerup", () => {
			// TODO: buy item 138 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_136_buy_button.on("pointerup", () => {
			// TODO: buy item 136 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_137_buy_button.on("pointerup", () => {
			// TODO: buy item 137 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_135_buy_button.on("pointerup", () => {
			// TODO: buy item 135 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_154_buy_button.on("pointerup", () => {
			// TODO: buy item 154 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_12_buy_button.on("pointerup", () => {
			// TODO: buy item 12 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_74_buy_button.on("pointerup", () => {
			// TODO: buy item 74 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_2_item_0_156_buy_button.on("pointerup", () => {
			// TODO: buy item 156 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_3_item_4_71_buy_button.on("pointerup", () => {
			// TODO: buy item 71 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_3_item_4_73_buy_button.on("pointerup", () => {
			// TODO: buy item 73 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_3_item_4_72_buy_button.on("pointerup", () => {
			// TODO: buy item 72 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_3_item_4_47_buy_button.on("pointerup", () => {
			// TODO: buy item 47 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_48_buy_button.on("pointerup", () => {
			// TODO: buy item 48 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_68_buy_button.on("pointerup", () => {
			// TODO: buy item 68 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_49_buy_button.on("pointerup", () => {
			// TODO: buy item 49 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_51_buy_button.on("pointerup", () => {
			// TODO: buy item 51 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_52_buy_button.on("pointerup", () => {
			// TODO: buy item 52 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_54_buy_button.on("pointerup", () => {
			// TODO: buy item 54 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_53_buy_button.on("pointerup", () => {
			// TODO: buy item 53 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_4_item_4_55_buy_button.on("pointerup", () => {
			// TODO: buy item 55 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_5_secret_0_button.on("pointerup", () => {
			showCatalogSecret(secrets, "5_secret_0");
		});

		petshopcatalog_page_5_item_4_56_buy_button.on("pointerup", () => {
			// TODO: buy item 56 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_5_item_4_141_buy_button.on("pointerup", () => {
			// TODO: buy item 141 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_5_item_4_140_buy_button.on("pointerup", () => {
			// TODO: buy item 140 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_5_item_4_139_buy_button.on("pointerup", () => {
			// TODO: buy item 139 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_5_item_4_102_buy_button.on("pointerup", () => {
			// TODO: buy item 102 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_5_item_4_101_buy_button.on("pointerup", () => {
			// TODO: buy item 101 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_6_item_4_149_buy_button.on("pointerup", () => {
			// TODO: buy item 149 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_6_item_4_152_buy_button.on("pointerup", () => {
			// TODO: buy item 152 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_6_item_4_151_buy_button.on("pointerup", () => {
			// TODO: buy item 151 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_6_item_4_150_buy_button.on("pointerup", () => {
			// TODO: buy item 150 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalog_page_7_item_0_14_buy_button.on("pointerup", () => {
			// TODO: buy item 14 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_7_item_0_15_buy_button.on("pointerup", () => {
			// TODO: buy item 15 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_7_item_0_16_buy_button.on("pointerup", () => {
			// TODO: buy item 16 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_7_item_0_18_buy_button.on("pointerup", () => {
			// TODO: buy item 18 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_7_item_0_20_buy_button.on("pointerup", () => {
			// TODO: buy item 20 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_7_item_0_17_buy_button.on("pointerup", () => {
			// TODO: buy item 17 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_8_secret_1_button.on("pointerup", () => {
			showCatalogSecret(secrets, "8_secret_1");
		});

		petshopcatalog_page_8_item_0_19_buy_button.on("pointerup", () => {
			// TODO: buy item 19 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_8_item_0_22_buy_button.on("pointerup", () => {
			// TODO: buy item 22 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_8_item_0_23_buy_button.on("pointerup", () => {
			// TODO: buy item 23 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_8_item_0_21_buy_button.on("pointerup", () => {
			// TODO: buy item 21 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_8_item_0_134_buy_button.on("pointerup", () => {
			// TODO: buy item 134 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_8_item_0_133_buy_button.on("pointerup", () => {
			// TODO: buy item 133 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_page_9_secret_0_button.on("pointerup", () => {
			showCatalogSecret(secrets, "9_secret_0");
		});

		petshopcatalog_page_9_house_buy_button.on("pointerup", () => {
			// TODO: buy PUFFLE_HOUSE_ITEMS[petshopcatalog_house_colours.colour] (catalog type 1)
		});

		petshopcatalog_page_9_item_1_225_buy_button.on("pointerup", () => {
			// TODO: buy item 225 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_page_9_item_1_214_buy_button.on("pointerup", () => {
			// TODO: buy item 214 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_page_10_secret_0_button.on("pointerup", () => {
			showCatalogSecret(secrets, "10_secret_0");
		});

		petshopcatalog_page_10_bed_buy_button.on("pointerup", () => {
			// TODO: buy PUFFLE_BED_ITEMS[petshopcatalog_bed_colours.colour] (catalog type 1)
		});

		petshopcatalog_page_10_item_1_617_buy_button.on("pointerup", () => {
			// TODO: buy item 617 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_page_10_item_1_211_buy_button.on("pointerup", () => {
			// TODO: buy item 211 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_page_10_item_1_226_buy_button.on("pointerup", () => {
			// TODO: buy item 226 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_2_secret_0_item_0_24_buy_button.on("pointerup", () => {
			// TODO: buy item 24 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_2_secret_0_item_0_25_buy_button.on("pointerup", () => {
			// TODO: buy item 25 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_2_secret_0_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalog_secret_5_secret_0_item_1_220_buy_button.on("pointerup", () => {
			// TODO: buy item 220 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_5_secret_0_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalog_secret_8_secret_1_item_1_212_buy_button.on("pointerup", () => {
			// TODO: buy item 212 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_8_secret_1_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalog_secret_9_secret_0_item_1_204_buy_button.on("pointerup", () => {
			// TODO: buy item 204 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_9_secret_0_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalog_secret_10_secret_0_item_1_202_buy_button.on("pointerup", () => {
			// TODO: buy item 202 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalog_secret_10_secret_0_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalog_close_button_1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PET_SHOP);
		});

		petshopcatalog_next_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		petshopcatalog_close_button_2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PET_SHOP);
		});

		petshopcatalog_next_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		petshopcatalog_previous_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		petshopcatalog_close_button_3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PET_SHOP);
		});

		petshopcatalog_previous_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		petshopcatalog_page_9_red_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "red");
		});

		petshopcatalog_page_9_orange_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "orange");
		});

		petshopcatalog_page_9_yellow_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "yellow");
		});

		petshopcatalog_page_9_green_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "green");
		});

		petshopcatalog_page_9_blue_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "blue");
		});

		petshopcatalog_page_9_purple_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "purple");
		});

		petshopcatalog_page_9_pink_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "pink");
		});

		petshopcatalog_page_9_brown_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "brown");
		});

		petshopcatalog_page_9_white_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_house_colours, "white");
		});

		petshopcatalog_page_10_red_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "red");
		});

		petshopcatalog_page_10_orange_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "orange");
		});

		petshopcatalog_page_10_yellow_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "yellow");
		});

		petshopcatalog_page_10_green_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "green");
		});

		petshopcatalog_page_10_blue_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "blue");
		});

		petshopcatalog_page_10_purple_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "purple");
		});

		petshopcatalog_page_10_pink_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "pink");
		});

		petshopcatalog_page_10_brown_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "brown");
		});

		petshopcatalog_page_10_white_colour_button.on("pointerup", () => {
			selectCatalogColour(petshopcatalog_bed_colours, "white");
		});

		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_PET_SHOP);
	}
}
