import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, addCatalogSecretStars, buyIglooItem, createCatalogClip, goToCatalogPage, loadCatalogSecretStars, refreshCatalogInput, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_PETS } from '../../sceneNames.js';
import { buyPuffleCareItem } from '../../prompt/buyPuffleHelper.js';

export class PetsCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_PETS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "petscatalog",
			paths: ["assets/catalogs/pets/petscatalog.json"]
		});

		loadCatalogSecretStars(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "CCComicrazyItalic",
			paths: ["assets/fonts/CCComicrazyItalic.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// petscatalogBlocker
		const petscatalogBlocker = this.add.zone(0, 0, 1520, 960);
		petscatalogBlocker.setOrigin(0, 0);

		// petscatalogPage1Art
		const petscatalogPage1Art = this.add.image(479, 34, "petscatalog", "petscatalog/page1Art");
		petscatalogPage1Art.setOrigin(0, 0);

		// petscatalogPage1Next
		const petscatalogPage1Next = this.add.image(946, 588, "petscatalog", "petscatalog/page1NextOver");
		petscatalogPage1Next.setOrigin(0, 0);
		petscatalogPage1Next.visible = false;

		// petscatalogPage1NextButton
		const petscatalogPage1NextButton = this.add.zone(481, 36, 570, 788);
		petscatalogPage1NextButton.setOrigin(0, 0);

		// petscatalogPage1Close
		const petscatalogPage1Close = this.add.image(944, 39, "petscatalog", "petscatalog/page1Close");
		petscatalogPage1Close.setOrigin(0, 0);

		// petscatalogPage1CloseButton
		const petscatalogPage1CloseButton = this.add.zone(923, 40, 127, 220);
		petscatalogPage1CloseButton.setOrigin(0, 0);

		// petscatalogPage1
		const petscatalogPage1 = this.add.container(0, 0, [
			petscatalogPage1Art,
			petscatalogPage1Next,
			petscatalogPage1NextButton,
			petscatalogPage1Close,
			petscatalogPage1CloseButton
		]);

		// petscatalogPage2Art1
		const petscatalogPage2Art1 = this.add.image(178, 36, "petscatalog", "petscatalog/page2Art1");
		petscatalogPage2Art1.setOrigin(0, 0);

		// petscatalogPage2Buy1
		const petscatalogPage2Buy1 = this.add.image(565, 470, "petscatalog", "petscatalog/page2Buy1");
		petscatalogPage2Buy1.setOrigin(0, 0);

		// petscatalogPage2Buy1Button
		const petscatalogPage2Buy1Button = this.add.zone(565, 470, 96, 54);
		petscatalogPage2Buy1Button.setOrigin(0, 0);

		// petscatalogPage2Art2
		const petscatalogPage2Art2 = this.add.image(640, 342, "petscatalog", "petscatalog/page2Art2");
		petscatalogPage2Art2.setOrigin(0, 0);

		// petscatalogPage2Buy2
		const petscatalogPage2Buy2 = this.add.image(878, 462, "petscatalog", "petscatalog/page2Buy2");
		petscatalogPage2Buy2.setOrigin(0, 0);

		// petscatalogPage2Buy2Button
		const petscatalogPage2Buy2Button = this.add.zone(878, 462, 96, 53);
		petscatalogPage2Buy2Button.setOrigin(0, 0);

		// petscatalogPage2Art3
		const petscatalogPage2Art3 = this.add.image(196, 73, "petscatalog", "petscatalog/page2Art3");
		petscatalogPage2Art3.setOrigin(0, 0);

		// petscatalogPage2Buy3
		const petscatalogPage2Buy3 = this.add.image(1069, 688, "petscatalog", "petscatalog/page2Buy3");
		petscatalogPage2Buy3.setOrigin(0, 0);

		// petscatalogPage2Buy3Button
		const petscatalogPage2Buy3Button = this.add.zone(1069, 688, 95, 54);
		petscatalogPage2Buy3Button.setOrigin(0, 0);

		// petscatalogPage2Art4
		const petscatalogPage2Art4 = this.add.image(240, 62, "petscatalog", "petscatalog/page2Art4");
		petscatalogPage2Art4.setOrigin(0, 0);

		// petscatalogPage2Buy4
		const petscatalogPage2Buy4 = this.add.image(278, 659, "petscatalog", "petscatalog/page2Buy4");
		petscatalogPage2Buy4.setOrigin(0, 0);

		// petscatalogPage2Buy4Button
		const petscatalogPage2Buy4Button = this.add.zone(278, 659, 126, 71);
		petscatalogPage2Buy4Button.setOrigin(0, 0);

		// petscatalogPage2Art5
		const petscatalogPage2Art5 = this.add.image(357, 121, "petscatalog", "petscatalog/page2Art5");
		petscatalogPage2Art5.setOrigin(0, 0);

		// petscatalogPage2Buy5
		const petscatalogPage2Buy5 = this.add.image(1078, 209, "petscatalog", "petscatalog/page2Buy5");
		petscatalogPage2Buy5.setOrigin(0, 0);

		// petscatalogPage2Buy5Button
		const petscatalogPage2Buy5Button = this.add.zone(1078, 209, 96, 53);
		petscatalogPage2Buy5Button.setOrigin(0, 0);

		// petscatalogPage2Art6
		const petscatalogPage2Art6 = this.add.image(196, 39, "petscatalog", "petscatalog/page2Art6");
		petscatalogPage2Art6.setOrigin(0, 0);

		// petscatalogPage2Previous
		const petscatalogPage2Previous = this.add.image(190, 590, "petscatalog", "petscatalog/page2Previous");
		petscatalogPage2Previous.setOrigin(0, 0);

		// petscatalogPage2PreviousButton
		const petscatalogPage2PreviousButton = this.add.zone(192, 592, 129, 220);
		petscatalogPage2PreviousButton.setOrigin(0, 0);

		// petscatalogPage2Next
		const petscatalogPage2Next = this.add.image(1224, 590, "petscatalog", "petscatalog/page2Next");
		petscatalogPage2Next.setOrigin(0, 0);

		// petscatalogPage2NextButton
		const petscatalogPage2NextButton = this.add.zone(1201, 592, 129, 220);
		petscatalogPage2NextButton.setOrigin(0, 0);

		// petscatalogPage2Close
		const petscatalogPage2Close = this.add.image(1223, 41, "petscatalog", "petscatalog/page2Close");
		petscatalogPage2Close.setOrigin(0, 0);

		// petscatalogPage2CloseButton
		const petscatalogPage2CloseButton = this.add.zone(1203, 42, 127, 220);
		petscatalogPage2CloseButton.setOrigin(0, 0);

		// petscatalogPage2Coins
		const petscatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage2SecretClipFrame1
		const petscatalogPage2SecretClipFrame1 = this.add.container(0, 0);

		// petscatalogPage2SecretClipFrame2Secret1Button
		const petscatalogPage2SecretClipFrame2Secret1Button = this.add.zone(462, 190, 506, 374);
		petscatalogPage2SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2Art1
		const petscatalogPage2SecretClipFrame2Art1 = this.add.image(461, 190, "petscatalog", "petscatalog/page2SecretClipFrame2Art1");
		petscatalogPage2SecretClipFrame2Art1.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2Buy
		const petscatalogPage2SecretClipFrame2Buy = this.add.image(774, 385, "petscatalog", "petscatalog/page2SecretClipFrame2Buy");
		petscatalogPage2SecretClipFrame2Buy.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2BuyButton
		const petscatalogPage2SecretClipFrame2BuyButton = this.add.zone(774, 385, 96, 54);
		petscatalogPage2SecretClipFrame2BuyButton.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2Art2
		const petscatalogPage2SecretClipFrame2Art2 = this.add.image(750, 293, "petscatalog", "petscatalog/page2SecretClipFrame2Art2");
		petscatalogPage2SecretClipFrame2Art2.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2Secret2
		const petscatalogPage2SecretClipFrame2Secret2 = this.add.image(840, 505, "petscatalog", "petscatalog/page2SecretClipFrame2Secret2");
		petscatalogPage2SecretClipFrame2Secret2.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2Secret2Button
		const petscatalogPage2SecretClipFrame2Secret2Button = this.add.zone(825, 501, 116, 37);
		petscatalogPage2SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// petscatalogPage2SecretClipFrame2
		const petscatalogPage2SecretClipFrame2 = this.add.container(0, 0, [
			petscatalogPage2SecretClipFrame2Secret1Button,
			petscatalogPage2SecretClipFrame2Art1,
			petscatalogPage2SecretClipFrame2Buy,
			petscatalogPage2SecretClipFrame2BuyButton,
			petscatalogPage2SecretClipFrame2Art2,
			petscatalogPage2SecretClipFrame2Secret2,
			petscatalogPage2SecretClipFrame2Secret2Button
		]);

		// petscatalogPage2SecretButton
		const petscatalogPage2SecretButton = this.add.zone(388, 66, 211, 87);
		petscatalogPage2SecretButton.setOrigin(0, 0);

		// petscatalogPage2
		const petscatalogPage2 = this.add.container(0, 0, [
			petscatalogPage2Art1,
			petscatalogPage2Buy1,
			petscatalogPage2Buy1Button,
			petscatalogPage2Art2,
			petscatalogPage2Buy2,
			petscatalogPage2Buy2Button,
			petscatalogPage2Art3,
			petscatalogPage2Buy3,
			petscatalogPage2Buy3Button,
			petscatalogPage2Art4,
			petscatalogPage2Buy4,
			petscatalogPage2Buy4Button,
			petscatalogPage2Art5,
			petscatalogPage2Buy5,
			petscatalogPage2Buy5Button,
			petscatalogPage2Art6,
			petscatalogPage2Previous,
			petscatalogPage2PreviousButton,
			petscatalogPage2Next,
			petscatalogPage2NextButton,
			petscatalogPage2Close,
			petscatalogPage2CloseButton,
			petscatalogPage2Coins,
			petscatalogPage2SecretClipFrame1,
			petscatalogPage2SecretClipFrame2,
			petscatalogPage2SecretButton
		]);
		petscatalogPage2.visible = false;

		// petscatalogPage3Art1
		const petscatalogPage3Art1 = this.add.image(178, 36, "petscatalog", "petscatalog/page3Art1");
		petscatalogPage3Art1.setOrigin(0, 0);

		// petscatalogPage3Buy1
		const petscatalogPage3Buy1 = this.add.image(272, 449, "petscatalog", "petscatalog/page3Buy1");
		petscatalogPage3Buy1.setOrigin(0, 0);

		// petscatalogPage3Buy1Button
		const petscatalogPage3Buy1Button = this.add.zone(272, 449, 133, 74);
		petscatalogPage3Buy1Button.setOrigin(0, 0);

		// petscatalogPage3Art2
		const petscatalogPage3Art2 = this.add.image(211, 56, "petscatalog", "petscatalog/page3Art2");
		petscatalogPage3Art2.setOrigin(0, 0);

		// petscatalogPage3Buy2
		const petscatalogPage3Buy2 = this.add.image(496, 683, "petscatalog", "petscatalog/page3Buy2");
		petscatalogPage3Buy2.setOrigin(0, 0);

		// petscatalogPage3Buy2Button
		const petscatalogPage3Buy2Button = this.add.zone(496, 683, 132, 73);
		petscatalogPage3Buy2Button.setOrigin(0, 0);

		// petscatalogPage3Art3
		const petscatalogPage3Art3 = this.add.image(804, 110, "petscatalog", "petscatalog/page3Art3");
		petscatalogPage3Art3.setOrigin(0, 0);

		// petscatalogPage3Buy3
		const petscatalogPage3Buy3 = this.add.image(856, 401, "petscatalog", "petscatalog/page3Buy3");
		petscatalogPage3Buy3.setOrigin(0, 0);

		// petscatalogPage3Buy3Button
		const petscatalogPage3Buy3Button = this.add.zone(856, 401, 132, 74);
		petscatalogPage3Buy3Button.setOrigin(0, 0);

		// petscatalogPage3Art4
		const petscatalogPage3Art4 = this.add.image(836, 519, "petscatalog", "petscatalog/page3Art4");
		petscatalogPage3Art4.setOrigin(0, 0);

		// petscatalogPage3Buy4
		const petscatalogPage3Buy4 = this.add.image(1091, 686, "petscatalog", "petscatalog/page3Buy4");
		petscatalogPage3Buy4.setOrigin(0, 0);

		// petscatalogPage3Buy4Button
		const petscatalogPage3Buy4Button = this.add.zone(1091, 686, 115, 64);
		petscatalogPage3Buy4Button.setOrigin(0, 0);

		// petscatalogPage3Art5
		const petscatalogPage3Art5 = this.add.image(1095, 117, "petscatalog", "petscatalog/page3Art5");
		petscatalogPage3Art5.setOrigin(0, 0);

		// petscatalogPage3Buy5
		const petscatalogPage3Buy5 = this.add.image(1122, 247, "petscatalog", "petscatalog/page3Buy5");
		petscatalogPage3Buy5.setOrigin(0, 0);

		// petscatalogPage3Buy5Button
		const petscatalogPage3Buy5Button = this.add.zone(1122, 247, 133, 74);
		petscatalogPage3Buy5Button.setOrigin(0, 0);

		// petscatalogPage3Art6
		const petscatalogPage3Art6 = this.add.image(531, 39, "petscatalog", "petscatalog/page3Art6");
		petscatalogPage3Art6.setOrigin(0, 0);

		// petscatalogPage3Previous
		const petscatalogPage3Previous = this.add.image(190, 590, "petscatalog", "petscatalog/page3Previous");
		petscatalogPage3Previous.setOrigin(0, 0);

		// petscatalogPage3PreviousButton
		const petscatalogPage3PreviousButton = this.add.zone(192, 592, 129, 220);
		petscatalogPage3PreviousButton.setOrigin(0, 0);

		// petscatalogPage3Next
		const petscatalogPage3Next = this.add.image(1224, 590, "petscatalog", "petscatalog/page3Next");
		petscatalogPage3Next.setOrigin(0, 0);

		// petscatalogPage3NextButton
		const petscatalogPage3NextButton = this.add.zone(1201, 592, 129, 220);
		petscatalogPage3NextButton.setOrigin(0, 0);

		// petscatalogPage3Close
		const petscatalogPage3Close = this.add.image(1223, 41, "petscatalog", "petscatalog/page3Close");
		petscatalogPage3Close.setOrigin(0, 0);

		// petscatalogPage3CloseButton
		const petscatalogPage3CloseButton = this.add.zone(1203, 42, 127, 220);
		petscatalogPage3CloseButton.setOrigin(0, 0);

		// petscatalogPage3Coins
		const petscatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage3
		const petscatalogPage3 = this.add.container(0, 0, [
			petscatalogPage3Art1,
			petscatalogPage3Buy1,
			petscatalogPage3Buy1Button,
			petscatalogPage3Art2,
			petscatalogPage3Buy2,
			petscatalogPage3Buy2Button,
			petscatalogPage3Art3,
			petscatalogPage3Buy3,
			petscatalogPage3Buy3Button,
			petscatalogPage3Art4,
			petscatalogPage3Buy4,
			petscatalogPage3Buy4Button,
			petscatalogPage3Art5,
			petscatalogPage3Buy5,
			petscatalogPage3Buy5Button,
			petscatalogPage3Art6,
			petscatalogPage3Previous,
			petscatalogPage3PreviousButton,
			petscatalogPage3Next,
			petscatalogPage3NextButton,
			petscatalogPage3Close,
			petscatalogPage3CloseButton,
			petscatalogPage3Coins
		]);
		petscatalogPage3.visible = false;

		// petscatalogPage4Art1
		const petscatalogPage4Art1 = this.add.image(178, 36, "petscatalog", "petscatalog/page4Art1");
		petscatalogPage4Art1.setOrigin(0, 0);

		// petscatalogPage4Buy1
		const petscatalogPage4Buy1 = this.add.image(1093, 107, "petscatalog", "petscatalog/page4Buy1");
		petscatalogPage4Buy1.setOrigin(0, 0);

		// petscatalogPage4Buy1Button
		const petscatalogPage4Buy1Button = this.add.zone(1093, 107, 132, 74);
		petscatalogPage4Buy1Button.setOrigin(0, 0);

		// petscatalogPage4Art2
		const petscatalogPage4Art2 = this.add.image(209, 53, "petscatalog", "petscatalog/page4Art2");
		petscatalogPage4Art2.setOrigin(0, 0);

		// petscatalogPage4Buy2
		const petscatalogPage4Buy2 = this.add.image(1128, 603, "petscatalog", "petscatalog/page4Buy2");
		petscatalogPage4Buy2.setOrigin(0, 0);

		// petscatalogPage4Buy2Button
		const petscatalogPage4Buy2Button = this.add.zone(1128, 603, 133, 74);
		petscatalogPage4Buy2Button.setOrigin(0, 0);

		// petscatalogPage4Art3
		const petscatalogPage4Art3 = this.add.image(264, 274, "petscatalog", "petscatalog/page4Art3");
		petscatalogPage4Art3.setOrigin(0, 0);

		// petscatalogPage4Buy3
		const petscatalogPage4Buy3 = this.add.image(289, 402, "petscatalog", "petscatalog/page4Buy3");
		petscatalogPage4Buy3.setOrigin(0, 0);

		// petscatalogPage4Buy3Button
		const petscatalogPage4Buy3Button = this.add.zone(289, 402, 122, 68);
		petscatalogPage4Buy3Button.setOrigin(0, 0);

		// petscatalogPage4Art4
		const petscatalogPage4Art4 = this.add.image(390, 571, "petscatalog", "petscatalog/page4Art4");
		petscatalogPage4Art4.setOrigin(0, 0);

		// petscatalogPage4Buy4
		const petscatalogPage4Buy4 = this.add.image(540, 665, "petscatalog", "petscatalog/page4Buy4");
		petscatalogPage4Buy4.setOrigin(0, 0);

		// petscatalogPage4Buy4Button
		const petscatalogPage4Buy4Button = this.add.zone(540, 665, 116, 64);
		petscatalogPage4Buy4Button.setOrigin(0, 0);

		// petscatalogPage4Art5
		const petscatalogPage4Art5 = this.add.image(531, 138, "petscatalog", "petscatalog/page4Art5");
		petscatalogPage4Art5.setOrigin(0, 0);

		// petscatalogPage4Buy5
		const petscatalogPage4Buy5 = this.add.image(552, 235, "petscatalog", "petscatalog/page4Buy5");
		petscatalogPage4Buy5.setOrigin(0, 0);

		// petscatalogPage4Buy5Button
		const petscatalogPage4Buy5Button = this.add.zone(552, 235, 132, 74);
		petscatalogPage4Buy5Button.setOrigin(0, 0);

		// petscatalogPage4Art6
		const petscatalogPage4Art6 = this.add.image(192, 39, "petscatalog", "petscatalog/page4Art6");
		petscatalogPage4Art6.setOrigin(0, 0);

		// petscatalogPage4Previous
		const petscatalogPage4Previous = this.add.image(190, 590, "petscatalog", "petscatalog/page4Previous");
		petscatalogPage4Previous.setOrigin(0, 0);

		// petscatalogPage4PreviousButton
		const petscatalogPage4PreviousButton = this.add.zone(192, 592, 129, 220);
		petscatalogPage4PreviousButton.setOrigin(0, 0);

		// petscatalogPage4Next
		const petscatalogPage4Next = this.add.image(1224, 590, "petscatalog", "petscatalog/page4Next");
		petscatalogPage4Next.setOrigin(0, 0);

		// petscatalogPage4NextButton
		const petscatalogPage4NextButton = this.add.zone(1201, 592, 129, 220);
		petscatalogPage4NextButton.setOrigin(0, 0);

		// petscatalogPage4Close
		const petscatalogPage4Close = this.add.image(1223, 41, "petscatalog", "petscatalog/page4Close");
		petscatalogPage4Close.setOrigin(0, 0);

		// petscatalogPage4CloseButton
		const petscatalogPage4CloseButton = this.add.zone(1203, 42, 127, 220);
		petscatalogPage4CloseButton.setOrigin(0, 0);

		// petscatalogPage4Coins
		const petscatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage4
		const petscatalogPage4 = this.add.container(0, 0, [
			petscatalogPage4Art1,
			petscatalogPage4Buy1,
			petscatalogPage4Buy1Button,
			petscatalogPage4Art2,
			petscatalogPage4Buy2,
			petscatalogPage4Buy2Button,
			petscatalogPage4Art3,
			petscatalogPage4Buy3,
			petscatalogPage4Buy3Button,
			petscatalogPage4Art4,
			petscatalogPage4Buy4,
			petscatalogPage4Buy4Button,
			petscatalogPage4Art5,
			petscatalogPage4Buy5,
			petscatalogPage4Buy5Button,
			petscatalogPage4Art6,
			petscatalogPage4Previous,
			petscatalogPage4PreviousButton,
			petscatalogPage4Next,
			petscatalogPage4NextButton,
			petscatalogPage4Close,
			petscatalogPage4CloseButton,
			petscatalogPage4Coins
		]);
		petscatalogPage4.visible = false;

		// petscatalogPage5Art1
		const petscatalogPage5Art1 = this.add.image(178, 36, "petscatalog", "petscatalog/page5Art1");
		petscatalogPage5Art1.setOrigin(0, 0);

		// petscatalogPage5Buy1
		const petscatalogPage5Buy1 = this.add.image(1076, 541, "petscatalog", "petscatalog/page5Buy1");
		petscatalogPage5Buy1.setOrigin(0, 0);

		// petscatalogPage5Buy1Button
		const petscatalogPage5Buy1Button = this.add.zone(1076, 541, 95, 53);
		petscatalogPage5Buy1Button.setOrigin(0, 0);

		// petscatalogPage5Art2
		const petscatalogPage5Art2 = this.add.image(862, 632, "petscatalog", "petscatalog/page5Art2");
		petscatalogPage5Art2.setOrigin(0, 0);

		// petscatalogPage5Buy2
		const petscatalogPage5Buy2 = this.add.image(885, 723, "petscatalog", "petscatalog/page5Buy2");
		petscatalogPage5Buy2.setOrigin(0, 0);

		// petscatalogPage5Buy2Button
		const petscatalogPage5Buy2Button = this.add.zone(885, 723, 96, 53);
		petscatalogPage5Buy2Button.setOrigin(0, 0);

		// petscatalogPage5Art3
		const petscatalogPage5Art3 = this.add.image(207, 408, "petscatalog", "petscatalog/page5Art3");
		petscatalogPage5Art3.setOrigin(0, 0);

		// petscatalogPage5Buy3
		const petscatalogPage5Buy3 = this.add.image(347, 546, "petscatalog", "petscatalog/page5Buy3");
		petscatalogPage5Buy3.setOrigin(0, 0);

		// petscatalogPage5Buy3Button
		const petscatalogPage5Buy3Button = this.add.zone(347, 546, 96, 53);
		petscatalogPage5Buy3Button.setOrigin(0, 0);

		// petscatalogPage5Art4
		const petscatalogPage5Art4 = this.add.image(478, 638, "petscatalog", "petscatalog/page5Art4");
		petscatalogPage5Art4.setOrigin(0, 0);

		// petscatalogPage5Buy4
		const petscatalogPage5Buy4 = this.add.image(516, 724, "petscatalog", "petscatalog/page5Buy4");
		petscatalogPage5Buy4.setOrigin(0, 0);

		// petscatalogPage5Buy4Button
		const petscatalogPage5Buy4Button = this.add.zone(516, 724, 96, 53);
		petscatalogPage5Buy4Button.setOrigin(0, 0);

		// petscatalogPage5Art5
		const petscatalogPage5Art5 = this.add.image(477, 274, "petscatalog", "petscatalog/page5Art5");
		petscatalogPage5Art5.setOrigin(0, 0);

		// petscatalogPage5Buy5
		const petscatalogPage5Buy5 = this.add.image(519, 360, "petscatalog", "petscatalog/page5Buy5");
		petscatalogPage5Buy5.setOrigin(0, 0);

		// petscatalogPage5Buy5Button
		const petscatalogPage5Buy5Button = this.add.zone(519, 360, 96, 54);
		petscatalogPage5Buy5Button.setOrigin(0, 0);

		// petscatalogPage5Art6
		const petscatalogPage5Art6 = this.add.image(419, 82, "petscatalog", "petscatalog/page5Art6");
		petscatalogPage5Art6.setOrigin(0, 0);

		// petscatalogPage5Buy6
		const petscatalogPage5Buy6 = this.add.image(1106, 175, "petscatalog", "petscatalog/page5Buy6");
		petscatalogPage5Buy6.setOrigin(0, 0);

		// petscatalogPage5Buy6Button
		const petscatalogPage5Buy6Button = this.add.zone(1106, 175, 96, 53);
		petscatalogPage5Buy6Button.setOrigin(0, 0);

		// petscatalogPage5Art7
		const petscatalogPage5Art7 = this.add.image(239, 68, "petscatalog", "petscatalog/page5Art7");
		petscatalogPage5Art7.setOrigin(0, 0);

		// petscatalogPage5Buy7
		const petscatalogPage5Buy7 = this.add.image(872, 354, "petscatalog", "petscatalog/page5Buy7");
		petscatalogPage5Buy7.setOrigin(0, 0);

		// petscatalogPage5Buy7Button
		const petscatalogPage5Buy7Button = this.add.zone(872, 354, 110, 61);
		petscatalogPage5Buy7Button.setOrigin(0, 0);

		// petscatalogPage5Art8
		const petscatalogPage5Art8 = this.add.image(200, 39, "petscatalog", "petscatalog/page5Art8");
		petscatalogPage5Art8.setOrigin(0, 0);

		// petscatalogPage5Previous
		const petscatalogPage5Previous = this.add.image(190, 590, "petscatalog", "petscatalog/page5Previous");
		petscatalogPage5Previous.setOrigin(0, 0);

		// petscatalogPage5PreviousButton
		const petscatalogPage5PreviousButton = this.add.zone(192, 592, 129, 220);
		petscatalogPage5PreviousButton.setOrigin(0, 0);

		// petscatalogPage5Next
		const petscatalogPage5Next = this.add.image(1224, 590, "petscatalog", "petscatalog/page5Next");
		petscatalogPage5Next.setOrigin(0, 0);

		// petscatalogPage5NextButton
		const petscatalogPage5NextButton = this.add.zone(1201, 592, 129, 220);
		petscatalogPage5NextButton.setOrigin(0, 0);

		// petscatalogPage5Close
		const petscatalogPage5Close = this.add.image(1223, 41, "petscatalog", "petscatalog/page5Close");
		petscatalogPage5Close.setOrigin(0, 0);

		// petscatalogPage5CloseButton
		const petscatalogPage5CloseButton = this.add.zone(1203, 42, 127, 220);
		petscatalogPage5CloseButton.setOrigin(0, 0);

		// petscatalogPage5Coins
		const petscatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage5SecretClipFrame1
		const petscatalogPage5SecretClipFrame1 = this.add.container(0, 0);

		// petscatalogPage5SecretClipFrame2Secret1Button
		const petscatalogPage5SecretClipFrame2Secret1Button = this.add.zone(507, 103, 525, 624);
		petscatalogPage5SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Art1
		const petscatalogPage5SecretClipFrame2Art1 = this.add.image(497, 86, "petscatalog", "petscatalog/page5SecretClipFrame2Art1");
		petscatalogPage5SecretClipFrame2Art1.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Buy1
		const petscatalogPage5SecretClipFrame2Buy1 = this.add.image(744, 591, "petscatalog", "petscatalog/page5SecretClipFrame2Buy1");
		petscatalogPage5SecretClipFrame2Buy1.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Buy1Button
		const petscatalogPage5SecretClipFrame2Buy1Button = this.add.zone(744, 591, 128, 72);
		petscatalogPage5SecretClipFrame2Buy1Button.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Art2
		const petscatalogPage5SecretClipFrame2Art2 = this.add.image(824, 319, "petscatalog", "petscatalog/page5SecretClipFrame2Art2");
		petscatalogPage5SecretClipFrame2Art2.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Buy2
		const petscatalogPage5SecretClipFrame2Buy2 = this.add.image(656, 402, "petscatalog", "petscatalog/page5SecretClipFrame2Buy2");
		petscatalogPage5SecretClipFrame2Buy2.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Buy2Button
		const petscatalogPage5SecretClipFrame2Buy2Button = this.add.zone(656, 402, 129, 72);
		petscatalogPage5SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Art3
		const petscatalogPage5SecretClipFrame2Art3 = this.add.image(531, 126, "petscatalog", "petscatalog/page5SecretClipFrame2Art3");
		petscatalogPage5SecretClipFrame2Art3.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Buy3
		const petscatalogPage5SecretClipFrame2Buy3 = this.add.image(735, 205, "petscatalog", "petscatalog/page5SecretClipFrame2Buy3");
		petscatalogPage5SecretClipFrame2Buy3.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Buy3Button
		const petscatalogPage5SecretClipFrame2Buy3Button = this.add.zone(735, 205, 128, 71);
		petscatalogPage5SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Art4
		const petscatalogPage5SecretClipFrame2Art4 = this.add.image(817, 156, "petscatalog", "petscatalog/page5SecretClipFrame2Art4");
		petscatalogPage5SecretClipFrame2Art4.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Secret2
		const petscatalogPage5SecretClipFrame2Secret2 = this.add.image(905, 656, "petscatalog", "petscatalog/page5SecretClipFrame2Secret2");
		petscatalogPage5SecretClipFrame2Secret2.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2Secret2Button
		const petscatalogPage5SecretClipFrame2Secret2Button = this.add.zone(889, 653, 117, 36);
		petscatalogPage5SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// petscatalogPage5SecretClipFrame2
		const petscatalogPage5SecretClipFrame2 = this.add.container(0, 0, [
			petscatalogPage5SecretClipFrame2Secret1Button,
			petscatalogPage5SecretClipFrame2Art1,
			petscatalogPage5SecretClipFrame2Buy1,
			petscatalogPage5SecretClipFrame2Buy1Button,
			petscatalogPage5SecretClipFrame2Art2,
			petscatalogPage5SecretClipFrame2Buy2,
			petscatalogPage5SecretClipFrame2Buy2Button,
			petscatalogPage5SecretClipFrame2Art3,
			petscatalogPage5SecretClipFrame2Buy3,
			petscatalogPage5SecretClipFrame2Buy3Button,
			petscatalogPage5SecretClipFrame2Art4,
			petscatalogPage5SecretClipFrame2Secret2,
			petscatalogPage5SecretClipFrame2Secret2Button
		]);

		// petscatalogPage5Secret1Button
		const petscatalogPage5Secret1Button = this.add.zone(633, 68, 113, 106);
		petscatalogPage5Secret1Button.setOrigin(0, 0);

		// petscatalogPage5Secret2Button
		const petscatalogPage5Secret2Button = this.add.zone(1194, 506, 113, 106);
		petscatalogPage5Secret2Button.setOrigin(0, 0);

		// petscatalogPage5Secret3Button
		const petscatalogPage5Secret3Button = this.add.zone(204, 519, 113, 106);
		petscatalogPage5Secret3Button.setOrigin(0, 0);

		// petscatalogPage5
		const petscatalogPage5 = this.add.container(0, 0, [
			petscatalogPage5Art1,
			petscatalogPage5Buy1,
			petscatalogPage5Buy1Button,
			petscatalogPage5Art2,
			petscatalogPage5Buy2,
			petscatalogPage5Buy2Button,
			petscatalogPage5Art3,
			petscatalogPage5Buy3,
			petscatalogPage5Buy3Button,
			petscatalogPage5Art4,
			petscatalogPage5Buy4,
			petscatalogPage5Buy4Button,
			petscatalogPage5Art5,
			petscatalogPage5Buy5,
			petscatalogPage5Buy5Button,
			petscatalogPage5Art6,
			petscatalogPage5Buy6,
			petscatalogPage5Buy6Button,
			petscatalogPage5Art7,
			petscatalogPage5Buy7,
			petscatalogPage5Buy7Button,
			petscatalogPage5Art8,
			petscatalogPage5Previous,
			petscatalogPage5PreviousButton,
			petscatalogPage5Next,
			petscatalogPage5NextButton,
			petscatalogPage5Close,
			petscatalogPage5CloseButton,
			petscatalogPage5Coins,
			petscatalogPage5SecretClipFrame1,
			petscatalogPage5SecretClipFrame2,
			petscatalogPage5Secret1Button,
			petscatalogPage5Secret2Button,
			petscatalogPage5Secret3Button
		]);
		petscatalogPage5.visible = false;

		// petscatalogPage6Art1
		const petscatalogPage6Art1 = this.add.image(178, 36, "petscatalog", "petscatalog/page6Art1");
		petscatalogPage6Art1.setOrigin(0, 0);

		// petscatalogPage6Buy1
		const petscatalogPage6Buy1 = this.add.image(254, 532, "petscatalog", "petscatalog/page6Buy1");
		petscatalogPage6Buy1.setOrigin(0, 0);

		// petscatalogPage6Buy1Button
		const petscatalogPage6Buy1Button = this.add.zone(254, 532, 103, 58);
		petscatalogPage6Buy1Button.setOrigin(0, 0);

		// petscatalogPage6Buy2
		const petscatalogPage6Buy2 = this.add.image(255, 691, "petscatalog", "petscatalog/page6Buy2");
		petscatalogPage6Buy2.setOrigin(0, 0);

		// petscatalogPage6Buy2Button
		const petscatalogPage6Buy2Button = this.add.zone(255, 691, 104, 58);
		petscatalogPage6Buy2Button.setOrigin(0, 0);

		// petscatalogPage6Buy3
		const petscatalogPage6Buy3 = this.add.image(422, 698, "petscatalog", "petscatalog/page6Buy3");
		petscatalogPage6Buy3.setOrigin(0, 0);

		// petscatalogPage6Buy3Button
		const petscatalogPage6Buy3Button = this.add.zone(422, 698, 103, 58);
		petscatalogPage6Buy3Button.setOrigin(0, 0);

		// petscatalogPage6Art2
		const petscatalogPage6Art2 = this.add.image(420, 478, "petscatalog", "petscatalog/page6Art2");
		petscatalogPage6Art2.setOrigin(0, 0);

		// petscatalogPage6Buy4
		const petscatalogPage6Buy4 = this.add.image(419, 554, "petscatalog", "petscatalog/page6Buy4");
		petscatalogPage6Buy4.setOrigin(0, 0);

		// petscatalogPage6Buy4Button
		const petscatalogPage6Buy4Button = this.add.zone(419, 554, 103, 58);
		petscatalogPage6Buy4Button.setOrigin(0, 0);

		// petscatalogPage6Buy5
		const petscatalogPage6Buy5 = this.add.image(580, 531, "petscatalog", "petscatalog/page6Buy5");
		petscatalogPage6Buy5.setOrigin(0, 0);

		// petscatalogPage6Buy5Button
		const petscatalogPage6Buy5Button = this.add.zone(580, 531, 104, 57);
		petscatalogPage6Buy5Button.setOrigin(0, 0);

		// petscatalogPage6Buy6
		const petscatalogPage6Buy6 = this.add.image(584, 693, "petscatalog", "petscatalog/page6Buy6");
		petscatalogPage6Buy6.setOrigin(0, 0);

		// petscatalogPage6Buy6Button
		const petscatalogPage6Buy6Button = this.add.zone(584, 693, 104, 58);
		petscatalogPage6Buy6Button.setOrigin(0, 0);

		// petscatalogPage6Art3
		const petscatalogPage6Art3 = this.add.image(268, 367, "petscatalog", "petscatalog/page6Art3");
		petscatalogPage6Art3.setOrigin(0, 0);

		// petscatalogPage6Buy7
		const petscatalogPage6Buy7 = this.add.image(581, 378, "petscatalog", "petscatalog/page6Buy7");
		petscatalogPage6Buy7.setOrigin(0, 0);

		// petscatalogPage6Buy7Button
		const petscatalogPage6Buy7Button = this.add.zone(581, 378, 103, 58);
		petscatalogPage6Buy7Button.setOrigin(0, 0);

		// petscatalogPage6Art4
		const petscatalogPage6Art4 = this.add.image(581, 306, "petscatalog", "petscatalog/page6Art4");
		petscatalogPage6Art4.setOrigin(0, 0);

		// petscatalogPage6Buy8
		const petscatalogPage6Buy8 = this.add.image(1105, 373, "petscatalog", "petscatalog/page6Buy8");
		petscatalogPage6Buy8.setOrigin(0, 0);

		// petscatalogPage6Buy8Button
		const petscatalogPage6Buy8Button = this.add.zone(1105, 373, 96, 54);
		petscatalogPage6Buy8Button.setOrigin(0, 0);

		// petscatalogPage6Art5
		const petscatalogPage6Art5 = this.add.image(773, 73, "petscatalog", "petscatalog/page6Art5");
		petscatalogPage6Art5.setOrigin(0, 0);

		// petscatalogPage6Buy9
		const petscatalogPage6Buy9 = this.add.image(876, 523, "petscatalog", "petscatalog/page6Buy9");
		petscatalogPage6Buy9.setOrigin(0, 0);

		// petscatalogPage6Buy9Button
		const petscatalogPage6Buy9Button = this.add.zone(876, 523, 96, 54);
		petscatalogPage6Buy9Button.setOrigin(0, 0);

		// petscatalogPage6Art6
		const petscatalogPage6Art6 = this.add.image(1028, 632, "petscatalog", "petscatalog/page6Art6");
		petscatalogPage6Art6.setOrigin(0, 0);

		// petscatalogPage6Buy10
		const petscatalogPage6Buy10 = this.add.image(1067, 715, "petscatalog", "petscatalog/page6Buy10");
		petscatalogPage6Buy10.setOrigin(0, 0);

		// petscatalogPage6Buy10Button
		const petscatalogPage6Buy10Button = this.add.zone(1067, 715, 96, 54);
		petscatalogPage6Buy10Button.setOrigin(0, 0);

		// petscatalogPage6Art7
		const petscatalogPage6Art7 = this.add.image(249, 61, "petscatalog", "petscatalog/page6Art7");
		petscatalogPage6Art7.setOrigin(0, 0);

		// petscatalogPage6Buy11
		const petscatalogPage6Buy11 = this.add.image(418, 404, "petscatalog", "petscatalog/page6Buy11");
		petscatalogPage6Buy11.setOrigin(0, 0);

		// petscatalogPage6Buy11Button
		const petscatalogPage6Buy11Button = this.add.zone(418, 404, 104, 58);
		petscatalogPage6Buy11Button.setOrigin(0, 0);

		// petscatalogPage6Art8
		const petscatalogPage6Art8 = this.add.image(531, 39, "petscatalog", "petscatalog/page6Art8");
		petscatalogPage6Art8.setOrigin(0, 0);

		// petscatalogPage6Previous
		const petscatalogPage6Previous = this.add.image(190, 590, "petscatalog", "petscatalog/page6Previous");
		petscatalogPage6Previous.setOrigin(0, 0);

		// petscatalogPage6PreviousButton
		const petscatalogPage6PreviousButton = this.add.zone(192, 592, 129, 220);
		petscatalogPage6PreviousButton.setOrigin(0, 0);

		// petscatalogPage6Next
		const petscatalogPage6Next = this.add.image(1224, 590, "petscatalog", "petscatalog/page6Next");
		petscatalogPage6Next.setOrigin(0, 0);

		// petscatalogPage6NextButton
		const petscatalogPage6NextButton = this.add.zone(1201, 592, 129, 220);
		petscatalogPage6NextButton.setOrigin(0, 0);

		// petscatalogPage6Close
		const petscatalogPage6Close = this.add.image(1223, 41, "petscatalog", "petscatalog/page6Close");
		petscatalogPage6Close.setOrigin(0, 0);

		// petscatalogPage6CloseButton
		const petscatalogPage6CloseButton = this.add.zone(1203, 42, 127, 220);
		petscatalogPage6CloseButton.setOrigin(0, 0);

		// petscatalogPage6Coins
		const petscatalogPage6Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage6SecretClipFrame1
		const petscatalogPage6SecretClipFrame1 = this.add.container(0, 0);

		// petscatalogPage6SecretClipFrame2Secret1Button
		const petscatalogPage6SecretClipFrame2Secret1Button = this.add.zone(504, 180, 525, 480);
		petscatalogPage6SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Art1
		const petscatalogPage6SecretClipFrame2Art1 = this.add.image(494, 166, "petscatalog", "petscatalog/page6SecretClipFrame2Art1");
		petscatalogPage6SecretClipFrame2Art1.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Buy1
		const petscatalogPage6SecretClipFrame2Buy1 = this.add.image(780, 499, "petscatalog", "petscatalog/page6SecretClipFrame2Buy1");
		petscatalogPage6SecretClipFrame2Buy1.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Buy1Button
		const petscatalogPage6SecretClipFrame2Buy1Button = this.add.zone(780, 499, 133, 74);
		petscatalogPage6SecretClipFrame2Buy1Button.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Art2
		const petscatalogPage6SecretClipFrame2Art2 = this.add.image(560, 200, "petscatalog", "petscatalog/page6SecretClipFrame2Art2");
		petscatalogPage6SecretClipFrame2Art2.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Buy2
		const petscatalogPage6SecretClipFrame2Buy2 = this.add.image(590, 293, "petscatalog", "petscatalog/page6SecretClipFrame2Buy2");
		petscatalogPage6SecretClipFrame2Buy2.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Buy2Button
		const petscatalogPage6SecretClipFrame2Buy2Button = this.add.zone(590, 293, 133, 75);
		petscatalogPage6SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Art3
		const petscatalogPage6SecretClipFrame2Art3 = this.add.image(680, 223, "petscatalog", "petscatalog/page6SecretClipFrame2Art3");
		petscatalogPage6SecretClipFrame2Art3.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Secret2
		const petscatalogPage6SecretClipFrame2Secret2 = this.add.image(899, 590, "petscatalog", "petscatalog/page6SecretClipFrame2Secret2");
		petscatalogPage6SecretClipFrame2Secret2.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2Secret2Button
		const petscatalogPage6SecretClipFrame2Secret2Button = this.add.zone(884, 586, 117, 37);
		petscatalogPage6SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// petscatalogPage6SecretClipFrame2
		const petscatalogPage6SecretClipFrame2 = this.add.container(0, 0, [
			petscatalogPage6SecretClipFrame2Secret1Button,
			petscatalogPage6SecretClipFrame2Art1,
			petscatalogPage6SecretClipFrame2Buy1,
			petscatalogPage6SecretClipFrame2Buy1Button,
			petscatalogPage6SecretClipFrame2Art2,
			petscatalogPage6SecretClipFrame2Buy2,
			petscatalogPage6SecretClipFrame2Buy2Button,
			petscatalogPage6SecretClipFrame2Art3,
			petscatalogPage6SecretClipFrame2Secret2,
			petscatalogPage6SecretClipFrame2Secret2Button
		]);

		// petscatalogPage6SecretButton
		const petscatalogPage6SecretButton = this.add.zone(212, 72, 505, 80);
		petscatalogPage6SecretButton.setOrigin(0, 0);

		// petscatalogPage6
		const petscatalogPage6 = this.add.container(0, 0, [
			petscatalogPage6Art1,
			petscatalogPage6Buy1,
			petscatalogPage6Buy1Button,
			petscatalogPage6Buy2,
			petscatalogPage6Buy2Button,
			petscatalogPage6Buy3,
			petscatalogPage6Buy3Button,
			petscatalogPage6Art2,
			petscatalogPage6Buy4,
			petscatalogPage6Buy4Button,
			petscatalogPage6Buy5,
			petscatalogPage6Buy5Button,
			petscatalogPage6Buy6,
			petscatalogPage6Buy6Button,
			petscatalogPage6Art3,
			petscatalogPage6Buy7,
			petscatalogPage6Buy7Button,
			petscatalogPage6Art4,
			petscatalogPage6Buy8,
			petscatalogPage6Buy8Button,
			petscatalogPage6Art5,
			petscatalogPage6Buy9,
			petscatalogPage6Buy9Button,
			petscatalogPage6Art6,
			petscatalogPage6Buy10,
			petscatalogPage6Buy10Button,
			petscatalogPage6Art7,
			petscatalogPage6Buy11,
			petscatalogPage6Buy11Button,
			petscatalogPage6Art8,
			petscatalogPage6Previous,
			petscatalogPage6PreviousButton,
			petscatalogPage6Next,
			petscatalogPage6NextButton,
			petscatalogPage6Close,
			petscatalogPage6CloseButton,
			petscatalogPage6Coins,
			petscatalogPage6SecretClipFrame1,
			petscatalogPage6SecretClipFrame2,
			petscatalogPage6SecretButton
		]);
		petscatalogPage6.visible = false;

		// petscatalogPage7Art1
		const petscatalogPage7Art1 = this.add.image(178, 36, "petscatalog", "petscatalog/page7Art1");
		petscatalogPage7Art1.setOrigin(0, 0);

		// petscatalogPage7Buy1
		const petscatalogPage7Buy1 = this.add.image(1096, 523, "petscatalog", "petscatalog/page7Buy1");
		petscatalogPage7Buy1.setOrigin(0, 0);

		// petscatalogPage7Buy1Button
		const petscatalogPage7Buy1Button = this.add.zone(1096, 523, 96, 53);
		petscatalogPage7Buy1Button.setOrigin(0, 0);

		// petscatalogPage7Art2
		const petscatalogPage7Art2 = this.add.image(827, 627, "petscatalog", "petscatalog/page7Art2");
		petscatalogPage7Art2.setOrigin(0, 0);

		// petscatalogPage7Buy2
		const petscatalogPage7Buy2 = this.add.image(885, 714, "petscatalog", "petscatalog/page7Buy2");
		petscatalogPage7Buy2.setOrigin(0, 0);

		// petscatalogPage7Buy2Button
		const petscatalogPage7Buy2Button = this.add.zone(885, 714, 96, 54);
		petscatalogPage7Buy2Button.setOrigin(0, 0);

		// petscatalogPage7Art3
		const petscatalogPage7Art3 = this.add.image(207, 403, "petscatalog", "petscatalog/page7Art3");
		petscatalogPage7Art3.setOrigin(0, 0);

		// petscatalogPage7Buy3
		const petscatalogPage7Buy3 = this.add.image(554, 504, "petscatalog", "petscatalog/page7Buy3");
		petscatalogPage7Buy3.setOrigin(0, 0);

		// petscatalogPage7Buy3Button
		const petscatalogPage7Buy3Button = this.add.zone(554, 504, 96, 53);
		petscatalogPage7Buy3Button.setOrigin(0, 0);

		// petscatalogPage7Art4
		const petscatalogPage7Art4 = this.add.image(276, 620, "petscatalog", "petscatalog/page7Art4");
		petscatalogPage7Art4.setOrigin(0, 0);

		// petscatalogPage7Buy4
		const petscatalogPage7Buy4 = this.add.image(319, 703, "petscatalog", "petscatalog/page7Buy4");
		petscatalogPage7Buy4.setOrigin(0, 0);

		// petscatalogPage7Buy4Button
		const petscatalogPage7Buy4Button = this.add.zone(319, 703, 96, 54);
		petscatalogPage7Buy4Button.setOrigin(0, 0);

		// petscatalogPage7Art5
		const petscatalogPage7Art5 = this.add.image(253, 275, "petscatalog", "petscatalog/page7Art5");
		petscatalogPage7Art5.setOrigin(0, 0);

		// petscatalogPage7Buy5
		const petscatalogPage7Buy5 = this.add.image(333, 355, "petscatalog", "petscatalog/page7Buy5");
		petscatalogPage7Buy5.setOrigin(0, 0);

		// petscatalogPage7Buy5Button
		const petscatalogPage7Buy5Button = this.add.zone(333, 355, 95, 54);
		petscatalogPage7Buy5Button.setOrigin(0, 0);

		// petscatalogPage7Art6
		const petscatalogPage7Art6 = this.add.image(389, 83, "petscatalog", "petscatalog/page7Art6");
		petscatalogPage7Art6.setOrigin(0, 0);

		// petscatalogPage7Buy6
		const petscatalogPage7Buy6 = this.add.image(1109, 167, "petscatalog", "petscatalog/page7Buy6");
		petscatalogPage7Buy6.setOrigin(0, 0);

		// petscatalogPage7Buy6Button
		const petscatalogPage7Buy6Button = this.add.zone(1109, 167, 96, 53);
		petscatalogPage7Buy6Button.setOrigin(0, 0);

		// petscatalogPage7Art7
		const petscatalogPage7Art7 = this.add.image(411, 91, "petscatalog", "petscatalog/page7Art7");
		petscatalogPage7Art7.setOrigin(0, 0);

		// petscatalogPage7Buy7
		const petscatalogPage7Buy7 = this.add.image(484, 175, "petscatalog", "petscatalog/page7Buy7");
		petscatalogPage7Buy7.setOrigin(0, 0);

		// petscatalogPage7Buy7Button
		const petscatalogPage7Buy7Button = this.add.zone(484, 175, 95, 54);
		petscatalogPage7Buy7Button.setOrigin(0, 0);

		// petscatalogPage7Art8
		const petscatalogPage7Art8 = this.add.image(260, 69, "petscatalog", "petscatalog/page7Art8");
		petscatalogPage7Art8.setOrigin(0, 0);

		// petscatalogPage7Buy8
		const petscatalogPage7Buy8 = this.add.image(862, 350, "petscatalog", "petscatalog/page7Buy8");
		petscatalogPage7Buy8.setOrigin(0, 0);

		// petscatalogPage7Buy8Button
		const petscatalogPage7Buy8Button = this.add.zone(862, 350, 96, 53);
		petscatalogPage7Buy8Button.setOrigin(0, 0);

		// petscatalogPage7Art9
		const petscatalogPage7Art9 = this.add.image(531, 39, "petscatalog", "petscatalog/page7Art9");
		petscatalogPage7Art9.setOrigin(0, 0);

		// petscatalogPage7Previous
		const petscatalogPage7Previous = this.add.image(190, 590, "petscatalog", "petscatalog/page7Previous");
		petscatalogPage7Previous.setOrigin(0, 0);

		// petscatalogPage7PreviousButton
		const petscatalogPage7PreviousButton = this.add.zone(192, 592, 129, 220);
		petscatalogPage7PreviousButton.setOrigin(0, 0);

		// petscatalogPage7Next
		const petscatalogPage7Next = this.add.image(1224, 590, "petscatalog", "petscatalog/page7Next");
		petscatalogPage7Next.setOrigin(0, 0);

		// petscatalogPage7NextButton
		const petscatalogPage7NextButton = this.add.zone(1201, 592, 129, 220);
		petscatalogPage7NextButton.setOrigin(0, 0);

		// petscatalogPage7Close
		const petscatalogPage7Close = this.add.image(1223, 41, "petscatalog", "petscatalog/page7Close");
		petscatalogPage7Close.setOrigin(0, 0);

		// petscatalogPage7CloseButton
		const petscatalogPage7CloseButton = this.add.zone(1203, 42, 127, 220);
		petscatalogPage7CloseButton.setOrigin(0, 0);

		// petscatalogPage7Coins
		const petscatalogPage7Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage7
		const petscatalogPage7 = this.add.container(0, 0, [
			petscatalogPage7Art1,
			petscatalogPage7Buy1,
			petscatalogPage7Buy1Button,
			petscatalogPage7Art2,
			petscatalogPage7Buy2,
			petscatalogPage7Buy2Button,
			petscatalogPage7Art3,
			petscatalogPage7Buy3,
			petscatalogPage7Buy3Button,
			petscatalogPage7Art4,
			petscatalogPage7Buy4,
			petscatalogPage7Buy4Button,
			petscatalogPage7Art5,
			petscatalogPage7Buy5,
			petscatalogPage7Buy5Button,
			petscatalogPage7Art6,
			petscatalogPage7Buy6,
			petscatalogPage7Buy6Button,
			petscatalogPage7Art7,
			petscatalogPage7Buy7,
			petscatalogPage7Buy7Button,
			petscatalogPage7Art8,
			petscatalogPage7Buy8,
			petscatalogPage7Buy8Button,
			petscatalogPage7Art9,
			petscatalogPage7Previous,
			petscatalogPage7PreviousButton,
			petscatalogPage7Next,
			petscatalogPage7NextButton,
			petscatalogPage7Close,
			petscatalogPage7CloseButton,
			petscatalogPage7Coins
		]);
		petscatalogPage7.visible = false;

		// petscatalogPage8Art1
		const petscatalogPage8Art1 = this.add.image(479, 34, "petscatalog", "petscatalog/page8Art1");
		petscatalogPage8Art1.setOrigin(0, 0);

		// petscatalogPage8Previous
		const petscatalogPage8Previous = this.add.image(490, 588, "petscatalog", "petscatalog/page8Previous");
		petscatalogPage8Previous.setOrigin(0, 0);

		// petscatalogPage8PreviousButton
		const petscatalogPage8PreviousButton = this.add.zone(492, 590, 129, 220);
		petscatalogPage8PreviousButton.setOrigin(0, 0);

		// petscatalogPage8Art2
		const petscatalogPage8Art2 = this.add.image(1048, 822, "petscatalog", "petscatalog/page8Art2");
		petscatalogPage8Art2.setOrigin(0, 0);

		// petscatalogPage8Coins
		const petscatalogPage8Coins = this.add.text(261.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// petscatalogPage8Close
		const petscatalogPage8Close = this.add.image(492, 39, "petscatalog", "petscatalog/page8Close");
		petscatalogPage8Close.setOrigin(0, 0);

		// petscatalogPage8CloseButton
		const petscatalogPage8CloseButton = this.add.zone(494, 40, 127, 220);
		petscatalogPage8CloseButton.setOrigin(0, 0);

		// petscatalogPage8
		const petscatalogPage8 = this.add.container(0, 0, [
			petscatalogPage8Art1,
			petscatalogPage8Previous,
			petscatalogPage8PreviousButton,
			petscatalogPage8Art2,
			petscatalogPage8Coins,
			petscatalogPage8Close,
			petscatalogPage8CloseButton
		]);
		petscatalogPage8.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			petscatalogPage1,
			petscatalogPage2,
			petscatalogPage3,
			petscatalogPage4,
			petscatalogPage5,
			petscatalogPage6,
			petscatalogPage7,
			petscatalogPage8
		];
		this.catalogClips = {
			page2SecretClip: createCatalogClip(1, [petscatalogPage2SecretClipFrame1, petscatalogPage2SecretClipFrame2]),
			page5SecretClip: createCatalogClip(4, [petscatalogPage5SecretClipFrame1, petscatalogPage5SecretClipFrame2]),
			page6SecretClip: createCatalogClip(5, [petscatalogPage6SecretClipFrame1, petscatalogPage6SecretClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, petscatalogPage8CloseButton, "petscatalog/page8CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage8PreviousButton, "petscatalog/page8PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage7CloseButton, "petscatalog/page7CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage7NextButton, "petscatalog/page7NextHit", 4);
		setCatalogHitArea(this, petscatalogPage7PreviousButton, "petscatalog/page7PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy8Button, "petscatalog/page7Buy8Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy7Button, "petscatalog/page7Buy7Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy6Button, "petscatalog/page7Buy6Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy5Button, "petscatalog/page7Buy5Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy4Button, "petscatalog/page7Buy4Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy3Button, "petscatalog/page7Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy2Button, "petscatalog/page7Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage7Buy1Button, "petscatalog/page7Buy1Hit", 4);
		setCatalogHitArea(this, petscatalogPage6SecretButton, "petscatalog/page6SecretHit", 4);
		petscatalogPage6SecretClipFrame2Secret2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, petscatalogPage6SecretClipFrame2Buy2Button, "petscatalog/page6SecretClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage6SecretClipFrame2Buy1Button, "petscatalog/page6SecretClipFrame2Buy1Hit", 4);
		petscatalogPage6SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, petscatalogPage6CloseButton, "petscatalog/page6CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage6NextButton, "petscatalog/page6NextHit", 4);
		setCatalogHitArea(this, petscatalogPage6PreviousButton, "petscatalog/page6PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy11Button, "petscatalog/page6Buy11Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy10Button, "petscatalog/page6Buy10Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy9Button, "petscatalog/page6Buy9Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy8Button, "petscatalog/page6Buy8Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy7Button, "petscatalog/page6Buy7Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy6Button, "petscatalog/page6Buy6Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy5Button, "petscatalog/page6Buy5Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy4Button, "petscatalog/page6Buy4Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy3Button, "petscatalog/page6Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy2Button, "petscatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage6Buy1Button, "petscatalog/page6Buy1Hit", 4);
		petscatalogPage5Secret3Button.setInteractive({ useHandCursor: true });
		petscatalogPage5Secret2Button.setInteractive({ useHandCursor: true });
		petscatalogPage5Secret1Button.setInteractive({ useHandCursor: true });
		petscatalogPage5SecretClipFrame2Secret2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, petscatalogPage5SecretClipFrame2Buy3Button, "petscatalog/page5SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage5SecretClipFrame2Buy2Button, "petscatalog/page5SecretClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage5SecretClipFrame2Buy1Button, "petscatalog/page5SecretClipFrame2Buy1Hit", 4);
		petscatalogPage5SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, petscatalogPage5CloseButton, "petscatalog/page5CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage5NextButton, "petscatalog/page5NextHit", 4);
		setCatalogHitArea(this, petscatalogPage5PreviousButton, "petscatalog/page5PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy7Button, "petscatalog/page5Buy7Hit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy6Button, "petscatalog/page5Buy6Hit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy5Button, "petscatalog/page5Buy5Hit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy4Button, "petscatalog/page5Buy4Hit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy3Button, "petscatalog/page5Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy2Button, "petscatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage5Buy1Button, "petscatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, petscatalogPage4CloseButton, "petscatalog/page4CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage4NextButton, "petscatalog/page4NextHit", 4);
		setCatalogHitArea(this, petscatalogPage4PreviousButton, "petscatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage4Buy5Button, "petscatalog/page4Buy5Hit", 4);
		setCatalogHitArea(this, petscatalogPage4Buy4Button, "petscatalog/page4Buy4Hit", 4);
		setCatalogHitArea(this, petscatalogPage4Buy3Button, "petscatalog/page4Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage4Buy2Button, "petscatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage4Buy1Button, "petscatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, petscatalogPage3CloseButton, "petscatalog/page3CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage3NextButton, "petscatalog/page3NextHit", 4);
		setCatalogHitArea(this, petscatalogPage3PreviousButton, "petscatalog/page3PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage3Buy5Button, "petscatalog/page3Buy5Hit", 4);
		setCatalogHitArea(this, petscatalogPage3Buy4Button, "petscatalog/page3Buy4Hit", 4);
		setCatalogHitArea(this, petscatalogPage3Buy3Button, "petscatalog/page3Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage3Buy2Button, "petscatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage3Buy1Button, "petscatalog/page3Buy1Hit", 4);
		petscatalogPage2SecretButton.setInteractive({ useHandCursor: true });
		petscatalogPage2SecretClipFrame2Secret2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, petscatalogPage2SecretClipFrame2BuyButton, "petscatalog/page2SecretClipFrame2BuyHit", 4);
		petscatalogPage2SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, petscatalogPage2CloseButton, "petscatalog/page2CloseHit", 4);
		setCatalogHitArea(this, petscatalogPage2NextButton, "petscatalog/page2NextHit", 4);
		setCatalogHitArea(this, petscatalogPage2PreviousButton, "petscatalog/page2PreviousHit", 4);
		setCatalogHitArea(this, petscatalogPage2Buy5Button, "petscatalog/page2Buy5Hit", 4);
		setCatalogHitArea(this, petscatalogPage2Buy4Button, "petscatalog/page2Buy4Hit", 4);
		setCatalogHitArea(this, petscatalogPage2Buy3Button, "petscatalog/page2Buy3Hit", 4);
		setCatalogHitArea(this, petscatalogPage2Buy2Button, "petscatalog/page2Buy2Hit", 4);
		setCatalogHitArea(this, petscatalogPage2Buy1Button, "petscatalog/page2Buy1Hit", 4);
		setCatalogHitArea(this, petscatalogPage1CloseButton, "petscatalog/page1CloseHit", 4);
		petscatalogPage1NextButton.setInteractive({ useHandCursor: true });
		petscatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(petscatalogPage1NextButton, petscatalogPage1Next, "petscatalog/page1Next");

		petscatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(petscatalogPage1CloseButton, petscatalogPage1Close, "petscatalog/page1Close");

		petscatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		addCatalogButtonStates(petscatalogPage2Buy1Button, petscatalogPage2Buy1, "petscatalog/page2Buy1");

		petscatalogPage2Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 603);
		});

		addCatalogButtonStates(petscatalogPage2Buy2Button, petscatalogPage2Buy2, "petscatalog/page2Buy2");

		petscatalogPage2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 211);
		});

		addCatalogButtonStates(petscatalogPage2Buy3Button, petscatalogPage2Buy3, "petscatalog/page2Buy3");

		petscatalogPage2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 226);
		});

		addCatalogButtonStates(petscatalogPage2Buy4Button, petscatalogPage2Buy4, "petscatalog/page2Buy4");

		petscatalogPage2Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 215);
		});

		addCatalogButtonStates(petscatalogPage2Buy5Button, petscatalogPage2Buy5, "petscatalog/page2Buy5");

		petscatalogPage2Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 617);
		});

		addCatalogButtonStates(petscatalogPage2PreviousButton, petscatalogPage2Previous, "petscatalog/page2Previous");

		petscatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(petscatalogPage2NextButton, petscatalogPage2Next, "petscatalog/page2Next");

		petscatalogPage2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(petscatalogPage2CloseButton, petscatalogPage2Close, "petscatalog/page2Close");

		petscatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		petscatalogPage2SecretClipFrame2Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page2SecretClip, -1);
		});

		addCatalogButtonStates(petscatalogPage2SecretClipFrame2BuyButton, petscatalogPage2SecretClipFrame2Buy, "petscatalog/page2SecretClipFrame2Buy");

		petscatalogPage2SecretClipFrame2BuyButton.on("pointerup", () => {
			buyIglooItem("Furniture", 220);
		});

		addCatalogButtonStates(petscatalogPage2SecretClipFrame2Secret2Button, petscatalogPage2SecretClipFrame2Secret2, "petscatalog/page2SecretClipFrame2Secret2");

		petscatalogPage2SecretClipFrame2Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page2SecretClip, -1);
		});

		addCatalogSecretStars(this, petscatalogPage2SecretButton, "default");

		petscatalogPage2SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(petscatalogPage3Buy1Button, petscatalogPage3Buy1, "petscatalog/page3Buy1");

		petscatalogPage3Buy1Button.on("pointerup", () => {
			buyPuffleCareItem(14);
		});

		addCatalogButtonStates(petscatalogPage3Buy2Button, petscatalogPage3Buy2, "petscatalog/page3Buy2");

		petscatalogPage3Buy2Button.on("pointerup", () => {
			buyPuffleCareItem(15);
		});

		addCatalogButtonStates(petscatalogPage3Buy3Button, petscatalogPage3Buy3, "petscatalog/page3Buy3");

		petscatalogPage3Buy3Button.on("pointerup", () => {
			buyPuffleCareItem(16);
		});

		addCatalogButtonStates(petscatalogPage3Buy4Button, petscatalogPage3Buy4, "petscatalog/page3Buy4");

		petscatalogPage3Buy4Button.on("pointerup", () => {
			buyPuffleCareItem(18);
		});

		addCatalogButtonStates(petscatalogPage3Buy5Button, petscatalogPage3Buy5, "petscatalog/page3Buy5");

		petscatalogPage3Buy5Button.on("pointerup", () => {
			buyPuffleCareItem(17);
		});

		addCatalogButtonStates(petscatalogPage3PreviousButton, petscatalogPage3Previous, "petscatalog/page3Previous");

		petscatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(petscatalogPage3NextButton, petscatalogPage3Next, "petscatalog/page3Next");

		petscatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(petscatalogPage3CloseButton, petscatalogPage3Close, "petscatalog/page3Close");

		petscatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		addCatalogButtonStates(petscatalogPage4Buy1Button, petscatalogPage4Buy1, "petscatalog/page4Buy1");

		petscatalogPage4Buy1Button.on("pointerup", () => {
			buyPuffleCareItem(22);
		});

		addCatalogButtonStates(petscatalogPage4Buy2Button, petscatalogPage4Buy2, "petscatalog/page4Buy2");

		petscatalogPage4Buy2Button.on("pointerup", () => {
			buyPuffleCareItem(23);
		});

		addCatalogButtonStates(petscatalogPage4Buy3Button, petscatalogPage4Buy3, "petscatalog/page4Buy3");

		petscatalogPage4Buy3Button.on("pointerup", () => {
			buyPuffleCareItem(19);
		});

		addCatalogButtonStates(petscatalogPage4Buy4Button, petscatalogPage4Buy4, "petscatalog/page4Buy4");

		petscatalogPage4Buy4Button.on("pointerup", () => {
			buyPuffleCareItem(21);
		});

		addCatalogButtonStates(petscatalogPage4Buy5Button, petscatalogPage4Buy5, "petscatalog/page4Buy5");

		petscatalogPage4Buy5Button.on("pointerup", () => {
			buyPuffleCareItem(20);
		});

		addCatalogButtonStates(petscatalogPage4PreviousButton, petscatalogPage4Previous, "petscatalog/page4Previous");

		petscatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(petscatalogPage4NextButton, petscatalogPage4Next, "petscatalog/page4Next");

		petscatalogPage4NextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(petscatalogPage4CloseButton, petscatalogPage4Close, "petscatalog/page4Close");

		petscatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		addCatalogButtonStates(petscatalogPage5Buy1Button, petscatalogPage5Buy1, "petscatalog/page5Buy1");

		petscatalogPage5Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 207);
		});

		addCatalogButtonStates(petscatalogPage5Buy2Button, petscatalogPage5Buy2, "petscatalog/page5Buy2");

		petscatalogPage5Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 206);
		});

		addCatalogButtonStates(petscatalogPage5Buy3Button, petscatalogPage5Buy3, "petscatalog/page5Buy3");

		petscatalogPage5Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 208);
		});

		addCatalogButtonStates(petscatalogPage5Buy4Button, petscatalogPage5Buy4, "petscatalog/page5Buy4");

		petscatalogPage5Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 209);
		});

		addCatalogButtonStates(petscatalogPage5Buy5Button, petscatalogPage5Buy5, "petscatalog/page5Buy5");

		petscatalogPage5Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 618);
		});

		addCatalogButtonStates(petscatalogPage5Buy6Button, petscatalogPage5Buy6, "petscatalog/page5Buy6");

		petscatalogPage5Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 228);
		});

		addCatalogButtonStates(petscatalogPage5Buy7Button, petscatalogPage5Buy7, "petscatalog/page5Buy7");

		petscatalogPage5Buy7Button.on("pointerup", () => {
			buyIglooItem("Furniture", 665);
		});

		addCatalogButtonStates(petscatalogPage5PreviousButton, petscatalogPage5Previous, "petscatalog/page5Previous");

		petscatalogPage5PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(petscatalogPage5NextButton, petscatalogPage5Next, "petscatalog/page5Next");

		petscatalogPage5NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(petscatalogPage5CloseButton, petscatalogPage5Close, "petscatalog/page5Close");

		petscatalogPage5CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		petscatalogPage5SecretClipFrame2Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page5SecretClip, -1);
		});

		addCatalogButtonStates(petscatalogPage5SecretClipFrame2Buy1Button, petscatalogPage5SecretClipFrame2Buy1, "petscatalog/page5SecretClipFrame2Buy1");

		petscatalogPage5SecretClipFrame2Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 204);
		});

		addCatalogButtonStates(petscatalogPage5SecretClipFrame2Buy2Button, petscatalogPage5SecretClipFrame2Buy2, "petscatalog/page5SecretClipFrame2Buy2");

		petscatalogPage5SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 223);
		});

		addCatalogButtonStates(petscatalogPage5SecretClipFrame2Buy3Button, petscatalogPage5SecretClipFrame2Buy3, "petscatalog/page5SecretClipFrame2Buy3");

		petscatalogPage5SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 233);
		});

		addCatalogButtonStates(petscatalogPage5SecretClipFrame2Secret2Button, petscatalogPage5SecretClipFrame2Secret2, "petscatalog/page5SecretClipFrame2Secret2");

		petscatalogPage5SecretClipFrame2Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page5SecretClip, -1);
		});

		addCatalogSecretStars(this, petscatalogPage5Secret1Button, "default");

		petscatalogPage5Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogSecretStars(this, petscatalogPage5Secret2Button, "default");

		petscatalogPage5Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogSecretStars(this, petscatalogPage5Secret3Button, "default");

		petscatalogPage5Secret3Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(petscatalogPage6Buy1Button, petscatalogPage6Buy1, "petscatalog/page6Buy1");

		petscatalogPage6Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 222);
		});

		addCatalogButtonStates(petscatalogPage6Buy2Button, petscatalogPage6Buy2, "petscatalog/page6Buy2");

		petscatalogPage6Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 201);
		});

		addCatalogButtonStates(petscatalogPage6Buy3Button, petscatalogPage6Buy3, "petscatalog/page6Buy3");

		petscatalogPage6Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 619);
		});

		addCatalogButtonStates(petscatalogPage6Buy4Button, petscatalogPage6Buy4, "petscatalog/page6Buy4");

		petscatalogPage6Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 200);
		});

		addCatalogButtonStates(petscatalogPage6Buy5Button, petscatalogPage6Buy5, "petscatalog/page6Buy5");

		petscatalogPage6Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 221);
		});

		addCatalogButtonStates(petscatalogPage6Buy6Button, petscatalogPage6Buy6, "petscatalog/page6Buy6");

		petscatalogPage6Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 203);
		});

		addCatalogButtonStates(petscatalogPage6Buy7Button, petscatalogPage6Buy7, "petscatalog/page6Buy7");

		petscatalogPage6Buy7Button.on("pointerup", () => {
			buyIglooItem("Furniture", 227);
		});

		addCatalogButtonStates(petscatalogPage6Buy8Button, petscatalogPage6Buy8, "petscatalog/page6Buy8");

		petscatalogPage6Buy8Button.on("pointerup", () => {
			buyIglooItem("Furniture", 212);
		});

		addCatalogButtonStates(petscatalogPage6Buy9Button, petscatalogPage6Buy9, "petscatalog/page6Buy9");

		petscatalogPage6Buy9Button.on("pointerup", () => {
			buyIglooItem("Furniture", 225);
		});

		addCatalogButtonStates(petscatalogPage6Buy10Button, petscatalogPage6Buy10, "petscatalog/page6Buy10");

		petscatalogPage6Buy10Button.on("pointerup", () => {
			buyIglooItem("Furniture", 214);
		});

		addCatalogButtonStates(petscatalogPage6Buy11Button, petscatalogPage6Buy11, "petscatalog/page6Buy11");

		petscatalogPage6Buy11Button.on("pointerup", () => {
			buyIglooItem("Furniture", 682);
		});

		addCatalogButtonStates(petscatalogPage6PreviousButton, petscatalogPage6Previous, "petscatalog/page6Previous");

		petscatalogPage6PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(petscatalogPage6NextButton, petscatalogPage6Next, "petscatalog/page6Next");

		petscatalogPage6NextButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(petscatalogPage6CloseButton, petscatalogPage6Close, "petscatalog/page6Close");

		petscatalogPage6CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		petscatalogPage6SecretClipFrame2Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page6SecretClip, -1);
		});

		addCatalogButtonStates(petscatalogPage6SecretClipFrame2Buy1Button, petscatalogPage6SecretClipFrame2Buy1, "petscatalog/page6SecretClipFrame2Buy1");

		petscatalogPage6SecretClipFrame2Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 202);
		});

		addCatalogButtonStates(petscatalogPage6SecretClipFrame2Buy2Button, petscatalogPage6SecretClipFrame2Buy2, "petscatalog/page6SecretClipFrame2Buy2");

		petscatalogPage6SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 232);
		});

		addCatalogButtonStates(petscatalogPage6SecretClipFrame2Secret2Button, petscatalogPage6SecretClipFrame2Secret2, "petscatalog/page6SecretClipFrame2Secret2");

		petscatalogPage6SecretClipFrame2Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page6SecretClip, -1);
		});

		addCatalogSecretStars(this, petscatalogPage6SecretButton, "default");

		petscatalogPage6SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page6SecretClip, 1);
		});

		addCatalogButtonStates(petscatalogPage7Buy1Button, petscatalogPage7Buy1, "petscatalog/page7Buy1");

		petscatalogPage7Buy1Button.on("pointerup", () => {
			buyPuffleCareItem(12);
		});

		addCatalogButtonStates(petscatalogPage7Buy2Button, petscatalogPage7Buy2, "petscatalog/page7Buy2");

		petscatalogPage7Buy2Button.on("pointerup", () => {
			buyPuffleCareItem(13);
		});

		addCatalogButtonStates(petscatalogPage7Buy3Button, petscatalogPage7Buy3, "petscatalog/page7Buy3");

		petscatalogPage7Buy3Button.on("pointerup", () => {
			buyPuffleCareItem(24);
		});

		addCatalogButtonStates(petscatalogPage7Buy4Button, petscatalogPage7Buy4, "petscatalog/page7Buy4");

		petscatalogPage7Buy4Button.on("pointerup", () => {
			buyPuffleCareItem(25);
		});

		addCatalogButtonStates(petscatalogPage7Buy5Button, petscatalogPage7Buy5, "petscatalog/page7Buy5");

		petscatalogPage7Buy5Button.on("pointerup", () => {
			buyPuffleCareItem(10);
		});

		addCatalogButtonStates(petscatalogPage7Buy6Button, petscatalogPage7Buy6, "petscatalog/page7Buy6");

		petscatalogPage7Buy6Button.on("pointerup", () => {
			buyPuffleCareItem(26);
		});

		addCatalogButtonStates(petscatalogPage7Buy7Button, petscatalogPage7Buy7, "petscatalog/page7Buy7");

		petscatalogPage7Buy7Button.on("pointerup", () => {
			buyPuffleCareItem(9);
		});

		addCatalogButtonStates(petscatalogPage7Buy8Button, petscatalogPage7Buy8, "petscatalog/page7Buy8");

		petscatalogPage7Buy8Button.on("pointerup", () => {
			buyPuffleCareItem(11);
		});

		addCatalogButtonStates(petscatalogPage7PreviousButton, petscatalogPage7Previous, "petscatalog/page7Previous");

		petscatalogPage7PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(petscatalogPage7NextButton, petscatalogPage7Next, "petscatalog/page7Next");

		petscatalogPage7NextButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(petscatalogPage7CloseButton, petscatalogPage7Close, "petscatalog/page7Close");

		petscatalogPage7CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});

		addCatalogButtonStates(petscatalogPage8PreviousButton, petscatalogPage8Previous, "petscatalog/page8Previous");

		petscatalogPage8PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(petscatalogPage8CloseButton, petscatalogPage8Close, "petscatalog/page8Close");

		petscatalogPage8CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PETS);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_PETS);
	}
}
