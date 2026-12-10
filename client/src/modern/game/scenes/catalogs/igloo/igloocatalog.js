import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { addCatalogButtonStates, createCatalogClip, goToCatalogPage, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea } from "../../../../../shared/game/catalogs/catalogPageHelper";
import { buyIglooItem } from "../catalogHelper";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { SCENE_CATALOG_IGLOO } from "../../sceneNames";

export class IglooCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_IGLOO);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "igloocatalog",
			paths: ["assets/catalogs/igloo/igloocatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins().toLocaleString("en-US");

		// igloocatalogOverlay
		const igloocatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.4);
		igloocatalogOverlay.setOrigin(0, 0);

		// igloocatalogPage1Art1
		const igloocatalogPage1Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page1Art1");
		igloocatalogPage1Art1.setOrigin(0, 0);

		// igloocatalogPage1Next1
		const igloocatalogPage1Next1 = this.add.image(950, 586, "igloocatalog", "igloocatalog/page1Next1");
		igloocatalogPage1Next1.setOrigin(0, 0);

		// igloocatalogPage1Next1Button
		const igloocatalogPage1Next1Button = this.add.zone(930, 586, 123, 223);
		igloocatalogPage1Next1Button.setOrigin(0, 0);

		// igloocatalogPage1Close2
		const igloocatalogPage1Close2 = this.add.image(1018, 27, "igloocatalog", "igloocatalog/page1Close2");
		igloocatalogPage1Close2.setOrigin(0, 0);

		// igloocatalogPage1Close2Button
		const igloocatalogPage1Close2Button = this.add.zone(1018, 27, 46, 47);
		igloocatalogPage1Close2Button.setOrigin(0, 0);

		// igloocatalogPage1Art2
		const igloocatalogPage1Art2 = this.add.image(560, 92, "igloocatalog", "igloocatalog/page1Art2");
		igloocatalogPage1Art2.setOrigin(0, 0);

		// igloocatalogPage1
		const igloocatalogPage1 = this.add.container(0, 0, [
			igloocatalogPage1Art1,
			igloocatalogPage1Next1,
			igloocatalogPage1Next1Button,
			igloocatalogPage1Close2,
			igloocatalogPage1Close2Button,
			igloocatalogPage1Art2
		]);

		// igloocatalogPage2Art1
		const igloocatalogPage2Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page2Art1");
		igloocatalogPage2Art1.setOrigin(0, 0);

		// igloocatalogPage2Art2
		const igloocatalogPage2Art2 = this.add.image(834, 168, "igloocatalog", "igloocatalog/page2Art2");
		igloocatalogPage2Art2.setOrigin(0, 0);

		// igloocatalogPage2Buy1
		const igloocatalogPage2Buy1 = this.add.image(993, 506, "igloocatalog", "igloocatalog/page2Buy1");
		igloocatalogPage2Buy1.setOrigin(0, 0);

		// igloocatalogPage2Buy1Button
		const igloocatalogPage2Buy1Button = this.add.zone(993, 506, 154, 43);
		igloocatalogPage2Buy1Button.setOrigin(0, 0);

		// igloocatalogPage2Art3
		const igloocatalogPage2Art3 = this.add.image(1053, 520, "igloocatalog", "igloocatalog/page2Art3");
		igloocatalogPage2Art3.setOrigin(0, 0);

		// igloocatalogPage2Art4
		const igloocatalogPage2Art4 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page2Art4");
		igloocatalogPage2Art4.setOrigin(0, 0);

		// igloocatalogPage2Art5
		const igloocatalogPage2Art5 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page2Art5");
		igloocatalogPage2Art5.setOrigin(0, 0);

		// igloocatalogPage2Coins
		const igloocatalogPage2Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage2Prev2
		const igloocatalogPage2Prev2 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page2Prev2");
		igloocatalogPage2Prev2.setOrigin(0, 0);

		// igloocatalogPage2Prev2Button
		const igloocatalogPage2Prev2Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage2Prev2Button.setOrigin(0, 0);

		// igloocatalogPage2Next3
		const igloocatalogPage2Next3 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page2Next3");
		igloocatalogPage2Next3.setOrigin(0, 0);

		// igloocatalogPage2Next3Button
		const igloocatalogPage2Next3Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage2Next3Button.setOrigin(0, 0);

		// igloocatalogPage2Close4
		const igloocatalogPage2Close4 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page2Close4");
		igloocatalogPage2Close4.setOrigin(0, 0);

		// igloocatalogPage2Close4Button
		const igloocatalogPage2Close4Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage2Close4Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame1
		const igloocatalogPage2SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage2SecretClipFrame2Art1
		const igloocatalogPage2SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page2SecretClipFrame2Art1");
		igloocatalogPage2SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Back1Button
		const igloocatalogPage2SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage2SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Art2
		const igloocatalogPage2SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page2SecretClipFrame2Art2");
		igloocatalogPage2SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Buy2
		const igloocatalogPage2SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page2SecretClipFrame2Buy2");
		igloocatalogPage2SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Buy2Button
		const igloocatalogPage2SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage2SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Art3
		const igloocatalogPage2SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page2SecretClipFrame2Art3");
		igloocatalogPage2SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Back3
		const igloocatalogPage2SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page2SecretClipFrame2Back3");
		igloocatalogPage2SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2Back3Button
		const igloocatalogPage2SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage2SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame2
		const igloocatalogPage2SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage2SecretClipFrame2Art1,
			igloocatalogPage2SecretClipFrame2Back1Button,
			igloocatalogPage2SecretClipFrame2Art2,
			igloocatalogPage2SecretClipFrame2Buy2,
			igloocatalogPage2SecretClipFrame2Buy2Button,
			igloocatalogPage2SecretClipFrame2Art3,
			igloocatalogPage2SecretClipFrame2Back3,
			igloocatalogPage2SecretClipFrame2Back3Button
		]);

		// igloocatalogPage2SecretClipFrame3Art1
		const igloocatalogPage2SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page2SecretClipFrame3Art1");
		igloocatalogPage2SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Back1Button
		const igloocatalogPage2SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage2SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Art2
		const igloocatalogPage2SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page2SecretClipFrame3Art2");
		igloocatalogPage2SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Buy2
		const igloocatalogPage2SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page2SecretClipFrame3Buy2");
		igloocatalogPage2SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Buy2Button
		const igloocatalogPage2SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage2SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Art3
		const igloocatalogPage2SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page2SecretClipFrame3Art3");
		igloocatalogPage2SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Back3
		const igloocatalogPage2SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page2SecretClipFrame3Back3");
		igloocatalogPage2SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3Back3Button
		const igloocatalogPage2SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage2SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame3
		const igloocatalogPage2SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage2SecretClipFrame3Art1,
			igloocatalogPage2SecretClipFrame3Back1Button,
			igloocatalogPage2SecretClipFrame3Art2,
			igloocatalogPage2SecretClipFrame3Buy2,
			igloocatalogPage2SecretClipFrame3Buy2Button,
			igloocatalogPage2SecretClipFrame3Art3,
			igloocatalogPage2SecretClipFrame3Back3,
			igloocatalogPage2SecretClipFrame3Back3Button
		]);

		// igloocatalogPage2SecretClipFrame4Art1
		const igloocatalogPage2SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page2SecretClipFrame4Art1");
		igloocatalogPage2SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Back1Button
		const igloocatalogPage2SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage2SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Art2
		const igloocatalogPage2SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page2SecretClipFrame4Art2");
		igloocatalogPage2SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Art3
		const igloocatalogPage2SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page2SecretClipFrame4Art3");
		igloocatalogPage2SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Button2
		const igloocatalogPage2SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page2SecretClipFrame4Button2");
		igloocatalogPage2SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Button2Button
		const igloocatalogPage2SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage2SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Art4
		const igloocatalogPage2SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page2SecretClipFrame4Art4");
		igloocatalogPage2SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Buy3
		const igloocatalogPage2SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page2SecretClipFrame4Buy3");
		igloocatalogPage2SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Buy3Button
		const igloocatalogPage2SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage2SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Art5
		const igloocatalogPage2SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page2SecretClipFrame4Art5");
		igloocatalogPage2SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Back4
		const igloocatalogPage2SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page2SecretClipFrame4Back4");
		igloocatalogPage2SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4Back4Button
		const igloocatalogPage2SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage2SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage2SecretClipFrame4
		const igloocatalogPage2SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage2SecretClipFrame4Art1,
			igloocatalogPage2SecretClipFrame4Back1Button,
			igloocatalogPage2SecretClipFrame4Art2,
			igloocatalogPage2SecretClipFrame4Art3,
			igloocatalogPage2SecretClipFrame4Button2,
			igloocatalogPage2SecretClipFrame4Button2Button,
			igloocatalogPage2SecretClipFrame4Art4,
			igloocatalogPage2SecretClipFrame4Buy3,
			igloocatalogPage2SecretClipFrame4Buy3Button,
			igloocatalogPage2SecretClipFrame4Art5,
			igloocatalogPage2SecretClipFrame4Back4,
			igloocatalogPage2SecretClipFrame4Back4Button
		]);

		// igloocatalogPage2
		const igloocatalogPage2 = this.add.container(0, 0, [
			igloocatalogPage2Art1,
			igloocatalogPage2Art2,
			igloocatalogPage2Buy1,
			igloocatalogPage2Buy1Button,
			igloocatalogPage2Art3,
			igloocatalogPage2Art4,
			igloocatalogPage2Art5,
			igloocatalogPage2Coins,
			igloocatalogPage2Prev2,
			igloocatalogPage2Prev2Button,
			igloocatalogPage2Next3,
			igloocatalogPage2Next3Button,
			igloocatalogPage2Close4,
			igloocatalogPage2Close4Button,
			igloocatalogPage2SecretClipFrame1,
			igloocatalogPage2SecretClipFrame2,
			igloocatalogPage2SecretClipFrame3,
			igloocatalogPage2SecretClipFrame4
		]);

		igloocatalogPage2.visible = false;

		// igloocatalogPage3Art1
		const igloocatalogPage3Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page3Art1");
		igloocatalogPage3Art1.setOrigin(0, 0);

		// igloocatalogPage3Art2
		const igloocatalogPage3Art2 = this.add.image(164, 79, "igloocatalog", "igloocatalog/page3Art2");
		igloocatalogPage3Art2.setOrigin(0, 0);

		// igloocatalogPage3Buy1
		const igloocatalogPage3Buy1 = this.add.image(1110, 271, "igloocatalog", "igloocatalog/page3Buy1");
		igloocatalogPage3Buy1.setOrigin(0, 0);

		// igloocatalogPage3Buy1Button
		const igloocatalogPage3Buy1Button = this.add.zone(1110, 271, 154, 43);
		igloocatalogPage3Buy1Button.setOrigin(0, 0);

		// igloocatalogPage3Art3
		const igloocatalogPage3Art3 = this.add.image(496, 286, "igloocatalog", "igloocatalog/page3Art3");
		igloocatalogPage3Art3.setOrigin(0, 0);

		// igloocatalogPage3Buy2
		const igloocatalogPage3Buy2 = this.add.image(477, 351, "igloocatalog", "igloocatalog/page3Buy2");
		igloocatalogPage3Buy2.setOrigin(0, 0);

		// igloocatalogPage3Buy2Button
		const igloocatalogPage3Buy2Button = this.add.zone(477, 351, 154, 43);
		igloocatalogPage3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage3Art4
		const igloocatalogPage3Art4 = this.add.image(261, 365, "igloocatalog", "igloocatalog/page3Art4");
		igloocatalogPage3Art4.setOrigin(0, 0);

		// igloocatalogPage3Buy3
		const igloocatalogPage3Buy3 = this.add.image(261, 584, "igloocatalog", "igloocatalog/page3Buy3");
		igloocatalogPage3Buy3.setOrigin(0, 0);

		// igloocatalogPage3Buy3Button
		const igloocatalogPage3Buy3Button = this.add.zone(261, 584, 154, 43);
		igloocatalogPage3Buy3Button.setOrigin(0, 0);

		// igloocatalogPage3Art5
		const igloocatalogPage3Art5 = this.add.image(325, 577, "igloocatalog", "igloocatalog/page3Art5");
		igloocatalogPage3Art5.setOrigin(0, 0);

		// igloocatalogPage3Buy4
		const igloocatalogPage3Buy4 = this.add.image(859, 610, "igloocatalog", "igloocatalog/page3Buy4");
		igloocatalogPage3Buy4.setOrigin(0, 0);

		// igloocatalogPage3Buy4Button
		const igloocatalogPage3Buy4Button = this.add.zone(859, 610, 154, 44);
		igloocatalogPage3Buy4Button.setOrigin(0, 0);

		// igloocatalogPage3Art6
		const igloocatalogPage3Art6 = this.add.image(924, 625, "igloocatalog", "igloocatalog/page3Art6");
		igloocatalogPage3Art6.setOrigin(0, 0);

		// igloocatalogPage3Secret5Button
		const igloocatalogPage3Secret5Button = this.add.zone(871, 195, 98, 102);
		igloocatalogPage3Secret5Button.setOrigin(0, 0);

		// igloocatalogPage3Art7
		const igloocatalogPage3Art7 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page3Art7");
		igloocatalogPage3Art7.setOrigin(0, 0);

		// igloocatalogPage3Art8
		const igloocatalogPage3Art8 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page3Art8");
		igloocatalogPage3Art8.setOrigin(0, 0);

		// igloocatalogPage3Coins
		const igloocatalogPage3Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage3Prev6
		const igloocatalogPage3Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page3Prev6");
		igloocatalogPage3Prev6.setOrigin(0, 0);

		// igloocatalogPage3Prev6Button
		const igloocatalogPage3Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage3Prev6Button.setOrigin(0, 0);

		// igloocatalogPage3Next7
		const igloocatalogPage3Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page3Next7");
		igloocatalogPage3Next7.setOrigin(0, 0);

		// igloocatalogPage3Next7Button
		const igloocatalogPage3Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage3Next7Button.setOrigin(0, 0);

		// igloocatalogPage3Close8
		const igloocatalogPage3Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page3Close8");
		igloocatalogPage3Close8.setOrigin(0, 0);

		// igloocatalogPage3Close8Button
		const igloocatalogPage3Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage3Close8Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame1
		const igloocatalogPage3SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage3SecretClipFrame2Art1
		const igloocatalogPage3SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page3SecretClipFrame2Art1");
		igloocatalogPage3SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Back1Button
		const igloocatalogPage3SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage3SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Art2
		const igloocatalogPage3SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page3SecretClipFrame2Art2");
		igloocatalogPage3SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Buy2
		const igloocatalogPage3SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page3SecretClipFrame2Buy2");
		igloocatalogPage3SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Buy2Button
		const igloocatalogPage3SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage3SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Art3
		const igloocatalogPage3SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page3SecretClipFrame2Art3");
		igloocatalogPage3SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Back3
		const igloocatalogPage3SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page3SecretClipFrame2Back3");
		igloocatalogPage3SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Back3Button
		const igloocatalogPage3SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage3SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2
		const igloocatalogPage3SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage3SecretClipFrame2Art1,
			igloocatalogPage3SecretClipFrame2Back1Button,
			igloocatalogPage3SecretClipFrame2Art2,
			igloocatalogPage3SecretClipFrame2Buy2,
			igloocatalogPage3SecretClipFrame2Buy2Button,
			igloocatalogPage3SecretClipFrame2Art3,
			igloocatalogPage3SecretClipFrame2Back3,
			igloocatalogPage3SecretClipFrame2Back3Button
		]);

		// igloocatalogPage3SecretClipFrame3Art1
		const igloocatalogPage3SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page3SecretClipFrame3Art1");
		igloocatalogPage3SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Back1Button
		const igloocatalogPage3SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage3SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Art2
		const igloocatalogPage3SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page3SecretClipFrame3Art2");
		igloocatalogPage3SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Buy2
		const igloocatalogPage3SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page3SecretClipFrame3Buy2");
		igloocatalogPage3SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Buy2Button
		const igloocatalogPage3SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage3SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Art3
		const igloocatalogPage3SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page3SecretClipFrame3Art3");
		igloocatalogPage3SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Back3
		const igloocatalogPage3SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page3SecretClipFrame3Back3");
		igloocatalogPage3SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3Back3Button
		const igloocatalogPage3SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage3SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame3
		const igloocatalogPage3SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage3SecretClipFrame3Art1,
			igloocatalogPage3SecretClipFrame3Back1Button,
			igloocatalogPage3SecretClipFrame3Art2,
			igloocatalogPage3SecretClipFrame3Buy2,
			igloocatalogPage3SecretClipFrame3Buy2Button,
			igloocatalogPage3SecretClipFrame3Art3,
			igloocatalogPage3SecretClipFrame3Back3,
			igloocatalogPage3SecretClipFrame3Back3Button
		]);

		// igloocatalogPage3SecretClipFrame4Art1
		const igloocatalogPage3SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page3SecretClipFrame4Art1");
		igloocatalogPage3SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Back1Button
		const igloocatalogPage3SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage3SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Art2
		const igloocatalogPage3SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page3SecretClipFrame4Art2");
		igloocatalogPage3SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Art3
		const igloocatalogPage3SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page3SecretClipFrame4Art3");
		igloocatalogPage3SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Button2
		const igloocatalogPage3SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page3SecretClipFrame4Button2");
		igloocatalogPage3SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Button2Button
		const igloocatalogPage3SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage3SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Art4
		const igloocatalogPage3SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page3SecretClipFrame4Art4");
		igloocatalogPage3SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Buy3
		const igloocatalogPage3SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page3SecretClipFrame4Buy3");
		igloocatalogPage3SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Buy3Button
		const igloocatalogPage3SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage3SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Art5
		const igloocatalogPage3SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page3SecretClipFrame4Art5");
		igloocatalogPage3SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Back4
		const igloocatalogPage3SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page3SecretClipFrame4Back4");
		igloocatalogPage3SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4Back4Button
		const igloocatalogPage3SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage3SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame4
		const igloocatalogPage3SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage3SecretClipFrame4Art1,
			igloocatalogPage3SecretClipFrame4Back1Button,
			igloocatalogPage3SecretClipFrame4Art2,
			igloocatalogPage3SecretClipFrame4Art3,
			igloocatalogPage3SecretClipFrame4Button2,
			igloocatalogPage3SecretClipFrame4Button2Button,
			igloocatalogPage3SecretClipFrame4Art4,
			igloocatalogPage3SecretClipFrame4Buy3,
			igloocatalogPage3SecretClipFrame4Buy3Button,
			igloocatalogPage3SecretClipFrame4Art5,
			igloocatalogPage3SecretClipFrame4Back4,
			igloocatalogPage3SecretClipFrame4Back4Button
		]);

		// igloocatalogPage3
		const igloocatalogPage3 = this.add.container(0, 0, [
			igloocatalogPage3Art1,
			igloocatalogPage3Art2,
			igloocatalogPage3Buy1,
			igloocatalogPage3Buy1Button,
			igloocatalogPage3Art3,
			igloocatalogPage3Buy2,
			igloocatalogPage3Buy2Button,
			igloocatalogPage3Art4,
			igloocatalogPage3Buy3,
			igloocatalogPage3Buy3Button,
			igloocatalogPage3Art5,
			igloocatalogPage3Buy4,
			igloocatalogPage3Buy4Button,
			igloocatalogPage3Art6,
			igloocatalogPage3Secret5Button,
			igloocatalogPage3Art7,
			igloocatalogPage3Art8,
			igloocatalogPage3Coins,
			igloocatalogPage3Prev6,
			igloocatalogPage3Prev6Button,
			igloocatalogPage3Next7,
			igloocatalogPage3Next7Button,
			igloocatalogPage3Close8,
			igloocatalogPage3Close8Button,
			igloocatalogPage3SecretClipFrame1,
			igloocatalogPage3SecretClipFrame2,
			igloocatalogPage3SecretClipFrame3,
			igloocatalogPage3SecretClipFrame4
		]);

		igloocatalogPage3.visible = false;

		// igloocatalogPage4Art1
		const igloocatalogPage4Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page4Art1");
		igloocatalogPage4Art1.setOrigin(0, 0);

		// igloocatalogPage4Art2
		const igloocatalogPage4Art2 = this.add.image(177, 80, "igloocatalog", "igloocatalog/page4Art2");
		igloocatalogPage4Art2.setOrigin(0, 0);

		// igloocatalogPage4Buy1
		const igloocatalogPage4Buy1 = this.add.image(480, 416, "igloocatalog", "igloocatalog/page4Buy1");
		igloocatalogPage4Buy1.setOrigin(0, 0);

		// igloocatalogPage4Buy1Button
		const igloocatalogPage4Buy1Button = this.add.zone(480, 416, 154, 43);
		igloocatalogPage4Buy1Button.setOrigin(0, 0);

		// igloocatalogPage4Art3
		const igloocatalogPage4Art3 = this.add.image(550, 120, "igloocatalog", "igloocatalog/page4Art3");
		igloocatalogPage4Art3.setOrigin(0, 0);

		// igloocatalogPage4Buy2
		const igloocatalogPage4Buy2 = this.add.image(1095, 153, "igloocatalog", "igloocatalog/page4Buy2");
		igloocatalogPage4Buy2.setOrigin(0, 0);

		// igloocatalogPage4Buy2Button
		const igloocatalogPage4Buy2Button = this.add.zone(1095, 153, 154, 43);
		igloocatalogPage4Buy2Button.setOrigin(0, 0);

		// igloocatalogPage4Art4
		const igloocatalogPage4Art4 = this.add.image(435, 166, "igloocatalog", "igloocatalog/page4Art4");
		igloocatalogPage4Art4.setOrigin(0, 0);

		// igloocatalogPage4Buy3
		const igloocatalogPage4Buy3 = this.add.image(479, 616, "igloocatalog", "igloocatalog/page4Buy3");
		igloocatalogPage4Buy3.setOrigin(0, 0);

		// igloocatalogPage4Buy3Button
		const igloocatalogPage4Buy3Button = this.add.zone(479, 616, 154, 43);
		igloocatalogPage4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage4Art5
		const igloocatalogPage4Art5 = this.add.image(549, 528, "igloocatalog", "igloocatalog/page4Art5");
		igloocatalogPage4Art5.setOrigin(0, 0);

		// igloocatalogPage4Buy4
		const igloocatalogPage4Buy4 = this.add.image(863, 561, "igloocatalog", "igloocatalog/page4Buy4");
		igloocatalogPage4Buy4.setOrigin(0, 0);

		// igloocatalogPage4Buy4Button
		const igloocatalogPage4Buy4Button = this.add.zone(863, 561, 154, 43);
		igloocatalogPage4Buy4Button.setOrigin(0, 0);

		// igloocatalogPage4Art6
		const igloocatalogPage4Art6 = this.add.image(432, 156, "igloocatalog", "igloocatalog/page4Art6");
		igloocatalogPage4Art6.setOrigin(0, 0);

		// igloocatalogPage4Buy5
		const igloocatalogPage4Buy5 = this.add.image(472, 189, "igloocatalog", "igloocatalog/page4Buy5");
		igloocatalogPage4Buy5.setOrigin(0, 0);

		// igloocatalogPage4Buy5Button
		const igloocatalogPage4Buy5Button = this.add.zone(472, 189, 154, 43);
		igloocatalogPage4Buy5Button.setOrigin(0, 0);

		// igloocatalogPage4Art7
		const igloocatalogPage4Art7 = this.add.image(542, 203, "igloocatalog", "igloocatalog/page4Art7");
		igloocatalogPage4Art7.setOrigin(0, 0);

		// igloocatalogPage4Secret6Button
		const igloocatalogPage4Secret6Button = this.add.zone(264, 122, 98, 102);
		igloocatalogPage4Secret6Button.setOrigin(0, 0);

		// igloocatalogPage4Art8
		const igloocatalogPage4Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page4Art8");
		igloocatalogPage4Art8.setOrigin(0, 0);

		// igloocatalogPage4Art9
		const igloocatalogPage4Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page4Art9");
		igloocatalogPage4Art9.setOrigin(0, 0);

		// igloocatalogPage4Coins
		const igloocatalogPage4Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage4Prev7
		const igloocatalogPage4Prev7 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page4Prev7");
		igloocatalogPage4Prev7.setOrigin(0, 0);

		// igloocatalogPage4Prev7Button
		const igloocatalogPage4Prev7Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage4Prev7Button.setOrigin(0, 0);

		// igloocatalogPage4Next8
		const igloocatalogPage4Next8 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page4Next8");
		igloocatalogPage4Next8.setOrigin(0, 0);

		// igloocatalogPage4Next8Button
		const igloocatalogPage4Next8Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage4Next8Button.setOrigin(0, 0);

		// igloocatalogPage4Close9
		const igloocatalogPage4Close9 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page4Close9");
		igloocatalogPage4Close9.setOrigin(0, 0);

		// igloocatalogPage4Close9Button
		const igloocatalogPage4Close9Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage4Close9Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame1
		const igloocatalogPage4SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage4SecretClipFrame2Art1
		const igloocatalogPage4SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page4SecretClipFrame2Art1");
		igloocatalogPage4SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Back1Button
		const igloocatalogPage4SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage4SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Art2
		const igloocatalogPage4SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page4SecretClipFrame2Art2");
		igloocatalogPage4SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Buy2
		const igloocatalogPage4SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page4SecretClipFrame2Buy2");
		igloocatalogPage4SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Buy2Button
		const igloocatalogPage4SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage4SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Art3
		const igloocatalogPage4SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page4SecretClipFrame2Art3");
		igloocatalogPage4SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Back3
		const igloocatalogPage4SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page4SecretClipFrame2Back3");
		igloocatalogPage4SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Back3Button
		const igloocatalogPage4SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage4SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2
		const igloocatalogPage4SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage4SecretClipFrame2Art1,
			igloocatalogPage4SecretClipFrame2Back1Button,
			igloocatalogPage4SecretClipFrame2Art2,
			igloocatalogPage4SecretClipFrame2Buy2,
			igloocatalogPage4SecretClipFrame2Buy2Button,
			igloocatalogPage4SecretClipFrame2Art3,
			igloocatalogPage4SecretClipFrame2Back3,
			igloocatalogPage4SecretClipFrame2Back3Button
		]);

		// igloocatalogPage4SecretClipFrame3Art1
		const igloocatalogPage4SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page4SecretClipFrame3Art1");
		igloocatalogPage4SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Back1Button
		const igloocatalogPage4SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage4SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Art2
		const igloocatalogPage4SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page4SecretClipFrame3Art2");
		igloocatalogPage4SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Buy2
		const igloocatalogPage4SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page4SecretClipFrame3Buy2");
		igloocatalogPage4SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Buy2Button
		const igloocatalogPage4SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage4SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Art3
		const igloocatalogPage4SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page4SecretClipFrame3Art3");
		igloocatalogPage4SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Back3
		const igloocatalogPage4SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page4SecretClipFrame3Back3");
		igloocatalogPage4SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3Back3Button
		const igloocatalogPage4SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage4SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame3
		const igloocatalogPage4SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage4SecretClipFrame3Art1,
			igloocatalogPage4SecretClipFrame3Back1Button,
			igloocatalogPage4SecretClipFrame3Art2,
			igloocatalogPage4SecretClipFrame3Buy2,
			igloocatalogPage4SecretClipFrame3Buy2Button,
			igloocatalogPage4SecretClipFrame3Art3,
			igloocatalogPage4SecretClipFrame3Back3,
			igloocatalogPage4SecretClipFrame3Back3Button
		]);

		// igloocatalogPage4SecretClipFrame4Art1
		const igloocatalogPage4SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page4SecretClipFrame4Art1");
		igloocatalogPage4SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Back1Button
		const igloocatalogPage4SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage4SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Art2
		const igloocatalogPage4SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page4SecretClipFrame4Art2");
		igloocatalogPage4SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Art3
		const igloocatalogPage4SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page4SecretClipFrame4Art3");
		igloocatalogPage4SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Button2
		const igloocatalogPage4SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page4SecretClipFrame4Button2");
		igloocatalogPage4SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Button2Button
		const igloocatalogPage4SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage4SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Art4
		const igloocatalogPage4SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page4SecretClipFrame4Art4");
		igloocatalogPage4SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Buy3
		const igloocatalogPage4SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page4SecretClipFrame4Buy3");
		igloocatalogPage4SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Buy3Button
		const igloocatalogPage4SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage4SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Art5
		const igloocatalogPage4SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page4SecretClipFrame4Art5");
		igloocatalogPage4SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Back4
		const igloocatalogPage4SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page4SecretClipFrame4Back4");
		igloocatalogPage4SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4Back4Button
		const igloocatalogPage4SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage4SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame4
		const igloocatalogPage4SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage4SecretClipFrame4Art1,
			igloocatalogPage4SecretClipFrame4Back1Button,
			igloocatalogPage4SecretClipFrame4Art2,
			igloocatalogPage4SecretClipFrame4Art3,
			igloocatalogPage4SecretClipFrame4Button2,
			igloocatalogPage4SecretClipFrame4Button2Button,
			igloocatalogPage4SecretClipFrame4Art4,
			igloocatalogPage4SecretClipFrame4Buy3,
			igloocatalogPage4SecretClipFrame4Buy3Button,
			igloocatalogPage4SecretClipFrame4Art5,
			igloocatalogPage4SecretClipFrame4Back4,
			igloocatalogPage4SecretClipFrame4Back4Button
		]);

		// igloocatalogPage4
		const igloocatalogPage4 = this.add.container(0, 0, [
			igloocatalogPage4Art1,
			igloocatalogPage4Art2,
			igloocatalogPage4Buy1,
			igloocatalogPage4Buy1Button,
			igloocatalogPage4Art3,
			igloocatalogPage4Buy2,
			igloocatalogPage4Buy2Button,
			igloocatalogPage4Art4,
			igloocatalogPage4Buy3,
			igloocatalogPage4Buy3Button,
			igloocatalogPage4Art5,
			igloocatalogPage4Buy4,
			igloocatalogPage4Buy4Button,
			igloocatalogPage4Art6,
			igloocatalogPage4Buy5,
			igloocatalogPage4Buy5Button,
			igloocatalogPage4Art7,
			igloocatalogPage4Secret6Button,
			igloocatalogPage4Art8,
			igloocatalogPage4Art9,
			igloocatalogPage4Coins,
			igloocatalogPage4Prev7,
			igloocatalogPage4Prev7Button,
			igloocatalogPage4Next8,
			igloocatalogPage4Next8Button,
			igloocatalogPage4Close9,
			igloocatalogPage4Close9Button,
			igloocatalogPage4SecretClipFrame1,
			igloocatalogPage4SecretClipFrame2,
			igloocatalogPage4SecretClipFrame3,
			igloocatalogPage4SecretClipFrame4
		]);

		igloocatalogPage4.visible = false;

		// igloocatalogPage5Art1
		const igloocatalogPage5Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page5Art1");
		igloocatalogPage5Art1.setOrigin(0, 0);

		// igloocatalogPage5Art2
		const igloocatalogPage5Art2 = this.add.image(176, 80, "igloocatalog", "igloocatalog/page5Art2");
		igloocatalogPage5Art2.setOrigin(0, 0);

		// igloocatalogPage5Buy1
		const igloocatalogPage5Buy1 = this.add.image(1096, 418, "igloocatalog", "igloocatalog/page5Buy1");
		igloocatalogPage5Buy1.setOrigin(0, 0);

		// igloocatalogPage5Buy1Button
		const igloocatalogPage5Buy1Button = this.add.zone(1096, 418, 154, 43);
		igloocatalogPage5Buy1Button.setOrigin(0, 0);

		// igloocatalogPage5Art3
		const igloocatalogPage5Art3 = this.add.image(431, 204, "igloocatalog", "igloocatalog/page5Art3");
		igloocatalogPage5Art3.setOrigin(0, 0);

		// igloocatalogPage5Buy2
		const igloocatalogPage5Buy2 = this.add.image(451, 237, "igloocatalog", "igloocatalog/page5Buy2");
		igloocatalogPage5Buy2.setOrigin(0, 0);

		// igloocatalogPage5Buy2Button
		const igloocatalogPage5Buy2Button = this.add.zone(451, 237, 154, 43);
		igloocatalogPage5Buy2Button.setOrigin(0, 0);

		// igloocatalogPage5Art4
		const igloocatalogPage5Art4 = this.add.image(515, 251, "igloocatalog", "igloocatalog/page5Art4");
		igloocatalogPage5Art4.setOrigin(0, 0);

		// igloocatalogPage5Buy3
		const igloocatalogPage5Buy3 = this.add.image(1095, 618, "igloocatalog", "igloocatalog/page5Buy3");
		igloocatalogPage5Buy3.setOrigin(0, 0);

		// igloocatalogPage5Buy3Button
		const igloocatalogPage5Buy3Button = this.add.zone(1095, 618, 153, 43);
		igloocatalogPage5Buy3Button.setOrigin(0, 0);

		// igloocatalogPage5Art5
		const igloocatalogPage5Art5 = this.add.image(256, 528, "igloocatalog", "igloocatalog/page5Art5");
		igloocatalogPage5Art5.setOrigin(0, 0);

		// igloocatalogPage5Buy4
		const igloocatalogPage5Buy4 = this.add.image(273, 561, "igloocatalog", "igloocatalog/page5Buy4");
		igloocatalogPage5Buy4.setOrigin(0, 0);

		// igloocatalogPage5Buy4Button
		const igloocatalogPage5Buy4Button = this.add.zone(273, 561, 154, 43);
		igloocatalogPage5Buy4Button.setOrigin(0, 0);

		// igloocatalogPage5Art6
		const igloocatalogPage5Art6 = this.add.image(342, 158, "igloocatalog", "igloocatalog/page5Art6");
		igloocatalogPage5Art6.setOrigin(0, 0);

		// igloocatalogPage5Buy5
		const igloocatalogPage5Buy5 = this.add.image(1088, 191, "igloocatalog", "igloocatalog/page5Buy5");
		igloocatalogPage5Buy5.setOrigin(0, 0);

		// igloocatalogPage5Buy5Button
		const igloocatalogPage5Buy5Button = this.add.zone(1088, 191, 154, 43);
		igloocatalogPage5Buy5Button.setOrigin(0, 0);

		// igloocatalogPage5Art7
		const igloocatalogPage5Art7 = this.add.image(231, 96, "igloocatalog", "igloocatalog/page5Art7");
		igloocatalogPage5Art7.setOrigin(0, 0);

		// igloocatalogPage5Art8
		const igloocatalogPage5Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page5Art8");
		igloocatalogPage5Art8.setOrigin(0, 0);

		// igloocatalogPage5Art9
		const igloocatalogPage5Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page5Art9");
		igloocatalogPage5Art9.setOrigin(0, 0);

		// igloocatalogPage5Coins
		const igloocatalogPage5Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage5Prev6
		const igloocatalogPage5Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page5Prev6");
		igloocatalogPage5Prev6.setOrigin(0, 0);

		// igloocatalogPage5Prev6Button
		const igloocatalogPage5Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage5Prev6Button.setOrigin(0, 0);

		// igloocatalogPage5Next7
		const igloocatalogPage5Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page5Next7");
		igloocatalogPage5Next7.setOrigin(0, 0);

		// igloocatalogPage5Next7Button
		const igloocatalogPage5Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage5Next7Button.setOrigin(0, 0);

		// igloocatalogPage5Close8
		const igloocatalogPage5Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page5Close8");
		igloocatalogPage5Close8.setOrigin(0, 0);

		// igloocatalogPage5Close8Button
		const igloocatalogPage5Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage5Close8Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame1
		const igloocatalogPage5SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage5SecretClipFrame2Art1
		const igloocatalogPage5SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page5SecretClipFrame2Art1");
		igloocatalogPage5SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Back1Button
		const igloocatalogPage5SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage5SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Art2
		const igloocatalogPage5SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page5SecretClipFrame2Art2");
		igloocatalogPage5SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Buy2
		const igloocatalogPage5SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page5SecretClipFrame2Buy2");
		igloocatalogPage5SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Buy2Button
		const igloocatalogPage5SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage5SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Art3
		const igloocatalogPage5SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page5SecretClipFrame2Art3");
		igloocatalogPage5SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Back3
		const igloocatalogPage5SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page5SecretClipFrame2Back3");
		igloocatalogPage5SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2Back3Button
		const igloocatalogPage5SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage5SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame2
		const igloocatalogPage5SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage5SecretClipFrame2Art1,
			igloocatalogPage5SecretClipFrame2Back1Button,
			igloocatalogPage5SecretClipFrame2Art2,
			igloocatalogPage5SecretClipFrame2Buy2,
			igloocatalogPage5SecretClipFrame2Buy2Button,
			igloocatalogPage5SecretClipFrame2Art3,
			igloocatalogPage5SecretClipFrame2Back3,
			igloocatalogPage5SecretClipFrame2Back3Button
		]);

		// igloocatalogPage5SecretClipFrame3Art1
		const igloocatalogPage5SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page5SecretClipFrame3Art1");
		igloocatalogPage5SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Back1Button
		const igloocatalogPage5SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage5SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Art2
		const igloocatalogPage5SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page5SecretClipFrame3Art2");
		igloocatalogPage5SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Buy2
		const igloocatalogPage5SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page5SecretClipFrame3Buy2");
		igloocatalogPage5SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Buy2Button
		const igloocatalogPage5SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage5SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Art3
		const igloocatalogPage5SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page5SecretClipFrame3Art3");
		igloocatalogPage5SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Back3
		const igloocatalogPage5SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page5SecretClipFrame3Back3");
		igloocatalogPage5SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3Back3Button
		const igloocatalogPage5SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage5SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame3
		const igloocatalogPage5SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage5SecretClipFrame3Art1,
			igloocatalogPage5SecretClipFrame3Back1Button,
			igloocatalogPage5SecretClipFrame3Art2,
			igloocatalogPage5SecretClipFrame3Buy2,
			igloocatalogPage5SecretClipFrame3Buy2Button,
			igloocatalogPage5SecretClipFrame3Art3,
			igloocatalogPage5SecretClipFrame3Back3,
			igloocatalogPage5SecretClipFrame3Back3Button
		]);

		// igloocatalogPage5SecretClipFrame4Art1
		const igloocatalogPage5SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page5SecretClipFrame4Art1");
		igloocatalogPage5SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Back1Button
		const igloocatalogPage5SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage5SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Art2
		const igloocatalogPage5SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page5SecretClipFrame4Art2");
		igloocatalogPage5SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Art3
		const igloocatalogPage5SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page5SecretClipFrame4Art3");
		igloocatalogPage5SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Button2
		const igloocatalogPage5SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page5SecretClipFrame4Button2");
		igloocatalogPage5SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Button2Button
		const igloocatalogPage5SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage5SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Art4
		const igloocatalogPage5SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page5SecretClipFrame4Art4");
		igloocatalogPage5SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Buy3
		const igloocatalogPage5SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page5SecretClipFrame4Buy3");
		igloocatalogPage5SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Buy3Button
		const igloocatalogPage5SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage5SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Art5
		const igloocatalogPage5SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page5SecretClipFrame4Art5");
		igloocatalogPage5SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Back4
		const igloocatalogPage5SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page5SecretClipFrame4Back4");
		igloocatalogPage5SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4Back4Button
		const igloocatalogPage5SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage5SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage5SecretClipFrame4
		const igloocatalogPage5SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage5SecretClipFrame4Art1,
			igloocatalogPage5SecretClipFrame4Back1Button,
			igloocatalogPage5SecretClipFrame4Art2,
			igloocatalogPage5SecretClipFrame4Art3,
			igloocatalogPage5SecretClipFrame4Button2,
			igloocatalogPage5SecretClipFrame4Button2Button,
			igloocatalogPage5SecretClipFrame4Art4,
			igloocatalogPage5SecretClipFrame4Buy3,
			igloocatalogPage5SecretClipFrame4Buy3Button,
			igloocatalogPage5SecretClipFrame4Art5,
			igloocatalogPage5SecretClipFrame4Back4,
			igloocatalogPage5SecretClipFrame4Back4Button
		]);

		// igloocatalogPage5
		const igloocatalogPage5 = this.add.container(0, 0, [
			igloocatalogPage5Art1,
			igloocatalogPage5Art2,
			igloocatalogPage5Buy1,
			igloocatalogPage5Buy1Button,
			igloocatalogPage5Art3,
			igloocatalogPage5Buy2,
			igloocatalogPage5Buy2Button,
			igloocatalogPage5Art4,
			igloocatalogPage5Buy3,
			igloocatalogPage5Buy3Button,
			igloocatalogPage5Art5,
			igloocatalogPage5Buy4,
			igloocatalogPage5Buy4Button,
			igloocatalogPage5Art6,
			igloocatalogPage5Buy5,
			igloocatalogPage5Buy5Button,
			igloocatalogPage5Art7,
			igloocatalogPage5Art8,
			igloocatalogPage5Art9,
			igloocatalogPage5Coins,
			igloocatalogPage5Prev6,
			igloocatalogPage5Prev6Button,
			igloocatalogPage5Next7,
			igloocatalogPage5Next7Button,
			igloocatalogPage5Close8,
			igloocatalogPage5Close8Button,
			igloocatalogPage5SecretClipFrame1,
			igloocatalogPage5SecretClipFrame2,
			igloocatalogPage5SecretClipFrame3,
			igloocatalogPage5SecretClipFrame4
		]);

		igloocatalogPage5.visible = false;

		// igloocatalogPage6Art1
		const igloocatalogPage6Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page6Art1");
		igloocatalogPage6Art1.setOrigin(0, 0);

		// igloocatalogPage6Art2
		const igloocatalogPage6Art2 = this.add.image(158, 82, "igloocatalog", "igloocatalog/page6Art2");
		igloocatalogPage6Art2.setOrigin(0, 0);

		// igloocatalogPage6Buy1
		const igloocatalogPage6Buy1 = this.add.image(1064, 633, "igloocatalog", "igloocatalog/page6Buy1");
		igloocatalogPage6Buy1.setOrigin(0, 0);

		// igloocatalogPage6Buy1Button
		const igloocatalogPage6Buy1Button = this.add.zone(1064, 633, 154, 43);
		igloocatalogPage6Buy1Button.setOrigin(0, 0);

		// igloocatalogPage6Art3
		const igloocatalogPage6Art3 = this.add.image(215, 152, "igloocatalog", "igloocatalog/page6Art3");
		igloocatalogPage6Art3.setOrigin(0, 0);

		// igloocatalogPage6Buy2
		const igloocatalogPage6Buy2 = this.add.image(230, 267, "igloocatalog", "igloocatalog/page6Buy2");
		igloocatalogPage6Buy2.setOrigin(0, 0);

		// igloocatalogPage6Buy2Button
		const igloocatalogPage6Buy2Button = this.add.zone(230, 267, 154, 43);
		igloocatalogPage6Buy2Button.setOrigin(0, 0);

		// igloocatalogPage6Art4
		const igloocatalogPage6Art4 = this.add.image(212, 281, "igloocatalog", "igloocatalog/page6Art4");
		igloocatalogPage6Art4.setOrigin(0, 0);

		// igloocatalogPage6Buy3
		const igloocatalogPage6Buy3 = this.add.image(218, 497, "igloocatalog", "igloocatalog/page6Buy3");
		igloocatalogPage6Buy3.setOrigin(0, 0);

		// igloocatalogPage6Buy3Button
		const igloocatalogPage6Buy3Button = this.add.zone(218, 497, 154, 43);
		igloocatalogPage6Buy3Button.setOrigin(0, 0);

		// igloocatalogPage6Art5
		const igloocatalogPage6Art5 = this.add.image(278, 120, "igloocatalog", "igloocatalog/page6Art5");
		igloocatalogPage6Art5.setOrigin(0, 0);

		// igloocatalogPage6Buy4
		const igloocatalogPage6Buy4 = this.add.image(1080, 201, "igloocatalog", "igloocatalog/page6Buy4");
		igloocatalogPage6Buy4.setOrigin(0, 0);

		// igloocatalogPage6Buy4Button
		const igloocatalogPage6Buy4Button = this.add.zone(1080, 201, 154, 43);
		igloocatalogPage6Buy4Button.setOrigin(0, 0);

		// igloocatalogPage6Art6
		const igloocatalogPage6Art6 = this.add.image(1142, 215, "igloocatalog", "igloocatalog/page6Art6");
		igloocatalogPage6Art6.setOrigin(0, 0);

		// igloocatalogPage6Art7
		const igloocatalogPage6Art7 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page6Art7");
		igloocatalogPage6Art7.setOrigin(0, 0);

		// igloocatalogPage6Art8
		const igloocatalogPage6Art8 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page6Art8");
		igloocatalogPage6Art8.setOrigin(0, 0);

		// igloocatalogPage6Coins
		const igloocatalogPage6Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage6Prev5
		const igloocatalogPage6Prev5 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page6Prev5");
		igloocatalogPage6Prev5.setOrigin(0, 0);

		// igloocatalogPage6Prev5Button
		const igloocatalogPage6Prev5Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage6Prev5Button.setOrigin(0, 0);

		// igloocatalogPage6Next6
		const igloocatalogPage6Next6 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page6Next6");
		igloocatalogPage6Next6.setOrigin(0, 0);

		// igloocatalogPage6Next6Button
		const igloocatalogPage6Next6Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage6Next6Button.setOrigin(0, 0);

		// igloocatalogPage6Close7
		const igloocatalogPage6Close7 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page6Close7");
		igloocatalogPage6Close7.setOrigin(0, 0);

		// igloocatalogPage6Close7Button
		const igloocatalogPage6Close7Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage6Close7Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame1
		const igloocatalogPage6SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage6SecretClipFrame2Art1
		const igloocatalogPage6SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page6SecretClipFrame2Art1");
		igloocatalogPage6SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Back1Button
		const igloocatalogPage6SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage6SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Art2
		const igloocatalogPage6SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page6SecretClipFrame2Art2");
		igloocatalogPage6SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Buy2
		const igloocatalogPage6SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page6SecretClipFrame2Buy2");
		igloocatalogPage6SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Buy2Button
		const igloocatalogPage6SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage6SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Art3
		const igloocatalogPage6SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page6SecretClipFrame2Art3");
		igloocatalogPage6SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Back3
		const igloocatalogPage6SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page6SecretClipFrame2Back3");
		igloocatalogPage6SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2Back3Button
		const igloocatalogPage6SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage6SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame2
		const igloocatalogPage6SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage6SecretClipFrame2Art1,
			igloocatalogPage6SecretClipFrame2Back1Button,
			igloocatalogPage6SecretClipFrame2Art2,
			igloocatalogPage6SecretClipFrame2Buy2,
			igloocatalogPage6SecretClipFrame2Buy2Button,
			igloocatalogPage6SecretClipFrame2Art3,
			igloocatalogPage6SecretClipFrame2Back3,
			igloocatalogPage6SecretClipFrame2Back3Button
		]);

		// igloocatalogPage6SecretClipFrame3Art1
		const igloocatalogPage6SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page6SecretClipFrame3Art1");
		igloocatalogPage6SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Back1Button
		const igloocatalogPage6SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage6SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Art2
		const igloocatalogPage6SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page6SecretClipFrame3Art2");
		igloocatalogPage6SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Buy2
		const igloocatalogPage6SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page6SecretClipFrame3Buy2");
		igloocatalogPage6SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Buy2Button
		const igloocatalogPage6SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage6SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Art3
		const igloocatalogPage6SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page6SecretClipFrame3Art3");
		igloocatalogPage6SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Back3
		const igloocatalogPage6SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page6SecretClipFrame3Back3");
		igloocatalogPage6SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3Back3Button
		const igloocatalogPage6SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage6SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame3
		const igloocatalogPage6SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage6SecretClipFrame3Art1,
			igloocatalogPage6SecretClipFrame3Back1Button,
			igloocatalogPage6SecretClipFrame3Art2,
			igloocatalogPage6SecretClipFrame3Buy2,
			igloocatalogPage6SecretClipFrame3Buy2Button,
			igloocatalogPage6SecretClipFrame3Art3,
			igloocatalogPage6SecretClipFrame3Back3,
			igloocatalogPage6SecretClipFrame3Back3Button
		]);

		// igloocatalogPage6SecretClipFrame4Art1
		const igloocatalogPage6SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page6SecretClipFrame4Art1");
		igloocatalogPage6SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Back1Button
		const igloocatalogPage6SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage6SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Art2
		const igloocatalogPage6SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page6SecretClipFrame4Art2");
		igloocatalogPage6SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Art3
		const igloocatalogPage6SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page6SecretClipFrame4Art3");
		igloocatalogPage6SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Button2
		const igloocatalogPage6SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page6SecretClipFrame4Button2");
		igloocatalogPage6SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Button2Button
		const igloocatalogPage6SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage6SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Art4
		const igloocatalogPage6SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page6SecretClipFrame4Art4");
		igloocatalogPage6SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Buy3
		const igloocatalogPage6SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page6SecretClipFrame4Buy3");
		igloocatalogPage6SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Buy3Button
		const igloocatalogPage6SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage6SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Art5
		const igloocatalogPage6SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page6SecretClipFrame4Art5");
		igloocatalogPage6SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Back4
		const igloocatalogPage6SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page6SecretClipFrame4Back4");
		igloocatalogPage6SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4Back4Button
		const igloocatalogPage6SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage6SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage6SecretClipFrame4
		const igloocatalogPage6SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage6SecretClipFrame4Art1,
			igloocatalogPage6SecretClipFrame4Back1Button,
			igloocatalogPage6SecretClipFrame4Art2,
			igloocatalogPage6SecretClipFrame4Art3,
			igloocatalogPage6SecretClipFrame4Button2,
			igloocatalogPage6SecretClipFrame4Button2Button,
			igloocatalogPage6SecretClipFrame4Art4,
			igloocatalogPage6SecretClipFrame4Buy3,
			igloocatalogPage6SecretClipFrame4Buy3Button,
			igloocatalogPage6SecretClipFrame4Art5,
			igloocatalogPage6SecretClipFrame4Back4,
			igloocatalogPage6SecretClipFrame4Back4Button
		]);

		// igloocatalogPage6
		const igloocatalogPage6 = this.add.container(0, 0, [
			igloocatalogPage6Art1,
			igloocatalogPage6Art2,
			igloocatalogPage6Buy1,
			igloocatalogPage6Buy1Button,
			igloocatalogPage6Art3,
			igloocatalogPage6Buy2,
			igloocatalogPage6Buy2Button,
			igloocatalogPage6Art4,
			igloocatalogPage6Buy3,
			igloocatalogPage6Buy3Button,
			igloocatalogPage6Art5,
			igloocatalogPage6Buy4,
			igloocatalogPage6Buy4Button,
			igloocatalogPage6Art6,
			igloocatalogPage6Art7,
			igloocatalogPage6Art8,
			igloocatalogPage6Coins,
			igloocatalogPage6Prev5,
			igloocatalogPage6Prev5Button,
			igloocatalogPage6Next6,
			igloocatalogPage6Next6Button,
			igloocatalogPage6Close7,
			igloocatalogPage6Close7Button,
			igloocatalogPage6SecretClipFrame1,
			igloocatalogPage6SecretClipFrame2,
			igloocatalogPage6SecretClipFrame3,
			igloocatalogPage6SecretClipFrame4
		]);

		igloocatalogPage6.visible = false;

		// igloocatalogPage7Art1
		const igloocatalogPage7Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page7Art1");
		igloocatalogPage7Art1.setOrigin(0, 0);

		// igloocatalogPage7Art2
		const igloocatalogPage7Art2 = this.add.image(179, 76, "igloocatalog", "igloocatalog/page7Art2");
		igloocatalogPage7Art2.setOrigin(0, 0);

		// igloocatalogPage7Buy1
		const igloocatalogPage7Buy1 = this.add.image(371, 459, "igloocatalog", "igloocatalog/page7Buy1");
		igloocatalogPage7Buy1.setOrigin(0, 0);

		// igloocatalogPage7Buy1Button
		const igloocatalogPage7Buy1Button = this.add.zone(371, 459, 154, 43);
		igloocatalogPage7Buy1Button.setOrigin(0, 0);

		// igloocatalogPage7Art3
		const igloocatalogPage7Art3 = this.add.image(433, 292, "igloocatalog", "igloocatalog/page7Art3");
		igloocatalogPage7Art3.setOrigin(0, 0);

		// igloocatalogPage7Buy2
		const igloocatalogPage7Buy2 = this.add.image(1115, 325, "igloocatalog", "igloocatalog/page7Buy2");
		igloocatalogPage7Buy2.setOrigin(0, 0);

		// igloocatalogPage7Buy2Button
		const igloocatalogPage7Buy2Button = this.add.zone(1115, 325, 154, 43);
		igloocatalogPage7Buy2Button.setOrigin(0, 0);

		// igloocatalogPage7Art4
		const igloocatalogPage7Art4 = this.add.image(864, 122, "igloocatalog", "igloocatalog/page7Art4");
		igloocatalogPage7Art4.setOrigin(0, 0);

		// igloocatalogPage7Buy3
		const igloocatalogPage7Buy3 = this.add.image(854, 612, "igloocatalog", "igloocatalog/page7Buy3");
		igloocatalogPage7Buy3.setOrigin(0, 0);

		// igloocatalogPage7Buy3Button
		const igloocatalogPage7Buy3Button = this.add.zone(854, 612, 154, 44);
		igloocatalogPage7Buy3Button.setOrigin(0, 0);

		// igloocatalogPage7Art5
		const igloocatalogPage7Art5 = this.add.image(860, 284, "igloocatalog", "igloocatalog/page7Art5");
		igloocatalogPage7Art5.setOrigin(0, 0);

		// igloocatalogPage7Buy4
		const igloocatalogPage7Buy4 = this.add.image(854, 316, "igloocatalog", "igloocatalog/page7Buy4");
		igloocatalogPage7Buy4.setOrigin(0, 0);

		// igloocatalogPage7Buy4Button
		const igloocatalogPage7Buy4Button = this.add.zone(854, 316, 154, 44);
		igloocatalogPage7Buy4Button.setOrigin(0, 0);

		// igloocatalogPage7Art6
		const igloocatalogPage7Art6 = this.add.image(833, 150, "igloocatalog", "igloocatalog/page7Art6");
		igloocatalogPage7Art6.setOrigin(0, 0);

		// igloocatalogPage7Buy5
		const igloocatalogPage7Buy5 = this.add.image(1115, 619, "igloocatalog", "igloocatalog/page7Buy5");
		igloocatalogPage7Buy5.setOrigin(0, 0);

		// igloocatalogPage7Buy5Button
		const igloocatalogPage7Buy5Button = this.add.zone(1115, 619, 154, 43);
		igloocatalogPage7Buy5Button.setOrigin(0, 0);

		// igloocatalogPage7Art7
		const igloocatalogPage7Art7 = this.add.image(1179, 632, "igloocatalog", "igloocatalog/page7Art7");
		igloocatalogPage7Art7.setOrigin(0, 0);

		// igloocatalogPage7Art8
		const igloocatalogPage7Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page7Art8");
		igloocatalogPage7Art8.setOrigin(0, 0);

		// igloocatalogPage7Art9
		const igloocatalogPage7Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page7Art9");
		igloocatalogPage7Art9.setOrigin(0, 0);

		// igloocatalogPage7Coins
		const igloocatalogPage7Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage7Prev6
		const igloocatalogPage7Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page7Prev6");
		igloocatalogPage7Prev6.setOrigin(0, 0);

		// igloocatalogPage7Prev6Button
		const igloocatalogPage7Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage7Prev6Button.setOrigin(0, 0);

		// igloocatalogPage7Next7
		const igloocatalogPage7Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page7Next7");
		igloocatalogPage7Next7.setOrigin(0, 0);

		// igloocatalogPage7Next7Button
		const igloocatalogPage7Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage7Next7Button.setOrigin(0, 0);

		// igloocatalogPage7Close8
		const igloocatalogPage7Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page7Close8");
		igloocatalogPage7Close8.setOrigin(0, 0);

		// igloocatalogPage7Close8Button
		const igloocatalogPage7Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage7Close8Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame1
		const igloocatalogPage7SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage7SecretClipFrame2Art1
		const igloocatalogPage7SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page7SecretClipFrame2Art1");
		igloocatalogPage7SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Back1Button
		const igloocatalogPage7SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage7SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Art2
		const igloocatalogPage7SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page7SecretClipFrame2Art2");
		igloocatalogPage7SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Buy2
		const igloocatalogPage7SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page7SecretClipFrame2Buy2");
		igloocatalogPage7SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Buy2Button
		const igloocatalogPage7SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage7SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Art3
		const igloocatalogPage7SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page7SecretClipFrame2Art3");
		igloocatalogPage7SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Back3
		const igloocatalogPage7SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page7SecretClipFrame2Back3");
		igloocatalogPage7SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Back3Button
		const igloocatalogPage7SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage7SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2
		const igloocatalogPage7SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage7SecretClipFrame2Art1,
			igloocatalogPage7SecretClipFrame2Back1Button,
			igloocatalogPage7SecretClipFrame2Art2,
			igloocatalogPage7SecretClipFrame2Buy2,
			igloocatalogPage7SecretClipFrame2Buy2Button,
			igloocatalogPage7SecretClipFrame2Art3,
			igloocatalogPage7SecretClipFrame2Back3,
			igloocatalogPage7SecretClipFrame2Back3Button
		]);

		// igloocatalogPage7SecretClipFrame3Art1
		const igloocatalogPage7SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page7SecretClipFrame3Art1");
		igloocatalogPage7SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Back1Button
		const igloocatalogPage7SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage7SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Art2
		const igloocatalogPage7SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page7SecretClipFrame3Art2");
		igloocatalogPage7SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Buy2
		const igloocatalogPage7SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page7SecretClipFrame3Buy2");
		igloocatalogPage7SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Buy2Button
		const igloocatalogPage7SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage7SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Art3
		const igloocatalogPage7SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page7SecretClipFrame3Art3");
		igloocatalogPage7SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Back3
		const igloocatalogPage7SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page7SecretClipFrame3Back3");
		igloocatalogPage7SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3Back3Button
		const igloocatalogPage7SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage7SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame3
		const igloocatalogPage7SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage7SecretClipFrame3Art1,
			igloocatalogPage7SecretClipFrame3Back1Button,
			igloocatalogPage7SecretClipFrame3Art2,
			igloocatalogPage7SecretClipFrame3Buy2,
			igloocatalogPage7SecretClipFrame3Buy2Button,
			igloocatalogPage7SecretClipFrame3Art3,
			igloocatalogPage7SecretClipFrame3Back3,
			igloocatalogPage7SecretClipFrame3Back3Button
		]);

		// igloocatalogPage7SecretClipFrame4Art1
		const igloocatalogPage7SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page7SecretClipFrame4Art1");
		igloocatalogPage7SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Back1Button
		const igloocatalogPage7SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage7SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Art2
		const igloocatalogPage7SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page7SecretClipFrame4Art2");
		igloocatalogPage7SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Art3
		const igloocatalogPage7SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page7SecretClipFrame4Art3");
		igloocatalogPage7SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Button2
		const igloocatalogPage7SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page7SecretClipFrame4Button2");
		igloocatalogPage7SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Button2Button
		const igloocatalogPage7SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage7SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Art4
		const igloocatalogPage7SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page7SecretClipFrame4Art4");
		igloocatalogPage7SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Buy3
		const igloocatalogPage7SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page7SecretClipFrame4Buy3");
		igloocatalogPage7SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Buy3Button
		const igloocatalogPage7SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage7SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Art5
		const igloocatalogPage7SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page7SecretClipFrame4Art5");
		igloocatalogPage7SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Back4
		const igloocatalogPage7SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page7SecretClipFrame4Back4");
		igloocatalogPage7SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4Back4Button
		const igloocatalogPage7SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage7SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame4
		const igloocatalogPage7SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage7SecretClipFrame4Art1,
			igloocatalogPage7SecretClipFrame4Back1Button,
			igloocatalogPage7SecretClipFrame4Art2,
			igloocatalogPage7SecretClipFrame4Art3,
			igloocatalogPage7SecretClipFrame4Button2,
			igloocatalogPage7SecretClipFrame4Button2Button,
			igloocatalogPage7SecretClipFrame4Art4,
			igloocatalogPage7SecretClipFrame4Buy3,
			igloocatalogPage7SecretClipFrame4Buy3Button,
			igloocatalogPage7SecretClipFrame4Art5,
			igloocatalogPage7SecretClipFrame4Back4,
			igloocatalogPage7SecretClipFrame4Back4Button
		]);

		// igloocatalogPage7
		const igloocatalogPage7 = this.add.container(0, 0, [
			igloocatalogPage7Art1,
			igloocatalogPage7Art2,
			igloocatalogPage7Buy1,
			igloocatalogPage7Buy1Button,
			igloocatalogPage7Art3,
			igloocatalogPage7Buy2,
			igloocatalogPage7Buy2Button,
			igloocatalogPage7Art4,
			igloocatalogPage7Buy3,
			igloocatalogPage7Buy3Button,
			igloocatalogPage7Art5,
			igloocatalogPage7Buy4,
			igloocatalogPage7Buy4Button,
			igloocatalogPage7Art6,
			igloocatalogPage7Buy5,
			igloocatalogPage7Buy5Button,
			igloocatalogPage7Art7,
			igloocatalogPage7Art8,
			igloocatalogPage7Art9,
			igloocatalogPage7Coins,
			igloocatalogPage7Prev6,
			igloocatalogPage7Prev6Button,
			igloocatalogPage7Next7,
			igloocatalogPage7Next7Button,
			igloocatalogPage7Close8,
			igloocatalogPage7Close8Button,
			igloocatalogPage7SecretClipFrame1,
			igloocatalogPage7SecretClipFrame2,
			igloocatalogPage7SecretClipFrame3,
			igloocatalogPage7SecretClipFrame4
		]);

		igloocatalogPage7.visible = false;

		// igloocatalogPage8Art1
		const igloocatalogPage8Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page8Art1");
		igloocatalogPage8Art1.setOrigin(0, 0);

		// igloocatalogPage8Art2
		const igloocatalogPage8Art2 = this.add.image(175, 168, "igloocatalog", "igloocatalog/page8Art2");
		igloocatalogPage8Art2.setOrigin(0, 0);

		// igloocatalogPage8Button1
		const igloocatalogPage8Button1 = this.add.image(231, 296, "igloocatalog", "igloocatalog/page8Button1");
		igloocatalogPage8Button1.setOrigin(0, 0);

		// igloocatalogPage8Button1Button
		const igloocatalogPage8Button1Button = this.add.zone(231, 283, 31, 115);
		igloocatalogPage8Button1Button.setOrigin(0, 0);

		// igloocatalogPage8Art3
		const igloocatalogPage8Art3 = this.add.image(160, 150, "igloocatalog", "igloocatalog/page8Art3");
		igloocatalogPage8Art3.setOrigin(0, 0);

		// igloocatalogPage8Art4
		const igloocatalogPage8Art4 = this.add.image(174, 48, "igloocatalog", "igloocatalog/page8Art4");
		igloocatalogPage8Art4.setOrigin(0, 0);

		// igloocatalogPage8Buy2
		const igloocatalogPage8Buy2 = this.add.image(526, 689, "igloocatalog", "igloocatalog/page8Buy2");
		igloocatalogPage8Buy2.setOrigin(0, 0);

		// igloocatalogPage8Buy2Button
		const igloocatalogPage8Buy2Button = this.add.zone(526, 689, 154, 43);
		igloocatalogPage8Buy2Button.setOrigin(0, 0);

		// igloocatalogPage8Art5
		const igloocatalogPage8Art5 = this.add.image(209, 554, "igloocatalog", "igloocatalog/page8Art5");
		igloocatalogPage8Art5.setOrigin(0, 0);

		// igloocatalogPage8Buy3
		const igloocatalogPage8Buy3 = this.add.image(1140, 683, "igloocatalog", "igloocatalog/page8Buy3");
		igloocatalogPage8Buy3.setOrigin(0, 0);

		// igloocatalogPage8Buy3Button
		const igloocatalogPage8Buy3Button = this.add.zone(1140, 683, 154, 43);
		igloocatalogPage8Buy3Button.setOrigin(0, 0);

		// igloocatalogPage8Art6
		const igloocatalogPage8Art6 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page8Art6");
		igloocatalogPage8Art6.setOrigin(0, 0);

		// igloocatalogPage8Art7
		const igloocatalogPage8Art7 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page8Art7");
		igloocatalogPage8Art7.setOrigin(0, 0);

		// igloocatalogPage8Coins
		const igloocatalogPage8Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage8Prev4
		const igloocatalogPage8Prev4 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page8Prev4");
		igloocatalogPage8Prev4.setOrigin(0, 0);

		// igloocatalogPage8Prev4Button
		const igloocatalogPage8Prev4Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage8Prev4Button.setOrigin(0, 0);

		// igloocatalogPage8Next5
		const igloocatalogPage8Next5 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page8Next5");
		igloocatalogPage8Next5.setOrigin(0, 0);

		// igloocatalogPage8Next5Button
		const igloocatalogPage8Next5Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage8Next5Button.setOrigin(0, 0);

		// igloocatalogPage8Close6
		const igloocatalogPage8Close6 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page8Close6");
		igloocatalogPage8Close6.setOrigin(0, 0);

		// igloocatalogPage8Close6Button
		const igloocatalogPage8Close6Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage8Close6Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame1
		const igloocatalogPage8SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage8SecretClipFrame2Art1
		const igloocatalogPage8SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page8SecretClipFrame2Art1");
		igloocatalogPage8SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Back1Button
		const igloocatalogPage8SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage8SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Art2
		const igloocatalogPage8SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page8SecretClipFrame2Art2");
		igloocatalogPage8SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Buy2
		const igloocatalogPage8SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page8SecretClipFrame2Buy2");
		igloocatalogPage8SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Buy2Button
		const igloocatalogPage8SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage8SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Art3
		const igloocatalogPage8SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page8SecretClipFrame2Art3");
		igloocatalogPage8SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Back3
		const igloocatalogPage8SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page8SecretClipFrame2Back3");
		igloocatalogPage8SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2Back3Button
		const igloocatalogPage8SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage8SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame2
		const igloocatalogPage8SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage8SecretClipFrame2Art1,
			igloocatalogPage8SecretClipFrame2Back1Button,
			igloocatalogPage8SecretClipFrame2Art2,
			igloocatalogPage8SecretClipFrame2Buy2,
			igloocatalogPage8SecretClipFrame2Buy2Button,
			igloocatalogPage8SecretClipFrame2Art3,
			igloocatalogPage8SecretClipFrame2Back3,
			igloocatalogPage8SecretClipFrame2Back3Button
		]);

		// igloocatalogPage8SecretClipFrame3Art1
		const igloocatalogPage8SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page8SecretClipFrame3Art1");
		igloocatalogPage8SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Back1Button
		const igloocatalogPage8SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage8SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Art2
		const igloocatalogPage8SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page8SecretClipFrame3Art2");
		igloocatalogPage8SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Buy2
		const igloocatalogPage8SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page8SecretClipFrame3Buy2");
		igloocatalogPage8SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Buy2Button
		const igloocatalogPage8SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage8SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Art3
		const igloocatalogPage8SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page8SecretClipFrame3Art3");
		igloocatalogPage8SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Back3
		const igloocatalogPage8SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page8SecretClipFrame3Back3");
		igloocatalogPage8SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3Back3Button
		const igloocatalogPage8SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage8SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame3
		const igloocatalogPage8SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage8SecretClipFrame3Art1,
			igloocatalogPage8SecretClipFrame3Back1Button,
			igloocatalogPage8SecretClipFrame3Art2,
			igloocatalogPage8SecretClipFrame3Buy2,
			igloocatalogPage8SecretClipFrame3Buy2Button,
			igloocatalogPage8SecretClipFrame3Art3,
			igloocatalogPage8SecretClipFrame3Back3,
			igloocatalogPage8SecretClipFrame3Back3Button
		]);

		// igloocatalogPage8SecretClipFrame4Art1
		const igloocatalogPage8SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page8SecretClipFrame4Art1");
		igloocatalogPage8SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Back1Button
		const igloocatalogPage8SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage8SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Art2
		const igloocatalogPage8SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page8SecretClipFrame4Art2");
		igloocatalogPage8SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Art3
		const igloocatalogPage8SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page8SecretClipFrame4Art3");
		igloocatalogPage8SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Button2
		const igloocatalogPage8SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page8SecretClipFrame4Button2");
		igloocatalogPage8SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Button2Button
		const igloocatalogPage8SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage8SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Art4
		const igloocatalogPage8SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page8SecretClipFrame4Art4");
		igloocatalogPage8SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Buy3
		const igloocatalogPage8SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page8SecretClipFrame4Buy3");
		igloocatalogPage8SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Buy3Button
		const igloocatalogPage8SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage8SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Art5
		const igloocatalogPage8SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page8SecretClipFrame4Art5");
		igloocatalogPage8SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Back4
		const igloocatalogPage8SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page8SecretClipFrame4Back4");
		igloocatalogPage8SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4Back4Button
		const igloocatalogPage8SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage8SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage8SecretClipFrame4
		const igloocatalogPage8SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage8SecretClipFrame4Art1,
			igloocatalogPage8SecretClipFrame4Back1Button,
			igloocatalogPage8SecretClipFrame4Art2,
			igloocatalogPage8SecretClipFrame4Art3,
			igloocatalogPage8SecretClipFrame4Button2,
			igloocatalogPage8SecretClipFrame4Button2Button,
			igloocatalogPage8SecretClipFrame4Art4,
			igloocatalogPage8SecretClipFrame4Buy3,
			igloocatalogPage8SecretClipFrame4Buy3Button,
			igloocatalogPage8SecretClipFrame4Art5,
			igloocatalogPage8SecretClipFrame4Back4,
			igloocatalogPage8SecretClipFrame4Back4Button
		]);

		// igloocatalogPage8
		const igloocatalogPage8 = this.add.container(0, 0, [
			igloocatalogPage8Art1,
			igloocatalogPage8Art2,
			igloocatalogPage8Button1,
			igloocatalogPage8Button1Button,
			igloocatalogPage8Art3,
			igloocatalogPage8Art4,
			igloocatalogPage8Buy2,
			igloocatalogPage8Buy2Button,
			igloocatalogPage8Art5,
			igloocatalogPage8Buy3,
			igloocatalogPage8Buy3Button,
			igloocatalogPage8Art6,
			igloocatalogPage8Art7,
			igloocatalogPage8Coins,
			igloocatalogPage8Prev4,
			igloocatalogPage8Prev4Button,
			igloocatalogPage8Next5,
			igloocatalogPage8Next5Button,
			igloocatalogPage8Close6,
			igloocatalogPage8Close6Button,
			igloocatalogPage8SecretClipFrame1,
			igloocatalogPage8SecretClipFrame2,
			igloocatalogPage8SecretClipFrame3,
			igloocatalogPage8SecretClipFrame4
		]);

		igloocatalogPage8.visible = false;

		// igloocatalogPage9Art1
		const igloocatalogPage9Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page9Art1");
		igloocatalogPage9Art1.setOrigin(0, 0);

		// igloocatalogPage9Art2
		const igloocatalogPage9Art2 = this.add.image(164, 89, "igloocatalog", "igloocatalog/page9Art2");
		igloocatalogPage9Art2.setOrigin(0, 0);

		// igloocatalogPage9Buy1
		const igloocatalogPage9Buy1 = this.add.image(835, 334, "igloocatalog", "igloocatalog/page9Buy1");
		igloocatalogPage9Buy1.setOrigin(0, 0);

		// igloocatalogPage9Buy1Button
		const igloocatalogPage9Buy1Button = this.add.zone(835, 334, 154, 44);
		igloocatalogPage9Buy1Button.setOrigin(0, 0);

		// igloocatalogPage9Art3
		const igloocatalogPage9Art3 = this.add.image(819, 301, "igloocatalog", "igloocatalog/page9Art3");
		igloocatalogPage9Art3.setOrigin(0, 0);

		// igloocatalogPage9Buy2
		const igloocatalogPage9Buy2 = this.add.image(1126, 338, "igloocatalog", "igloocatalog/page9Buy2");
		igloocatalogPage9Buy2.setOrigin(0, 0);

		// igloocatalogPage9Buy2Button
		const igloocatalogPage9Buy2Button = this.add.zone(1126, 338, 154, 43);
		igloocatalogPage9Buy2Button.setOrigin(0, 0);

		// igloocatalogPage9Art4
		const igloocatalogPage9Art4 = this.add.image(1100, 304, "igloocatalog", "igloocatalog/page9Art4");
		igloocatalogPage9Art4.setOrigin(0, 0);

		// igloocatalogPage9Buy3
		const igloocatalogPage9Buy3 = this.add.image(828, 688, "igloocatalog", "igloocatalog/page9Buy3");
		igloocatalogPage9Buy3.setOrigin(0, 0);

		// igloocatalogPage9Buy3Button
		const igloocatalogPage9Buy3Button = this.add.zone(828, 688, 154, 43);
		igloocatalogPage9Buy3Button.setOrigin(0, 0);

		// igloocatalogPage9Art5
		const igloocatalogPage9Art5 = this.add.image(815, 655, "igloocatalog", "igloocatalog/page9Art5");
		igloocatalogPage9Art5.setOrigin(0, 0);

		// igloocatalogPage9Buy4
		const igloocatalogPage9Buy4 = this.add.image(363, 609, "igloocatalog", "igloocatalog/page9Buy4");
		igloocatalogPage9Buy4.setOrigin(0, 0);

		// igloocatalogPage9Buy4Button
		const igloocatalogPage9Buy4Button = this.add.zone(363, 609, 154, 43);
		igloocatalogPage9Buy4Button.setOrigin(0, 0);

		// igloocatalogPage9Art6
		const igloocatalogPage9Art6 = this.add.image(307, 576, "igloocatalog", "igloocatalog/page9Art6");
		igloocatalogPage9Art6.setOrigin(0, 0);

		// igloocatalogPage9Buy5
		const igloocatalogPage9Buy5 = this.add.image(1123, 693, "igloocatalog", "igloocatalog/page9Buy5");
		igloocatalogPage9Buy5.setOrigin(0, 0);

		// igloocatalogPage9Buy5Button
		const igloocatalogPage9Buy5Button = this.add.zone(1123, 693, 154, 43);
		igloocatalogPage9Buy5Button.setOrigin(0, 0);

		// igloocatalogPage9Art7
		const igloocatalogPage9Art7 = this.add.image(1128, 636, "igloocatalog", "igloocatalog/page9Art7");
		igloocatalogPage9Art7.setOrigin(0, 0);

		// igloocatalogPage9Art8
		const igloocatalogPage9Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page9Art8");
		igloocatalogPage9Art8.setOrigin(0, 0);

		// igloocatalogPage9Art9
		const igloocatalogPage9Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page9Art9");
		igloocatalogPage9Art9.setOrigin(0, 0);

		// igloocatalogPage9Coins
		const igloocatalogPage9Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage9Prev6
		const igloocatalogPage9Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page9Prev6");
		igloocatalogPage9Prev6.setOrigin(0, 0);

		// igloocatalogPage9Prev6Button
		const igloocatalogPage9Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage9Prev6Button.setOrigin(0, 0);

		// igloocatalogPage9Next7
		const igloocatalogPage9Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page9Next7");
		igloocatalogPage9Next7.setOrigin(0, 0);

		// igloocatalogPage9Next7Button
		const igloocatalogPage9Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage9Next7Button.setOrigin(0, 0);

		// igloocatalogPage9Close8
		const igloocatalogPage9Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page9Close8");
		igloocatalogPage9Close8.setOrigin(0, 0);

		// igloocatalogPage9Close8Button
		const igloocatalogPage9Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage9Close8Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame1
		const igloocatalogPage9SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage9SecretClipFrame2Art1
		const igloocatalogPage9SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page9SecretClipFrame2Art1");
		igloocatalogPage9SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Back1Button
		const igloocatalogPage9SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage9SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Art2
		const igloocatalogPage9SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page9SecretClipFrame2Art2");
		igloocatalogPage9SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Buy2
		const igloocatalogPage9SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page9SecretClipFrame2Buy2");
		igloocatalogPage9SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Buy2Button
		const igloocatalogPage9SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage9SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Art3
		const igloocatalogPage9SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page9SecretClipFrame2Art3");
		igloocatalogPage9SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Back3
		const igloocatalogPage9SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page9SecretClipFrame2Back3");
		igloocatalogPage9SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2Back3Button
		const igloocatalogPage9SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage9SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame2
		const igloocatalogPage9SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage9SecretClipFrame2Art1,
			igloocatalogPage9SecretClipFrame2Back1Button,
			igloocatalogPage9SecretClipFrame2Art2,
			igloocatalogPage9SecretClipFrame2Buy2,
			igloocatalogPage9SecretClipFrame2Buy2Button,
			igloocatalogPage9SecretClipFrame2Art3,
			igloocatalogPage9SecretClipFrame2Back3,
			igloocatalogPage9SecretClipFrame2Back3Button
		]);

		// igloocatalogPage9SecretClipFrame3Art1
		const igloocatalogPage9SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page9SecretClipFrame3Art1");
		igloocatalogPage9SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Back1Button
		const igloocatalogPage9SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage9SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Art2
		const igloocatalogPage9SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page9SecretClipFrame3Art2");
		igloocatalogPage9SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Buy2
		const igloocatalogPage9SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page9SecretClipFrame3Buy2");
		igloocatalogPage9SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Buy2Button
		const igloocatalogPage9SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage9SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Art3
		const igloocatalogPage9SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page9SecretClipFrame3Art3");
		igloocatalogPage9SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Back3
		const igloocatalogPage9SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page9SecretClipFrame3Back3");
		igloocatalogPage9SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3Back3Button
		const igloocatalogPage9SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage9SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame3
		const igloocatalogPage9SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage9SecretClipFrame3Art1,
			igloocatalogPage9SecretClipFrame3Back1Button,
			igloocatalogPage9SecretClipFrame3Art2,
			igloocatalogPage9SecretClipFrame3Buy2,
			igloocatalogPage9SecretClipFrame3Buy2Button,
			igloocatalogPage9SecretClipFrame3Art3,
			igloocatalogPage9SecretClipFrame3Back3,
			igloocatalogPage9SecretClipFrame3Back3Button
		]);

		// igloocatalogPage9SecretClipFrame4Art1
		const igloocatalogPage9SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page9SecretClipFrame4Art1");
		igloocatalogPage9SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Back1Button
		const igloocatalogPage9SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage9SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Art2
		const igloocatalogPage9SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page9SecretClipFrame4Art2");
		igloocatalogPage9SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Art3
		const igloocatalogPage9SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page9SecretClipFrame4Art3");
		igloocatalogPage9SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Button2
		const igloocatalogPage9SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page9SecretClipFrame4Button2");
		igloocatalogPage9SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Button2Button
		const igloocatalogPage9SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage9SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Art4
		const igloocatalogPage9SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page9SecretClipFrame4Art4");
		igloocatalogPage9SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Buy3
		const igloocatalogPage9SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page9SecretClipFrame4Buy3");
		igloocatalogPage9SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Buy3Button
		const igloocatalogPage9SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage9SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Art5
		const igloocatalogPage9SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page9SecretClipFrame4Art5");
		igloocatalogPage9SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Back4
		const igloocatalogPage9SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page9SecretClipFrame4Back4");
		igloocatalogPage9SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4Back4Button
		const igloocatalogPage9SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage9SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage9SecretClipFrame4
		const igloocatalogPage9SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage9SecretClipFrame4Art1,
			igloocatalogPage9SecretClipFrame4Back1Button,
			igloocatalogPage9SecretClipFrame4Art2,
			igloocatalogPage9SecretClipFrame4Art3,
			igloocatalogPage9SecretClipFrame4Button2,
			igloocatalogPage9SecretClipFrame4Button2Button,
			igloocatalogPage9SecretClipFrame4Art4,
			igloocatalogPage9SecretClipFrame4Buy3,
			igloocatalogPage9SecretClipFrame4Buy3Button,
			igloocatalogPage9SecretClipFrame4Art5,
			igloocatalogPage9SecretClipFrame4Back4,
			igloocatalogPage9SecretClipFrame4Back4Button
		]);

		// igloocatalogPage9
		const igloocatalogPage9 = this.add.container(0, 0, [
			igloocatalogPage9Art1,
			igloocatalogPage9Art2,
			igloocatalogPage9Buy1,
			igloocatalogPage9Buy1Button,
			igloocatalogPage9Art3,
			igloocatalogPage9Buy2,
			igloocatalogPage9Buy2Button,
			igloocatalogPage9Art4,
			igloocatalogPage9Buy3,
			igloocatalogPage9Buy3Button,
			igloocatalogPage9Art5,
			igloocatalogPage9Buy4,
			igloocatalogPage9Buy4Button,
			igloocatalogPage9Art6,
			igloocatalogPage9Buy5,
			igloocatalogPage9Buy5Button,
			igloocatalogPage9Art7,
			igloocatalogPage9Art8,
			igloocatalogPage9Art9,
			igloocatalogPage9Coins,
			igloocatalogPage9Prev6,
			igloocatalogPage9Prev6Button,
			igloocatalogPage9Next7,
			igloocatalogPage9Next7Button,
			igloocatalogPage9Close8,
			igloocatalogPage9Close8Button,
			igloocatalogPage9SecretClipFrame1,
			igloocatalogPage9SecretClipFrame2,
			igloocatalogPage9SecretClipFrame3,
			igloocatalogPage9SecretClipFrame4
		]);

		igloocatalogPage9.visible = false;

		// igloocatalogPage10Art1
		const igloocatalogPage10Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page10Art1");
		igloocatalogPage10Art1.setOrigin(0, 0);

		// igloocatalogPage10Art2
		const igloocatalogPage10Art2 = this.add.image(162, 90, "igloocatalog", "igloocatalog/page10Art2");
		igloocatalogPage10Art2.setOrigin(0, 0);

		// igloocatalogPage10Buy1
		const igloocatalogPage10Buy1 = this.add.image(445, 609, "igloocatalog", "igloocatalog/page10Buy1");
		igloocatalogPage10Buy1.setOrigin(0, 0);

		// igloocatalogPage10Buy1Button
		const igloocatalogPage10Buy1Button = this.add.zone(445, 609, 154, 44);
		igloocatalogPage10Buy1Button.setOrigin(0, 0);

		// igloocatalogPage10Art3
		const igloocatalogPage10Art3 = this.add.image(401, 577, "igloocatalog", "igloocatalog/page10Art3");
		igloocatalogPage10Art3.setOrigin(0, 0);

		// igloocatalogPage10Buy2
		const igloocatalogPage10Buy2 = this.add.image(253, 220, "igloocatalog", "igloocatalog/page10Buy2");
		igloocatalogPage10Buy2.setOrigin(0, 0);

		// igloocatalogPage10Buy2Button
		const igloocatalogPage10Buy2Button = this.add.zone(253, 220, 153, 43);
		igloocatalogPage10Buy2Button.setOrigin(0, 0);

		// igloocatalogPage10Art4
		const igloocatalogPage10Art4 = this.add.image(201, 187, "igloocatalog", "igloocatalog/page10Art4");
		igloocatalogPage10Art4.setOrigin(0, 0);

		// igloocatalogPage10Buy3
		const igloocatalogPage10Buy3 = this.add.image(1135, 310, "igloocatalog", "igloocatalog/page10Buy3");
		igloocatalogPage10Buy3.setOrigin(0, 0);

		// igloocatalogPage10Buy3Button
		const igloocatalogPage10Buy3Button = this.add.zone(1135, 310, 154, 44);
		igloocatalogPage10Buy3Button.setOrigin(0, 0);

		// igloocatalogPage10Art5
		const igloocatalogPage10Art5 = this.add.image(1162, 277, "igloocatalog", "igloocatalog/page10Art5");
		igloocatalogPage10Art5.setOrigin(0, 0);

		// igloocatalogPage10Buy4
		const igloocatalogPage10Buy4 = this.add.image(836, 313, "igloocatalog", "igloocatalog/page10Buy4");
		igloocatalogPage10Buy4.setOrigin(0, 0);

		// igloocatalogPage10Buy4Button
		const igloocatalogPage10Buy4Button = this.add.zone(836, 313, 154, 43);
		igloocatalogPage10Buy4Button.setOrigin(0, 0);

		// igloocatalogPage10Art6
		const igloocatalogPage10Art6 = this.add.image(833, 280, "igloocatalog", "igloocatalog/page10Art6");
		igloocatalogPage10Art6.setOrigin(0, 0);

		// igloocatalogPage10Buy5
		const igloocatalogPage10Buy5 = this.add.image(840, 677, "igloocatalog", "igloocatalog/page10Buy5");
		igloocatalogPage10Buy5.setOrigin(0, 0);

		// igloocatalogPage10Buy5Button
		const igloocatalogPage10Buy5Button = this.add.zone(840, 677, 154, 43);
		igloocatalogPage10Buy5Button.setOrigin(0, 0);

		// igloocatalogPage10Art7
		const igloocatalogPage10Art7 = this.add.image(798, 644, "igloocatalog", "igloocatalog/page10Art7");
		igloocatalogPage10Art7.setOrigin(0, 0);

		// igloocatalogPage10Buy6
		const igloocatalogPage10Buy6 = this.add.image(1136, 677, "igloocatalog", "igloocatalog/page10Buy6");
		igloocatalogPage10Buy6.setOrigin(0, 0);

		// igloocatalogPage10Buy6Button
		const igloocatalogPage10Buy6Button = this.add.zone(1136, 677, 154, 43);
		igloocatalogPage10Buy6Button.setOrigin(0, 0);

		// igloocatalogPage10Art8
		const igloocatalogPage10Art8 = this.add.image(270, 49, "igloocatalog", "igloocatalog/page10Art8");
		igloocatalogPage10Art8.setOrigin(0, 0);

		// igloocatalogPage10Art9
		const igloocatalogPage10Art9 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page10Art9");
		igloocatalogPage10Art9.setOrigin(0, 0);

		// igloocatalogPage10Art10
		const igloocatalogPage10Art10 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page10Art10");
		igloocatalogPage10Art10.setOrigin(0, 0);

		// igloocatalogPage10Coins
		const igloocatalogPage10Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage10Prev7
		const igloocatalogPage10Prev7 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page10Prev7");
		igloocatalogPage10Prev7.setOrigin(0, 0);

		// igloocatalogPage10Prev7Button
		const igloocatalogPage10Prev7Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage10Prev7Button.setOrigin(0, 0);

		// igloocatalogPage10Next8
		const igloocatalogPage10Next8 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page10Next8");
		igloocatalogPage10Next8.setOrigin(0, 0);

		// igloocatalogPage10Next8Button
		const igloocatalogPage10Next8Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage10Next8Button.setOrigin(0, 0);

		// igloocatalogPage10Close9
		const igloocatalogPage10Close9 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page10Close9");
		igloocatalogPage10Close9.setOrigin(0, 0);

		// igloocatalogPage10Close9Button
		const igloocatalogPage10Close9Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage10Close9Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame1
		const igloocatalogPage10SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage10SecretClipFrame2Art1
		const igloocatalogPage10SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page10SecretClipFrame2Art1");
		igloocatalogPage10SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Back1Button
		const igloocatalogPage10SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage10SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Art2
		const igloocatalogPage10SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page10SecretClipFrame2Art2");
		igloocatalogPage10SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Buy2
		const igloocatalogPage10SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page10SecretClipFrame2Buy2");
		igloocatalogPage10SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Buy2Button
		const igloocatalogPage10SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage10SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Art3
		const igloocatalogPage10SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page10SecretClipFrame2Art3");
		igloocatalogPage10SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Back3
		const igloocatalogPage10SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page10SecretClipFrame2Back3");
		igloocatalogPage10SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Back3Button
		const igloocatalogPage10SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage10SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2
		const igloocatalogPage10SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage10SecretClipFrame2Art1,
			igloocatalogPage10SecretClipFrame2Back1Button,
			igloocatalogPage10SecretClipFrame2Art2,
			igloocatalogPage10SecretClipFrame2Buy2,
			igloocatalogPage10SecretClipFrame2Buy2Button,
			igloocatalogPage10SecretClipFrame2Art3,
			igloocatalogPage10SecretClipFrame2Back3,
			igloocatalogPage10SecretClipFrame2Back3Button
		]);

		// igloocatalogPage10SecretClipFrame3Art1
		const igloocatalogPage10SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page10SecretClipFrame3Art1");
		igloocatalogPage10SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Back1Button
		const igloocatalogPage10SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage10SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Art2
		const igloocatalogPage10SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page10SecretClipFrame3Art2");
		igloocatalogPage10SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Buy2
		const igloocatalogPage10SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page10SecretClipFrame3Buy2");
		igloocatalogPage10SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Buy2Button
		const igloocatalogPage10SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage10SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Art3
		const igloocatalogPage10SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page10SecretClipFrame3Art3");
		igloocatalogPage10SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Back3
		const igloocatalogPage10SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page10SecretClipFrame3Back3");
		igloocatalogPage10SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3Back3Button
		const igloocatalogPage10SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage10SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame3
		const igloocatalogPage10SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage10SecretClipFrame3Art1,
			igloocatalogPage10SecretClipFrame3Back1Button,
			igloocatalogPage10SecretClipFrame3Art2,
			igloocatalogPage10SecretClipFrame3Buy2,
			igloocatalogPage10SecretClipFrame3Buy2Button,
			igloocatalogPage10SecretClipFrame3Art3,
			igloocatalogPage10SecretClipFrame3Back3,
			igloocatalogPage10SecretClipFrame3Back3Button
		]);

		// igloocatalogPage10SecretClipFrame4Art1
		const igloocatalogPage10SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page10SecretClipFrame4Art1");
		igloocatalogPage10SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Back1Button
		const igloocatalogPage10SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage10SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Art2
		const igloocatalogPage10SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page10SecretClipFrame4Art2");
		igloocatalogPage10SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Art3
		const igloocatalogPage10SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page10SecretClipFrame4Art3");
		igloocatalogPage10SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Button2
		const igloocatalogPage10SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page10SecretClipFrame4Button2");
		igloocatalogPage10SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Button2Button
		const igloocatalogPage10SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage10SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Art4
		const igloocatalogPage10SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page10SecretClipFrame4Art4");
		igloocatalogPage10SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Buy3
		const igloocatalogPage10SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page10SecretClipFrame4Buy3");
		igloocatalogPage10SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Buy3Button
		const igloocatalogPage10SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage10SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Art5
		const igloocatalogPage10SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page10SecretClipFrame4Art5");
		igloocatalogPage10SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Back4
		const igloocatalogPage10SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page10SecretClipFrame4Back4");
		igloocatalogPage10SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4Back4Button
		const igloocatalogPage10SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage10SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame4
		const igloocatalogPage10SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage10SecretClipFrame4Art1,
			igloocatalogPage10SecretClipFrame4Back1Button,
			igloocatalogPage10SecretClipFrame4Art2,
			igloocatalogPage10SecretClipFrame4Art3,
			igloocatalogPage10SecretClipFrame4Button2,
			igloocatalogPage10SecretClipFrame4Button2Button,
			igloocatalogPage10SecretClipFrame4Art4,
			igloocatalogPage10SecretClipFrame4Buy3,
			igloocatalogPage10SecretClipFrame4Buy3Button,
			igloocatalogPage10SecretClipFrame4Art5,
			igloocatalogPage10SecretClipFrame4Back4,
			igloocatalogPage10SecretClipFrame4Back4Button
		]);

		// igloocatalogPage10
		const igloocatalogPage10 = this.add.container(0, 0, [
			igloocatalogPage10Art1,
			igloocatalogPage10Art2,
			igloocatalogPage10Buy1,
			igloocatalogPage10Buy1Button,
			igloocatalogPage10Art3,
			igloocatalogPage10Buy2,
			igloocatalogPage10Buy2Button,
			igloocatalogPage10Art4,
			igloocatalogPage10Buy3,
			igloocatalogPage10Buy3Button,
			igloocatalogPage10Art5,
			igloocatalogPage10Buy4,
			igloocatalogPage10Buy4Button,
			igloocatalogPage10Art6,
			igloocatalogPage10Buy5,
			igloocatalogPage10Buy5Button,
			igloocatalogPage10Art7,
			igloocatalogPage10Buy6,
			igloocatalogPage10Buy6Button,
			igloocatalogPage10Art8,
			igloocatalogPage10Art9,
			igloocatalogPage10Art10,
			igloocatalogPage10Coins,
			igloocatalogPage10Prev7,
			igloocatalogPage10Prev7Button,
			igloocatalogPage10Next8,
			igloocatalogPage10Next8Button,
			igloocatalogPage10Close9,
			igloocatalogPage10Close9Button,
			igloocatalogPage10SecretClipFrame1,
			igloocatalogPage10SecretClipFrame2,
			igloocatalogPage10SecretClipFrame3,
			igloocatalogPage10SecretClipFrame4
		]);

		igloocatalogPage10.visible = false;

		// igloocatalogPage11Art1
		const igloocatalogPage11Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page11Art1");
		igloocatalogPage11Art1.setOrigin(0, 0);

		// igloocatalogPage11Art2
		const igloocatalogPage11Art2 = this.add.image(162, 73, "igloocatalog", "igloocatalog/page11Art2");
		igloocatalogPage11Art2.setOrigin(0, 0);

		// igloocatalogPage11Buy1
		const igloocatalogPage11Buy1 = this.add.image(222, 355, "igloocatalog", "igloocatalog/page11Buy1");
		igloocatalogPage11Buy1.setOrigin(0, 0);

		// igloocatalogPage11Buy1Button
		const igloocatalogPage11Buy1Button = this.add.zone(222, 355, 154, 43);
		igloocatalogPage11Buy1Button.setOrigin(0, 0);

		// igloocatalogPage11Art3
		const igloocatalogPage11Art3 = this.add.image(194, 322, "igloocatalog", "igloocatalog/page11Art3");
		igloocatalogPage11Art3.setOrigin(0, 0);

		// igloocatalogPage11Buy2
		const igloocatalogPage11Buy2 = this.add.image(226, 691, "igloocatalog", "igloocatalog/page11Buy2");
		igloocatalogPage11Buy2.setOrigin(0, 0);

		// igloocatalogPage11Buy2Button
		const igloocatalogPage11Buy2Button = this.add.zone(226, 691, 154, 44);
		igloocatalogPage11Buy2Button.setOrigin(0, 0);

		// igloocatalogPage11Art4
		const igloocatalogPage11Art4 = this.add.image(233, 632, "igloocatalog", "igloocatalog/page11Art4");
		igloocatalogPage11Art4.setOrigin(0, 0);

		// igloocatalogPage11Buy3
		const igloocatalogPage11Buy3 = this.add.image(509, 691, "igloocatalog", "igloocatalog/page11Buy3");
		igloocatalogPage11Buy3.setOrigin(0, 0);

		// igloocatalogPage11Buy3Button
		const igloocatalogPage11Buy3Button = this.add.zone(509, 691, 154, 43);
		igloocatalogPage11Buy3Button.setOrigin(0, 0);

		// igloocatalogPage11Art5
		const igloocatalogPage11Art5 = this.add.image(501, 658, "igloocatalog", "igloocatalog/page11Art5");
		igloocatalogPage11Art5.setOrigin(0, 0);

		// igloocatalogPage11Buy4
		const igloocatalogPage11Buy4 = this.add.image(513, 353, "igloocatalog", "igloocatalog/page11Buy4");
		igloocatalogPage11Buy4.setOrigin(0, 0);

		// igloocatalogPage11Buy4Button
		const igloocatalogPage11Buy4Button = this.add.zone(513, 353, 154, 43);
		igloocatalogPage11Buy4Button.setOrigin(0, 0);

		// igloocatalogPage11Art6
		const igloocatalogPage11Art6 = this.add.image(526, 320, "igloocatalog", "igloocatalog/page11Art6");
		igloocatalogPage11Art6.setOrigin(0, 0);

		// igloocatalogPage11Buy5
		const igloocatalogPage11Buy5 = this.add.image(993, 562, "igloocatalog", "igloocatalog/page11Buy5");
		igloocatalogPage11Buy5.setOrigin(0, 0);

		// igloocatalogPage11Buy5Button
		const igloocatalogPage11Buy5Button = this.add.zone(993, 562, 154, 44);
		igloocatalogPage11Buy5Button.setOrigin(0, 0);

		// igloocatalogPage11Art7
		const igloocatalogPage11Art7 = this.add.image(252, 121, "igloocatalog", "igloocatalog/page11Art7");
		igloocatalogPage11Art7.setOrigin(0, 0);

		// igloocatalogPage11Art8
		const igloocatalogPage11Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page11Art8");
		igloocatalogPage11Art8.setOrigin(0, 0);

		// igloocatalogPage11Art9
		const igloocatalogPage11Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page11Art9");
		igloocatalogPage11Art9.setOrigin(0, 0);

		// igloocatalogPage11Coins
		const igloocatalogPage11Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage11Prev6
		const igloocatalogPage11Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page11Prev6");
		igloocatalogPage11Prev6.setOrigin(0, 0);

		// igloocatalogPage11Prev6Button
		const igloocatalogPage11Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage11Prev6Button.setOrigin(0, 0);

		// igloocatalogPage11Next7
		const igloocatalogPage11Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page11Next7");
		igloocatalogPage11Next7.setOrigin(0, 0);

		// igloocatalogPage11Next7Button
		const igloocatalogPage11Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage11Next7Button.setOrigin(0, 0);

		// igloocatalogPage11Close8
		const igloocatalogPage11Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page11Close8");
		igloocatalogPage11Close8.setOrigin(0, 0);

		// igloocatalogPage11Close8Button
		const igloocatalogPage11Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage11Close8Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame1
		const igloocatalogPage11SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage11SecretClipFrame2Art1
		const igloocatalogPage11SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page11SecretClipFrame2Art1");
		igloocatalogPage11SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Back1Button
		const igloocatalogPage11SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage11SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Art2
		const igloocatalogPage11SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page11SecretClipFrame2Art2");
		igloocatalogPage11SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Buy2
		const igloocatalogPage11SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page11SecretClipFrame2Buy2");
		igloocatalogPage11SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Buy2Button
		const igloocatalogPage11SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage11SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Art3
		const igloocatalogPage11SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page11SecretClipFrame2Art3");
		igloocatalogPage11SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Back3
		const igloocatalogPage11SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page11SecretClipFrame2Back3");
		igloocatalogPage11SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2Back3Button
		const igloocatalogPage11SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage11SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame2
		const igloocatalogPage11SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage11SecretClipFrame2Art1,
			igloocatalogPage11SecretClipFrame2Back1Button,
			igloocatalogPage11SecretClipFrame2Art2,
			igloocatalogPage11SecretClipFrame2Buy2,
			igloocatalogPage11SecretClipFrame2Buy2Button,
			igloocatalogPage11SecretClipFrame2Art3,
			igloocatalogPage11SecretClipFrame2Back3,
			igloocatalogPage11SecretClipFrame2Back3Button
		]);

		// igloocatalogPage11SecretClipFrame3Art1
		const igloocatalogPage11SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page11SecretClipFrame3Art1");
		igloocatalogPage11SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Back1Button
		const igloocatalogPage11SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage11SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Art2
		const igloocatalogPage11SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page11SecretClipFrame3Art2");
		igloocatalogPage11SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Buy2
		const igloocatalogPage11SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page11SecretClipFrame3Buy2");
		igloocatalogPage11SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Buy2Button
		const igloocatalogPage11SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage11SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Art3
		const igloocatalogPage11SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page11SecretClipFrame3Art3");
		igloocatalogPage11SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Back3
		const igloocatalogPage11SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page11SecretClipFrame3Back3");
		igloocatalogPage11SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3Back3Button
		const igloocatalogPage11SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage11SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame3
		const igloocatalogPage11SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage11SecretClipFrame3Art1,
			igloocatalogPage11SecretClipFrame3Back1Button,
			igloocatalogPage11SecretClipFrame3Art2,
			igloocatalogPage11SecretClipFrame3Buy2,
			igloocatalogPage11SecretClipFrame3Buy2Button,
			igloocatalogPage11SecretClipFrame3Art3,
			igloocatalogPage11SecretClipFrame3Back3,
			igloocatalogPage11SecretClipFrame3Back3Button
		]);

		// igloocatalogPage11SecretClipFrame4Art1
		const igloocatalogPage11SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page11SecretClipFrame4Art1");
		igloocatalogPage11SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Back1Button
		const igloocatalogPage11SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage11SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Art2
		const igloocatalogPage11SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page11SecretClipFrame4Art2");
		igloocatalogPage11SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Art3
		const igloocatalogPage11SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page11SecretClipFrame4Art3");
		igloocatalogPage11SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Button2
		const igloocatalogPage11SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page11SecretClipFrame4Button2");
		igloocatalogPage11SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Button2Button
		const igloocatalogPage11SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage11SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Art4
		const igloocatalogPage11SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page11SecretClipFrame4Art4");
		igloocatalogPage11SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Buy3
		const igloocatalogPage11SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page11SecretClipFrame4Buy3");
		igloocatalogPage11SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Buy3Button
		const igloocatalogPage11SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage11SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Art5
		const igloocatalogPage11SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page11SecretClipFrame4Art5");
		igloocatalogPage11SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Back4
		const igloocatalogPage11SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page11SecretClipFrame4Back4");
		igloocatalogPage11SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4Back4Button
		const igloocatalogPage11SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage11SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage11SecretClipFrame4
		const igloocatalogPage11SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage11SecretClipFrame4Art1,
			igloocatalogPage11SecretClipFrame4Back1Button,
			igloocatalogPage11SecretClipFrame4Art2,
			igloocatalogPage11SecretClipFrame4Art3,
			igloocatalogPage11SecretClipFrame4Button2,
			igloocatalogPage11SecretClipFrame4Button2Button,
			igloocatalogPage11SecretClipFrame4Art4,
			igloocatalogPage11SecretClipFrame4Buy3,
			igloocatalogPage11SecretClipFrame4Buy3Button,
			igloocatalogPage11SecretClipFrame4Art5,
			igloocatalogPage11SecretClipFrame4Back4,
			igloocatalogPage11SecretClipFrame4Back4Button
		]);

		// igloocatalogPage11
		const igloocatalogPage11 = this.add.container(0, 0, [
			igloocatalogPage11Art1,
			igloocatalogPage11Art2,
			igloocatalogPage11Buy1,
			igloocatalogPage11Buy1Button,
			igloocatalogPage11Art3,
			igloocatalogPage11Buy2,
			igloocatalogPage11Buy2Button,
			igloocatalogPage11Art4,
			igloocatalogPage11Buy3,
			igloocatalogPage11Buy3Button,
			igloocatalogPage11Art5,
			igloocatalogPage11Buy4,
			igloocatalogPage11Buy4Button,
			igloocatalogPage11Art6,
			igloocatalogPage11Buy5,
			igloocatalogPage11Buy5Button,
			igloocatalogPage11Art7,
			igloocatalogPage11Art8,
			igloocatalogPage11Art9,
			igloocatalogPage11Coins,
			igloocatalogPage11Prev6,
			igloocatalogPage11Prev6Button,
			igloocatalogPage11Next7,
			igloocatalogPage11Next7Button,
			igloocatalogPage11Close8,
			igloocatalogPage11Close8Button,
			igloocatalogPage11SecretClipFrame1,
			igloocatalogPage11SecretClipFrame2,
			igloocatalogPage11SecretClipFrame3,
			igloocatalogPage11SecretClipFrame4
		]);

		igloocatalogPage11.visible = false;

		// igloocatalogPage12Art1
		const igloocatalogPage12Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page12Art1");
		igloocatalogPage12Art1.setOrigin(0, 0);

		// igloocatalogPage12Art2
		const igloocatalogPage12Art2 = this.add.image(163, 63, "igloocatalog", "igloocatalog/page12Art2");
		igloocatalogPage12Art2.setOrigin(0, 0);

		// igloocatalogPage12Buy1
		const igloocatalogPage12Buy1 = this.add.image(461, 563, "igloocatalog", "igloocatalog/page12Buy1");
		igloocatalogPage12Buy1.setOrigin(0, 0);

		// igloocatalogPage12Buy1Button
		const igloocatalogPage12Buy1Button = this.add.zone(461, 563, 153, 43);
		igloocatalogPage12Buy1Button.setOrigin(0, 0);

		// igloocatalogPage12Art3
		const igloocatalogPage12Art3 = this.add.image(424, 530, "igloocatalog", "igloocatalog/page12Art3");
		igloocatalogPage12Art3.setOrigin(0, 0);

		// igloocatalogPage12Buy2
		const igloocatalogPage12Buy2 = this.add.image(852, 433, "igloocatalog", "igloocatalog/page12Buy2");
		igloocatalogPage12Buy2.setOrigin(0, 0);

		// igloocatalogPage12Buy2Button
		const igloocatalogPage12Buy2Button = this.add.zone(852, 433, 154, 43);
		igloocatalogPage12Buy2Button.setOrigin(0, 0);

		// igloocatalogPage12Art4
		const igloocatalogPage12Art4 = this.add.image(913, 447, "igloocatalog", "igloocatalog/page12Art4");
		igloocatalogPage12Art4.setOrigin(0, 0);

		// igloocatalogPage12Buy3
		const igloocatalogPage12Buy3 = this.add.image(1141, 437, "igloocatalog", "igloocatalog/page12Buy3");
		igloocatalogPage12Buy3.setOrigin(0, 0);

		// igloocatalogPage12Buy3Button
		const igloocatalogPage12Buy3Button = this.add.zone(1141, 437, 154, 43);
		igloocatalogPage12Buy3Button.setOrigin(0, 0);

		// igloocatalogPage12Art5
		const igloocatalogPage12Art5 = this.add.image(1202, 451, "igloocatalog", "igloocatalog/page12Art5");
		igloocatalogPage12Art5.setOrigin(0, 0);

		// igloocatalogPage12Buy4
		const igloocatalogPage12Buy4 = this.add.image(1138, 684, "igloocatalog", "igloocatalog/page12Buy4");
		igloocatalogPage12Buy4.setOrigin(0, 0);

		// igloocatalogPage12Buy4Button
		const igloocatalogPage12Buy4Button = this.add.zone(1138, 684, 154, 43);
		igloocatalogPage12Buy4Button.setOrigin(0, 0);

		// igloocatalogPage12Art6
		const igloocatalogPage12Art6 = this.add.image(1202, 698, "igloocatalog", "igloocatalog/page12Art6");
		igloocatalogPage12Art6.setOrigin(0, 0);

		// igloocatalogPage12Buy5
		const igloocatalogPage12Buy5 = this.add.image(886, 611, "igloocatalog", "igloocatalog/page12Buy5");
		igloocatalogPage12Buy5.setOrigin(0, 0);

		// igloocatalogPage12Buy5Button
		const igloocatalogPage12Buy5Button = this.add.zone(886, 611, 154, 43);
		igloocatalogPage12Buy5Button.setOrigin(0, 0);

		// igloocatalogPage12Art7
		const igloocatalogPage12Art7 = this.add.image(955, 625, "igloocatalog", "igloocatalog/page12Art7");
		igloocatalogPage12Art7.setOrigin(0, 0);

		// igloocatalogPage12Art8
		const igloocatalogPage12Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page12Art8");
		igloocatalogPage12Art8.setOrigin(0, 0);

		// igloocatalogPage12Art9
		const igloocatalogPage12Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page12Art9");
		igloocatalogPage12Art9.setOrigin(0, 0);

		// igloocatalogPage12Coins
		const igloocatalogPage12Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage12Prev6
		const igloocatalogPage12Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page12Prev6");
		igloocatalogPage12Prev6.setOrigin(0, 0);

		// igloocatalogPage12Prev6Button
		const igloocatalogPage12Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage12Prev6Button.setOrigin(0, 0);

		// igloocatalogPage12Next7
		const igloocatalogPage12Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page12Next7");
		igloocatalogPage12Next7.setOrigin(0, 0);

		// igloocatalogPage12Next7Button
		const igloocatalogPage12Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage12Next7Button.setOrigin(0, 0);

		// igloocatalogPage12Close8
		const igloocatalogPage12Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page12Close8");
		igloocatalogPage12Close8.setOrigin(0, 0);

		// igloocatalogPage12Close8Button
		const igloocatalogPage12Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage12Close8Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame1
		const igloocatalogPage12SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage12SecretClipFrame2Art1
		const igloocatalogPage12SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page12SecretClipFrame2Art1");
		igloocatalogPage12SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Back1Button
		const igloocatalogPage12SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage12SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Art2
		const igloocatalogPage12SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page12SecretClipFrame2Art2");
		igloocatalogPage12SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Buy2
		const igloocatalogPage12SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page12SecretClipFrame2Buy2");
		igloocatalogPage12SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Buy2Button
		const igloocatalogPage12SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage12SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Art3
		const igloocatalogPage12SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page12SecretClipFrame2Art3");
		igloocatalogPage12SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Back3
		const igloocatalogPage12SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page12SecretClipFrame2Back3");
		igloocatalogPage12SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2Back3Button
		const igloocatalogPage12SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage12SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame2
		const igloocatalogPage12SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage12SecretClipFrame2Art1,
			igloocatalogPage12SecretClipFrame2Back1Button,
			igloocatalogPage12SecretClipFrame2Art2,
			igloocatalogPage12SecretClipFrame2Buy2,
			igloocatalogPage12SecretClipFrame2Buy2Button,
			igloocatalogPage12SecretClipFrame2Art3,
			igloocatalogPage12SecretClipFrame2Back3,
			igloocatalogPage12SecretClipFrame2Back3Button
		]);

		// igloocatalogPage12SecretClipFrame3Art1
		const igloocatalogPage12SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page12SecretClipFrame3Art1");
		igloocatalogPage12SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Back1Button
		const igloocatalogPage12SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage12SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Art2
		const igloocatalogPage12SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page12SecretClipFrame3Art2");
		igloocatalogPage12SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Buy2
		const igloocatalogPage12SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page12SecretClipFrame3Buy2");
		igloocatalogPage12SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Buy2Button
		const igloocatalogPage12SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage12SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Art3
		const igloocatalogPage12SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page12SecretClipFrame3Art3");
		igloocatalogPage12SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Back3
		const igloocatalogPage12SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page12SecretClipFrame3Back3");
		igloocatalogPage12SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3Back3Button
		const igloocatalogPage12SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage12SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame3
		const igloocatalogPage12SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage12SecretClipFrame3Art1,
			igloocatalogPage12SecretClipFrame3Back1Button,
			igloocatalogPage12SecretClipFrame3Art2,
			igloocatalogPage12SecretClipFrame3Buy2,
			igloocatalogPage12SecretClipFrame3Buy2Button,
			igloocatalogPage12SecretClipFrame3Art3,
			igloocatalogPage12SecretClipFrame3Back3,
			igloocatalogPage12SecretClipFrame3Back3Button
		]);

		// igloocatalogPage12SecretClipFrame4Art1
		const igloocatalogPage12SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page12SecretClipFrame4Art1");
		igloocatalogPage12SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Back1Button
		const igloocatalogPage12SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage12SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Art2
		const igloocatalogPage12SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page12SecretClipFrame4Art2");
		igloocatalogPage12SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Art3
		const igloocatalogPage12SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page12SecretClipFrame4Art3");
		igloocatalogPage12SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Button2
		const igloocatalogPage12SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page12SecretClipFrame4Button2");
		igloocatalogPage12SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Button2Button
		const igloocatalogPage12SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage12SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Art4
		const igloocatalogPage12SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page12SecretClipFrame4Art4");
		igloocatalogPage12SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Buy3
		const igloocatalogPage12SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page12SecretClipFrame4Buy3");
		igloocatalogPage12SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Buy3Button
		const igloocatalogPage12SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage12SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Art5
		const igloocatalogPage12SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page12SecretClipFrame4Art5");
		igloocatalogPage12SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Back4
		const igloocatalogPage12SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page12SecretClipFrame4Back4");
		igloocatalogPage12SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4Back4Button
		const igloocatalogPage12SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage12SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage12SecretClipFrame4
		const igloocatalogPage12SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage12SecretClipFrame4Art1,
			igloocatalogPage12SecretClipFrame4Back1Button,
			igloocatalogPage12SecretClipFrame4Art2,
			igloocatalogPage12SecretClipFrame4Art3,
			igloocatalogPage12SecretClipFrame4Button2,
			igloocatalogPage12SecretClipFrame4Button2Button,
			igloocatalogPage12SecretClipFrame4Art4,
			igloocatalogPage12SecretClipFrame4Buy3,
			igloocatalogPage12SecretClipFrame4Buy3Button,
			igloocatalogPage12SecretClipFrame4Art5,
			igloocatalogPage12SecretClipFrame4Back4,
			igloocatalogPage12SecretClipFrame4Back4Button
		]);

		// igloocatalogPage12
		const igloocatalogPage12 = this.add.container(0, 0, [
			igloocatalogPage12Art1,
			igloocatalogPage12Art2,
			igloocatalogPage12Buy1,
			igloocatalogPage12Buy1Button,
			igloocatalogPage12Art3,
			igloocatalogPage12Buy2,
			igloocatalogPage12Buy2Button,
			igloocatalogPage12Art4,
			igloocatalogPage12Buy3,
			igloocatalogPage12Buy3Button,
			igloocatalogPage12Art5,
			igloocatalogPage12Buy4,
			igloocatalogPage12Buy4Button,
			igloocatalogPage12Art6,
			igloocatalogPage12Buy5,
			igloocatalogPage12Buy5Button,
			igloocatalogPage12Art7,
			igloocatalogPage12Art8,
			igloocatalogPage12Art9,
			igloocatalogPage12Coins,
			igloocatalogPage12Prev6,
			igloocatalogPage12Prev6Button,
			igloocatalogPage12Next7,
			igloocatalogPage12Next7Button,
			igloocatalogPage12Close8,
			igloocatalogPage12Close8Button,
			igloocatalogPage12SecretClipFrame1,
			igloocatalogPage12SecretClipFrame2,
			igloocatalogPage12SecretClipFrame3,
			igloocatalogPage12SecretClipFrame4
		]);

		igloocatalogPage12.visible = false;

		// igloocatalogPage13Art1
		const igloocatalogPage13Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page13Art1");
		igloocatalogPage13Art1.setOrigin(0, 0);

		// igloocatalogPage13Art2
		const igloocatalogPage13Art2 = this.add.image(152, 83, "igloocatalog", "igloocatalog/page13Art2");
		igloocatalogPage13Art2.setOrigin(0, 0);

		// igloocatalogPage13Buy1
		const igloocatalogPage13Buy1 = this.add.image(1145, 637, "igloocatalog", "igloocatalog/page13Buy1");
		igloocatalogPage13Buy1.setOrigin(0, 0);

		// igloocatalogPage13Buy1Button
		const igloocatalogPage13Buy1Button = this.add.zone(1145, 637, 154, 43);
		igloocatalogPage13Buy1Button.setOrigin(0, 0);

		// igloocatalogPage13Art3
		const igloocatalogPage13Art3 = this.add.image(1201, 651, "igloocatalog", "igloocatalog/page13Art3");
		igloocatalogPage13Art3.setOrigin(0, 0);

		// igloocatalogPage13Buy2
		const igloocatalogPage13Buy2 = this.add.image(846, 637, "igloocatalog", "igloocatalog/page13Buy2");
		igloocatalogPage13Buy2.setOrigin(0, 0);

		// igloocatalogPage13Buy2Button
		const igloocatalogPage13Buy2Button = this.add.zone(846, 637, 154, 43);
		igloocatalogPage13Buy2Button.setOrigin(0, 0);

		// igloocatalogPage13Art4
		const igloocatalogPage13Art4 = this.add.image(902, 651, "igloocatalog", "igloocatalog/page13Art4");
		igloocatalogPage13Art4.setOrigin(0, 0);

		// igloocatalogPage13Buy3
		const igloocatalogPage13Buy3 = this.add.image(504, 637, "igloocatalog", "igloocatalog/page13Buy3");
		igloocatalogPage13Buy3.setOrigin(0, 0);

		// igloocatalogPage13Buy3Button
		const igloocatalogPage13Buy3Button = this.add.zone(504, 637, 153, 43);
		igloocatalogPage13Buy3Button.setOrigin(0, 0);

		// igloocatalogPage13Art5
		const igloocatalogPage13Art5 = this.add.image(559, 651, "igloocatalog", "igloocatalog/page13Art5");
		igloocatalogPage13Art5.setOrigin(0, 0);

		// igloocatalogPage13Buy4
		const igloocatalogPage13Buy4 = this.add.image(216, 637, "igloocatalog", "igloocatalog/page13Buy4");
		igloocatalogPage13Buy4.setOrigin(0, 0);

		// igloocatalogPage13Buy4Button
		const igloocatalogPage13Buy4Button = this.add.zone(216, 637, 154, 43);
		igloocatalogPage13Buy4Button.setOrigin(0, 0);

		// igloocatalogPage13Art6
		const igloocatalogPage13Art6 = this.add.image(273, 651, "igloocatalog", "igloocatalog/page13Art6");
		igloocatalogPage13Art6.setOrigin(0, 0);

		// igloocatalogPage13Art7
		const igloocatalogPage13Art7 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page13Art7");
		igloocatalogPage13Art7.setOrigin(0, 0);

		// igloocatalogPage13Art8
		const igloocatalogPage13Art8 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page13Art8");
		igloocatalogPage13Art8.setOrigin(0, 0);

		// igloocatalogPage13Coins
		const igloocatalogPage13Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage13Prev5
		const igloocatalogPage13Prev5 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page13Prev5");
		igloocatalogPage13Prev5.setOrigin(0, 0);

		// igloocatalogPage13Prev5Button
		const igloocatalogPage13Prev5Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage13Prev5Button.setOrigin(0, 0);

		// igloocatalogPage13Next6
		const igloocatalogPage13Next6 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page13Next6");
		igloocatalogPage13Next6.setOrigin(0, 0);

		// igloocatalogPage13Next6Button
		const igloocatalogPage13Next6Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage13Next6Button.setOrigin(0, 0);

		// igloocatalogPage13Close7
		const igloocatalogPage13Close7 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page13Close7");
		igloocatalogPage13Close7.setOrigin(0, 0);

		// igloocatalogPage13Close7Button
		const igloocatalogPage13Close7Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage13Close7Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame1
		const igloocatalogPage13SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage13SecretClipFrame2Art1
		const igloocatalogPage13SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page13SecretClipFrame2Art1");
		igloocatalogPage13SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Back1Button
		const igloocatalogPage13SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage13SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Art2
		const igloocatalogPage13SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page13SecretClipFrame2Art2");
		igloocatalogPage13SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Buy2
		const igloocatalogPage13SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page13SecretClipFrame2Buy2");
		igloocatalogPage13SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Buy2Button
		const igloocatalogPage13SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage13SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Art3
		const igloocatalogPage13SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page13SecretClipFrame2Art3");
		igloocatalogPage13SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Back3
		const igloocatalogPage13SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page13SecretClipFrame2Back3");
		igloocatalogPage13SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2Back3Button
		const igloocatalogPage13SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage13SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame2
		const igloocatalogPage13SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage13SecretClipFrame2Art1,
			igloocatalogPage13SecretClipFrame2Back1Button,
			igloocatalogPage13SecretClipFrame2Art2,
			igloocatalogPage13SecretClipFrame2Buy2,
			igloocatalogPage13SecretClipFrame2Buy2Button,
			igloocatalogPage13SecretClipFrame2Art3,
			igloocatalogPage13SecretClipFrame2Back3,
			igloocatalogPage13SecretClipFrame2Back3Button
		]);

		// igloocatalogPage13SecretClipFrame3Art1
		const igloocatalogPage13SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page13SecretClipFrame3Art1");
		igloocatalogPage13SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Back1Button
		const igloocatalogPage13SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage13SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Art2
		const igloocatalogPage13SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page13SecretClipFrame3Art2");
		igloocatalogPage13SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Buy2
		const igloocatalogPage13SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page13SecretClipFrame3Buy2");
		igloocatalogPage13SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Buy2Button
		const igloocatalogPage13SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage13SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Art3
		const igloocatalogPage13SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page13SecretClipFrame3Art3");
		igloocatalogPage13SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Back3
		const igloocatalogPage13SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page13SecretClipFrame3Back3");
		igloocatalogPage13SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3Back3Button
		const igloocatalogPage13SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage13SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame3
		const igloocatalogPage13SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage13SecretClipFrame3Art1,
			igloocatalogPage13SecretClipFrame3Back1Button,
			igloocatalogPage13SecretClipFrame3Art2,
			igloocatalogPage13SecretClipFrame3Buy2,
			igloocatalogPage13SecretClipFrame3Buy2Button,
			igloocatalogPage13SecretClipFrame3Art3,
			igloocatalogPage13SecretClipFrame3Back3,
			igloocatalogPage13SecretClipFrame3Back3Button
		]);

		// igloocatalogPage13SecretClipFrame4Art1
		const igloocatalogPage13SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page13SecretClipFrame4Art1");
		igloocatalogPage13SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Back1Button
		const igloocatalogPage13SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage13SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Art2
		const igloocatalogPage13SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page13SecretClipFrame4Art2");
		igloocatalogPage13SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Art3
		const igloocatalogPage13SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page13SecretClipFrame4Art3");
		igloocatalogPage13SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Button2
		const igloocatalogPage13SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page13SecretClipFrame4Button2");
		igloocatalogPage13SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Button2Button
		const igloocatalogPage13SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage13SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Art4
		const igloocatalogPage13SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page13SecretClipFrame4Art4");
		igloocatalogPage13SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Buy3
		const igloocatalogPage13SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page13SecretClipFrame4Buy3");
		igloocatalogPage13SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Buy3Button
		const igloocatalogPage13SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage13SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Art5
		const igloocatalogPage13SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page13SecretClipFrame4Art5");
		igloocatalogPage13SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Back4
		const igloocatalogPage13SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page13SecretClipFrame4Back4");
		igloocatalogPage13SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4Back4Button
		const igloocatalogPage13SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage13SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage13SecretClipFrame4
		const igloocatalogPage13SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage13SecretClipFrame4Art1,
			igloocatalogPage13SecretClipFrame4Back1Button,
			igloocatalogPage13SecretClipFrame4Art2,
			igloocatalogPage13SecretClipFrame4Art3,
			igloocatalogPage13SecretClipFrame4Button2,
			igloocatalogPage13SecretClipFrame4Button2Button,
			igloocatalogPage13SecretClipFrame4Art4,
			igloocatalogPage13SecretClipFrame4Buy3,
			igloocatalogPage13SecretClipFrame4Buy3Button,
			igloocatalogPage13SecretClipFrame4Art5,
			igloocatalogPage13SecretClipFrame4Back4,
			igloocatalogPage13SecretClipFrame4Back4Button
		]);

		// igloocatalogPage13
		const igloocatalogPage13 = this.add.container(0, 0, [
			igloocatalogPage13Art1,
			igloocatalogPage13Art2,
			igloocatalogPage13Buy1,
			igloocatalogPage13Buy1Button,
			igloocatalogPage13Art3,
			igloocatalogPage13Buy2,
			igloocatalogPage13Buy2Button,
			igloocatalogPage13Art4,
			igloocatalogPage13Buy3,
			igloocatalogPage13Buy3Button,
			igloocatalogPage13Art5,
			igloocatalogPage13Buy4,
			igloocatalogPage13Buy4Button,
			igloocatalogPage13Art6,
			igloocatalogPage13Art7,
			igloocatalogPage13Art8,
			igloocatalogPage13Coins,
			igloocatalogPage13Prev5,
			igloocatalogPage13Prev5Button,
			igloocatalogPage13Next6,
			igloocatalogPage13Next6Button,
			igloocatalogPage13Close7,
			igloocatalogPage13Close7Button,
			igloocatalogPage13SecretClipFrame1,
			igloocatalogPage13SecretClipFrame2,
			igloocatalogPage13SecretClipFrame3,
			igloocatalogPage13SecretClipFrame4
		]);

		igloocatalogPage13.visible = false;

		// igloocatalogPage14Art1
		const igloocatalogPage14Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page14Art1");
		igloocatalogPage14Art1.setOrigin(0, 0);

		// igloocatalogPage14Buy1
		const igloocatalogPage14Buy1 = this.add.image(518, 673, "igloocatalog", "igloocatalog/page14Buy1");
		igloocatalogPage14Buy1.setOrigin(0, 0);

		// igloocatalogPage14Buy1Button
		const igloocatalogPage14Buy1Button = this.add.zone(518, 673, 154, 43);
		igloocatalogPage14Buy1Button.setOrigin(0, 0);

		// igloocatalogPage14Art2
		const igloocatalogPage14Art2 = this.add.image(223, 550, "igloocatalog", "igloocatalog/page14Art2");
		igloocatalogPage14Art2.setOrigin(0, 0);

		// igloocatalogPage14Buy2
		const igloocatalogPage14Buy2 = this.add.image(1139, 662, "igloocatalog", "igloocatalog/page14Buy2");
		igloocatalogPage14Buy2.setOrigin(0, 0);

		// igloocatalogPage14Buy2Button
		const igloocatalogPage14Buy2Button = this.add.zone(1139, 662, 154, 44);
		igloocatalogPage14Buy2Button.setOrigin(0, 0);

		// igloocatalogPage14Art3
		const igloocatalogPage14Art3 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page14Art3");
		igloocatalogPage14Art3.setOrigin(0, 0);

		// igloocatalogPage14Art4
		const igloocatalogPage14Art4 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page14Art4");
		igloocatalogPage14Art4.setOrigin(0, 0);

		// igloocatalogPage14Coins
		const igloocatalogPage14Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage14Prev3
		const igloocatalogPage14Prev3 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page14Prev3");
		igloocatalogPage14Prev3.setOrigin(0, 0);

		// igloocatalogPage14Prev3Button
		const igloocatalogPage14Prev3Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage14Prev3Button.setOrigin(0, 0);

		// igloocatalogPage14Next4
		const igloocatalogPage14Next4 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page14Next4");
		igloocatalogPage14Next4.setOrigin(0, 0);

		// igloocatalogPage14Next4Button
		const igloocatalogPage14Next4Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage14Next4Button.setOrigin(0, 0);

		// igloocatalogPage14Close5
		const igloocatalogPage14Close5 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page14Close5");
		igloocatalogPage14Close5.setOrigin(0, 0);

		// igloocatalogPage14Close5Button
		const igloocatalogPage14Close5Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage14Close5Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame1
		const igloocatalogPage14SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage14SecretClipFrame2Art1
		const igloocatalogPage14SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page14SecretClipFrame2Art1");
		igloocatalogPage14SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Back1Button
		const igloocatalogPage14SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage14SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Art2
		const igloocatalogPage14SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page14SecretClipFrame2Art2");
		igloocatalogPage14SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Buy2
		const igloocatalogPage14SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page14SecretClipFrame2Buy2");
		igloocatalogPage14SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Buy2Button
		const igloocatalogPage14SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage14SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Art3
		const igloocatalogPage14SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page14SecretClipFrame2Art3");
		igloocatalogPage14SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Back3
		const igloocatalogPage14SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page14SecretClipFrame2Back3");
		igloocatalogPage14SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2Back3Button
		const igloocatalogPage14SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage14SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame2
		const igloocatalogPage14SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage14SecretClipFrame2Art1,
			igloocatalogPage14SecretClipFrame2Back1Button,
			igloocatalogPage14SecretClipFrame2Art2,
			igloocatalogPage14SecretClipFrame2Buy2,
			igloocatalogPage14SecretClipFrame2Buy2Button,
			igloocatalogPage14SecretClipFrame2Art3,
			igloocatalogPage14SecretClipFrame2Back3,
			igloocatalogPage14SecretClipFrame2Back3Button
		]);

		// igloocatalogPage14SecretClipFrame3Art1
		const igloocatalogPage14SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page14SecretClipFrame3Art1");
		igloocatalogPage14SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Back1Button
		const igloocatalogPage14SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage14SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Art2
		const igloocatalogPage14SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page14SecretClipFrame3Art2");
		igloocatalogPage14SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Buy2
		const igloocatalogPage14SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page14SecretClipFrame3Buy2");
		igloocatalogPage14SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Buy2Button
		const igloocatalogPage14SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage14SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Art3
		const igloocatalogPage14SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page14SecretClipFrame3Art3");
		igloocatalogPage14SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Back3
		const igloocatalogPage14SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page14SecretClipFrame3Back3");
		igloocatalogPage14SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3Back3Button
		const igloocatalogPage14SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage14SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame3
		const igloocatalogPage14SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage14SecretClipFrame3Art1,
			igloocatalogPage14SecretClipFrame3Back1Button,
			igloocatalogPage14SecretClipFrame3Art2,
			igloocatalogPage14SecretClipFrame3Buy2,
			igloocatalogPage14SecretClipFrame3Buy2Button,
			igloocatalogPage14SecretClipFrame3Art3,
			igloocatalogPage14SecretClipFrame3Back3,
			igloocatalogPage14SecretClipFrame3Back3Button
		]);

		// igloocatalogPage14SecretClipFrame4Art1
		const igloocatalogPage14SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page14SecretClipFrame4Art1");
		igloocatalogPage14SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Back1Button
		const igloocatalogPage14SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage14SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Art2
		const igloocatalogPage14SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page14SecretClipFrame4Art2");
		igloocatalogPage14SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Art3
		const igloocatalogPage14SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page14SecretClipFrame4Art3");
		igloocatalogPage14SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Button2
		const igloocatalogPage14SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page14SecretClipFrame4Button2");
		igloocatalogPage14SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Button2Button
		const igloocatalogPage14SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage14SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Art4
		const igloocatalogPage14SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page14SecretClipFrame4Art4");
		igloocatalogPage14SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Buy3
		const igloocatalogPage14SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page14SecretClipFrame4Buy3");
		igloocatalogPage14SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Buy3Button
		const igloocatalogPage14SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage14SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Art5
		const igloocatalogPage14SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page14SecretClipFrame4Art5");
		igloocatalogPage14SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Back4
		const igloocatalogPage14SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page14SecretClipFrame4Back4");
		igloocatalogPage14SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4Back4Button
		const igloocatalogPage14SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage14SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage14SecretClipFrame4
		const igloocatalogPage14SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage14SecretClipFrame4Art1,
			igloocatalogPage14SecretClipFrame4Back1Button,
			igloocatalogPage14SecretClipFrame4Art2,
			igloocatalogPage14SecretClipFrame4Art3,
			igloocatalogPage14SecretClipFrame4Button2,
			igloocatalogPage14SecretClipFrame4Button2Button,
			igloocatalogPage14SecretClipFrame4Art4,
			igloocatalogPage14SecretClipFrame4Buy3,
			igloocatalogPage14SecretClipFrame4Buy3Button,
			igloocatalogPage14SecretClipFrame4Art5,
			igloocatalogPage14SecretClipFrame4Back4,
			igloocatalogPage14SecretClipFrame4Back4Button
		]);

		// igloocatalogPage14
		const igloocatalogPage14 = this.add.container(0, 0, [
			igloocatalogPage14Art1,
			igloocatalogPage14Buy1,
			igloocatalogPage14Buy1Button,
			igloocatalogPage14Art2,
			igloocatalogPage14Buy2,
			igloocatalogPage14Buy2Button,
			igloocatalogPage14Art3,
			igloocatalogPage14Art4,
			igloocatalogPage14Coins,
			igloocatalogPage14Prev3,
			igloocatalogPage14Prev3Button,
			igloocatalogPage14Next4,
			igloocatalogPage14Next4Button,
			igloocatalogPage14Close5,
			igloocatalogPage14Close5Button,
			igloocatalogPage14SecretClipFrame1,
			igloocatalogPage14SecretClipFrame2,
			igloocatalogPage14SecretClipFrame3,
			igloocatalogPage14SecretClipFrame4
		]);

		igloocatalogPage14.visible = false;

		// igloocatalogPage15Art1
		const igloocatalogPage15Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page15Art1");
		igloocatalogPage15Art1.setOrigin(0, 0);

		// igloocatalogPage15Secret1Button
		const igloocatalogPage15Secret1Button = this.add.zone(711, 430, 98, 102);
		igloocatalogPage15Secret1Button.setOrigin(0, 0);

		// igloocatalogPage15Art2
		const igloocatalogPage15Art2 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page15Art2");
		igloocatalogPage15Art2.setOrigin(0, 0);

		// igloocatalogPage15Buy2
		const igloocatalogPage15Buy2 = this.add.image(226, 679, "igloocatalog", "igloocatalog/page15Buy2");
		igloocatalogPage15Buy2.setOrigin(0, 0);

		// igloocatalogPage15Buy2Button
		const igloocatalogPage15Buy2Button = this.add.zone(226, 679, 154, 43);
		igloocatalogPage15Buy2Button.setOrigin(0, 0);

		// igloocatalogPage15Art3
		const igloocatalogPage15Art3 = this.add.image(288, 693, "igloocatalog", "igloocatalog/page15Art3");
		igloocatalogPage15Art3.setOrigin(0, 0);

		// igloocatalogPage15Buy3
		const igloocatalogPage15Buy3 = this.add.image(501, 683, "igloocatalog", "igloocatalog/page15Buy3");
		igloocatalogPage15Buy3.setOrigin(0, 0);

		// igloocatalogPage15Buy3Button
		const igloocatalogPage15Buy3Button = this.add.zone(501, 683, 154, 43);
		igloocatalogPage15Buy3Button.setOrigin(0, 0);

		// igloocatalogPage15Art4
		const igloocatalogPage15Art4 = this.add.image(563, 697, "igloocatalog", "igloocatalog/page15Art4");
		igloocatalogPage15Art4.setOrigin(0, 0);

		// igloocatalogPage15Buy4
		const igloocatalogPage15Buy4 = this.add.image(853, 332, "igloocatalog", "igloocatalog/page15Buy4");
		igloocatalogPage15Buy4.setOrigin(0, 0);

		// igloocatalogPage15Buy4Button
		const igloocatalogPage15Buy4Button = this.add.zone(853, 332, 154, 43);
		igloocatalogPage15Buy4Button.setOrigin(0, 0);

		// igloocatalogPage15Art5
		const igloocatalogPage15Art5 = this.add.image(915, 346, "igloocatalog", "igloocatalog/page15Art5");
		igloocatalogPage15Art5.setOrigin(0, 0);

		// igloocatalogPage15Buy5
		const igloocatalogPage15Buy5 = this.add.image(1137, 687, "igloocatalog", "igloocatalog/page15Buy5");
		igloocatalogPage15Buy5.setOrigin(0, 0);

		// igloocatalogPage15Buy5Button
		const igloocatalogPage15Buy5Button = this.add.zone(1137, 687, 153, 44);
		igloocatalogPage15Buy5Button.setOrigin(0, 0);

		// igloocatalogPage15Art6
		const igloocatalogPage15Art6 = this.add.image(1193, 702, "igloocatalog", "igloocatalog/page15Art6");
		igloocatalogPage15Art6.setOrigin(0, 0);

		// igloocatalogPage15Buy6
		const igloocatalogPage15Buy6 = this.add.image(227, 342, "igloocatalog", "igloocatalog/page15Buy6");
		igloocatalogPage15Buy6.setOrigin(0, 0);

		// igloocatalogPage15Buy6Button
		const igloocatalogPage15Buy6Button = this.add.zone(227, 342, 154, 44);
		igloocatalogPage15Buy6Button.setOrigin(0, 0);

		// igloocatalogPage15Art7
		const igloocatalogPage15Art7 = this.add.image(287, 357, "igloocatalog", "igloocatalog/page15Art7");
		igloocatalogPage15Art7.setOrigin(0, 0);

		// igloocatalogPage15Buy7
		const igloocatalogPage15Buy7 = this.add.image(509, 343, "igloocatalog", "igloocatalog/page15Buy7");
		igloocatalogPage15Buy7.setOrigin(0, 0);

		// igloocatalogPage15Buy7Button
		const igloocatalogPage15Buy7Button = this.add.zone(509, 343, 153, 43);
		igloocatalogPage15Buy7Button.setOrigin(0, 0);

		// igloocatalogPage15Art8
		const igloocatalogPage15Art8 = this.add.image(570, 357, "igloocatalog", "igloocatalog/page15Art8");
		igloocatalogPage15Art8.setOrigin(0, 0);

		// igloocatalogPage15Buy8
		const igloocatalogPage15Buy8 = this.add.image(861, 687, "igloocatalog", "igloocatalog/page15Buy8");
		igloocatalogPage15Buy8.setOrigin(0, 0);

		// igloocatalogPage15Buy8Button
		const igloocatalogPage15Buy8Button = this.add.zone(861, 687, 154, 43);
		igloocatalogPage15Buy8Button.setOrigin(0, 0);

		// igloocatalogPage15Art9
		const igloocatalogPage15Art9 = this.add.image(923, 701, "igloocatalog", "igloocatalog/page15Art9");
		igloocatalogPage15Art9.setOrigin(0, 0);

		// igloocatalogPage15Buy9
		const igloocatalogPage15Buy9 = this.add.image(1134, 326, "igloocatalog", "igloocatalog/page15Buy9");
		igloocatalogPage15Buy9.setOrigin(0, 0);

		// igloocatalogPage15Buy9Button
		const igloocatalogPage15Buy9Button = this.add.zone(1134, 326, 154, 43);
		igloocatalogPage15Buy9Button.setOrigin(0, 0);

		// igloocatalogPage15Art10
		const igloocatalogPage15Art10 = this.add.image(1196, 340, "igloocatalog", "igloocatalog/page15Art10");
		igloocatalogPage15Art10.setOrigin(0, 0);

		// igloocatalogPage15Art11
		const igloocatalogPage15Art11 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page15Art11");
		igloocatalogPage15Art11.setOrigin(0, 0);

		// igloocatalogPage15Secret10Button
		const igloocatalogPage15Secret10Button = this.add.zone(893, 474, 98, 102);
		igloocatalogPage15Secret10Button.setOrigin(0, 0);

		// igloocatalogPage15Art12
		const igloocatalogPage15Art12 = this.add.image(715, 49, "igloocatalog", "igloocatalog/page15Art12");
		igloocatalogPage15Art12.setOrigin(0, 0);

		// igloocatalogPage15Art13
		const igloocatalogPage15Art13 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page15Art13");
		igloocatalogPage15Art13.setOrigin(0, 0);

		// igloocatalogPage15Coins
		const igloocatalogPage15Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage15Prev11
		const igloocatalogPage15Prev11 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page15Prev11");
		igloocatalogPage15Prev11.setOrigin(0, 0);

		// igloocatalogPage15Prev11Button
		const igloocatalogPage15Prev11Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage15Prev11Button.setOrigin(0, 0);

		// igloocatalogPage15Next12
		const igloocatalogPage15Next12 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page15Next12");
		igloocatalogPage15Next12.setOrigin(0, 0);

		// igloocatalogPage15Next12Button
		const igloocatalogPage15Next12Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage15Next12Button.setOrigin(0, 0);

		// igloocatalogPage15Close13
		const igloocatalogPage15Close13 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page15Close13");
		igloocatalogPage15Close13.setOrigin(0, 0);

		// igloocatalogPage15Close13Button
		const igloocatalogPage15Close13Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage15Close13Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame1
		const igloocatalogPage15SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage15SecretClipFrame2Art1
		const igloocatalogPage15SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page15SecretClipFrame2Art1");
		igloocatalogPage15SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Back1Button
		const igloocatalogPage15SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage15SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Art2
		const igloocatalogPage15SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page15SecretClipFrame2Art2");
		igloocatalogPage15SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Buy2
		const igloocatalogPage15SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page15SecretClipFrame2Buy2");
		igloocatalogPage15SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Buy2Button
		const igloocatalogPage15SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage15SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Art3
		const igloocatalogPage15SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page15SecretClipFrame2Art3");
		igloocatalogPage15SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Back3
		const igloocatalogPage15SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page15SecretClipFrame2Back3");
		igloocatalogPage15SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2Back3Button
		const igloocatalogPage15SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage15SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame2
		const igloocatalogPage15SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage15SecretClipFrame2Art1,
			igloocatalogPage15SecretClipFrame2Back1Button,
			igloocatalogPage15SecretClipFrame2Art2,
			igloocatalogPage15SecretClipFrame2Buy2,
			igloocatalogPage15SecretClipFrame2Buy2Button,
			igloocatalogPage15SecretClipFrame2Art3,
			igloocatalogPage15SecretClipFrame2Back3,
			igloocatalogPage15SecretClipFrame2Back3Button
		]);

		// igloocatalogPage15SecretClipFrame3Art1
		const igloocatalogPage15SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page15SecretClipFrame3Art1");
		igloocatalogPage15SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Back1Button
		const igloocatalogPage15SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage15SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Art2
		const igloocatalogPage15SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page15SecretClipFrame3Art2");
		igloocatalogPage15SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Buy2
		const igloocatalogPage15SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page15SecretClipFrame3Buy2");
		igloocatalogPage15SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Buy2Button
		const igloocatalogPage15SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage15SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Art3
		const igloocatalogPage15SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page15SecretClipFrame3Art3");
		igloocatalogPage15SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Back3
		const igloocatalogPage15SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page15SecretClipFrame3Back3");
		igloocatalogPage15SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3Back3Button
		const igloocatalogPage15SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage15SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame3
		const igloocatalogPage15SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage15SecretClipFrame3Art1,
			igloocatalogPage15SecretClipFrame3Back1Button,
			igloocatalogPage15SecretClipFrame3Art2,
			igloocatalogPage15SecretClipFrame3Buy2,
			igloocatalogPage15SecretClipFrame3Buy2Button,
			igloocatalogPage15SecretClipFrame3Art3,
			igloocatalogPage15SecretClipFrame3Back3,
			igloocatalogPage15SecretClipFrame3Back3Button
		]);

		// igloocatalogPage15SecretClipFrame4Art1
		const igloocatalogPage15SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page15SecretClipFrame4Art1");
		igloocatalogPage15SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Back1Button
		const igloocatalogPage15SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage15SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Art2
		const igloocatalogPage15SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page15SecretClipFrame4Art2");
		igloocatalogPage15SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Art3
		const igloocatalogPage15SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page15SecretClipFrame4Art3");
		igloocatalogPage15SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Button2
		const igloocatalogPage15SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page15SecretClipFrame4Button2");
		igloocatalogPage15SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Button2Button
		const igloocatalogPage15SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage15SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Art4
		const igloocatalogPage15SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page15SecretClipFrame4Art4");
		igloocatalogPage15SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Buy3
		const igloocatalogPage15SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page15SecretClipFrame4Buy3");
		igloocatalogPage15SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Buy3Button
		const igloocatalogPage15SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage15SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Art5
		const igloocatalogPage15SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page15SecretClipFrame4Art5");
		igloocatalogPage15SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Back4
		const igloocatalogPage15SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page15SecretClipFrame4Back4");
		igloocatalogPage15SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4Back4Button
		const igloocatalogPage15SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage15SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage15SecretClipFrame4
		const igloocatalogPage15SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage15SecretClipFrame4Art1,
			igloocatalogPage15SecretClipFrame4Back1Button,
			igloocatalogPage15SecretClipFrame4Art2,
			igloocatalogPage15SecretClipFrame4Art3,
			igloocatalogPage15SecretClipFrame4Button2,
			igloocatalogPage15SecretClipFrame4Button2Button,
			igloocatalogPage15SecretClipFrame4Art4,
			igloocatalogPage15SecretClipFrame4Buy3,
			igloocatalogPage15SecretClipFrame4Buy3Button,
			igloocatalogPage15SecretClipFrame4Art5,
			igloocatalogPage15SecretClipFrame4Back4,
			igloocatalogPage15SecretClipFrame4Back4Button
		]);

		// igloocatalogPage15
		const igloocatalogPage15 = this.add.container(0, 0, [
			igloocatalogPage15Art1,
			igloocatalogPage15Secret1Button,
			igloocatalogPage15Art2,
			igloocatalogPage15Buy2,
			igloocatalogPage15Buy2Button,
			igloocatalogPage15Art3,
			igloocatalogPage15Buy3,
			igloocatalogPage15Buy3Button,
			igloocatalogPage15Art4,
			igloocatalogPage15Buy4,
			igloocatalogPage15Buy4Button,
			igloocatalogPage15Art5,
			igloocatalogPage15Buy5,
			igloocatalogPage15Buy5Button,
			igloocatalogPage15Art6,
			igloocatalogPage15Buy6,
			igloocatalogPage15Buy6Button,
			igloocatalogPage15Art7,
			igloocatalogPage15Buy7,
			igloocatalogPage15Buy7Button,
			igloocatalogPage15Art8,
			igloocatalogPage15Buy8,
			igloocatalogPage15Buy8Button,
			igloocatalogPage15Art9,
			igloocatalogPage15Buy9,
			igloocatalogPage15Buy9Button,
			igloocatalogPage15Art10,
			igloocatalogPage15Art11,
			igloocatalogPage15Secret10Button,
			igloocatalogPage15Art12,
			igloocatalogPage15Art13,
			igloocatalogPage15Coins,
			igloocatalogPage15Prev11,
			igloocatalogPage15Prev11Button,
			igloocatalogPage15Next12,
			igloocatalogPage15Next12Button,
			igloocatalogPage15Close13,
			igloocatalogPage15Close13Button,
			igloocatalogPage15SecretClipFrame1,
			igloocatalogPage15SecretClipFrame2,
			igloocatalogPage15SecretClipFrame3,
			igloocatalogPage15SecretClipFrame4
		]);

		igloocatalogPage15.visible = false;

		// igloocatalogPage16Art1
		const igloocatalogPage16Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page16Art1");
		igloocatalogPage16Art1.setOrigin(0, 0);

		// igloocatalogPage16Buy1
		const igloocatalogPage16Buy1 = this.add.image(325, 685, "igloocatalog", "igloocatalog/page16Buy1");
		igloocatalogPage16Buy1.setOrigin(0, 0);

		// igloocatalogPage16Buy1Button
		const igloocatalogPage16Buy1Button = this.add.zone(325, 685, 154, 43);
		igloocatalogPage16Buy1Button.setOrigin(0, 0);

		// igloocatalogPage16Art2
		const igloocatalogPage16Art2 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page16Art2");
		igloocatalogPage16Art2.setOrigin(0, 0);

		// igloocatalogPage16Art3
		const igloocatalogPage16Art3 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page16Art3");
		igloocatalogPage16Art3.setOrigin(0, 0);

		// igloocatalogPage16Coins
		const igloocatalogPage16Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage16Prev2
		const igloocatalogPage16Prev2 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page16Prev2");
		igloocatalogPage16Prev2.setOrigin(0, 0);

		// igloocatalogPage16Prev2Button
		const igloocatalogPage16Prev2Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage16Prev2Button.setOrigin(0, 0);

		// igloocatalogPage16Next3
		const igloocatalogPage16Next3 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page16Next3");
		igloocatalogPage16Next3.setOrigin(0, 0);

		// igloocatalogPage16Next3Button
		const igloocatalogPage16Next3Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage16Next3Button.setOrigin(0, 0);

		// igloocatalogPage16Close4
		const igloocatalogPage16Close4 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page16Close4");
		igloocatalogPage16Close4.setOrigin(0, 0);

		// igloocatalogPage16Close4Button
		const igloocatalogPage16Close4Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage16Close4Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame1
		const igloocatalogPage16SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage16SecretClipFrame2Art1
		const igloocatalogPage16SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page16SecretClipFrame2Art1");
		igloocatalogPage16SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Back1Button
		const igloocatalogPage16SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage16SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Art2
		const igloocatalogPage16SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page16SecretClipFrame2Art2");
		igloocatalogPage16SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Buy2
		const igloocatalogPage16SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page16SecretClipFrame2Buy2");
		igloocatalogPage16SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Buy2Button
		const igloocatalogPage16SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage16SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Art3
		const igloocatalogPage16SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page16SecretClipFrame2Art3");
		igloocatalogPage16SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Back3
		const igloocatalogPage16SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page16SecretClipFrame2Back3");
		igloocatalogPage16SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2Back3Button
		const igloocatalogPage16SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage16SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame2
		const igloocatalogPage16SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage16SecretClipFrame2Art1,
			igloocatalogPage16SecretClipFrame2Back1Button,
			igloocatalogPage16SecretClipFrame2Art2,
			igloocatalogPage16SecretClipFrame2Buy2,
			igloocatalogPage16SecretClipFrame2Buy2Button,
			igloocatalogPage16SecretClipFrame2Art3,
			igloocatalogPage16SecretClipFrame2Back3,
			igloocatalogPage16SecretClipFrame2Back3Button
		]);

		// igloocatalogPage16SecretClipFrame3Art1
		const igloocatalogPage16SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page16SecretClipFrame3Art1");
		igloocatalogPage16SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Back1Button
		const igloocatalogPage16SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage16SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Art2
		const igloocatalogPage16SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page16SecretClipFrame3Art2");
		igloocatalogPage16SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Buy2
		const igloocatalogPage16SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page16SecretClipFrame3Buy2");
		igloocatalogPage16SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Buy2Button
		const igloocatalogPage16SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage16SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Art3
		const igloocatalogPage16SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page16SecretClipFrame3Art3");
		igloocatalogPage16SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Back3
		const igloocatalogPage16SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page16SecretClipFrame3Back3");
		igloocatalogPage16SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3Back3Button
		const igloocatalogPage16SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage16SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame3
		const igloocatalogPage16SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage16SecretClipFrame3Art1,
			igloocatalogPage16SecretClipFrame3Back1Button,
			igloocatalogPage16SecretClipFrame3Art2,
			igloocatalogPage16SecretClipFrame3Buy2,
			igloocatalogPage16SecretClipFrame3Buy2Button,
			igloocatalogPage16SecretClipFrame3Art3,
			igloocatalogPage16SecretClipFrame3Back3,
			igloocatalogPage16SecretClipFrame3Back3Button
		]);

		// igloocatalogPage16SecretClipFrame4Art1
		const igloocatalogPage16SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page16SecretClipFrame4Art1");
		igloocatalogPage16SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Back1Button
		const igloocatalogPage16SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage16SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Art2
		const igloocatalogPage16SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page16SecretClipFrame4Art2");
		igloocatalogPage16SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Art3
		const igloocatalogPage16SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page16SecretClipFrame4Art3");
		igloocatalogPage16SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Button2
		const igloocatalogPage16SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page16SecretClipFrame4Button2");
		igloocatalogPage16SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Button2Button
		const igloocatalogPage16SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage16SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Art4
		const igloocatalogPage16SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page16SecretClipFrame4Art4");
		igloocatalogPage16SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Buy3
		const igloocatalogPage16SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page16SecretClipFrame4Buy3");
		igloocatalogPage16SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Buy3Button
		const igloocatalogPage16SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage16SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Art5
		const igloocatalogPage16SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page16SecretClipFrame4Art5");
		igloocatalogPage16SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Back4
		const igloocatalogPage16SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page16SecretClipFrame4Back4");
		igloocatalogPage16SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4Back4Button
		const igloocatalogPage16SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage16SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage16SecretClipFrame4
		const igloocatalogPage16SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage16SecretClipFrame4Art1,
			igloocatalogPage16SecretClipFrame4Back1Button,
			igloocatalogPage16SecretClipFrame4Art2,
			igloocatalogPage16SecretClipFrame4Art3,
			igloocatalogPage16SecretClipFrame4Button2,
			igloocatalogPage16SecretClipFrame4Button2Button,
			igloocatalogPage16SecretClipFrame4Art4,
			igloocatalogPage16SecretClipFrame4Buy3,
			igloocatalogPage16SecretClipFrame4Buy3Button,
			igloocatalogPage16SecretClipFrame4Art5,
			igloocatalogPage16SecretClipFrame4Back4,
			igloocatalogPage16SecretClipFrame4Back4Button
		]);

		// igloocatalogPage16
		const igloocatalogPage16 = this.add.container(0, 0, [
			igloocatalogPage16Art1,
			igloocatalogPage16Buy1,
			igloocatalogPage16Buy1Button,
			igloocatalogPage16Art2,
			igloocatalogPage16Art3,
			igloocatalogPage16Coins,
			igloocatalogPage16Prev2,
			igloocatalogPage16Prev2Button,
			igloocatalogPage16Next3,
			igloocatalogPage16Next3Button,
			igloocatalogPage16Close4,
			igloocatalogPage16Close4Button,
			igloocatalogPage16SecretClipFrame1,
			igloocatalogPage16SecretClipFrame2,
			igloocatalogPage16SecretClipFrame3,
			igloocatalogPage16SecretClipFrame4
		]);

		igloocatalogPage16.visible = false;

		// igloocatalogPage17Art1
		const igloocatalogPage17Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page17Art1");
		igloocatalogPage17Art1.setOrigin(0, 0);

		// igloocatalogPage17Buy1
		const igloocatalogPage17Buy1 = this.add.image(325, 687, "igloocatalog", "igloocatalog/page17Buy1");
		igloocatalogPage17Buy1.setOrigin(0, 0);

		// igloocatalogPage17Buy1Button
		const igloocatalogPage17Buy1Button = this.add.zone(325, 687, 167, 46);
		igloocatalogPage17Buy1Button.setOrigin(0, 0);

		// igloocatalogPage17Art2
		const igloocatalogPage17Art2 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page17Art2");
		igloocatalogPage17Art2.setOrigin(0, 0);

		// igloocatalogPage17Art3
		const igloocatalogPage17Art3 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page17Art3");
		igloocatalogPage17Art3.setOrigin(0, 0);

		// igloocatalogPage17Coins
		const igloocatalogPage17Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage17Prev2
		const igloocatalogPage17Prev2 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page17Prev2");
		igloocatalogPage17Prev2.setOrigin(0, 0);

		// igloocatalogPage17Prev2Button
		const igloocatalogPage17Prev2Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage17Prev2Button.setOrigin(0, 0);

		// igloocatalogPage17Next3
		const igloocatalogPage17Next3 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page17Next3");
		igloocatalogPage17Next3.setOrigin(0, 0);

		// igloocatalogPage17Next3Button
		const igloocatalogPage17Next3Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage17Next3Button.setOrigin(0, 0);

		// igloocatalogPage17Close4
		const igloocatalogPage17Close4 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page17Close4");
		igloocatalogPage17Close4.setOrigin(0, 0);

		// igloocatalogPage17Close4Button
		const igloocatalogPage17Close4Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage17Close4Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame1
		const igloocatalogPage17SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage17SecretClipFrame2Art1
		const igloocatalogPage17SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page17SecretClipFrame2Art1");
		igloocatalogPage17SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Back1Button
		const igloocatalogPage17SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage17SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Art2
		const igloocatalogPage17SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page17SecretClipFrame2Art2");
		igloocatalogPage17SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Buy2
		const igloocatalogPage17SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page17SecretClipFrame2Buy2");
		igloocatalogPage17SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Buy2Button
		const igloocatalogPage17SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage17SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Art3
		const igloocatalogPage17SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page17SecretClipFrame2Art3");
		igloocatalogPage17SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Back3
		const igloocatalogPage17SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page17SecretClipFrame2Back3");
		igloocatalogPage17SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2Back3Button
		const igloocatalogPage17SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage17SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame2
		const igloocatalogPage17SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage17SecretClipFrame2Art1,
			igloocatalogPage17SecretClipFrame2Back1Button,
			igloocatalogPage17SecretClipFrame2Art2,
			igloocatalogPage17SecretClipFrame2Buy2,
			igloocatalogPage17SecretClipFrame2Buy2Button,
			igloocatalogPage17SecretClipFrame2Art3,
			igloocatalogPage17SecretClipFrame2Back3,
			igloocatalogPage17SecretClipFrame2Back3Button
		]);

		// igloocatalogPage17SecretClipFrame3Art1
		const igloocatalogPage17SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page17SecretClipFrame3Art1");
		igloocatalogPage17SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Back1Button
		const igloocatalogPage17SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage17SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Art2
		const igloocatalogPage17SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page17SecretClipFrame3Art2");
		igloocatalogPage17SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Buy2
		const igloocatalogPage17SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page17SecretClipFrame3Buy2");
		igloocatalogPage17SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Buy2Button
		const igloocatalogPage17SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage17SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Art3
		const igloocatalogPage17SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page17SecretClipFrame3Art3");
		igloocatalogPage17SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Back3
		const igloocatalogPage17SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page17SecretClipFrame3Back3");
		igloocatalogPage17SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3Back3Button
		const igloocatalogPage17SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage17SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame3
		const igloocatalogPage17SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage17SecretClipFrame3Art1,
			igloocatalogPage17SecretClipFrame3Back1Button,
			igloocatalogPage17SecretClipFrame3Art2,
			igloocatalogPage17SecretClipFrame3Buy2,
			igloocatalogPage17SecretClipFrame3Buy2Button,
			igloocatalogPage17SecretClipFrame3Art3,
			igloocatalogPage17SecretClipFrame3Back3,
			igloocatalogPage17SecretClipFrame3Back3Button
		]);

		// igloocatalogPage17SecretClipFrame4Art1
		const igloocatalogPage17SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page17SecretClipFrame4Art1");
		igloocatalogPage17SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Back1Button
		const igloocatalogPage17SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage17SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Art2
		const igloocatalogPage17SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page17SecretClipFrame4Art2");
		igloocatalogPage17SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Art3
		const igloocatalogPage17SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page17SecretClipFrame4Art3");
		igloocatalogPage17SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Button2
		const igloocatalogPage17SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page17SecretClipFrame4Button2");
		igloocatalogPage17SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Button2Button
		const igloocatalogPage17SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage17SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Art4
		const igloocatalogPage17SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page17SecretClipFrame4Art4");
		igloocatalogPage17SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Buy3
		const igloocatalogPage17SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page17SecretClipFrame4Buy3");
		igloocatalogPage17SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Buy3Button
		const igloocatalogPage17SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage17SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Art5
		const igloocatalogPage17SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page17SecretClipFrame4Art5");
		igloocatalogPage17SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Back4
		const igloocatalogPage17SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page17SecretClipFrame4Back4");
		igloocatalogPage17SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4Back4Button
		const igloocatalogPage17SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage17SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage17SecretClipFrame4
		const igloocatalogPage17SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage17SecretClipFrame4Art1,
			igloocatalogPage17SecretClipFrame4Back1Button,
			igloocatalogPage17SecretClipFrame4Art2,
			igloocatalogPage17SecretClipFrame4Art3,
			igloocatalogPage17SecretClipFrame4Button2,
			igloocatalogPage17SecretClipFrame4Button2Button,
			igloocatalogPage17SecretClipFrame4Art4,
			igloocatalogPage17SecretClipFrame4Buy3,
			igloocatalogPage17SecretClipFrame4Buy3Button,
			igloocatalogPage17SecretClipFrame4Art5,
			igloocatalogPage17SecretClipFrame4Back4,
			igloocatalogPage17SecretClipFrame4Back4Button
		]);

		// igloocatalogPage17
		const igloocatalogPage17 = this.add.container(0, 0, [
			igloocatalogPage17Art1,
			igloocatalogPage17Buy1,
			igloocatalogPage17Buy1Button,
			igloocatalogPage17Art2,
			igloocatalogPage17Art3,
			igloocatalogPage17Coins,
			igloocatalogPage17Prev2,
			igloocatalogPage17Prev2Button,
			igloocatalogPage17Next3,
			igloocatalogPage17Next3Button,
			igloocatalogPage17Close4,
			igloocatalogPage17Close4Button,
			igloocatalogPage17SecretClipFrame1,
			igloocatalogPage17SecretClipFrame2,
			igloocatalogPage17SecretClipFrame3,
			igloocatalogPage17SecretClipFrame4
		]);

		igloocatalogPage17.visible = false;

		// igloocatalogPage18Art1
		const igloocatalogPage18Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page18Art1");
		igloocatalogPage18Art1.setOrigin(0, 0);

		// igloocatalogPage18Buy1
		const igloocatalogPage18Buy1 = this.add.image(322, 687, "igloocatalog", "igloocatalog/page18Buy1");
		igloocatalogPage18Buy1.setOrigin(0, 0);

		// igloocatalogPage18Buy1Button
		const igloocatalogPage18Buy1Button = this.add.zone(322, 687, 167, 46);
		igloocatalogPage18Buy1Button.setOrigin(0, 0);

		// igloocatalogPage18Art2
		const igloocatalogPage18Art2 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page18Art2");
		igloocatalogPage18Art2.setOrigin(0, 0);

		// igloocatalogPage18Art3
		const igloocatalogPage18Art3 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page18Art3");
		igloocatalogPage18Art3.setOrigin(0, 0);

		// igloocatalogPage18Coins
		const igloocatalogPage18Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage18Prev2
		const igloocatalogPage18Prev2 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page18Prev2");
		igloocatalogPage18Prev2.setOrigin(0, 0);

		// igloocatalogPage18Prev2Button
		const igloocatalogPage18Prev2Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage18Prev2Button.setOrigin(0, 0);

		// igloocatalogPage18Next3
		const igloocatalogPage18Next3 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page18Next3");
		igloocatalogPage18Next3.setOrigin(0, 0);

		// igloocatalogPage18Next3Button
		const igloocatalogPage18Next3Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage18Next3Button.setOrigin(0, 0);

		// igloocatalogPage18Close4
		const igloocatalogPage18Close4 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page18Close4");
		igloocatalogPage18Close4.setOrigin(0, 0);

		// igloocatalogPage18Close4Button
		const igloocatalogPage18Close4Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage18Close4Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame1
		const igloocatalogPage18SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage18SecretClipFrame2Art1
		const igloocatalogPage18SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page18SecretClipFrame2Art1");
		igloocatalogPage18SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Back1Button
		const igloocatalogPage18SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage18SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Art2
		const igloocatalogPage18SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page18SecretClipFrame2Art2");
		igloocatalogPage18SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Buy2
		const igloocatalogPage18SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page18SecretClipFrame2Buy2");
		igloocatalogPage18SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Buy2Button
		const igloocatalogPage18SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage18SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Art3
		const igloocatalogPage18SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page18SecretClipFrame2Art3");
		igloocatalogPage18SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Back3
		const igloocatalogPage18SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page18SecretClipFrame2Back3");
		igloocatalogPage18SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2Back3Button
		const igloocatalogPage18SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage18SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame2
		const igloocatalogPage18SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage18SecretClipFrame2Art1,
			igloocatalogPage18SecretClipFrame2Back1Button,
			igloocatalogPage18SecretClipFrame2Art2,
			igloocatalogPage18SecretClipFrame2Buy2,
			igloocatalogPage18SecretClipFrame2Buy2Button,
			igloocatalogPage18SecretClipFrame2Art3,
			igloocatalogPage18SecretClipFrame2Back3,
			igloocatalogPage18SecretClipFrame2Back3Button
		]);

		// igloocatalogPage18SecretClipFrame3Art1
		const igloocatalogPage18SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page18SecretClipFrame3Art1");
		igloocatalogPage18SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Back1Button
		const igloocatalogPage18SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage18SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Art2
		const igloocatalogPage18SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page18SecretClipFrame3Art2");
		igloocatalogPage18SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Buy2
		const igloocatalogPage18SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page18SecretClipFrame3Buy2");
		igloocatalogPage18SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Buy2Button
		const igloocatalogPage18SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage18SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Art3
		const igloocatalogPage18SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page18SecretClipFrame3Art3");
		igloocatalogPage18SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Back3
		const igloocatalogPage18SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page18SecretClipFrame3Back3");
		igloocatalogPage18SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3Back3Button
		const igloocatalogPage18SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage18SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame3
		const igloocatalogPage18SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage18SecretClipFrame3Art1,
			igloocatalogPage18SecretClipFrame3Back1Button,
			igloocatalogPage18SecretClipFrame3Art2,
			igloocatalogPage18SecretClipFrame3Buy2,
			igloocatalogPage18SecretClipFrame3Buy2Button,
			igloocatalogPage18SecretClipFrame3Art3,
			igloocatalogPage18SecretClipFrame3Back3,
			igloocatalogPage18SecretClipFrame3Back3Button
		]);

		// igloocatalogPage18SecretClipFrame4Art1
		const igloocatalogPage18SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page18SecretClipFrame4Art1");
		igloocatalogPage18SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Back1Button
		const igloocatalogPage18SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage18SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Art2
		const igloocatalogPage18SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page18SecretClipFrame4Art2");
		igloocatalogPage18SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Art3
		const igloocatalogPage18SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page18SecretClipFrame4Art3");
		igloocatalogPage18SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Button2
		const igloocatalogPage18SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page18SecretClipFrame4Button2");
		igloocatalogPage18SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Button2Button
		const igloocatalogPage18SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage18SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Art4
		const igloocatalogPage18SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page18SecretClipFrame4Art4");
		igloocatalogPage18SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Buy3
		const igloocatalogPage18SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page18SecretClipFrame4Buy3");
		igloocatalogPage18SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Buy3Button
		const igloocatalogPage18SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage18SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Art5
		const igloocatalogPage18SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page18SecretClipFrame4Art5");
		igloocatalogPage18SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Back4
		const igloocatalogPage18SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page18SecretClipFrame4Back4");
		igloocatalogPage18SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4Back4Button
		const igloocatalogPage18SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage18SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage18SecretClipFrame4
		const igloocatalogPage18SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage18SecretClipFrame4Art1,
			igloocatalogPage18SecretClipFrame4Back1Button,
			igloocatalogPage18SecretClipFrame4Art2,
			igloocatalogPage18SecretClipFrame4Art3,
			igloocatalogPage18SecretClipFrame4Button2,
			igloocatalogPage18SecretClipFrame4Button2Button,
			igloocatalogPage18SecretClipFrame4Art4,
			igloocatalogPage18SecretClipFrame4Buy3,
			igloocatalogPage18SecretClipFrame4Buy3Button,
			igloocatalogPage18SecretClipFrame4Art5,
			igloocatalogPage18SecretClipFrame4Back4,
			igloocatalogPage18SecretClipFrame4Back4Button
		]);

		// igloocatalogPage18
		const igloocatalogPage18 = this.add.container(0, 0, [
			igloocatalogPage18Art1,
			igloocatalogPage18Buy1,
			igloocatalogPage18Buy1Button,
			igloocatalogPage18Art2,
			igloocatalogPage18Art3,
			igloocatalogPage18Coins,
			igloocatalogPage18Prev2,
			igloocatalogPage18Prev2Button,
			igloocatalogPage18Next3,
			igloocatalogPage18Next3Button,
			igloocatalogPage18Close4,
			igloocatalogPage18Close4Button,
			igloocatalogPage18SecretClipFrame1,
			igloocatalogPage18SecretClipFrame2,
			igloocatalogPage18SecretClipFrame3,
			igloocatalogPage18SecretClipFrame4
		]);

		igloocatalogPage18.visible = false;

		// igloocatalogPage19Art1
		const igloocatalogPage19Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page19Art1");
		igloocatalogPage19Art1.setOrigin(0, 0);

		// igloocatalogPage19Art2
		const igloocatalogPage19Art2 = this.add.image(168, 94, "igloocatalog", "igloocatalog/page19Art2");
		igloocatalogPage19Art2.setOrigin(0, 0);

		// igloocatalogPage19Buy1
		const igloocatalogPage19Buy1 = this.add.image(837, 351, "igloocatalog", "igloocatalog/page19Buy1");
		igloocatalogPage19Buy1.setOrigin(0, 0);

		// igloocatalogPage19Buy1Button
		const igloocatalogPage19Buy1Button = this.add.zone(837, 351, 153, 43);
		igloocatalogPage19Buy1Button.setOrigin(0, 0);

		// igloocatalogPage19Art3
		const igloocatalogPage19Art3 = this.add.image(789, 318, "igloocatalog", "igloocatalog/page19Art3");
		igloocatalogPage19Art3.setOrigin(0, 0);

		// igloocatalogPage19Buy2
		const igloocatalogPage19Buy2 = this.add.image(491, 534, "igloocatalog", "igloocatalog/page19Buy2");
		igloocatalogPage19Buy2.setOrigin(0, 0);

		// igloocatalogPage19Buy2Button
		const igloocatalogPage19Buy2Button = this.add.zone(491, 534, 153, 43);
		igloocatalogPage19Buy2Button.setOrigin(0, 0);

		// igloocatalogPage19Art4
		const igloocatalogPage19Art4 = this.add.image(466, 501, "igloocatalog", "igloocatalog/page19Art4");
		igloocatalogPage19Art4.setOrigin(0, 0);

		// igloocatalogPage19Buy3
		const igloocatalogPage19Buy3 = this.add.image(829, 712, "igloocatalog", "igloocatalog/page19Buy3");
		igloocatalogPage19Buy3.setOrigin(0, 0);

		// igloocatalogPage19Buy3Button
		const igloocatalogPage19Buy3Button = this.add.zone(829, 712, 154, 43);
		igloocatalogPage19Buy3Button.setOrigin(0, 0);

		// igloocatalogPage19Art5
		const igloocatalogPage19Art5 = this.add.image(821, 679, "igloocatalog", "igloocatalog/page19Art5");
		igloocatalogPage19Art5.setOrigin(0, 0);

		// igloocatalogPage19Buy4
		const igloocatalogPage19Buy4 = this.add.image(1127, 717, "igloocatalog", "igloocatalog/page19Buy4");
		igloocatalogPage19Buy4.setOrigin(0, 0);

		// igloocatalogPage19Buy4Button
		const igloocatalogPage19Buy4Button = this.add.zone(1127, 717, 153, 43);
		igloocatalogPage19Buy4Button.setOrigin(0, 0);

		// igloocatalogPage19Art6
		const igloocatalogPage19Art6 = this.add.image(158, 53, "igloocatalog", "igloocatalog/page19Art6");
		igloocatalogPage19Art6.setOrigin(0, 0);

		// igloocatalogPage19Buy5
		const igloocatalogPage19Buy5 = this.add.image(1133, 352, "igloocatalog", "igloocatalog/page19Buy5");
		igloocatalogPage19Buy5.setOrigin(0, 0);

		// igloocatalogPage19Buy5Button
		const igloocatalogPage19Buy5Button = this.add.zone(1133, 352, 153, 43);
		igloocatalogPage19Buy5Button.setOrigin(0, 0);

		// igloocatalogPage19Art7
		const igloocatalogPage19Art7 = this.add.image(1095, 109, "igloocatalog", "igloocatalog/page19Art7");
		igloocatalogPage19Art7.setOrigin(0, 0);

		// igloocatalogPage19Art8
		const igloocatalogPage19Art8 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page19Art8");
		igloocatalogPage19Art8.setOrigin(0, 0);

		// igloocatalogPage19Art9
		const igloocatalogPage19Art9 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page19Art9");
		igloocatalogPage19Art9.setOrigin(0, 0);

		// igloocatalogPage19Coins
		const igloocatalogPage19Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage19Prev6
		const igloocatalogPage19Prev6 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page19Prev6");
		igloocatalogPage19Prev6.setOrigin(0, 0);

		// igloocatalogPage19Prev6Button
		const igloocatalogPage19Prev6Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage19Prev6Button.setOrigin(0, 0);

		// igloocatalogPage19Next7
		const igloocatalogPage19Next7 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page19Next7");
		igloocatalogPage19Next7.setOrigin(0, 0);

		// igloocatalogPage19Next7Button
		const igloocatalogPage19Next7Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage19Next7Button.setOrigin(0, 0);

		// igloocatalogPage19Close8
		const igloocatalogPage19Close8 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page19Close8");
		igloocatalogPage19Close8.setOrigin(0, 0);

		// igloocatalogPage19Close8Button
		const igloocatalogPage19Close8Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage19Close8Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame1
		const igloocatalogPage19SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage19SecretClipFrame2Art1
		const igloocatalogPage19SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page19SecretClipFrame2Art1");
		igloocatalogPage19SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Back1Button
		const igloocatalogPage19SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage19SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Art2
		const igloocatalogPage19SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page19SecretClipFrame2Art2");
		igloocatalogPage19SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Buy2
		const igloocatalogPage19SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page19SecretClipFrame2Buy2");
		igloocatalogPage19SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Buy2Button
		const igloocatalogPage19SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage19SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Art3
		const igloocatalogPage19SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page19SecretClipFrame2Art3");
		igloocatalogPage19SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Back3
		const igloocatalogPage19SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page19SecretClipFrame2Back3");
		igloocatalogPage19SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2Back3Button
		const igloocatalogPage19SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage19SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame2
		const igloocatalogPage19SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage19SecretClipFrame2Art1,
			igloocatalogPage19SecretClipFrame2Back1Button,
			igloocatalogPage19SecretClipFrame2Art2,
			igloocatalogPage19SecretClipFrame2Buy2,
			igloocatalogPage19SecretClipFrame2Buy2Button,
			igloocatalogPage19SecretClipFrame2Art3,
			igloocatalogPage19SecretClipFrame2Back3,
			igloocatalogPage19SecretClipFrame2Back3Button
		]);

		// igloocatalogPage19SecretClipFrame3Art1
		const igloocatalogPage19SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page19SecretClipFrame3Art1");
		igloocatalogPage19SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Back1Button
		const igloocatalogPage19SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage19SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Art2
		const igloocatalogPage19SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page19SecretClipFrame3Art2");
		igloocatalogPage19SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Buy2
		const igloocatalogPage19SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page19SecretClipFrame3Buy2");
		igloocatalogPage19SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Buy2Button
		const igloocatalogPage19SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage19SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Art3
		const igloocatalogPage19SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page19SecretClipFrame3Art3");
		igloocatalogPage19SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Back3
		const igloocatalogPage19SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page19SecretClipFrame3Back3");
		igloocatalogPage19SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3Back3Button
		const igloocatalogPage19SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage19SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame3
		const igloocatalogPage19SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage19SecretClipFrame3Art1,
			igloocatalogPage19SecretClipFrame3Back1Button,
			igloocatalogPage19SecretClipFrame3Art2,
			igloocatalogPage19SecretClipFrame3Buy2,
			igloocatalogPage19SecretClipFrame3Buy2Button,
			igloocatalogPage19SecretClipFrame3Art3,
			igloocatalogPage19SecretClipFrame3Back3,
			igloocatalogPage19SecretClipFrame3Back3Button
		]);

		// igloocatalogPage19SecretClipFrame4Art1
		const igloocatalogPage19SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page19SecretClipFrame4Art1");
		igloocatalogPage19SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Back1Button
		const igloocatalogPage19SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage19SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Art2
		const igloocatalogPage19SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page19SecretClipFrame4Art2");
		igloocatalogPage19SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Art3
		const igloocatalogPage19SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page19SecretClipFrame4Art3");
		igloocatalogPage19SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Button2
		const igloocatalogPage19SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page19SecretClipFrame4Button2");
		igloocatalogPage19SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Button2Button
		const igloocatalogPage19SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage19SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Art4
		const igloocatalogPage19SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page19SecretClipFrame4Art4");
		igloocatalogPage19SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Buy3
		const igloocatalogPage19SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page19SecretClipFrame4Buy3");
		igloocatalogPage19SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Buy3Button
		const igloocatalogPage19SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage19SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Art5
		const igloocatalogPage19SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page19SecretClipFrame4Art5");
		igloocatalogPage19SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Back4
		const igloocatalogPage19SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page19SecretClipFrame4Back4");
		igloocatalogPage19SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4Back4Button
		const igloocatalogPage19SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage19SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage19SecretClipFrame4
		const igloocatalogPage19SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage19SecretClipFrame4Art1,
			igloocatalogPage19SecretClipFrame4Back1Button,
			igloocatalogPage19SecretClipFrame4Art2,
			igloocatalogPage19SecretClipFrame4Art3,
			igloocatalogPage19SecretClipFrame4Button2,
			igloocatalogPage19SecretClipFrame4Button2Button,
			igloocatalogPage19SecretClipFrame4Art4,
			igloocatalogPage19SecretClipFrame4Buy3,
			igloocatalogPage19SecretClipFrame4Buy3Button,
			igloocatalogPage19SecretClipFrame4Art5,
			igloocatalogPage19SecretClipFrame4Back4,
			igloocatalogPage19SecretClipFrame4Back4Button
		]);

		// igloocatalogPage19
		const igloocatalogPage19 = this.add.container(0, 0, [
			igloocatalogPage19Art1,
			igloocatalogPage19Art2,
			igloocatalogPage19Buy1,
			igloocatalogPage19Buy1Button,
			igloocatalogPage19Art3,
			igloocatalogPage19Buy2,
			igloocatalogPage19Buy2Button,
			igloocatalogPage19Art4,
			igloocatalogPage19Buy3,
			igloocatalogPage19Buy3Button,
			igloocatalogPage19Art5,
			igloocatalogPage19Buy4,
			igloocatalogPage19Buy4Button,
			igloocatalogPage19Art6,
			igloocatalogPage19Buy5,
			igloocatalogPage19Buy5Button,
			igloocatalogPage19Art7,
			igloocatalogPage19Art8,
			igloocatalogPage19Art9,
			igloocatalogPage19Coins,
			igloocatalogPage19Prev6,
			igloocatalogPage19Prev6Button,
			igloocatalogPage19Next7,
			igloocatalogPage19Next7Button,
			igloocatalogPage19Close8,
			igloocatalogPage19Close8Button,
			igloocatalogPage19SecretClipFrame1,
			igloocatalogPage19SecretClipFrame2,
			igloocatalogPage19SecretClipFrame3,
			igloocatalogPage19SecretClipFrame4
		]);

		igloocatalogPage19.visible = false;

		// igloocatalogPage20Art1
		const igloocatalogPage20Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page20Art1");
		igloocatalogPage20Art1.setOrigin(0, 0);

		// igloocatalogPage20Art2
		const igloocatalogPage20Art2 = this.add.image(169, 90, "igloocatalog", "igloocatalog/page20Art2");
		igloocatalogPage20Art2.setOrigin(0, 0);

		// igloocatalogPage20Buy1
		const igloocatalogPage20Buy1 = this.add.image(1135, 698, "igloocatalog", "igloocatalog/page20Buy1");
		igloocatalogPage20Buy1.setOrigin(0, 0);

		// igloocatalogPage20Buy1Button
		const igloocatalogPage20Buy1Button = this.add.zone(1135, 698, 154, 43);
		igloocatalogPage20Buy1Button.setOrigin(0, 0);

		// igloocatalogPage20Art3
		const igloocatalogPage20Art3 = this.add.image(1159, 664, "igloocatalog", "igloocatalog/page20Art3");
		igloocatalogPage20Art3.setOrigin(0, 0);

		// igloocatalogPage20Buy2
		const igloocatalogPage20Buy2 = this.add.image(837, 698, "igloocatalog", "igloocatalog/page20Buy2");
		igloocatalogPage20Buy2.setOrigin(0, 0);

		// igloocatalogPage20Buy2Button
		const igloocatalogPage20Buy2Button = this.add.zone(837, 698, 154, 43);
		igloocatalogPage20Buy2Button.setOrigin(0, 0);

		// igloocatalogPage20Art4
		const igloocatalogPage20Art4 = this.add.image(828, 664, "igloocatalog", "igloocatalog/page20Art4");
		igloocatalogPage20Art4.setOrigin(0, 0);

		// igloocatalogPage20Buy3
		const igloocatalogPage20Buy3 = this.add.image(1137, 362, "igloocatalog", "igloocatalog/page20Buy3");
		igloocatalogPage20Buy3.setOrigin(0, 0);

		// igloocatalogPage20Buy3Button
		const igloocatalogPage20Buy3Button = this.add.zone(1137, 362, 154, 44);
		igloocatalogPage20Buy3Button.setOrigin(0, 0);

		// igloocatalogPage20Art5
		const igloocatalogPage20Art5 = this.add.image(887, 66, "igloocatalog", "igloocatalog/page20Art5");
		igloocatalogPage20Art5.setOrigin(0, 0);

		// igloocatalogPage20Buy4
		const igloocatalogPage20Buy4 = this.add.image(843, 362, "igloocatalog", "igloocatalog/page20Buy4");
		igloocatalogPage20Buy4.setOrigin(0, 0);

		// igloocatalogPage20Buy4Button
		const igloocatalogPage20Buy4Button = this.add.zone(843, 362, 154, 44);
		igloocatalogPage20Buy4Button.setOrigin(0, 0);

		// igloocatalogPage20Art6
		const igloocatalogPage20Art6 = this.add.image(793, 326, "igloocatalog", "igloocatalog/page20Art6");
		igloocatalogPage20Art6.setOrigin(0, 0);

		// igloocatalogPage20Buy5
		const igloocatalogPage20Buy5 = this.add.image(498, 188, "igloocatalog", "igloocatalog/page20Buy5");
		igloocatalogPage20Buy5.setOrigin(0, 0);

		// igloocatalogPage20Buy5Button
		const igloocatalogPage20Buy5Button = this.add.zone(498, 188, 154, 43);
		igloocatalogPage20Buy5Button.setOrigin(0, 0);

		// igloocatalogPage20Art7
		const igloocatalogPage20Art7 = this.add.image(193, 149, "igloocatalog", "igloocatalog/page20Art7");
		igloocatalogPage20Art7.setOrigin(0, 0);

		// igloocatalogPage20Buy6
		const igloocatalogPage20Buy6 = this.add.image(489, 537, "igloocatalog", "igloocatalog/page20Buy6");
		igloocatalogPage20Buy6.setOrigin(0, 0);

		// igloocatalogPage20Buy6Button
		const igloocatalogPage20Buy6Button = this.add.zone(489, 537, 154, 43);
		igloocatalogPage20Buy6Button.setOrigin(0, 0);

		// igloocatalogPage20Art8
		const igloocatalogPage20Art8 = this.add.image(226, 70, "igloocatalog", "igloocatalog/page20Art8");
		igloocatalogPage20Art8.setOrigin(0, 0);

		// igloocatalogPage20Art9
		const igloocatalogPage20Art9 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page20Art9");
		igloocatalogPage20Art9.setOrigin(0, 0);

		// igloocatalogPage20Art10
		const igloocatalogPage20Art10 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page20Art10");
		igloocatalogPage20Art10.setOrigin(0, 0);

		// igloocatalogPage20Coins
		const igloocatalogPage20Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage20Prev7
		const igloocatalogPage20Prev7 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page20Prev7");
		igloocatalogPage20Prev7.setOrigin(0, 0);

		// igloocatalogPage20Prev7Button
		const igloocatalogPage20Prev7Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage20Prev7Button.setOrigin(0, 0);

		// igloocatalogPage20Next8
		const igloocatalogPage20Next8 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page20Next8");
		igloocatalogPage20Next8.setOrigin(0, 0);

		// igloocatalogPage20Next8Button
		const igloocatalogPage20Next8Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage20Next8Button.setOrigin(0, 0);

		// igloocatalogPage20Close9
		const igloocatalogPage20Close9 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page20Close9");
		igloocatalogPage20Close9.setOrigin(0, 0);

		// igloocatalogPage20Close9Button
		const igloocatalogPage20Close9Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage20Close9Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame1
		const igloocatalogPage20SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage20SecretClipFrame2Art1
		const igloocatalogPage20SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page20SecretClipFrame2Art1");
		igloocatalogPage20SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Back1Button
		const igloocatalogPage20SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage20SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Art2
		const igloocatalogPage20SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page20SecretClipFrame2Art2");
		igloocatalogPage20SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Buy2
		const igloocatalogPage20SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page20SecretClipFrame2Buy2");
		igloocatalogPage20SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Buy2Button
		const igloocatalogPage20SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage20SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Art3
		const igloocatalogPage20SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page20SecretClipFrame2Art3");
		igloocatalogPage20SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Back3
		const igloocatalogPage20SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page20SecretClipFrame2Back3");
		igloocatalogPage20SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2Back3Button
		const igloocatalogPage20SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage20SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame2
		const igloocatalogPage20SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage20SecretClipFrame2Art1,
			igloocatalogPage20SecretClipFrame2Back1Button,
			igloocatalogPage20SecretClipFrame2Art2,
			igloocatalogPage20SecretClipFrame2Buy2,
			igloocatalogPage20SecretClipFrame2Buy2Button,
			igloocatalogPage20SecretClipFrame2Art3,
			igloocatalogPage20SecretClipFrame2Back3,
			igloocatalogPage20SecretClipFrame2Back3Button
		]);

		// igloocatalogPage20SecretClipFrame3Art1
		const igloocatalogPage20SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page20SecretClipFrame3Art1");
		igloocatalogPage20SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Back1Button
		const igloocatalogPage20SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage20SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Art2
		const igloocatalogPage20SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page20SecretClipFrame3Art2");
		igloocatalogPage20SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Buy2
		const igloocatalogPage20SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page20SecretClipFrame3Buy2");
		igloocatalogPage20SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Buy2Button
		const igloocatalogPage20SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage20SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Art3
		const igloocatalogPage20SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page20SecretClipFrame3Art3");
		igloocatalogPage20SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Back3
		const igloocatalogPage20SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page20SecretClipFrame3Back3");
		igloocatalogPage20SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3Back3Button
		const igloocatalogPage20SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage20SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame3
		const igloocatalogPage20SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage20SecretClipFrame3Art1,
			igloocatalogPage20SecretClipFrame3Back1Button,
			igloocatalogPage20SecretClipFrame3Art2,
			igloocatalogPage20SecretClipFrame3Buy2,
			igloocatalogPage20SecretClipFrame3Buy2Button,
			igloocatalogPage20SecretClipFrame3Art3,
			igloocatalogPage20SecretClipFrame3Back3,
			igloocatalogPage20SecretClipFrame3Back3Button
		]);

		// igloocatalogPage20SecretClipFrame4Art1
		const igloocatalogPage20SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page20SecretClipFrame4Art1");
		igloocatalogPage20SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Back1Button
		const igloocatalogPage20SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage20SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Art2
		const igloocatalogPage20SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page20SecretClipFrame4Art2");
		igloocatalogPage20SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Art3
		const igloocatalogPage20SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page20SecretClipFrame4Art3");
		igloocatalogPage20SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Button2
		const igloocatalogPage20SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page20SecretClipFrame4Button2");
		igloocatalogPage20SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Button2Button
		const igloocatalogPage20SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage20SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Art4
		const igloocatalogPage20SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page20SecretClipFrame4Art4");
		igloocatalogPage20SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Buy3
		const igloocatalogPage20SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page20SecretClipFrame4Buy3");
		igloocatalogPage20SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Buy3Button
		const igloocatalogPage20SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage20SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Art5
		const igloocatalogPage20SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page20SecretClipFrame4Art5");
		igloocatalogPage20SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Back4
		const igloocatalogPage20SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page20SecretClipFrame4Back4");
		igloocatalogPage20SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4Back4Button
		const igloocatalogPage20SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage20SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage20SecretClipFrame4
		const igloocatalogPage20SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage20SecretClipFrame4Art1,
			igloocatalogPage20SecretClipFrame4Back1Button,
			igloocatalogPage20SecretClipFrame4Art2,
			igloocatalogPage20SecretClipFrame4Art3,
			igloocatalogPage20SecretClipFrame4Button2,
			igloocatalogPage20SecretClipFrame4Button2Button,
			igloocatalogPage20SecretClipFrame4Art4,
			igloocatalogPage20SecretClipFrame4Buy3,
			igloocatalogPage20SecretClipFrame4Buy3Button,
			igloocatalogPage20SecretClipFrame4Art5,
			igloocatalogPage20SecretClipFrame4Back4,
			igloocatalogPage20SecretClipFrame4Back4Button
		]);

		// igloocatalogPage20
		const igloocatalogPage20 = this.add.container(0, 0, [
			igloocatalogPage20Art1,
			igloocatalogPage20Art2,
			igloocatalogPage20Buy1,
			igloocatalogPage20Buy1Button,
			igloocatalogPage20Art3,
			igloocatalogPage20Buy2,
			igloocatalogPage20Buy2Button,
			igloocatalogPage20Art4,
			igloocatalogPage20Buy3,
			igloocatalogPage20Buy3Button,
			igloocatalogPage20Art5,
			igloocatalogPage20Buy4,
			igloocatalogPage20Buy4Button,
			igloocatalogPage20Art6,
			igloocatalogPage20Buy5,
			igloocatalogPage20Buy5Button,
			igloocatalogPage20Art7,
			igloocatalogPage20Buy6,
			igloocatalogPage20Buy6Button,
			igloocatalogPage20Art8,
			igloocatalogPage20Art9,
			igloocatalogPage20Art10,
			igloocatalogPage20Coins,
			igloocatalogPage20Prev7,
			igloocatalogPage20Prev7Button,
			igloocatalogPage20Next8,
			igloocatalogPage20Next8Button,
			igloocatalogPage20Close9,
			igloocatalogPage20Close9Button,
			igloocatalogPage20SecretClipFrame1,
			igloocatalogPage20SecretClipFrame2,
			igloocatalogPage20SecretClipFrame3,
			igloocatalogPage20SecretClipFrame4
		]);

		igloocatalogPage20.visible = false;

		// igloocatalogPage21Art1
		const igloocatalogPage21Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page21Art1");
		igloocatalogPage21Art1.setOrigin(0, 0);

		// igloocatalogPage21Art2
		const igloocatalogPage21Art2 = this.add.image(165, 100, "igloocatalog", "igloocatalog/page21Art2");
		igloocatalogPage21Art2.setOrigin(0, 0);

		// igloocatalogPage21Buy1
		const igloocatalogPage21Buy1 = this.add.image(376, 649, "igloocatalog", "igloocatalog/page21Buy1");
		igloocatalogPage21Buy1.setOrigin(0, 0);

		// igloocatalogPage21Buy1Button
		const igloocatalogPage21Buy1Button = this.add.zone(376, 649, 154, 43);
		igloocatalogPage21Buy1Button.setOrigin(0, 0);

		// igloocatalogPage21Art3
		const igloocatalogPage21Art3 = this.add.image(436, 661, "igloocatalog", "igloocatalog/page21Art3");
		igloocatalogPage21Art3.setOrigin(0, 0);

		// igloocatalogPage21Buy2
		const igloocatalogPage21Buy2 = this.add.image(1118, 281, "igloocatalog", "igloocatalog/page21Buy2");
		igloocatalogPage21Buy2.setOrigin(0, 0);

		// igloocatalogPage21Buy2Button
		const igloocatalogPage21Buy2Button = this.add.zone(1118, 281, 154, 43);
		igloocatalogPage21Buy2Button.setOrigin(0, 0);

		// igloocatalogPage21Art4
		const igloocatalogPage21Art4 = this.add.image(1178, 293, "igloocatalog", "igloocatalog/page21Art4");
		igloocatalogPage21Art4.setOrigin(0, 0);

		// igloocatalogPage21Buy3
		const igloocatalogPage21Buy3 = this.add.image(1154, 527, "igloocatalog", "igloocatalog/page21Buy3");
		igloocatalogPage21Buy3.setOrigin(0, 0);

		// igloocatalogPage21Buy3Button
		const igloocatalogPage21Buy3Button = this.add.zone(1154, 527, 154, 43);
		igloocatalogPage21Buy3Button.setOrigin(0, 0);

		// igloocatalogPage21Art5
		const igloocatalogPage21Art5 = this.add.image(1214, 539, "igloocatalog", "igloocatalog/page21Art5");
		igloocatalogPage21Art5.setOrigin(0, 0);

		// igloocatalogPage21Buy4
		const igloocatalogPage21Buy4 = this.add.image(1150, 703, "igloocatalog", "igloocatalog/page21Buy4");
		igloocatalogPage21Buy4.setOrigin(0, 0);

		// igloocatalogPage21Buy4Button
		const igloocatalogPage21Buy4Button = this.add.zone(1150, 703, 154, 43);
		igloocatalogPage21Buy4Button.setOrigin(0, 0);

		// igloocatalogPage21Art6
		const igloocatalogPage21Art6 = this.add.image(1210, 715, "igloocatalog", "igloocatalog/page21Art6");
		igloocatalogPage21Art6.setOrigin(0, 0);

		// igloocatalogPage21Art7
		const igloocatalogPage21Art7 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page21Art7");
		igloocatalogPage21Art7.setOrigin(0, 0);

		// igloocatalogPage21Art8
		const igloocatalogPage21Art8 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page21Art8");
		igloocatalogPage21Art8.setOrigin(0, 0);

		// igloocatalogPage21Coins
		const igloocatalogPage21Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage21Prev5
		const igloocatalogPage21Prev5 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page21Prev5");
		igloocatalogPage21Prev5.setOrigin(0, 0);

		// igloocatalogPage21Prev5Button
		const igloocatalogPage21Prev5Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage21Prev5Button.setOrigin(0, 0);

		// igloocatalogPage21Next6
		const igloocatalogPage21Next6 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page21Next6");
		igloocatalogPage21Next6.setOrigin(0, 0);

		// igloocatalogPage21Next6Button
		const igloocatalogPage21Next6Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage21Next6Button.setOrigin(0, 0);

		// igloocatalogPage21Close7
		const igloocatalogPage21Close7 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page21Close7");
		igloocatalogPage21Close7.setOrigin(0, 0);

		// igloocatalogPage21Close7Button
		const igloocatalogPage21Close7Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage21Close7Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame1
		const igloocatalogPage21SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage21SecretClipFrame2Art1
		const igloocatalogPage21SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page21SecretClipFrame2Art1");
		igloocatalogPage21SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Back1Button
		const igloocatalogPage21SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage21SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Art2
		const igloocatalogPage21SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page21SecretClipFrame2Art2");
		igloocatalogPage21SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Buy2
		const igloocatalogPage21SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page21SecretClipFrame2Buy2");
		igloocatalogPage21SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Buy2Button
		const igloocatalogPage21SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage21SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Art3
		const igloocatalogPage21SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page21SecretClipFrame2Art3");
		igloocatalogPage21SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Back3
		const igloocatalogPage21SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page21SecretClipFrame2Back3");
		igloocatalogPage21SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2Back3Button
		const igloocatalogPage21SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage21SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame2
		const igloocatalogPage21SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage21SecretClipFrame2Art1,
			igloocatalogPage21SecretClipFrame2Back1Button,
			igloocatalogPage21SecretClipFrame2Art2,
			igloocatalogPage21SecretClipFrame2Buy2,
			igloocatalogPage21SecretClipFrame2Buy2Button,
			igloocatalogPage21SecretClipFrame2Art3,
			igloocatalogPage21SecretClipFrame2Back3,
			igloocatalogPage21SecretClipFrame2Back3Button
		]);

		// igloocatalogPage21SecretClipFrame3Art1
		const igloocatalogPage21SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page21SecretClipFrame3Art1");
		igloocatalogPage21SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Back1Button
		const igloocatalogPage21SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage21SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Art2
		const igloocatalogPage21SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page21SecretClipFrame3Art2");
		igloocatalogPage21SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Buy2
		const igloocatalogPage21SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page21SecretClipFrame3Buy2");
		igloocatalogPage21SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Buy2Button
		const igloocatalogPage21SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage21SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Art3
		const igloocatalogPage21SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page21SecretClipFrame3Art3");
		igloocatalogPage21SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Back3
		const igloocatalogPage21SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page21SecretClipFrame3Back3");
		igloocatalogPage21SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3Back3Button
		const igloocatalogPage21SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage21SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame3
		const igloocatalogPage21SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage21SecretClipFrame3Art1,
			igloocatalogPage21SecretClipFrame3Back1Button,
			igloocatalogPage21SecretClipFrame3Art2,
			igloocatalogPage21SecretClipFrame3Buy2,
			igloocatalogPage21SecretClipFrame3Buy2Button,
			igloocatalogPage21SecretClipFrame3Art3,
			igloocatalogPage21SecretClipFrame3Back3,
			igloocatalogPage21SecretClipFrame3Back3Button
		]);

		// igloocatalogPage21SecretClipFrame4Art1
		const igloocatalogPage21SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page21SecretClipFrame4Art1");
		igloocatalogPage21SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Back1Button
		const igloocatalogPage21SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage21SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Art2
		const igloocatalogPage21SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page21SecretClipFrame4Art2");
		igloocatalogPage21SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Art3
		const igloocatalogPage21SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page21SecretClipFrame4Art3");
		igloocatalogPage21SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Button2
		const igloocatalogPage21SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page21SecretClipFrame4Button2");
		igloocatalogPage21SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Button2Button
		const igloocatalogPage21SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage21SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Art4
		const igloocatalogPage21SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page21SecretClipFrame4Art4");
		igloocatalogPage21SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Buy3
		const igloocatalogPage21SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page21SecretClipFrame4Buy3");
		igloocatalogPage21SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Buy3Button
		const igloocatalogPage21SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage21SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Art5
		const igloocatalogPage21SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page21SecretClipFrame4Art5");
		igloocatalogPage21SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Back4
		const igloocatalogPage21SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page21SecretClipFrame4Back4");
		igloocatalogPage21SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4Back4Button
		const igloocatalogPage21SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage21SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage21SecretClipFrame4
		const igloocatalogPage21SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage21SecretClipFrame4Art1,
			igloocatalogPage21SecretClipFrame4Back1Button,
			igloocatalogPage21SecretClipFrame4Art2,
			igloocatalogPage21SecretClipFrame4Art3,
			igloocatalogPage21SecretClipFrame4Button2,
			igloocatalogPage21SecretClipFrame4Button2Button,
			igloocatalogPage21SecretClipFrame4Art4,
			igloocatalogPage21SecretClipFrame4Buy3,
			igloocatalogPage21SecretClipFrame4Buy3Button,
			igloocatalogPage21SecretClipFrame4Art5,
			igloocatalogPage21SecretClipFrame4Back4,
			igloocatalogPage21SecretClipFrame4Back4Button
		]);

		// igloocatalogPage21
		const igloocatalogPage21 = this.add.container(0, 0, [
			igloocatalogPage21Art1,
			igloocatalogPage21Art2,
			igloocatalogPage21Buy1,
			igloocatalogPage21Buy1Button,
			igloocatalogPage21Art3,
			igloocatalogPage21Buy2,
			igloocatalogPage21Buy2Button,
			igloocatalogPage21Art4,
			igloocatalogPage21Buy3,
			igloocatalogPage21Buy3Button,
			igloocatalogPage21Art5,
			igloocatalogPage21Buy4,
			igloocatalogPage21Buy4Button,
			igloocatalogPage21Art6,
			igloocatalogPage21Art7,
			igloocatalogPage21Art8,
			igloocatalogPage21Coins,
			igloocatalogPage21Prev5,
			igloocatalogPage21Prev5Button,
			igloocatalogPage21Next6,
			igloocatalogPage21Next6Button,
			igloocatalogPage21Close7,
			igloocatalogPage21Close7Button,
			igloocatalogPage21SecretClipFrame1,
			igloocatalogPage21SecretClipFrame2,
			igloocatalogPage21SecretClipFrame3,
			igloocatalogPage21SecretClipFrame4
		]);

		igloocatalogPage21.visible = false;

		// igloocatalogPage22Art1
		const igloocatalogPage22Art1 = this.add.image(140, 40, "igloocatalog", "igloocatalog/page22Art1");
		igloocatalogPage22Art1.setOrigin(0, 0);

		// igloocatalogPage22Art2
		const igloocatalogPage22Art2 = this.add.image(163, 94, "igloocatalog", "igloocatalog/page22Art2");
		igloocatalogPage22Art2.setOrigin(0, 0);

		// igloocatalogPage22Buy1
		const igloocatalogPage22Buy1 = this.add.image(220, 344, "igloocatalog", "igloocatalog/page22Buy1");
		igloocatalogPage22Buy1.setOrigin(0, 0);

		// igloocatalogPage22Buy1Button
		const igloocatalogPage22Buy1Button = this.add.zone(220, 344, 154, 44);
		igloocatalogPage22Buy1Button.setOrigin(0, 0);

		// igloocatalogPage22Art3
		const igloocatalogPage22Art3 = this.add.image(282, 357, "igloocatalog", "igloocatalog/page22Art3");
		igloocatalogPage22Art3.setOrigin(0, 0);

		// igloocatalogPage22Buy2
		const igloocatalogPage22Buy2 = this.add.image(520, 344, "igloocatalog", "igloocatalog/page22Buy2");
		igloocatalogPage22Buy2.setOrigin(0, 0);

		// igloocatalogPage22Buy2Button
		const igloocatalogPage22Buy2Button = this.add.zone(520, 344, 154, 44);
		igloocatalogPage22Buy2Button.setOrigin(0, 0);

		// igloocatalogPage22Art4
		const igloocatalogPage22Art4 = this.add.image(582, 357, "igloocatalog", "igloocatalog/page22Art4");
		igloocatalogPage22Art4.setOrigin(0, 0);

		// igloocatalogPage22Buy3
		const igloocatalogPage22Buy3 = this.add.image(520, 690, "igloocatalog", "igloocatalog/page22Buy3");
		igloocatalogPage22Buy3.setOrigin(0, 0);

		// igloocatalogPage22Buy3Button
		const igloocatalogPage22Buy3Button = this.add.zone(520, 690, 154, 43);
		igloocatalogPage22Buy3Button.setOrigin(0, 0);

		// igloocatalogPage22Art5
		const igloocatalogPage22Art5 = this.add.image(589, 703, "igloocatalog", "igloocatalog/page22Art5");
		igloocatalogPage22Art5.setOrigin(0, 0);

		// igloocatalogPage22Buy4
		const igloocatalogPage22Buy4 = this.add.image(218, 690, "igloocatalog", "igloocatalog/page22Buy4");
		igloocatalogPage22Buy4.setOrigin(0, 0);

		// igloocatalogPage22Buy4Button
		const igloocatalogPage22Buy4Button = this.add.zone(218, 690, 154, 43);
		igloocatalogPage22Buy4Button.setOrigin(0, 0);

		// igloocatalogPage22Art6
		const igloocatalogPage22Art6 = this.add.image(280, 703, "igloocatalog", "igloocatalog/page22Art6");
		igloocatalogPage22Art6.setOrigin(0, 0);

		// igloocatalogPage22Buy5
		const igloocatalogPage22Buy5 = this.add.image(1148, 184, "igloocatalog", "igloocatalog/page22Buy5");
		igloocatalogPage22Buy5.setOrigin(0, 0);

		// igloocatalogPage22Buy5Button
		const igloocatalogPage22Buy5Button = this.add.zone(1148, 184, 154, 44);
		igloocatalogPage22Buy5Button.setOrigin(0, 0);

		// igloocatalogPage22Art7
		const igloocatalogPage22Art7 = this.add.image(1210, 197, "igloocatalog", "igloocatalog/page22Art7");
		igloocatalogPage22Art7.setOrigin(0, 0);

		// igloocatalogPage22Buy6
		const igloocatalogPage22Buy6 = this.add.image(840, 690, "igloocatalog", "igloocatalog/page22Buy6");
		igloocatalogPage22Buy6.setOrigin(0, 0);

		// igloocatalogPage22Buy6Button
		const igloocatalogPage22Buy6Button = this.add.zone(840, 690, 154, 43);
		igloocatalogPage22Buy6Button.setOrigin(0, 0);

		// igloocatalogPage22Art8
		const igloocatalogPage22Art8 = this.add.image(904, 703, "igloocatalog", "igloocatalog/page22Art8");
		igloocatalogPage22Art8.setOrigin(0, 0);

		// igloocatalogPage22Buy7
		const igloocatalogPage22Buy7 = this.add.image(1144, 686, "igloocatalog", "igloocatalog/page22Buy7");
		igloocatalogPage22Buy7.setOrigin(0, 0);

		// igloocatalogPage22Buy7Button
		const igloocatalogPage22Buy7Button = this.add.zone(1144, 686, 154, 43);
		igloocatalogPage22Buy7Button.setOrigin(0, 0);

		// igloocatalogPage22Art9
		const igloocatalogPage22Art9 = this.add.image(1205, 698, "igloocatalog", "igloocatalog/page22Art9");
		igloocatalogPage22Art9.setOrigin(0, 0);

		// igloocatalogPage22Art10
		const igloocatalogPage22Art10 = this.add.image(141, 46, "igloocatalog", "igloocatalog/page22Art10");
		igloocatalogPage22Art10.setOrigin(0, 0);

		// igloocatalogPage22Art11
		const igloocatalogPage22Art11 = this.add.image(770, 797, "igloocatalog", "igloocatalog/page22Art11");
		igloocatalogPage22Art11.setOrigin(0, 0);

		// igloocatalogPage22Coins
		const igloocatalogPage22Coins = this.add.text(784.3, 824.2, "Your Coins:\n" + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "26px",
			color: "#312412",
			align: "center",
			fixedWidth: 173.9
		});

		// igloocatalogPage22Prev8
		const igloocatalogPage22Prev8 = this.add.image(136, 586, "igloocatalog", "igloocatalog/page22Prev8");
		igloocatalogPage22Prev8.setOrigin(0, 0);

		// igloocatalogPage22Prev8Button
		const igloocatalogPage22Prev8Button = this.add.zone(136, 586, 121, 225);
		igloocatalogPage22Prev8Button.setOrigin(0, 0);

		// igloocatalogPage22Next9
		const igloocatalogPage22Next9 = this.add.image(1282, 587, "igloocatalog", "igloocatalog/page22Next9");
		igloocatalogPage22Next9.setOrigin(0, 0);

		// igloocatalogPage22Next9Button
		const igloocatalogPage22Next9Button = this.add.zone(1262, 587, 123, 223);
		igloocatalogPage22Next9Button.setOrigin(0, 0);

		// igloocatalogPage22Close10
		const igloocatalogPage22Close10 = this.add.image(1348, 24, "igloocatalog", "igloocatalog/page22Close10");
		igloocatalogPage22Close10.setOrigin(0, 0);

		// igloocatalogPage22Close10Button
		const igloocatalogPage22Close10Button = this.add.zone(1348, 24, 46, 47);
		igloocatalogPage22Close10Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame1
		const igloocatalogPage22SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage22SecretClipFrame2Art1
		const igloocatalogPage22SecretClipFrame2Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page22SecretClipFrame2Art1");
		igloocatalogPage22SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Back1Button
		const igloocatalogPage22SecretClipFrame2Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage22SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Art2
		const igloocatalogPage22SecretClipFrame2Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page22SecretClipFrame2Art2");
		igloocatalogPage22SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Buy2
		const igloocatalogPage22SecretClipFrame2Buy2 = this.add.image(798, 575, "igloocatalog", "igloocatalog/page22SecretClipFrame2Buy2");
		igloocatalogPage22SecretClipFrame2Buy2.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Buy2Button
		const igloocatalogPage22SecretClipFrame2Buy2Button = this.add.zone(798, 575, 154, 43);
		igloocatalogPage22SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Art3
		const igloocatalogPage22SecretClipFrame2Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page22SecretClipFrame2Art3");
		igloocatalogPage22SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Back3
		const igloocatalogPage22SecretClipFrame2Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page22SecretClipFrame2Back3");
		igloocatalogPage22SecretClipFrame2Back3.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2Back3Button
		const igloocatalogPage22SecretClipFrame2Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage22SecretClipFrame2Back3Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame2
		const igloocatalogPage22SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage22SecretClipFrame2Art1,
			igloocatalogPage22SecretClipFrame2Back1Button,
			igloocatalogPage22SecretClipFrame2Art2,
			igloocatalogPage22SecretClipFrame2Buy2,
			igloocatalogPage22SecretClipFrame2Buy2Button,
			igloocatalogPage22SecretClipFrame2Art3,
			igloocatalogPage22SecretClipFrame2Back3,
			igloocatalogPage22SecretClipFrame2Back3Button
		]);

		// igloocatalogPage22SecretClipFrame3Art1
		const igloocatalogPage22SecretClipFrame3Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page22SecretClipFrame3Art1");
		igloocatalogPage22SecretClipFrame3Art1.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Back1Button
		const igloocatalogPage22SecretClipFrame3Back1Button = this.add.zone(529, 131, 497, 557);
		igloocatalogPage22SecretClipFrame3Back1Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Art2
		const igloocatalogPage22SecretClipFrame3Art2 = this.add.image(535, 136, "igloocatalog", "igloocatalog/page22SecretClipFrame3Art2");
		igloocatalogPage22SecretClipFrame3Art2.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Buy2
		const igloocatalogPage22SecretClipFrame3Buy2 = this.add.image(703, 528, "igloocatalog", "igloocatalog/page22SecretClipFrame3Buy2");
		igloocatalogPage22SecretClipFrame3Buy2.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Buy2Button
		const igloocatalogPage22SecretClipFrame3Buy2Button = this.add.zone(703, 528, 154, 43);
		igloocatalogPage22SecretClipFrame3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Art3
		const igloocatalogPage22SecretClipFrame3Art3 = this.add.image(552, 155, "igloocatalog", "igloocatalog/page22SecretClipFrame3Art3");
		igloocatalogPage22SecretClipFrame3Art3.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Back3
		const igloocatalogPage22SecretClipFrame3Back3 = this.add.image(979, 124, "igloocatalog", "igloocatalog/page22SecretClipFrame3Back3");
		igloocatalogPage22SecretClipFrame3Back3.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3Back3Button
		const igloocatalogPage22SecretClipFrame3Back3Button = this.add.zone(979, 124, 47, 47);
		igloocatalogPage22SecretClipFrame3Back3Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame3
		const igloocatalogPage22SecretClipFrame3 = this.add.container(0, 0, [
			igloocatalogPage22SecretClipFrame3Art1,
			igloocatalogPage22SecretClipFrame3Back1Button,
			igloocatalogPage22SecretClipFrame3Art2,
			igloocatalogPage22SecretClipFrame3Buy2,
			igloocatalogPage22SecretClipFrame3Buy2Button,
			igloocatalogPage22SecretClipFrame3Art3,
			igloocatalogPage22SecretClipFrame3Back3,
			igloocatalogPage22SecretClipFrame3Back3Button
		]);

		// igloocatalogPage22SecretClipFrame4Art1
		const igloocatalogPage22SecretClipFrame4Art1 = this.add.image(0, 0, "igloocatalog", "igloocatalog/page22SecretClipFrame4Art1");
		igloocatalogPage22SecretClipFrame4Art1.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Back1Button
		const igloocatalogPage22SecretClipFrame4Back1Button = this.add.zone(411, 97, 729, 625);
		igloocatalogPage22SecretClipFrame4Back1Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Art2
		const igloocatalogPage22SecretClipFrame4Art2 = this.add.image(420, 102, "igloocatalog", "igloocatalog/page22SecretClipFrame4Art2");
		igloocatalogPage22SecretClipFrame4Art2.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Art3
		const igloocatalogPage22SecretClipFrame4Art3 = this.add.image(463, 253, "igloocatalog", "igloocatalog/page22SecretClipFrame4Art3");
		igloocatalogPage22SecretClipFrame4Art3.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Button2
		const igloocatalogPage22SecretClipFrame4Button2 = this.add.image(521, 383, "igloocatalog", "igloocatalog/page22SecretClipFrame4Button2");
		igloocatalogPage22SecretClipFrame4Button2.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Button2Button
		const igloocatalogPage22SecretClipFrame4Button2Button = this.add.zone(521, 383, 51, 95);
		igloocatalogPage22SecretClipFrame4Button2Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Art4
		const igloocatalogPage22SecretClipFrame4Art4 = this.add.image(654, 242, "igloocatalog", "igloocatalog/page22SecretClipFrame4Art4");
		igloocatalogPage22SecretClipFrame4Art4.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Buy3
		const igloocatalogPage22SecretClipFrame4Buy3 = this.add.image(699, 604, "igloocatalog", "igloocatalog/page22SecretClipFrame4Buy3");
		igloocatalogPage22SecretClipFrame4Buy3.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Buy3Button
		const igloocatalogPage22SecretClipFrame4Buy3Button = this.add.zone(699, 604, 154, 44);
		igloocatalogPage22SecretClipFrame4Buy3Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Art5
		const igloocatalogPage22SecretClipFrame4Art5 = this.add.image(444, 139, "igloocatalog", "igloocatalog/page22SecretClipFrame4Art5");
		igloocatalogPage22SecretClipFrame4Art5.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Back4
		const igloocatalogPage22SecretClipFrame4Back4 = this.add.image(1091, 90, "igloocatalog", "igloocatalog/page22SecretClipFrame4Back4");
		igloocatalogPage22SecretClipFrame4Back4.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4Back4Button
		const igloocatalogPage22SecretClipFrame4Back4Button = this.add.zone(1091, 90, 47, 46);
		igloocatalogPage22SecretClipFrame4Back4Button.setOrigin(0, 0);

		// igloocatalogPage22SecretClipFrame4
		const igloocatalogPage22SecretClipFrame4 = this.add.container(0, 0, [
			igloocatalogPage22SecretClipFrame4Art1,
			igloocatalogPage22SecretClipFrame4Back1Button,
			igloocatalogPage22SecretClipFrame4Art2,
			igloocatalogPage22SecretClipFrame4Art3,
			igloocatalogPage22SecretClipFrame4Button2,
			igloocatalogPage22SecretClipFrame4Button2Button,
			igloocatalogPage22SecretClipFrame4Art4,
			igloocatalogPage22SecretClipFrame4Buy3,
			igloocatalogPage22SecretClipFrame4Buy3Button,
			igloocatalogPage22SecretClipFrame4Art5,
			igloocatalogPage22SecretClipFrame4Back4,
			igloocatalogPage22SecretClipFrame4Back4Button
		]);

		// igloocatalogPage22
		const igloocatalogPage22 = this.add.container(0, 0, [
			igloocatalogPage22Art1,
			igloocatalogPage22Art2,
			igloocatalogPage22Buy1,
			igloocatalogPage22Buy1Button,
			igloocatalogPage22Art3,
			igloocatalogPage22Buy2,
			igloocatalogPage22Buy2Button,
			igloocatalogPage22Art4,
			igloocatalogPage22Buy3,
			igloocatalogPage22Buy3Button,
			igloocatalogPage22Art5,
			igloocatalogPage22Buy4,
			igloocatalogPage22Buy4Button,
			igloocatalogPage22Art6,
			igloocatalogPage22Buy5,
			igloocatalogPage22Buy5Button,
			igloocatalogPage22Art7,
			igloocatalogPage22Buy6,
			igloocatalogPage22Buy6Button,
			igloocatalogPage22Art8,
			igloocatalogPage22Buy7,
			igloocatalogPage22Buy7Button,
			igloocatalogPage22Art9,
			igloocatalogPage22Art10,
			igloocatalogPage22Art11,
			igloocatalogPage22Coins,
			igloocatalogPage22Prev8,
			igloocatalogPage22Prev8Button,
			igloocatalogPage22Next9,
			igloocatalogPage22Next9Button,
			igloocatalogPage22Close10,
			igloocatalogPage22Close10Button,
			igloocatalogPage22SecretClipFrame1,
			igloocatalogPage22SecretClipFrame2,
			igloocatalogPage22SecretClipFrame3,
			igloocatalogPage22SecretClipFrame4
		]);

		igloocatalogPage22.visible = false;

		// igloocatalogPage23Art1
		const igloocatalogPage23Art1 = this.add.image(434, 38, "igloocatalog", "igloocatalog/page23Art1");
		igloocatalogPage23Art1.setOrigin(0, 0);

		// igloocatalogPage23Prev1
		const igloocatalogPage23Prev1 = this.add.image(446, 587, "igloocatalog", "igloocatalog/page23Prev1");
		igloocatalogPage23Prev1.setOrigin(0, 0);

		// igloocatalogPage23Prev1Button
		const igloocatalogPage23Prev1Button = this.add.zone(446, 587, 121, 224);
		igloocatalogPage23Prev1Button.setOrigin(0, 0);

		// igloocatalogPage23Close2
		const igloocatalogPage23Close2 = this.add.image(1043, 40, "igloocatalog", "igloocatalog/page23Close2");
		igloocatalogPage23Close2.setOrigin(0, 0);

		// igloocatalogPage23Close2Button
		const igloocatalogPage23Close2Button = this.add.zone(1043, 40, 46, 47);
		igloocatalogPage23Close2Button.setOrigin(0, 0);

		// igloocatalogPage23
		const igloocatalogPage23 = this.add.container(0, 0, [
			igloocatalogPage23Art1,
			igloocatalogPage23Prev1,
			igloocatalogPage23Prev1Button,
			igloocatalogPage23Close2,
			igloocatalogPage23Close2Button
		]);

		igloocatalogPage23.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			igloocatalogPage1,
			igloocatalogPage2,
			igloocatalogPage3,
			igloocatalogPage4,
			igloocatalogPage5,
			igloocatalogPage6,
			igloocatalogPage7,
			igloocatalogPage8,
			igloocatalogPage9,
			igloocatalogPage10,
			igloocatalogPage11,
			igloocatalogPage12,
			igloocatalogPage13,
			igloocatalogPage14,
			igloocatalogPage15,
			igloocatalogPage16,
			igloocatalogPage17,
			igloocatalogPage18,
			igloocatalogPage19,
			igloocatalogPage20,
			igloocatalogPage21,
			igloocatalogPage22,
			igloocatalogPage23
		];
		this.catalogClips = {
			page2SecretClip: createCatalogClip(1, [igloocatalogPage2SecretClipFrame1, igloocatalogPage2SecretClipFrame2, igloocatalogPage2SecretClipFrame3, igloocatalogPage2SecretClipFrame4]),
			page3SecretClip: createCatalogClip(2, [igloocatalogPage3SecretClipFrame1, igloocatalogPage3SecretClipFrame2, igloocatalogPage3SecretClipFrame3, igloocatalogPage3SecretClipFrame4]),
			page4SecretClip: createCatalogClip(3, [igloocatalogPage4SecretClipFrame1, igloocatalogPage4SecretClipFrame2, igloocatalogPage4SecretClipFrame3, igloocatalogPage4SecretClipFrame4]),
			page5SecretClip: createCatalogClip(4, [igloocatalogPage5SecretClipFrame1, igloocatalogPage5SecretClipFrame2, igloocatalogPage5SecretClipFrame3, igloocatalogPage5SecretClipFrame4]),
			page6SecretClip: createCatalogClip(5, [igloocatalogPage6SecretClipFrame1, igloocatalogPage6SecretClipFrame2, igloocatalogPage6SecretClipFrame3, igloocatalogPage6SecretClipFrame4]),
			page7SecretClip: createCatalogClip(6, [igloocatalogPage7SecretClipFrame1, igloocatalogPage7SecretClipFrame2, igloocatalogPage7SecretClipFrame3, igloocatalogPage7SecretClipFrame4]),
			page8SecretClip: createCatalogClip(7, [igloocatalogPage8SecretClipFrame1, igloocatalogPage8SecretClipFrame2, igloocatalogPage8SecretClipFrame3, igloocatalogPage8SecretClipFrame4]),
			page9SecretClip: createCatalogClip(8, [igloocatalogPage9SecretClipFrame1, igloocatalogPage9SecretClipFrame2, igloocatalogPage9SecretClipFrame3, igloocatalogPage9SecretClipFrame4]),
			page10SecretClip: createCatalogClip(9, [igloocatalogPage10SecretClipFrame1, igloocatalogPage10SecretClipFrame2, igloocatalogPage10SecretClipFrame3, igloocatalogPage10SecretClipFrame4]),
			page11SecretClip: createCatalogClip(10, [igloocatalogPage11SecretClipFrame1, igloocatalogPage11SecretClipFrame2, igloocatalogPage11SecretClipFrame3, igloocatalogPage11SecretClipFrame4]),
			page12SecretClip: createCatalogClip(11, [igloocatalogPage12SecretClipFrame1, igloocatalogPage12SecretClipFrame2, igloocatalogPage12SecretClipFrame3, igloocatalogPage12SecretClipFrame4]),
			page13SecretClip: createCatalogClip(12, [igloocatalogPage13SecretClipFrame1, igloocatalogPage13SecretClipFrame2, igloocatalogPage13SecretClipFrame3, igloocatalogPage13SecretClipFrame4]),
			page14SecretClip: createCatalogClip(13, [igloocatalogPage14SecretClipFrame1, igloocatalogPage14SecretClipFrame2, igloocatalogPage14SecretClipFrame3, igloocatalogPage14SecretClipFrame4]),
			page15SecretClip: createCatalogClip(14, [igloocatalogPage15SecretClipFrame1, igloocatalogPage15SecretClipFrame2, igloocatalogPage15SecretClipFrame3, igloocatalogPage15SecretClipFrame4]),
			page16SecretClip: createCatalogClip(15, [igloocatalogPage16SecretClipFrame1, igloocatalogPage16SecretClipFrame2, igloocatalogPage16SecretClipFrame3, igloocatalogPage16SecretClipFrame4]),
			page17SecretClip: createCatalogClip(16, [igloocatalogPage17SecretClipFrame1, igloocatalogPage17SecretClipFrame2, igloocatalogPage17SecretClipFrame3, igloocatalogPage17SecretClipFrame4]),
			page18SecretClip: createCatalogClip(17, [igloocatalogPage18SecretClipFrame1, igloocatalogPage18SecretClipFrame2, igloocatalogPage18SecretClipFrame3, igloocatalogPage18SecretClipFrame4]),
			page19SecretClip: createCatalogClip(18, [igloocatalogPage19SecretClipFrame1, igloocatalogPage19SecretClipFrame2, igloocatalogPage19SecretClipFrame3, igloocatalogPage19SecretClipFrame4]),
			page20SecretClip: createCatalogClip(19, [igloocatalogPage20SecretClipFrame1, igloocatalogPage20SecretClipFrame2, igloocatalogPage20SecretClipFrame3, igloocatalogPage20SecretClipFrame4]),
			page21SecretClip: createCatalogClip(20, [igloocatalogPage21SecretClipFrame1, igloocatalogPage21SecretClipFrame2, igloocatalogPage21SecretClipFrame3, igloocatalogPage21SecretClipFrame4]),
			page22SecretClip: createCatalogClip(21, [igloocatalogPage22SecretClipFrame1, igloocatalogPage22SecretClipFrame2, igloocatalogPage22SecretClipFrame3, igloocatalogPage22SecretClipFrame4])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, igloocatalogPage23Close2Button, "igloocatalog/page23Close2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage23Prev1Button, "igloocatalog/page23Prev1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame4Back4Button, "igloocatalog/page22SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame4Buy3Button, "igloocatalog/page22SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame4Button2Button, "igloocatalog/page22SecretClipFrame4Button2Hit", 4);
		igloocatalogPage22SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame3Back3Button, "igloocatalog/page22SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame3Buy2Button, "igloocatalog/page22SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage22SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame2Back3Button, "igloocatalog/page22SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22SecretClipFrame2Buy2Button, "igloocatalog/page22SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage22SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage22Close10Button, "igloocatalog/page22Close10Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Next9Button, "igloocatalog/page22Next9Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Prev8Button, "igloocatalog/page22Prev8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy7Button, "igloocatalog/page22Buy7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy6Button, "igloocatalog/page22Buy6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy5Button, "igloocatalog/page22Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy4Button, "igloocatalog/page22Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy3Button, "igloocatalog/page22Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy2Button, "igloocatalog/page22Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage22Buy1Button, "igloocatalog/page22Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame4Back4Button, "igloocatalog/page21SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame4Buy3Button, "igloocatalog/page21SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame4Button2Button, "igloocatalog/page21SecretClipFrame4Button2Hit", 4);
		igloocatalogPage21SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame3Back3Button, "igloocatalog/page21SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame3Buy2Button, "igloocatalog/page21SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage21SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame2Back3Button, "igloocatalog/page21SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21SecretClipFrame2Buy2Button, "igloocatalog/page21SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage21SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage21Close7Button, "igloocatalog/page21Close7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21Next6Button, "igloocatalog/page21Next6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21Prev5Button, "igloocatalog/page21Prev5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21Buy4Button, "igloocatalog/page21Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21Buy3Button, "igloocatalog/page21Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21Buy2Button, "igloocatalog/page21Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage21Buy1Button, "igloocatalog/page21Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame4Back4Button, "igloocatalog/page20SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame4Buy3Button, "igloocatalog/page20SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame4Button2Button, "igloocatalog/page20SecretClipFrame4Button2Hit", 4);
		igloocatalogPage20SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame3Back3Button, "igloocatalog/page20SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame3Buy2Button, "igloocatalog/page20SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage20SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame2Back3Button, "igloocatalog/page20SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20SecretClipFrame2Buy2Button, "igloocatalog/page20SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage20SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage20Close9Button, "igloocatalog/page20Close9Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Next8Button, "igloocatalog/page20Next8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Prev7Button, "igloocatalog/page20Prev7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Buy6Button, "igloocatalog/page20Buy6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Buy5Button, "igloocatalog/page20Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Buy4Button, "igloocatalog/page20Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Buy3Button, "igloocatalog/page20Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Buy2Button, "igloocatalog/page20Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage20Buy1Button, "igloocatalog/page20Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame4Back4Button, "igloocatalog/page19SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame4Buy3Button, "igloocatalog/page19SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame4Button2Button, "igloocatalog/page19SecretClipFrame4Button2Hit", 4);
		igloocatalogPage19SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame3Back3Button, "igloocatalog/page19SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame3Buy2Button, "igloocatalog/page19SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage19SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame2Back3Button, "igloocatalog/page19SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19SecretClipFrame2Buy2Button, "igloocatalog/page19SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage19SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage19Close8Button, "igloocatalog/page19Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Next7Button, "igloocatalog/page19Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Prev6Button, "igloocatalog/page19Prev6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Buy5Button, "igloocatalog/page19Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Buy4Button, "igloocatalog/page19Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Buy3Button, "igloocatalog/page19Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Buy2Button, "igloocatalog/page19Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage19Buy1Button, "igloocatalog/page19Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame4Back4Button, "igloocatalog/page18SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame4Buy3Button, "igloocatalog/page18SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame4Button2Button, "igloocatalog/page18SecretClipFrame4Button2Hit", 4);
		igloocatalogPage18SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame3Back3Button, "igloocatalog/page18SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame3Buy2Button, "igloocatalog/page18SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage18SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame2Back3Button, "igloocatalog/page18SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18SecretClipFrame2Buy2Button, "igloocatalog/page18SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage18SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage18Close4Button, "igloocatalog/page18Close4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18Next3Button, "igloocatalog/page18Next3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18Prev2Button, "igloocatalog/page18Prev2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage18Buy1Button, "igloocatalog/page18Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame4Back4Button, "igloocatalog/page17SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame4Buy3Button, "igloocatalog/page17SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame4Button2Button, "igloocatalog/page17SecretClipFrame4Button2Hit", 4);
		igloocatalogPage17SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame3Back3Button, "igloocatalog/page17SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame3Buy2Button, "igloocatalog/page17SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage17SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame2Back3Button, "igloocatalog/page17SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17SecretClipFrame2Buy2Button, "igloocatalog/page17SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage17SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage17Close4Button, "igloocatalog/page17Close4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17Next3Button, "igloocatalog/page17Next3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17Prev2Button, "igloocatalog/page17Prev2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage17Buy1Button, "igloocatalog/page17Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame4Back4Button, "igloocatalog/page16SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame4Buy3Button, "igloocatalog/page16SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame4Button2Button, "igloocatalog/page16SecretClipFrame4Button2Hit", 4);
		igloocatalogPage16SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame3Back3Button, "igloocatalog/page16SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame3Buy2Button, "igloocatalog/page16SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage16SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame2Back3Button, "igloocatalog/page16SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16SecretClipFrame2Buy2Button, "igloocatalog/page16SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage16SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage16Close4Button, "igloocatalog/page16Close4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16Next3Button, "igloocatalog/page16Next3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16Prev2Button, "igloocatalog/page16Prev2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage16Buy1Button, "igloocatalog/page16Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame4Back4Button, "igloocatalog/page15SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame4Buy3Button, "igloocatalog/page15SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame4Button2Button, "igloocatalog/page15SecretClipFrame4Button2Hit", 4);
		igloocatalogPage15SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame3Back3Button, "igloocatalog/page15SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame3Buy2Button, "igloocatalog/page15SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage15SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame2Back3Button, "igloocatalog/page15SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15SecretClipFrame2Buy2Button, "igloocatalog/page15SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage15SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage15Close13Button, "igloocatalog/page15Close13Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Next12Button, "igloocatalog/page15Next12Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Prev11Button, "igloocatalog/page15Prev11Hit", 4);
		igloocatalogPage15Secret10Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage15Buy9Button, "igloocatalog/page15Buy9Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy8Button, "igloocatalog/page15Buy8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy7Button, "igloocatalog/page15Buy7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy6Button, "igloocatalog/page15Buy6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy5Button, "igloocatalog/page15Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy4Button, "igloocatalog/page15Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy3Button, "igloocatalog/page15Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage15Buy2Button, "igloocatalog/page15Buy2Hit", 4);
		igloocatalogPage15Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame4Back4Button, "igloocatalog/page14SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame4Buy3Button, "igloocatalog/page14SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame4Button2Button, "igloocatalog/page14SecretClipFrame4Button2Hit", 4);
		igloocatalogPage14SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame3Back3Button, "igloocatalog/page14SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame3Buy2Button, "igloocatalog/page14SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage14SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame2Back3Button, "igloocatalog/page14SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14SecretClipFrame2Buy2Button, "igloocatalog/page14SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage14SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage14Close5Button, "igloocatalog/page14Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14Next4Button, "igloocatalog/page14Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14Prev3Button, "igloocatalog/page14Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14Buy2Button, "igloocatalog/page14Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage14Buy1Button, "igloocatalog/page14Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame4Back4Button, "igloocatalog/page13SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame4Buy3Button, "igloocatalog/page13SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame4Button2Button, "igloocatalog/page13SecretClipFrame4Button2Hit", 4);
		igloocatalogPage13SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame3Back3Button, "igloocatalog/page13SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame3Buy2Button, "igloocatalog/page13SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage13SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame2Back3Button, "igloocatalog/page13SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13SecretClipFrame2Buy2Button, "igloocatalog/page13SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage13SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage13Close7Button, "igloocatalog/page13Close7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13Next6Button, "igloocatalog/page13Next6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13Prev5Button, "igloocatalog/page13Prev5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13Buy4Button, "igloocatalog/page13Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13Buy3Button, "igloocatalog/page13Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13Buy2Button, "igloocatalog/page13Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage13Buy1Button, "igloocatalog/page13Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame4Back4Button, "igloocatalog/page12SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame4Buy3Button, "igloocatalog/page12SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame4Button2Button, "igloocatalog/page12SecretClipFrame4Button2Hit", 4);
		igloocatalogPage12SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame3Back3Button, "igloocatalog/page12SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame3Buy2Button, "igloocatalog/page12SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage12SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame2Back3Button, "igloocatalog/page12SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12SecretClipFrame2Buy2Button, "igloocatalog/page12SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage12SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage12Close8Button, "igloocatalog/page12Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Next7Button, "igloocatalog/page12Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Prev6Button, "igloocatalog/page12Prev6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Buy5Button, "igloocatalog/page12Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Buy4Button, "igloocatalog/page12Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Buy3Button, "igloocatalog/page12Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Buy2Button, "igloocatalog/page12Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage12Buy1Button, "igloocatalog/page12Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame4Back4Button, "igloocatalog/page11SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame4Buy3Button, "igloocatalog/page11SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame4Button2Button, "igloocatalog/page11SecretClipFrame4Button2Hit", 4);
		igloocatalogPage11SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame3Back3Button, "igloocatalog/page11SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame3Buy2Button, "igloocatalog/page11SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage11SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame2Back3Button, "igloocatalog/page11SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11SecretClipFrame2Buy2Button, "igloocatalog/page11SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage11SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage11Close8Button, "igloocatalog/page11Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Next7Button, "igloocatalog/page11Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Prev6Button, "igloocatalog/page11Prev6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Buy5Button, "igloocatalog/page11Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Buy4Button, "igloocatalog/page11Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Buy3Button, "igloocatalog/page11Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Buy2Button, "igloocatalog/page11Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Buy1Button, "igloocatalog/page11Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame4Back4Button, "igloocatalog/page10SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame4Buy3Button, "igloocatalog/page10SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame4Button2Button, "igloocatalog/page10SecretClipFrame4Button2Hit", 4);
		igloocatalogPage10SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame3Back3Button, "igloocatalog/page10SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame3Buy2Button, "igloocatalog/page10SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage10SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame2Back3Button, "igloocatalog/page10SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame2Buy2Button, "igloocatalog/page10SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage10SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage10Close9Button, "igloocatalog/page10Close9Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Next8Button, "igloocatalog/page10Next8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Prev7Button, "igloocatalog/page10Prev7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy6Button, "igloocatalog/page10Buy6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy5Button, "igloocatalog/page10Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy4Button, "igloocatalog/page10Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy3Button, "igloocatalog/page10Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy2Button, "igloocatalog/page10Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy1Button, "igloocatalog/page10Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame4Back4Button, "igloocatalog/page9SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame4Buy3Button, "igloocatalog/page9SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame4Button2Button, "igloocatalog/page9SecretClipFrame4Button2Hit", 4);
		igloocatalogPage9SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame3Back3Button, "igloocatalog/page9SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame3Buy2Button, "igloocatalog/page9SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage9SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame2Back3Button, "igloocatalog/page9SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9SecretClipFrame2Buy2Button, "igloocatalog/page9SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage9SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage9Close8Button, "igloocatalog/page9Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Next7Button, "igloocatalog/page9Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Prev6Button, "igloocatalog/page9Prev6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy5Button, "igloocatalog/page9Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy4Button, "igloocatalog/page9Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy3Button, "igloocatalog/page9Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy2Button, "igloocatalog/page9Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy1Button, "igloocatalog/page9Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame4Back4Button, "igloocatalog/page8SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame4Buy3Button, "igloocatalog/page8SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame4Button2Button, "igloocatalog/page8SecretClipFrame4Button2Hit", 4);
		igloocatalogPage8SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame3Back3Button, "igloocatalog/page8SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame3Buy2Button, "igloocatalog/page8SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage8SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame2Back3Button, "igloocatalog/page8SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8SecretClipFrame2Buy2Button, "igloocatalog/page8SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage8SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage8Close6Button, "igloocatalog/page8Close6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Next5Button, "igloocatalog/page8Next5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Prev4Button, "igloocatalog/page8Prev4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Buy3Button, "igloocatalog/page8Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Buy2Button, "igloocatalog/page8Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Button1Button, "igloocatalog/page8Button1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame4Back4Button, "igloocatalog/page7SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame4Buy3Button, "igloocatalog/page7SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame4Button2Button, "igloocatalog/page7SecretClipFrame4Button2Hit", 4);
		igloocatalogPage7SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame3Back3Button, "igloocatalog/page7SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame3Buy2Button, "igloocatalog/page7SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage7SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame2Back3Button, "igloocatalog/page7SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame2Buy2Button, "igloocatalog/page7SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage7SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage7Close8Button, "igloocatalog/page7Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Next7Button, "igloocatalog/page7Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Prev6Button, "igloocatalog/page7Prev6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy5Button, "igloocatalog/page7Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy4Button, "igloocatalog/page7Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy3Button, "igloocatalog/page7Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy2Button, "igloocatalog/page7Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy1Button, "igloocatalog/page7Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame4Back4Button, "igloocatalog/page6SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame4Buy3Button, "igloocatalog/page6SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame4Button2Button, "igloocatalog/page6SecretClipFrame4Button2Hit", 4);
		igloocatalogPage6SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame3Back3Button, "igloocatalog/page6SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame3Buy2Button, "igloocatalog/page6SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage6SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame2Back3Button, "igloocatalog/page6SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6SecretClipFrame2Buy2Button, "igloocatalog/page6SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage6SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage6Close7Button, "igloocatalog/page6Close7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Next6Button, "igloocatalog/page6Next6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Prev5Button, "igloocatalog/page6Prev5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Buy4Button, "igloocatalog/page6Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Buy3Button, "igloocatalog/page6Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Buy2Button, "igloocatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Buy1Button, "igloocatalog/page6Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame4Back4Button, "igloocatalog/page5SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame4Buy3Button, "igloocatalog/page5SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame4Button2Button, "igloocatalog/page5SecretClipFrame4Button2Hit", 4);
		igloocatalogPage5SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame3Back3Button, "igloocatalog/page5SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame3Buy2Button, "igloocatalog/page5SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage5SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame2Back3Button, "igloocatalog/page5SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5SecretClipFrame2Buy2Button, "igloocatalog/page5SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage5SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage5Close8Button, "igloocatalog/page5Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Next7Button, "igloocatalog/page5Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Prev6Button, "igloocatalog/page5Prev6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy5Button, "igloocatalog/page5Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy4Button, "igloocatalog/page5Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy3Button, "igloocatalog/page5Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy2Button, "igloocatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy1Button, "igloocatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame4Back4Button, "igloocatalog/page4SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame4Buy3Button, "igloocatalog/page4SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame4Button2Button, "igloocatalog/page4SecretClipFrame4Button2Hit", 4);
		igloocatalogPage4SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame3Back3Button, "igloocatalog/page4SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame3Buy2Button, "igloocatalog/page4SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage4SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame2Back3Button, "igloocatalog/page4SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame2Buy2Button, "igloocatalog/page4SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage4SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage4Close9Button, "igloocatalog/page4Close9Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Next8Button, "igloocatalog/page4Next8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Prev7Button, "igloocatalog/page4Prev7Hit", 4);
		igloocatalogPage4Secret6Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage4Buy5Button, "igloocatalog/page4Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Buy4Button, "igloocatalog/page4Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Buy3Button, "igloocatalog/page4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Buy2Button, "igloocatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Buy1Button, "igloocatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame4Back4Button, "igloocatalog/page3SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame4Buy3Button, "igloocatalog/page3SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame4Button2Button, "igloocatalog/page3SecretClipFrame4Button2Hit", 4);
		igloocatalogPage3SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame3Back3Button, "igloocatalog/page3SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame3Buy2Button, "igloocatalog/page3SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage3SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame2Back3Button, "igloocatalog/page3SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame2Buy2Button, "igloocatalog/page3SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage3SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3Close8Button, "igloocatalog/page3Close8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Next7Button, "igloocatalog/page3Next7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Prev6Button, "igloocatalog/page3Prev6Hit", 4);
		igloocatalogPage3Secret5Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3Buy4Button, "igloocatalog/page3Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Buy3Button, "igloocatalog/page3Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Buy2Button, "igloocatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Buy1Button, "igloocatalog/page3Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame4Back4Button, "igloocatalog/page2SecretClipFrame4Back4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame4Buy3Button, "igloocatalog/page2SecretClipFrame4Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame4Button2Button, "igloocatalog/page2SecretClipFrame4Button2Hit", 4);
		igloocatalogPage2SecretClipFrame4Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame3Back3Button, "igloocatalog/page2SecretClipFrame3Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame3Buy2Button, "igloocatalog/page2SecretClipFrame3Buy2Hit", 4);
		igloocatalogPage2SecretClipFrame3Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame2Back3Button, "igloocatalog/page2SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2SecretClipFrame2Buy2Button, "igloocatalog/page2SecretClipFrame2Buy2Hit", 4);
		igloocatalogPage2SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage2Close4Button, "igloocatalog/page2Close4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Next3Button, "igloocatalog/page2Next3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Prev2Button, "igloocatalog/page2Prev2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy1Button, "igloocatalog/page2Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage1Close2Button, "igloocatalog/page1Close2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage1Next1Button, "igloocatalog/page1Next1Hit", 4);
		igloocatalogOverlay.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(igloocatalogPage1Next1Button, igloocatalogPage1Next1, "igloocatalog/page1Next1");

		igloocatalogPage1Next1Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage1Close2Button, igloocatalogPage1Close2, "igloocatalog/page1Close2");

		igloocatalogPage1Close2Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		addCatalogButtonStates(igloocatalogPage2Buy1Button, igloocatalogPage2Buy1, "igloocatalog/page2Buy1");

		igloocatalogPage2Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2179);
		});

		addCatalogButtonStates(igloocatalogPage2Prev2Button, igloocatalogPage2Prev2, "igloocatalog/page2Prev2");

		igloocatalogPage2Prev2Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage2Next3Button, igloocatalogPage2Next3, "igloocatalog/page2Next3");

		igloocatalogPage2Next3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage2Close4Button, igloocatalogPage2Close4, "igloocatalog/page2Close4");

		igloocatalogPage2Close4Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage2SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame2Buy2Button, igloocatalogPage2SecretClipFrame2Buy2, "igloocatalog/page2SecretClipFrame2Buy2");

		igloocatalogPage2SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame2Back3Button, igloocatalogPage2SecretClipFrame2Back3, "igloocatalog/page2SecretClipFrame2Back3");

		igloocatalogPage2SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		igloocatalogPage2SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame3Buy2Button, igloocatalogPage2SecretClipFrame3Buy2, "igloocatalog/page2SecretClipFrame3Buy2");

		igloocatalogPage2SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame3Back3Button, igloocatalogPage2SecretClipFrame3Back3, "igloocatalog/page2SecretClipFrame3Back3");

		igloocatalogPage2SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		igloocatalogPage2SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame4Button2Button, igloocatalogPage2SecretClipFrame4Button2, "igloocatalog/page2SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame4Buy3Button, igloocatalogPage2SecretClipFrame4Buy3, "igloocatalog/page2SecretClipFrame4Buy3");

		igloocatalogPage2SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage2SecretClipFrame4Back4Button, igloocatalogPage2SecretClipFrame4Back4, "igloocatalog/page2SecretClipFrame4Back4");

		igloocatalogPage2SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage3Buy1Button, igloocatalogPage3Buy1, "igloocatalog/page3Buy1");

		igloocatalogPage3Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2173);
		});

		addCatalogButtonStates(igloocatalogPage3Buy2Button, igloocatalogPage3Buy2, "igloocatalog/page3Buy2");

		igloocatalogPage3Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2174);
		});

		addCatalogButtonStates(igloocatalogPage3Buy3Button, igloocatalogPage3Buy3, "igloocatalog/page3Buy3");

		igloocatalogPage3Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2175);
		});

		addCatalogButtonStates(igloocatalogPage3Buy4Button, igloocatalogPage3Buy4, "igloocatalog/page3Buy4");

		igloocatalogPage3Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2169);
		});

		igloocatalogPage3Secret5Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 4);
		});

		addCatalogButtonStates(igloocatalogPage3Prev6Button, igloocatalogPage3Prev6, "igloocatalog/page3Prev6");

		igloocatalogPage3Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage3Next7Button, igloocatalogPage3Next7, "igloocatalog/page3Next7");

		igloocatalogPage3Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage3Close8Button, igloocatalogPage3Close8, "igloocatalog/page3Close8");

		igloocatalogPage3Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage3SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame2Buy2Button, igloocatalogPage3SecretClipFrame2Buy2, "igloocatalog/page3SecretClipFrame2Buy2");

		igloocatalogPage3SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame2Back3Button, igloocatalogPage3SecretClipFrame2Back3, "igloocatalog/page3SecretClipFrame2Back3");

		igloocatalogPage3SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		igloocatalogPage3SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame3Buy2Button, igloocatalogPage3SecretClipFrame3Buy2, "igloocatalog/page3SecretClipFrame3Buy2");

		igloocatalogPage3SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame3Back3Button, igloocatalogPage3SecretClipFrame3Back3, "igloocatalog/page3SecretClipFrame3Back3");

		igloocatalogPage3SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		igloocatalogPage3SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame4Button2Button, igloocatalogPage3SecretClipFrame4Button2, "igloocatalog/page3SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame4Buy3Button, igloocatalogPage3SecretClipFrame4Buy3, "igloocatalog/page3SecretClipFrame4Buy3");

		igloocatalogPage3SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame4Back4Button, igloocatalogPage3SecretClipFrame4Back4, "igloocatalog/page3SecretClipFrame4Back4");

		igloocatalogPage3SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4Buy1Button, igloocatalogPage4Buy1, "igloocatalog/page4Buy1");

		igloocatalogPage4Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2178);
		});

		addCatalogButtonStates(igloocatalogPage4Buy2Button, igloocatalogPage4Buy2, "igloocatalog/page4Buy2");

		igloocatalogPage4Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2177);
		});

		addCatalogButtonStates(igloocatalogPage4Buy3Button, igloocatalogPage4Buy3, "igloocatalog/page4Buy3");

		igloocatalogPage4Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2170);
		});

		addCatalogButtonStates(igloocatalogPage4Buy4Button, igloocatalogPage4Buy4, "igloocatalog/page4Buy4");

		igloocatalogPage4Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2171);
		});

		addCatalogButtonStates(igloocatalogPage4Buy5Button, igloocatalogPage4Buy5, "igloocatalog/page4Buy5");

		igloocatalogPage4Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2172);
		});

		igloocatalogPage4Secret6Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 2);
		});

		addCatalogButtonStates(igloocatalogPage4Prev7Button, igloocatalogPage4Prev7, "igloocatalog/page4Prev7");

		igloocatalogPage4Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage4Next8Button, igloocatalogPage4Next8, "igloocatalog/page4Next8");

		igloocatalogPage4Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage4Close9Button, igloocatalogPage4Close9, "igloocatalog/page4Close9");

		igloocatalogPage4Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage4SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame2Buy2Button, igloocatalogPage4SecretClipFrame2Buy2, "igloocatalog/page4SecretClipFrame2Buy2");

		igloocatalogPage4SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame2Back3Button, igloocatalogPage4SecretClipFrame2Back3, "igloocatalog/page4SecretClipFrame2Back3");

		igloocatalogPage4SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		igloocatalogPage4SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame3Buy2Button, igloocatalogPage4SecretClipFrame3Buy2, "igloocatalog/page4SecretClipFrame3Buy2");

		igloocatalogPage4SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame3Back3Button, igloocatalogPage4SecretClipFrame3Back3, "igloocatalog/page4SecretClipFrame3Back3");

		igloocatalogPage4SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		igloocatalogPage4SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame4Button2Button, igloocatalogPage4SecretClipFrame4Button2, "igloocatalog/page4SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame4Buy3Button, igloocatalogPage4SecretClipFrame4Buy3, "igloocatalog/page4SecretClipFrame4Buy3");

		igloocatalogPage4SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame4Back4Button, igloocatalogPage4SecretClipFrame4Back4, "igloocatalog/page4SecretClipFrame4Back4");

		igloocatalogPage4SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage5Buy1Button, igloocatalogPage5Buy1, "igloocatalog/page5Buy1");

		igloocatalogPage5Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2188);
		});

		addCatalogButtonStates(igloocatalogPage5Buy2Button, igloocatalogPage5Buy2, "igloocatalog/page5Buy2");

		igloocatalogPage5Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2184);
		});

		addCatalogButtonStates(igloocatalogPage5Buy3Button, igloocatalogPage5Buy3, "igloocatalog/page5Buy3");

		igloocatalogPage5Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2187);
		});

		addCatalogButtonStates(igloocatalogPage5Buy4Button, igloocatalogPage5Buy4, "igloocatalog/page5Buy4");

		igloocatalogPage5Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2185);
		});

		addCatalogButtonStates(igloocatalogPage5Buy5Button, igloocatalogPage5Buy5, "igloocatalog/page5Buy5");

		igloocatalogPage5Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2186);
		});

		addCatalogButtonStates(igloocatalogPage5Prev6Button, igloocatalogPage5Prev6, "igloocatalog/page5Prev6");

		igloocatalogPage5Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage5Next7Button, igloocatalogPage5Next7, "igloocatalog/page5Next7");

		igloocatalogPage5Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage5Close8Button, igloocatalogPage5Close8, "igloocatalog/page5Close8");

		igloocatalogPage5Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage5SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame2Buy2Button, igloocatalogPage5SecretClipFrame2Buy2, "igloocatalog/page5SecretClipFrame2Buy2");

		igloocatalogPage5SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame2Back3Button, igloocatalogPage5SecretClipFrame2Back3, "igloocatalog/page5SecretClipFrame2Back3");

		igloocatalogPage5SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		igloocatalogPage5SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame3Buy2Button, igloocatalogPage5SecretClipFrame3Buy2, "igloocatalog/page5SecretClipFrame3Buy2");

		igloocatalogPage5SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame3Back3Button, igloocatalogPage5SecretClipFrame3Back3, "igloocatalog/page5SecretClipFrame3Back3");

		igloocatalogPage5SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		igloocatalogPage5SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame4Button2Button, igloocatalogPage5SecretClipFrame4Button2, "igloocatalog/page5SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame4Buy3Button, igloocatalogPage5SecretClipFrame4Buy3, "igloocatalog/page5SecretClipFrame4Buy3");

		igloocatalogPage5SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage5SecretClipFrame4Back4Button, igloocatalogPage5SecretClipFrame4Back4, "igloocatalog/page5SecretClipFrame4Back4");

		igloocatalogPage5SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage6Buy1Button, igloocatalogPage6Buy1, "igloocatalog/page6Buy1");

		igloocatalogPage6Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2176);
		});

		addCatalogButtonStates(igloocatalogPage6Buy2Button, igloocatalogPage6Buy2, "igloocatalog/page6Buy2");

		igloocatalogPage6Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 817);
		});

		addCatalogButtonStates(igloocatalogPage6Buy3Button, igloocatalogPage6Buy3, "igloocatalog/page6Buy3");

		igloocatalogPage6Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 816);
		});

		addCatalogButtonStates(igloocatalogPage6Buy4Button, igloocatalogPage6Buy4, "igloocatalog/page6Buy4");

		igloocatalogPage6Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 815);
		});

		addCatalogButtonStates(igloocatalogPage6Prev5Button, igloocatalogPage6Prev5, "igloocatalog/page6Prev5");

		igloocatalogPage6Prev5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage6Next6Button, igloocatalogPage6Next6, "igloocatalog/page6Next6");

		igloocatalogPage6Next6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage6Close7Button, igloocatalogPage6Close7, "igloocatalog/page6Close7");

		igloocatalogPage6Close7Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage6SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame2Buy2Button, igloocatalogPage6SecretClipFrame2Buy2, "igloocatalog/page6SecretClipFrame2Buy2");

		igloocatalogPage6SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame2Back3Button, igloocatalogPage6SecretClipFrame2Back3, "igloocatalog/page6SecretClipFrame2Back3");

		igloocatalogPage6SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		igloocatalogPage6SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame3Buy2Button, igloocatalogPage6SecretClipFrame3Buy2, "igloocatalog/page6SecretClipFrame3Buy2");

		igloocatalogPage6SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame3Back3Button, igloocatalogPage6SecretClipFrame3Back3, "igloocatalog/page6SecretClipFrame3Back3");

		igloocatalogPage6SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		igloocatalogPage6SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame4Button2Button, igloocatalogPage6SecretClipFrame4Button2, "igloocatalog/page6SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame4Buy3Button, igloocatalogPage6SecretClipFrame4Buy3, "igloocatalog/page6SecretClipFrame4Buy3");

		igloocatalogPage6SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage6SecretClipFrame4Back4Button, igloocatalogPage6SecretClipFrame4Back4, "igloocatalog/page6SecretClipFrame4Back4");

		igloocatalogPage6SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage7Buy1Button, igloocatalogPage7Buy1, "igloocatalog/page7Buy1");

		igloocatalogPage7Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 814);
		});

		addCatalogButtonStates(igloocatalogPage7Buy2Button, igloocatalogPage7Buy2, "igloocatalog/page7Buy2");

		igloocatalogPage7Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 834);
		});

		addCatalogButtonStates(igloocatalogPage7Buy3Button, igloocatalogPage7Buy3, "igloocatalog/page7Buy3");

		igloocatalogPage7Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 835);
		});

		addCatalogButtonStates(igloocatalogPage7Buy4Button, igloocatalogPage7Buy4, "igloocatalog/page7Buy4");

		igloocatalogPage7Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 836);
		});

		addCatalogButtonStates(igloocatalogPage7Buy5Button, igloocatalogPage7Buy5, "igloocatalog/page7Buy5");

		igloocatalogPage7Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 839);
		});

		addCatalogButtonStates(igloocatalogPage7Prev6Button, igloocatalogPage7Prev6, "igloocatalog/page7Prev6");

		igloocatalogPage7Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage7Next7Button, igloocatalogPage7Next7, "igloocatalog/page7Next7");

		igloocatalogPage7Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage7Close8Button, igloocatalogPage7Close8, "igloocatalog/page7Close8");

		igloocatalogPage7Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage7SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame2Buy2Button, igloocatalogPage7SecretClipFrame2Buy2, "igloocatalog/page7SecretClipFrame2Buy2");

		igloocatalogPage7SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame2Back3Button, igloocatalogPage7SecretClipFrame2Back3, "igloocatalog/page7SecretClipFrame2Back3");

		igloocatalogPage7SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		igloocatalogPage7SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame3Buy2Button, igloocatalogPage7SecretClipFrame3Buy2, "igloocatalog/page7SecretClipFrame3Buy2");

		igloocatalogPage7SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame3Back3Button, igloocatalogPage7SecretClipFrame3Back3, "igloocatalog/page7SecretClipFrame3Back3");

		igloocatalogPage7SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		igloocatalogPage7SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame4Button2Button, igloocatalogPage7SecretClipFrame4Button2, "igloocatalog/page7SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame4Buy3Button, igloocatalogPage7SecretClipFrame4Buy3, "igloocatalog/page7SecretClipFrame4Buy3");

		igloocatalogPage7SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame4Back4Button, igloocatalogPage7SecretClipFrame4Back4, "igloocatalog/page7SecretClipFrame4Back4");

		igloocatalogPage7SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage8Button1Button, igloocatalogPage8Button1, "igloocatalog/page8Button1");

		addCatalogButtonStates(igloocatalogPage8Buy2Button, igloocatalogPage8Buy2, "igloocatalog/page8Buy2");

		igloocatalogPage8Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 68);
		});

		addCatalogButtonStates(igloocatalogPage8Buy3Button, igloocatalogPage8Buy3, "igloocatalog/page8Buy3");

		igloocatalogPage8Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 56);
		});

		addCatalogButtonStates(igloocatalogPage8Prev4Button, igloocatalogPage8Prev4, "igloocatalog/page8Prev4");

		igloocatalogPage8Prev4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage8Next5Button, igloocatalogPage8Next5, "igloocatalog/page8Next5");

		igloocatalogPage8Next5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage8Close6Button, igloocatalogPage8Close6, "igloocatalog/page8Close6");

		igloocatalogPage8Close6Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage8SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame2Buy2Button, igloocatalogPage8SecretClipFrame2Buy2, "igloocatalog/page8SecretClipFrame2Buy2");

		igloocatalogPage8SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame2Back3Button, igloocatalogPage8SecretClipFrame2Back3, "igloocatalog/page8SecretClipFrame2Back3");

		igloocatalogPage8SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		igloocatalogPage8SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame3Buy2Button, igloocatalogPage8SecretClipFrame3Buy2, "igloocatalog/page8SecretClipFrame3Buy2");

		igloocatalogPage8SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame3Back3Button, igloocatalogPage8SecretClipFrame3Back3, "igloocatalog/page8SecretClipFrame3Back3");

		igloocatalogPage8SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		igloocatalogPage8SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame4Button2Button, igloocatalogPage8SecretClipFrame4Button2, "igloocatalog/page8SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame4Buy3Button, igloocatalogPage8SecretClipFrame4Buy3, "igloocatalog/page8SecretClipFrame4Buy3");

		igloocatalogPage8SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage8SecretClipFrame4Back4Button, igloocatalogPage8SecretClipFrame4Back4, "igloocatalog/page8SecretClipFrame4Back4");

		igloocatalogPage8SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage9Buy1Button, igloocatalogPage9Buy1, "igloocatalog/page9Buy1");

		igloocatalogPage9Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2147);
		});

		addCatalogButtonStates(igloocatalogPage9Buy2Button, igloocatalogPage9Buy2, "igloocatalog/page9Buy2");

		igloocatalogPage9Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2148);
		});

		addCatalogButtonStates(igloocatalogPage9Buy3Button, igloocatalogPage9Buy3, "igloocatalog/page9Buy3");

		igloocatalogPage9Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2150);
		});

		addCatalogButtonStates(igloocatalogPage9Buy4Button, igloocatalogPage9Buy4, "igloocatalog/page9Buy4");

		igloocatalogPage9Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2151);
		});

		addCatalogButtonStates(igloocatalogPage9Buy5Button, igloocatalogPage9Buy5, "igloocatalog/page9Buy5");

		igloocatalogPage9Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2152);
		});

		addCatalogButtonStates(igloocatalogPage9Prev6Button, igloocatalogPage9Prev6, "igloocatalog/page9Prev6");

		igloocatalogPage9Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage9Next7Button, igloocatalogPage9Next7, "igloocatalog/page9Next7");

		igloocatalogPage9Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage9Close8Button, igloocatalogPage9Close8, "igloocatalog/page9Close8");

		igloocatalogPage9Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage9SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame2Buy2Button, igloocatalogPage9SecretClipFrame2Buy2, "igloocatalog/page9SecretClipFrame2Buy2");

		igloocatalogPage9SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame2Back3Button, igloocatalogPage9SecretClipFrame2Back3, "igloocatalog/page9SecretClipFrame2Back3");

		igloocatalogPage9SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		igloocatalogPage9SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame3Buy2Button, igloocatalogPage9SecretClipFrame3Buy2, "igloocatalog/page9SecretClipFrame3Buy2");

		igloocatalogPage9SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame3Back3Button, igloocatalogPage9SecretClipFrame3Back3, "igloocatalog/page9SecretClipFrame3Back3");

		igloocatalogPage9SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		igloocatalogPage9SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame4Button2Button, igloocatalogPage9SecretClipFrame4Button2, "igloocatalog/page9SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame4Buy3Button, igloocatalogPage9SecretClipFrame4Buy3, "igloocatalog/page9SecretClipFrame4Buy3");

		igloocatalogPage9SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage9SecretClipFrame4Back4Button, igloocatalogPage9SecretClipFrame4Back4, "igloocatalog/page9SecretClipFrame4Back4");

		igloocatalogPage9SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage10Buy1Button, igloocatalogPage10Buy1, "igloocatalog/page10Buy1");

		igloocatalogPage10Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2145);
		});

		addCatalogButtonStates(igloocatalogPage10Buy2Button, igloocatalogPage10Buy2, "igloocatalog/page10Buy2");

		igloocatalogPage10Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2146);
		});

		addCatalogButtonStates(igloocatalogPage10Buy3Button, igloocatalogPage10Buy3, "igloocatalog/page10Buy3");

		igloocatalogPage10Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2153);
		});

		addCatalogButtonStates(igloocatalogPage10Buy4Button, igloocatalogPage10Buy4, "igloocatalog/page10Buy4");

		igloocatalogPage10Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2154);
		});

		addCatalogButtonStates(igloocatalogPage10Buy5Button, igloocatalogPage10Buy5, "igloocatalog/page10Buy5");

		igloocatalogPage10Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2155);
		});

		addCatalogButtonStates(igloocatalogPage10Buy6Button, igloocatalogPage10Buy6, "igloocatalog/page10Buy6");

		igloocatalogPage10Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2156);
		});

		addCatalogButtonStates(igloocatalogPage10Prev7Button, igloocatalogPage10Prev7, "igloocatalog/page10Prev7");

		igloocatalogPage10Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage10Next8Button, igloocatalogPage10Next8, "igloocatalog/page10Next8");

		igloocatalogPage10Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage10Close9Button, igloocatalogPage10Close9, "igloocatalog/page10Close9");

		igloocatalogPage10Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage10SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame2Buy2Button, igloocatalogPage10SecretClipFrame2Buy2, "igloocatalog/page10SecretClipFrame2Buy2");

		igloocatalogPage10SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame2Back3Button, igloocatalogPage10SecretClipFrame2Back3, "igloocatalog/page10SecretClipFrame2Back3");

		igloocatalogPage10SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		igloocatalogPage10SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame3Buy2Button, igloocatalogPage10SecretClipFrame3Buy2, "igloocatalog/page10SecretClipFrame3Buy2");

		igloocatalogPage10SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame3Back3Button, igloocatalogPage10SecretClipFrame3Back3, "igloocatalog/page10SecretClipFrame3Back3");

		igloocatalogPage10SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		igloocatalogPage10SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame4Button2Button, igloocatalogPage10SecretClipFrame4Button2, "igloocatalog/page10SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame4Buy3Button, igloocatalogPage10SecretClipFrame4Buy3, "igloocatalog/page10SecretClipFrame4Buy3");

		igloocatalogPage10SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame4Back4Button, igloocatalogPage10SecretClipFrame4Back4, "igloocatalog/page10SecretClipFrame4Back4");

		igloocatalogPage10SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage11Buy1Button, igloocatalogPage11Buy1, "igloocatalog/page11Buy1");

		igloocatalogPage11Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2157);
		});

		addCatalogButtonStates(igloocatalogPage11Buy2Button, igloocatalogPage11Buy2, "igloocatalog/page11Buy2");

		igloocatalogPage11Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2158);
		});

		addCatalogButtonStates(igloocatalogPage11Buy3Button, igloocatalogPage11Buy3, "igloocatalog/page11Buy3");

		igloocatalogPage11Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2159);
		});

		addCatalogButtonStates(igloocatalogPage11Buy4Button, igloocatalogPage11Buy4, "igloocatalog/page11Buy4");

		igloocatalogPage11Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2160);
		});

		addCatalogButtonStates(igloocatalogPage11Buy5Button, igloocatalogPage11Buy5, "igloocatalog/page11Buy5");

		igloocatalogPage11Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2149);
		});

		addCatalogButtonStates(igloocatalogPage11Prev6Button, igloocatalogPage11Prev6, "igloocatalog/page11Prev6");

		igloocatalogPage11Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage11Next7Button, igloocatalogPage11Next7, "igloocatalog/page11Next7");

		igloocatalogPage11Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage11Close8Button, igloocatalogPage11Close8, "igloocatalog/page11Close8");

		igloocatalogPage11Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage11SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame2Buy2Button, igloocatalogPage11SecretClipFrame2Buy2, "igloocatalog/page11SecretClipFrame2Buy2");

		igloocatalogPage11SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame2Back3Button, igloocatalogPage11SecretClipFrame2Back3, "igloocatalog/page11SecretClipFrame2Back3");

		igloocatalogPage11SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		igloocatalogPage11SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame3Buy2Button, igloocatalogPage11SecretClipFrame3Buy2, "igloocatalog/page11SecretClipFrame3Buy2");

		igloocatalogPage11SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame3Back3Button, igloocatalogPage11SecretClipFrame3Back3, "igloocatalog/page11SecretClipFrame3Back3");

		igloocatalogPage11SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		igloocatalogPage11SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame4Button2Button, igloocatalogPage11SecretClipFrame4Button2, "igloocatalog/page11SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame4Buy3Button, igloocatalogPage11SecretClipFrame4Buy3, "igloocatalog/page11SecretClipFrame4Buy3");

		igloocatalogPage11SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage11SecretClipFrame4Back4Button, igloocatalogPage11SecretClipFrame4Back4, "igloocatalog/page11SecretClipFrame4Back4");

		igloocatalogPage11SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage12Buy1Button, igloocatalogPage12Buy1, "igloocatalog/page12Buy1");

		igloocatalogPage12Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 932);
		});

		addCatalogButtonStates(igloocatalogPage12Buy2Button, igloocatalogPage12Buy2, "igloocatalog/page12Buy2");

		igloocatalogPage12Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 933);
		});

		addCatalogButtonStates(igloocatalogPage12Buy3Button, igloocatalogPage12Buy3, "igloocatalog/page12Buy3");

		igloocatalogPage12Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 934);
		});

		addCatalogButtonStates(igloocatalogPage12Buy4Button, igloocatalogPage12Buy4, "igloocatalog/page12Buy4");

		igloocatalogPage12Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 134);
		});

		addCatalogButtonStates(igloocatalogPage12Buy5Button, igloocatalogPage12Buy5, "igloocatalog/page12Buy5");

		igloocatalogPage12Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 659);
		});

		addCatalogButtonStates(igloocatalogPage12Prev6Button, igloocatalogPage12Prev6, "igloocatalog/page12Prev6");

		igloocatalogPage12Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage12Next7Button, igloocatalogPage12Next7, "igloocatalog/page12Next7");

		igloocatalogPage12Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage12Close8Button, igloocatalogPage12Close8, "igloocatalog/page12Close8");

		igloocatalogPage12Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage12SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame2Buy2Button, igloocatalogPage12SecretClipFrame2Buy2, "igloocatalog/page12SecretClipFrame2Buy2");

		igloocatalogPage12SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame2Back3Button, igloocatalogPage12SecretClipFrame2Back3, "igloocatalog/page12SecretClipFrame2Back3");

		igloocatalogPage12SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		igloocatalogPage12SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame3Buy2Button, igloocatalogPage12SecretClipFrame3Buy2, "igloocatalog/page12SecretClipFrame3Buy2");

		igloocatalogPage12SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame3Back3Button, igloocatalogPage12SecretClipFrame3Back3, "igloocatalog/page12SecretClipFrame3Back3");

		igloocatalogPage12SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		igloocatalogPage12SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame4Button2Button, igloocatalogPage12SecretClipFrame4Button2, "igloocatalog/page12SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame4Buy3Button, igloocatalogPage12SecretClipFrame4Buy3, "igloocatalog/page12SecretClipFrame4Buy3");

		igloocatalogPage12SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage12SecretClipFrame4Back4Button, igloocatalogPage12SecretClipFrame4Back4, "igloocatalog/page12SecretClipFrame4Back4");

		igloocatalogPage12SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage13Buy1Button, igloocatalogPage13Buy1, "igloocatalog/page13Buy1");

		igloocatalogPage13Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 929);
		});

		addCatalogButtonStates(igloocatalogPage13Buy2Button, igloocatalogPage13Buy2, "igloocatalog/page13Buy2");

		igloocatalogPage13Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 930);
		});

		addCatalogButtonStates(igloocatalogPage13Buy3Button, igloocatalogPage13Buy3, "igloocatalog/page13Buy3");

		igloocatalogPage13Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 931);
		});

		addCatalogButtonStates(igloocatalogPage13Buy4Button, igloocatalogPage13Buy4, "igloocatalog/page13Buy4");

		igloocatalogPage13Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 935);
		});

		addCatalogButtonStates(igloocatalogPage13Prev5Button, igloocatalogPage13Prev5, "igloocatalog/page13Prev5");

		igloocatalogPage13Prev5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage13Next6Button, igloocatalogPage13Next6, "igloocatalog/page13Next6");

		igloocatalogPage13Next6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage13Close7Button, igloocatalogPage13Close7, "igloocatalog/page13Close7");

		igloocatalogPage13Close7Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage13SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame2Buy2Button, igloocatalogPage13SecretClipFrame2Buy2, "igloocatalog/page13SecretClipFrame2Buy2");

		igloocatalogPage13SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame2Back3Button, igloocatalogPage13SecretClipFrame2Back3, "igloocatalog/page13SecretClipFrame2Back3");

		igloocatalogPage13SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		igloocatalogPage13SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame3Buy2Button, igloocatalogPage13SecretClipFrame3Buy2, "igloocatalog/page13SecretClipFrame3Buy2");

		igloocatalogPage13SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame3Back3Button, igloocatalogPage13SecretClipFrame3Back3, "igloocatalog/page13SecretClipFrame3Back3");

		igloocatalogPage13SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		igloocatalogPage13SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame4Button2Button, igloocatalogPage13SecretClipFrame4Button2, "igloocatalog/page13SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame4Buy3Button, igloocatalogPage13SecretClipFrame4Buy3, "igloocatalog/page13SecretClipFrame4Buy3");

		igloocatalogPage13SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage13SecretClipFrame4Back4Button, igloocatalogPage13SecretClipFrame4Back4, "igloocatalog/page13SecretClipFrame4Back4");

		igloocatalogPage13SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage14Buy1Button, igloocatalogPage14Buy1, "igloocatalog/page14Buy1");

		igloocatalogPage14Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 30);
		});

		addCatalogButtonStates(igloocatalogPage14Buy2Button, igloocatalogPage14Buy2, "igloocatalog/page14Buy2");

		igloocatalogPage14Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 9);
		});

		addCatalogButtonStates(igloocatalogPage14Prev3Button, igloocatalogPage14Prev3, "igloocatalog/page14Prev3");

		igloocatalogPage14Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage14Next4Button, igloocatalogPage14Next4, "igloocatalog/page14Next4");

		igloocatalogPage14Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage14Close5Button, igloocatalogPage14Close5, "igloocatalog/page14Close5");

		igloocatalogPage14Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage14SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame2Buy2Button, igloocatalogPage14SecretClipFrame2Buy2, "igloocatalog/page14SecretClipFrame2Buy2");

		igloocatalogPage14SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame2Back3Button, igloocatalogPage14SecretClipFrame2Back3, "igloocatalog/page14SecretClipFrame2Back3");

		igloocatalogPage14SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		igloocatalogPage14SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame3Buy2Button, igloocatalogPage14SecretClipFrame3Buy2, "igloocatalog/page14SecretClipFrame3Buy2");

		igloocatalogPage14SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame3Back3Button, igloocatalogPage14SecretClipFrame3Back3, "igloocatalog/page14SecretClipFrame3Back3");

		igloocatalogPage14SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		igloocatalogPage14SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame4Button2Button, igloocatalogPage14SecretClipFrame4Button2, "igloocatalog/page14SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame4Buy3Button, igloocatalogPage14SecretClipFrame4Buy3, "igloocatalog/page14SecretClipFrame4Buy3");

		igloocatalogPage14SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage14SecretClipFrame4Back4Button, igloocatalogPage14SecretClipFrame4Back4, "igloocatalog/page14SecretClipFrame4Back4");

		igloocatalogPage14SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		igloocatalogPage15Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 2);
		});

		addCatalogButtonStates(igloocatalogPage15Buy2Button, igloocatalogPage15Buy2, "igloocatalog/page15Buy2");

		igloocatalogPage15Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 4);
		});

		addCatalogButtonStates(igloocatalogPage15Buy3Button, igloocatalogPage15Buy3, "igloocatalog/page15Buy3");

		igloocatalogPage15Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 2);
		});

		addCatalogButtonStates(igloocatalogPage15Buy4Button, igloocatalogPage15Buy4, "igloocatalog/page15Buy4");

		igloocatalogPage15Buy4Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 15);
		});

		addCatalogButtonStates(igloocatalogPage15Buy5Button, igloocatalogPage15Buy5, "igloocatalog/page15Buy5");

		igloocatalogPage15Buy5Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 7);
		});

		addCatalogButtonStates(igloocatalogPage15Buy6Button, igloocatalogPage15Buy6, "igloocatalog/page15Buy6");

		igloocatalogPage15Buy6Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 16);
		});

		addCatalogButtonStates(igloocatalogPage15Buy7Button, igloocatalogPage15Buy7, "igloocatalog/page15Buy7");

		igloocatalogPage15Buy7Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 23);
		});

		addCatalogButtonStates(igloocatalogPage15Buy8Button, igloocatalogPage15Buy8, "igloocatalog/page15Buy8");

		igloocatalogPage15Buy8Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 19);
		});

		addCatalogButtonStates(igloocatalogPage15Buy9Button, igloocatalogPage15Buy9, "igloocatalog/page15Buy9");

		igloocatalogPage15Buy9Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 11);
		});

		igloocatalogPage15Secret10Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 3);
		});

		addCatalogButtonStates(igloocatalogPage15Prev11Button, igloocatalogPage15Prev11, "igloocatalog/page15Prev11");

		igloocatalogPage15Prev11Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage15Next12Button, igloocatalogPage15Next12, "igloocatalog/page15Next12");

		igloocatalogPage15Next12Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage15Close13Button, igloocatalogPage15Close13, "igloocatalog/page15Close13");

		igloocatalogPage15Close13Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage15SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame2Buy2Button, igloocatalogPage15SecretClipFrame2Buy2, "igloocatalog/page15SecretClipFrame2Buy2");

		igloocatalogPage15SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame2Back3Button, igloocatalogPage15SecretClipFrame2Back3, "igloocatalog/page15SecretClipFrame2Back3");

		igloocatalogPage15SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 1);
		});

		igloocatalogPage15SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame3Buy2Button, igloocatalogPage15SecretClipFrame3Buy2, "igloocatalog/page15SecretClipFrame3Buy2");

		igloocatalogPage15SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame3Back3Button, igloocatalogPage15SecretClipFrame3Back3, "igloocatalog/page15SecretClipFrame3Back3");

		igloocatalogPage15SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 1);
		});

		igloocatalogPage15SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame4Button2Button, igloocatalogPage15SecretClipFrame4Button2, "igloocatalog/page15SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame4Buy3Button, igloocatalogPage15SecretClipFrame4Buy3, "igloocatalog/page15SecretClipFrame4Buy3");

		igloocatalogPage15SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage15SecretClipFrame4Back4Button, igloocatalogPage15SecretClipFrame4Back4, "igloocatalog/page15SecretClipFrame4Back4");

		igloocatalogPage15SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage16Buy1Button, igloocatalogPage16Buy1, "igloocatalog/page16Buy1");

		igloocatalogPage16Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooLocation", 4);
		});

		addCatalogButtonStates(igloocatalogPage16Prev2Button, igloocatalogPage16Prev2, "igloocatalog/page16Prev2");

		igloocatalogPage16Prev2Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage16Next3Button, igloocatalogPage16Next3, "igloocatalog/page16Next3");

		igloocatalogPage16Next3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage16Close4Button, igloocatalogPage16Close4, "igloocatalog/page16Close4");

		igloocatalogPage16Close4Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage16SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame2Buy2Button, igloocatalogPage16SecretClipFrame2Buy2, "igloocatalog/page16SecretClipFrame2Buy2");

		igloocatalogPage16SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame2Back3Button, igloocatalogPage16SecretClipFrame2Back3, "igloocatalog/page16SecretClipFrame2Back3");

		igloocatalogPage16SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip, 1);
		});

		igloocatalogPage16SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame3Buy2Button, igloocatalogPage16SecretClipFrame3Buy2, "igloocatalog/page16SecretClipFrame3Buy2");

		igloocatalogPage16SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame3Back3Button, igloocatalogPage16SecretClipFrame3Back3, "igloocatalog/page16SecretClipFrame3Back3");

		igloocatalogPage16SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip, 1);
		});

		igloocatalogPage16SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame4Button2Button, igloocatalogPage16SecretClipFrame4Button2, "igloocatalog/page16SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame4Buy3Button, igloocatalogPage16SecretClipFrame4Buy3, "igloocatalog/page16SecretClipFrame4Buy3");

		igloocatalogPage16SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage16SecretClipFrame4Back4Button, igloocatalogPage16SecretClipFrame4Back4, "igloocatalog/page16SecretClipFrame4Back4");

		igloocatalogPage16SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage17Buy1Button, igloocatalogPage17Buy1, "igloocatalog/page17Buy1");

		igloocatalogPage17Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooLocation", 2);
		});

		addCatalogButtonStates(igloocatalogPage17Prev2Button, igloocatalogPage17Prev2, "igloocatalog/page17Prev2");

		igloocatalogPage17Prev2Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage17Next3Button, igloocatalogPage17Next3, "igloocatalog/page17Next3");

		igloocatalogPage17Next3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage17Close4Button, igloocatalogPage17Close4, "igloocatalog/page17Close4");

		igloocatalogPage17Close4Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage17SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame2Buy2Button, igloocatalogPage17SecretClipFrame2Buy2, "igloocatalog/page17SecretClipFrame2Buy2");

		igloocatalogPage17SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame2Back3Button, igloocatalogPage17SecretClipFrame2Back3, "igloocatalog/page17SecretClipFrame2Back3");

		igloocatalogPage17SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		igloocatalogPage17SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame3Buy2Button, igloocatalogPage17SecretClipFrame3Buy2, "igloocatalog/page17SecretClipFrame3Buy2");

		igloocatalogPage17SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame3Back3Button, igloocatalogPage17SecretClipFrame3Back3, "igloocatalog/page17SecretClipFrame3Back3");

		igloocatalogPage17SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		igloocatalogPage17SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame4Button2Button, igloocatalogPage17SecretClipFrame4Button2, "igloocatalog/page17SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame4Buy3Button, igloocatalogPage17SecretClipFrame4Buy3, "igloocatalog/page17SecretClipFrame4Buy3");

		igloocatalogPage17SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage17SecretClipFrame4Back4Button, igloocatalogPage17SecretClipFrame4Back4, "igloocatalog/page17SecretClipFrame4Back4");

		igloocatalogPage17SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage18Buy1Button, igloocatalogPage18Buy1, "igloocatalog/page18Buy1");

		igloocatalogPage18Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooLocation", 3);
		});

		addCatalogButtonStates(igloocatalogPage18Prev2Button, igloocatalogPage18Prev2, "igloocatalog/page18Prev2");

		igloocatalogPage18Prev2Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage18Next3Button, igloocatalogPage18Next3, "igloocatalog/page18Next3");

		igloocatalogPage18Next3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage18Close4Button, igloocatalogPage18Close4, "igloocatalog/page18Close4");

		igloocatalogPage18Close4Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage18SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page18SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame2Buy2Button, igloocatalogPage18SecretClipFrame2Buy2, "igloocatalog/page18SecretClipFrame2Buy2");

		igloocatalogPage18SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame2Back3Button, igloocatalogPage18SecretClipFrame2Back3, "igloocatalog/page18SecretClipFrame2Back3");

		igloocatalogPage18SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page18SecretClip, 1);
		});

		igloocatalogPage18SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page18SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame3Buy2Button, igloocatalogPage18SecretClipFrame3Buy2, "igloocatalog/page18SecretClipFrame3Buy2");

		igloocatalogPage18SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame3Back3Button, igloocatalogPage18SecretClipFrame3Back3, "igloocatalog/page18SecretClipFrame3Back3");

		igloocatalogPage18SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page18SecretClip, 1);
		});

		igloocatalogPage18SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page18SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame4Button2Button, igloocatalogPage18SecretClipFrame4Button2, "igloocatalog/page18SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame4Buy3Button, igloocatalogPage18SecretClipFrame4Buy3, "igloocatalog/page18SecretClipFrame4Buy3");

		igloocatalogPage18SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage18SecretClipFrame4Back4Button, igloocatalogPage18SecretClipFrame4Back4, "igloocatalog/page18SecretClipFrame4Back4");

		igloocatalogPage18SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page18SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage19Buy1Button, igloocatalogPage19Buy1, "igloocatalog/page19Buy1");

		igloocatalogPage19Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2126);
		});

		addCatalogButtonStates(igloocatalogPage19Buy2Button, igloocatalogPage19Buy2, "igloocatalog/page19Buy2");

		igloocatalogPage19Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2135);
		});

		addCatalogButtonStates(igloocatalogPage19Buy3Button, igloocatalogPage19Buy3, "igloocatalog/page19Buy3");

		igloocatalogPage19Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2136);
		});

		addCatalogButtonStates(igloocatalogPage19Buy4Button, igloocatalogPage19Buy4, "igloocatalog/page19Buy4");

		igloocatalogPage19Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2138);
		});

		addCatalogButtonStates(igloocatalogPage19Buy5Button, igloocatalogPage19Buy5, "igloocatalog/page19Buy5");

		igloocatalogPage19Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2140);
		});

		addCatalogButtonStates(igloocatalogPage19Prev6Button, igloocatalogPage19Prev6, "igloocatalog/page19Prev6");

		igloocatalogPage19Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage19Next7Button, igloocatalogPage19Next7, "igloocatalog/page19Next7");

		igloocatalogPage19Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage19Close8Button, igloocatalogPage19Close8, "igloocatalog/page19Close8");

		igloocatalogPage19Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage19SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page19SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame2Buy2Button, igloocatalogPage19SecretClipFrame2Buy2, "igloocatalog/page19SecretClipFrame2Buy2");

		igloocatalogPage19SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame2Back3Button, igloocatalogPage19SecretClipFrame2Back3, "igloocatalog/page19SecretClipFrame2Back3");

		igloocatalogPage19SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page19SecretClip, 1);
		});

		igloocatalogPage19SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page19SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame3Buy2Button, igloocatalogPage19SecretClipFrame3Buy2, "igloocatalog/page19SecretClipFrame3Buy2");

		igloocatalogPage19SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame3Back3Button, igloocatalogPage19SecretClipFrame3Back3, "igloocatalog/page19SecretClipFrame3Back3");

		igloocatalogPage19SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page19SecretClip, 1);
		});

		igloocatalogPage19SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page19SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame4Button2Button, igloocatalogPage19SecretClipFrame4Button2, "igloocatalog/page19SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame4Buy3Button, igloocatalogPage19SecretClipFrame4Buy3, "igloocatalog/page19SecretClipFrame4Buy3");

		igloocatalogPage19SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage19SecretClipFrame4Back4Button, igloocatalogPage19SecretClipFrame4Back4, "igloocatalog/page19SecretClipFrame4Back4");

		igloocatalogPage19SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page19SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage20Buy1Button, igloocatalogPage20Buy1, "igloocatalog/page20Buy1");

		igloocatalogPage20Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2142);
		});

		addCatalogButtonStates(igloocatalogPage20Buy2Button, igloocatalogPage20Buy2, "igloocatalog/page20Buy2");

		igloocatalogPage20Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2143);
		});

		addCatalogButtonStates(igloocatalogPage20Buy3Button, igloocatalogPage20Buy3, "igloocatalog/page20Buy3");

		igloocatalogPage20Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2144);
		});

		addCatalogButtonStates(igloocatalogPage20Buy4Button, igloocatalogPage20Buy4, "igloocatalog/page20Buy4");

		igloocatalogPage20Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2137);
		});

		addCatalogButtonStates(igloocatalogPage20Buy5Button, igloocatalogPage20Buy5, "igloocatalog/page20Buy5");

		igloocatalogPage20Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2141);
		});

		addCatalogButtonStates(igloocatalogPage20Buy6Button, igloocatalogPage20Buy6, "igloocatalog/page20Buy6");

		igloocatalogPage20Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 2139);
		});

		addCatalogButtonStates(igloocatalogPage20Prev7Button, igloocatalogPage20Prev7, "igloocatalog/page20Prev7");

		igloocatalogPage20Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage20Next8Button, igloocatalogPage20Next8, "igloocatalog/page20Next8");

		igloocatalogPage20Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage20Close9Button, igloocatalogPage20Close9, "igloocatalog/page20Close9");

		igloocatalogPage20Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage20SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page20SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame2Buy2Button, igloocatalogPage20SecretClipFrame2Buy2, "igloocatalog/page20SecretClipFrame2Buy2");

		igloocatalogPage20SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame2Back3Button, igloocatalogPage20SecretClipFrame2Back3, "igloocatalog/page20SecretClipFrame2Back3");

		igloocatalogPage20SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page20SecretClip, 1);
		});

		igloocatalogPage20SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page20SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame3Buy2Button, igloocatalogPage20SecretClipFrame3Buy2, "igloocatalog/page20SecretClipFrame3Buy2");

		igloocatalogPage20SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame3Back3Button, igloocatalogPage20SecretClipFrame3Back3, "igloocatalog/page20SecretClipFrame3Back3");

		igloocatalogPage20SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page20SecretClip, 1);
		});

		igloocatalogPage20SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page20SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame4Button2Button, igloocatalogPage20SecretClipFrame4Button2, "igloocatalog/page20SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame4Buy3Button, igloocatalogPage20SecretClipFrame4Buy3, "igloocatalog/page20SecretClipFrame4Buy3");

		igloocatalogPage20SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage20SecretClipFrame4Back4Button, igloocatalogPage20SecretClipFrame4Back4, "igloocatalog/page20SecretClipFrame4Back4");

		igloocatalogPage20SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page20SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage21Buy1Button, igloocatalogPage21Buy1, "igloocatalog/page21Buy1");

		igloocatalogPage21Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 922);
		});

		addCatalogButtonStates(igloocatalogPage21Buy2Button, igloocatalogPage21Buy2, "igloocatalog/page21Buy2");

		igloocatalogPage21Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 917);
		});

		addCatalogButtonStates(igloocatalogPage21Buy3Button, igloocatalogPage21Buy3, "igloocatalog/page21Buy3");

		igloocatalogPage21Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 915);
		});

		addCatalogButtonStates(igloocatalogPage21Buy4Button, igloocatalogPage21Buy4, "igloocatalog/page21Buy4");

		igloocatalogPage21Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 916);
		});

		addCatalogButtonStates(igloocatalogPage21Prev5Button, igloocatalogPage21Prev5, "igloocatalog/page21Prev5");

		igloocatalogPage21Prev5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage21Next6Button, igloocatalogPage21Next6, "igloocatalog/page21Next6");

		igloocatalogPage21Next6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage21Close7Button, igloocatalogPage21Close7, "igloocatalog/page21Close7");

		igloocatalogPage21Close7Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage21SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page21SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame2Buy2Button, igloocatalogPage21SecretClipFrame2Buy2, "igloocatalog/page21SecretClipFrame2Buy2");

		igloocatalogPage21SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame2Back3Button, igloocatalogPage21SecretClipFrame2Back3, "igloocatalog/page21SecretClipFrame2Back3");

		igloocatalogPage21SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page21SecretClip, 1);
		});

		igloocatalogPage21SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page21SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame3Buy2Button, igloocatalogPage21SecretClipFrame3Buy2, "igloocatalog/page21SecretClipFrame3Buy2");

		igloocatalogPage21SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame3Back3Button, igloocatalogPage21SecretClipFrame3Back3, "igloocatalog/page21SecretClipFrame3Back3");

		igloocatalogPage21SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page21SecretClip, 1);
		});

		igloocatalogPage21SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page21SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame4Button2Button, igloocatalogPage21SecretClipFrame4Button2, "igloocatalog/page21SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame4Buy3Button, igloocatalogPage21SecretClipFrame4Buy3, "igloocatalog/page21SecretClipFrame4Buy3");

		igloocatalogPage21SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage21SecretClipFrame4Back4Button, igloocatalogPage21SecretClipFrame4Back4, "igloocatalog/page21SecretClipFrame4Back4");

		igloocatalogPage21SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page21SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage22Buy1Button, igloocatalogPage22Buy1, "igloocatalog/page22Buy1");

		igloocatalogPage22Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 918);
		});

		addCatalogButtonStates(igloocatalogPage22Buy2Button, igloocatalogPage22Buy2, "igloocatalog/page22Buy2");

		igloocatalogPage22Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 919);
		});

		addCatalogButtonStates(igloocatalogPage22Buy3Button, igloocatalogPage22Buy3, "igloocatalog/page22Buy3");

		igloocatalogPage22Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 921);
		});

		addCatalogButtonStates(igloocatalogPage22Buy4Button, igloocatalogPage22Buy4, "igloocatalog/page22Buy4");

		igloocatalogPage22Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 452);
		});

		addCatalogButtonStates(igloocatalogPage22Buy5Button, igloocatalogPage22Buy5, "igloocatalog/page22Buy5");

		igloocatalogPage22Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 758);
		});

		addCatalogButtonStates(igloocatalogPage22Buy6Button, igloocatalogPage22Buy6, "igloocatalog/page22Buy6");

		igloocatalogPage22Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 597);
		});

		addCatalogButtonStates(igloocatalogPage22Buy7Button, igloocatalogPage22Buy7, "igloocatalog/page22Buy7");

		igloocatalogPage22Buy7Button.on("pointerup", () => {
			buyIglooItem("Furniture", 920);
		});

		addCatalogButtonStates(igloocatalogPage22Prev8Button, igloocatalogPage22Prev8, "igloocatalog/page22Prev8");

		igloocatalogPage22Prev8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage22Next9Button, igloocatalogPage22Next9, "igloocatalog/page22Next9");

		igloocatalogPage22Next9Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage22Close10Button, igloocatalogPage22Close10, "igloocatalog/page22Close10");

		igloocatalogPage22Close10Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage22SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page22SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame2Buy2Button, igloocatalogPage22SecretClipFrame2Buy2, "igloocatalog/page22SecretClipFrame2Buy2");

		igloocatalogPage22SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 838);
		});

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame2Back3Button, igloocatalogPage22SecretClipFrame2Back3, "igloocatalog/page22SecretClipFrame2Back3");

		igloocatalogPage22SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page22SecretClip, 1);
		});

		igloocatalogPage22SecretClipFrame3Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page22SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame3Buy2Button, igloocatalogPage22SecretClipFrame3Buy2, "igloocatalog/page22SecretClipFrame3Buy2");

		igloocatalogPage22SecretClipFrame3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame3Back3Button, igloocatalogPage22SecretClipFrame3Back3, "igloocatalog/page22SecretClipFrame3Back3");

		igloocatalogPage22SecretClipFrame3Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page22SecretClip, 1);
		});

		igloocatalogPage22SecretClipFrame4Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page22SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame4Button2Button, igloocatalogPage22SecretClipFrame4Button2, "igloocatalog/page22SecretClipFrame4Button2");

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame4Buy3Button, igloocatalogPage22SecretClipFrame4Buy3, "igloocatalog/page22SecretClipFrame4Buy3");

		igloocatalogPage22SecretClipFrame4Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 31);
		});

		addCatalogButtonStates(igloocatalogPage22SecretClipFrame4Back4Button, igloocatalogPage22SecretClipFrame4Back4, "igloocatalog/page22SecretClipFrame4Back4");

		igloocatalogPage22SecretClipFrame4Back4Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page22SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage23Prev1Button, igloocatalogPage23Prev1, "igloocatalog/page23Prev1");

		igloocatalogPage23Prev1Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage23Close2Button, igloocatalogPage23Close2, "igloocatalog/page23Close2");

		igloocatalogPage23Close2Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_IGLOO);
	}
}
