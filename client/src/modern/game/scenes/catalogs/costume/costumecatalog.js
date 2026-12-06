import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_COSTUME } from "../../sceneNames";
import { addCatalogSecretStars, addCatalogTagIcons, buyCatalogItem, goToCatalogPage, hideCatalogSecrets, loadCatalogSecretStars, loadCatalogTagIcons, showCatalogSecret, turnCatalogPage } from "../catalogHelper";

export class CostumeCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_COSTUME);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "costumecatalog",
			paths: ["assets/catalogs/costume/costumecatalog.json"]
		});

		loadCatalogSecretStars(this);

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

		// costumecatalogOverlay
		const costumecatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		costumecatalogOverlay.setOrigin(0, 0);

		// costumecatalogPage1
		const costumecatalogPage1 = this.add.image(433, 20, "costumecatalog", "costumecatalog/page1");
		costumecatalogPage1.setOrigin(0, 0);

		// costumecatalogNextButton1
		const costumecatalogNextButton1 = this.add.zone(1058.5, 737.5, 125, 227);

		// costumecatalogCloseButton1
		const costumecatalogCloseButton1 = this.add.zone(1121, 46, 52, 52);

		// costumecatalogPage2
		const costumecatalogPage2 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page2");
		costumecatalogPage2.setOrigin(0, 0);
		costumecatalogPage2.visible = false;

		// costumecatalogCloseButton2
		const costumecatalogCloseButton2 = this.add.zone(1437, 44.5, 52, 51);
		costumecatalogCloseButton2.visible = false;

		// costumecatalogContentsStage01Button
		const costumecatalogContentsStage01Button = this.add.zone(1110.5, 158, 393, 30);
		costumecatalogContentsStage01Button.visible = false;

		// costumecatalogContentsStage02Button
		const costumecatalogContentsStage02Button = this.add.zone(1117, 201.5, 380, 29);
		costumecatalogContentsStage02Button.visible = false;

		// costumecatalogContentsStage03Button
		const costumecatalogContentsStage03Button = this.add.zone(1117, 245.5, 380, 29);
		costumecatalogContentsStage03Button.visible = false;

		// costumecatalogContentsStage04Button
		const costumecatalogContentsStage04Button = this.add.zone(1110.5, 289.5, 393, 29);
		costumecatalogContentsStage04Button.visible = false;

		// costumecatalogContentsStage05Button
		const costumecatalogContentsStage05Button = this.add.zone(1117, 331.5, 380, 31);
		costumecatalogContentsStage05Button.visible = false;

		// costumecatalogContentsStage06Button
		const costumecatalogContentsStage06Button = this.add.zone(1117, 371.5, 380, 29);
		costumecatalogContentsStage06Button.visible = false;

		// costumecatalogContentsStage07Button
		const costumecatalogContentsStage07Button = this.add.zone(1117, 413, 380, 30);
		costumecatalogContentsStage07Button.visible = false;

		// costumecatalogContentsStage08Button
		const costumecatalogContentsStage08Button = this.add.zone(1116.5, 458, 285, 30);
		costumecatalogContentsStage08Button.visible = false;

		// costumecatalogContentsStage09Button
		const costumecatalogContentsStage09Button = this.add.zone(1117, 498, 380, 30);
		costumecatalogContentsStage09Button.visible = false;

		// costumecatalogContentsStage10Button
		const costumecatalogContentsStage10Button = this.add.zone(1117, 542, 380, 30);
		costumecatalogContentsStage10Button.visible = false;

		// costumecatalogContentsStage11Button
		const costumecatalogContentsStage11Button = this.add.zone(1117, 582, 380, 30);
		costumecatalogContentsStage11Button.visible = false;

		// costumecatalogContentsStage12Button
		const costumecatalogContentsStage12Button = this.add.zone(1117, 626, 380, 30);
		costumecatalogContentsStage12Button.visible = false;

		// costumecatalogContentsStage13Button
		const costumecatalogContentsStage13Button = this.add.zone(1116.5, 663.5, 247, 31);
		costumecatalogContentsStage13Button.visible = false;

		// costumecatalogContentsStage14Button
		const costumecatalogContentsStage14Button = this.add.zone(1116.5, 711, 515, 30);
		costumecatalogContentsStage14Button.visible = false;

		// costumecatalogContentsStage15Button
		const costumecatalogContentsStage15Button = this.add.zone(1117, 754.5, 272, 31);
		costumecatalogContentsStage15Button.visible = false;

		// costumecatalogPreviousButton1
		const costumecatalogPreviousButton1 = this.add.zone(137.5, 737, 125, 226);
		costumecatalogPreviousButton1.visible = false;

		// costumecatalogNextButton2
		const costumecatalogNextButton2 = this.add.zone(1378, 738.5, 124, 227);
		costumecatalogNextButton2.visible = false;

		// costumecatalogPage3
		const costumecatalogPage3 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page3");
		costumecatalogPage3.setOrigin(0, 0);
		costumecatalogPage3.visible = false;

		// costumecatalogPage3Item987BuyButton
		const costumecatalogPage3Item987BuyButton = this.add.zone(529, 281, 206, 202);
		costumecatalogPage3Item987BuyButton.visible = false;

		// costumecatalogPage3Item995BuyButton
		const costumecatalogPage3Item995BuyButton = this.add.zone(527.5, 704.5, 203, 203);
		costumecatalogPage3Item995BuyButton.visible = false;

		// costumecatalogPage3Item9120BuyButton
		const costumecatalogPage3Item9120BuyButton = this.add.zone(985.5, 702, 205, 206);
		costumecatalogPage3Item9120BuyButton.visible = false;

		// costumecatalogPage3Item9047BuyButton
		const costumecatalogPage3Item9047BuyButton = this.add.zone(1210.5, 487.5, 205, 203);
		costumecatalogPage3Item9047BuyButton.visible = false;

		// costumecatalogPage3Item9056BuyButton
		const costumecatalogPage3Item9056BuyButton = this.add.zone(985.5, 488, 205, 206);
		costumecatalogPage3Item9056BuyButton.visible = false;

		// costumecatalogPage3Item9039BuyButton
		const costumecatalogPage3Item9039BuyButton = this.add.zone(300.5, 490, 205, 206);
		costumecatalogPage3Item9039BuyButton.visible = false;

		// costumecatalogPage3Item9027BuyButton
		const costumecatalogPage3Item9027BuyButton = this.add.zone(530.5, 489, 205, 206);
		costumecatalogPage3Item9027BuyButton.visible = false;

		// costumecatalogPage3Item9002BuyButton
		const costumecatalogPage3Item9002BuyButton = this.add.zone(302.5, 702, 205, 206);
		costumecatalogPage3Item9002BuyButton.visible = false;

		// costumecatalogPage3Item998BuyButton
		const costumecatalogPage3Item998BuyButton = this.add.zone(985, 279.5, 206, 205);
		costumecatalogPage3Item998BuyButton.visible = false;

		// costumecatalogPage3Item9005BuyButton
		const costumecatalogPage3Item9005BuyButton = this.add.zone(1210, 280.5, 206, 203);
		costumecatalogPage3Item9005BuyButton.visible = false;

		// costumecatalogPage4
		const costumecatalogPage4 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page4");
		costumecatalogPage4.setOrigin(0, 0);
		costumecatalogPage4.visible = false;

		// costumecatalogPage4Item489BuyButton
		const costumecatalogPage4Item489BuyButton = this.add.zone(408.5, 352, 159, 48);
		costumecatalogPage4Item489BuyButton.visible = false;

		// costumecatalogPage4Item5031BuyButton
		const costumecatalogPage4Item5031BuyButton = this.add.zone(411.5, 622, 159, 48);
		costumecatalogPage4Item5031BuyButton.visible = false;

		// costumecatalogPage5
		const costumecatalogPage5 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page5");
		costumecatalogPage5.setOrigin(0, 0);
		costumecatalogPage5.visible = false;

		// costumecatalogPage5Item834BuyButton
		const costumecatalogPage5Item834BuyButton = this.add.zone(961.5, 637.5, 173, 51);
		costumecatalogPage5Item834BuyButton.visible = false;

		// costumecatalogPage5Item835BuyButton
		const costumecatalogPage5Item835BuyButton = this.add.zone(1230.5, 724.5, 173, 51);
		costumecatalogPage5Item835BuyButton.visible = false;

		// costumecatalogPage5Item190BuyButton
		const costumecatalogPage5Item190BuyButton = this.add.zone(1231, 448, 172, 52);
		costumecatalogPage5Item190BuyButton.visible = false;

		// costumecatalogPage5Item126BuyButton
		const costumecatalogPage5Item126BuyButton = this.add.zone(1228.5, 256.5, 173, 51);
		costumecatalogPage5Item126BuyButton.visible = false;

		// costumecatalogPage5Item675BuyButton
		const costumecatalogPage5Item675BuyButton = this.add.zone(965.5, 350, 173, 52);
		costumecatalogPage5Item675BuyButton.visible = false;

		// costumecatalogPage5SecretButton
		const costumecatalogPage5SecretButton = this.add.zone(969, 229, 100, 104);
		costumecatalogPage5SecretButton.visible = false;
		addCatalogSecretStars(this, costumecatalogPage5SecretButton);

		// costumecatalogPage6
		const costumecatalogPage6 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page6");
		costumecatalogPage6.setOrigin(0, 0);
		costumecatalogPage6.visible = false;

		// costumecatalogPage6Item127BuyButton
		const costumecatalogPage6Item127BuyButton = this.add.zone(274, 538, 150, 46);
		costumecatalogPage6Item127BuyButton.visible = false;

		// costumecatalogPage6Item128BuyButton
		const costumecatalogPage6Item128BuyButton = this.add.zone(523.5, 736.5, 149, 45);
		costumecatalogPage6Item128BuyButton.visible = false;

		// costumecatalogPage6Item676BuyButton
		const costumecatalogPage6Item676BuyButton = this.add.zone(905, 257, 126, 42);
		costumecatalogPage6Item676BuyButton.visible = false;

		// costumecatalogPage7
		const costumecatalogPage7 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page7");
		costumecatalogPage7.setOrigin(0, 0);
		costumecatalogPage7.visible = false;

		// costumecatalogPage7Item665BuyButton
		const costumecatalogPage7Item665BuyButton = this.add.zone(982.5, 261, 159, 48);
		costumecatalogPage7Item665BuyButton.visible = false;

		// costumecatalogPage7Item786BuyButton
		const costumecatalogPage7Item786BuyButton = this.add.zone(982.5, 531, 159, 48);
		costumecatalogPage7Item786BuyButton.visible = false;

		// costumecatalogPage7Item327BuyButton
		const costumecatalogPage7Item327BuyButton = this.add.zone(982.5, 720, 159, 48);
		costumecatalogPage7Item327BuyButton.visible = false;

		// costumecatalogPage7Item787BuyButton
		const costumecatalogPage7Item787BuyButton = this.add.zone(1230.5, 738, 159, 48);
		costumecatalogPage7Item787BuyButton.visible = false;

		// costumecatalogPage7Item316BuyButton
		const costumecatalogPage7Item316BuyButton = this.add.zone(1230.5, 486, 159, 48);
		costumecatalogPage7Item316BuyButton.visible = false;

		// costumecatalogPage7Item432BuyButton
		const costumecatalogPage7Item432BuyButton = this.add.zone(1230.5, 230, 159, 48);
		costumecatalogPage7Item432BuyButton.visible = false;

		// costumecatalogPage7SecretButton
		const costumecatalogPage7SecretButton = this.add.zone(260, 213, 98, 104);
		costumecatalogPage7SecretButton.visible = false;
		addCatalogSecretStars(this, costumecatalogPage7SecretButton);

		// costumecatalogPage8
		const costumecatalogPage8 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page8");
		costumecatalogPage8.setOrigin(0, 0);
		costumecatalogPage8.visible = false;

		// costumecatalogPage8Item789BuyButton
		const costumecatalogPage8Item789BuyButton = this.add.zone(954.5, 540, 159, 48);
		costumecatalogPage8Item789BuyButton.visible = false;

		// costumecatalogPage8Item788BuyButton
		const costumecatalogPage8Item788BuyButton = this.add.zone(1215.5, 547, 159, 48);
		costumecatalogPage8Item788BuyButton.visible = false;

		// costumecatalogPage8Item666BuyButton
		const costumecatalogPage8Item666BuyButton = this.add.zone(1215.5, 294, 159, 48);
		costumecatalogPage8Item666BuyButton.visible = false;

		// costumecatalogPage8Item715BuyButton
		const costumecatalogPage8Item715BuyButton = this.add.zone(1213.5, 735, 159, 48);
		costumecatalogPage8Item715BuyButton.visible = false;

		// costumecatalogPage9
		const costumecatalogPage9 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page9");
		costumecatalogPage9.setOrigin(0, 0);
		costumecatalogPage9.visible = false;

		// costumecatalogPage9Item123BuyButton
		const costumecatalogPage9Item123BuyButton = this.add.zone(989.5, 274, 159, 48);
		costumecatalogPage9Item123BuyButton.visible = false;

		// costumecatalogPage9Item302BuyButton
		const costumecatalogPage9Item302BuyButton = this.add.zone(989.5, 480, 159, 48);
		costumecatalogPage9Item302BuyButton.visible = false;

		// costumecatalogPage9Item765BuyButton
		const costumecatalogPage9Item765BuyButton = this.add.zone(989.5, 698, 159, 48);
		costumecatalogPage9Item765BuyButton.visible = false;

		// costumecatalogPage9Item124BuyButton
		const costumecatalogPage9Item124BuyButton = this.add.zone(1242.5, 274, 159, 48);
		costumecatalogPage9Item124BuyButton.visible = false;

		// costumecatalogPage9Item315BuyButton
		const costumecatalogPage9Item315BuyButton = this.add.zone(1242.5, 480, 159, 48);
		costumecatalogPage9Item315BuyButton.visible = false;

		// costumecatalogPage9Item766BuyButton
		const costumecatalogPage9Item766BuyButton = this.add.zone(1242.5, 698, 159, 48);
		costumecatalogPage9Item766BuyButton.visible = false;

		// costumecatalogPage10
		const costumecatalogPage10 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page10");
		costumecatalogPage10.setOrigin(0, 0);
		costumecatalogPage10.visible = false;

		// costumecatalogPage10Item767BuyButton
		const costumecatalogPage10Item767BuyButton = this.add.zone(987.5, 448, 159, 48);
		costumecatalogPage10Item767BuyButton.visible = false;

		// costumecatalogPage10Item113BuyButton
		const costumecatalogPage10Item113BuyButton = this.add.zone(1247.5, 257.5, 159, 47);
		costumecatalogPage10Item113BuyButton.visible = false;

		// costumecatalogPage10Item195BuyButton
		const costumecatalogPage10Item195BuyButton = this.add.zone(1246.5, 503, 159, 48);
		costumecatalogPage10Item195BuyButton.visible = false;

		// costumecatalogPage11
		const costumecatalogPage11 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page11");
		costumecatalogPage11.setOrigin(0, 0);
		costumecatalogPage11.visible = false;

		// costumecatalogPage11Item4455BuyButton
		const costumecatalogPage11Item4455BuyButton = this.add.zone(986.5, 772, 159, 48);
		costumecatalogPage11Item4455BuyButton.visible = false;

		// costumecatalogPage11Item4456BuyButton
		const costumecatalogPage11Item4456BuyButton = this.add.zone(1252.5, 478, 159, 48);
		costumecatalogPage11Item4456BuyButton.visible = false;

		// costumecatalogPage11Item6095BuyButton
		const costumecatalogPage11Item6095BuyButton = this.add.zone(1254.5, 646, 159, 48);
		costumecatalogPage11Item6095BuyButton.visible = false;

		// costumecatalogPage11Item4457BuyButton
		const costumecatalogPage11Item4457BuyButton = this.add.zone(993.5, 313, 159, 48);
		costumecatalogPage11Item4457BuyButton.visible = false;

		// costumecatalogPage11Item6096BuyButton
		const costumecatalogPage11Item6096BuyButton = this.add.zone(993.5, 463, 159, 48);
		costumecatalogPage11Item6096BuyButton.visible = false;

		// costumecatalogPage12
		const costumecatalogPage12 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page12");
		costumecatalogPage12.setOrigin(0, 0);
		costumecatalogPage12.visible = false;

		// costumecatalogPage12Item2003BuyButton
		const costumecatalogPage12Item2003BuyButton = this.add.zone(1226.5, 257, 159, 48);
		costumecatalogPage12Item2003BuyButton.visible = false;

		// costumecatalogPage12Item308BuyButton
		const costumecatalogPage12Item308BuyButton = this.add.zone(592.5, 255, 159, 48);
		costumecatalogPage12Item308BuyButton.visible = false;

		// costumecatalogPage12Item4114BuyButton
		const costumecatalogPage12Item4114BuyButton = this.add.zone(1226.5, 531.5, 159, 47);
		costumecatalogPage12Item4114BuyButton.visible = false;

		// costumecatalogPage12Item367BuyButton
		const costumecatalogPage12Item367BuyButton = this.add.zone(1228.5, 729, 159, 48);
		costumecatalogPage12Item367BuyButton.visible = false;

		// costumecatalogPage12Item132BuyButton
		const costumecatalogPage12Item132BuyButton = this.add.zone(972.5, 260, 159, 48);
		costumecatalogPage12Item132BuyButton.visible = false;

		// costumecatalogPage12Item4113BuyButton
		const costumecatalogPage12Item4113BuyButton = this.add.zone(970.5, 532, 159, 48);
		costumecatalogPage12Item4113BuyButton.visible = false;

		// costumecatalogPage12Item364BuyButton
		const costumecatalogPage12Item364BuyButton = this.add.zone(972.5, 731, 159, 48);
		costumecatalogPage12Item364BuyButton.visible = false;

		// costumecatalogPage13
		const costumecatalogPage13 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page13");
		costumecatalogPage13.setOrigin(0, 0);
		costumecatalogPage13.visible = false;

		// costumecatalogPage13Item1076BuyButton
		const costumecatalogPage13Item1076BuyButton = this.add.zone(205.5, 370, 159, 48);
		costumecatalogPage13Item1076BuyButton.visible = false;

		// costumecatalogPage13Item768BuyButton
		const costumecatalogPage13Item768BuyButton = this.add.zone(209.5, 612, 159, 48);
		costumecatalogPage13Item768BuyButton.visible = false;

		// costumecatalogPage13Item1077BuyButton
		const costumecatalogPage13Item1077BuyButton = this.add.zone(419.5, 518, 159, 48);
		costumecatalogPage13Item1077BuyButton.visible = false;

		// costumecatalogPage13Item3029BuyButton
		const costumecatalogPage13Item3029BuyButton = this.add.zone(612.5, 364, 159, 48);
		costumecatalogPage13Item3029BuyButton.visible = false;

		// costumecatalogPage13Item5044BuyButton
		const costumecatalogPage13Item5044BuyButton = this.add.zone(614.5, 541, 159, 48);
		costumecatalogPage13Item5044BuyButton.visible = false;

		// costumecatalogPage13Item4110BuyButton
		const costumecatalogPage13Item4110BuyButton = this.add.zone(417.5, 732, 159, 48);
		costumecatalogPage13Item4110BuyButton.visible = false;

		// costumecatalogPage14
		const costumecatalogPage14 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page14");
		costumecatalogPage14.setOrigin(0, 0);
		costumecatalogPage14.visible = false;

		// costumecatalogPage14Item4112BuyButton
		const costumecatalogPage14Item4112BuyButton = this.add.zone(257.5, 549, 149, 46);
		costumecatalogPage14Item4112BuyButton.visible = false;

		// costumecatalogPage14Item4111BuyButton
		const costumecatalogPage14Item4111BuyButton = this.add.zone(541, 547.5, 150, 45);
		costumecatalogPage14Item4111BuyButton.visible = false;

		// costumecatalogPage15
		const costumecatalogPage15 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page15");
		costumecatalogPage15.setOrigin(0, 0);
		costumecatalogPage15.visible = false;

		// costumecatalogPage15Item1056BuyButton
		const costumecatalogPage15Item1056BuyButton = this.add.zone(289.5, 447, 159, 48);
		costumecatalogPage15Item1056BuyButton.visible = false;

		// costumecatalogPage15Item4086BuyButton
		const costumecatalogPage15Item4086BuyButton = this.add.zone(291.5, 709, 159, 48);
		costumecatalogPage15Item4086BuyButton.visible = false;

		// costumecatalogPage15Item4085BuyButton
		const costumecatalogPage15Item4085BuyButton = this.add.zone(531.5, 708, 159, 48);
		costumecatalogPage15Item4085BuyButton.visible = false;

		// costumecatalogPage15Item1057BuyButton
		const costumecatalogPage15Item1057BuyButton = this.add.zone(528.5, 446, 159, 48);
		costumecatalogPage15Item1057BuyButton.visible = false;

		// costumecatalogPage16
		const costumecatalogPage16 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page16");
		costumecatalogPage16.setOrigin(0, 0);
		costumecatalogPage16.visible = false;

		// costumecatalogPage16Item4015BuyButton
		const costumecatalogPage16Item4015BuyButton = this.add.zone(1107.5, 438, 159, 48);
		costumecatalogPage16Item4015BuyButton.visible = false;

		// costumecatalogPage16Item347BuyButton
		const costumecatalogPage16Item347BuyButton = this.add.zone(1107.5, 626, 159, 48);
		costumecatalogPage16Item347BuyButton.visible = false;

		// costumecatalogPage16Item244BuyButton
		const costumecatalogPage16Item244BuyButton = this.add.zone(627, 298, 134, 44);
		costumecatalogPage16Item244BuyButton.visible = false;

		// costumecatalogPage17
		const costumecatalogPage17 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page17");
		costumecatalogPage17.setOrigin(0, 0);
		costumecatalogPage17.visible = false;

		// costumecatalogPage17Item1010BuyButton
		const costumecatalogPage17Item1010BuyButton = this.add.zone(950.5, 264, 159, 48);
		costumecatalogPage17Item1010BuyButton.visible = false;

		// costumecatalogPage17Item181BuyButton
		const costumecatalogPage17Item181BuyButton = this.add.zone(950.5, 470, 159, 48);
		costumecatalogPage17Item181BuyButton.visible = false;

		// costumecatalogPage17Item842BuyButton
		const costumecatalogPage17Item842BuyButton = this.add.zone(944.5, 732, 159, 48);
		costumecatalogPage17Item842BuyButton.visible = false;

		// costumecatalogPage17Item1009BuyButton
		const costumecatalogPage17Item1009BuyButton = this.add.zone(1226.5, 258, 159, 48);
		costumecatalogPage17Item1009BuyButton.visible = false;

		// costumecatalogPage17Item4012BuyButton
		const costumecatalogPage17Item4012BuyButton = this.add.zone(1226.5, 494, 159, 48);
		costumecatalogPage17Item4012BuyButton.visible = false;

		// costumecatalogPage17Item5003BuyButton
		const costumecatalogPage17Item5003BuyButton = this.add.zone(1226.5, 726, 159, 48);
		costumecatalogPage17Item5003BuyButton.visible = false;

		// costumecatalogPage18
		const costumecatalogPage18 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page18");
		costumecatalogPage18.setOrigin(0, 0);
		costumecatalogPage18.visible = false;

		// costumecatalogPage18Item1011BuyButton
		const costumecatalogPage18Item1011BuyButton = this.add.zone(549.5, 316, 159, 48);
		costumecatalogPage18Item1011BuyButton.visible = false;

		// costumecatalogPage18Item3005BuyButton
		const costumecatalogPage18Item3005BuyButton = this.add.zone(549.5, 502, 159, 48);
		costumecatalogPage18Item3005BuyButton.visible = false;

		// costumecatalogPage18Item4013BuyButton
		const costumecatalogPage18Item4013BuyButton = this.add.zone(546.5, 739, 159, 48);
		costumecatalogPage18Item4013BuyButton.visible = false;

		// costumecatalogPage18Item6008BuyButton
		const costumecatalogPage18Item6008BuyButton = this.add.zone(253.5, 737, 159, 48);
		costumecatalogPage18Item6008BuyButton.visible = false;

		// costumecatalogPage18Item1012BuyButton
		const costumecatalogPage18Item1012BuyButton = this.add.zone(254.5, 328, 159, 48);
		costumecatalogPage18Item1012BuyButton.visible = false;

		// costumecatalogPage18Item4014BuyButton
		const costumecatalogPage18Item4014BuyButton = this.add.zone(254.5, 559, 159, 48);
		costumecatalogPage18Item4014BuyButton.visible = false;

		// costumecatalogPage19
		const costumecatalogPage19 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page19");
		costumecatalogPage19.setOrigin(0, 0);
		costumecatalogPage19.visible = false;

		// costumecatalogPage19Item1023BuyButton
		const costumecatalogPage19Item1023BuyButton = this.add.zone(1240.5, 257, 159, 48);
		costumecatalogPage19Item1023BuyButton.visible = false;

		// costumecatalogPage19Item4036BuyButton
		const costumecatalogPage19Item4036BuyButton = this.add.zone(1240.5, 517, 159, 48);
		costumecatalogPage19Item4036BuyButton.visible = false;

		// costumecatalogPage19Item301BuyButton
		const costumecatalogPage19Item301BuyButton = this.add.zone(1240.5, 733, 159, 48);
		costumecatalogPage19Item301BuyButton.visible = false;

		// costumecatalogPage19Item1025BuyButton
		const costumecatalogPage19Item1025BuyButton = this.add.zone(983.5, 256.5, 159, 47);
		costumecatalogPage19Item1025BuyButton.visible = false;

		// costumecatalogPage19Item4038BuyButton
		const costumecatalogPage19Item4038BuyButton = this.add.zone(983.5, 514, 159, 48);
		costumecatalogPage19Item4038BuyButton.visible = false;

		// costumecatalogPage19Item3008BuyButton
		const costumecatalogPage19Item3008BuyButton = this.add.zone(983.5, 734, 159, 48);
		costumecatalogPage19Item3008BuyButton.visible = false;

		// costumecatalogPage20
		const costumecatalogPage20 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page20");
		costumecatalogPage20.setOrigin(0, 0);
		costumecatalogPage20.visible = false;

		// costumecatalogPage20Item4039BuyButton
		const costumecatalogPage20Item4039BuyButton = this.add.zone(947.5, 460, 159, 48);
		costumecatalogPage20Item4039BuyButton.visible = false;

		// costumecatalogPage20Item6010BuyButton
		const costumecatalogPage20Item6010BuyButton = this.add.zone(947.5, 628, 159, 48);
		costumecatalogPage20Item6010BuyButton.visible = false;

		// costumecatalogPage20Item1024BuyButton
		const costumecatalogPage20Item1024BuyButton = this.add.zone(1216.5, 311, 159, 48);
		costumecatalogPage20Item1024BuyButton.visible = false;

		// costumecatalogPage20Item4037BuyButton
		const costumecatalogPage20Item4037BuyButton = this.add.zone(1216.5, 657, 159, 48);
		costumecatalogPage20Item4037BuyButton.visible = false;

		// costumecatalogPage21
		const costumecatalogPage21 = this.add.image(9, 19, "costumecatalog", "costumecatalog/page21");
		costumecatalogPage21.setOrigin(0, 0);
		costumecatalogPage21.visible = false;

		// costumecatalogPage21Item1015BuyButton
		const costumecatalogPage21Item1015BuyButton = this.add.zone(990.5, 352, 159, 48);
		costumecatalogPage21Item1015BuyButton.visible = false;

		// costumecatalogPage21Item4018BuyButton
		const costumecatalogPage21Item4018BuyButton = this.add.zone(990.5, 597, 159, 48);
		costumecatalogPage21Item4018BuyButton.visible = false;

		// costumecatalogPage21Item4426BuyButton
		const costumecatalogPage21Item4426BuyButton = this.add.zone(1226.5, 497, 159, 48);
		costumecatalogPage21Item4426BuyButton.visible = false;

		// costumecatalogPage22
		const costumecatalogPage22 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page22");
		costumecatalogPage22.setOrigin(0, 0);
		costumecatalogPage22.visible = false;

		// costumecatalogPage22Item479BuyButton
		const costumecatalogPage22Item479BuyButton = this.add.zone(973.5, 282.5, 159, 47);
		costumecatalogPage22Item479BuyButton.visible = false;

		// costumecatalogPage22Item771BuyButton
		const costumecatalogPage22Item771BuyButton = this.add.zone(1240.5, 282, 159, 48);
		costumecatalogPage22Item771BuyButton.visible = false;

		// costumecatalogPage22Item658BuyButton
		const costumecatalogPage22Item658BuyButton = this.add.zone(971.5, 513, 159, 48);
		costumecatalogPage22Item658BuyButton.visible = false;

		// costumecatalogPage22Item254BuyButton
		const costumecatalogPage22Item254BuyButton = this.add.zone(1241.5, 523, 159, 48);
		costumecatalogPage22Item254BuyButton.visible = false;

		// costumecatalogPage22Item110BuyButton
		const costumecatalogPage22Item110BuyButton = this.add.zone(967.5, 739, 159, 48);
		costumecatalogPage22Item110BuyButton.visible = false;

		// costumecatalogPage22Item4004BuyButton
		const costumecatalogPage22Item4004BuyButton = this.add.zone(1237.5, 737, 159, 48);
		costumecatalogPage22Item4004BuyButton.visible = false;

		// costumecatalogPage23
		const costumecatalogPage23 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page23");
		costumecatalogPage23.setOrigin(0, 0);
		costumecatalogPage23.visible = false;

		// costumecatalogPage23Item722BuyButton
		const costumecatalogPage23Item722BuyButton = this.add.zone(275.5, 365, 159, 48);
		costumecatalogPage23Item722BuyButton.visible = false;

		// costumecatalogPage23Item3002BuyButton
		const costumecatalogPage23Item3002BuyButton = this.add.zone(273.5, 594, 159, 48);
		costumecatalogPage23Item3002BuyButton.visible = false;

		// costumecatalogPage23Item659BuyButton
		const costumecatalogPage23Item659BuyButton = this.add.zone(513.5, 412, 159, 48);
		costumecatalogPage23Item659BuyButton.visible = false;

		// costumecatalogPage23Item772BuyButton
		const costumecatalogPage23Item772BuyButton = this.add.zone(513.5, 696, 159, 48);
		costumecatalogPage23Item772BuyButton.visible = false;

		// costumecatalogPage24
		const costumecatalogPage24 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page24");
		costumecatalogPage24.setOrigin(0, 0);
		costumecatalogPage24.visible = false;

		// costumecatalogPage25
		const costumecatalogPage25 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page25");
		costumecatalogPage25.setOrigin(0, 0);
		costumecatalogPage25.visible = false;

		// costumecatalogPage25Item1199BuyButton
		const costumecatalogPage25Item1199BuyButton = this.add.zone(260.5, 315, 159, 48);
		costumecatalogPage25Item1199BuyButton.visible = false;

		// costumecatalogPage25Item4280BuyButton
		const costumecatalogPage25Item4280BuyButton = this.add.zone(260.5, 543, 159, 48);
		costumecatalogPage25Item4280BuyButton.visible = false;

		// costumecatalogPage25Item122BuyButton
		const costumecatalogPage25Item122BuyButton = this.add.zone(950.5, 281, 159, 48);
		costumecatalogPage25Item122BuyButton.visible = false;

		// costumecatalogPage25Item276BuyButton
		const costumecatalogPage25Item276BuyButton = this.add.zone(947.5, 500, 159, 48);
		costumecatalogPage25Item276BuyButton.visible = false;

		// costumecatalogPage25Item120BuyButton
		const costumecatalogPage25Item120BuyButton = this.add.zone(529.5, 741, 159, 48);
		costumecatalogPage25Item120BuyButton.visible = false;

		// costumecatalogPage25Item266BuyButton
		const costumecatalogPage25Item266BuyButton = this.add.zone(942.5, 749, 159, 48);
		costumecatalogPage25Item266BuyButton.visible = false;

		// costumecatalogPage25Item1016BuyButton
		const costumecatalogPage25Item1016BuyButton = this.add.zone(1231.5, 290, 159, 48);
		costumecatalogPage25Item1016BuyButton.visible = false;

		// costumecatalogPage25Item4021BuyButton
		const costumecatalogPage25Item4021BuyButton = this.add.zone(1227.5, 741, 159, 48);
		costumecatalogPage25Item4021BuyButton.visible = false;

		// costumecatalogPage25Item2004BuyButton
		const costumecatalogPage25Item2004BuyButton = this.add.zone(1228.5, 506, 159, 48);
		costumecatalogPage25Item2004BuyButton.visible = false;

		// costumecatalogPage25Item458BuyButton
		const costumecatalogPage25Item458BuyButton = this.add.zone(537.5, 291, 159, 48);
		costumecatalogPage25Item458BuyButton.visible = false;

		// costumecatalogPage25Item245BuyButton
		const costumecatalogPage25Item245BuyButton = this.add.zone(253.5, 768, 159, 48);
		costumecatalogPage25Item245BuyButton.visible = false;

		// costumecatalogPage25Item268BuyButton
		const costumecatalogPage25Item268BuyButton = this.add.zone(539.5, 520, 159, 48);
		costumecatalogPage25Item268BuyButton.visible = false;

		// costumecatalogPage26
		const costumecatalogPage26 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page26");
		costumecatalogPage26.setOrigin(0, 0);
		costumecatalogPage26.visible = false;

		// costumecatalogPage26Item1116BuyButton
		const costumecatalogPage26Item1116BuyButton = this.add.zone(970.5, 260, 159, 48);
		costumecatalogPage26Item1116BuyButton.visible = false;

		// costumecatalogPage26Item2016BuyButton
		const costumecatalogPage26Item2016BuyButton = this.add.zone(970.5, 478, 159, 48);
		costumecatalogPage26Item2016BuyButton.visible = false;

		// costumecatalogPage26Item4192BuyButton
		const costumecatalogPage26Item4192BuyButton = this.add.zone(969.5, 725.5, 159, 47);
		costumecatalogPage26Item4192BuyButton.visible = false;

		// costumecatalogPage26Item1114BuyButton
		const costumecatalogPage26Item1114BuyButton = this.add.zone(1238.5, 302, 159, 48);
		costumecatalogPage26Item1114BuyButton.visible = false;

		// costumecatalogPage26Item4190BuyButton
		const costumecatalogPage26Item4190BuyButton = this.add.zone(1238.5, 545, 159, 48);
		costumecatalogPage26Item4190BuyButton.visible = false;

		// costumecatalogPage26Item6033BuyButton
		const costumecatalogPage26Item6033BuyButton = this.add.zone(1234.5, 737, 159, 48);
		costumecatalogPage26Item6033BuyButton.visible = false;

		// costumecatalogPage26SecretButton
		const costumecatalogPage26SecretButton = this.add.zone(198, 335, 98, 104);
		costumecatalogPage26SecretButton.visible = false;
		addCatalogSecretStars(this, costumecatalogPage26SecretButton);

		// costumecatalogPage27
		const costumecatalogPage27 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page27");
		costumecatalogPage27.setOrigin(0, 0);
		costumecatalogPage27.visible = false;

		// costumecatalogPage27Item1115BuyButton
		const costumecatalogPage27Item1115BuyButton = this.add.zone(253.5, 314.5, 159, 47);
		costumecatalogPage27Item1115BuyButton.visible = false;

		// costumecatalogPage27Item3041BuyButton
		const costumecatalogPage27Item3041BuyButton = this.add.zone(253.5, 530, 159, 48);
		costumecatalogPage27Item3041BuyButton.visible = false;

		// costumecatalogPage27Item1117BuyButton
		const costumecatalogPage27Item1117BuyButton = this.add.zone(530.5, 206, 159, 48);
		costumecatalogPage27Item1117BuyButton.visible = false;

		// costumecatalogPage27Item2017BuyButton
		const costumecatalogPage27Item2017BuyButton = this.add.zone(525.5, 387, 159, 48);
		costumecatalogPage27Item2017BuyButton.visible = false;

		// costumecatalogPage27Item4194BuyButton
		const costumecatalogPage27Item4194BuyButton = this.add.zone(519.5, 634, 159, 48);
		costumecatalogPage27Item4194BuyButton.visible = false;

		// costumecatalogPage27Item4191BuyButton
		const costumecatalogPage27Item4191BuyButton = this.add.zone(255.5, 773, 159, 48);
		costumecatalogPage27Item4191BuyButton.visible = false;

		// costumecatalogPage27Item6034BuyButton
		const costumecatalogPage27Item6034BuyButton = this.add.zone(519.5, 785, 159, 48);
		costumecatalogPage27Item6034BuyButton.visible = false;

		// costumecatalogPage28
		const costumecatalogPage28 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page28");
		costumecatalogPage28.setOrigin(0, 0);
		costumecatalogPage28.visible = false;

		// costumecatalogPage28Item477BuyButton
		const costumecatalogPage28Item477BuyButton = this.add.zone(537.5, 408, 159, 48);
		costumecatalogPage28Item477BuyButton.visible = false;

		// costumecatalogPage28Item762BuyButton
		const costumecatalogPage28Item762BuyButton = this.add.zone(535.5, 680.5, 159, 47);
		costumecatalogPage28Item762BuyButton.visible = false;

		// costumecatalogPage28Item763BuyButton
		const costumecatalogPage28Item763BuyButton = this.add.zone(268.5, 491, 159, 48);
		costumecatalogPage28Item763BuyButton.visible = false;

		// costumecatalogPage28Item367BuyButton
		const costumecatalogPage28Item367BuyButton = this.add.zone(266.5, 681, 159, 48);
		costumecatalogPage28Item367BuyButton.visible = false;

		// costumecatalogPage29
		const costumecatalogPage29 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page29");
		costumecatalogPage29.setOrigin(0, 0);
		costumecatalogPage29.visible = false;

		// costumecatalogPage29Item475BuyButton
		const costumecatalogPage29Item475BuyButton = this.add.zone(1236.5, 392, 159, 48);
		costumecatalogPage29Item475BuyButton.visible = false;

		// costumecatalogPage29Item760BuyButton
		const costumecatalogPage29Item760BuyButton = this.add.zone(1236.5, 664, 159, 48);
		costumecatalogPage29Item760BuyButton.visible = false;

		// costumecatalogPage29Item476BuyButton
		const costumecatalogPage29Item476BuyButton = this.add.zone(950.5, 349, 159, 48);
		costumecatalogPage29Item476BuyButton.visible = false;

		// costumecatalogPage29Item761BuyButton
		const costumecatalogPage29Item761BuyButton = this.add.zone(950.5, 642, 159, 48);
		costumecatalogPage29Item761BuyButton.visible = false;

		// costumecatalogPage29SecretButton
		const costumecatalogPage29SecretButton = this.add.zone(521, 291, 100, 104);
		costumecatalogPage29SecretButton.visible = false;
		addCatalogSecretStars(this, costumecatalogPage29SecretButton);

		// costumecatalogPage30
		const costumecatalogPage30 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page30");
		costumecatalogPage30.setOrigin(0, 0);
		costumecatalogPage30.visible = false;

		// costumecatalogPage31
		const costumecatalogPage31 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page31");
		costumecatalogPage31.setOrigin(0, 0);
		costumecatalogPage31.visible = false;

		// costumecatalogPage31Item4138BuyButton
		const costumecatalogPage31Item4138BuyButton = this.add.zone(551.5, 378, 159, 48);
		costumecatalogPage31Item4138BuyButton.visible = false;

		// costumecatalogPage31Item1102BuyButton
		const costumecatalogPage31Item1102BuyButton = this.add.zone(970.5, 255, 159, 48);
		costumecatalogPage31Item1102BuyButton.visible = false;

		// costumecatalogPage31Item3037BuyButton
		const costumecatalogPage31Item3037BuyButton = this.add.zone(965.5, 499, 159, 48);
		costumecatalogPage31Item3037BuyButton.visible = false;

		// costumecatalogPage31Item4136BuyButton
		const costumecatalogPage31Item4136BuyButton = this.add.zone(964.5, 724, 159, 48);
		costumecatalogPage31Item4136BuyButton.visible = false;

		// costumecatalogPage31Item1101BuyButton
		const costumecatalogPage31Item1101BuyButton = this.add.zone(1229.5, 327, 159, 48);
		costumecatalogPage31Item1101BuyButton.visible = false;

		// costumecatalogPage31Item3036BuyButton
		const costumecatalogPage31Item3036BuyButton = this.add.zone(1236.5, 557, 159, 48);
		costumecatalogPage31Item3036BuyButton.visible = false;

		// costumecatalogPage31Item4137BuyButton
		const costumecatalogPage31Item4137BuyButton = this.add.zone(1232.5, 783, 159, 48);
		costumecatalogPage31Item4137BuyButton.visible = false;

		// costumecatalogPage31Item4135BuyButton
		const costumecatalogPage31Item4135BuyButton = this.add.zone(543.5, 773, 159, 48);
		costumecatalogPage31Item4135BuyButton.visible = false;

		// costumecatalogPage31Item472BuyButton
		const costumecatalogPage31Item472BuyButton = this.add.zone(240.5, 332, 159, 48);
		costumecatalogPage31Item472BuyButton.visible = false;

		// costumecatalogPage31Item309BuyButton
		const costumecatalogPage31Item309BuyButton = this.add.zone(240.5, 548.5, 159, 47);
		costumecatalogPage31Item309BuyButton.visible = false;

		// costumecatalogPage31Item227BuyButton
		const costumecatalogPage31Item227BuyButton = this.add.zone(240.5, 774, 159, 48);
		costumecatalogPage31Item227BuyButton.visible = false;

		// costumecatalogPage31SecretButton
		const costumecatalogPage31SecretButton = this.add.zone(967, 381, 100, 104);
		costumecatalogPage31SecretButton.visible = false;
		addCatalogSecretStars(this, costumecatalogPage31SecretButton);

		// costumecatalogPage32
		const costumecatalogPage32 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page32");
		costumecatalogPage32.setOrigin(0, 0);
		costumecatalogPage32.visible = false;

		// costumecatalogPage32Item2043BuyButton
		const costumecatalogPage32Item2043BuyButton = this.add.zone(952.5, 356, 159, 48);
		costumecatalogPage32Item2043BuyButton.visible = false;

		// costumecatalogPage32Item4467BuyButton
		const costumecatalogPage32Item4467BuyButton = this.add.zone(952.5, 650, 159, 48);
		costumecatalogPage32Item4467BuyButton.visible = false;

		// costumecatalogPage32Item4466BuyButton
		const costumecatalogPage32Item4466BuyButton = this.add.zone(1210.5, 362.5, 159, 47);
		costumecatalogPage32Item4466BuyButton.visible = false;

		// costumecatalogPage32Item4468BuyButton
		const costumecatalogPage32Item4468BuyButton = this.add.zone(1210.5, 656.5, 159, 47);
		costumecatalogPage32Item4468BuyButton.visible = false;

		// costumecatalogPage33
		const costumecatalogPage33 = this.add.image(39, 19, "costumecatalog", "costumecatalog/page33");
		costumecatalogPage33.setOrigin(0, 0);
		costumecatalogPage33.visible = false;

		// costumecatalogPage33Item1106BuyButton
		const costumecatalogPage33Item1106BuyButton = this.add.zone(982.5, 282, 159, 48);
		costumecatalogPage33Item1106BuyButton.visible = false;

		// costumecatalogPage33Item119BuyButton
		const costumecatalogPage33Item119BuyButton = this.add.zone(979.5, 506, 159, 48);
		costumecatalogPage33Item119BuyButton.visible = false;

		// costumecatalogPage33Item3038BuyButton
		const costumecatalogPage33Item3038BuyButton = this.add.zone(1217.5, 382, 159, 48);
		costumecatalogPage33Item3038BuyButton.visible = false;

		// costumecatalogPage33Item5131BuyButton
		const costumecatalogPage33Item5131BuyButton = this.add.zone(1217.5, 616, 159, 48);
		costumecatalogPage33Item5131BuyButton.visible = false;

		// costumecatalogPage33Item4146BuyButton
		const costumecatalogPage33Item4146BuyButton = this.add.zone(981.5, 746, 159, 48);
		costumecatalogPage33Item4146BuyButton.visible = false;

		// costumecatalogPage34
		const costumecatalogPage34 = this.add.image(422, 30, "costumecatalog", "costumecatalog/page34");
		costumecatalogPage34.setOrigin(0, 0);
		costumecatalogPage34.visible = false;

		// costumecatalogCloseButton3
		const costumecatalogCloseButton3 = this.add.zone(1142.5, 65.5, 51, 51);
		costumecatalogCloseButton3.visible = false;

		// costumecatalogPreviousButton2
		const costumecatalogPreviousButton2 = this.add.zone(524.5, 742.5, 125, 225);
		costumecatalogPreviousButton2.visible = false;

		// costumecatalogCoins
		const costumecatalogCoins = this.add.image(776, 830, "costumecatalog", "costumecatalog/coins");
		costumecatalogCoins.setOrigin(0, 0);
		costumecatalogCoins.visible = false;

		// costumecatalogCoinsText
		const costumecatalogCoinsText = this.add.text(881, 886, "Your Coins:\n" + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#311d10",
			align: "center"
		});
		costumecatalogCoinsText.setOrigin(0.5, 0.5);
		costumecatalogCoinsText.angle = -6.4;
		costumecatalogCoinsText.visible = false;

		// costumecatalogSecretOverlay
		const costumecatalogSecretOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		costumecatalogSecretOverlay.setOrigin(0, 0);
		costumecatalogSecretOverlay.visible = false;

		// costumecatalogSecret2
		const costumecatalogSecret2 = this.add.image(476, 65, "costumecatalog", "costumecatalog/secret2");
		costumecatalogSecret2.setOrigin(0, 0);
		costumecatalogSecret2.visible = false;

		// costumecatalogSecret2Item212BuyButton
		const costumecatalogSecret2Item212BuyButton = this.add.zone(901.5, 264, 159, 48);
		costumecatalogSecret2Item212BuyButton.visible = false;

		// costumecatalogSecret2CloseButton
		const costumecatalogSecret2CloseButton = this.add.zone(1047, 90, 52, 52);
		costumecatalogSecret2CloseButton.visible = false;

		// costumecatalogSecret3
		const costumecatalogSecret3 = this.add.image(476, 65, "costumecatalog", "costumecatalog/secret3");
		costumecatalogSecret3.setOrigin(0, 0);
		costumecatalogSecret3.visible = false;

		// costumecatalogSecret3CloseButton
		const costumecatalogSecret3CloseButton = this.add.zone(1047, 90, 52, 52);
		costumecatalogSecret3CloseButton.visible = false;

		// costumecatalogSecret3Item716BuyButton
		const costumecatalogSecret3Item716BuyButton = this.add.zone(764.5, 536, 159, 48);
		costumecatalogSecret3Item716BuyButton.visible = false;

		// costumecatalogSecret4
		const costumecatalogSecret4 = this.add.image(476, 64, "costumecatalog", "costumecatalog/secret4");
		costumecatalogSecret4.setOrigin(0, 0);
		costumecatalogSecret4.visible = false;

		// costumecatalogSecret4Item186BuyButton
		const costumecatalogSecret4Item186BuyButton = this.add.zone(764.5, 481, 159, 48);
		costumecatalogSecret4Item186BuyButton.visible = false;

		// costumecatalogSecret4CloseButton
		const costumecatalogSecret4CloseButton = this.add.zone(1049.5, 90, 51, 52);
		costumecatalogSecret4CloseButton.visible = false;

		// costumecatalogSecret5
		const costumecatalogSecret5 = this.add.image(508, 66, "costumecatalog", "costumecatalog/secret5");
		costumecatalogSecret5.setOrigin(0, 0);
		costumecatalogSecret5.visible = false;

		// costumecatalogSecret5CloseButton
		const costumecatalogSecret5CloseButton = this.add.zone(1015.5, 92, 51, 52);
		costumecatalogSecret5CloseButton.visible = false;

		// costumecatalogSecret5Item6020BuyButton
		const costumecatalogSecret5Item6020BuyButton = this.add.zone(745.5, 428.5, 159, 47);
		costumecatalogSecret5Item6020BuyButton.visible = false;

		// costumecatalogSecret6
		const costumecatalogSecret6 = this.add.image(508, 66, "costumecatalog", "costumecatalog/secret6");
		costumecatalogSecret6.setOrigin(0, 0);
		costumecatalogSecret6.visible = false;

		// costumecatalogSecret6CloseButton
		const costumecatalogSecret6CloseButton = this.add.zone(1015.5, 92, 51, 52);
		costumecatalogSecret6CloseButton.visible = false;

		// costumecatalogSecret6Item1272BuyButton
		const costumecatalogSecret6Item1272BuyButton = this.add.zone(759.5, 431, 159, 48);
		costumecatalogSecret6Item1272BuyButton.visible = false;

		const pages = [
			[costumecatalogPage1, costumecatalogNextButton1, costumecatalogCloseButton1],
			[costumecatalogPage2, costumecatalogCloseButton2, costumecatalogContentsStage01Button, costumecatalogContentsStage02Button, costumecatalogContentsStage03Button, costumecatalogContentsStage04Button, costumecatalogContentsStage05Button, costumecatalogContentsStage06Button, costumecatalogContentsStage07Button, costumecatalogContentsStage08Button, costumecatalogContentsStage09Button, costumecatalogContentsStage10Button, costumecatalogContentsStage11Button, costumecatalogContentsStage12Button, costumecatalogContentsStage13Button, costumecatalogContentsStage14Button, costumecatalogContentsStage15Button, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage3, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage3Item987BuyButton, costumecatalogPage3Item995BuyButton, costumecatalogPage3Item9120BuyButton, costumecatalogPage3Item9047BuyButton, costumecatalogPage3Item9056BuyButton, costumecatalogPage3Item9039BuyButton, costumecatalogPage3Item9027BuyButton, costumecatalogPage3Item9002BuyButton, costumecatalogPage3Item998BuyButton, costumecatalogPage3Item9005BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage4, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage4Item489BuyButton, costumecatalogPage4Item5031BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage5, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage5Item834BuyButton, costumecatalogPage5Item835BuyButton, costumecatalogPage5Item190BuyButton, costumecatalogPage5Item126BuyButton, costumecatalogPage5Item675BuyButton, costumecatalogPage5SecretButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage6, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage6Item127BuyButton, costumecatalogPage6Item128BuyButton, costumecatalogPage6Item676BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage7, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage7Item665BuyButton, costumecatalogPage7Item786BuyButton, costumecatalogPage7Item327BuyButton, costumecatalogPage7Item787BuyButton, costumecatalogPage7Item316BuyButton, costumecatalogPage7Item432BuyButton, costumecatalogPage7SecretButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage8, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage8Item789BuyButton, costumecatalogPage8Item788BuyButton, costumecatalogPage8Item666BuyButton, costumecatalogPage8Item715BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage9, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage9Item123BuyButton, costumecatalogPage9Item302BuyButton, costumecatalogPage9Item765BuyButton, costumecatalogPage9Item124BuyButton, costumecatalogPage9Item315BuyButton, costumecatalogPage9Item766BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage10, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage10Item767BuyButton, costumecatalogPage10Item113BuyButton, costumecatalogPage10Item195BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage11, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage11Item4455BuyButton, costumecatalogPage11Item4456BuyButton, costumecatalogPage11Item6095BuyButton, costumecatalogPage11Item4457BuyButton, costumecatalogPage11Item6096BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage12, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage12Item2003BuyButton, costumecatalogPage12Item308BuyButton, costumecatalogPage12Item4114BuyButton, costumecatalogPage12Item367BuyButton, costumecatalogPage12Item132BuyButton, costumecatalogPage12Item4113BuyButton, costumecatalogPage12Item364BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage13, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage13Item1076BuyButton, costumecatalogPage13Item768BuyButton, costumecatalogPage13Item1077BuyButton, costumecatalogPage13Item3029BuyButton, costumecatalogPage13Item5044BuyButton, costumecatalogPage13Item4110BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage14, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage14Item4112BuyButton, costumecatalogPage14Item4111BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage15, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage15Item1056BuyButton, costumecatalogPage15Item4086BuyButton, costumecatalogPage15Item4085BuyButton, costumecatalogPage15Item1057BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage16, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage16Item4015BuyButton, costumecatalogPage16Item347BuyButton, costumecatalogPage16Item244BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage17, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage17Item1010BuyButton, costumecatalogPage17Item181BuyButton, costumecatalogPage17Item842BuyButton, costumecatalogPage17Item1009BuyButton, costumecatalogPage17Item4012BuyButton, costumecatalogPage17Item5003BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage18, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage18Item1011BuyButton, costumecatalogPage18Item3005BuyButton, costumecatalogPage18Item4013BuyButton, costumecatalogPage18Item6008BuyButton, costumecatalogPage18Item1012BuyButton, costumecatalogPage18Item4014BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage19, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage19Item1023BuyButton, costumecatalogPage19Item4036BuyButton, costumecatalogPage19Item301BuyButton, costumecatalogPage19Item1025BuyButton, costumecatalogPage19Item4038BuyButton, costumecatalogPage19Item3008BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage20, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage20Item4039BuyButton, costumecatalogPage20Item6010BuyButton, costumecatalogPage20Item1024BuyButton, costumecatalogPage20Item4037BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage21, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage21Item1015BuyButton, costumecatalogPage21Item4018BuyButton, costumecatalogPage21Item4426BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage22, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage22Item479BuyButton, costumecatalogPage22Item771BuyButton, costumecatalogPage22Item658BuyButton, costumecatalogPage22Item254BuyButton, costumecatalogPage22Item110BuyButton, costumecatalogPage22Item4004BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage23, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage23Item722BuyButton, costumecatalogPage23Item3002BuyButton, costumecatalogPage23Item659BuyButton, costumecatalogPage23Item772BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage24, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage25, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage25Item1199BuyButton, costumecatalogPage25Item4280BuyButton, costumecatalogPage25Item122BuyButton, costumecatalogPage25Item276BuyButton, costumecatalogPage25Item120BuyButton, costumecatalogPage25Item266BuyButton, costumecatalogPage25Item1016BuyButton, costumecatalogPage25Item4021BuyButton, costumecatalogPage25Item2004BuyButton, costumecatalogPage25Item458BuyButton, costumecatalogPage25Item245BuyButton, costumecatalogPage25Item268BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage26, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage26Item1116BuyButton, costumecatalogPage26Item2016BuyButton, costumecatalogPage26Item4192BuyButton, costumecatalogPage26Item1114BuyButton, costumecatalogPage26Item4190BuyButton, costumecatalogPage26Item6033BuyButton, costumecatalogPage26SecretButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage27, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage27Item1115BuyButton, costumecatalogPage27Item3041BuyButton, costumecatalogPage27Item1117BuyButton, costumecatalogPage27Item2017BuyButton, costumecatalogPage27Item4194BuyButton, costumecatalogPage27Item4191BuyButton, costumecatalogPage27Item6034BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage28, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage28Item477BuyButton, costumecatalogPage28Item762BuyButton, costumecatalogPage28Item763BuyButton, costumecatalogPage28Item367BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage29, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage29Item475BuyButton, costumecatalogPage29Item760BuyButton, costumecatalogPage29Item476BuyButton, costumecatalogPage29Item761BuyButton, costumecatalogPage29SecretButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage30, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage31, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage31Item4138BuyButton, costumecatalogPage31Item1102BuyButton, costumecatalogPage31Item3037BuyButton, costumecatalogPage31Item4136BuyButton, costumecatalogPage31Item1101BuyButton, costumecatalogPage31Item3036BuyButton, costumecatalogPage31Item4137BuyButton, costumecatalogPage31Item4135BuyButton, costumecatalogPage31Item472BuyButton, costumecatalogPage31Item309BuyButton, costumecatalogPage31Item227BuyButton, costumecatalogPage31SecretButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage32, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage32Item2043BuyButton, costumecatalogPage32Item4467BuyButton, costumecatalogPage32Item4466BuyButton, costumecatalogPage32Item4468BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage33, costumecatalogCloseButton2, costumecatalogPreviousButton1, costumecatalogNextButton2, costumecatalogCloseButton2, costumecatalogPage33Item1106BuyButton, costumecatalogPage33Item119BuyButton, costumecatalogPage33Item3038BuyButton, costumecatalogPage33Item5131BuyButton, costumecatalogPage33Item4146BuyButton, costumecatalogCoins, costumecatalogCoinsText],
			[costumecatalogPage34, costumecatalogCloseButton3, costumecatalogPreviousButton2]
		];

		const secrets = {
			2: [costumecatalogSecretOverlay, costumecatalogSecret2, costumecatalogSecret2Item212BuyButton, costumecatalogSecret2CloseButton],
			3: [costumecatalogSecretOverlay, costumecatalogSecret3, costumecatalogSecret3CloseButton, costumecatalogSecret3Item716BuyButton],
			4: [costumecatalogSecretOverlay, costumecatalogSecret4, costumecatalogSecret4Item186BuyButton, costumecatalogSecret4CloseButton],
			5: [costumecatalogSecretOverlay, costumecatalogSecret5, costumecatalogSecret5CloseButton, costumecatalogSecret5Item6020BuyButton],
			6: [costumecatalogSecretOverlay, costumecatalogSecret6, costumecatalogSecret6CloseButton, costumecatalogSecret6Item1272BuyButton]
		};

		addCatalogTagIcons(this, [...pages, ...Object.values(secrets)], [
			costumecatalogPage4Item489BuyButton,
			costumecatalogPage5Item834BuyButton,
			costumecatalogPage5Item835BuyButton,
			costumecatalogPage5Item190BuyButton,
			costumecatalogPage5Item126BuyButton,
			costumecatalogPage5Item675BuyButton,
			costumecatalogPage6Item127BuyButton,
			costumecatalogPage6Item128BuyButton,
			costumecatalogPage7Item665BuyButton,
			costumecatalogPage7Item786BuyButton,
			costumecatalogPage7Item327BuyButton,
			costumecatalogPage7Item787BuyButton,
			costumecatalogPage7Item316BuyButton,
			costumecatalogPage7Item432BuyButton,
			costumecatalogPage8Item789BuyButton,
			costumecatalogPage8Item788BuyButton,
			costumecatalogPage8Item666BuyButton,
			costumecatalogPage8Item715BuyButton,
			costumecatalogPage9Item123BuyButton,
			costumecatalogPage9Item302BuyButton,
			costumecatalogPage9Item765BuyButton,
			costumecatalogPage9Item124BuyButton,
			costumecatalogPage9Item315BuyButton,
			costumecatalogPage9Item766BuyButton,
			costumecatalogPage10Item767BuyButton,
			costumecatalogPage10Item113BuyButton,
			costumecatalogPage10Item195BuyButton,
			costumecatalogPage11Item4455BuyButton,
			costumecatalogPage11Item4456BuyButton,
			costumecatalogPage11Item6095BuyButton,
			costumecatalogPage11Item4457BuyButton,
			costumecatalogPage11Item6096BuyButton,
			costumecatalogPage12Item2003BuyButton,
			costumecatalogPage12Item308BuyButton,
			costumecatalogPage12Item4114BuyButton,
			costumecatalogPage12Item367BuyButton,
			costumecatalogPage12Item132BuyButton,
			costumecatalogPage12Item4113BuyButton,
			costumecatalogPage12Item364BuyButton,
			costumecatalogPage13Item1076BuyButton,
			costumecatalogPage13Item768BuyButton,
			costumecatalogPage13Item1077BuyButton,
			costumecatalogPage13Item3029BuyButton,
			costumecatalogPage13Item5044BuyButton,
			costumecatalogPage13Item4110BuyButton,
			costumecatalogPage14Item4112BuyButton,
			costumecatalogPage14Item4111BuyButton,
			costumecatalogPage15Item1056BuyButton,
			costumecatalogPage15Item4086BuyButton,
			costumecatalogPage15Item4085BuyButton,
			costumecatalogPage15Item1057BuyButton,
			costumecatalogPage16Item4015BuyButton,
			costumecatalogPage16Item347BuyButton,
			costumecatalogPage17Item1010BuyButton,
			costumecatalogPage17Item181BuyButton,
			costumecatalogPage17Item842BuyButton,
			costumecatalogPage17Item1009BuyButton,
			costumecatalogPage17Item4012BuyButton,
			costumecatalogPage17Item5003BuyButton,
			costumecatalogPage18Item1011BuyButton,
			costumecatalogPage18Item3005BuyButton,
			costumecatalogPage18Item4013BuyButton,
			costumecatalogPage18Item6008BuyButton,
			costumecatalogPage18Item1012BuyButton,
			costumecatalogPage18Item4014BuyButton,
			costumecatalogPage19Item1023BuyButton,
			costumecatalogPage19Item4036BuyButton,
			costumecatalogPage19Item301BuyButton,
			costumecatalogPage19Item1025BuyButton,
			costumecatalogPage19Item4038BuyButton,
			costumecatalogPage19Item3008BuyButton,
			costumecatalogPage20Item4039BuyButton,
			costumecatalogPage20Item6010BuyButton,
			costumecatalogPage20Item1024BuyButton,
			costumecatalogPage20Item4037BuyButton,
			costumecatalogPage21Item1015BuyButton,
			costumecatalogPage21Item4018BuyButton,
			costumecatalogPage21Item4426BuyButton,
			costumecatalogPage22Item479BuyButton,
			costumecatalogPage22Item771BuyButton,
			costumecatalogPage22Item658BuyButton,
			costumecatalogPage22Item254BuyButton,
			costumecatalogPage22Item110BuyButton,
			costumecatalogPage22Item4004BuyButton,
			costumecatalogPage23Item722BuyButton,
			costumecatalogPage23Item3002BuyButton,
			costumecatalogPage23Item659BuyButton,
			costumecatalogPage23Item772BuyButton,
			costumecatalogPage25Item1199BuyButton,
			costumecatalogPage25Item4280BuyButton,
			costumecatalogPage25Item122BuyButton,
			costumecatalogPage25Item276BuyButton,
			costumecatalogPage25Item120BuyButton,
			costumecatalogPage25Item266BuyButton,
			costumecatalogPage25Item1016BuyButton,
			costumecatalogPage25Item4021BuyButton,
			costumecatalogPage25Item2004BuyButton,
			costumecatalogPage25Item458BuyButton,
			costumecatalogPage25Item245BuyButton,
			costumecatalogPage25Item268BuyButton,
			costumecatalogPage26Item1116BuyButton,
			costumecatalogPage26Item2016BuyButton,
			costumecatalogPage26Item4192BuyButton,
			costumecatalogPage26Item1114BuyButton,
			costumecatalogPage26Item4190BuyButton,
			costumecatalogPage26Item6033BuyButton,
			costumecatalogPage27Item1115BuyButton,
			costumecatalogPage27Item3041BuyButton,
			costumecatalogPage27Item1117BuyButton,
			costumecatalogPage27Item2017BuyButton,
			costumecatalogPage27Item4194BuyButton,
			costumecatalogPage27Item4191BuyButton,
			costumecatalogPage27Item6034BuyButton,
			costumecatalogPage28Item477BuyButton,
			costumecatalogPage28Item762BuyButton,
			costumecatalogPage28Item763BuyButton,
			costumecatalogPage28Item367BuyButton,
			costumecatalogPage29Item475BuyButton,
			costumecatalogPage29Item760BuyButton,
			costumecatalogPage29Item476BuyButton,
			costumecatalogPage29Item761BuyButton,
			costumecatalogPage31Item4138BuyButton,
			costumecatalogPage31Item1102BuyButton,
			costumecatalogPage31Item3037BuyButton,
			costumecatalogPage31Item4136BuyButton,
			costumecatalogPage31Item1101BuyButton,
			costumecatalogPage31Item3036BuyButton,
			costumecatalogPage31Item4137BuyButton,
			costumecatalogPage31Item4135BuyButton,
			costumecatalogPage31Item472BuyButton,
			costumecatalogPage31Item309BuyButton,
			costumecatalogPage31Item227BuyButton,
			costumecatalogPage32Item2043BuyButton,
			costumecatalogPage32Item4467BuyButton,
			costumecatalogPage32Item4466BuyButton,
			costumecatalogPage32Item4468BuyButton,
			costumecatalogPage33Item1106BuyButton,
			costumecatalogPage33Item119BuyButton,
			costumecatalogPage33Item3038BuyButton,
			costumecatalogPage33Item5131BuyButton,
			costumecatalogPage33Item4146BuyButton,
			costumecatalogSecret2Item212BuyButton,
			costumecatalogSecret3Item716BuyButton,
			costumecatalogSecret4Item186BuyButton,
			costumecatalogSecret5Item6020BuyButton,
			costumecatalogSecret6Item1272BuyButton
		], [
			costumecatalogPage4Item5031BuyButton,
			costumecatalogPage6Item676BuyButton,
			costumecatalogPage16Item244BuyButton
		]);

		// Setting all interactives sprites starts here
		costumecatalogOverlay.setInteractive();
		costumecatalogSecretOverlay.setInteractive();
		costumecatalogNextButton1.setInteractive({ useHandCursor: true });
		costumecatalogCloseButton1.setInteractive({ useHandCursor: true });
		costumecatalogCloseButton2.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage01Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage02Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage03Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage04Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage05Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage06Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage07Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage08Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage09Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage10Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage11Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage12Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage13Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage14Button.setInteractive({ useHandCursor: true });
		costumecatalogContentsStage15Button.setInteractive({ useHandCursor: true });
		costumecatalogPreviousButton1.setInteractive({ useHandCursor: true });
		costumecatalogNextButton2.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item987BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item995BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9120BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9047BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9056BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9039BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9027BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9002BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item998BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage3Item9005BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage4Item489BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage4Item5031BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage5Item834BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage5Item835BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage5Item190BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage5Item126BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage5Item675BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage5SecretButton.setInteractive({ useHandCursor: true });
		costumecatalogPage6Item127BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage6Item128BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage6Item676BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7Item665BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7Item786BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7Item327BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7Item787BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7Item316BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7Item432BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage7SecretButton.setInteractive({ useHandCursor: true });
		costumecatalogPage8Item789BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage8Item788BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage8Item666BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage8Item715BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage9Item123BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage9Item302BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage9Item765BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage9Item124BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage9Item315BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage9Item766BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage10Item767BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage10Item113BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage10Item195BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage11Item4455BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage11Item4456BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage11Item6095BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage11Item4457BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage11Item6096BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item2003BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item308BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item4114BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item367BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item132BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item4113BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage12Item364BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage13Item1076BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage13Item768BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage13Item1077BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage13Item3029BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage13Item5044BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage13Item4110BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage14Item4112BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage14Item4111BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage15Item1056BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage15Item4086BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage15Item4085BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage15Item1057BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage16Item4015BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage16Item347BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage16Item244BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage17Item1010BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage17Item181BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage17Item842BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage17Item1009BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage17Item4012BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage17Item5003BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage18Item1011BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage18Item3005BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage18Item4013BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage18Item6008BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage18Item1012BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage18Item4014BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage19Item1023BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage19Item4036BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage19Item301BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage19Item1025BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage19Item4038BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage19Item3008BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage20Item4039BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage20Item6010BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage20Item1024BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage20Item4037BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage21Item1015BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage21Item4018BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage21Item4426BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage22Item479BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage22Item771BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage22Item658BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage22Item254BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage22Item110BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage22Item4004BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage23Item722BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage23Item3002BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage23Item659BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage23Item772BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item1199BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item4280BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item122BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item276BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item120BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item266BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item1016BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item4021BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item2004BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item458BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item245BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage25Item268BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26Item1116BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26Item2016BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26Item4192BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26Item1114BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26Item4190BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26Item6033BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage26SecretButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item1115BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item3041BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item1117BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item2017BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item4194BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item4191BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage27Item6034BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage28Item477BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage28Item762BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage28Item763BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage28Item367BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage29Item475BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage29Item760BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage29Item476BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage29Item761BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage29SecretButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item4138BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item1102BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item3037BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item4136BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item1101BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item3036BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item4137BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item4135BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item472BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item309BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31Item227BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage31SecretButton.setInteractive({ useHandCursor: true });
		costumecatalogPage32Item2043BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage32Item4467BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage32Item4466BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage32Item4468BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage33Item1106BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage33Item119BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage33Item3038BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage33Item5131BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogPage33Item4146BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogCloseButton3.setInteractive({ useHandCursor: true });
		costumecatalogPreviousButton2.setInteractive({ useHandCursor: true });
		costumecatalogSecret2Item212BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret2CloseButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret3CloseButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret3Item716BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret4Item186BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret4CloseButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret5CloseButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret5Item6020BuyButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret6CloseButton.setInteractive({ useHandCursor: true });
		costumecatalogSecret6Item1272BuyButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		costumecatalogPage3Item987BuyButton.on("pointerup", () => {
			buyCatalogItem(987);
		});

		costumecatalogPage3Item995BuyButton.on("pointerup", () => {
			buyCatalogItem(995);
		});

		costumecatalogPage3Item9120BuyButton.on("pointerup", () => {
			buyCatalogItem(9120);
		});

		costumecatalogPage3Item9047BuyButton.on("pointerup", () => {
			buyCatalogItem(9047);
		});

		costumecatalogPage3Item9056BuyButton.on("pointerup", () => {
			buyCatalogItem(9056);
		});

		costumecatalogPage3Item9039BuyButton.on("pointerup", () => {
			buyCatalogItem(9039);
		});

		costumecatalogPage3Item9027BuyButton.on("pointerup", () => {
			buyCatalogItem(9027);
		});

		costumecatalogPage3Item9002BuyButton.on("pointerup", () => {
			buyCatalogItem(9002);
		});

		costumecatalogPage3Item998BuyButton.on("pointerup", () => {
			buyCatalogItem(998);
		});

		costumecatalogPage3Item9005BuyButton.on("pointerup", () => {
			buyCatalogItem(9005);
		});

		costumecatalogPage4Item489BuyButton.on("pointerup", () => {
			buyCatalogItem(489);
		});

		costumecatalogPage4Item5031BuyButton.on("pointerup", () => {
			buyCatalogItem(5031);
		});

		costumecatalogPage5Item834BuyButton.on("pointerup", () => {
			buyCatalogItem(834);
		});

		costumecatalogPage5Item835BuyButton.on("pointerup", () => {
			buyCatalogItem(835);
		});

		costumecatalogPage5Item190BuyButton.on("pointerup", () => {
			buyCatalogItem(190);
		});

		costumecatalogPage5Item126BuyButton.on("pointerup", () => {
			buyCatalogItem(126);
		});

		costumecatalogPage5Item675BuyButton.on("pointerup", () => {
			buyCatalogItem(675);
		});

		costumecatalogPage6Item127BuyButton.on("pointerup", () => {
			buyCatalogItem(127);
		});

		costumecatalogPage6Item128BuyButton.on("pointerup", () => {
			buyCatalogItem(128);
		});

		costumecatalogPage6Item676BuyButton.on("pointerup", () => {
			buyCatalogItem(676);
		});

		costumecatalogPage7Item665BuyButton.on("pointerup", () => {
			buyCatalogItem(665);
		});

		costumecatalogPage7Item786BuyButton.on("pointerup", () => {
			buyCatalogItem(786);
		});

		costumecatalogPage7Item327BuyButton.on("pointerup", () => {
			buyCatalogItem(327);
		});

		costumecatalogPage7Item787BuyButton.on("pointerup", () => {
			buyCatalogItem(787);
		});

		costumecatalogPage7Item316BuyButton.on("pointerup", () => {
			buyCatalogItem(316);
		});

		costumecatalogPage7Item432BuyButton.on("pointerup", () => {
			buyCatalogItem(432);
		});

		costumecatalogPage8Item789BuyButton.on("pointerup", () => {
			buyCatalogItem(789);
		});

		costumecatalogPage8Item788BuyButton.on("pointerup", () => {
			buyCatalogItem(788);
		});

		costumecatalogPage8Item666BuyButton.on("pointerup", () => {
			buyCatalogItem(666);
		});

		costumecatalogPage8Item715BuyButton.on("pointerup", () => {
			buyCatalogItem(715);
		});

		costumecatalogPage9Item123BuyButton.on("pointerup", () => {
			buyCatalogItem(123);
		});

		costumecatalogPage9Item302BuyButton.on("pointerup", () => {
			buyCatalogItem(302);
		});

		costumecatalogPage9Item765BuyButton.on("pointerup", () => {
			buyCatalogItem(765);
		});

		costumecatalogPage9Item124BuyButton.on("pointerup", () => {
			buyCatalogItem(124);
		});

		costumecatalogPage9Item315BuyButton.on("pointerup", () => {
			buyCatalogItem(315);
		});

		costumecatalogPage9Item766BuyButton.on("pointerup", () => {
			buyCatalogItem(766);
		});

		costumecatalogPage10Item767BuyButton.on("pointerup", () => {
			buyCatalogItem(767);
		});

		costumecatalogPage10Item113BuyButton.on("pointerup", () => {
			buyCatalogItem(113);
		});

		costumecatalogPage10Item195BuyButton.on("pointerup", () => {
			buyCatalogItem(195);
		});

		costumecatalogPage11Item4455BuyButton.on("pointerup", () => {
			buyCatalogItem(4455);
		});

		costumecatalogPage11Item4456BuyButton.on("pointerup", () => {
			buyCatalogItem(4456);
		});

		costumecatalogPage11Item6095BuyButton.on("pointerup", () => {
			buyCatalogItem(6095);
		});

		costumecatalogPage11Item4457BuyButton.on("pointerup", () => {
			buyCatalogItem(4457);
		});

		costumecatalogPage11Item6096BuyButton.on("pointerup", () => {
			buyCatalogItem(6096);
		});

		costumecatalogPage12Item2003BuyButton.on("pointerup", () => {
			buyCatalogItem(2003);
		});

		costumecatalogPage12Item308BuyButton.on("pointerup", () => {
			buyCatalogItem(308);
		});

		costumecatalogPage12Item4114BuyButton.on("pointerup", () => {
			buyCatalogItem(4114);
		});

		costumecatalogPage12Item367BuyButton.on("pointerup", () => {
			buyCatalogItem(367);
		});

		costumecatalogPage12Item132BuyButton.on("pointerup", () => {
			buyCatalogItem(132);
		});

		costumecatalogPage12Item4113BuyButton.on("pointerup", () => {
			buyCatalogItem(4113);
		});

		costumecatalogPage12Item364BuyButton.on("pointerup", () => {
			buyCatalogItem(364);
		});

		costumecatalogPage13Item1076BuyButton.on("pointerup", () => {
			buyCatalogItem(1076);
		});

		costumecatalogPage13Item768BuyButton.on("pointerup", () => {
			buyCatalogItem(768);
		});

		costumecatalogPage13Item1077BuyButton.on("pointerup", () => {
			buyCatalogItem(1077);
		});

		costumecatalogPage13Item3029BuyButton.on("pointerup", () => {
			buyCatalogItem(3029);
		});

		costumecatalogPage13Item5044BuyButton.on("pointerup", () => {
			buyCatalogItem(5044);
		});

		costumecatalogPage13Item4110BuyButton.on("pointerup", () => {
			buyCatalogItem(4110);
		});

		costumecatalogPage14Item4112BuyButton.on("pointerup", () => {
			buyCatalogItem(4112);
		});

		costumecatalogPage14Item4111BuyButton.on("pointerup", () => {
			buyCatalogItem(4111);
		});

		costumecatalogPage15Item1056BuyButton.on("pointerup", () => {
			buyCatalogItem(1056);
		});

		costumecatalogPage15Item4086BuyButton.on("pointerup", () => {
			buyCatalogItem(4086);
		});

		costumecatalogPage15Item4085BuyButton.on("pointerup", () => {
			buyCatalogItem(4085);
		});

		costumecatalogPage15Item1057BuyButton.on("pointerup", () => {
			buyCatalogItem(1057);
		});

		costumecatalogPage16Item4015BuyButton.on("pointerup", () => {
			buyCatalogItem(4015);
		});

		costumecatalogPage16Item347BuyButton.on("pointerup", () => {
			buyCatalogItem(347);
		});

		costumecatalogPage16Item244BuyButton.on("pointerup", () => {
			buyCatalogItem(244);
		});

		costumecatalogPage17Item1010BuyButton.on("pointerup", () => {
			buyCatalogItem(1010);
		});

		costumecatalogPage17Item181BuyButton.on("pointerup", () => {
			buyCatalogItem(181);
		});

		costumecatalogPage17Item842BuyButton.on("pointerup", () => {
			buyCatalogItem(842);
		});

		costumecatalogPage17Item1009BuyButton.on("pointerup", () => {
			buyCatalogItem(1009);
		});

		costumecatalogPage17Item4012BuyButton.on("pointerup", () => {
			buyCatalogItem(4012);
		});

		costumecatalogPage17Item5003BuyButton.on("pointerup", () => {
			buyCatalogItem(5003);
		});

		costumecatalogPage18Item1011BuyButton.on("pointerup", () => {
			buyCatalogItem(1011);
		});

		costumecatalogPage18Item3005BuyButton.on("pointerup", () => {
			buyCatalogItem(3005);
		});

		costumecatalogPage18Item4013BuyButton.on("pointerup", () => {
			buyCatalogItem(4013);
		});

		costumecatalogPage18Item6008BuyButton.on("pointerup", () => {
			buyCatalogItem(6008);
		});

		costumecatalogPage18Item1012BuyButton.on("pointerup", () => {
			buyCatalogItem(1012);
		});

		costumecatalogPage18Item4014BuyButton.on("pointerup", () => {
			buyCatalogItem(4014);
		});

		costumecatalogPage19Item1023BuyButton.on("pointerup", () => {
			buyCatalogItem(1023);
		});

		costumecatalogPage19Item4036BuyButton.on("pointerup", () => {
			buyCatalogItem(4036);
		});

		costumecatalogPage19Item301BuyButton.on("pointerup", () => {
			buyCatalogItem(301);
		});

		costumecatalogPage19Item1025BuyButton.on("pointerup", () => {
			buyCatalogItem(1025);
		});

		costumecatalogPage19Item4038BuyButton.on("pointerup", () => {
			buyCatalogItem(4038);
		});

		costumecatalogPage19Item3008BuyButton.on("pointerup", () => {
			buyCatalogItem(3008);
		});

		costumecatalogPage20Item4039BuyButton.on("pointerup", () => {
			buyCatalogItem(4039);
		});

		costumecatalogPage20Item6010BuyButton.on("pointerup", () => {
			buyCatalogItem(6010);
		});

		costumecatalogPage20Item1024BuyButton.on("pointerup", () => {
			buyCatalogItem(1024);
		});

		costumecatalogPage20Item4037BuyButton.on("pointerup", () => {
			buyCatalogItem(4037);
		});

		costumecatalogPage21Item1015BuyButton.on("pointerup", () => {
			buyCatalogItem(1015);
		});

		costumecatalogPage21Item4018BuyButton.on("pointerup", () => {
			buyCatalogItem(4018);
		});

		costumecatalogPage21Item4426BuyButton.on("pointerup", () => {
			buyCatalogItem(4426);
		});

		costumecatalogPage22Item479BuyButton.on("pointerup", () => {
			buyCatalogItem(479);
		});

		costumecatalogPage22Item771BuyButton.on("pointerup", () => {
			buyCatalogItem(771);
		});

		costumecatalogPage22Item658BuyButton.on("pointerup", () => {
			buyCatalogItem(658);
		});

		costumecatalogPage22Item254BuyButton.on("pointerup", () => {
			buyCatalogItem(254);
		});

		costumecatalogPage22Item110BuyButton.on("pointerup", () => {
			buyCatalogItem(110);
		});

		costumecatalogPage22Item4004BuyButton.on("pointerup", () => {
			buyCatalogItem(4004);
		});

		costumecatalogPage23Item722BuyButton.on("pointerup", () => {
			buyCatalogItem(722);
		});

		costumecatalogPage23Item3002BuyButton.on("pointerup", () => {
			buyCatalogItem(3002);
		});

		costumecatalogPage23Item659BuyButton.on("pointerup", () => {
			buyCatalogItem(659);
		});

		costumecatalogPage23Item772BuyButton.on("pointerup", () => {
			buyCatalogItem(772);
		});

		costumecatalogPage25Item1199BuyButton.on("pointerup", () => {
			buyCatalogItem(1199);
		});

		costumecatalogPage25Item4280BuyButton.on("pointerup", () => {
			buyCatalogItem(4280);
		});

		costumecatalogPage25Item122BuyButton.on("pointerup", () => {
			buyCatalogItem(122);
		});

		costumecatalogPage25Item276BuyButton.on("pointerup", () => {
			buyCatalogItem(276);
		});

		costumecatalogPage25Item120BuyButton.on("pointerup", () => {
			buyCatalogItem(120);
		});

		costumecatalogPage25Item266BuyButton.on("pointerup", () => {
			buyCatalogItem(266);
		});

		costumecatalogPage25Item1016BuyButton.on("pointerup", () => {
			buyCatalogItem(1016);
		});

		costumecatalogPage25Item4021BuyButton.on("pointerup", () => {
			buyCatalogItem(4021);
		});

		costumecatalogPage25Item2004BuyButton.on("pointerup", () => {
			buyCatalogItem(2004);
		});

		costumecatalogPage25Item458BuyButton.on("pointerup", () => {
			buyCatalogItem(458);
		});

		costumecatalogPage25Item245BuyButton.on("pointerup", () => {
			buyCatalogItem(245);
		});

		costumecatalogPage25Item268BuyButton.on("pointerup", () => {
			buyCatalogItem(268);
		});

		costumecatalogPage26Item1116BuyButton.on("pointerup", () => {
			buyCatalogItem(1116);
		});

		costumecatalogPage26Item2016BuyButton.on("pointerup", () => {
			buyCatalogItem(2016);
		});

		costumecatalogPage26Item4192BuyButton.on("pointerup", () => {
			buyCatalogItem(4192);
		});

		costumecatalogPage26Item1114BuyButton.on("pointerup", () => {
			buyCatalogItem(1114);
		});

		costumecatalogPage26Item4190BuyButton.on("pointerup", () => {
			buyCatalogItem(4190);
		});

		costumecatalogPage26Item6033BuyButton.on("pointerup", () => {
			buyCatalogItem(6033);
		});

		costumecatalogPage27Item1115BuyButton.on("pointerup", () => {
			buyCatalogItem(1115);
		});

		costumecatalogPage27Item3041BuyButton.on("pointerup", () => {
			buyCatalogItem(3041);
		});

		costumecatalogPage27Item1117BuyButton.on("pointerup", () => {
			buyCatalogItem(1117);
		});

		costumecatalogPage27Item2017BuyButton.on("pointerup", () => {
			buyCatalogItem(2017);
		});

		costumecatalogPage27Item4194BuyButton.on("pointerup", () => {
			buyCatalogItem(4194);
		});

		costumecatalogPage27Item4191BuyButton.on("pointerup", () => {
			buyCatalogItem(4191);
		});

		costumecatalogPage27Item6034BuyButton.on("pointerup", () => {
			buyCatalogItem(6034);
		});

		costumecatalogPage28Item477BuyButton.on("pointerup", () => {
			buyCatalogItem(477);
		});

		costumecatalogPage28Item762BuyButton.on("pointerup", () => {
			buyCatalogItem(762);
		});

		costumecatalogPage28Item763BuyButton.on("pointerup", () => {
			buyCatalogItem(763);
		});

		costumecatalogPage28Item367BuyButton.on("pointerup", () => {
			buyCatalogItem(367);
		});

		costumecatalogPage29Item475BuyButton.on("pointerup", () => {
			buyCatalogItem(475);
		});

		costumecatalogPage29Item760BuyButton.on("pointerup", () => {
			buyCatalogItem(760);
		});

		costumecatalogPage29Item476BuyButton.on("pointerup", () => {
			buyCatalogItem(476);
		});

		costumecatalogPage29Item761BuyButton.on("pointerup", () => {
			buyCatalogItem(761);
		});

		costumecatalogPage31Item4138BuyButton.on("pointerup", () => {
			buyCatalogItem(4138);
		});

		costumecatalogPage31Item1102BuyButton.on("pointerup", () => {
			buyCatalogItem(1102);
		});

		costumecatalogPage31Item3037BuyButton.on("pointerup", () => {
			buyCatalogItem(3037);
		});

		costumecatalogPage31Item4136BuyButton.on("pointerup", () => {
			buyCatalogItem(4136);
		});

		costumecatalogPage31Item1101BuyButton.on("pointerup", () => {
			buyCatalogItem(1101);
		});

		costumecatalogPage31Item3036BuyButton.on("pointerup", () => {
			buyCatalogItem(3036);
		});

		costumecatalogPage31Item4137BuyButton.on("pointerup", () => {
			buyCatalogItem(4137);
		});

		costumecatalogPage31Item4135BuyButton.on("pointerup", () => {
			buyCatalogItem(4135);
		});

		costumecatalogPage31Item472BuyButton.on("pointerup", () => {
			buyCatalogItem(472);
		});

		costumecatalogPage31Item309BuyButton.on("pointerup", () => {
			buyCatalogItem(309);
		});

		costumecatalogPage31Item227BuyButton.on("pointerup", () => {
			buyCatalogItem(227);
		});

		costumecatalogPage32Item2043BuyButton.on("pointerup", () => {
			buyCatalogItem(2043);
		});

		costumecatalogPage32Item4467BuyButton.on("pointerup", () => {
			buyCatalogItem(4467);
		});

		costumecatalogPage32Item4466BuyButton.on("pointerup", () => {
			buyCatalogItem(4466);
		});

		costumecatalogPage32Item4468BuyButton.on("pointerup", () => {
			buyCatalogItem(4468);
		});

		costumecatalogPage33Item1106BuyButton.on("pointerup", () => {
			buyCatalogItem(1106);
		});

		costumecatalogPage33Item119BuyButton.on("pointerup", () => {
			buyCatalogItem(119);
		});

		costumecatalogPage33Item3038BuyButton.on("pointerup", () => {
			buyCatalogItem(3038);
		});

		costumecatalogPage33Item5131BuyButton.on("pointerup", () => {
			buyCatalogItem(5131);
		});

		costumecatalogPage33Item4146BuyButton.on("pointerup", () => {
			buyCatalogItem(4146);
		});

		costumecatalogSecret2Item212BuyButton.on("pointerup", () => {
			buyCatalogItem(212);
		});

		costumecatalogSecret2CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalogSecret3CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalogSecret3Item716BuyButton.on("pointerup", () => {
			buyCatalogItem(716);
		});

		costumecatalogSecret4Item186BuyButton.on("pointerup", () => {
			buyCatalogItem(186);
		});

		costumecatalogSecret4CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalogSecret5CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalogSecret5Item6020BuyButton.on("pointerup", () => {
			buyCatalogItem(6020);
		});

		costumecatalogSecret6CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		costumecatalogSecret6Item1272BuyButton.on("pointerup", () => {
			buyCatalogItem(1272);
		});

		costumecatalogPage5SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 2);
		});

		costumecatalogPage7SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 3);
		});

		costumecatalogPage26SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 6);
		});

		costumecatalogPage29SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 4);
		});

		costumecatalogPage31SecretButton.on("pointerup", () => {
			showCatalogSecret(secrets, 5);
		});

		costumecatalogContentsStage01Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 4);
		});

		costumecatalogContentsStage02Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 6);
		});

		costumecatalogContentsStage03Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 8);
		});

		costumecatalogContentsStage04Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 10);
		});

		costumecatalogContentsStage05Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 11);
		});

		costumecatalogContentsStage06Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 14);
		});

		costumecatalogContentsStage07Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 16);
		});

		costumecatalogContentsStage08Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 18);
		});

		costumecatalogContentsStage09Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 20);
		});

		costumecatalogContentsStage10Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 21);
		});

		costumecatalogContentsStage11Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 23);
		});

		costumecatalogContentsStage12Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 25);
		});

		costumecatalogContentsStage13Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 27);
		});

		costumecatalogContentsStage14Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 29);
		});

		costumecatalogContentsStage15Button.on("pointerup", () => {
			goToCatalogPage(this, pages, 31);
		});

		costumecatalogNextButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		costumecatalogCloseButton1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalogCloseButton2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalogPreviousButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		costumecatalogNextButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		costumecatalogCloseButton3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalogPreviousButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_COSTUME);
	}
}
