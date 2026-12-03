import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_COSTUME } from "../../sceneNames";
import { goToCatalogPage, hideCatalogSecrets, showCatalogSecret, turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class CostumeCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_COSTUME);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "costumecatalog",
			paths: ["assets/catalogs/costume/costumecatalog-pack.json"]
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

		// costumecatalog_overlay
		const costumecatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		costumecatalog_overlay.setOrigin(0, 0);

		// costumecatalog_page_1
		const costumecatalog_page_1 = this.add.image(433, 20, "costumecatalog", "costumecatalog/page1");
		costumecatalog_page_1.setOrigin(0, 0);

		// costumecatalog_next_button_1
		const costumecatalog_next_button_1 = this.add.zone(1058.5, 737.5, 125, 227);

		// costumecatalog_close_button_1
		const costumecatalog_close_button_1 = this.add.zone(1121, 46, 52, 52);

		// costumecatalog_page_2
		const costumecatalog_page_2 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page2");
		costumecatalog_page_2.setOrigin(0, 0);
		costumecatalog_page_2.visible = false;

		// costumecatalog_close_button_2
		const costumecatalog_close_button_2 = this.add.zone(1437, 44.5, 52, 51);
		costumecatalog_close_button_2.visible = false;

		// costumecatalog_contents_stage_01_button
		const costumecatalog_contents_stage_01_button = this.add.zone(1110.5, 158, 393, 30);
		costumecatalog_contents_stage_01_button.visible = false;

		// costumecatalog_contents_stage_02_button
		const costumecatalog_contents_stage_02_button = this.add.zone(1117, 201.5, 380, 29);
		costumecatalog_contents_stage_02_button.visible = false;

		// costumecatalog_contents_stage_03_button
		const costumecatalog_contents_stage_03_button = this.add.zone(1117, 245.5, 380, 29);
		costumecatalog_contents_stage_03_button.visible = false;

		// costumecatalog_contents_stage_04_button
		const costumecatalog_contents_stage_04_button = this.add.zone(1110.5, 289.5, 393, 29);
		costumecatalog_contents_stage_04_button.visible = false;

		// costumecatalog_contents_stage_05_button
		const costumecatalog_contents_stage_05_button = this.add.zone(1117, 331.5, 380, 31);
		costumecatalog_contents_stage_05_button.visible = false;

		// costumecatalog_contents_stage_06_button
		const costumecatalog_contents_stage_06_button = this.add.zone(1117, 371.5, 380, 29);
		costumecatalog_contents_stage_06_button.visible = false;

		// costumecatalog_contents_stage_07_button
		const costumecatalog_contents_stage_07_button = this.add.zone(1117, 413, 380, 30);
		costumecatalog_contents_stage_07_button.visible = false;

		// costumecatalog_contents_stage_08_button
		const costumecatalog_contents_stage_08_button = this.add.zone(1116.5, 458, 285, 30);
		costumecatalog_contents_stage_08_button.visible = false;

		// costumecatalog_contents_stage_09_button
		const costumecatalog_contents_stage_09_button = this.add.zone(1117, 498, 380, 30);
		costumecatalog_contents_stage_09_button.visible = false;

		// costumecatalog_contents_stage_10_button
		const costumecatalog_contents_stage_10_button = this.add.zone(1117, 542, 380, 30);
		costumecatalog_contents_stage_10_button.visible = false;

		// costumecatalog_contents_stage_11_button
		const costumecatalog_contents_stage_11_button = this.add.zone(1117, 582, 380, 30);
		costumecatalog_contents_stage_11_button.visible = false;

		// costumecatalog_contents_stage_12_button
		const costumecatalog_contents_stage_12_button = this.add.zone(1117, 626, 380, 30);
		costumecatalog_contents_stage_12_button.visible = false;

		// costumecatalog_contents_stage_13_button
		const costumecatalog_contents_stage_13_button = this.add.zone(1116.5, 663.5, 247, 31);
		costumecatalog_contents_stage_13_button.visible = false;

		// costumecatalog_contents_stage_14_button
		const costumecatalog_contents_stage_14_button = this.add.zone(1116.5, 711, 515, 30);
		costumecatalog_contents_stage_14_button.visible = false;

		// costumecatalog_contents_stage_15_button
		const costumecatalog_contents_stage_15_button = this.add.zone(1117, 754.5, 272, 31);
		costumecatalog_contents_stage_15_button.visible = false;

		// costumecatalog_previous_button_1
		const costumecatalog_previous_button_1 = this.add.zone(137.5, 737, 125, 226);
		costumecatalog_previous_button_1.visible = false;

		// costumecatalog_next_button_2
		const costumecatalog_next_button_2 = this.add.zone(1378, 738.5, 124, 227);
		costumecatalog_next_button_2.visible = false;

		// costumecatalog_page_3
		const costumecatalog_page_3 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page3");
		costumecatalog_page_3.setOrigin(0, 0);
		costumecatalog_page_3.visible = false;

		// costumecatalog_page_3_item_987_buy_button
		const costumecatalog_page_3_item_987_buy_button = this.add.zone(529, 281, 206, 202);
		costumecatalog_page_3_item_987_buy_button.visible = false;

		// costumecatalog_page_3_item_995_buy_button
		const costumecatalog_page_3_item_995_buy_button = this.add.zone(527.5, 704.5, 203, 203);
		costumecatalog_page_3_item_995_buy_button.visible = false;

		// costumecatalog_page_3_item_9120_buy_button
		const costumecatalog_page_3_item_9120_buy_button = this.add.zone(985.5, 702, 205, 206);
		costumecatalog_page_3_item_9120_buy_button.visible = false;

		// costumecatalog_page_3_item_9047_buy_button
		const costumecatalog_page_3_item_9047_buy_button = this.add.zone(1210.5, 487.5, 205, 203);
		costumecatalog_page_3_item_9047_buy_button.visible = false;

		// costumecatalog_page_3_item_9056_buy_button
		const costumecatalog_page_3_item_9056_buy_button = this.add.zone(985.5, 488, 205, 206);
		costumecatalog_page_3_item_9056_buy_button.visible = false;

		// costumecatalog_page_3_item_9039_buy_button
		const costumecatalog_page_3_item_9039_buy_button = this.add.zone(300.5, 490, 205, 206);
		costumecatalog_page_3_item_9039_buy_button.visible = false;

		// costumecatalog_page_3_item_9027_buy_button
		const costumecatalog_page_3_item_9027_buy_button = this.add.zone(530.5, 489, 205, 206);
		costumecatalog_page_3_item_9027_buy_button.visible = false;

		// costumecatalog_page_3_item_9002_buy_button
		const costumecatalog_page_3_item_9002_buy_button = this.add.zone(302.5, 702, 205, 206);
		costumecatalog_page_3_item_9002_buy_button.visible = false;

		// costumecatalog_page_3_item_998_buy_button
		const costumecatalog_page_3_item_998_buy_button = this.add.zone(985, 279.5, 206, 205);
		costumecatalog_page_3_item_998_buy_button.visible = false;

		// costumecatalog_page_3_item_9005_buy_button
		const costumecatalog_page_3_item_9005_buy_button = this.add.zone(1210, 280.5, 206, 203);
		costumecatalog_page_3_item_9005_buy_button.visible = false;

		// costumecatalog_page_4
		const costumecatalog_page_4 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page4");
		costumecatalog_page_4.setOrigin(0, 0);
		costumecatalog_page_4.visible = false;

		// costumecatalog_page_4_item_489_buy_button
		const costumecatalog_page_4_item_489_buy_button = this.add.zone(408.5, 352, 159, 48);
		costumecatalog_page_4_item_489_buy_button.visible = false;

		// costumecatalog_page_4_item_5031_buy_button
		const costumecatalog_page_4_item_5031_buy_button = this.add.zone(411.5, 622, 159, 48);
		costumecatalog_page_4_item_5031_buy_button.visible = false;

		// costumecatalog_page_5
		const costumecatalog_page_5 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page5");
		costumecatalog_page_5.setOrigin(0, 0);
		costumecatalog_page_5.visible = false;

		// costumecatalog_page_5_item_834_buy_button
		const costumecatalog_page_5_item_834_buy_button = this.add.zone(961.5, 637.5, 173, 51);
		costumecatalog_page_5_item_834_buy_button.visible = false;

		// costumecatalog_page_5_item_835_buy_button
		const costumecatalog_page_5_item_835_buy_button = this.add.zone(1230.5, 724.5, 173, 51);
		costumecatalog_page_5_item_835_buy_button.visible = false;

		// costumecatalog_page_5_item_190_buy_button
		const costumecatalog_page_5_item_190_buy_button = this.add.zone(1231, 448, 172, 52);
		costumecatalog_page_5_item_190_buy_button.visible = false;

		// costumecatalog_page_5_item_126_buy_button
		const costumecatalog_page_5_item_126_buy_button = this.add.zone(1228.5, 256.5, 173, 51);
		costumecatalog_page_5_item_126_buy_button.visible = false;

		// costumecatalog_page_5_item_675_buy_button
		const costumecatalog_page_5_item_675_buy_button = this.add.zone(965.5, 350, 173, 52);
		costumecatalog_page_5_item_675_buy_button.visible = false;

		// costumecatalog_page_5_secret_button
		const costumecatalog_page_5_secret_button = this.add.zone(969, 229, 100, 104);
		costumecatalog_page_5_secret_button.visible = false;

		// costumecatalog_page_6
		const costumecatalog_page_6 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page6");
		costumecatalog_page_6.setOrigin(0, 0);
		costumecatalog_page_6.visible = false;

		// costumecatalog_page_6_item_127_buy_button
		const costumecatalog_page_6_item_127_buy_button = this.add.zone(274, 538, 150, 46);
		costumecatalog_page_6_item_127_buy_button.visible = false;

		// costumecatalog_page_6_item_128_buy_button
		const costumecatalog_page_6_item_128_buy_button = this.add.zone(523.5, 736.5, 149, 45);
		costumecatalog_page_6_item_128_buy_button.visible = false;

		// costumecatalog_page_6_item_676_buy_button
		const costumecatalog_page_6_item_676_buy_button = this.add.zone(905, 257, 126, 42);
		costumecatalog_page_6_item_676_buy_button.visible = false;

		// costumecatalog_page_7
		const costumecatalog_page_7 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page7");
		costumecatalog_page_7.setOrigin(0, 0);
		costumecatalog_page_7.visible = false;

		// costumecatalog_page_7_item_665_buy_button
		const costumecatalog_page_7_item_665_buy_button = this.add.zone(982.5, 261, 159, 48);
		costumecatalog_page_7_item_665_buy_button.visible = false;

		// costumecatalog_page_7_item_786_buy_button
		const costumecatalog_page_7_item_786_buy_button = this.add.zone(982.5, 531, 159, 48);
		costumecatalog_page_7_item_786_buy_button.visible = false;

		// costumecatalog_page_7_item_327_buy_button
		const costumecatalog_page_7_item_327_buy_button = this.add.zone(982.5, 720, 159, 48);
		costumecatalog_page_7_item_327_buy_button.visible = false;

		// costumecatalog_page_7_item_787_buy_button
		const costumecatalog_page_7_item_787_buy_button = this.add.zone(1230.5, 738, 159, 48);
		costumecatalog_page_7_item_787_buy_button.visible = false;

		// costumecatalog_page_7_item_316_buy_button
		const costumecatalog_page_7_item_316_buy_button = this.add.zone(1230.5, 486, 159, 48);
		costumecatalog_page_7_item_316_buy_button.visible = false;

		// costumecatalog_page_7_item_432_buy_button
		const costumecatalog_page_7_item_432_buy_button = this.add.zone(1230.5, 230, 159, 48);
		costumecatalog_page_7_item_432_buy_button.visible = false;

		// costumecatalog_page_7_secret_button
		const costumecatalog_page_7_secret_button = this.add.zone(260, 213, 98, 104);
		costumecatalog_page_7_secret_button.visible = false;

		// costumecatalog_page_8
		const costumecatalog_page_8 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page8");
		costumecatalog_page_8.setOrigin(0, 0);
		costumecatalog_page_8.visible = false;

		// costumecatalog_page_8_item_789_buy_button
		const costumecatalog_page_8_item_789_buy_button = this.add.zone(954.5, 540, 159, 48);
		costumecatalog_page_8_item_789_buy_button.visible = false;

		// costumecatalog_page_8_item_788_buy_button
		const costumecatalog_page_8_item_788_buy_button = this.add.zone(1215.5, 547, 159, 48);
		costumecatalog_page_8_item_788_buy_button.visible = false;

		// costumecatalog_page_8_item_666_buy_button
		const costumecatalog_page_8_item_666_buy_button = this.add.zone(1215.5, 294, 159, 48);
		costumecatalog_page_8_item_666_buy_button.visible = false;

		// costumecatalog_page_8_item_715_buy_button
		const costumecatalog_page_8_item_715_buy_button = this.add.zone(1213.5, 735, 159, 48);
		costumecatalog_page_8_item_715_buy_button.visible = false;

		// costumecatalog_page_9
		const costumecatalog_page_9 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page9");
		costumecatalog_page_9.setOrigin(0, 0);
		costumecatalog_page_9.visible = false;

		// costumecatalog_page_9_item_123_buy_button
		const costumecatalog_page_9_item_123_buy_button = this.add.zone(989.5, 274, 159, 48);
		costumecatalog_page_9_item_123_buy_button.visible = false;

		// costumecatalog_page_9_item_302_buy_button
		const costumecatalog_page_9_item_302_buy_button = this.add.zone(989.5, 480, 159, 48);
		costumecatalog_page_9_item_302_buy_button.visible = false;

		// costumecatalog_page_9_item_765_buy_button
		const costumecatalog_page_9_item_765_buy_button = this.add.zone(989.5, 698, 159, 48);
		costumecatalog_page_9_item_765_buy_button.visible = false;

		// costumecatalog_page_9_item_124_buy_button
		const costumecatalog_page_9_item_124_buy_button = this.add.zone(1242.5, 274, 159, 48);
		costumecatalog_page_9_item_124_buy_button.visible = false;

		// costumecatalog_page_9_item_315_buy_button
		const costumecatalog_page_9_item_315_buy_button = this.add.zone(1242.5, 480, 159, 48);
		costumecatalog_page_9_item_315_buy_button.visible = false;

		// costumecatalog_page_9_item_766_buy_button
		const costumecatalog_page_9_item_766_buy_button = this.add.zone(1242.5, 698, 159, 48);
		costumecatalog_page_9_item_766_buy_button.visible = false;

		// costumecatalog_page_10
		const costumecatalog_page_10 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page10");
		costumecatalog_page_10.setOrigin(0, 0);
		costumecatalog_page_10.visible = false;

		// costumecatalog_page_10_item_767_buy_button
		const costumecatalog_page_10_item_767_buy_button = this.add.zone(987.5, 448, 159, 48);
		costumecatalog_page_10_item_767_buy_button.visible = false;

		// costumecatalog_page_10_item_113_buy_button
		const costumecatalog_page_10_item_113_buy_button = this.add.zone(1247.5, 257.5, 159, 47);
		costumecatalog_page_10_item_113_buy_button.visible = false;

		// costumecatalog_page_10_item_195_buy_button
		const costumecatalog_page_10_item_195_buy_button = this.add.zone(1246.5, 503, 159, 48);
		costumecatalog_page_10_item_195_buy_button.visible = false;

		// costumecatalog_page_11
		const costumecatalog_page_11 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page11");
		costumecatalog_page_11.setOrigin(0, 0);
		costumecatalog_page_11.visible = false;

		// costumecatalog_page_11_item_4455_buy_button
		const costumecatalog_page_11_item_4455_buy_button = this.add.zone(986.5, 772, 159, 48);
		costumecatalog_page_11_item_4455_buy_button.visible = false;

		// costumecatalog_page_11_item_4456_buy_button
		const costumecatalog_page_11_item_4456_buy_button = this.add.zone(1252.5, 478, 159, 48);
		costumecatalog_page_11_item_4456_buy_button.visible = false;

		// costumecatalog_page_11_item_6095_buy_button
		const costumecatalog_page_11_item_6095_buy_button = this.add.zone(1254.5, 646, 159, 48);
		costumecatalog_page_11_item_6095_buy_button.visible = false;

		// costumecatalog_page_11_item_4457_buy_button
		const costumecatalog_page_11_item_4457_buy_button = this.add.zone(993.5, 313, 159, 48);
		costumecatalog_page_11_item_4457_buy_button.visible = false;

		// costumecatalog_page_11_item_6096_buy_button
		const costumecatalog_page_11_item_6096_buy_button = this.add.zone(993.5, 463, 159, 48);
		costumecatalog_page_11_item_6096_buy_button.visible = false;

		// costumecatalog_page_12
		const costumecatalog_page_12 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page12");
		costumecatalog_page_12.setOrigin(0, 0);
		costumecatalog_page_12.visible = false;

		// costumecatalog_page_12_item_2003_buy_button
		const costumecatalog_page_12_item_2003_buy_button = this.add.zone(1226.5, 257, 159, 48);
		costumecatalog_page_12_item_2003_buy_button.visible = false;

		// costumecatalog_page_12_item_308_buy_button
		const costumecatalog_page_12_item_308_buy_button = this.add.zone(592.5, 255, 159, 48);
		costumecatalog_page_12_item_308_buy_button.visible = false;

		// costumecatalog_page_12_item_4114_buy_button
		const costumecatalog_page_12_item_4114_buy_button = this.add.zone(1226.5, 531.5, 159, 47);
		costumecatalog_page_12_item_4114_buy_button.visible = false;

		// costumecatalog_page_12_item_367_buy_button
		const costumecatalog_page_12_item_367_buy_button = this.add.zone(1228.5, 729, 159, 48);
		costumecatalog_page_12_item_367_buy_button.visible = false;

		// costumecatalog_page_12_item_132_buy_button
		const costumecatalog_page_12_item_132_buy_button = this.add.zone(972.5, 260, 159, 48);
		costumecatalog_page_12_item_132_buy_button.visible = false;

		// costumecatalog_page_12_item_4113_buy_button
		const costumecatalog_page_12_item_4113_buy_button = this.add.zone(970.5, 532, 159, 48);
		costumecatalog_page_12_item_4113_buy_button.visible = false;

		// costumecatalog_page_12_item_364_buy_button
		const costumecatalog_page_12_item_364_buy_button = this.add.zone(972.5, 731, 159, 48);
		costumecatalog_page_12_item_364_buy_button.visible = false;

		// costumecatalog_page_13
		const costumecatalog_page_13 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page13");
		costumecatalog_page_13.setOrigin(0, 0);
		costumecatalog_page_13.visible = false;

		// costumecatalog_page_13_item_1076_buy_button
		const costumecatalog_page_13_item_1076_buy_button = this.add.zone(205.5, 370, 159, 48);
		costumecatalog_page_13_item_1076_buy_button.visible = false;

		// costumecatalog_page_13_item_768_buy_button
		const costumecatalog_page_13_item_768_buy_button = this.add.zone(209.5, 612, 159, 48);
		costumecatalog_page_13_item_768_buy_button.visible = false;

		// costumecatalog_page_13_item_1077_buy_button
		const costumecatalog_page_13_item_1077_buy_button = this.add.zone(419.5, 518, 159, 48);
		costumecatalog_page_13_item_1077_buy_button.visible = false;

		// costumecatalog_page_13_item_3029_buy_button
		const costumecatalog_page_13_item_3029_buy_button = this.add.zone(612.5, 364, 159, 48);
		costumecatalog_page_13_item_3029_buy_button.visible = false;

		// costumecatalog_page_13_item_5044_buy_button
		const costumecatalog_page_13_item_5044_buy_button = this.add.zone(614.5, 541, 159, 48);
		costumecatalog_page_13_item_5044_buy_button.visible = false;

		// costumecatalog_page_13_item_4110_buy_button
		const costumecatalog_page_13_item_4110_buy_button = this.add.zone(417.5, 732, 159, 48);
		costumecatalog_page_13_item_4110_buy_button.visible = false;

		// costumecatalog_page_14
		const costumecatalog_page_14 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page14");
		costumecatalog_page_14.setOrigin(0, 0);
		costumecatalog_page_14.visible = false;

		// costumecatalog_page_14_item_4112_buy_button
		const costumecatalog_page_14_item_4112_buy_button = this.add.zone(257.5, 549, 149, 46);
		costumecatalog_page_14_item_4112_buy_button.visible = false;

		// costumecatalog_page_14_item_4111_buy_button
		const costumecatalog_page_14_item_4111_buy_button = this.add.zone(541, 547.5, 150, 45);
		costumecatalog_page_14_item_4111_buy_button.visible = false;

		// costumecatalog_page_15
		const costumecatalog_page_15 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page15");
		costumecatalog_page_15.setOrigin(0, 0);
		costumecatalog_page_15.visible = false;

		// costumecatalog_page_15_item_1056_buy_button
		const costumecatalog_page_15_item_1056_buy_button = this.add.zone(289.5, 447, 159, 48);
		costumecatalog_page_15_item_1056_buy_button.visible = false;

		// costumecatalog_page_15_item_4086_buy_button
		const costumecatalog_page_15_item_4086_buy_button = this.add.zone(291.5, 709, 159, 48);
		costumecatalog_page_15_item_4086_buy_button.visible = false;

		// costumecatalog_page_15_item_4085_buy_button
		const costumecatalog_page_15_item_4085_buy_button = this.add.zone(531.5, 708, 159, 48);
		costumecatalog_page_15_item_4085_buy_button.visible = false;

		// costumecatalog_page_15_item_1057_buy_button
		const costumecatalog_page_15_item_1057_buy_button = this.add.zone(528.5, 446, 159, 48);
		costumecatalog_page_15_item_1057_buy_button.visible = false;

		// costumecatalog_page_16
		const costumecatalog_page_16 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page16");
		costumecatalog_page_16.setOrigin(0, 0);
		costumecatalog_page_16.visible = false;

		// costumecatalog_page_16_item_4015_buy_button
		const costumecatalog_page_16_item_4015_buy_button = this.add.zone(1107.5, 438, 159, 48);
		costumecatalog_page_16_item_4015_buy_button.visible = false;

		// costumecatalog_page_16_item_347_buy_button
		const costumecatalog_page_16_item_347_buy_button = this.add.zone(1107.5, 626, 159, 48);
		costumecatalog_page_16_item_347_buy_button.visible = false;

		// costumecatalog_page_16_item_244_buy_button
		const costumecatalog_page_16_item_244_buy_button = this.add.zone(627, 298, 134, 44);
		costumecatalog_page_16_item_244_buy_button.visible = false;

		// costumecatalog_page_17
		const costumecatalog_page_17 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page17");
		costumecatalog_page_17.setOrigin(0, 0);
		costumecatalog_page_17.visible = false;

		// costumecatalog_page_17_item_1010_buy_button
		const costumecatalog_page_17_item_1010_buy_button = this.add.zone(950.5, 264, 159, 48);
		costumecatalog_page_17_item_1010_buy_button.visible = false;

		// costumecatalog_page_17_item_181_buy_button
		const costumecatalog_page_17_item_181_buy_button = this.add.zone(950.5, 470, 159, 48);
		costumecatalog_page_17_item_181_buy_button.visible = false;

		// costumecatalog_page_17_item_842_buy_button
		const costumecatalog_page_17_item_842_buy_button = this.add.zone(944.5, 732, 159, 48);
		costumecatalog_page_17_item_842_buy_button.visible = false;

		// costumecatalog_page_17_item_1009_buy_button
		const costumecatalog_page_17_item_1009_buy_button = this.add.zone(1226.5, 258, 159, 48);
		costumecatalog_page_17_item_1009_buy_button.visible = false;

		// costumecatalog_page_17_item_4012_buy_button
		const costumecatalog_page_17_item_4012_buy_button = this.add.zone(1226.5, 494, 159, 48);
		costumecatalog_page_17_item_4012_buy_button.visible = false;

		// costumecatalog_page_17_item_5003_buy_button
		const costumecatalog_page_17_item_5003_buy_button = this.add.zone(1226.5, 726, 159, 48);
		costumecatalog_page_17_item_5003_buy_button.visible = false;

		// costumecatalog_page_18
		const costumecatalog_page_18 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page18");
		costumecatalog_page_18.setOrigin(0, 0);
		costumecatalog_page_18.visible = false;

		// costumecatalog_page_18_item_1011_buy_button
		const costumecatalog_page_18_item_1011_buy_button = this.add.zone(549.5, 316, 159, 48);
		costumecatalog_page_18_item_1011_buy_button.visible = false;

		// costumecatalog_page_18_item_3005_buy_button
		const costumecatalog_page_18_item_3005_buy_button = this.add.zone(549.5, 502, 159, 48);
		costumecatalog_page_18_item_3005_buy_button.visible = false;

		// costumecatalog_page_18_item_4013_buy_button
		const costumecatalog_page_18_item_4013_buy_button = this.add.zone(546.5, 739, 159, 48);
		costumecatalog_page_18_item_4013_buy_button.visible = false;

		// costumecatalog_page_18_item_6008_buy_button
		const costumecatalog_page_18_item_6008_buy_button = this.add.zone(253.5, 737, 159, 48);
		costumecatalog_page_18_item_6008_buy_button.visible = false;

		// costumecatalog_page_18_item_1012_buy_button
		const costumecatalog_page_18_item_1012_buy_button = this.add.zone(254.5, 328, 159, 48);
		costumecatalog_page_18_item_1012_buy_button.visible = false;

		// costumecatalog_page_18_item_4014_buy_button
		const costumecatalog_page_18_item_4014_buy_button = this.add.zone(254.5, 559, 159, 48);
		costumecatalog_page_18_item_4014_buy_button.visible = false;

		// costumecatalog_page_19
		const costumecatalog_page_19 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page19");
		costumecatalog_page_19.setOrigin(0, 0);
		costumecatalog_page_19.visible = false;

		// costumecatalog_page_19_item_1023_buy_button
		const costumecatalog_page_19_item_1023_buy_button = this.add.zone(1240.5, 257, 159, 48);
		costumecatalog_page_19_item_1023_buy_button.visible = false;

		// costumecatalog_page_19_item_4036_buy_button
		const costumecatalog_page_19_item_4036_buy_button = this.add.zone(1240.5, 517, 159, 48);
		costumecatalog_page_19_item_4036_buy_button.visible = false;

		// costumecatalog_page_19_item_301_buy_button
		const costumecatalog_page_19_item_301_buy_button = this.add.zone(1240.5, 733, 159, 48);
		costumecatalog_page_19_item_301_buy_button.visible = false;

		// costumecatalog_page_19_item_1025_buy_button
		const costumecatalog_page_19_item_1025_buy_button = this.add.zone(983.5, 256.5, 159, 47);
		costumecatalog_page_19_item_1025_buy_button.visible = false;

		// costumecatalog_page_19_item_4038_buy_button
		const costumecatalog_page_19_item_4038_buy_button = this.add.zone(983.5, 514, 159, 48);
		costumecatalog_page_19_item_4038_buy_button.visible = false;

		// costumecatalog_page_19_item_3008_buy_button
		const costumecatalog_page_19_item_3008_buy_button = this.add.zone(983.5, 734, 159, 48);
		costumecatalog_page_19_item_3008_buy_button.visible = false;

		// costumecatalog_page_20
		const costumecatalog_page_20 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page20");
		costumecatalog_page_20.setOrigin(0, 0);
		costumecatalog_page_20.visible = false;

		// costumecatalog_page_20_item_4039_buy_button
		const costumecatalog_page_20_item_4039_buy_button = this.add.zone(947.5, 460, 159, 48);
		costumecatalog_page_20_item_4039_buy_button.visible = false;

		// costumecatalog_page_20_item_6010_buy_button
		const costumecatalog_page_20_item_6010_buy_button = this.add.zone(947.5, 628, 159, 48);
		costumecatalog_page_20_item_6010_buy_button.visible = false;

		// costumecatalog_page_20_item_1024_buy_button
		const costumecatalog_page_20_item_1024_buy_button = this.add.zone(1216.5, 311, 159, 48);
		costumecatalog_page_20_item_1024_buy_button.visible = false;

		// costumecatalog_page_20_item_4037_buy_button
		const costumecatalog_page_20_item_4037_buy_button = this.add.zone(1216.5, 657, 159, 48);
		costumecatalog_page_20_item_4037_buy_button.visible = false;

		// costumecatalog_page_21
		const costumecatalog_page_21 = this.add.image(9, 19, "costumecatalog", "costumecatalog/page21");
		costumecatalog_page_21.setOrigin(0, 0);
		costumecatalog_page_21.visible = false;

		// costumecatalog_page_21_item_1015_buy_button
		const costumecatalog_page_21_item_1015_buy_button = this.add.zone(990.5, 352, 159, 48);
		costumecatalog_page_21_item_1015_buy_button.visible = false;

		// costumecatalog_page_21_item_4018_buy_button
		const costumecatalog_page_21_item_4018_buy_button = this.add.zone(990.5, 597, 159, 48);
		costumecatalog_page_21_item_4018_buy_button.visible = false;

		// costumecatalog_page_21_item_4426_buy_button
		const costumecatalog_page_21_item_4426_buy_button = this.add.zone(1226.5, 497, 159, 48);
		costumecatalog_page_21_item_4426_buy_button.visible = false;

		// costumecatalog_page_22
		const costumecatalog_page_22 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page22");
		costumecatalog_page_22.setOrigin(0, 0);
		costumecatalog_page_22.visible = false;

		// costumecatalog_page_22_item_479_buy_button
		const costumecatalog_page_22_item_479_buy_button = this.add.zone(973.5, 282.5, 159, 47);
		costumecatalog_page_22_item_479_buy_button.visible = false;

		// costumecatalog_page_22_item_771_buy_button
		const costumecatalog_page_22_item_771_buy_button = this.add.zone(1240.5, 282, 159, 48);
		costumecatalog_page_22_item_771_buy_button.visible = false;

		// costumecatalog_page_22_item_658_buy_button
		const costumecatalog_page_22_item_658_buy_button = this.add.zone(971.5, 513, 159, 48);
		costumecatalog_page_22_item_658_buy_button.visible = false;

		// costumecatalog_page_22_item_254_buy_button
		const costumecatalog_page_22_item_254_buy_button = this.add.zone(1241.5, 523, 159, 48);
		costumecatalog_page_22_item_254_buy_button.visible = false;

		// costumecatalog_page_22_item_110_buy_button
		const costumecatalog_page_22_item_110_buy_button = this.add.zone(967.5, 739, 159, 48);
		costumecatalog_page_22_item_110_buy_button.visible = false;

		// costumecatalog_page_22_item_4004_buy_button
		const costumecatalog_page_22_item_4004_buy_button = this.add.zone(1237.5, 737, 159, 48);
		costumecatalog_page_22_item_4004_buy_button.visible = false;

		// costumecatalog_page_23
		const costumecatalog_page_23 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page23");
		costumecatalog_page_23.setOrigin(0, 0);
		costumecatalog_page_23.visible = false;

		// costumecatalog_page_23_item_722_buy_button
		const costumecatalog_page_23_item_722_buy_button = this.add.zone(275.5, 365, 159, 48);
		costumecatalog_page_23_item_722_buy_button.visible = false;

		// costumecatalog_page_23_item_3002_buy_button
		const costumecatalog_page_23_item_3002_buy_button = this.add.zone(273.5, 594, 159, 48);
		costumecatalog_page_23_item_3002_buy_button.visible = false;

		// costumecatalog_page_23_item_659_buy_button
		const costumecatalog_page_23_item_659_buy_button = this.add.zone(513.5, 412, 159, 48);
		costumecatalog_page_23_item_659_buy_button.visible = false;

		// costumecatalog_page_23_item_772_buy_button
		const costumecatalog_page_23_item_772_buy_button = this.add.zone(513.5, 696, 159, 48);
		costumecatalog_page_23_item_772_buy_button.visible = false;

		// costumecatalog_page_24
		const costumecatalog_page_24 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page24");
		costumecatalog_page_24.setOrigin(0, 0);
		costumecatalog_page_24.visible = false;

		// costumecatalog_page_25
		const costumecatalog_page_25 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page25");
		costumecatalog_page_25.setOrigin(0, 0);
		costumecatalog_page_25.visible = false;

		// costumecatalog_page_25_item_1199_buy_button
		const costumecatalog_page_25_item_1199_buy_button = this.add.zone(260.5, 315, 159, 48);
		costumecatalog_page_25_item_1199_buy_button.visible = false;

		// costumecatalog_page_25_item_4280_buy_button
		const costumecatalog_page_25_item_4280_buy_button = this.add.zone(260.5, 543, 159, 48);
		costumecatalog_page_25_item_4280_buy_button.visible = false;

		// costumecatalog_page_25_item_122_buy_button
		const costumecatalog_page_25_item_122_buy_button = this.add.zone(950.5, 281, 159, 48);
		costumecatalog_page_25_item_122_buy_button.visible = false;

		// costumecatalog_page_25_item_276_buy_button
		const costumecatalog_page_25_item_276_buy_button = this.add.zone(947.5, 500, 159, 48);
		costumecatalog_page_25_item_276_buy_button.visible = false;

		// costumecatalog_page_25_item_120_buy_button
		const costumecatalog_page_25_item_120_buy_button = this.add.zone(529.5, 741, 159, 48);
		costumecatalog_page_25_item_120_buy_button.visible = false;

		// costumecatalog_page_25_item_266_buy_button
		const costumecatalog_page_25_item_266_buy_button = this.add.zone(942.5, 749, 159, 48);
		costumecatalog_page_25_item_266_buy_button.visible = false;

		// costumecatalog_page_25_item_1016_buy_button
		const costumecatalog_page_25_item_1016_buy_button = this.add.zone(1231.5, 290, 159, 48);
		costumecatalog_page_25_item_1016_buy_button.visible = false;

		// costumecatalog_page_25_item_4021_buy_button
		const costumecatalog_page_25_item_4021_buy_button = this.add.zone(1227.5, 741, 159, 48);
		costumecatalog_page_25_item_4021_buy_button.visible = false;

		// costumecatalog_page_25_item_2004_buy_button
		const costumecatalog_page_25_item_2004_buy_button = this.add.zone(1228.5, 506, 159, 48);
		costumecatalog_page_25_item_2004_buy_button.visible = false;

		// costumecatalog_page_25_item_458_buy_button
		const costumecatalog_page_25_item_458_buy_button = this.add.zone(537.5, 291, 159, 48);
		costumecatalog_page_25_item_458_buy_button.visible = false;

		// costumecatalog_page_25_item_245_buy_button
		const costumecatalog_page_25_item_245_buy_button = this.add.zone(253.5, 768, 159, 48);
		costumecatalog_page_25_item_245_buy_button.visible = false;

		// costumecatalog_page_25_item_268_buy_button
		const costumecatalog_page_25_item_268_buy_button = this.add.zone(539.5, 520, 159, 48);
		costumecatalog_page_25_item_268_buy_button.visible = false;

		// costumecatalog_page_26
		const costumecatalog_page_26 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page26");
		costumecatalog_page_26.setOrigin(0, 0);
		costumecatalog_page_26.visible = false;

		// costumecatalog_page_26_item_1116_buy_button
		const costumecatalog_page_26_item_1116_buy_button = this.add.zone(970.5, 260, 159, 48);
		costumecatalog_page_26_item_1116_buy_button.visible = false;

		// costumecatalog_page_26_item_2016_buy_button
		const costumecatalog_page_26_item_2016_buy_button = this.add.zone(970.5, 478, 159, 48);
		costumecatalog_page_26_item_2016_buy_button.visible = false;

		// costumecatalog_page_26_item_4192_buy_button
		const costumecatalog_page_26_item_4192_buy_button = this.add.zone(969.5, 725.5, 159, 47);
		costumecatalog_page_26_item_4192_buy_button.visible = false;

		// costumecatalog_page_26_item_1114_buy_button
		const costumecatalog_page_26_item_1114_buy_button = this.add.zone(1238.5, 302, 159, 48);
		costumecatalog_page_26_item_1114_buy_button.visible = false;

		// costumecatalog_page_26_item_4190_buy_button
		const costumecatalog_page_26_item_4190_buy_button = this.add.zone(1238.5, 545, 159, 48);
		costumecatalog_page_26_item_4190_buy_button.visible = false;

		// costumecatalog_page_26_item_6033_buy_button
		const costumecatalog_page_26_item_6033_buy_button = this.add.zone(1234.5, 737, 159, 48);
		costumecatalog_page_26_item_6033_buy_button.visible = false;

		// costumecatalog_page_26_secret_button
		const costumecatalog_page_26_secret_button = this.add.zone(198, 335, 98, 104);
		costumecatalog_page_26_secret_button.visible = false;

		// costumecatalog_page_27
		const costumecatalog_page_27 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page27");
		costumecatalog_page_27.setOrigin(0, 0);
		costumecatalog_page_27.visible = false;

		// costumecatalog_page_27_item_1115_buy_button
		const costumecatalog_page_27_item_1115_buy_button = this.add.zone(253.5, 314.5, 159, 47);
		costumecatalog_page_27_item_1115_buy_button.visible = false;

		// costumecatalog_page_27_item_3041_buy_button
		const costumecatalog_page_27_item_3041_buy_button = this.add.zone(253.5, 530, 159, 48);
		costumecatalog_page_27_item_3041_buy_button.visible = false;

		// costumecatalog_page_27_item_1117_buy_button
		const costumecatalog_page_27_item_1117_buy_button = this.add.zone(530.5, 206, 159, 48);
		costumecatalog_page_27_item_1117_buy_button.visible = false;

		// costumecatalog_page_27_item_2017_buy_button
		const costumecatalog_page_27_item_2017_buy_button = this.add.zone(525.5, 387, 159, 48);
		costumecatalog_page_27_item_2017_buy_button.visible = false;

		// costumecatalog_page_27_item_4194_buy_button
		const costumecatalog_page_27_item_4194_buy_button = this.add.zone(519.5, 634, 159, 48);
		costumecatalog_page_27_item_4194_buy_button.visible = false;

		// costumecatalog_page_27_item_4191_buy_button
		const costumecatalog_page_27_item_4191_buy_button = this.add.zone(255.5, 773, 159, 48);
		costumecatalog_page_27_item_4191_buy_button.visible = false;

		// costumecatalog_page_27_item_6034_buy_button
		const costumecatalog_page_27_item_6034_buy_button = this.add.zone(519.5, 785, 159, 48);
		costumecatalog_page_27_item_6034_buy_button.visible = false;

		// costumecatalog_page_28
		const costumecatalog_page_28 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page28");
		costumecatalog_page_28.setOrigin(0, 0);
		costumecatalog_page_28.visible = false;

		// costumecatalog_page_28_item_477_buy_button
		const costumecatalog_page_28_item_477_buy_button = this.add.zone(537.5, 408, 159, 48);
		costumecatalog_page_28_item_477_buy_button.visible = false;

		// costumecatalog_page_28_item_762_buy_button
		const costumecatalog_page_28_item_762_buy_button = this.add.zone(535.5, 680.5, 159, 47);
		costumecatalog_page_28_item_762_buy_button.visible = false;

		// costumecatalog_page_28_item_763_buy_button
		const costumecatalog_page_28_item_763_buy_button = this.add.zone(268.5, 491, 159, 48);
		costumecatalog_page_28_item_763_buy_button.visible = false;

		// costumecatalog_page_28_item_367_buy_button
		const costumecatalog_page_28_item_367_buy_button = this.add.zone(266.5, 681, 159, 48);
		costumecatalog_page_28_item_367_buy_button.visible = false;

		// costumecatalog_page_29
		const costumecatalog_page_29 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page29");
		costumecatalog_page_29.setOrigin(0, 0);
		costumecatalog_page_29.visible = false;

		// costumecatalog_page_29_item_475_buy_button
		const costumecatalog_page_29_item_475_buy_button = this.add.zone(1236.5, 392, 159, 48);
		costumecatalog_page_29_item_475_buy_button.visible = false;

		// costumecatalog_page_29_item_760_buy_button
		const costumecatalog_page_29_item_760_buy_button = this.add.zone(1236.5, 664, 159, 48);
		costumecatalog_page_29_item_760_buy_button.visible = false;

		// costumecatalog_page_29_item_476_buy_button
		const costumecatalog_page_29_item_476_buy_button = this.add.zone(950.5, 349, 159, 48);
		costumecatalog_page_29_item_476_buy_button.visible = false;

		// costumecatalog_page_29_item_761_buy_button
		const costumecatalog_page_29_item_761_buy_button = this.add.zone(950.5, 642, 159, 48);
		costumecatalog_page_29_item_761_buy_button.visible = false;

		// costumecatalog_page_29_secret_button
		const costumecatalog_page_29_secret_button = this.add.zone(521, 291, 100, 104);
		costumecatalog_page_29_secret_button.visible = false;

		// costumecatalog_page_30
		const costumecatalog_page_30 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page30");
		costumecatalog_page_30.setOrigin(0, 0);
		costumecatalog_page_30.visible = false;

		// costumecatalog_page_31
		const costumecatalog_page_31 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page31");
		costumecatalog_page_31.setOrigin(0, 0);
		costumecatalog_page_31.visible = false;

		// costumecatalog_page_31_item_4138_buy_button
		const costumecatalog_page_31_item_4138_buy_button = this.add.zone(551.5, 378, 159, 48);
		costumecatalog_page_31_item_4138_buy_button.visible = false;

		// costumecatalog_page_31_item_1102_buy_button
		const costumecatalog_page_31_item_1102_buy_button = this.add.zone(970.5, 255, 159, 48);
		costumecatalog_page_31_item_1102_buy_button.visible = false;

		// costumecatalog_page_31_item_3037_buy_button
		const costumecatalog_page_31_item_3037_buy_button = this.add.zone(965.5, 499, 159, 48);
		costumecatalog_page_31_item_3037_buy_button.visible = false;

		// costumecatalog_page_31_item_4136_buy_button
		const costumecatalog_page_31_item_4136_buy_button = this.add.zone(964.5, 724, 159, 48);
		costumecatalog_page_31_item_4136_buy_button.visible = false;

		// costumecatalog_page_31_item_1101_buy_button
		const costumecatalog_page_31_item_1101_buy_button = this.add.zone(1229.5, 327, 159, 48);
		costumecatalog_page_31_item_1101_buy_button.visible = false;

		// costumecatalog_page_31_item_3036_buy_button
		const costumecatalog_page_31_item_3036_buy_button = this.add.zone(1236.5, 557, 159, 48);
		costumecatalog_page_31_item_3036_buy_button.visible = false;

		// costumecatalog_page_31_item_4137_buy_button
		const costumecatalog_page_31_item_4137_buy_button = this.add.zone(1232.5, 783, 159, 48);
		costumecatalog_page_31_item_4137_buy_button.visible = false;

		// costumecatalog_page_31_item_4135_buy_button
		const costumecatalog_page_31_item_4135_buy_button = this.add.zone(543.5, 773, 159, 48);
		costumecatalog_page_31_item_4135_buy_button.visible = false;

		// costumecatalog_page_31_item_472_buy_button
		const costumecatalog_page_31_item_472_buy_button = this.add.zone(240.5, 332, 159, 48);
		costumecatalog_page_31_item_472_buy_button.visible = false;

		// costumecatalog_page_31_item_309_buy_button
		const costumecatalog_page_31_item_309_buy_button = this.add.zone(240.5, 548.5, 159, 47);
		costumecatalog_page_31_item_309_buy_button.visible = false;

		// costumecatalog_page_31_item_227_buy_button
		const costumecatalog_page_31_item_227_buy_button = this.add.zone(240.5, 774, 159, 48);
		costumecatalog_page_31_item_227_buy_button.visible = false;

		// costumecatalog_page_31_secret_button
		const costumecatalog_page_31_secret_button = this.add.zone(967, 381, 100, 104);
		costumecatalog_page_31_secret_button.visible = false;

		// costumecatalog_page_32
		const costumecatalog_page_32 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page32");
		costumecatalog_page_32.setOrigin(0, 0);
		costumecatalog_page_32.visible = false;

		// costumecatalog_page_32_item_2043_buy_button
		const costumecatalog_page_32_item_2043_buy_button = this.add.zone(952.5, 356, 159, 48);
		costumecatalog_page_32_item_2043_buy_button.visible = false;

		// costumecatalog_page_32_item_4467_buy_button
		const costumecatalog_page_32_item_4467_buy_button = this.add.zone(952.5, 650, 159, 48);
		costumecatalog_page_32_item_4467_buy_button.visible = false;

		// costumecatalog_page_32_item_4466_buy_button
		const costumecatalog_page_32_item_4466_buy_button = this.add.zone(1210.5, 362.5, 159, 47);
		costumecatalog_page_32_item_4466_buy_button.visible = false;

		// costumecatalog_page_32_item_4468_buy_button
		const costumecatalog_page_32_item_4468_buy_button = this.add.zone(1210.5, 656.5, 159, 47);
		costumecatalog_page_32_item_4468_buy_button.visible = false;

		// costumecatalog_page_33
		const costumecatalog_page_33 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page33");
		costumecatalog_page_33.setOrigin(0, 0);
		costumecatalog_page_33.visible = false;

		// costumecatalog_page_33_item_1106_buy_button
		const costumecatalog_page_33_item_1106_buy_button = this.add.zone(982.5, 282, 159, 48);
		costumecatalog_page_33_item_1106_buy_button.visible = false;

		// costumecatalog_page_33_item_119_buy_button
		const costumecatalog_page_33_item_119_buy_button = this.add.zone(979.5, 506, 159, 48);
		costumecatalog_page_33_item_119_buy_button.visible = false;

		// costumecatalog_page_33_item_3038_buy_button
		const costumecatalog_page_33_item_3038_buy_button = this.add.zone(1217.5, 382, 159, 48);
		costumecatalog_page_33_item_3038_buy_button.visible = false;

		// costumecatalog_page_33_item_5131_buy_button
		const costumecatalog_page_33_item_5131_buy_button = this.add.zone(1217.5, 616, 159, 48);
		costumecatalog_page_33_item_5131_buy_button.visible = false;

		// costumecatalog_page_33_item_4146_buy_button
		const costumecatalog_page_33_item_4146_buy_button = this.add.zone(981.5, 746, 159, 48);
		costumecatalog_page_33_item_4146_buy_button.visible = false;

		// costumecatalog_page_34
		const costumecatalog_page_34 = this.add.image(422, 30, "costumecatalog", "costumecatalog/page34");
		costumecatalog_page_34.setOrigin(0, 0);
		costumecatalog_page_34.visible = false;

		// costumecatalog_close_button_3
		const costumecatalog_close_button_3 = this.add.zone(1142.5, 65.5, 51, 51);
		costumecatalog_close_button_3.visible = false;

		// costumecatalog_previous_button_2
		const costumecatalog_previous_button_2 = this.add.zone(524.5, 742.5, 125, 225);
		costumecatalog_previous_button_2.visible = false;

		// costumecatalog_coins
		const costumecatalog_coins = this.add.image(776, 830, "costumecatalog", "costumecatalog/coins");
		costumecatalog_coins.setOrigin(0, 0);
		costumecatalog_coins.visible = false;

		// costumecatalog_coins_text
		const costumecatalog_coins_text = this.add.text(881, 886, "Your Coins:\n" + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#311d10",
			align: "center"
		});
		costumecatalog_coins_text.setOrigin(0.5, 0.5);
		costumecatalog_coins_text.angle = -6.4;
		costumecatalog_coins_text.visible = false;

		// costumecatalog_secret_overlay
		const costumecatalog_secret_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		costumecatalog_secret_overlay.setOrigin(0, 0);
		costumecatalog_secret_overlay.visible = false;

		// costumecatalog_secret_2
		const costumecatalog_secret_2 = this.add.image(476, 65, "costumecatalog", "costumecatalog/secret2");
		costumecatalog_secret_2.setOrigin(0, 0);
		costumecatalog_secret_2.visible = false;

		// costumecatalog_secret_2_item_212_buy_button
		const costumecatalog_secret_2_item_212_buy_button = this.add.zone(901.5, 264, 159, 48);
		costumecatalog_secret_2_item_212_buy_button.visible = false;

		// costumecatalog_secret_2_close_button
		const costumecatalog_secret_2_close_button = this.add.zone(1047, 90, 52, 52);
		costumecatalog_secret_2_close_button.visible = false;

		// costumecatalog_secret_3
		const costumecatalog_secret_3 = this.add.image(476, 65, "costumecatalog", "costumecatalog/secret3");
		costumecatalog_secret_3.setOrigin(0, 0);
		costumecatalog_secret_3.visible = false;

		// costumecatalog_secret_3_close_button
		const costumecatalog_secret_3_close_button = this.add.zone(1047, 90, 52, 52);
		costumecatalog_secret_3_close_button.visible = false;

		// costumecatalog_secret_3_item_716_buy_button
		const costumecatalog_secret_3_item_716_buy_button = this.add.zone(764.5, 536, 159, 48);
		costumecatalog_secret_3_item_716_buy_button.visible = false;

		// costumecatalog_secret_4
		const costumecatalog_secret_4 = this.add.image(476, 64, "costumecatalog", "costumecatalog/secret4");
		costumecatalog_secret_4.setOrigin(0, 0);
		costumecatalog_secret_4.visible = false;

		// costumecatalog_secret_4_item_186_buy_button
		const costumecatalog_secret_4_item_186_buy_button = this.add.zone(764.5, 481, 159, 48);
		costumecatalog_secret_4_item_186_buy_button.visible = false;

		// costumecatalog_secret_4_close_button
		const costumecatalog_secret_4_close_button = this.add.zone(1049.5, 90, 51, 52);
		costumecatalog_secret_4_close_button.visible = false;

		// costumecatalog_secret_5
		const costumecatalog_secret_5 = this.add.image(508, 66, "costumecatalog", "costumecatalog/secret5");
		costumecatalog_secret_5.setOrigin(0, 0);
		costumecatalog_secret_5.visible = false;

		// costumecatalog_secret_5_close_button
		const costumecatalog_secret_5_close_button = this.add.zone(1015.5, 92, 51, 52);
		costumecatalog_secret_5_close_button.visible = false;

		// costumecatalog_secret_5_item_6020_buy_button
		const costumecatalog_secret_5_item_6020_buy_button = this.add.zone(745.5, 428.5, 159, 47);
		costumecatalog_secret_5_item_6020_buy_button.visible = false;

		// costumecatalog_secret_6
		const costumecatalog_secret_6 = this.add.image(508, 66, "costumecatalog", "costumecatalog/secret6");
		costumecatalog_secret_6.setOrigin(0, 0);
		costumecatalog_secret_6.visible = false;

		// costumecatalog_secret_6_close_button
		const costumecatalog_secret_6_close_button = this.add.zone(1015.5, 92, 51, 52);
		costumecatalog_secret_6_close_button.visible = false;

		// costumecatalog_secret_6_item_1272_buy_button
		const costumecatalog_secret_6_item_1272_buy_button = this.add.zone(759.5, 431, 159, 48);
		costumecatalog_secret_6_item_1272_buy_button.visible = false;

		const pages = [
			[costumecatalog_page_1, costumecatalog_next_button_1, costumecatalog_close_button_1],
			[costumecatalog_page_2, costumecatalog_close_button_2, costumecatalog_contents_stage_01_button, costumecatalog_contents_stage_02_button, costumecatalog_contents_stage_03_button, costumecatalog_contents_stage_04_button, costumecatalog_contents_stage_05_button, costumecatalog_contents_stage_06_button, costumecatalog_contents_stage_07_button, costumecatalog_contents_stage_08_button, costumecatalog_contents_stage_09_button, costumecatalog_contents_stage_10_button, costumecatalog_contents_stage_11_button, costumecatalog_contents_stage_12_button, costumecatalog_contents_stage_13_button, costumecatalog_contents_stage_14_button, costumecatalog_contents_stage_15_button, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_3, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_3_item_987_buy_button, costumecatalog_page_3_item_995_buy_button, costumecatalog_page_3_item_9120_buy_button, costumecatalog_page_3_item_9047_buy_button, costumecatalog_page_3_item_9056_buy_button, costumecatalog_page_3_item_9039_buy_button, costumecatalog_page_3_item_9027_buy_button, costumecatalog_page_3_item_9002_buy_button, costumecatalog_page_3_item_998_buy_button, costumecatalog_page_3_item_9005_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_4, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_4_item_489_buy_button, costumecatalog_page_4_item_5031_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_5, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_5_item_834_buy_button, costumecatalog_page_5_item_835_buy_button, costumecatalog_page_5_item_190_buy_button, costumecatalog_page_5_item_126_buy_button, costumecatalog_page_5_item_675_buy_button, costumecatalog_page_5_secret_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_6, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_6_item_127_buy_button, costumecatalog_page_6_item_128_buy_button, costumecatalog_page_6_item_676_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_7, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_7_item_665_buy_button, costumecatalog_page_7_item_786_buy_button, costumecatalog_page_7_item_327_buy_button, costumecatalog_page_7_item_787_buy_button, costumecatalog_page_7_item_316_buy_button, costumecatalog_page_7_item_432_buy_button, costumecatalog_page_7_secret_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_8, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_8_item_789_buy_button, costumecatalog_page_8_item_788_buy_button, costumecatalog_page_8_item_666_buy_button, costumecatalog_page_8_item_715_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_9, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_9_item_123_buy_button, costumecatalog_page_9_item_302_buy_button, costumecatalog_page_9_item_765_buy_button, costumecatalog_page_9_item_124_buy_button, costumecatalog_page_9_item_315_buy_button, costumecatalog_page_9_item_766_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_10, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_10_item_767_buy_button, costumecatalog_page_10_item_113_buy_button, costumecatalog_page_10_item_195_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_11, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_11_item_4455_buy_button, costumecatalog_page_11_item_4456_buy_button, costumecatalog_page_11_item_6095_buy_button, costumecatalog_page_11_item_4457_buy_button, costumecatalog_page_11_item_6096_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_12, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_12_item_2003_buy_button, costumecatalog_page_12_item_308_buy_button, costumecatalog_page_12_item_4114_buy_button, costumecatalog_page_12_item_367_buy_button, costumecatalog_page_12_item_132_buy_button, costumecatalog_page_12_item_4113_buy_button, costumecatalog_page_12_item_364_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_13, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_13_item_1076_buy_button, costumecatalog_page_13_item_768_buy_button, costumecatalog_page_13_item_1077_buy_button, costumecatalog_page_13_item_3029_buy_button, costumecatalog_page_13_item_5044_buy_button, costumecatalog_page_13_item_4110_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_14, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_14_item_4112_buy_button, costumecatalog_page_14_item_4111_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_15, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_15_item_1056_buy_button, costumecatalog_page_15_item_4086_buy_button, costumecatalog_page_15_item_4085_buy_button, costumecatalog_page_15_item_1057_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_16, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_16_item_4015_buy_button, costumecatalog_page_16_item_347_buy_button, costumecatalog_page_16_item_244_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_17, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_17_item_1010_buy_button, costumecatalog_page_17_item_181_buy_button, costumecatalog_page_17_item_842_buy_button, costumecatalog_page_17_item_1009_buy_button, costumecatalog_page_17_item_4012_buy_button, costumecatalog_page_17_item_5003_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_18, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_18_item_1011_buy_button, costumecatalog_page_18_item_3005_buy_button, costumecatalog_page_18_item_4013_buy_button, costumecatalog_page_18_item_6008_buy_button, costumecatalog_page_18_item_1012_buy_button, costumecatalog_page_18_item_4014_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_19, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_19_item_1023_buy_button, costumecatalog_page_19_item_4036_buy_button, costumecatalog_page_19_item_301_buy_button, costumecatalog_page_19_item_1025_buy_button, costumecatalog_page_19_item_4038_buy_button, costumecatalog_page_19_item_3008_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_20, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_20_item_4039_buy_button, costumecatalog_page_20_item_6010_buy_button, costumecatalog_page_20_item_1024_buy_button, costumecatalog_page_20_item_4037_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_21, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_21_item_1015_buy_button, costumecatalog_page_21_item_4018_buy_button, costumecatalog_page_21_item_4426_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_22, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_22_item_479_buy_button, costumecatalog_page_22_item_771_buy_button, costumecatalog_page_22_item_658_buy_button, costumecatalog_page_22_item_254_buy_button, costumecatalog_page_22_item_110_buy_button, costumecatalog_page_22_item_4004_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_23, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_23_item_722_buy_button, costumecatalog_page_23_item_3002_buy_button, costumecatalog_page_23_item_659_buy_button, costumecatalog_page_23_item_772_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_24, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_25, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_25_item_1199_buy_button, costumecatalog_page_25_item_4280_buy_button, costumecatalog_page_25_item_122_buy_button, costumecatalog_page_25_item_276_buy_button, costumecatalog_page_25_item_120_buy_button, costumecatalog_page_25_item_266_buy_button, costumecatalog_page_25_item_1016_buy_button, costumecatalog_page_25_item_4021_buy_button, costumecatalog_page_25_item_2004_buy_button, costumecatalog_page_25_item_458_buy_button, costumecatalog_page_25_item_245_buy_button, costumecatalog_page_25_item_268_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_26, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_26_item_1116_buy_button, costumecatalog_page_26_item_2016_buy_button, costumecatalog_page_26_item_4192_buy_button, costumecatalog_page_26_item_1114_buy_button, costumecatalog_page_26_item_4190_buy_button, costumecatalog_page_26_item_6033_buy_button, costumecatalog_page_26_secret_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_27, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_27_item_1115_buy_button, costumecatalog_page_27_item_3041_buy_button, costumecatalog_page_27_item_1117_buy_button, costumecatalog_page_27_item_2017_buy_button, costumecatalog_page_27_item_4194_buy_button, costumecatalog_page_27_item_4191_buy_button, costumecatalog_page_27_item_6034_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_28, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_28_item_477_buy_button, costumecatalog_page_28_item_762_buy_button, costumecatalog_page_28_item_763_buy_button, costumecatalog_page_28_item_367_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_29, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_29_item_475_buy_button, costumecatalog_page_29_item_760_buy_button, costumecatalog_page_29_item_476_buy_button, costumecatalog_page_29_item_761_buy_button, costumecatalog_page_29_secret_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_30, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_31, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_31_item_4138_buy_button, costumecatalog_page_31_item_1102_buy_button, costumecatalog_page_31_item_3037_buy_button, costumecatalog_page_31_item_4136_buy_button, costumecatalog_page_31_item_1101_buy_button, costumecatalog_page_31_item_3036_buy_button, costumecatalog_page_31_item_4137_buy_button, costumecatalog_page_31_item_4135_buy_button, costumecatalog_page_31_item_472_buy_button, costumecatalog_page_31_item_309_buy_button, costumecatalog_page_31_item_227_buy_button, costumecatalog_page_31_secret_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_32, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_32_item_2043_buy_button, costumecatalog_page_32_item_4467_buy_button, costumecatalog_page_32_item_4466_buy_button, costumecatalog_page_32_item_4468_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_33, costumecatalog_close_button_2, costumecatalog_previous_button_1, costumecatalog_next_button_2, costumecatalog_close_button_2, costumecatalog_page_33_item_1106_buy_button, costumecatalog_page_33_item_119_buy_button, costumecatalog_page_33_item_3038_buy_button, costumecatalog_page_33_item_5131_buy_button, costumecatalog_page_33_item_4146_buy_button, costumecatalog_coins, costumecatalog_coins_text],
			[costumecatalog_page_34, costumecatalog_close_button_3, costumecatalog_previous_button_2]
		];

		const secrets = {
			2: [costumecatalog_secret_overlay, costumecatalog_secret_2, costumecatalog_secret_2_item_212_buy_button, costumecatalog_secret_2_close_button],
			3: [costumecatalog_secret_overlay, costumecatalog_secret_3, costumecatalog_secret_3_close_button, costumecatalog_secret_3_item_716_buy_button],
			4: [costumecatalog_secret_overlay, costumecatalog_secret_4, costumecatalog_secret_4_item_186_buy_button, costumecatalog_secret_4_close_button],
			5: [costumecatalog_secret_overlay, costumecatalog_secret_5, costumecatalog_secret_5_close_button, costumecatalog_secret_5_item_6020_buy_button],
			6: [costumecatalog_secret_overlay, costumecatalog_secret_6, costumecatalog_secret_6_close_button, costumecatalog_secret_6_item_1272_buy_button]
		};

		// Setting all interactives sprites starts here
		costumecatalog_overlay.setInteractive();
		costumecatalog_secret_overlay.setInteractive();
		costumecatalog_next_button_1.setInteractive({ useHandCursor: true });
		costumecatalog_close_button_1.setInteractive({ useHandCursor: true });
		costumecatalog_close_button_2.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_01_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_02_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_03_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_04_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_05_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_06_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_07_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_08_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_09_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_10_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_11_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_12_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_13_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_14_button.setInteractive({ useHandCursor: true });
		costumecatalog_contents_stage_15_button.setInteractive({ useHandCursor: true });
		costumecatalog_previous_button_1.setInteractive({ useHandCursor: true });
		costumecatalog_next_button_2.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_987_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_995_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9120_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9047_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9056_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9039_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9027_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9002_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_998_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_3_item_9005_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_4_item_489_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_4_item_5031_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_5_item_834_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_5_item_835_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_5_item_190_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_5_item_126_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_5_item_675_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_5_secret_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_6_item_127_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_6_item_128_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_6_item_676_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_item_665_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_item_786_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_item_327_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_item_787_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_item_316_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_item_432_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_7_secret_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_8_item_789_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_8_item_788_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_8_item_666_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_8_item_715_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_9_item_123_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_9_item_302_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_9_item_765_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_9_item_124_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_9_item_315_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_9_item_766_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_10_item_767_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_10_item_113_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_10_item_195_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_11_item_4455_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_11_item_4456_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_11_item_6095_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_11_item_4457_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_11_item_6096_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_2003_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_308_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_4114_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_367_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_132_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_4113_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_12_item_364_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_13_item_1076_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_13_item_768_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_13_item_1077_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_13_item_3029_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_13_item_5044_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_13_item_4110_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_14_item_4112_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_14_item_4111_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_15_item_1056_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_15_item_4086_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_15_item_4085_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_15_item_1057_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_16_item_4015_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_16_item_347_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_16_item_244_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_17_item_1010_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_17_item_181_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_17_item_842_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_17_item_1009_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_17_item_4012_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_17_item_5003_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_18_item_1011_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_18_item_3005_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_18_item_4013_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_18_item_6008_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_18_item_1012_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_18_item_4014_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_19_item_1023_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_19_item_4036_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_19_item_301_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_19_item_1025_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_19_item_4038_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_19_item_3008_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_20_item_4039_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_20_item_6010_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_20_item_1024_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_20_item_4037_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_21_item_1015_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_21_item_4018_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_21_item_4426_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_22_item_479_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_22_item_771_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_22_item_658_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_22_item_254_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_22_item_110_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_22_item_4004_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_23_item_722_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_23_item_3002_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_23_item_659_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_23_item_772_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_1199_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_4280_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_122_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_276_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_120_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_266_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_1016_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_4021_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_2004_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_458_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_245_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_25_item_268_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_item_1116_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_item_2016_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_item_4192_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_item_1114_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_item_4190_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_item_6033_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_26_secret_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_1115_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_3041_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_1117_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_2017_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_4194_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_4191_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_27_item_6034_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_28_item_477_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_28_item_762_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_28_item_763_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_28_item_367_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_29_item_475_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_29_item_760_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_29_item_476_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_29_item_761_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_29_secret_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_4138_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_1102_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_3037_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_4136_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_1101_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_3036_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_4137_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_4135_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_472_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_309_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_item_227_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_31_secret_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_32_item_2043_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_32_item_4467_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_32_item_4466_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_32_item_4468_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_33_item_1106_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_33_item_119_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_33_item_3038_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_33_item_5131_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_page_33_item_4146_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_close_button_3.setInteractive({ useHandCursor: true });
		costumecatalog_previous_button_2.setInteractive({ useHandCursor: true });
		costumecatalog_secret_2_item_212_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_2_close_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_3_close_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_3_item_716_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_4_item_186_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_4_close_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_5_close_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_5_item_6020_buy_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_6_close_button.setInteractive({ useHandCursor: true });
		costumecatalog_secret_6_item_1272_buy_button.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		costumecatalog_page_3_item_987_buy_button.on("pointerup", () => {
			// TODO: buy item 987
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_995_buy_button.on("pointerup", () => {
			// TODO: buy item 995
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9120_buy_button.on("pointerup", () => {
			// TODO: buy item 9120
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9047_buy_button.on("pointerup", () => {
			// TODO: buy item 9047
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9056_buy_button.on("pointerup", () => {
			// TODO: buy item 9056
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9039_buy_button.on("pointerup", () => {
			// TODO: buy item 9039
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9027_buy_button.on("pointerup", () => {
			// TODO: buy item 9027
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9002_buy_button.on("pointerup", () => {
			// TODO: buy item 9002
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_998_buy_button.on("pointerup", () => {
			// TODO: buy item 998
			showFeatureNotAdded();
		});

		costumecatalog_page_3_item_9005_buy_button.on("pointerup", () => {
			// TODO: buy item 9005
			showFeatureNotAdded();
		});

		costumecatalog_page_4_item_489_buy_button.on("pointerup", () => {
			// TODO: buy item 489
			showFeatureNotAdded();
		});

		costumecatalog_page_4_item_5031_buy_button.on("pointerup", () => {
			// TODO: buy item 5031
			showFeatureNotAdded();
		});

		costumecatalog_page_5_item_834_buy_button.on("pointerup", () => {
			// TODO: buy item 834
			showFeatureNotAdded();
		});

		costumecatalog_page_5_item_835_buy_button.on("pointerup", () => {
			// TODO: buy item 835
			showFeatureNotAdded();
		});

		costumecatalog_page_5_item_190_buy_button.on("pointerup", () => {
			// TODO: buy item 190
			showFeatureNotAdded();
		});

		costumecatalog_page_5_item_126_buy_button.on("pointerup", () => {
			// TODO: buy item 126
			showFeatureNotAdded();
		});

		costumecatalog_page_5_item_675_buy_button.on("pointerup", () => {
			// TODO: buy item 675
			showFeatureNotAdded();
		});

		costumecatalog_page_6_item_127_buy_button.on("pointerup", () => {
			// TODO: buy item 127
			showFeatureNotAdded();
		});

		costumecatalog_page_6_item_128_buy_button.on("pointerup", () => {
			// TODO: buy item 128
			showFeatureNotAdded();
		});

		costumecatalog_page_6_item_676_buy_button.on("pointerup", () => {
			// TODO: buy item 676
			showFeatureNotAdded();
		});

		costumecatalog_page_7_item_665_buy_button.on("pointerup", () => {
			// TODO: buy item 665
			showFeatureNotAdded();
		});

		costumecatalog_page_7_item_786_buy_button.on("pointerup", () => {
			// TODO: buy item 786
			showFeatureNotAdded();
		});

		costumecatalog_page_7_item_327_buy_button.on("pointerup", () => {
			// TODO: buy item 327
			showFeatureNotAdded();
		});

		costumecatalog_page_7_item_787_buy_button.on("pointerup", () => {
			// TODO: buy item 787
			showFeatureNotAdded();
		});

		costumecatalog_page_7_item_316_buy_button.on("pointerup", () => {
			// TODO: buy item 316
			showFeatureNotAdded();
		});

		costumecatalog_page_7_item_432_buy_button.on("pointerup", () => {
			// TODO: buy item 432
			showFeatureNotAdded();
		});

		costumecatalog_page_8_item_789_buy_button.on("pointerup", () => {
			// TODO: buy item 789
			showFeatureNotAdded();
		});

		costumecatalog_page_8_item_788_buy_button.on("pointerup", () => {
			// TODO: buy item 788
			showFeatureNotAdded();
		});

		costumecatalog_page_8_item_666_buy_button.on("pointerup", () => {
			// TODO: buy item 666
			showFeatureNotAdded();
		});

		costumecatalog_page_8_item_715_buy_button.on("pointerup", () => {
			// TODO: buy item 715
			showFeatureNotAdded();
		});

		costumecatalog_page_9_item_123_buy_button.on("pointerup", () => {
			// TODO: buy item 123
			showFeatureNotAdded();
		});

		costumecatalog_page_9_item_302_buy_button.on("pointerup", () => {
			// TODO: buy item 302
			showFeatureNotAdded();
		});

		costumecatalog_page_9_item_765_buy_button.on("pointerup", () => {
			// TODO: buy item 765
			showFeatureNotAdded();
		});

		costumecatalog_page_9_item_124_buy_button.on("pointerup", () => {
			// TODO: buy item 124
			showFeatureNotAdded();
		});

		costumecatalog_page_9_item_315_buy_button.on("pointerup", () => {
			// TODO: buy item 315
			showFeatureNotAdded();
		});

		costumecatalog_page_9_item_766_buy_button.on("pointerup", () => {
			// TODO: buy item 766
			showFeatureNotAdded();
		});

		costumecatalog_page_10_item_767_buy_button.on("pointerup", () => {
			// TODO: buy item 767
			showFeatureNotAdded();
		});

		costumecatalog_page_10_item_113_buy_button.on("pointerup", () => {
			// TODO: buy item 113
			showFeatureNotAdded();
		});

		costumecatalog_page_10_item_195_buy_button.on("pointerup", () => {
			// TODO: buy item 195
			showFeatureNotAdded();
		});

		costumecatalog_page_11_item_4455_buy_button.on("pointerup", () => {
			// TODO: buy item 4455
			showFeatureNotAdded();
		});

		costumecatalog_page_11_item_4456_buy_button.on("pointerup", () => {
			// TODO: buy item 4456
			showFeatureNotAdded();
		});

		costumecatalog_page_11_item_6095_buy_button.on("pointerup", () => {
			// TODO: buy item 6095
			showFeatureNotAdded();
		});

		costumecatalog_page_11_item_4457_buy_button.on("pointerup", () => {
			// TODO: buy item 4457
			showFeatureNotAdded();
		});

		costumecatalog_page_11_item_6096_buy_button.on("pointerup", () => {
			// TODO: buy item 6096
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_2003_buy_button.on("pointerup", () => {
			// TODO: buy item 2003
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_308_buy_button.on("pointerup", () => {
			// TODO: buy item 308
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_4114_buy_button.on("pointerup", () => {
			// TODO: buy item 4114
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_367_buy_button.on("pointerup", () => {
			// TODO: buy item 367
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_132_buy_button.on("pointerup", () => {
			// TODO: buy item 132
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_4113_buy_button.on("pointerup", () => {
			// TODO: buy item 4113
			showFeatureNotAdded();
		});

		costumecatalog_page_12_item_364_buy_button.on("pointerup", () => {
			// TODO: buy item 364
			showFeatureNotAdded();
		});

		costumecatalog_page_13_item_1076_buy_button.on("pointerup", () => {
			// TODO: buy item 1076
			showFeatureNotAdded();
		});

		costumecatalog_page_13_item_768_buy_button.on("pointerup", () => {
			// TODO: buy item 768
			showFeatureNotAdded();
		});

		costumecatalog_page_13_item_1077_buy_button.on("pointerup", () => {
			// TODO: buy item 1077
			showFeatureNotAdded();
		});

		costumecatalog_page_13_item_3029_buy_button.on("pointerup", () => {
			// TODO: buy item 3029
			showFeatureNotAdded();
		});

		costumecatalog_page_13_item_5044_buy_button.on("pointerup", () => {
			// TODO: buy item 5044
			showFeatureNotAdded();
		});

		costumecatalog_page_13_item_4110_buy_button.on("pointerup", () => {
			// TODO: buy item 4110
			showFeatureNotAdded();
		});

		costumecatalog_page_14_item_4112_buy_button.on("pointerup", () => {
			// TODO: buy item 4112
			showFeatureNotAdded();
		});

		costumecatalog_page_14_item_4111_buy_button.on("pointerup", () => {
			// TODO: buy item 4111
			showFeatureNotAdded();
		});

		costumecatalog_page_15_item_1056_buy_button.on("pointerup", () => {
			// TODO: buy item 1056
			showFeatureNotAdded();
		});

		costumecatalog_page_15_item_4086_buy_button.on("pointerup", () => {
			// TODO: buy item 4086
			showFeatureNotAdded();
		});

		costumecatalog_page_15_item_4085_buy_button.on("pointerup", () => {
			// TODO: buy item 4085
			showFeatureNotAdded();
		});

		costumecatalog_page_15_item_1057_buy_button.on("pointerup", () => {
			// TODO: buy item 1057
			showFeatureNotAdded();
		});

		costumecatalog_page_16_item_4015_buy_button.on("pointerup", () => {
			// TODO: buy item 4015
			showFeatureNotAdded();
		});

		costumecatalog_page_16_item_347_buy_button.on("pointerup", () => {
			// TODO: buy item 347
			showFeatureNotAdded();
		});

		costumecatalog_page_16_item_244_buy_button.on("pointerup", () => {
			// TODO: buy item 244
			showFeatureNotAdded();
		});

		costumecatalog_page_17_item_1010_buy_button.on("pointerup", () => {
			// TODO: buy item 1010
			showFeatureNotAdded();
		});

		costumecatalog_page_17_item_181_buy_button.on("pointerup", () => {
			// TODO: buy item 181
			showFeatureNotAdded();
		});

		costumecatalog_page_17_item_842_buy_button.on("pointerup", () => {
			// TODO: buy item 842
			showFeatureNotAdded();
		});

		costumecatalog_page_17_item_1009_buy_button.on("pointerup", () => {
			// TODO: buy item 1009
			showFeatureNotAdded();
		});

		costumecatalog_page_17_item_4012_buy_button.on("pointerup", () => {
			// TODO: buy item 4012
			showFeatureNotAdded();
		});

		costumecatalog_page_17_item_5003_buy_button.on("pointerup", () => {
			// TODO: buy item 5003
			showFeatureNotAdded();
		});

		costumecatalog_page_18_item_1011_buy_button.on("pointerup", () => {
			// TODO: buy item 1011
			showFeatureNotAdded();
		});

		costumecatalog_page_18_item_3005_buy_button.on("pointerup", () => {
			// TODO: buy item 3005
			showFeatureNotAdded();
		});

		costumecatalog_page_18_item_4013_buy_button.on("pointerup", () => {
			// TODO: buy item 4013
			showFeatureNotAdded();
		});

		costumecatalog_page_18_item_6008_buy_button.on("pointerup", () => {
			// TODO: buy item 6008
			showFeatureNotAdded();
		});

		costumecatalog_page_18_item_1012_buy_button.on("pointerup", () => {
			// TODO: buy item 1012
			showFeatureNotAdded();
		});

		costumecatalog_page_18_item_4014_buy_button.on("pointerup", () => {
			// TODO: buy item 4014
			showFeatureNotAdded();
		});

		costumecatalog_page_19_item_1023_buy_button.on("pointerup", () => {
			// TODO: buy item 1023
			showFeatureNotAdded();
		});

		costumecatalog_page_19_item_4036_buy_button.on("pointerup", () => {
			// TODO: buy item 4036
			showFeatureNotAdded();
		});

		costumecatalog_page_19_item_301_buy_button.on("pointerup", () => {
			// TODO: buy item 301
			showFeatureNotAdded();
		});

		costumecatalog_page_19_item_1025_buy_button.on("pointerup", () => {
			// TODO: buy item 1025
			showFeatureNotAdded();
		});

		costumecatalog_page_19_item_4038_buy_button.on("pointerup", () => {
			// TODO: buy item 4038
			showFeatureNotAdded();
		});

		costumecatalog_page_19_item_3008_buy_button.on("pointerup", () => {
			// TODO: buy item 3008
			showFeatureNotAdded();
		});

		costumecatalog_page_20_item_4039_buy_button.on("pointerup", () => {
			// TODO: buy item 4039
			showFeatureNotAdded();
		});

		costumecatalog_page_20_item_6010_buy_button.on("pointerup", () => {
			// TODO: buy item 6010
			showFeatureNotAdded();
		});

		costumecatalog_page_20_item_1024_buy_button.on("pointerup", () => {
			// TODO: buy item 1024
			showFeatureNotAdded();
		});

		costumecatalog_page_20_item_4037_buy_button.on("pointerup", () => {
			// TODO: buy item 4037
			showFeatureNotAdded();
		});

		costumecatalog_page_21_item_1015_buy_button.on("pointerup", () => {
			// TODO: buy item 1015
			showFeatureNotAdded();
		});

		costumecatalog_page_21_item_4018_buy_button.on("pointerup", () => {
			// TODO: buy item 4018
			showFeatureNotAdded();
		});

		costumecatalog_page_21_item_4426_buy_button.on("pointerup", () => {
			// TODO: buy item 4426
			showFeatureNotAdded();
		});

		costumecatalog_page_22_item_479_buy_button.on("pointerup", () => {
			// TODO: buy item 479
			showFeatureNotAdded();
		});

		costumecatalog_page_22_item_771_buy_button.on("pointerup", () => {
			// TODO: buy item 771
			showFeatureNotAdded();
		});

		costumecatalog_page_22_item_658_buy_button.on("pointerup", () => {
			// TODO: buy item 658
			showFeatureNotAdded();
		});

		costumecatalog_page_22_item_254_buy_button.on("pointerup", () => {
			// TODO: buy item 254
			showFeatureNotAdded();
		});

		costumecatalog_page_22_item_110_buy_button.on("pointerup", () => {
			// TODO: buy item 110
			showFeatureNotAdded();
		});

		costumecatalog_page_22_item_4004_buy_button.on("pointerup", () => {
			// TODO: buy item 4004
			showFeatureNotAdded();
		});

		costumecatalog_page_23_item_722_buy_button.on("pointerup", () => {
			// TODO: buy item 722
			showFeatureNotAdded();
		});

		costumecatalog_page_23_item_3002_buy_button.on("pointerup", () => {
			// TODO: buy item 3002
			showFeatureNotAdded();
		});

		costumecatalog_page_23_item_659_buy_button.on("pointerup", () => {
			// TODO: buy item 659
			showFeatureNotAdded();
		});

		costumecatalog_page_23_item_772_buy_button.on("pointerup", () => {
			// TODO: buy item 772
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_1199_buy_button.on("pointerup", () => {
			// TODO: buy item 1199
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_4280_buy_button.on("pointerup", () => {
			// TODO: buy item 4280
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_122_buy_button.on("pointerup", () => {
			// TODO: buy item 122
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_276_buy_button.on("pointerup", () => {
			// TODO: buy item 276
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_120_buy_button.on("pointerup", () => {
			// TODO: buy item 120
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_266_buy_button.on("pointerup", () => {
			// TODO: buy item 266
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_1016_buy_button.on("pointerup", () => {
			// TODO: buy item 1016
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_4021_buy_button.on("pointerup", () => {
			// TODO: buy item 4021
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_2004_buy_button.on("pointerup", () => {
			// TODO: buy item 2004
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_458_buy_button.on("pointerup", () => {
			// TODO: buy item 458
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_245_buy_button.on("pointerup", () => {
			// TODO: buy item 245
			showFeatureNotAdded();
		});

		costumecatalog_page_25_item_268_buy_button.on("pointerup", () => {
			// TODO: buy item 268
			showFeatureNotAdded();
		});

		costumecatalog_page_26_item_1116_buy_button.on("pointerup", () => {
			// TODO: buy item 1116
			showFeatureNotAdded();
		});

		costumecatalog_page_26_item_2016_buy_button.on("pointerup", () => {
			// TODO: buy item 2016
			showFeatureNotAdded();
		});

		costumecatalog_page_26_item_4192_buy_button.on("pointerup", () => {
			// TODO: buy item 4192
			showFeatureNotAdded();
		});

		costumecatalog_page_26_item_1114_buy_button.on("pointerup", () => {
			// TODO: buy item 1114
			showFeatureNotAdded();
		});

		costumecatalog_page_26_item_4190_buy_button.on("pointerup", () => {
			// TODO: buy item 4190
			showFeatureNotAdded();
		});

		costumecatalog_page_26_item_6033_buy_button.on("pointerup", () => {
			// TODO: buy item 6033
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_1115_buy_button.on("pointerup", () => {
			// TODO: buy item 1115
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_3041_buy_button.on("pointerup", () => {
			// TODO: buy item 3041
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_1117_buy_button.on("pointerup", () => {
			// TODO: buy item 1117
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_2017_buy_button.on("pointerup", () => {
			// TODO: buy item 2017
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_4194_buy_button.on("pointerup", () => {
			// TODO: buy item 4194
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_4191_buy_button.on("pointerup", () => {
			// TODO: buy item 4191
			showFeatureNotAdded();
		});

		costumecatalog_page_27_item_6034_buy_button.on("pointerup", () => {
			// TODO: buy item 6034
			showFeatureNotAdded();
		});

		costumecatalog_page_28_item_477_buy_button.on("pointerup", () => {
			// TODO: buy item 477
			showFeatureNotAdded();
		});

		costumecatalog_page_28_item_762_buy_button.on("pointerup", () => {
			// TODO: buy item 762
			showFeatureNotAdded();
		});

		costumecatalog_page_28_item_763_buy_button.on("pointerup", () => {
			// TODO: buy item 763
			showFeatureNotAdded();
		});

		costumecatalog_page_28_item_367_buy_button.on("pointerup", () => {
			// TODO: buy item 367
			showFeatureNotAdded();
		});

		costumecatalog_page_29_item_475_buy_button.on("pointerup", () => {
			// TODO: buy item 475
			showFeatureNotAdded();
		});

		costumecatalog_page_29_item_760_buy_button.on("pointerup", () => {
			// TODO: buy item 760
			showFeatureNotAdded();
		});

		costumecatalog_page_29_item_476_buy_button.on("pointerup", () => {
			// TODO: buy item 476
			showFeatureNotAdded();
		});

		costumecatalog_page_29_item_761_buy_button.on("pointerup", () => {
			// TODO: buy item 761
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_4138_buy_button.on("pointerup", () => {
			// TODO: buy item 4138
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_1102_buy_button.on("pointerup", () => {
			// TODO: buy item 1102
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_3037_buy_button.on("pointerup", () => {
			// TODO: buy item 3037
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_4136_buy_button.on("pointerup", () => {
			// TODO: buy item 4136
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_1101_buy_button.on("pointerup", () => {
			// TODO: buy item 1101
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_3036_buy_button.on("pointerup", () => {
			// TODO: buy item 3036
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_4137_buy_button.on("pointerup", () => {
			// TODO: buy item 4137
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_4135_buy_button.on("pointerup", () => {
			// TODO: buy item 4135
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_472_buy_button.on("pointerup", () => {
			// TODO: buy item 472
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_309_buy_button.on("pointerup", () => {
			// TODO: buy item 309
			showFeatureNotAdded();
		});

		costumecatalog_page_31_item_227_buy_button.on("pointerup", () => {
			// TODO: buy item 227
			showFeatureNotAdded();
		});

		costumecatalog_page_32_item_2043_buy_button.on("pointerup", () => {
			// TODO: buy item 2043
			showFeatureNotAdded();
		});

		costumecatalog_page_32_item_4467_buy_button.on("pointerup", () => {
			// TODO: buy item 4467
			showFeatureNotAdded();
		});

		costumecatalog_page_32_item_4466_buy_button.on("pointerup", () => {
			// TODO: buy item 4466
			showFeatureNotAdded();
		});

		costumecatalog_page_32_item_4468_buy_button.on("pointerup", () => {
			// TODO: buy item 4468
			showFeatureNotAdded();
		});

		costumecatalog_page_33_item_1106_buy_button.on("pointerup", () => {
			// TODO: buy item 1106
			showFeatureNotAdded();
		});

		costumecatalog_page_33_item_119_buy_button.on("pointerup", () => {
			// TODO: buy item 119
			showFeatureNotAdded();
		});

		costumecatalog_page_33_item_3038_buy_button.on("pointerup", () => {
			// TODO: buy item 3038
			showFeatureNotAdded();
		});

		costumecatalog_page_33_item_5131_buy_button.on("pointerup", () => {
			// TODO: buy item 5131
			showFeatureNotAdded();
		});

		costumecatalog_page_33_item_4146_buy_button.on("pointerup", () => {
			// TODO: buy item 4146
			showFeatureNotAdded();
		});

		costumecatalog_secret_2_item_212_buy_button.on("pointerup", () => {
			// TODO: buy item 212
			showFeatureNotAdded();
		});

		costumecatalog_secret_2_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalog_secret_3_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalog_secret_3_item_716_buy_button.on("pointerup", () => {
			// TODO: buy item 716
			showFeatureNotAdded();
		});

		costumecatalog_secret_4_item_186_buy_button.on("pointerup", () => {
			// TODO: buy item 186
			showFeatureNotAdded();
		});

		costumecatalog_secret_4_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalog_secret_5_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalog_secret_5_item_6020_buy_button.on("pointerup", () => {
			// TODO: buy item 6020
			showFeatureNotAdded();
		});

		costumecatalog_secret_6_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalog_secret_6_item_1272_buy_button.on("pointerup", () => {
			// TODO: buy item 1272
			showFeatureNotAdded();
		});

		costumecatalog_page_5_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 2);
		});

		costumecatalog_page_7_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 3);
		});

		costumecatalog_page_26_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 6);
		});

		costumecatalog_page_29_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 4);
		});

		costumecatalog_page_31_secret_button.on("pointerup", () => {
			showCatalogSecret(secrets, 5);
		});

		costumecatalog_contents_stage_01_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 4);
		});

		costumecatalog_contents_stage_02_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 6);
		});

		costumecatalog_contents_stage_03_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 8);
		});

		costumecatalog_contents_stage_04_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 10);
		});

		costumecatalog_contents_stage_05_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 11);
		});

		costumecatalog_contents_stage_06_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 14);
		});

		costumecatalog_contents_stage_07_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 16);
		});

		costumecatalog_contents_stage_08_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 18);
		});

		costumecatalog_contents_stage_09_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 20);
		});

		costumecatalog_contents_stage_10_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 21);
		});

		costumecatalog_contents_stage_11_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 23);
		});

		costumecatalog_contents_stage_12_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 25);
		});

		costumecatalog_contents_stage_13_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 27);
		});

		costumecatalog_contents_stage_14_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 29);
		});

		costumecatalog_contents_stage_15_button.on("pointerup", () => {
			goToCatalogPage(this, pages, 31);
		});

		costumecatalog_next_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		costumecatalog_close_button_1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalog_close_button_2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalog_previous_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		costumecatalog_next_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		costumecatalog_close_button_3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalog_previous_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_COSTUME);
	}
}
