import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, addCatalogSecretStars, buyCatalogItem, createCatalogClip, goToCatalogPage, loadCatalogSecretStars, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_LIGHT } from '../../sceneNames.js';

export class LightCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_LIGHT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lightcatalog",
			paths: ["assets/catalogs/light/lightcatalog.json"]
		});

		loadCatalogSecretStars(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// lightcatalogBlocker
		const lightcatalogBlocker = this.add.zone(0, 0, 1520, 960);
		lightcatalogBlocker.setOrigin(0, 0);

		// lightcatalogPage1Art
		const lightcatalogPage1Art = this.add.image(0, 0, "lightcatalog", "lightcatalog/page1Art");
		lightcatalogPage1Art.setOrigin(0, 0);

		// lightcatalogPage1Next
		const lightcatalogPage1Next = this.add.image(1017, 625, "lightcatalog", "lightcatalog/page1Next");
		lightcatalogPage1Next.setOrigin(0, 0);

		// lightcatalogPage1NextButton
		const lightcatalogPage1NextButton = this.add.zone(998, 626, 120, 222);
		lightcatalogPage1NextButton.setOrigin(0, 0);

		// lightcatalogPage1Close
		const lightcatalogPage1Close = this.add.image(1098, 23, "lightcatalog", "lightcatalog/page1Close");
		lightcatalogPage1Close.setOrigin(0, 0);

		// lightcatalogPage1CloseButton
		const lightcatalogPage1CloseButton = this.add.zone(1098, 23, 46, 46);
		lightcatalogPage1CloseButton.setOrigin(0, 0);

		// lightcatalogPage1
		const lightcatalogPage1 = this.add.container(0, 0, [
			lightcatalogPage1Art,
			lightcatalogPage1Next,
			lightcatalogPage1NextButton,
			lightcatalogPage1Close,
			lightcatalogPage1CloseButton
		]);

		// lightcatalogPage2Art1
		const lightcatalogPage2Art1 = this.add.image(0, 0, "lightcatalog", "lightcatalog/page2Art1");
		lightcatalogPage2Art1.setOrigin(0, 0);

		// lightcatalogPage2SecretButton
		const lightcatalogPage2SecretButton = this.add.zone(430, 83, 98, 102);
		lightcatalogPage2SecretButton.setOrigin(0, 0);

		// lightcatalogPage2Buy1
		const lightcatalogPage2Buy1 = this.add.image(186, 159, "lightcatalog", "lightcatalog/page2Buy1");
		lightcatalogPage2Buy1.setOrigin(0, 0);

		// lightcatalogPage2Buy1Button
		const lightcatalogPage2Buy1Button = this.add.zone(186, 159, 154, 43);
		lightcatalogPage2Buy1Button.setOrigin(0, 0);

		// lightcatalogPage2Art2
		const lightcatalogPage2Art2 = this.add.image(248, 173, "lightcatalog", "lightcatalog/page2Art2");
		lightcatalogPage2Art2.setOrigin(0, 0);

		// lightcatalogPage2Buy2
		const lightcatalogPage2Buy2 = this.add.image(182, 415, "lightcatalog", "lightcatalog/page2Buy2");
		lightcatalogPage2Buy2.setOrigin(0, 0);

		// lightcatalogPage2Buy2Button
		const lightcatalogPage2Buy2Button = this.add.zone(182, 415, 154, 43);
		lightcatalogPage2Buy2Button.setOrigin(0, 0);

		// lightcatalogPage2Art3
		const lightcatalogPage2Art3 = this.add.image(244, 429, "lightcatalog", "lightcatalog/page2Art3");
		lightcatalogPage2Art3.setOrigin(0, 0);

		// lightcatalogPage2Buy3
		const lightcatalogPage2Buy3 = this.add.image(352, 649, "lightcatalog", "lightcatalog/page2Buy3");
		lightcatalogPage2Buy3.setOrigin(0, 0);

		// lightcatalogPage2Buy3Button
		const lightcatalogPage2Buy3Button = this.add.zone(352, 649, 154, 43);
		lightcatalogPage2Buy3Button.setOrigin(0, 0);

		// lightcatalogPage2Art4
		const lightcatalogPage2Art4 = this.add.image(412, 663, "lightcatalog", "lightcatalog/page2Art4");
		lightcatalogPage2Art4.setOrigin(0, 0);

		// lightcatalogPage2Previous
		const lightcatalogPage2Previous = this.add.image(76, 625, "lightcatalog", "lightcatalog/page2Previous");
		lightcatalogPage2Previous.setOrigin(0, 0);

		// lightcatalogPage2PreviousButton
		const lightcatalogPage2PreviousButton = this.add.zone(77, 626, 120, 223);
		lightcatalogPage2PreviousButton.setOrigin(0, 0);

		// lightcatalogPage2Next
		const lightcatalogPage2Next = this.add.image(1338, 626, "lightcatalog", "lightcatalog/page2Next");
		lightcatalogPage2Next.setOrigin(0, 0);

		// lightcatalogPage2NextButton
		const lightcatalogPage2NextButton = this.add.zone(1318, 627, 121, 222);
		lightcatalogPage2NextButton.setOrigin(0, 0);

		// lightcatalogPage2Close
		const lightcatalogPage2Close = this.add.image(1409, 20, "lightcatalog", "lightcatalog/page2Close");
		lightcatalogPage2Close.setOrigin(0, 0);

		// lightcatalogPage2CloseButton
		const lightcatalogPage2CloseButton = this.add.zone(1409, 20, 47, 47);
		lightcatalogPage2CloseButton.setOrigin(0, 0);

		// lightcatalogPage2Art5
		const lightcatalogPage2Art5 = this.add.image(712, 49, "lightcatalog", "lightcatalog/page2Art5");
		lightcatalogPage2Art5.setOrigin(0, 0);

		// lightcatalogPage2Art6
		const lightcatalogPage2Art6 = this.add.image(779, 836, "lightcatalog", "lightcatalog/page2Art6");
		lightcatalogPage2Art6.setOrigin(0, 0);

		// lightcatalogPage2Coins
		const lightcatalogPage2Coins = this.add.text(792.46, 866.28, "YOUR COINS: " + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "27.53px",
			color: "#312412",
			align: "center",
			fixedWidth: 184.62,
			wordWrap: { width: 184.62 }
		});

		// lightcatalogPage2Art7
		const lightcatalogPage2Art7 = this.add.image(778, 834, "lightcatalog", "lightcatalog/page2Art7");
		lightcatalogPage2Art7.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame1
		const lightcatalogPage2SecretClipFrame1 = this.add.container(0, 0);

		// lightcatalogPage2SecretClipFrame2Art1
		const lightcatalogPage2SecretClipFrame2Art1 = this.add.image(0, 3, "lightcatalog", "lightcatalog/page2SecretClipFrame2Art1");
		lightcatalogPage2SecretClipFrame2Art1.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Secret1Button
		const lightcatalogPage2SecretClipFrame2Secret1Button = this.add.zone(505, 178, 530, 550);
		lightcatalogPage2SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Art2
		const lightcatalogPage2SecretClipFrame2Art2 = this.add.image(511, 181, "lightcatalog", "lightcatalog/page2SecretClipFrame2Art2");
		lightcatalogPage2SecretClipFrame2Art2.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Buy
		const lightcatalogPage2SecretClipFrame2Buy = this.add.image(700, 576, "lightcatalog", "lightcatalog/page2SecretClipFrame2Buy");
		lightcatalogPage2SecretClipFrame2Buy.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2BuyButton
		const lightcatalogPage2SecretClipFrame2BuyButton = this.add.zone(700, 576, 154, 43);
		lightcatalogPage2SecretClipFrame2BuyButton.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Art3
		const lightcatalogPage2SecretClipFrame2Art3 = this.add.image(761, 590, "lightcatalog", "lightcatalog/page2SecretClipFrame2Art3");
		lightcatalogPage2SecretClipFrame2Art3.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Secret2
		const lightcatalogPage2SecretClipFrame2Secret2 = this.add.image(996, 172, "lightcatalog", "lightcatalog/page2SecretClipFrame2Secret2");
		lightcatalogPage2SecretClipFrame2Secret2.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Secret2Button
		const lightcatalogPage2SecretClipFrame2Secret2Button = this.add.zone(996, 172, 47, 47);
		lightcatalogPage2SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2Art4
		const lightcatalogPage2SecretClipFrame2Art4 = this.add.image(522, 196, "lightcatalog", "lightcatalog/page2SecretClipFrame2Art4");
		lightcatalogPage2SecretClipFrame2Art4.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame2
		const lightcatalogPage2SecretClipFrame2 = this.add.container(0, 0, [
			lightcatalogPage2SecretClipFrame2Art1,
			lightcatalogPage2SecretClipFrame2Secret1Button,
			lightcatalogPage2SecretClipFrame2Art2,
			lightcatalogPage2SecretClipFrame2Buy,
			lightcatalogPage2SecretClipFrame2BuyButton,
			lightcatalogPage2SecretClipFrame2Art3,
			lightcatalogPage2SecretClipFrame2Secret2,
			lightcatalogPage2SecretClipFrame2Secret2Button,
			lightcatalogPage2SecretClipFrame2Art4
		]);

		// lightcatalogPage2SecretClipFrame3Art1
		const lightcatalogPage2SecretClipFrame3Art1 = this.add.image(0, 3, "lightcatalog", "lightcatalog/page2SecretClipFrame3Art1");
		lightcatalogPage2SecretClipFrame3Art1.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3Secret1Button
		const lightcatalogPage2SecretClipFrame3Secret1Button = this.add.zone(504, 180, 528, 541);
		lightcatalogPage2SecretClipFrame3Secret1Button.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3Art2
		const lightcatalogPage2SecretClipFrame3Art2 = this.add.image(511, 181, "lightcatalog", "lightcatalog/page2SecretClipFrame3Art2");
		lightcatalogPage2SecretClipFrame3Art2.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3Buy
		const lightcatalogPage2SecretClipFrame3Buy = this.add.image(692, 578, "lightcatalog", "lightcatalog/page2SecretClipFrame3Buy");
		lightcatalogPage2SecretClipFrame3Buy.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3BuyButton
		const lightcatalogPage2SecretClipFrame3BuyButton = this.add.zone(692, 578, 154, 43);
		lightcatalogPage2SecretClipFrame3BuyButton.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3Art3
		const lightcatalogPage2SecretClipFrame3Art3 = this.add.image(522, 196, "lightcatalog", "lightcatalog/page2SecretClipFrame3Art3");
		lightcatalogPage2SecretClipFrame3Art3.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3Secret2
		const lightcatalogPage2SecretClipFrame3Secret2 = this.add.image(993, 169, "lightcatalog", "lightcatalog/page2SecretClipFrame3Secret2");
		lightcatalogPage2SecretClipFrame3Secret2.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3Secret2Button
		const lightcatalogPage2SecretClipFrame3Secret2Button = this.add.zone(993, 169, 46, 46);
		lightcatalogPage2SecretClipFrame3Secret2Button.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame3
		const lightcatalogPage2SecretClipFrame3 = this.add.container(0, 0, [
			lightcatalogPage2SecretClipFrame3Art1,
			lightcatalogPage2SecretClipFrame3Secret1Button,
			lightcatalogPage2SecretClipFrame3Art2,
			lightcatalogPage2SecretClipFrame3Buy,
			lightcatalogPage2SecretClipFrame3BuyButton,
			lightcatalogPage2SecretClipFrame3Art3,
			lightcatalogPage2SecretClipFrame3Secret2,
			lightcatalogPage2SecretClipFrame3Secret2Button
		]);

		// lightcatalogPage2SecretClipFrame4Art
		const lightcatalogPage2SecretClipFrame4Art = this.add.image(0, 3, "lightcatalog", "lightcatalog/page2SecretClipFrame4Art");
		lightcatalogPage2SecretClipFrame4Art.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame4
		const lightcatalogPage2SecretClipFrame4 = this.add.container(0, 0, [
			lightcatalogPage2SecretClipFrame4Art
		]);

		// lightcatalogPage2SecretClipFrame5Art
		const lightcatalogPage2SecretClipFrame5Art = this.add.image(0, 3, "lightcatalog", "lightcatalog/page2SecretClipFrame5Art");
		lightcatalogPage2SecretClipFrame5Art.setOrigin(0, 0);

		// lightcatalogPage2SecretClipFrame5
		const lightcatalogPage2SecretClipFrame5 = this.add.container(0, 0, [
			lightcatalogPage2SecretClipFrame5Art
		]);

		// lightcatalogPage2
		const lightcatalogPage2 = this.add.container(0, 0, [
			lightcatalogPage2Art1,
			lightcatalogPage2SecretButton,
			lightcatalogPage2Buy1,
			lightcatalogPage2Buy1Button,
			lightcatalogPage2Art2,
			lightcatalogPage2Buy2,
			lightcatalogPage2Buy2Button,
			lightcatalogPage2Art3,
			lightcatalogPage2Buy3,
			lightcatalogPage2Buy3Button,
			lightcatalogPage2Art4,
			lightcatalogPage2Previous,
			lightcatalogPage2PreviousButton,
			lightcatalogPage2Next,
			lightcatalogPage2NextButton,
			lightcatalogPage2Close,
			lightcatalogPage2CloseButton,
			lightcatalogPage2Art5,
			lightcatalogPage2Art6,
			lightcatalogPage2Coins,
			lightcatalogPage2Art7,
			lightcatalogPage2SecretClipFrame1,
			lightcatalogPage2SecretClipFrame2,
			lightcatalogPage2SecretClipFrame3,
			lightcatalogPage2SecretClipFrame4,
			lightcatalogPage2SecretClipFrame5
		]);
		lightcatalogPage2.visible = false;

		// lightcatalogPage3Art1
		const lightcatalogPage3Art1 = this.add.image(0, 0, "lightcatalog", "lightcatalog/page3Art1");
		lightcatalogPage3Art1.setOrigin(0, 0);

		// lightcatalogPage3SecretButton
		const lightcatalogPage3SecretButton = this.add.zone(556, 55, 98, 102);
		lightcatalogPage3SecretButton.setOrigin(0, 0);

		// lightcatalogPage3Art2
		const lightcatalogPage3Art2 = this.add.image(78, 33, "lightcatalog", "lightcatalog/page3Art2");
		lightcatalogPage3Art2.setOrigin(0, 0);

		// lightcatalogPage3Buy1
		const lightcatalogPage3Buy1 = this.add.image(244, 199, "lightcatalog", "lightcatalog/page3Buy1");
		lightcatalogPage3Buy1.setOrigin(0, 0);

		// lightcatalogPage3Buy1Button
		const lightcatalogPage3Buy1Button = this.add.zone(244, 199, 154, 43);
		lightcatalogPage3Buy1Button.setOrigin(0, 0);

		// lightcatalogPage3Art3
		const lightcatalogPage3Art3 = this.add.image(304, 213, "lightcatalog", "lightcatalog/page3Art3");
		lightcatalogPage3Art3.setOrigin(0, 0);

		// lightcatalogPage3Buy2
		const lightcatalogPage3Buy2 = this.add.image(406, 747, "lightcatalog", "lightcatalog/page3Buy2");
		lightcatalogPage3Buy2.setOrigin(0, 0);

		// lightcatalogPage3Buy2Button
		const lightcatalogPage3Buy2Button = this.add.zone(406, 747, 154, 43);
		lightcatalogPage3Buy2Button.setOrigin(0, 0);

		// lightcatalogPage3Art4
		const lightcatalogPage3Art4 = this.add.image(468, 761, "lightcatalog", "lightcatalog/page3Art4");
		lightcatalogPage3Art4.setOrigin(0, 0);

		// lightcatalogPage3Buy3
		const lightcatalogPage3Buy3 = this.add.image(990, 737, "lightcatalog", "lightcatalog/page3Buy3");
		lightcatalogPage3Buy3.setOrigin(0, 0);

		// lightcatalogPage3Buy3Button
		const lightcatalogPage3Buy3Button = this.add.zone(990, 737, 154, 43);
		lightcatalogPage3Buy3Button.setOrigin(0, 0);

		// lightcatalogPage3Art5
		const lightcatalogPage3Art5 = this.add.image(1050, 751, "lightcatalog", "lightcatalog/page3Art5");
		lightcatalogPage3Art5.setOrigin(0, 0);

		// lightcatalogPage3Buy4
		const lightcatalogPage3Buy4 = this.add.image(1068, 401, "lightcatalog", "lightcatalog/page3Buy4");
		lightcatalogPage3Buy4.setOrigin(0, 0);

		// lightcatalogPage3Buy4Button
		const lightcatalogPage3Buy4Button = this.add.zone(1068, 401, 154, 43);
		lightcatalogPage3Buy4Button.setOrigin(0, 0);

		// lightcatalogPage3Art6
		const lightcatalogPage3Art6 = this.add.image(1130, 415, "lightcatalog", "lightcatalog/page3Art6");
		lightcatalogPage3Art6.setOrigin(0, 0);

		// lightcatalogPage3Buy5
		const lightcatalogPage3Buy5 = this.add.image(990, 191, "lightcatalog", "lightcatalog/page3Buy5");
		lightcatalogPage3Buy5.setOrigin(0, 0);

		// lightcatalogPage3Buy5Button
		const lightcatalogPage3Buy5Button = this.add.zone(990, 191, 154, 43);
		lightcatalogPage3Buy5Button.setOrigin(0, 0);

		// lightcatalogPage3Art7
		const lightcatalogPage3Art7 = this.add.image(1054, 205, "lightcatalog", "lightcatalog/page3Art7");
		lightcatalogPage3Art7.setOrigin(0, 0);

		// lightcatalogPage3Buy6
		const lightcatalogPage3Buy6 = this.add.image(778, 159, "lightcatalog", "lightcatalog/page3Buy6");
		lightcatalogPage3Buy6.setOrigin(0, 0);

		// lightcatalogPage3Buy6Button
		const lightcatalogPage3Buy6Button = this.add.zone(778, 159, 154, 43);
		lightcatalogPage3Buy6Button.setOrigin(0, 0);

		// lightcatalogPage3Art8
		const lightcatalogPage3Art8 = this.add.image(840, 173, "lightcatalog", "lightcatalog/page3Art8");
		lightcatalogPage3Art8.setOrigin(0, 0);

		// lightcatalogPage3Buy7
		const lightcatalogPage3Buy7 = this.add.image(1186, 123, "lightcatalog", "lightcatalog/page3Buy7");
		lightcatalogPage3Buy7.setOrigin(0, 0);

		// lightcatalogPage3Buy7Button
		const lightcatalogPage3Buy7Button = this.add.zone(1186, 123, 154, 43);
		lightcatalogPage3Buy7Button.setOrigin(0, 0);

		// lightcatalogPage3Art9
		const lightcatalogPage3Art9 = this.add.image(121, 137, "lightcatalog", "lightcatalog/page3Art9");
		lightcatalogPage3Art9.setOrigin(0, 0);

		// lightcatalogPage3Previous
		const lightcatalogPage3Previous = this.add.image(76, 625, "lightcatalog", "lightcatalog/page3Previous");
		lightcatalogPage3Previous.setOrigin(0, 0);

		// lightcatalogPage3PreviousButton
		const lightcatalogPage3PreviousButton = this.add.zone(77, 626, 120, 223);
		lightcatalogPage3PreviousButton.setOrigin(0, 0);

		// lightcatalogPage3Next
		const lightcatalogPage3Next = this.add.image(1338, 626, "lightcatalog", "lightcatalog/page3Next");
		lightcatalogPage3Next.setOrigin(0, 0);

		// lightcatalogPage3NextButton
		const lightcatalogPage3NextButton = this.add.zone(1318, 627, 121, 222);
		lightcatalogPage3NextButton.setOrigin(0, 0);

		// lightcatalogPage3Close
		const lightcatalogPage3Close = this.add.image(1409, 20, "lightcatalog", "lightcatalog/page3Close");
		lightcatalogPage3Close.setOrigin(0, 0);

		// lightcatalogPage3CloseButton
		const lightcatalogPage3CloseButton = this.add.zone(1409, 20, 47, 47);
		lightcatalogPage3CloseButton.setOrigin(0, 0);

		// lightcatalogPage3Art10
		const lightcatalogPage3Art10 = this.add.image(712, 49, "lightcatalog", "lightcatalog/page3Art10");
		lightcatalogPage3Art10.setOrigin(0, 0);

		// lightcatalogPage3Art11
		const lightcatalogPage3Art11 = this.add.image(779, 836, "lightcatalog", "lightcatalog/page3Art11");
		lightcatalogPage3Art11.setOrigin(0, 0);

		// lightcatalogPage3Coins
		const lightcatalogPage3Coins = this.add.text(792.46, 866.28, "YOUR COINS: " + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "27.53px",
			color: "#312412",
			align: "center",
			fixedWidth: 184.62,
			wordWrap: { width: 184.62 }
		});

		// lightcatalogPage3Art12
		const lightcatalogPage3Art12 = this.add.image(778, 834, "lightcatalog", "lightcatalog/page3Art12");
		lightcatalogPage3Art12.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame1
		const lightcatalogPage3SecretClipFrame1 = this.add.container(0, 0);

		// lightcatalogPage3SecretClipFrame2Art1
		const lightcatalogPage3SecretClipFrame2Art1 = this.add.image(0, 3, "lightcatalog", "lightcatalog/page3SecretClipFrame2Art1");
		lightcatalogPage3SecretClipFrame2Art1.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Secret1Button
		const lightcatalogPage3SecretClipFrame2Secret1Button = this.add.zone(505, 178, 530, 550);
		lightcatalogPage3SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Art2
		const lightcatalogPage3SecretClipFrame2Art2 = this.add.image(511, 181, "lightcatalog", "lightcatalog/page3SecretClipFrame2Art2");
		lightcatalogPage3SecretClipFrame2Art2.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Buy
		const lightcatalogPage3SecretClipFrame2Buy = this.add.image(700, 576, "lightcatalog", "lightcatalog/page3SecretClipFrame2Buy");
		lightcatalogPage3SecretClipFrame2Buy.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2BuyButton
		const lightcatalogPage3SecretClipFrame2BuyButton = this.add.zone(700, 576, 154, 43);
		lightcatalogPage3SecretClipFrame2BuyButton.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Art3
		const lightcatalogPage3SecretClipFrame2Art3 = this.add.image(761, 590, "lightcatalog", "lightcatalog/page3SecretClipFrame2Art3");
		lightcatalogPage3SecretClipFrame2Art3.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Secret2
		const lightcatalogPage3SecretClipFrame2Secret2 = this.add.image(996, 172, "lightcatalog", "lightcatalog/page3SecretClipFrame2Secret2");
		lightcatalogPage3SecretClipFrame2Secret2.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Secret2Button
		const lightcatalogPage3SecretClipFrame2Secret2Button = this.add.zone(996, 172, 47, 47);
		lightcatalogPage3SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2Art4
		const lightcatalogPage3SecretClipFrame2Art4 = this.add.image(522, 196, "lightcatalog", "lightcatalog/page3SecretClipFrame2Art4");
		lightcatalogPage3SecretClipFrame2Art4.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame2
		const lightcatalogPage3SecretClipFrame2 = this.add.container(0, 0, [
			lightcatalogPage3SecretClipFrame2Art1,
			lightcatalogPage3SecretClipFrame2Secret1Button,
			lightcatalogPage3SecretClipFrame2Art2,
			lightcatalogPage3SecretClipFrame2Buy,
			lightcatalogPage3SecretClipFrame2BuyButton,
			lightcatalogPage3SecretClipFrame2Art3,
			lightcatalogPage3SecretClipFrame2Secret2,
			lightcatalogPage3SecretClipFrame2Secret2Button,
			lightcatalogPage3SecretClipFrame2Art4
		]);

		// lightcatalogPage3SecretClipFrame3Art1
		const lightcatalogPage3SecretClipFrame3Art1 = this.add.image(0, 3, "lightcatalog", "lightcatalog/page3SecretClipFrame3Art1");
		lightcatalogPage3SecretClipFrame3Art1.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3Secret1Button
		const lightcatalogPage3SecretClipFrame3Secret1Button = this.add.zone(504, 180, 528, 541);
		lightcatalogPage3SecretClipFrame3Secret1Button.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3Art2
		const lightcatalogPage3SecretClipFrame3Art2 = this.add.image(511, 181, "lightcatalog", "lightcatalog/page3SecretClipFrame3Art2");
		lightcatalogPage3SecretClipFrame3Art2.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3Buy
		const lightcatalogPage3SecretClipFrame3Buy = this.add.image(692, 578, "lightcatalog", "lightcatalog/page3SecretClipFrame3Buy");
		lightcatalogPage3SecretClipFrame3Buy.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3BuyButton
		const lightcatalogPage3SecretClipFrame3BuyButton = this.add.zone(692, 578, 154, 43);
		lightcatalogPage3SecretClipFrame3BuyButton.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3Art3
		const lightcatalogPage3SecretClipFrame3Art3 = this.add.image(522, 196, "lightcatalog", "lightcatalog/page3SecretClipFrame3Art3");
		lightcatalogPage3SecretClipFrame3Art3.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3Secret2
		const lightcatalogPage3SecretClipFrame3Secret2 = this.add.image(993, 169, "lightcatalog", "lightcatalog/page3SecretClipFrame3Secret2");
		lightcatalogPage3SecretClipFrame3Secret2.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3Secret2Button
		const lightcatalogPage3SecretClipFrame3Secret2Button = this.add.zone(993, 169, 46, 46);
		lightcatalogPage3SecretClipFrame3Secret2Button.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame3
		const lightcatalogPage3SecretClipFrame3 = this.add.container(0, 0, [
			lightcatalogPage3SecretClipFrame3Art1,
			lightcatalogPage3SecretClipFrame3Secret1Button,
			lightcatalogPage3SecretClipFrame3Art2,
			lightcatalogPage3SecretClipFrame3Buy,
			lightcatalogPage3SecretClipFrame3BuyButton,
			lightcatalogPage3SecretClipFrame3Art3,
			lightcatalogPage3SecretClipFrame3Secret2,
			lightcatalogPage3SecretClipFrame3Secret2Button
		]);

		// lightcatalogPage3SecretClipFrame4Art
		const lightcatalogPage3SecretClipFrame4Art = this.add.image(0, 3, "lightcatalog", "lightcatalog/page3SecretClipFrame4Art");
		lightcatalogPage3SecretClipFrame4Art.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame4
		const lightcatalogPage3SecretClipFrame4 = this.add.container(0, 0, [
			lightcatalogPage3SecretClipFrame4Art
		]);

		// lightcatalogPage3SecretClipFrame5Art
		const lightcatalogPage3SecretClipFrame5Art = this.add.image(0, 3, "lightcatalog", "lightcatalog/page3SecretClipFrame5Art");
		lightcatalogPage3SecretClipFrame5Art.setOrigin(0, 0);

		// lightcatalogPage3SecretClipFrame5
		const lightcatalogPage3SecretClipFrame5 = this.add.container(0, 0, [
			lightcatalogPage3SecretClipFrame5Art
		]);

		// lightcatalogPage3
		const lightcatalogPage3 = this.add.container(0, 0, [
			lightcatalogPage3Art1,
			lightcatalogPage3SecretButton,
			lightcatalogPage3Art2,
			lightcatalogPage3Buy1,
			lightcatalogPage3Buy1Button,
			lightcatalogPage3Art3,
			lightcatalogPage3Buy2,
			lightcatalogPage3Buy2Button,
			lightcatalogPage3Art4,
			lightcatalogPage3Buy3,
			lightcatalogPage3Buy3Button,
			lightcatalogPage3Art5,
			lightcatalogPage3Buy4,
			lightcatalogPage3Buy4Button,
			lightcatalogPage3Art6,
			lightcatalogPage3Buy5,
			lightcatalogPage3Buy5Button,
			lightcatalogPage3Art7,
			lightcatalogPage3Buy6,
			lightcatalogPage3Buy6Button,
			lightcatalogPage3Art8,
			lightcatalogPage3Buy7,
			lightcatalogPage3Buy7Button,
			lightcatalogPage3Art9,
			lightcatalogPage3Previous,
			lightcatalogPage3PreviousButton,
			lightcatalogPage3Next,
			lightcatalogPage3NextButton,
			lightcatalogPage3Close,
			lightcatalogPage3CloseButton,
			lightcatalogPage3Art10,
			lightcatalogPage3Art11,
			lightcatalogPage3Coins,
			lightcatalogPage3Art12,
			lightcatalogPage3SecretClipFrame1,
			lightcatalogPage3SecretClipFrame2,
			lightcatalogPage3SecretClipFrame3,
			lightcatalogPage3SecretClipFrame4,
			lightcatalogPage3SecretClipFrame5
		]);
		lightcatalogPage3.visible = false;

		// lightcatalogPage4Art
		const lightcatalogPage4Art = this.add.image(424, 33, "lightcatalog", "lightcatalog/page4Art");
		lightcatalogPage4Art.setOrigin(0, 0);

		// lightcatalogPage4Previous
		const lightcatalogPage4Previous = this.add.image(464, 629, "lightcatalog", "lightcatalog/page4Previous");
		lightcatalogPage4Previous.setOrigin(0, 0);

		// lightcatalogPage4PreviousButton
		const lightcatalogPage4PreviousButton = this.add.zone(464, 630, 121, 223);
		lightcatalogPage4PreviousButton.setOrigin(0, 0);

		// lightcatalogPage4Close
		const lightcatalogPage4Close = this.add.image(1119, 42, "lightcatalog", "lightcatalog/page4Close");
		lightcatalogPage4Close.setOrigin(0, 0);

		// lightcatalogPage4CloseButton
		const lightcatalogPage4CloseButton = this.add.zone(1119, 42, 47, 47);
		lightcatalogPage4CloseButton.setOrigin(0, 0);

		// lightcatalogPage4
		const lightcatalogPage4 = this.add.container(0, 0, [
			lightcatalogPage4Art,
			lightcatalogPage4Previous,
			lightcatalogPage4PreviousButton,
			lightcatalogPage4Close,
			lightcatalogPage4CloseButton
		]);
		lightcatalogPage4.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			lightcatalogPage1,
			lightcatalogPage2,
			lightcatalogPage3,
			lightcatalogPage4
		];
		this.catalogClips = {
			page2SecretClip: createCatalogClip(1, [lightcatalogPage2SecretClipFrame1, lightcatalogPage2SecretClipFrame2, lightcatalogPage2SecretClipFrame3, lightcatalogPage2SecretClipFrame4, lightcatalogPage2SecretClipFrame5]),
			page3SecretClip: createCatalogClip(2, [lightcatalogPage3SecretClipFrame1, lightcatalogPage3SecretClipFrame2, lightcatalogPage3SecretClipFrame3, lightcatalogPage3SecretClipFrame4, lightcatalogPage3SecretClipFrame5])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, lightcatalogPage4CloseButton, "lightcatalog/page4CloseHit", 4);
		setCatalogHitArea(this, lightcatalogPage4PreviousButton, "lightcatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, lightcatalogPage3SecretClipFrame3Secret2Button, "lightcatalog/page3SecretClipFrame3Secret2Hit", 4);
		lightcatalogPage3SecretClipFrame3BuyButton.setInteractive({ useHandCursor: true });
		lightcatalogPage3SecretClipFrame3Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, lightcatalogPage3SecretClipFrame2Secret2Button, "lightcatalog/page3SecretClipFrame2Secret2Hit", 4);
		lightcatalogPage3SecretClipFrame2BuyButton.setInteractive({ useHandCursor: true });
		lightcatalogPage3SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, lightcatalogPage3CloseButton, "lightcatalog/page3CloseHit", 4);
		setCatalogHitArea(this, lightcatalogPage3NextButton, "lightcatalog/page3NextHit", 4);
		setCatalogHitArea(this, lightcatalogPage3PreviousButton, "lightcatalog/page3PreviousHit", 4);
		lightcatalogPage3Buy7Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3Buy6Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3Buy5Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3Buy4Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3Buy3Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3Buy2Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3Buy1Button.setInteractive({ useHandCursor: true });
		lightcatalogPage3SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, lightcatalogPage2SecretClipFrame3Secret2Button, "lightcatalog/page2SecretClipFrame3Secret2Hit", 4);
		lightcatalogPage2SecretClipFrame3BuyButton.setInteractive({ useHandCursor: true });
		lightcatalogPage2SecretClipFrame3Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, lightcatalogPage2SecretClipFrame2Secret2Button, "lightcatalog/page2SecretClipFrame2Secret2Hit", 4);
		lightcatalogPage2SecretClipFrame2BuyButton.setInteractive({ useHandCursor: true });
		lightcatalogPage2SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, lightcatalogPage2CloseButton, "lightcatalog/page2CloseHit", 4);
		setCatalogHitArea(this, lightcatalogPage2NextButton, "lightcatalog/page2NextHit", 4);
		setCatalogHitArea(this, lightcatalogPage2PreviousButton, "lightcatalog/page2PreviousHit", 4);
		lightcatalogPage2Buy3Button.setInteractive({ useHandCursor: true });
		lightcatalogPage2Buy2Button.setInteractive({ useHandCursor: true });
		lightcatalogPage2Buy1Button.setInteractive({ useHandCursor: true });
		lightcatalogPage2SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, lightcatalogPage1CloseButton, "lightcatalog/page1CloseHit", 4);
		setCatalogHitArea(this, lightcatalogPage1NextButton, "lightcatalog/page1NextHit", 4);
		lightcatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(lightcatalogPage1NextButton, lightcatalogPage1Next, "lightcatalog/page1Next");

		lightcatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(lightcatalogPage1CloseButton, lightcatalogPage1Close, "lightcatalog/page1Close");

		lightcatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHT);
		});

		addCatalogSecretStars(this, lightcatalogPage2SecretButton, "default");

		lightcatalogPage2SecretButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 3);
		});

		addCatalogButtonStates(lightcatalogPage2Buy1Button, lightcatalogPage2Buy1, "lightcatalog/page2Buy1");

		lightcatalogPage2Buy1Button.on("pointerup", () => {
			buyCatalogItem(293);
		});

		addCatalogButtonStates(lightcatalogPage2Buy2Button, lightcatalogPage2Buy2, "lightcatalog/page2Buy2");

		lightcatalogPage2Buy2Button.on("pointerup", () => {
			buyCatalogItem(233);
		});

		addCatalogButtonStates(lightcatalogPage2Buy3Button, lightcatalogPage2Buy3, "lightcatalog/page2Buy3");

		lightcatalogPage2Buy3Button.on("pointerup", () => {
			buyCatalogItem(5063);
		});

		addCatalogButtonStates(lightcatalogPage2PreviousButton, lightcatalogPage2Previous, "lightcatalog/page2Previous");

		lightcatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(lightcatalogPage2NextButton, lightcatalogPage2Next, "lightcatalog/page2Next");

		lightcatalogPage2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(lightcatalogPage2CloseButton, lightcatalogPage2Close, "lightcatalog/page2Close");

		lightcatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHT);
		});

		lightcatalogPage2SecretClipFrame2Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(lightcatalogPage2SecretClipFrame2BuyButton, lightcatalogPage2SecretClipFrame2Buy, "lightcatalog/page2SecretClipFrame2Buy");

		lightcatalogPage2SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(343);
		});

		addCatalogButtonStates(lightcatalogPage2SecretClipFrame2Secret2Button, lightcatalogPage2SecretClipFrame2Secret2, "lightcatalog/page2SecretClipFrame2Secret2");

		lightcatalogPage2SecretClipFrame2Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		lightcatalogPage2SecretClipFrame3Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(lightcatalogPage2SecretClipFrame3BuyButton, lightcatalogPage2SecretClipFrame3Buy, "lightcatalog/page2SecretClipFrame3Buy");

		lightcatalogPage2SecretClipFrame3BuyButton.on("pointerup", () => {
			buyCatalogItem(732);
		});

		addCatalogButtonStates(lightcatalogPage2SecretClipFrame3Secret2Button, lightcatalogPage2SecretClipFrame3Secret2, "lightcatalog/page2SecretClipFrame3Secret2");

		lightcatalogPage2SecretClipFrame3Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogSecretStars(this, lightcatalogPage3SecretButton, "default");

		lightcatalogPage3SecretButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 2);
		});

		addCatalogButtonStates(lightcatalogPage3Buy1Button, lightcatalogPage3Buy1, "lightcatalog/page3Buy1");

		lightcatalogPage3Buy1Button.on("pointerup", () => {
			buyCatalogItem(729);
		});

		addCatalogButtonStates(lightcatalogPage3Buy2Button, lightcatalogPage3Buy2, "lightcatalog/page3Buy2");

		lightcatalogPage3Buy2Button.on("pointerup", () => {
			buyCatalogItem(5064);
		});

		addCatalogButtonStates(lightcatalogPage3Buy3Button, lightcatalogPage3Buy3, "lightcatalog/page3Buy3");

		lightcatalogPage3Buy3Button.on("pointerup", () => {
			buyCatalogItem(234);
		});

		addCatalogButtonStates(lightcatalogPage3Buy4Button, lightcatalogPage3Buy4, "lightcatalog/page3Buy4");

		lightcatalogPage3Buy4Button.on("pointerup", () => {
			buyCatalogItem(5014);
		});

		addCatalogButtonStates(lightcatalogPage3Buy5Button, lightcatalogPage3Buy5, "lightcatalog/page3Buy5");

		lightcatalogPage3Buy5Button.on("pointerup", () => {
			buyCatalogItem(340);
		});

		addCatalogButtonStates(lightcatalogPage3Buy6Button, lightcatalogPage3Buy6, "lightcatalog/page3Buy6");

		lightcatalogPage3Buy6Button.on("pointerup", () => {
			buyCatalogItem(5066);
		});

		addCatalogButtonStates(lightcatalogPage3Buy7Button, lightcatalogPage3Buy7, "lightcatalog/page3Buy7");

		lightcatalogPage3Buy7Button.on("pointerup", () => {
			buyCatalogItem(180);
		});

		addCatalogButtonStates(lightcatalogPage3PreviousButton, lightcatalogPage3Previous, "lightcatalog/page3Previous");

		lightcatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(lightcatalogPage3NextButton, lightcatalogPage3Next, "lightcatalog/page3Next");

		lightcatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(lightcatalogPage3CloseButton, lightcatalogPage3Close, "lightcatalog/page3Close");

		lightcatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHT);
		});

		lightcatalogPage3SecretClipFrame2Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(lightcatalogPage3SecretClipFrame2BuyButton, lightcatalogPage3SecretClipFrame2Buy, "lightcatalog/page3SecretClipFrame2Buy");

		lightcatalogPage3SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(343);
		});

		addCatalogButtonStates(lightcatalogPage3SecretClipFrame2Secret2Button, lightcatalogPage3SecretClipFrame2Secret2, "lightcatalog/page3SecretClipFrame2Secret2");

		lightcatalogPage3SecretClipFrame2Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		lightcatalogPage3SecretClipFrame3Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(lightcatalogPage3SecretClipFrame3BuyButton, lightcatalogPage3SecretClipFrame3Buy, "lightcatalog/page3SecretClipFrame3Buy");

		lightcatalogPage3SecretClipFrame3BuyButton.on("pointerup", () => {
			buyCatalogItem(732);
		});

		addCatalogButtonStates(lightcatalogPage3SecretClipFrame3Secret2Button, lightcatalogPage3SecretClipFrame3Secret2, "lightcatalog/page3SecretClipFrame3Secret2");

		lightcatalogPage3SecretClipFrame3Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(lightcatalogPage4PreviousButton, lightcatalogPage4Previous, "lightcatalog/page4Previous");

		lightcatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(lightcatalogPage4CloseButton, lightcatalogPage4Close, "lightcatalog/page4Close");

		lightcatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHT);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_LIGHT);
	}
}
