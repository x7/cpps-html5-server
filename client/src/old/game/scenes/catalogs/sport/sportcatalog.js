import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, buyIglooItem, createCatalogClip, goToCatalogPage, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_SPORT } from '../../sceneNames.js';

export class SportCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_SPORT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "sportcatalog",
			paths: ["assets/catalogs/sport/sportcatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "CCComicrazyItalic",
			paths: ["assets/fonts/CCComicrazyItalic.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// sportcatalogBlocker
		const sportcatalogBlocker = this.add.zone(0, 0, 1520, 960);
		sportcatalogBlocker.setOrigin(0, 0);

		// sportcatalogPage1Art
		const sportcatalogPage1Art = this.add.image(479, 34, "sportcatalog", "sportcatalog/page1Art");
		sportcatalogPage1Art.setOrigin(0, 0);

		// sportcatalogPage1Next
		const sportcatalogPage1Next = this.add.image(946, 588, "sportcatalog", "sportcatalog/page1NextOver");
		sportcatalogPage1Next.setOrigin(0, 0);
		sportcatalogPage1Next.visible = false;

		// sportcatalogPage1NextButton
		const sportcatalogPage1NextButton = this.add.zone(481, 36, 570, 788);
		sportcatalogPage1NextButton.setOrigin(0, 0);

		// sportcatalogPage1Close
		const sportcatalogPage1Close = this.add.image(944, 39, "sportcatalog", "sportcatalog/page1Close");
		sportcatalogPage1Close.setOrigin(0, 0);

		// sportcatalogPage1CloseButton
		const sportcatalogPage1CloseButton = this.add.zone(923, 40, 127, 220);
		sportcatalogPage1CloseButton.setOrigin(0, 0);

		// sportcatalogPage1
		const sportcatalogPage1 = this.add.container(0, 0, [
			sportcatalogPage1Art,
			sportcatalogPage1Next,
			sportcatalogPage1NextButton,
			sportcatalogPage1Close,
			sportcatalogPage1CloseButton
		]);

		// sportcatalogPage2Art1
		const sportcatalogPage2Art1 = this.add.image(178, 36, "sportcatalog", "sportcatalog/page2Art1");
		sportcatalogPage2Art1.setOrigin(0, 0);

		// sportcatalogPage2Buy1
		const sportcatalogPage2Buy1 = this.add.image(913, 444, "sportcatalog", "sportcatalog/page2Buy1");
		sportcatalogPage2Buy1.setOrigin(0, 0);

		// sportcatalogPage2Buy1Button
		const sportcatalogPage2Buy1Button = this.add.zone(1138, 475, 117, 84);
		sportcatalogPage2Buy1Button.setOrigin(0, 0);

		// sportcatalogPage2Buy2
		const sportcatalogPage2Buy2 = this.add.image(218, 433, "sportcatalog", "sportcatalog/page2Buy2");
		sportcatalogPage2Buy2.setOrigin(0, 0);

		// sportcatalogPage2Buy2Button
		const sportcatalogPage2Buy2Button = this.add.zone(218, 455, 111, 96);
		sportcatalogPage2Buy2Button.setOrigin(0, 0);

		// sportcatalogPage2Buy3
		const sportcatalogPage2Buy3 = this.add.image(423, 497, "sportcatalog", "sportcatalog/page2Buy3");
		sportcatalogPage2Buy3.setOrigin(0, 0);

		// sportcatalogPage2Buy3Button
		const sportcatalogPage2Buy3Button = this.add.zone(423, 594, 123, 66);
		sportcatalogPage2Buy3Button.setOrigin(0, 0);

		// sportcatalogPage2Buy4
		const sportcatalogPage2Buy4 = this.add.image(794, 194, "sportcatalog", "sportcatalog/page2Buy4");
		sportcatalogPage2Buy4.setOrigin(0, 0);

		// sportcatalogPage2Buy4Button
		const sportcatalogPage2Buy4Button = this.add.zone(970, 194, 125, 78);
		sportcatalogPage2Buy4Button.setOrigin(0, 0);

		// sportcatalogPage2Buy5
		const sportcatalogPage2Buy5 = this.add.image(341, 228, "sportcatalog", "sportcatalog/page2Buy5");
		sportcatalogPage2Buy5.setOrigin(0, 0);

		// sportcatalogPage2Buy5Button
		const sportcatalogPage2Buy5Button = this.add.zone(341, 228, 121, 85);
		sportcatalogPage2Buy5Button.setOrigin(0, 0);

		// sportcatalogPage2Art2
		const sportcatalogPage2Art2 = this.add.image(717, 46, "sportcatalog", "sportcatalog/page2Art2");
		sportcatalogPage2Art2.setOrigin(0, 0);

		// sportcatalogPage2Previous
		const sportcatalogPage2Previous = this.add.image(190, 590, "sportcatalog", "sportcatalog/page2Previous");
		sportcatalogPage2Previous.setOrigin(0, 0);

		// sportcatalogPage2PreviousButton
		const sportcatalogPage2PreviousButton = this.add.zone(192, 592, 129, 220);
		sportcatalogPage2PreviousButton.setOrigin(0, 0);

		// sportcatalogPage2Next
		const sportcatalogPage2Next = this.add.image(1224, 590, "sportcatalog", "sportcatalog/page2Next");
		sportcatalogPage2Next.setOrigin(0, 0);

		// sportcatalogPage2NextButton
		const sportcatalogPage2NextButton = this.add.zone(1201, 592, 129, 220);
		sportcatalogPage2NextButton.setOrigin(0, 0);

		// sportcatalogPage2Coins
		const sportcatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// sportcatalogPage2Close
		const sportcatalogPage2Close = this.add.image(1221, 40, "sportcatalog", "sportcatalog/page2Close");
		sportcatalogPage2Close.setOrigin(0, 0);

		// sportcatalogPage2CloseButton
		const sportcatalogPage2CloseButton = this.add.zone(1201, 41, 127, 220);
		sportcatalogPage2CloseButton.setOrigin(0, 0);

		// sportcatalogPage2SecretButton
		const sportcatalogPage2SecretButton = this.add.zone(360, 97, 101, 115);
		sportcatalogPage2SecretButton.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame1
		const sportcatalogPage2SecretClipFrame1 = this.add.container(0, 0);

		// sportcatalogPage2SecretClipFrame2BackButton
		const sportcatalogPage2SecretClipFrame2BackButton = this.add.zone(547, 247, 393, 376);
		sportcatalogPage2SecretClipFrame2BackButton.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2Art1
		const sportcatalogPage2SecretClipFrame2Art1 = this.add.image(545, 247, "sportcatalog", "sportcatalog/page2SecretClipFrame2Art1");
		sportcatalogPage2SecretClipFrame2Art1.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2Close
		const sportcatalogPage2SecretClipFrame2Close = this.add.image(837, 573, "sportcatalog", "sportcatalog/page2SecretClipFrame2Close");
		sportcatalogPage2SecretClipFrame2Close.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2CloseButton
		const sportcatalogPage2SecretClipFrame2CloseButton = this.add.zone(834, 571, 88, 27);
		sportcatalogPage2SecretClipFrame2CloseButton.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2Art2
		const sportcatalogPage2SecretClipFrame2Art2 = this.add.image(585, 313, "sportcatalog", "sportcatalog/page2SecretClipFrame2Art2");
		sportcatalogPage2SecretClipFrame2Art2.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2Buy
		const sportcatalogPage2SecretClipFrame2Buy = this.add.image(636, 301, "sportcatalog", "sportcatalog/page2SecretClipFrame2Buy");
		sportcatalogPage2SecretClipFrame2Buy.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2BuyButton
		const sportcatalogPage2SecretClipFrame2BuyButton = this.add.zone(818, 301, 91, 63);
		sportcatalogPage2SecretClipFrame2BuyButton.setOrigin(0, 0);

		// sportcatalogPage2SecretClipFrame2
		const sportcatalogPage2SecretClipFrame2 = this.add.container(0, 0, [
			sportcatalogPage2SecretClipFrame2BackButton,
			sportcatalogPage2SecretClipFrame2Art1,
			sportcatalogPage2SecretClipFrame2Close,
			sportcatalogPage2SecretClipFrame2CloseButton,
			sportcatalogPage2SecretClipFrame2Art2,
			sportcatalogPage2SecretClipFrame2Buy,
			sportcatalogPage2SecretClipFrame2BuyButton
		]);

		// sportcatalogPage2
		const sportcatalogPage2 = this.add.container(0, 0, [
			sportcatalogPage2Art1,
			sportcatalogPage2Buy1,
			sportcatalogPage2Buy1Button,
			sportcatalogPage2Buy2,
			sportcatalogPage2Buy2Button,
			sportcatalogPage2Buy3,
			sportcatalogPage2Buy3Button,
			sportcatalogPage2Buy4,
			sportcatalogPage2Buy4Button,
			sportcatalogPage2Buy5,
			sportcatalogPage2Buy5Button,
			sportcatalogPage2Art2,
			sportcatalogPage2Previous,
			sportcatalogPage2PreviousButton,
			sportcatalogPage2Next,
			sportcatalogPage2NextButton,
			sportcatalogPage2Coins,
			sportcatalogPage2Close,
			sportcatalogPage2CloseButton,
			sportcatalogPage2SecretButton,
			sportcatalogPage2SecretClipFrame1,
			sportcatalogPage2SecretClipFrame2
		]);
		sportcatalogPage2.visible = false;

		// sportcatalogPage3Art1
		const sportcatalogPage3Art1 = this.add.image(178, 36, "sportcatalog", "sportcatalog/page3Art1");
		sportcatalogPage3Art1.setOrigin(0, 0);

		// sportcatalogPage3Buy1
		const sportcatalogPage3Buy1 = this.add.image(1002, 580, "sportcatalog", "sportcatalog/page3Buy1");
		sportcatalogPage3Buy1.setOrigin(0, 0);

		// sportcatalogPage3Buy1Button
		const sportcatalogPage3Buy1Button = this.add.zone(1042, 700, 147, 105);
		sportcatalogPage3Buy1Button.setOrigin(0, 0);

		// sportcatalogPage3Buy2
		const sportcatalogPage3Buy2 = this.add.image(845, 285, "sportcatalog", "sportcatalog/page3Buy2");
		sportcatalogPage3Buy2.setOrigin(0, 0);

		// sportcatalogPage3Buy2Button
		const sportcatalogPage3Buy2Button = this.add.zone(1142, 285, 156, 98);
		sportcatalogPage3Buy2Button.setOrigin(0, 0);

		// sportcatalogPage3Buy3
		const sportcatalogPage3Buy3 = this.add.image(757, 85, "sportcatalog", "sportcatalog/page3Buy3");
		sportcatalogPage3Buy3.setOrigin(0, 0);

		// sportcatalogPage3Buy3Button
		const sportcatalogPage3Buy3Button = this.add.zone(757, 133, 142, 122);
		sportcatalogPage3Buy3Button.setOrigin(0, 0);

		// sportcatalogPage3Buy4
		const sportcatalogPage3Buy4 = this.add.image(371, 414, "sportcatalog", "sportcatalog/page3Buy4");
		sportcatalogPage3Buy4.setOrigin(0, 0);

		// sportcatalogPage3Buy4Button
		const sportcatalogPage3Buy4Button = this.add.zone(620, 414, 156, 98);
		sportcatalogPage3Buy4Button.setOrigin(0, 0);

		// sportcatalogPage3Art2
		const sportcatalogPage3Art2 = this.add.image(717, 46, "sportcatalog", "sportcatalog/page3Art2");
		sportcatalogPage3Art2.setOrigin(0, 0);

		// sportcatalogPage3Previous
		const sportcatalogPage3Previous = this.add.image(190, 590, "sportcatalog", "sportcatalog/page3Previous");
		sportcatalogPage3Previous.setOrigin(0, 0);

		// sportcatalogPage3PreviousButton
		const sportcatalogPage3PreviousButton = this.add.zone(192, 592, 129, 220);
		sportcatalogPage3PreviousButton.setOrigin(0, 0);

		// sportcatalogPage3Next
		const sportcatalogPage3Next = this.add.image(1224, 590, "sportcatalog", "sportcatalog/page3Next");
		sportcatalogPage3Next.setOrigin(0, 0);

		// sportcatalogPage3NextButton
		const sportcatalogPage3NextButton = this.add.zone(1201, 592, 129, 220);
		sportcatalogPage3NextButton.setOrigin(0, 0);

		// sportcatalogPage3Coins
		const sportcatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// sportcatalogPage3Close
		const sportcatalogPage3Close = this.add.image(1221, 40, "sportcatalog", "sportcatalog/page3Close");
		sportcatalogPage3Close.setOrigin(0, 0);

		// sportcatalogPage3CloseButton
		const sportcatalogPage3CloseButton = this.add.zone(1201, 41, 127, 220);
		sportcatalogPage3CloseButton.setOrigin(0, 0);

		// sportcatalogPage3SecretButton
		const sportcatalogPage3SecretButton = this.add.zone(253, 96, 242, 129);
		sportcatalogPage3SecretButton.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame1
		const sportcatalogPage3SecretClipFrame1 = this.add.container(0, 0);

		// sportcatalogPage3SecretClipFrame2BackButton
		const sportcatalogPage3SecretClipFrame2BackButton = this.add.zone(547, 259, 393, 376);
		sportcatalogPage3SecretClipFrame2BackButton.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2Art1
		const sportcatalogPage3SecretClipFrame2Art1 = this.add.image(545, 259, "sportcatalog", "sportcatalog/page3SecretClipFrame2Art1");
		sportcatalogPage3SecretClipFrame2Art1.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2Close
		const sportcatalogPage3SecretClipFrame2Close = this.add.image(837, 585, "sportcatalog", "sportcatalog/page3SecretClipFrame2Close");
		sportcatalogPage3SecretClipFrame2Close.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2CloseButton
		const sportcatalogPage3SecretClipFrame2CloseButton = this.add.zone(834, 583, 88, 27);
		sportcatalogPage3SecretClipFrame2CloseButton.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2Art2
		const sportcatalogPage3SecretClipFrame2Art2 = this.add.image(551, 326, "sportcatalog", "sportcatalog/page3SecretClipFrame2Art2");
		sportcatalogPage3SecretClipFrame2Art2.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2Buy
		const sportcatalogPage3SecretClipFrame2Buy = this.add.image(628, 295, "sportcatalog", "sportcatalog/page3SecretClipFrame2Buy");
		sportcatalogPage3SecretClipFrame2Buy.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2BuyButton
		const sportcatalogPage3SecretClipFrame2BuyButton = this.add.zone(826, 295, 91, 63);
		sportcatalogPage3SecretClipFrame2BuyButton.setOrigin(0, 0);

		// sportcatalogPage3SecretClipFrame2
		const sportcatalogPage3SecretClipFrame2 = this.add.container(0, 0, [
			sportcatalogPage3SecretClipFrame2BackButton,
			sportcatalogPage3SecretClipFrame2Art1,
			sportcatalogPage3SecretClipFrame2Close,
			sportcatalogPage3SecretClipFrame2CloseButton,
			sportcatalogPage3SecretClipFrame2Art2,
			sportcatalogPage3SecretClipFrame2Buy,
			sportcatalogPage3SecretClipFrame2BuyButton
		]);

		// sportcatalogPage3
		const sportcatalogPage3 = this.add.container(0, 0, [
			sportcatalogPage3Art1,
			sportcatalogPage3Buy1,
			sportcatalogPage3Buy1Button,
			sportcatalogPage3Buy2,
			sportcatalogPage3Buy2Button,
			sportcatalogPage3Buy3,
			sportcatalogPage3Buy3Button,
			sportcatalogPage3Buy4,
			sportcatalogPage3Buy4Button,
			sportcatalogPage3Art2,
			sportcatalogPage3Previous,
			sportcatalogPage3PreviousButton,
			sportcatalogPage3Next,
			sportcatalogPage3NextButton,
			sportcatalogPage3Coins,
			sportcatalogPage3Close,
			sportcatalogPage3CloseButton,
			sportcatalogPage3SecretButton,
			sportcatalogPage3SecretClipFrame1,
			sportcatalogPage3SecretClipFrame2
		]);
		sportcatalogPage3.visible = false;

		// sportcatalogPage4Art1
		const sportcatalogPage4Art1 = this.add.image(178, 36, "sportcatalog", "sportcatalog/page4Art1");
		sportcatalogPage4Art1.setOrigin(0, 0);

		// sportcatalogPage4Buy1
		const sportcatalogPage4Buy1 = this.add.image(236, 406, "sportcatalog", "sportcatalog/page4Buy1");
		sportcatalogPage4Buy1.setOrigin(0, 0);

		// sportcatalogPage4Buy1Button
		const sportcatalogPage4Buy1Button = this.add.zone(236, 406, 100, 74);
		sportcatalogPage4Buy1Button.setOrigin(0, 0);

		// sportcatalogPage4Buy2
		const sportcatalogPage4Buy2 = this.add.image(250, 641, "sportcatalog", "sportcatalog/page4Buy2");
		sportcatalogPage4Buy2.setOrigin(0, 0);

		// sportcatalogPage4Buy2Button
		const sportcatalogPage4Buy2Button = this.add.zone(495, 656, 102, 66);
		sportcatalogPage4Buy2Button.setOrigin(0, 0);

		// sportcatalogPage4Buy3
		const sportcatalogPage4Buy3 = this.add.image(313, 255, "sportcatalog", "sportcatalog/page4Buy3");
		sportcatalogPage4Buy3.setOrigin(0, 0);

		// sportcatalogPage4Buy3Button
		const sportcatalogPage4Buy3Button = this.add.zone(501, 287, 108, 56);
		sportcatalogPage4Buy3Button.setOrigin(0, 0);

		// sportcatalogPage4Buy4
		const sportcatalogPage4Buy4 = this.add.image(770, 261, "sportcatalog", "sportcatalog/page4Buy4");
		sportcatalogPage4Buy4.setOrigin(0, 0);

		// sportcatalogPage4Buy4Button
		const sportcatalogPage4Buy4Button = this.add.zone(981, 286, 106, 69);
		sportcatalogPage4Buy4Button.setOrigin(0, 0);

		// sportcatalogPage4Buy5
		const sportcatalogPage4Buy5 = this.add.image(780, 89, "sportcatalog", "sportcatalog/page4Buy5");
		sportcatalogPage4Buy5.setOrigin(0, 0);

		// sportcatalogPage4Buy5Button
		const sportcatalogPage4Buy5Button = this.add.zone(932, 89, 107, 67);
		sportcatalogPage4Buy5Button.setOrigin(0, 0);

		// sportcatalogPage4Buy6
		const sportcatalogPage4Buy6 = this.add.image(1000, 295, "sportcatalog", "sportcatalog/page4Buy6");
		sportcatalogPage4Buy6.setOrigin(0, 0);

		// sportcatalogPage4Buy6Button
		const sportcatalogPage4Buy6Button = this.add.zone(1126, 295, 108, 61);
		sportcatalogPage4Buy6Button.setOrigin(0, 0);

		// sportcatalogPage4Buy7
		const sportcatalogPage4Buy7 = this.add.image(905, 517, "sportcatalog", "sportcatalog/page4Buy7");
		sportcatalogPage4Buy7.setOrigin(0, 0);

		// sportcatalogPage4Buy7Button
		const sportcatalogPage4Buy7Button = this.add.zone(905, 613, 108, 56);
		sportcatalogPage4Buy7Button.setOrigin(0, 0);

		// sportcatalogPage4Art2
		const sportcatalogPage4Art2 = this.add.image(717, 46, "sportcatalog", "sportcatalog/page4Art2");
		sportcatalogPage4Art2.setOrigin(0, 0);

		// sportcatalogPage4Previous
		const sportcatalogPage4Previous = this.add.image(190, 590, "sportcatalog", "sportcatalog/page4Previous");
		sportcatalogPage4Previous.setOrigin(0, 0);

		// sportcatalogPage4PreviousButton
		const sportcatalogPage4PreviousButton = this.add.zone(192, 592, 129, 220);
		sportcatalogPage4PreviousButton.setOrigin(0, 0);

		// sportcatalogPage4Next
		const sportcatalogPage4Next = this.add.image(1224, 590, "sportcatalog", "sportcatalog/page4Next");
		sportcatalogPage4Next.setOrigin(0, 0);

		// sportcatalogPage4NextButton
		const sportcatalogPage4NextButton = this.add.zone(1201, 592, 129, 220);
		sportcatalogPage4NextButton.setOrigin(0, 0);

		// sportcatalogPage4Coins
		const sportcatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// sportcatalogPage4Close
		const sportcatalogPage4Close = this.add.image(1221, 40, "sportcatalog", "sportcatalog/page4Close");
		sportcatalogPage4Close.setOrigin(0, 0);

		// sportcatalogPage4CloseButton
		const sportcatalogPage4CloseButton = this.add.zone(1201, 41, 127, 220);
		sportcatalogPage4CloseButton.setOrigin(0, 0);

		// sportcatalogPage4SecretButton
		const sportcatalogPage4SecretButton = this.add.zone(382, 77, 164, 88);
		sportcatalogPage4SecretButton.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame1
		const sportcatalogPage4SecretClipFrame1 = this.add.container(0, 0);

		// sportcatalogPage4SecretClipFrame2BackButton
		const sportcatalogPage4SecretClipFrame2BackButton = this.add.zone(547, 259, 393, 376);
		sportcatalogPage4SecretClipFrame2BackButton.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2Art1
		const sportcatalogPage4SecretClipFrame2Art1 = this.add.image(545, 259, "sportcatalog", "sportcatalog/page4SecretClipFrame2Art1");
		sportcatalogPage4SecretClipFrame2Art1.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2Close
		const sportcatalogPage4SecretClipFrame2Close = this.add.image(837, 585, "sportcatalog", "sportcatalog/page4SecretClipFrame2Close");
		sportcatalogPage4SecretClipFrame2Close.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2CloseButton
		const sportcatalogPage4SecretClipFrame2CloseButton = this.add.zone(834, 583, 88, 27);
		sportcatalogPage4SecretClipFrame2CloseButton.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2Art2
		const sportcatalogPage4SecretClipFrame2Art2 = this.add.image(617, 359, "sportcatalog", "sportcatalog/page4SecretClipFrame2Art2");
		sportcatalogPage4SecretClipFrame2Art2.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2Buy
		const sportcatalogPage4SecretClipFrame2Buy = this.add.image(618, 356, "sportcatalog", "sportcatalog/page4SecretClipFrame2Buy");
		sportcatalogPage4SecretClipFrame2Buy.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2BuyButton
		const sportcatalogPage4SecretClipFrame2BuyButton = this.add.zone(816, 356, 91, 63);
		sportcatalogPage4SecretClipFrame2BuyButton.setOrigin(0, 0);

		// sportcatalogPage4SecretClipFrame2
		const sportcatalogPage4SecretClipFrame2 = this.add.container(0, 0, [
			sportcatalogPage4SecretClipFrame2BackButton,
			sportcatalogPage4SecretClipFrame2Art1,
			sportcatalogPage4SecretClipFrame2Close,
			sportcatalogPage4SecretClipFrame2CloseButton,
			sportcatalogPage4SecretClipFrame2Art2,
			sportcatalogPage4SecretClipFrame2Buy,
			sportcatalogPage4SecretClipFrame2BuyButton
		]);

		// sportcatalogPage4
		const sportcatalogPage4 = this.add.container(0, 0, [
			sportcatalogPage4Art1,
			sportcatalogPage4Buy1,
			sportcatalogPage4Buy1Button,
			sportcatalogPage4Buy2,
			sportcatalogPage4Buy2Button,
			sportcatalogPage4Buy3,
			sportcatalogPage4Buy3Button,
			sportcatalogPage4Buy4,
			sportcatalogPage4Buy4Button,
			sportcatalogPage4Buy5,
			sportcatalogPage4Buy5Button,
			sportcatalogPage4Buy6,
			sportcatalogPage4Buy6Button,
			sportcatalogPage4Buy7,
			sportcatalogPage4Buy7Button,
			sportcatalogPage4Art2,
			sportcatalogPage4Previous,
			sportcatalogPage4PreviousButton,
			sportcatalogPage4Next,
			sportcatalogPage4NextButton,
			sportcatalogPage4Coins,
			sportcatalogPage4Close,
			sportcatalogPage4CloseButton,
			sportcatalogPage4SecretButton,
			sportcatalogPage4SecretClipFrame1,
			sportcatalogPage4SecretClipFrame2
		]);
		sportcatalogPage4.visible = false;

		// sportcatalogPage5Art1
		const sportcatalogPage5Art1 = this.add.image(178, 36, "sportcatalog", "sportcatalog/page5Art1");
		sportcatalogPage5Art1.setOrigin(0, 0);

		// sportcatalogPage5Buy1
		const sportcatalogPage5Buy1 = this.add.image(807, 238, "sportcatalog", "sportcatalog/page5Buy1");
		sportcatalogPage5Buy1.setOrigin(0, 0);

		// sportcatalogPage5Buy1Button
		const sportcatalogPage5Buy1Button = this.add.zone(807, 238, 105, 59);
		sportcatalogPage5Buy1Button.setOrigin(0, 0);

		// sportcatalogPage5Art2
		const sportcatalogPage5Art2 = this.add.image(1038, 483, "sportcatalog", "sportcatalog/page5Art2");
		sportcatalogPage5Art2.setOrigin(0, 0);

		// sportcatalogPage5Buy2
		const sportcatalogPage5Buy2 = this.add.image(1156, 569, "sportcatalog", "sportcatalog/page5Buy2");
		sportcatalogPage5Buy2.setOrigin(0, 0);

		// sportcatalogPage5Buy2Button
		const sportcatalogPage5Buy2Button = this.add.zone(1156, 569, 105, 59);
		sportcatalogPage5Buy2Button.setOrigin(0, 0);

		// sportcatalogPage5Art3
		const sportcatalogPage5Art3 = this.add.image(253, 183, "sportcatalog", "sportcatalog/page5Art3");
		sportcatalogPage5Art3.setOrigin(0, 0);

		// sportcatalogPage5Buy3
		const sportcatalogPage5Buy3 = this.add.image(256, 365, "sportcatalog", "sportcatalog/page5Buy3");
		sportcatalogPage5Buy3.setOrigin(0, 0);

		// sportcatalogPage5Buy3Button
		const sportcatalogPage5Buy3Button = this.add.zone(256, 365, 105, 59);
		sportcatalogPage5Buy3Button.setOrigin(0, 0);

		// sportcatalogPage5Art4
		const sportcatalogPage5Art4 = this.add.image(336, 311, "sportcatalog", "sportcatalog/page5Art4");
		sportcatalogPage5Art4.setOrigin(0, 0);

		// sportcatalogPage5Buy4
		const sportcatalogPage5Buy4 = this.add.image(568, 613, "sportcatalog", "sportcatalog/page5Buy4");
		sportcatalogPage5Buy4.setOrigin(0, 0);

		// sportcatalogPage5Buy4Button
		const sportcatalogPage5Buy4Button = this.add.zone(568, 613, 105, 59);
		sportcatalogPage5Buy4Button.setOrigin(0, 0);

		// sportcatalogPage5Art5
		const sportcatalogPage5Art5 = this.add.image(308, 46, "sportcatalog", "sportcatalog/page5Art5");
		sportcatalogPage5Art5.setOrigin(0, 0);

		// sportcatalogPage5Previous
		const sportcatalogPage5Previous = this.add.image(190, 590, "sportcatalog", "sportcatalog/page5Previous");
		sportcatalogPage5Previous.setOrigin(0, 0);

		// sportcatalogPage5PreviousButton
		const sportcatalogPage5PreviousButton = this.add.zone(192, 592, 129, 220);
		sportcatalogPage5PreviousButton.setOrigin(0, 0);

		// sportcatalogPage5Next
		const sportcatalogPage5Next = this.add.image(1224, 590, "sportcatalog", "sportcatalog/page5Next");
		sportcatalogPage5Next.setOrigin(0, 0);

		// sportcatalogPage5NextButton
		const sportcatalogPage5NextButton = this.add.zone(1201, 592, 129, 220);
		sportcatalogPage5NextButton.setOrigin(0, 0);

		// sportcatalogPage5Coins
		const sportcatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// sportcatalogPage5Close
		const sportcatalogPage5Close = this.add.image(1222, 40, "sportcatalog", "sportcatalog/page5Close");
		sportcatalogPage5Close.setOrigin(0, 0);

		// sportcatalogPage5CloseButton
		const sportcatalogPage5CloseButton = this.add.zone(1202, 41, 127, 220);
		sportcatalogPage5CloseButton.setOrigin(0, 0);

		// sportcatalogPage5
		const sportcatalogPage5 = this.add.container(0, 0, [
			sportcatalogPage5Art1,
			sportcatalogPage5Buy1,
			sportcatalogPage5Buy1Button,
			sportcatalogPage5Art2,
			sportcatalogPage5Buy2,
			sportcatalogPage5Buy2Button,
			sportcatalogPage5Art3,
			sportcatalogPage5Buy3,
			sportcatalogPage5Buy3Button,
			sportcatalogPage5Art4,
			sportcatalogPage5Buy4,
			sportcatalogPage5Buy4Button,
			sportcatalogPage5Art5,
			sportcatalogPage5Previous,
			sportcatalogPage5PreviousButton,
			sportcatalogPage5Next,
			sportcatalogPage5NextButton,
			sportcatalogPage5Coins,
			sportcatalogPage5Close,
			sportcatalogPage5CloseButton
		]);
		sportcatalogPage5.visible = false;

		// sportcatalogPage6Art1
		const sportcatalogPage6Art1 = this.add.image(178, 36, "sportcatalog", "sportcatalog/page6Art1");
		sportcatalogPage6Art1.setOrigin(0, 0);

		// sportcatalogPage6Buy1
		const sportcatalogPage6Buy1 = this.add.image(1036, 318, "sportcatalog", "sportcatalog/page6Buy1Over");
		sportcatalogPage6Buy1.setOrigin(0, 0);
		sportcatalogPage6Buy1.visible = false;

		// sportcatalogPage6Buy1Button
		const sportcatalogPage6Buy1Button = this.add.zone(1036, 318, 264, 264);
		sportcatalogPage6Buy1Button.setOrigin(0, 0);

		// sportcatalogPage6Art2
		const sportcatalogPage6Art2 = this.add.image(1050, 335, "sportcatalog", "sportcatalog/page6Art2");
		sportcatalogPage6Art2.setOrigin(0, 0);

		// sportcatalogPage6Buy2
		const sportcatalogPage6Buy2 = this.add.image(787, 271, "sportcatalog", "sportcatalog/page6Buy2Over");
		sportcatalogPage6Buy2.setOrigin(0, 0);
		sportcatalogPage6Buy2.visible = false;

		// sportcatalogPage6Buy2Button
		const sportcatalogPage6Buy2Button = this.add.zone(787, 271, 276, 275);
		sportcatalogPage6Buy2Button.setOrigin(0, 0);

		// sportcatalogPage6Art3
		const sportcatalogPage6Art3 = this.add.image(790, 282, "sportcatalog", "sportcatalog/page6Art3");
		sportcatalogPage6Art3.setOrigin(0, 0);

		// sportcatalogPage6Buy3
		const sportcatalogPage6Buy3 = this.add.image(803, 522, "sportcatalog", "sportcatalog/page6Buy3Over");
		sportcatalogPage6Buy3.setOrigin(0, 0);
		sportcatalogPage6Buy3.visible = false;

		// sportcatalogPage6Buy3Button
		const sportcatalogPage6Buy3Button = this.add.zone(803, 522, 246, 247);
		sportcatalogPage6Buy3Button.setOrigin(0, 0);

		// sportcatalogPage6Art4
		const sportcatalogPage6Art4 = this.add.image(211, 56, "sportcatalog", "sportcatalog/page6Art4");
		sportcatalogPage6Art4.setOrigin(0, 0);

		// sportcatalogPage6Buy4
		const sportcatalogPage6Buy4 = this.add.image(419, 424, "sportcatalog", "sportcatalog/page6Buy4");
		sportcatalogPage6Buy4.setOrigin(0, 0);

		// sportcatalogPage6Buy4Button
		const sportcatalogPage6Buy4Button = this.add.zone(602, 537, 116, 106);
		sportcatalogPage6Buy4Button.setOrigin(0, 0);

		// sportcatalogPage6Buy5
		const sportcatalogPage6Buy5 = this.add.image(389, 272, "sportcatalog", "sportcatalog/page6Buy5");
		sportcatalogPage6Buy5.setOrigin(0, 0);

		// sportcatalogPage6Buy5Button
		const sportcatalogPage6Buy5Button = this.add.zone(604, 286, 116, 68);
		sportcatalogPage6Buy5Button.setOrigin(0, 0);

		// sportcatalogPage6Art5
		const sportcatalogPage6Art5 = this.add.image(717, 46, "sportcatalog", "sportcatalog/page6Art5");
		sportcatalogPage6Art5.setOrigin(0, 0);

		// sportcatalogPage6Previous
		const sportcatalogPage6Previous = this.add.image(190, 590, "sportcatalog", "sportcatalog/page6Previous");
		sportcatalogPage6Previous.setOrigin(0, 0);

		// sportcatalogPage6PreviousButton
		const sportcatalogPage6PreviousButton = this.add.zone(192, 592, 129, 220);
		sportcatalogPage6PreviousButton.setOrigin(0, 0);

		// sportcatalogPage6Next
		const sportcatalogPage6Next = this.add.image(1224, 590, "sportcatalog", "sportcatalog/page6Next");
		sportcatalogPage6Next.setOrigin(0, 0);

		// sportcatalogPage6NextButton
		const sportcatalogPage6NextButton = this.add.zone(1201, 592, 129, 220);
		sportcatalogPage6NextButton.setOrigin(0, 0);

		// sportcatalogPage6Coins
		const sportcatalogPage6Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// sportcatalogPage6Close
		const sportcatalogPage6Close = this.add.image(1222, 40, "sportcatalog", "sportcatalog/page6Close");
		sportcatalogPage6Close.setOrigin(0, 0);

		// sportcatalogPage6CloseButton
		const sportcatalogPage6CloseButton = this.add.zone(1202, 41, 127, 220);
		sportcatalogPage6CloseButton.setOrigin(0, 0);

		// sportcatalogPage6
		const sportcatalogPage6 = this.add.container(0, 0, [
			sportcatalogPage6Art1,
			sportcatalogPage6Buy1,
			sportcatalogPage6Buy1Button,
			sportcatalogPage6Art2,
			sportcatalogPage6Buy2,
			sportcatalogPage6Buy2Button,
			sportcatalogPage6Art3,
			sportcatalogPage6Buy3,
			sportcatalogPage6Buy3Button,
			sportcatalogPage6Art4,
			sportcatalogPage6Buy4,
			sportcatalogPage6Buy4Button,
			sportcatalogPage6Buy5,
			sportcatalogPage6Buy5Button,
			sportcatalogPage6Art5,
			sportcatalogPage6Previous,
			sportcatalogPage6PreviousButton,
			sportcatalogPage6Next,
			sportcatalogPage6NextButton,
			sportcatalogPage6Coins,
			sportcatalogPage6Close,
			sportcatalogPage6CloseButton
		]);
		sportcatalogPage6.visible = false;

		// sportcatalogPage7Art
		const sportcatalogPage7Art = this.add.image(479, 34, "sportcatalog", "sportcatalog/page7Art");
		sportcatalogPage7Art.setOrigin(0, 0);

		// sportcatalogPage7Close
		const sportcatalogPage7Close = this.add.image(490, 39, "sportcatalog", "sportcatalog/page7Close");
		sportcatalogPage7Close.setOrigin(0, 0);

		// sportcatalogPage7CloseButton
		const sportcatalogPage7CloseButton = this.add.zone(492, 40, 127, 220);
		sportcatalogPage7CloseButton.setOrigin(0, 0);

		// sportcatalogPage7Previous
		const sportcatalogPage7Previous = this.add.image(490, 589, "sportcatalog", "sportcatalog/page7Previous");
		sportcatalogPage7Previous.setOrigin(0, 0);

		// sportcatalogPage7PreviousButton
		const sportcatalogPage7PreviousButton = this.add.zone(492, 591, 129, 220);
		sportcatalogPage7PreviousButton.setOrigin(0, 0);

		// sportcatalogPage7Coins
		const sportcatalogPage7Coins = this.add.text(309.4, 840.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// sportcatalogPage7
		const sportcatalogPage7 = this.add.container(0, 0, [
			sportcatalogPage7Art,
			sportcatalogPage7Close,
			sportcatalogPage7CloseButton,
			sportcatalogPage7Previous,
			sportcatalogPage7PreviousButton,
			sportcatalogPage7Coins
		]);
		sportcatalogPage7.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			sportcatalogPage1,
			sportcatalogPage2,
			sportcatalogPage3,
			sportcatalogPage4,
			sportcatalogPage5,
			sportcatalogPage6,
			sportcatalogPage7
		];
		this.catalogClips = {
			page2SecretClip: createCatalogClip(1, [sportcatalogPage2SecretClipFrame1, sportcatalogPage2SecretClipFrame2]),
			page3SecretClip: createCatalogClip(2, [sportcatalogPage3SecretClipFrame1, sportcatalogPage3SecretClipFrame2]),
			page4SecretClip: createCatalogClip(3, [sportcatalogPage4SecretClipFrame1, sportcatalogPage4SecretClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, sportcatalogPage7PreviousButton, "sportcatalog/page7PreviousHit", 4);
		setCatalogHitArea(this, sportcatalogPage7CloseButton, "sportcatalog/page7CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage6CloseButton, "sportcatalog/page6CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage6NextButton, "sportcatalog/page6NextHit", 4);
		setCatalogHitArea(this, sportcatalogPage6PreviousButton, "sportcatalog/page6PreviousHit", 4);
		setCatalogHitArea(this, sportcatalogPage6Buy5Button, "sportcatalog/page6Buy5Hit", 4);
		setCatalogHitArea(this, sportcatalogPage6Buy4Button, "sportcatalog/page6Buy4Hit", 4);
		setCatalogHitArea(this, sportcatalogPage6Buy3Button, "sportcatalog/page6Buy3Hit", 4);
		setCatalogHitArea(this, sportcatalogPage6Buy2Button, "sportcatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, sportcatalogPage6Buy1Button, "sportcatalog/page6Buy1Hit", 4);
		setCatalogHitArea(this, sportcatalogPage5CloseButton, "sportcatalog/page5CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage5NextButton, "sportcatalog/page5NextHit", 4);
		setCatalogHitArea(this, sportcatalogPage5PreviousButton, "sportcatalog/page5PreviousHit", 4);
		setCatalogHitArea(this, sportcatalogPage5Buy4Button, "sportcatalog/page5Buy4Hit", 4);
		setCatalogHitArea(this, sportcatalogPage5Buy3Button, "sportcatalog/page5Buy3Hit", 4);
		setCatalogHitArea(this, sportcatalogPage5Buy2Button, "sportcatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, sportcatalogPage5Buy1Button, "sportcatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4SecretClipFrame2BuyButton, "sportcatalog/page4SecretClipFrame2BuyHit", 4);
		sportcatalogPage4SecretClipFrame2CloseButton.setInteractive({ useHandCursor: true });
		sportcatalogPage4SecretClipFrame2BackButton.setInteractive({ useHandCursor: true });
		sportcatalogPage4SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, sportcatalogPage4CloseButton, "sportcatalog/page4CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage4NextButton, "sportcatalog/page4NextHit", 4);
		setCatalogHitArea(this, sportcatalogPage4PreviousButton, "sportcatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy7Button, "sportcatalog/page4Buy7Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy6Button, "sportcatalog/page4Buy6Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy5Button, "sportcatalog/page4Buy5Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy4Button, "sportcatalog/page4Buy4Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy3Button, "sportcatalog/page4Buy3Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy2Button, "sportcatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, sportcatalogPage4Buy1Button, "sportcatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, sportcatalogPage3SecretClipFrame2BuyButton, "sportcatalog/page3SecretClipFrame2BuyHit", 4);
		sportcatalogPage3SecretClipFrame2CloseButton.setInteractive({ useHandCursor: true });
		sportcatalogPage3SecretClipFrame2BackButton.setInteractive({ useHandCursor: true });
		sportcatalogPage3SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, sportcatalogPage3CloseButton, "sportcatalog/page3CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage3NextButton, "sportcatalog/page3NextHit", 4);
		setCatalogHitArea(this, sportcatalogPage3PreviousButton, "sportcatalog/page3PreviousHit", 4);
		setCatalogHitArea(this, sportcatalogPage3Buy4Button, "sportcatalog/page3Buy4Hit", 4);
		setCatalogHitArea(this, sportcatalogPage3Buy3Button, "sportcatalog/page3Buy3Hit", 4);
		setCatalogHitArea(this, sportcatalogPage3Buy2Button, "sportcatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, sportcatalogPage3Buy1Button, "sportcatalog/page3Buy1Hit", 4);
		setCatalogHitArea(this, sportcatalogPage2SecretClipFrame2BuyButton, "sportcatalog/page2SecretClipFrame2BuyHit", 4);
		sportcatalogPage2SecretClipFrame2CloseButton.setInteractive({ useHandCursor: true });
		sportcatalogPage2SecretClipFrame2BackButton.setInteractive({ useHandCursor: true });
		sportcatalogPage2SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, sportcatalogPage2CloseButton, "sportcatalog/page2CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage2NextButton, "sportcatalog/page2NextHit", 4);
		setCatalogHitArea(this, sportcatalogPage2PreviousButton, "sportcatalog/page2PreviousHit", 4);
		setCatalogHitArea(this, sportcatalogPage2Buy5Button, "sportcatalog/page2Buy5Hit", 4);
		setCatalogHitArea(this, sportcatalogPage2Buy4Button, "sportcatalog/page2Buy4Hit", 4);
		setCatalogHitArea(this, sportcatalogPage2Buy3Button, "sportcatalog/page2Buy3Hit", 4);
		setCatalogHitArea(this, sportcatalogPage2Buy2Button, "sportcatalog/page2Buy2Hit", 4);
		setCatalogHitArea(this, sportcatalogPage2Buy1Button, "sportcatalog/page2Buy1Hit", 4);
		setCatalogHitArea(this, sportcatalogPage1CloseButton, "sportcatalog/page1CloseHit", 4);
		setCatalogHitArea(this, sportcatalogPage1NextButton, "sportcatalog/page1NextHit", 4);
		sportcatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(sportcatalogPage1NextButton, sportcatalogPage1Next, "sportcatalog/page1Next");

		sportcatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(sportcatalogPage1CloseButton, sportcatalogPage1Close, "sportcatalog/page1Close");

		sportcatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		addCatalogButtonStates(sportcatalogPage2Buy1Button, sportcatalogPage2Buy1, "sportcatalog/page2Buy1");

		sportcatalogPage2Buy1Button.on("pointerup", () => {
			buyCatalogItem(277);
		});

		addCatalogButtonStates(sportcatalogPage2Buy2Button, sportcatalogPage2Buy2, "sportcatalog/page2Buy2");

		sportcatalogPage2Buy2Button.on("pointerup", () => {
			buyCatalogItem(6013);
		});

		addCatalogButtonStates(sportcatalogPage2Buy3Button, sportcatalogPage2Buy3, "sportcatalog/page2Buy3");

		sportcatalogPage2Buy3Button.on("pointerup", () => {
			buyCatalogItem(220);
		});

		addCatalogButtonStates(sportcatalogPage2Buy4Button, sportcatalogPage2Buy4, "sportcatalog/page2Buy4");

		sportcatalogPage2Buy4Button.on("pointerup", () => {
			buyCatalogItem(461);
		});

		addCatalogButtonStates(sportcatalogPage2Buy5Button, sportcatalogPage2Buy5, "sportcatalog/page2Buy5");

		sportcatalogPage2Buy5Button.on("pointerup", () => {
			buyCatalogItem(278);
		});

		addCatalogButtonStates(sportcatalogPage2PreviousButton, sportcatalogPage2Previous, "sportcatalog/page2Previous");

		sportcatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(sportcatalogPage2NextButton, sportcatalogPage2Next, "sportcatalog/page2Next");

		sportcatalogPage2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(sportcatalogPage2CloseButton, sportcatalogPage2Close, "sportcatalog/page2Close");

		sportcatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		sportcatalogPage2SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page2SecretClip, 1);
		});

		sportcatalogPage2SecretClipFrame2BackButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(sportcatalogPage2SecretClipFrame2CloseButton, sportcatalogPage2SecretClipFrame2Close, "sportcatalog/page2SecretClipFrame2Close");

		sportcatalogPage2SecretClipFrame2CloseButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(sportcatalogPage2SecretClipFrame2BuyButton, sportcatalogPage2SecretClipFrame2Buy, "sportcatalog/page2SecretClipFrame2Buy");

		sportcatalogPage2SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4143);
		});

		addCatalogButtonStates(sportcatalogPage3Buy1Button, sportcatalogPage3Buy1, "sportcatalog/page3Buy1");

		sportcatalogPage3Buy1Button.on("pointerup", () => {
			buyCatalogItem(5018);
		});

		addCatalogButtonStates(sportcatalogPage3Buy2Button, sportcatalogPage3Buy2, "sportcatalog/page3Buy2");

		sportcatalogPage3Buy2Button.on("pointerup", () => {
			buyCatalogItem(4053);
		});

		addCatalogButtonStates(sportcatalogPage3Buy3Button, sportcatalogPage3Buy3, "sportcatalog/page3Buy3");

		sportcatalogPage3Buy3Button.on("pointerup", () => {
			buyCatalogItem(1036);
		});

		addCatalogButtonStates(sportcatalogPage3Buy4Button, sportcatalogPage3Buy4, "sportcatalog/page3Buy4");

		sportcatalogPage3Buy4Button.on("pointerup", () => {
			buyCatalogItem(4054);
		});

		addCatalogButtonStates(sportcatalogPage3PreviousButton, sportcatalogPage3Previous, "sportcatalog/page3Previous");

		sportcatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(sportcatalogPage3NextButton, sportcatalogPage3Next, "sportcatalog/page3Next");

		sportcatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(sportcatalogPage3CloseButton, sportcatalogPage3Close, "sportcatalog/page3Close");

		sportcatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		sportcatalogPage3SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page3SecretClip, 1);
		});

		sportcatalogPage3SecretClipFrame2BackButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(sportcatalogPage3SecretClipFrame2CloseButton, sportcatalogPage3SecretClipFrame2Close, "sportcatalog/page3SecretClipFrame2Close");

		sportcatalogPage3SecretClipFrame2CloseButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(sportcatalogPage3SecretClipFrame2BuyButton, sportcatalogPage3SecretClipFrame2Buy, "sportcatalog/page3SecretClipFrame2Buy");

		sportcatalogPage3SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4144);
		});

		addCatalogButtonStates(sportcatalogPage4Buy1Button, sportcatalogPage4Buy1, "sportcatalog/page4Buy1");

		sportcatalogPage4Buy1Button.on("pointerup", () => {
			buyCatalogItem(4139);
		});

		addCatalogButtonStates(sportcatalogPage4Buy2Button, sportcatalogPage4Buy2, "sportcatalog/page4Buy2");

		sportcatalogPage4Buy2Button.on("pointerup", () => {
			buyCatalogItem(6011);
		});

		addCatalogButtonStates(sportcatalogPage4Buy3Button, sportcatalogPage4Buy3, "sportcatalog/page4Buy3");

		sportcatalogPage4Buy3Button.on("pointerup", () => {
			buyCatalogItem(1067);
		});

		addCatalogButtonStates(sportcatalogPage4Buy4Button, sportcatalogPage4Buy4, "sportcatalog/page4Buy4");

		sportcatalogPage4Buy4Button.on("pointerup", () => {
			buyCatalogItem(4140);
		});

		addCatalogButtonStates(sportcatalogPage4Buy5Button, sportcatalogPage4Buy5, "sportcatalog/page4Buy5");

		sportcatalogPage4Buy5Button.on("pointerup", () => {
			buyCatalogItem(1042);
		});

		addCatalogButtonStates(sportcatalogPage4Buy6Button, sportcatalogPage4Buy6, "sportcatalog/page4Buy6");

		sportcatalogPage4Buy6Button.on("pointerup", () => {
			buyCatalogItem(1103);
		});

		addCatalogButtonStates(sportcatalogPage4Buy7Button, sportcatalogPage4Buy7, "sportcatalog/page4Buy7");

		sportcatalogPage4Buy7Button.on("pointerup", () => {
			buyCatalogItem(4040);
		});

		addCatalogButtonStates(sportcatalogPage4PreviousButton, sportcatalogPage4Previous, "sportcatalog/page4Previous");

		sportcatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(sportcatalogPage4NextButton, sportcatalogPage4Next, "sportcatalog/page4Next");

		sportcatalogPage4NextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(sportcatalogPage4CloseButton, sportcatalogPage4Close, "sportcatalog/page4Close");

		sportcatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		sportcatalogPage4SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page4SecretClip, 1);
		});

		sportcatalogPage4SecretClipFrame2BackButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(sportcatalogPage4SecretClipFrame2CloseButton, sportcatalogPage4SecretClipFrame2Close, "sportcatalog/page4SecretClipFrame2Close");

		sportcatalogPage4SecretClipFrame2CloseButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(sportcatalogPage4SecretClipFrame2BuyButton, sportcatalogPage4SecretClipFrame2Buy, "sportcatalog/page4SecretClipFrame2Buy");

		sportcatalogPage4SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(5048);
		});

		addCatalogButtonStates(sportcatalogPage5Buy1Button, sportcatalogPage5Buy1, "sportcatalog/page5Buy1");

		sportcatalogPage5Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 292);
		});

		addCatalogButtonStates(sportcatalogPage5Buy2Button, sportcatalogPage5Buy2, "sportcatalog/page5Buy2");

		sportcatalogPage5Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 291);
		});

		addCatalogButtonStates(sportcatalogPage5Buy3Button, sportcatalogPage5Buy3, "sportcatalog/page5Buy3");

		sportcatalogPage5Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 288);
		});

		addCatalogButtonStates(sportcatalogPage5Buy4Button, sportcatalogPage5Buy4, "sportcatalog/page5Buy4");

		sportcatalogPage5Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 299);
		});

		addCatalogButtonStates(sportcatalogPage5PreviousButton, sportcatalogPage5Previous, "sportcatalog/page5Previous");

		sportcatalogPage5PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(sportcatalogPage5NextButton, sportcatalogPage5Next, "sportcatalog/page5Next");

		sportcatalogPage5NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(sportcatalogPage5CloseButton, sportcatalogPage5Close, "sportcatalog/page5Close");

		sportcatalogPage5CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		addCatalogButtonStates(sportcatalogPage6Buy1Button, sportcatalogPage6Buy1, "sportcatalog/page6Buy1");

		sportcatalogPage6Buy1Button.on("pointerup", () => {
			buyCatalogItem(998);
		});

		addCatalogButtonStates(sportcatalogPage6Buy2Button, sportcatalogPage6Buy2, "sportcatalog/page6Buy2");

		sportcatalogPage6Buy2Button.on("pointerup", () => {
			buyCatalogItem(919);
		});

		addCatalogButtonStates(sportcatalogPage6Buy3Button, sportcatalogPage6Buy3, "sportcatalog/page6Buy3");

		sportcatalogPage6Buy3Button.on("pointerup", () => {
			buyCatalogItem(936);
		});

		addCatalogButtonStates(sportcatalogPage6Buy4Button, sportcatalogPage6Buy4, "sportcatalog/page6Buy4");

		sportcatalogPage6Buy4Button.on("pointerup", () => {
			buyCatalogItem(785);
		});

		addCatalogButtonStates(sportcatalogPage6Buy5Button, sportcatalogPage6Buy5, "sportcatalog/page6Buy5");

		sportcatalogPage6Buy5Button.on("pointerup", () => {
			buyCatalogItem(464);
		});

		addCatalogButtonStates(sportcatalogPage6PreviousButton, sportcatalogPage6Previous, "sportcatalog/page6Previous");

		sportcatalogPage6PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(sportcatalogPage6NextButton, sportcatalogPage6Next, "sportcatalog/page6Next");

		sportcatalogPage6NextButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(sportcatalogPage6CloseButton, sportcatalogPage6Close, "sportcatalog/page6Close");

		sportcatalogPage6CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		addCatalogButtonStates(sportcatalogPage7CloseButton, sportcatalogPage7Close, "sportcatalog/page7Close");

		sportcatalogPage7CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_SPORT);
		});

		addCatalogButtonStates(sportcatalogPage7PreviousButton, sportcatalogPage7Previous, "sportcatalog/page7Previous");

		sportcatalogPage7PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_SPORT);
	}
}
