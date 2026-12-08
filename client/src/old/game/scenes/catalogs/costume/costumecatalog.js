import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, addCatalogSecretStars, buyCatalogItem, createCatalogClip, goToCatalogPage, loadCatalogSecretStars, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_COSTUME } from '../../sceneNames.js';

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
			name: "CCComicrazyItalic",
			paths: ["assets/fonts/CCComicrazyItalic.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// costumecatalogBlocker
		const costumecatalogBlocker = this.add.zone(0, 0, 1520, 960);
		costumecatalogBlocker.setOrigin(0, 0);

		// costumecatalogPage1Art
		const costumecatalogPage1Art = this.add.image(479, 34, "costumecatalog", "costumecatalog/page1Art");
		costumecatalogPage1Art.setOrigin(0, 0);

		// costumecatalogPage1Next
		const costumecatalogPage1Next = this.add.image(946, 588, "costumecatalog", "costumecatalog/page1NextOver");
		costumecatalogPage1Next.setOrigin(0, 0);
		costumecatalogPage1Next.visible = false;

		// costumecatalogPage1NextButton
		const costumecatalogPage1NextButton = this.add.zone(481, 36, 570, 788);
		costumecatalogPage1NextButton.setOrigin(0, 0);

		// costumecatalogPage1Close
		const costumecatalogPage1Close = this.add.image(944, 39, "costumecatalog", "costumecatalog/page1Close");
		costumecatalogPage1Close.setOrigin(0, 0);

		// costumecatalogPage1CloseButton
		const costumecatalogPage1CloseButton = this.add.zone(923, 40, 127, 220);
		costumecatalogPage1CloseButton.setOrigin(0, 0);

		// costumecatalogPage1
		const costumecatalogPage1 = this.add.container(0, 0, [
			costumecatalogPage1Art,
			costumecatalogPage1Next,
			costumecatalogPage1NextButton,
			costumecatalogPage1Close,
			costumecatalogPage1CloseButton
		]);

		// costumecatalogPage2Art1
		const costumecatalogPage2Art1 = this.add.image(178, 36, "costumecatalog", "costumecatalog/page2Art1");
		costumecatalogPage2Art1.setOrigin(0, 0);

		// costumecatalogPage2Buy1
		const costumecatalogPage2Buy1 = this.add.image(233, 195, "costumecatalog", "costumecatalog/page2Buy1");
		costumecatalogPage2Buy1.setOrigin(0, 0);

		// costumecatalogPage2Buy1Button
		const costumecatalogPage2Buy1Button = this.add.zone(233, 195, 312, 101);
		costumecatalogPage2Buy1Button.setOrigin(0, 0);

		// costumecatalogPage2Buy2
		const costumecatalogPage2Buy2 = this.add.image(391, 241, "costumecatalog", "costumecatalog/page2Buy2");
		costumecatalogPage2Buy2.setOrigin(0, 0);

		// costumecatalogPage2Buy2Button
		const costumecatalogPage2Buy2Button = this.add.zone(391, 241, 274, 146);
		costumecatalogPage2Buy2Button.setOrigin(0, 0);

		// costumecatalogPage2Art2
		const costumecatalogPage2Art2 = this.add.image(220, 84, "costumecatalog", "costumecatalog/page2Art2");
		costumecatalogPage2Art2.setOrigin(0, 0);

		// costumecatalogPage2Buy3
		const costumecatalogPage2Buy3 = this.add.image(348, 496, "costumecatalog", "costumecatalog/page2Buy3");
		costumecatalogPage2Buy3.setOrigin(0, 0);

		// costumecatalogPage2Buy3Button
		const costumecatalogPage2Buy3Button = this.add.zone(348, 496, 345, 135);
		costumecatalogPage2Buy3Button.setOrigin(0, 0);

		// costumecatalogPage2Art3
		const costumecatalogPage2Art3 = this.add.image(717, 46, "costumecatalog", "costumecatalog/page2Art3");
		costumecatalogPage2Art3.setOrigin(0, 0);

		// costumecatalogPage2Previous
		const costumecatalogPage2Previous = this.add.image(190, 590, "costumecatalog", "costumecatalog/page2Previous");
		costumecatalogPage2Previous.setOrigin(0, 0);

		// costumecatalogPage2PreviousButton
		const costumecatalogPage2PreviousButton = this.add.zone(192, 592, 129, 220);
		costumecatalogPage2PreviousButton.setOrigin(0, 0);

		// costumecatalogPage2Next
		const costumecatalogPage2Next = this.add.image(1224, 590, "costumecatalog", "costumecatalog/page2Next");
		costumecatalogPage2Next.setOrigin(0, 0);

		// costumecatalogPage2NextButton
		const costumecatalogPage2NextButton = this.add.zone(1201, 592, 129, 220);
		costumecatalogPage2NextButton.setOrigin(0, 0);

		// costumecatalogPage2Coins
		const costumecatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// costumecatalogPage2Close
		const costumecatalogPage2Close = this.add.image(1223, 41, "costumecatalog", "costumecatalog/page2Close");
		costumecatalogPage2Close.setOrigin(0, 0);

		// costumecatalogPage2CloseButton
		const costumecatalogPage2CloseButton = this.add.zone(1203, 42, 127, 220);
		costumecatalogPage2CloseButton.setOrigin(0, 0);

		// costumecatalogPage2SecretClipFrame1
		const costumecatalogPage2SecretClipFrame1 = this.add.container(0, 0);

		// costumecatalogPage2SecretClipFrame2Light11Button
		const costumecatalogPage2SecretClipFrame2Light11Button = this.add.zone(554, 222, 409, 365);
		costumecatalogPage2SecretClipFrame2Light11Button.setOrigin(0, 0);

		// costumecatalogPage2SecretClipFrame2Art1
		const costumecatalogPage2SecretClipFrame2Art1 = this.add.image(555, 215, "costumecatalog", "costumecatalog/page2SecretClipFrame2Art1");
		costumecatalogPage2SecretClipFrame2Art1.setOrigin(0, 0);

		// costumecatalogPage2SecretClipFrame2Light12
		const costumecatalogPage2SecretClipFrame2Light12 = this.add.image(823, 535, "costumecatalog", "costumecatalog/page2SecretClipFrame2Light12");
		costumecatalogPage2SecretClipFrame2Light12.setOrigin(0, 0);

		// costumecatalogPage2SecretClipFrame2Light12Button
		const costumecatalogPage2SecretClipFrame2Light12Button = this.add.zone(819, 532, 117, 36);
		costumecatalogPage2SecretClipFrame2Light12Button.setOrigin(0, 0);

		// costumecatalogPage2SecretClipFrame2Art2
		const costumecatalogPage2SecretClipFrame2Art2 = this.add.image(600, 275, "costumecatalog", "costumecatalog/page2SecretClipFrame2Art2");
		costumecatalogPage2SecretClipFrame2Art2.setOrigin(0, 0);

		// costumecatalogPage2SecretClipFrame2
		const costumecatalogPage2SecretClipFrame2 = this.add.container(0, 0, [
			costumecatalogPage2SecretClipFrame2Light11Button,
			costumecatalogPage2SecretClipFrame2Art1,
			costumecatalogPage2SecretClipFrame2Light12,
			costumecatalogPage2SecretClipFrame2Light12Button,
			costumecatalogPage2SecretClipFrame2Art2
		]);

		// costumecatalogPage2SecretButton
		const costumecatalogPage2SecretButton = this.add.zone(959, 502, 190, 208);
		costumecatalogPage2SecretButton.setOrigin(0, 0);

		// costumecatalogPage2
		const costumecatalogPage2 = this.add.container(0, 0, [
			costumecatalogPage2Art1,
			costumecatalogPage2Buy1,
			costumecatalogPage2Buy1Button,
			costumecatalogPage2Buy2,
			costumecatalogPage2Buy2Button,
			costumecatalogPage2Art2,
			costumecatalogPage2Buy3,
			costumecatalogPage2Buy3Button,
			costumecatalogPage2Art3,
			costumecatalogPage2Previous,
			costumecatalogPage2PreviousButton,
			costumecatalogPage2Next,
			costumecatalogPage2NextButton,
			costumecatalogPage2Coins,
			costumecatalogPage2Close,
			costumecatalogPage2CloseButton,
			costumecatalogPage2SecretClipFrame1,
			costumecatalogPage2SecretClipFrame2,
			costumecatalogPage2SecretButton
		]);
		costumecatalogPage2.visible = false;

		// costumecatalogPage3Art1
		const costumecatalogPage3Art1 = this.add.image(178, 36, "costumecatalog", "costumecatalog/page3Art1");
		costumecatalogPage3Art1.setOrigin(0, 0);

		// costumecatalogPage3Buy1
		const costumecatalogPage3Buy1 = this.add.image(408, 169, "costumecatalog", "costumecatalog/page3Buy1");
		costumecatalogPage3Buy1.setOrigin(0, 0);

		// costumecatalogPage3Buy1Button
		const costumecatalogPage3Buy1Button = this.add.zone(408, 169, 268, 196);
		costumecatalogPage3Buy1Button.setOrigin(0, 0);

		// costumecatalogPage3Buy2
		const costumecatalogPage3Buy2 = this.add.image(258, 349, "costumecatalog", "costumecatalog/page3Buy2");
		costumecatalogPage3Buy2.setOrigin(0, 0);

		// costumecatalogPage3Buy2Button
		const costumecatalogPage3Buy2Button = this.add.zone(258, 349, 365, 160);
		costumecatalogPage3Buy2Button.setOrigin(0, 0);

		// costumecatalogPage3Art2
		const costumecatalogPage3Art2 = this.add.image(221, 82, "costumecatalog", "costumecatalog/page3Art2");
		costumecatalogPage3Art2.setOrigin(0, 0);

		// costumecatalogPage3Buy3
		const costumecatalogPage3Buy3 = this.add.image(478, 592, "costumecatalog", "costumecatalog/page3Buy3");
		costumecatalogPage3Buy3.setOrigin(0, 0);

		// costumecatalogPage3Buy3Button
		const costumecatalogPage3Buy3Button = this.add.zone(478, 592, 216, 164);
		costumecatalogPage3Buy3Button.setOrigin(0, 0);

		// costumecatalogPage3Art3
		const costumecatalogPage3Art3 = this.add.image(717, 46, "costumecatalog", "costumecatalog/page3Art3");
		costumecatalogPage3Art3.setOrigin(0, 0);

		// costumecatalogPage3Previous
		const costumecatalogPage3Previous = this.add.image(190, 590, "costumecatalog", "costumecatalog/page3Previous");
		costumecatalogPage3Previous.setOrigin(0, 0);

		// costumecatalogPage3PreviousButton
		const costumecatalogPage3PreviousButton = this.add.zone(192, 592, 129, 220);
		costumecatalogPage3PreviousButton.setOrigin(0, 0);

		// costumecatalogPage3Next
		const costumecatalogPage3Next = this.add.image(1224, 590, "costumecatalog", "costumecatalog/page3Next");
		costumecatalogPage3Next.setOrigin(0, 0);

		// costumecatalogPage3NextButton
		const costumecatalogPage3NextButton = this.add.zone(1201, 592, 129, 220);
		costumecatalogPage3NextButton.setOrigin(0, 0);

		// costumecatalogPage3Coins
		const costumecatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// costumecatalogPage3Close
		const costumecatalogPage3Close = this.add.image(1223, 41, "costumecatalog", "costumecatalog/page3Close");
		costumecatalogPage3Close.setOrigin(0, 0);

		// costumecatalogPage3CloseButton
		const costumecatalogPage3CloseButton = this.add.zone(1203, 42, 127, 220);
		costumecatalogPage3CloseButton.setOrigin(0, 0);

		// costumecatalogPage3
		const costumecatalogPage3 = this.add.container(0, 0, [
			costumecatalogPage3Art1,
			costumecatalogPage3Buy1,
			costumecatalogPage3Buy1Button,
			costumecatalogPage3Buy2,
			costumecatalogPage3Buy2Button,
			costumecatalogPage3Art2,
			costumecatalogPage3Buy3,
			costumecatalogPage3Buy3Button,
			costumecatalogPage3Art3,
			costumecatalogPage3Previous,
			costumecatalogPage3PreviousButton,
			costumecatalogPage3Next,
			costumecatalogPage3NextButton,
			costumecatalogPage3Coins,
			costumecatalogPage3Close,
			costumecatalogPage3CloseButton
		]);
		costumecatalogPage3.visible = false;

		// costumecatalogPage4Art1
		const costumecatalogPage4Art1 = this.add.image(178, 36, "costumecatalog", "costumecatalog/page4Art1");
		costumecatalogPage4Art1.setOrigin(0, 0);

		// costumecatalogPage4Buy1
		const costumecatalogPage4Buy1 = this.add.image(294, 156, "costumecatalog", "costumecatalog/page4Buy1");
		costumecatalogPage4Buy1.setOrigin(0, 0);

		// costumecatalogPage4Buy1Button
		const costumecatalogPage4Buy1Button = this.add.zone(294, 156, 290, 169);
		costumecatalogPage4Buy1Button.setOrigin(0, 0);

		// costumecatalogPage4Art2
		const costumecatalogPage4Art2 = this.add.image(791, 189, "costumecatalog", "costumecatalog/page4Art2");
		costumecatalogPage4Art2.setOrigin(0, 0);

		// costumecatalogPage4Buy2
		const costumecatalogPage4Buy2 = this.add.image(433, 446, "costumecatalog", "costumecatalog/page4Buy2");
		costumecatalogPage4Buy2.setOrigin(0, 0);

		// costumecatalogPage4Buy2Button
		const costumecatalogPage4Buy2Button = this.add.zone(433, 446, 319, 106);
		costumecatalogPage4Buy2Button.setOrigin(0, 0);

		// costumecatalogPage4Buy3
		const costumecatalogPage4Buy3 = this.add.image(964, 166, "costumecatalog", "costumecatalog/page4Buy3");
		costumecatalogPage4Buy3.setOrigin(0, 0);

		// costumecatalogPage4Buy3Button
		const costumecatalogPage4Buy3Button = this.add.zone(964, 166, 259, 181);
		costumecatalogPage4Buy3Button.setOrigin(0, 0);

		// costumecatalogPage4Buy4
		const costumecatalogPage4Buy4 = this.add.image(958, 408, "costumecatalog", "costumecatalog/page4Buy4");
		costumecatalogPage4Buy4.setOrigin(0, 0);

		// costumecatalogPage4Buy4Button
		const costumecatalogPage4Buy4Button = this.add.zone(958, 408, 321, 120);
		costumecatalogPage4Buy4Button.setOrigin(0, 0);

		// costumecatalogPage4Buy5
		const costumecatalogPage4Buy5 = this.add.image(745, 582, "costumecatalog", "costumecatalog/page4Buy5");
		costumecatalogPage4Buy5.setOrigin(0, 0);

		// costumecatalogPage4Buy5Button
		const costumecatalogPage4Buy5Button = this.add.zone(745, 582, 292, 169);
		costumecatalogPage4Buy5Button.setOrigin(0, 0);

		// costumecatalogPage4Buy6
		const costumecatalogPage4Buy6 = this.add.image(712, 232, "costumecatalog", "costumecatalog/page4Buy6");
		costumecatalogPage4Buy6.setOrigin(0, 0);

		// costumecatalogPage4Buy6Button
		const costumecatalogPage4Buy6Button = this.add.zone(712, 232, 280, 172);
		costumecatalogPage4Buy6Button.setOrigin(0, 0);

		// costumecatalogPage4Art3
		const costumecatalogPage4Art3 = this.add.image(834, 81, "costumecatalog", "costumecatalog/page4Art3");
		costumecatalogPage4Art3.setOrigin(0, 0);

		// costumecatalogPage4Buy7
		const costumecatalogPage4Buy7 = this.add.image(531, 151, "costumecatalog", "costumecatalog/page4Buy7");
		costumecatalogPage4Buy7.setOrigin(0, 0);

		// costumecatalogPage4Buy7Button
		const costumecatalogPage4Buy7Button = this.add.zone(531, 151, 218, 211);
		costumecatalogPage4Buy7Button.setOrigin(0, 0);

		// costumecatalogPage4Art4
		const costumecatalogPage4Art4 = this.add.image(215, 46, "costumecatalog", "costumecatalog/page4Art4");
		costumecatalogPage4Art4.setOrigin(0, 0);

		// costumecatalogPage4Previous
		const costumecatalogPage4Previous = this.add.image(190, 590, "costumecatalog", "costumecatalog/page4Previous");
		costumecatalogPage4Previous.setOrigin(0, 0);

		// costumecatalogPage4PreviousButton
		const costumecatalogPage4PreviousButton = this.add.zone(192, 592, 129, 220);
		costumecatalogPage4PreviousButton.setOrigin(0, 0);

		// costumecatalogPage4Next
		const costumecatalogPage4Next = this.add.image(1224, 590, "costumecatalog", "costumecatalog/page4Next");
		costumecatalogPage4Next.setOrigin(0, 0);

		// costumecatalogPage4NextButton
		const costumecatalogPage4NextButton = this.add.zone(1201, 592, 129, 220);
		costumecatalogPage4NextButton.setOrigin(0, 0);

		// costumecatalogPage4Coins
		const costumecatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// costumecatalogPage4Close
		const costumecatalogPage4Close = this.add.image(1223, 41, "costumecatalog", "costumecatalog/page4Close");
		costumecatalogPage4Close.setOrigin(0, 0);

		// costumecatalogPage4CloseButton
		const costumecatalogPage4CloseButton = this.add.zone(1203, 42, 127, 220);
		costumecatalogPage4CloseButton.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame1
		const costumecatalogPage4SecretClipFrame1 = this.add.container(0, 0);

		// costumecatalogPage4SecretClipFrame2Secret1Button
		const costumecatalogPage4SecretClipFrame2Secret1Button = this.add.zone(505, 250, 513, 298);
		costumecatalogPage4SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2Art1
		const costumecatalogPage4SecretClipFrame2Art1 = this.add.image(500, 242, "costumecatalog", "costumecatalog/page4SecretClipFrame2Art1");
		costumecatalogPage4SecretClipFrame2Art1.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2Buy
		const costumecatalogPage4SecretClipFrame2Buy = this.add.image(565, 408, "costumecatalog", "costumecatalog/page4SecretClipFrame2Buy");
		costumecatalogPage4SecretClipFrame2Buy.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2BuyButton
		const costumecatalogPage4SecretClipFrame2BuyButton = this.add.zone(565, 408, 159, 88);
		costumecatalogPage4SecretClipFrame2BuyButton.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2Art2
		const costumecatalogPage4SecretClipFrame2Art2 = this.add.image(704, 315, "costumecatalog", "costumecatalog/page4SecretClipFrame2Art2");
		costumecatalogPage4SecretClipFrame2Art2.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2Secret2
		const costumecatalogPage4SecretClipFrame2Secret2 = this.add.image(878, 488, "costumecatalog", "costumecatalog/page4SecretClipFrame2Secret2");
		costumecatalogPage4SecretClipFrame2Secret2.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2Secret2Button
		const costumecatalogPage4SecretClipFrame2Secret2Button = this.add.zone(874, 485, 117, 36);
		costumecatalogPage4SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// costumecatalogPage4SecretClipFrame2
		const costumecatalogPage4SecretClipFrame2 = this.add.container(0, 0, [
			costumecatalogPage4SecretClipFrame2Secret1Button,
			costumecatalogPage4SecretClipFrame2Art1,
			costumecatalogPage4SecretClipFrame2Buy,
			costumecatalogPage4SecretClipFrame2BuyButton,
			costumecatalogPage4SecretClipFrame2Art2,
			costumecatalogPage4SecretClipFrame2Secret2,
			costumecatalogPage4SecretClipFrame2Secret2Button
		]);

		// costumecatalogPage4
		const costumecatalogPage4 = this.add.container(0, 0, [
			costumecatalogPage4Art1,
			costumecatalogPage4Buy1,
			costumecatalogPage4Buy1Button,
			costumecatalogPage4Art2,
			costumecatalogPage4Buy2,
			costumecatalogPage4Buy2Button,
			costumecatalogPage4Buy3,
			costumecatalogPage4Buy3Button,
			costumecatalogPage4Buy4,
			costumecatalogPage4Buy4Button,
			costumecatalogPage4Buy5,
			costumecatalogPage4Buy5Button,
			costumecatalogPage4Buy6,
			costumecatalogPage4Buy6Button,
			costumecatalogPage4Art3,
			costumecatalogPage4Buy7,
			costumecatalogPage4Buy7Button,
			costumecatalogPage4Art4,
			costumecatalogPage4Previous,
			costumecatalogPage4PreviousButton,
			costumecatalogPage4Next,
			costumecatalogPage4NextButton,
			costumecatalogPage4Coins,
			costumecatalogPage4Close,
			costumecatalogPage4CloseButton,
			costumecatalogPage4SecretClipFrame1,
			costumecatalogPage4SecretClipFrame2
		]);
		costumecatalogPage4.visible = false;

		// costumecatalogPage5Art1
		const costumecatalogPage5Art1 = this.add.image(178, 36, "costumecatalog", "costumecatalog/page5Art1");
		costumecatalogPage5Art1.setOrigin(0, 0);

		// costumecatalogPage5Buy1
		const costumecatalogPage5Buy1 = this.add.image(338, 508, "costumecatalog", "costumecatalog/page5Buy1Over");
		costumecatalogPage5Buy1.setOrigin(0, 0);
		costumecatalogPage5Buy1.visible = false;

		// costumecatalogPage5Buy1Button
		const costumecatalogPage5Buy1Button = this.add.zone(338, 508, 266, 267);
		costumecatalogPage5Buy1Button.setOrigin(0, 0);

		// costumecatalogPage5Buy2
		const costumecatalogPage5Buy2 = this.add.image(266, 242, "costumecatalog", "costumecatalog/page5Buy2");
		costumecatalogPage5Buy2.setOrigin(0, 0);

		// costumecatalogPage5Buy2Button
		const costumecatalogPage5Buy2Button = this.add.zone(266, 242, 144, 80);
		costumecatalogPage5Buy2Button.setOrigin(0, 0);

		// costumecatalogPage5Art2
		const costumecatalogPage5Art2 = this.add.image(247, 123, "costumecatalog", "costumecatalog/page5Art2");
		costumecatalogPage5Art2.setOrigin(0, 0);

		// costumecatalogPage5Buy3
		const costumecatalogPage5Buy3 = this.add.image(867, 135, "costumecatalog", "costumecatalog/page5Buy3");
		costumecatalogPage5Buy3.setOrigin(0, 0);

		// costumecatalogPage5Buy3Button
		const costumecatalogPage5Buy3Button = this.add.zone(867, 135, 337, 135);
		costumecatalogPage5Buy3Button.setOrigin(0, 0);

		// costumecatalogPage5Art3
		const costumecatalogPage5Art3 = this.add.image(717, 46, "costumecatalog", "costumecatalog/page5Art3");
		costumecatalogPage5Art3.setOrigin(0, 0);

		// costumecatalogPage5Previous
		const costumecatalogPage5Previous = this.add.image(190, 590, "costumecatalog", "costumecatalog/page5Previous");
		costumecatalogPage5Previous.setOrigin(0, 0);

		// costumecatalogPage5PreviousButton
		const costumecatalogPage5PreviousButton = this.add.zone(192, 592, 129, 220);
		costumecatalogPage5PreviousButton.setOrigin(0, 0);

		// costumecatalogPage5Next
		const costumecatalogPage5Next = this.add.image(1224, 590, "costumecatalog", "costumecatalog/page5Next");
		costumecatalogPage5Next.setOrigin(0, 0);

		// costumecatalogPage5NextButton
		const costumecatalogPage5NextButton = this.add.zone(1201, 592, 129, 220);
		costumecatalogPage5NextButton.setOrigin(0, 0);

		// costumecatalogPage5Coins
		const costumecatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// costumecatalogPage5Close
		const costumecatalogPage5Close = this.add.image(1223, 41, "costumecatalog", "costumecatalog/page5Close");
		costumecatalogPage5Close.setOrigin(0, 0);

		// costumecatalogPage5CloseButton
		const costumecatalogPage5CloseButton = this.add.zone(1203, 42, 127, 220);
		costumecatalogPage5CloseButton.setOrigin(0, 0);

		// costumecatalogPage5
		const costumecatalogPage5 = this.add.container(0, 0, [
			costumecatalogPage5Art1,
			costumecatalogPage5Buy1,
			costumecatalogPage5Buy1Button,
			costumecatalogPage5Buy2,
			costumecatalogPage5Buy2Button,
			costumecatalogPage5Art2,
			costumecatalogPage5Buy3,
			costumecatalogPage5Buy3Button,
			costumecatalogPage5Art3,
			costumecatalogPage5Previous,
			costumecatalogPage5PreviousButton,
			costumecatalogPage5Next,
			costumecatalogPage5NextButton,
			costumecatalogPage5Coins,
			costumecatalogPage5Close,
			costumecatalogPage5CloseButton
		]);
		costumecatalogPage5.visible = false;

		// costumecatalogPage6Art
		const costumecatalogPage6Art = this.add.image(479, 34, "costumecatalog", "costumecatalog/page6Art");
		costumecatalogPage6Art.setOrigin(0, 0);

		// costumecatalogPage6Close
		const costumecatalogPage6Close = this.add.image(490, 39, "costumecatalog", "costumecatalog/page6Close");
		costumecatalogPage6Close.setOrigin(0, 0);

		// costumecatalogPage6CloseButton
		const costumecatalogPage6CloseButton = this.add.zone(492, 40, 546, 685);
		costumecatalogPage6CloseButton.setOrigin(0, 0);

		// costumecatalogPage6Previous
		const costumecatalogPage6Previous = this.add.image(490, 589, "costumecatalog", "costumecatalog/page6Previous");
		costumecatalogPage6Previous.setOrigin(0, 0);

		// costumecatalogPage6PreviousButton
		const costumecatalogPage6PreviousButton = this.add.zone(492, 591, 129, 220);
		costumecatalogPage6PreviousButton.setOrigin(0, 0);

		// costumecatalogPage6
		const costumecatalogPage6 = this.add.container(0, 0, [
			costumecatalogPage6Art,
			costumecatalogPage6Close,
			costumecatalogPage6CloseButton,
			costumecatalogPage6Previous,
			costumecatalogPage6PreviousButton
		]);
		costumecatalogPage6.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			costumecatalogPage1,
			costumecatalogPage2,
			costumecatalogPage3,
			costumecatalogPage4,
			costumecatalogPage5,
			costumecatalogPage6
		];
		this.catalogClips = {
			page2SecretClip: createCatalogClip(1, [costumecatalogPage2SecretClipFrame1, costumecatalogPage2SecretClipFrame2]),
			page4SecretClip: createCatalogClip(3, [costumecatalogPage4SecretClipFrame1, costumecatalogPage4SecretClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, costumecatalogPage6PreviousButton, "costumecatalog/page6PreviousHit", 4);
		setCatalogHitArea(this, costumecatalogPage6CloseButton, "costumecatalog/page6CloseHit", 4);
		setCatalogHitArea(this, costumecatalogPage5CloseButton, "costumecatalog/page5CloseHit", 4);
		setCatalogHitArea(this, costumecatalogPage5NextButton, "costumecatalog/page5NextHit", 4);
		setCatalogHitArea(this, costumecatalogPage5PreviousButton, "costumecatalog/page5PreviousHit", 4);
		setCatalogHitArea(this, costumecatalogPage5Buy3Button, "costumecatalog/page5Buy3Hit", 4);
		setCatalogHitArea(this, costumecatalogPage5Buy2Button, "costumecatalog/page5Buy2Hit", 4);
		costumecatalogPage5Buy1Button.setInteractive({ useHandCursor: true });
		costumecatalogPage4SecretClipFrame2Secret2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, costumecatalogPage4SecretClipFrame2BuyButton, "costumecatalog/page4SecretClipFrame2BuyHit", 4);
		costumecatalogPage4SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, costumecatalogPage4CloseButton, "costumecatalog/page4CloseHit", 4);
		setCatalogHitArea(this, costumecatalogPage4NextButton, "costumecatalog/page4NextHit", 4);
		setCatalogHitArea(this, costumecatalogPage4PreviousButton, "costumecatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy7Button, "costumecatalog/page4Buy7Hit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy6Button, "costumecatalog/page4Buy6Hit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy5Button, "costumecatalog/page4Buy5Hit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy4Button, "costumecatalog/page4Buy4Hit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy3Button, "costumecatalog/page4Buy3Hit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy2Button, "costumecatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, costumecatalogPage4Buy1Button, "costumecatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, costumecatalogPage3CloseButton, "costumecatalog/page3CloseHit", 4);
		setCatalogHitArea(this, costumecatalogPage3NextButton, "costumecatalog/page3NextHit", 4);
		setCatalogHitArea(this, costumecatalogPage3PreviousButton, "costumecatalog/page3PreviousHit", 4);
		setCatalogHitArea(this, costumecatalogPage3Buy3Button, "costumecatalog/page3Buy3Hit", 4);
		setCatalogHitArea(this, costumecatalogPage3Buy2Button, "costumecatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, costumecatalogPage3Buy1Button, "costumecatalog/page3Buy1Hit", 4);
		setCatalogHitArea(this, costumecatalogPage2SecretButton, "costumecatalog/page2SecretHit", 4);
		costumecatalogPage2SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		costumecatalogPage2SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, costumecatalogPage2CloseButton, "costumecatalog/page2CloseHit", 4);
		setCatalogHitArea(this, costumecatalogPage2NextButton, "costumecatalog/page2NextHit", 4);
		setCatalogHitArea(this, costumecatalogPage2PreviousButton, "costumecatalog/page2PreviousHit", 4);
		setCatalogHitArea(this, costumecatalogPage2Buy3Button, "costumecatalog/page2Buy3Hit", 4);
		setCatalogHitArea(this, costumecatalogPage2Buy2Button, "costumecatalog/page2Buy2Hit", 4);
		setCatalogHitArea(this, costumecatalogPage2Buy1Button, "costumecatalog/page2Buy1Hit", 4);
		setCatalogHitArea(this, costumecatalogPage1CloseButton, "costumecatalog/page1CloseHit", 4);
		costumecatalogPage1NextButton.setInteractive({ useHandCursor: true });
		costumecatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(costumecatalogPage1NextButton, costumecatalogPage1Next, "costumecatalog/page1Next");

		costumecatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(costumecatalogPage1CloseButton, costumecatalogPage1Close, "costumecatalog/page1Close");

		costumecatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		addCatalogButtonStates(costumecatalogPage2Buy1Button, costumecatalogPage2Buy1, "costumecatalog/page2Buy1");

		costumecatalogPage2Buy1Button.on("pointerup", () => {
			buyCatalogItem(1116);
		});

		addCatalogButtonStates(costumecatalogPage2Buy2Button, costumecatalogPage2Buy2, "costumecatalog/page2Buy2");

		costumecatalogPage2Buy2Button.on("pointerup", () => {
			buyCatalogItem(2016);
		});

		addCatalogButtonStates(costumecatalogPage2Buy3Button, costumecatalogPage2Buy3, "costumecatalog/page2Buy3");

		costumecatalogPage2Buy3Button.on("pointerup", () => {
			buyCatalogItem(4192);
		});

		addCatalogButtonStates(costumecatalogPage2PreviousButton, costumecatalogPage2Previous, "costumecatalog/page2Previous");

		costumecatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(costumecatalogPage2NextButton, costumecatalogPage2Next, "costumecatalog/page2Next");

		costumecatalogPage2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(costumecatalogPage2CloseButton, costumecatalogPage2Close, "costumecatalog/page2Close");

		costumecatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalogPage2SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(costumecatalogPage2SecretClipFrame2Light12Button, costumecatalogPage2SecretClipFrame2Light12, "costumecatalog/page2SecretClipFrame2Light12");

		costumecatalogPage2SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogSecretStars(this, costumecatalogPage2SecretButton, "default");

		costumecatalogPage2SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(costumecatalogPage3Buy1Button, costumecatalogPage3Buy1, "costumecatalog/page3Buy1");

		costumecatalogPage3Buy1Button.on("pointerup", () => {
			buyCatalogItem(1114);
		});

		addCatalogButtonStates(costumecatalogPage3Buy2Button, costumecatalogPage3Buy2, "costumecatalog/page3Buy2");

		costumecatalogPage3Buy2Button.on("pointerup", () => {
			buyCatalogItem(4190);
		});

		addCatalogButtonStates(costumecatalogPage3Buy3Button, costumecatalogPage3Buy3, "costumecatalog/page3Buy3");

		costumecatalogPage3Buy3Button.on("pointerup", () => {
			buyCatalogItem(6033);
		});

		addCatalogButtonStates(costumecatalogPage3PreviousButton, costumecatalogPage3Previous, "costumecatalog/page3Previous");

		costumecatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(costumecatalogPage3NextButton, costumecatalogPage3Next, "costumecatalog/page3Next");

		costumecatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(costumecatalogPage3CloseButton, costumecatalogPage3Close, "costumecatalog/page3Close");

		costumecatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		addCatalogButtonStates(costumecatalogPage4Buy1Button, costumecatalogPage4Buy1, "costumecatalog/page4Buy1");

		costumecatalogPage4Buy1Button.on("pointerup", () => {
			buyCatalogItem(1115);
		});

		addCatalogButtonStates(costumecatalogPage4Buy2Button, costumecatalogPage4Buy2, "costumecatalog/page4Buy2");

		costumecatalogPage4Buy2Button.on("pointerup", () => {
			buyCatalogItem(4191);
		});

		addCatalogButtonStates(costumecatalogPage4Buy3Button, costumecatalogPage4Buy3, "costumecatalog/page4Buy3");

		costumecatalogPage4Buy3Button.on("pointerup", () => {
			buyCatalogItem(1117);
		});

		addCatalogButtonStates(costumecatalogPage4Buy4Button, costumecatalogPage4Buy4, "costumecatalog/page4Buy4");

		costumecatalogPage4Buy4Button.on("pointerup", () => {
			buyCatalogItem(4194);
		});

		addCatalogButtonStates(costumecatalogPage4Buy5Button, costumecatalogPage4Buy5, "costumecatalog/page4Buy5");

		costumecatalogPage4Buy5Button.on("pointerup", () => {
			buyCatalogItem(6034);
		});

		addCatalogButtonStates(costumecatalogPage4Buy6Button, costumecatalogPage4Buy6, "costumecatalog/page4Buy6");

		costumecatalogPage4Buy6Button.on("pointerup", () => {
			buyCatalogItem(2017);
		});

		addCatalogButtonStates(costumecatalogPage4Buy7Button, costumecatalogPage4Buy7, "costumecatalog/page4Buy7");

		costumecatalogPage4Buy7Button.on("pointerup", () => {
			buyCatalogItem(3041);
		});

		addCatalogButtonStates(costumecatalogPage4PreviousButton, costumecatalogPage4Previous, "costumecatalog/page4Previous");

		costumecatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(costumecatalogPage4NextButton, costumecatalogPage4Next, "costumecatalog/page4Next");

		costumecatalogPage4NextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(costumecatalogPage4CloseButton, costumecatalogPage4Close, "costumecatalog/page4Close");

		costumecatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		costumecatalogPage4SecretClipFrame2Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(costumecatalogPage4SecretClipFrame2BuyButton, costumecatalogPage4SecretClipFrame2Buy, "costumecatalog/page4SecretClipFrame2Buy");

		costumecatalogPage4SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4015);
		});

		addCatalogButtonStates(costumecatalogPage4SecretClipFrame2Secret2Button, costumecatalogPage4SecretClipFrame2Secret2, "costumecatalog/page4SecretClipFrame2Secret2");

		costumecatalogPage4SecretClipFrame2Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(costumecatalogPage5Buy1Button, costumecatalogPage5Buy1, "costumecatalog/page5Buy1");

		costumecatalogPage5Buy1Button.on("pointerup", () => {
			buyCatalogItem(9056);
		});

		addCatalogButtonStates(costumecatalogPage5Buy2Button, costumecatalogPage5Buy2, "costumecatalog/page5Buy2");

		costumecatalogPage5Buy2Button.on("pointerup", () => {
			buyCatalogItem(489);
		});

		addCatalogButtonStates(costumecatalogPage5Buy3Button, costumecatalogPage5Buy3, "costumecatalog/page5Buy3");

		costumecatalogPage5Buy3Button.on("pointerup", () => {
			buyCatalogItem(1272);
		});

		addCatalogButtonStates(costumecatalogPage5PreviousButton, costumecatalogPage5Previous, "costumecatalog/page5Previous");

		costumecatalogPage5PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(costumecatalogPage5NextButton, costumecatalogPage5Next, "costumecatalog/page5Next");

		costumecatalogPage5NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(costumecatalogPage5CloseButton, costumecatalogPage5Close, "costumecatalog/page5Close");

		costumecatalogPage5CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		addCatalogButtonStates(costumecatalogPage6CloseButton, costumecatalogPage6Close, "costumecatalog/page6Close");

		costumecatalogPage6CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_COSTUME);
		});

		addCatalogButtonStates(costumecatalogPage6PreviousButton, costumecatalogPage6Previous, "costumecatalog/page6Previous");

		costumecatalogPage6PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_COSTUME);
	}
}
