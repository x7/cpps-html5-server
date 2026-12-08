import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, addCatalogSecretStars, buyCatalogItem, createCatalogClip, goToCatalogPage, loadCatalogSecretStars, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_CLOTHING } from '../../sceneNames.js';

const TSHIRT_ITEMS = [
	[4241, 4242, 4158, 4177, 4176],
	[4245, 4246, 4163, 4178, 4179],
	[4247, 4248, 4168, 4180, 4181],
	[4243, 4244, 4174, 4171, 4175],
	[4249, 4250, 4253, 4251, 4252]
];

export class ClothingCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_CLOTHING);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "clothingcatalog",
			paths: ["assets/catalogs/clothing/clothingcatalog.json"]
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

		// clothingcatalogBlocker
		const clothingcatalogBlocker = this.add.zone(0, 0, 1520, 960);
		clothingcatalogBlocker.setOrigin(0, 0);

		// clothingcatalogPage1Art
		const clothingcatalogPage1Art = this.add.image(479, 34, "clothingcatalog", "clothingcatalog/page1Art");
		clothingcatalogPage1Art.setOrigin(0, 0);

		// clothingcatalogPage1Next
		const clothingcatalogPage1Next = this.add.image(946, 588, "clothingcatalog", "clothingcatalog/page1NextOver");
		clothingcatalogPage1Next.setOrigin(0, 0);
		clothingcatalogPage1Next.visible = false;

		// clothingcatalogPage1NextButton
		const clothingcatalogPage1NextButton = this.add.zone(481, 36, 570, 788);
		clothingcatalogPage1NextButton.setOrigin(0, 0);

		// clothingcatalogPage1Close
		const clothingcatalogPage1Close = this.add.image(945, 40, "clothingcatalog", "clothingcatalog/page1Close");
		clothingcatalogPage1Close.setOrigin(0, 0);

		// clothingcatalogPage1CloseButton
		const clothingcatalogPage1CloseButton = this.add.zone(925, 40, 127, 220);
		clothingcatalogPage1CloseButton.setOrigin(0, 0);

		// clothingcatalogPage1
		const clothingcatalogPage1 = this.add.container(0, 0, [
			clothingcatalogPage1Art,
			clothingcatalogPage1Next,
			clothingcatalogPage1NextButton,
			clothingcatalogPage1Close,
			clothingcatalogPage1CloseButton
		]);

		// clothingcatalogPage2Art1
		const clothingcatalogPage2Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page2Art1");
		clothingcatalogPage2Art1.setOrigin(0, 0);

		// clothingcatalogPage2Buy1
		const clothingcatalogPage2Buy1 = this.add.image(900, 319, "clothingcatalog", "clothingcatalog/page2Buy1");
		clothingcatalogPage2Buy1.setOrigin(0, 0);

		// clothingcatalogPage2Buy1Button
		const clothingcatalogPage2Buy1Button = this.add.zone(900, 319, 94, 94);
		clothingcatalogPage2Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy2
		const clothingcatalogPage2Buy2 = this.add.image(1104, 319, "clothingcatalog", "clothingcatalog/page2Buy2");
		clothingcatalogPage2Buy2.setOrigin(0, 0);

		// clothingcatalogPage2Buy2Button
		const clothingcatalogPage2Buy2Button = this.add.zone(1104, 319, 94, 94);
		clothingcatalogPage2Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy3
		const clothingcatalogPage2Buy3 = this.add.image(797, 319, "clothingcatalog", "clothingcatalog/page2Buy3");
		clothingcatalogPage2Buy3.setOrigin(0, 0);

		// clothingcatalogPage2Buy3Button
		const clothingcatalogPage2Buy3Button = this.add.zone(797, 319, 94, 94);
		clothingcatalogPage2Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy4
		const clothingcatalogPage2Buy4 = this.add.image(1002, 319, "clothingcatalog", "clothingcatalog/page2Buy4");
		clothingcatalogPage2Buy4.setOrigin(0, 0);

		// clothingcatalogPage2Buy4Button
		const clothingcatalogPage2Buy4Button = this.add.zone(1002, 319, 94, 94);
		clothingcatalogPage2Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy5
		const clothingcatalogPage2Buy5 = this.add.image(1048, 419, "clothingcatalog", "clothingcatalog/page2Buy5");
		clothingcatalogPage2Buy5.setOrigin(0, 0);

		// clothingcatalogPage2Buy5Button
		const clothingcatalogPage2Buy5Button = this.add.zone(1048, 419, 94, 94);
		clothingcatalogPage2Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy6
		const clothingcatalogPage2Buy6 = this.add.image(1002, 519, "clothingcatalog", "clothingcatalog/page2Buy6");
		clothingcatalogPage2Buy6.setOrigin(0, 0);

		// clothingcatalogPage2Buy6Button
		const clothingcatalogPage2Buy6Button = this.add.zone(1002, 519, 94, 94);
		clothingcatalogPage2Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy7
		const clothingcatalogPage2Buy7 = this.add.image(946, 419, "clothingcatalog", "clothingcatalog/page2Buy7");
		clothingcatalogPage2Buy7.setOrigin(0, 0);

		// clothingcatalogPage2Buy7Button
		const clothingcatalogPage2Buy7Button = this.add.zone(946, 419, 94, 94);
		clothingcatalogPage2Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy8
		const clothingcatalogPage2Buy8 = this.add.image(900, 519, "clothingcatalog", "clothingcatalog/page2Buy8");
		clothingcatalogPage2Buy8.setOrigin(0, 0);

		// clothingcatalogPage2Buy8Button
		const clothingcatalogPage2Buy8Button = this.add.zone(900, 519, 94, 94);
		clothingcatalogPage2Buy8Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy9
		const clothingcatalogPage2Buy9 = this.add.image(844, 419, "clothingcatalog", "clothingcatalog/page2Buy9");
		clothingcatalogPage2Buy9.setOrigin(0, 0);

		// clothingcatalogPage2Buy9Button
		const clothingcatalogPage2Buy9Button = this.add.zone(844, 419, 93, 94);
		clothingcatalogPage2Buy9Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy10
		const clothingcatalogPage2Buy10 = this.add.image(797, 519, "clothingcatalog", "clothingcatalog/page2Buy10");
		clothingcatalogPage2Buy10.setOrigin(0, 0);

		// clothingcatalogPage2Buy10Button
		const clothingcatalogPage2Buy10Button = this.add.zone(797, 519, 94, 94);
		clothingcatalogPage2Buy10Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy11
		const clothingcatalogPage2Buy11 = this.add.image(1206, 319, "clothingcatalog", "clothingcatalog/page2Buy11");
		clothingcatalogPage2Buy11.setOrigin(0, 0);

		// clothingcatalogPage2Buy11Button
		const clothingcatalogPage2Buy11Button = this.add.zone(1206, 319, 94, 94);
		clothingcatalogPage2Buy11Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy12
		const clothingcatalogPage2Buy12 = this.add.image(1149, 419, "clothingcatalog", "clothingcatalog/page2Buy12");
		clothingcatalogPage2Buy12.setOrigin(0, 0);

		// clothingcatalogPage2Buy12Button
		const clothingcatalogPage2Buy12Button = this.add.zone(1149, 419, 94, 94);
		clothingcatalogPage2Buy12Button.setOrigin(0, 0);

		// clothingcatalogPage2Buy13
		const clothingcatalogPage2Buy13 = this.add.image(1104, 519, "clothingcatalog", "clothingcatalog/page2Buy13");
		clothingcatalogPage2Buy13.setOrigin(0, 0);

		// clothingcatalogPage2Buy13Button
		const clothingcatalogPage2Buy13Button = this.add.zone(1104, 519, 94, 94);
		clothingcatalogPage2Buy13Button.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame1Art
		const clothingcatalogPage2PenguinClipFrame1Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame1Art");
		clothingcatalogPage2PenguinClipFrame1Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame1
		const clothingcatalogPage2PenguinClipFrame1 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame1Art
		]);

		// clothingcatalogPage2PenguinClipFrame2Art
		const clothingcatalogPage2PenguinClipFrame2Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame2Art");
		clothingcatalogPage2PenguinClipFrame2Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame2
		const clothingcatalogPage2PenguinClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame2Art
		]);

		// clothingcatalogPage2PenguinClipFrame3Art
		const clothingcatalogPage2PenguinClipFrame3Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame3Art");
		clothingcatalogPage2PenguinClipFrame3Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame3
		const clothingcatalogPage2PenguinClipFrame3 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame3Art
		]);

		// clothingcatalogPage2PenguinClipFrame4Art
		const clothingcatalogPage2PenguinClipFrame4Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame4Art");
		clothingcatalogPage2PenguinClipFrame4Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame4
		const clothingcatalogPage2PenguinClipFrame4 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame4Art
		]);

		// clothingcatalogPage2PenguinClipFrame5Art
		const clothingcatalogPage2PenguinClipFrame5Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame5Art");
		clothingcatalogPage2PenguinClipFrame5Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame5
		const clothingcatalogPage2PenguinClipFrame5 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame5Art
		]);

		// clothingcatalogPage2PenguinClipFrame6Art
		const clothingcatalogPage2PenguinClipFrame6Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame6Art");
		clothingcatalogPage2PenguinClipFrame6Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame6
		const clothingcatalogPage2PenguinClipFrame6 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame6Art
		]);

		// clothingcatalogPage2PenguinClipFrame7Art
		const clothingcatalogPage2PenguinClipFrame7Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame7Art");
		clothingcatalogPage2PenguinClipFrame7Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame7
		const clothingcatalogPage2PenguinClipFrame7 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame7Art
		]);

		// clothingcatalogPage2PenguinClipFrame8Art
		const clothingcatalogPage2PenguinClipFrame8Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame8Art");
		clothingcatalogPage2PenguinClipFrame8Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame8
		const clothingcatalogPage2PenguinClipFrame8 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame8Art
		]);

		// clothingcatalogPage2PenguinClipFrame9Art
		const clothingcatalogPage2PenguinClipFrame9Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame9Art");
		clothingcatalogPage2PenguinClipFrame9Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame9
		const clothingcatalogPage2PenguinClipFrame9 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame9Art
		]);

		// clothingcatalogPage2PenguinClipFrame10Art
		const clothingcatalogPage2PenguinClipFrame10Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame10Art");
		clothingcatalogPage2PenguinClipFrame10Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame10
		const clothingcatalogPage2PenguinClipFrame10 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame10Art
		]);

		// clothingcatalogPage2PenguinClipFrame11Art
		const clothingcatalogPage2PenguinClipFrame11Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame11Art");
		clothingcatalogPage2PenguinClipFrame11Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame11
		const clothingcatalogPage2PenguinClipFrame11 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame11Art
		]);

		// clothingcatalogPage2PenguinClipFrame12Art
		const clothingcatalogPage2PenguinClipFrame12Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame12Art");
		clothingcatalogPage2PenguinClipFrame12Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame12
		const clothingcatalogPage2PenguinClipFrame12 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame12Art
		]);

		// clothingcatalogPage2PenguinClipFrame13Art
		const clothingcatalogPage2PenguinClipFrame13Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame13Art");
		clothingcatalogPage2PenguinClipFrame13Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame13
		const clothingcatalogPage2PenguinClipFrame13 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame13Art
		]);

		// clothingcatalogPage2PenguinClipFrame14Art
		const clothingcatalogPage2PenguinClipFrame14Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame14Art");
		clothingcatalogPage2PenguinClipFrame14Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame14
		const clothingcatalogPage2PenguinClipFrame14 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame14Art
		]);

		// clothingcatalogPage2PenguinClipFrame15Art
		const clothingcatalogPage2PenguinClipFrame15Art = this.add.image(192, 108, "clothingcatalog", "clothingcatalog/page2PenguinClipFrame15Art");
		clothingcatalogPage2PenguinClipFrame15Art.setOrigin(0, 0);

		// clothingcatalogPage2PenguinClipFrame15
		const clothingcatalogPage2PenguinClipFrame15 = this.add.container(0, 0, [
			clothingcatalogPage2PenguinClipFrame15Art
		]);

		// clothingcatalogPage2Buy14
		const clothingcatalogPage2Buy14 = this.add.image(1206, 519, "clothingcatalog", "clothingcatalog/page2Buy14");
		clothingcatalogPage2Buy14.setOrigin(0, 0);

		// clothingcatalogPage2Buy14Button
		const clothingcatalogPage2Buy14Button = this.add.zone(1206, 519, 93, 94);
		clothingcatalogPage2Buy14Button.setOrigin(0, 0);

		// clothingcatalogPage2Art2
		const clothingcatalogPage2Art2 = this.add.image(802, 106, "clothingcatalog", "clothingcatalog/page2Art2");
		clothingcatalogPage2Art2.setOrigin(0, 0);

		// clothingcatalogPage2Art3
		const clothingcatalogPage2Art3 = this.add.image(531, 39, "clothingcatalog", "clothingcatalog/page2Art3");
		clothingcatalogPage2Art3.setOrigin(0, 0);

		// clothingcatalogPage2Previous
		const clothingcatalogPage2Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page2Previous");
		clothingcatalogPage2Previous.setOrigin(0, 0);

		// clothingcatalogPage2PreviousButton
		const clothingcatalogPage2PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage2PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage2Next
		const clothingcatalogPage2Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page2Next");
		clothingcatalogPage2Next.setOrigin(0, 0);

		// clothingcatalogPage2NextButton
		const clothingcatalogPage2NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage2NextButton.setOrigin(0, 0);

		// clothingcatalogPage2Coins
		const clothingcatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage2Close
		const clothingcatalogPage2Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page2Close");
		clothingcatalogPage2Close.setOrigin(0, 0);

		// clothingcatalogPage2CloseButton
		const clothingcatalogPage2CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage2CloseButton.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame1
		const clothingcatalogPage2SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage2SecretClipFrame2Secret1Button
		const clothingcatalogPage2SecretClipFrame2Secret1Button = this.add.zone(464, 208, 588, 379);
		clothingcatalogPage2SecretClipFrame2Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2Art1
		const clothingcatalogPage2SecretClipFrame2Art1 = this.add.image(461, 196, "clothingcatalog", "clothingcatalog/page2SecretClipFrame2Art1");
		clothingcatalogPage2SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2Buy
		const clothingcatalogPage2SecretClipFrame2Buy = this.add.image(562, 474, "clothingcatalog", "clothingcatalog/page2SecretClipFrame2Buy");
		clothingcatalogPage2SecretClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2BuyButton
		const clothingcatalogPage2SecretClipFrame2BuyButton = this.add.zone(562, 474, 159, 89);
		clothingcatalogPage2SecretClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2Art2
		const clothingcatalogPage2SecretClipFrame2Art2 = this.add.image(799, 328, "clothingcatalog", "clothingcatalog/page2SecretClipFrame2Art2");
		clothingcatalogPage2SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2Secret2
		const clothingcatalogPage2SecretClipFrame2Secret2 = this.add.image(941, 561, "clothingcatalog", "clothingcatalog/page2SecretClipFrame2Secret2");
		clothingcatalogPage2SecretClipFrame2Secret2.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2Secret2Button
		const clothingcatalogPage2SecretClipFrame2Secret2Button = this.add.zone(936, 558, 117, 36);
		clothingcatalogPage2SecretClipFrame2Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2Art3
		const clothingcatalogPage2SecretClipFrame2Art3 = this.add.image(485, 209, "clothingcatalog", "clothingcatalog/page2SecretClipFrame2Art3");
		clothingcatalogPage2SecretClipFrame2Art3.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame2
		const clothingcatalogPage2SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage2SecretClipFrame2Secret1Button,
			clothingcatalogPage2SecretClipFrame2Art1,
			clothingcatalogPage2SecretClipFrame2Buy,
			clothingcatalogPage2SecretClipFrame2BuyButton,
			clothingcatalogPage2SecretClipFrame2Art2,
			clothingcatalogPage2SecretClipFrame2Secret2,
			clothingcatalogPage2SecretClipFrame2Secret2Button,
			clothingcatalogPage2SecretClipFrame2Art3
		]);

		// clothingcatalogPage2SecretClipFrame3Secret1Button
		const clothingcatalogPage2SecretClipFrame3Secret1Button = this.add.zone(464, 208, 588, 379);
		clothingcatalogPage2SecretClipFrame3Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3Art1
		const clothingcatalogPage2SecretClipFrame3Art1 = this.add.image(461, 196, "clothingcatalog", "clothingcatalog/page2SecretClipFrame3Art1");
		clothingcatalogPage2SecretClipFrame3Art1.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3Buy
		const clothingcatalogPage2SecretClipFrame3Buy = this.add.image(562, 474, "clothingcatalog", "clothingcatalog/page2SecretClipFrame3Buy");
		clothingcatalogPage2SecretClipFrame3Buy.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3BuyButton
		const clothingcatalogPage2SecretClipFrame3BuyButton = this.add.zone(562, 474, 159, 89);
		clothingcatalogPage2SecretClipFrame3BuyButton.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3Art2
		const clothingcatalogPage2SecretClipFrame3Art2 = this.add.image(796, 328, "clothingcatalog", "clothingcatalog/page2SecretClipFrame3Art2");
		clothingcatalogPage2SecretClipFrame3Art2.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3Secret2
		const clothingcatalogPage2SecretClipFrame3Secret2 = this.add.image(941, 561, "clothingcatalog", "clothingcatalog/page2SecretClipFrame3Secret2");
		clothingcatalogPage2SecretClipFrame3Secret2.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3Secret2Button
		const clothingcatalogPage2SecretClipFrame3Secret2Button = this.add.zone(936, 558, 117, 36);
		clothingcatalogPage2SecretClipFrame3Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3Art3
		const clothingcatalogPage2SecretClipFrame3Art3 = this.add.image(486, 224, "clothingcatalog", "clothingcatalog/page2SecretClipFrame3Art3");
		clothingcatalogPage2SecretClipFrame3Art3.setOrigin(0, 0);

		// clothingcatalogPage2SecretClipFrame3
		const clothingcatalogPage2SecretClipFrame3 = this.add.container(0, 0, [
			clothingcatalogPage2SecretClipFrame3Secret1Button,
			clothingcatalogPage2SecretClipFrame3Art1,
			clothingcatalogPage2SecretClipFrame3Buy,
			clothingcatalogPage2SecretClipFrame3BuyButton,
			clothingcatalogPage2SecretClipFrame3Art2,
			clothingcatalogPage2SecretClipFrame3Secret2,
			clothingcatalogPage2SecretClipFrame3Secret2Button,
			clothingcatalogPage2SecretClipFrame3Art3
		]);

		// clothingcatalogPage2SecretButton
		const clothingcatalogPage2SecretButton = this.add.zone(348, 104, 148, 150);
		clothingcatalogPage2SecretButton.setOrigin(0, 0);

		// clothingcatalogPage2
		const clothingcatalogPage2 = this.add.container(0, 0, [
			clothingcatalogPage2Art1,
			clothingcatalogPage2Buy1,
			clothingcatalogPage2Buy1Button,
			clothingcatalogPage2Buy2,
			clothingcatalogPage2Buy2Button,
			clothingcatalogPage2Buy3,
			clothingcatalogPage2Buy3Button,
			clothingcatalogPage2Buy4,
			clothingcatalogPage2Buy4Button,
			clothingcatalogPage2Buy5,
			clothingcatalogPage2Buy5Button,
			clothingcatalogPage2Buy6,
			clothingcatalogPage2Buy6Button,
			clothingcatalogPage2Buy7,
			clothingcatalogPage2Buy7Button,
			clothingcatalogPage2Buy8,
			clothingcatalogPage2Buy8Button,
			clothingcatalogPage2Buy9,
			clothingcatalogPage2Buy9Button,
			clothingcatalogPage2Buy10,
			clothingcatalogPage2Buy10Button,
			clothingcatalogPage2Buy11,
			clothingcatalogPage2Buy11Button,
			clothingcatalogPage2Buy12,
			clothingcatalogPage2Buy12Button,
			clothingcatalogPage2Buy13,
			clothingcatalogPage2Buy13Button,
			clothingcatalogPage2PenguinClipFrame1,
			clothingcatalogPage2PenguinClipFrame2,
			clothingcatalogPage2PenguinClipFrame3,
			clothingcatalogPage2PenguinClipFrame4,
			clothingcatalogPage2PenguinClipFrame5,
			clothingcatalogPage2PenguinClipFrame6,
			clothingcatalogPage2PenguinClipFrame7,
			clothingcatalogPage2PenguinClipFrame8,
			clothingcatalogPage2PenguinClipFrame9,
			clothingcatalogPage2PenguinClipFrame10,
			clothingcatalogPage2PenguinClipFrame11,
			clothingcatalogPage2PenguinClipFrame12,
			clothingcatalogPage2PenguinClipFrame13,
			clothingcatalogPage2PenguinClipFrame14,
			clothingcatalogPage2PenguinClipFrame15,
			clothingcatalogPage2Buy14,
			clothingcatalogPage2Buy14Button,
			clothingcatalogPage2Art2,
			clothingcatalogPage2Art3,
			clothingcatalogPage2Previous,
			clothingcatalogPage2PreviousButton,
			clothingcatalogPage2Next,
			clothingcatalogPage2NextButton,
			clothingcatalogPage2Coins,
			clothingcatalogPage2Close,
			clothingcatalogPage2CloseButton,
			clothingcatalogPage2SecretClipFrame1,
			clothingcatalogPage2SecretClipFrame2,
			clothingcatalogPage2SecretClipFrame3,
			clothingcatalogPage2SecretButton
		]);
		clothingcatalogPage2.visible = false;

		// clothingcatalogPage3Art1
		const clothingcatalogPage3Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page3Art1");
		clothingcatalogPage3Art1.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame1Art
		const clothingcatalogPage3TshirtbuiltClipFrame1Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame1Art");
		clothingcatalogPage3TshirtbuiltClipFrame1Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame1
		const clothingcatalogPage3TshirtbuiltClipFrame1 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame1Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame2Art
		const clothingcatalogPage3TshirtbuiltClipFrame2Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame2Art");
		clothingcatalogPage3TshirtbuiltClipFrame2Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame2
		const clothingcatalogPage3TshirtbuiltClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame2Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame3Art
		const clothingcatalogPage3TshirtbuiltClipFrame3Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame3Art");
		clothingcatalogPage3TshirtbuiltClipFrame3Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame3
		const clothingcatalogPage3TshirtbuiltClipFrame3 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame3Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame4Art
		const clothingcatalogPage3TshirtbuiltClipFrame4Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame4Art");
		clothingcatalogPage3TshirtbuiltClipFrame4Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame4
		const clothingcatalogPage3TshirtbuiltClipFrame4 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame4Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame5Art
		const clothingcatalogPage3TshirtbuiltClipFrame5Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame5Art");
		clothingcatalogPage3TshirtbuiltClipFrame5Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame5
		const clothingcatalogPage3TshirtbuiltClipFrame5 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame5Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame6Art
		const clothingcatalogPage3TshirtbuiltClipFrame6Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame6Art");
		clothingcatalogPage3TshirtbuiltClipFrame6Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame6
		const clothingcatalogPage3TshirtbuiltClipFrame6 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame6Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame7Art
		const clothingcatalogPage3TshirtbuiltClipFrame7Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame7Art");
		clothingcatalogPage3TshirtbuiltClipFrame7Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame7
		const clothingcatalogPage3TshirtbuiltClipFrame7 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame7Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame8Art
		const clothingcatalogPage3TshirtbuiltClipFrame8Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame8Art");
		clothingcatalogPage3TshirtbuiltClipFrame8Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame8
		const clothingcatalogPage3TshirtbuiltClipFrame8 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame8Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame9Art
		const clothingcatalogPage3TshirtbuiltClipFrame9Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame9Art");
		clothingcatalogPage3TshirtbuiltClipFrame9Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame9
		const clothingcatalogPage3TshirtbuiltClipFrame9 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame9Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame10Art
		const clothingcatalogPage3TshirtbuiltClipFrame10Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame10Art");
		clothingcatalogPage3TshirtbuiltClipFrame10Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame10
		const clothingcatalogPage3TshirtbuiltClipFrame10 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame10Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame11Art
		const clothingcatalogPage3TshirtbuiltClipFrame11Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame11Art");
		clothingcatalogPage3TshirtbuiltClipFrame11Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame11
		const clothingcatalogPage3TshirtbuiltClipFrame11 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame11Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame12Art
		const clothingcatalogPage3TshirtbuiltClipFrame12Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame12Art");
		clothingcatalogPage3TshirtbuiltClipFrame12Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame12
		const clothingcatalogPage3TshirtbuiltClipFrame12 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame12Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame13Art
		const clothingcatalogPage3TshirtbuiltClipFrame13Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame13Art");
		clothingcatalogPage3TshirtbuiltClipFrame13Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame13
		const clothingcatalogPage3TshirtbuiltClipFrame13 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame13Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame14Art
		const clothingcatalogPage3TshirtbuiltClipFrame14Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame14Art");
		clothingcatalogPage3TshirtbuiltClipFrame14Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame14
		const clothingcatalogPage3TshirtbuiltClipFrame14 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame14Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame15Art
		const clothingcatalogPage3TshirtbuiltClipFrame15Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame15Art");
		clothingcatalogPage3TshirtbuiltClipFrame15Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame15
		const clothingcatalogPage3TshirtbuiltClipFrame15 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame15Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame16Art
		const clothingcatalogPage3TshirtbuiltClipFrame16Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame16Art");
		clothingcatalogPage3TshirtbuiltClipFrame16Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame16
		const clothingcatalogPage3TshirtbuiltClipFrame16 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame16Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame17Art
		const clothingcatalogPage3TshirtbuiltClipFrame17Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame17Art");
		clothingcatalogPage3TshirtbuiltClipFrame17Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame17
		const clothingcatalogPage3TshirtbuiltClipFrame17 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame17Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame18Art
		const clothingcatalogPage3TshirtbuiltClipFrame18Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame18Art");
		clothingcatalogPage3TshirtbuiltClipFrame18Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame18
		const clothingcatalogPage3TshirtbuiltClipFrame18 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame18Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame19Art
		const clothingcatalogPage3TshirtbuiltClipFrame19Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame19Art");
		clothingcatalogPage3TshirtbuiltClipFrame19Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame19
		const clothingcatalogPage3TshirtbuiltClipFrame19 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame19Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame20Art
		const clothingcatalogPage3TshirtbuiltClipFrame20Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame20Art");
		clothingcatalogPage3TshirtbuiltClipFrame20Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame20
		const clothingcatalogPage3TshirtbuiltClipFrame20 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame20Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame21Art
		const clothingcatalogPage3TshirtbuiltClipFrame21Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame21Art");
		clothingcatalogPage3TshirtbuiltClipFrame21Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame21
		const clothingcatalogPage3TshirtbuiltClipFrame21 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame21Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame22Art
		const clothingcatalogPage3TshirtbuiltClipFrame22Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame22Art");
		clothingcatalogPage3TshirtbuiltClipFrame22Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame22
		const clothingcatalogPage3TshirtbuiltClipFrame22 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame22Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame23Art
		const clothingcatalogPage3TshirtbuiltClipFrame23Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame23Art");
		clothingcatalogPage3TshirtbuiltClipFrame23Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame23
		const clothingcatalogPage3TshirtbuiltClipFrame23 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame23Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame24Art
		const clothingcatalogPage3TshirtbuiltClipFrame24Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame24Art");
		clothingcatalogPage3TshirtbuiltClipFrame24Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame24
		const clothingcatalogPage3TshirtbuiltClipFrame24 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame24Art
		]);

		// clothingcatalogPage3TshirtbuiltClipFrame25Art
		const clothingcatalogPage3TshirtbuiltClipFrame25Art = this.add.image(893, 251, "clothingcatalog", "clothingcatalog/page3TshirtbuiltClipFrame25Art");
		clothingcatalogPage3TshirtbuiltClipFrame25Art.setOrigin(0, 0);

		// clothingcatalogPage3TshirtbuiltClipFrame25
		const clothingcatalogPage3TshirtbuiltClipFrame25 = this.add.container(0, 0, [
			clothingcatalogPage3TshirtbuiltClipFrame25Art
		]);

		// clothingcatalogPage3Buy
		const clothingcatalogPage3Buy = this.add.image(901, 246, "clothingcatalog", "clothingcatalog/page3Buy");
		clothingcatalogPage3Buy.setOrigin(0, 0);

		// clothingcatalogPage3BuyButton
		const clothingcatalogPage3BuyButton = this.add.zone(901, 246, 305, 170);
		clothingcatalogPage3BuyButton.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt1
		const clothingcatalogPage3Tshirtbuilt1 = this.add.image(251, 362, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt1");
		clothingcatalogPage3Tshirtbuilt1.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt1Button
		const clothingcatalogPage3Tshirtbuilt1Button = this.add.zone(251, 362, 86, 87);
		clothingcatalogPage3Tshirtbuilt1Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt2
		const clothingcatalogPage3Tshirtbuilt2 = this.add.image(428, 369, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt2");
		clothingcatalogPage3Tshirtbuilt2.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt2Button
		const clothingcatalogPage3Tshirtbuilt2Button = this.add.zone(428, 369, 87, 87);
		clothingcatalogPage3Tshirtbuilt2Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt3
		const clothingcatalogPage3Tshirtbuilt3 = this.add.image(339, 366, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt3");
		clothingcatalogPage3Tshirtbuilt3.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt3Button
		const clothingcatalogPage3Tshirtbuilt3Button = this.add.zone(339, 366, 87, 87);
		clothingcatalogPage3Tshirtbuilt3Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt4
		const clothingcatalogPage3Tshirtbuilt4 = this.add.image(244, 528, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt4");
		clothingcatalogPage3Tshirtbuilt4.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt4Button
		const clothingcatalogPage3Tshirtbuilt4Button = this.add.zone(227, 503, 139, 117);
		clothingcatalogPage3Tshirtbuilt4Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt5
		const clothingcatalogPage3Tshirtbuilt5 = this.add.image(333, 531, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt5");
		clothingcatalogPage3Tshirtbuilt5.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt5Button
		const clothingcatalogPage3Tshirtbuilt5Button = this.add.zone(333, 524, 97, 94);
		clothingcatalogPage3Tshirtbuilt5Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt6
		const clothingcatalogPage3Tshirtbuilt6 = this.add.image(421, 535, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt6");
		clothingcatalogPage3Tshirtbuilt6.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt6Button
		const clothingcatalogPage3Tshirtbuilt6Button = this.add.zone(421, 487, 100, 150);
		clothingcatalogPage3Tshirtbuilt6Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt7
		const clothingcatalogPage3Tshirtbuilt7 = this.add.image(510, 538, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt7");
		clothingcatalogPage3Tshirtbuilt7.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt7Button
		const clothingcatalogPage3Tshirtbuilt7Button = this.add.zone(506, 534, 98, 99);
		clothingcatalogPage3Tshirtbuilt7Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt8
		const clothingcatalogPage3Tshirtbuilt8 = this.add.image(599, 542, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt8");
		clothingcatalogPage3Tshirtbuilt8.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt8Button
		const clothingcatalogPage3Tshirtbuilt8Button = this.add.zone(599, 542, 87, 102);
		clothingcatalogPage3Tshirtbuilt8Button.setOrigin(0, 0);

		// clothingcatalogPage3Art2
		const clothingcatalogPage3Art2 = this.add.image(909, 360, "clothingcatalog", "clothingcatalog/page3Art2");
		clothingcatalogPage3Art2.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt9
		const clothingcatalogPage3Tshirtbuilt9 = this.add.image(517, 372, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt9");
		clothingcatalogPage3Tshirtbuilt9.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt9Button
		const clothingcatalogPage3Tshirtbuilt9Button = this.add.zone(517, 372, 87, 87);
		clothingcatalogPage3Tshirtbuilt9Button.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt10
		const clothingcatalogPage3Tshirtbuilt10 = this.add.image(608, 376, "clothingcatalog", "clothingcatalog/page3Tshirtbuilt10");
		clothingcatalogPage3Tshirtbuilt10.setOrigin(0, 0);

		// clothingcatalogPage3Tshirtbuilt10Button
		const clothingcatalogPage3Tshirtbuilt10Button = this.add.zone(608, 376, 87, 87);
		clothingcatalogPage3Tshirtbuilt10Button.setOrigin(0, 0);

		// clothingcatalogPage3Art3
		const clothingcatalogPage3Art3 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page3Art3");
		clothingcatalogPage3Art3.setOrigin(0, 0);

		// clothingcatalogPage3Previous
		const clothingcatalogPage3Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page3Previous");
		clothingcatalogPage3Previous.setOrigin(0, 0);

		// clothingcatalogPage3PreviousButton
		const clothingcatalogPage3PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage3PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage3Next
		const clothingcatalogPage3Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page3Next");
		clothingcatalogPage3Next.setOrigin(0, 0);

		// clothingcatalogPage3NextButton
		const clothingcatalogPage3NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage3NextButton.setOrigin(0, 0);

		// clothingcatalogPage3Coins
		const clothingcatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage3Close
		const clothingcatalogPage3Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page3Close");
		clothingcatalogPage3Close.setOrigin(0, 0);

		// clothingcatalogPage3CloseButton
		const clothingcatalogPage3CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage3CloseButton.setOrigin(0, 0);

		// clothingcatalogPage3
		const clothingcatalogPage3 = this.add.container(0, 0, [
			clothingcatalogPage3Art1,
			clothingcatalogPage3TshirtbuiltClipFrame1,
			clothingcatalogPage3TshirtbuiltClipFrame2,
			clothingcatalogPage3TshirtbuiltClipFrame3,
			clothingcatalogPage3TshirtbuiltClipFrame4,
			clothingcatalogPage3TshirtbuiltClipFrame5,
			clothingcatalogPage3TshirtbuiltClipFrame6,
			clothingcatalogPage3TshirtbuiltClipFrame7,
			clothingcatalogPage3TshirtbuiltClipFrame8,
			clothingcatalogPage3TshirtbuiltClipFrame9,
			clothingcatalogPage3TshirtbuiltClipFrame10,
			clothingcatalogPage3TshirtbuiltClipFrame11,
			clothingcatalogPage3TshirtbuiltClipFrame12,
			clothingcatalogPage3TshirtbuiltClipFrame13,
			clothingcatalogPage3TshirtbuiltClipFrame14,
			clothingcatalogPage3TshirtbuiltClipFrame15,
			clothingcatalogPage3TshirtbuiltClipFrame16,
			clothingcatalogPage3TshirtbuiltClipFrame17,
			clothingcatalogPage3TshirtbuiltClipFrame18,
			clothingcatalogPage3TshirtbuiltClipFrame19,
			clothingcatalogPage3TshirtbuiltClipFrame20,
			clothingcatalogPage3TshirtbuiltClipFrame21,
			clothingcatalogPage3TshirtbuiltClipFrame22,
			clothingcatalogPage3TshirtbuiltClipFrame23,
			clothingcatalogPage3TshirtbuiltClipFrame24,
			clothingcatalogPage3TshirtbuiltClipFrame25,
			clothingcatalogPage3Buy,
			clothingcatalogPage3BuyButton,
			clothingcatalogPage3Tshirtbuilt1,
			clothingcatalogPage3Tshirtbuilt1Button,
			clothingcatalogPage3Tshirtbuilt2,
			clothingcatalogPage3Tshirtbuilt2Button,
			clothingcatalogPage3Tshirtbuilt3,
			clothingcatalogPage3Tshirtbuilt3Button,
			clothingcatalogPage3Tshirtbuilt4,
			clothingcatalogPage3Tshirtbuilt4Button,
			clothingcatalogPage3Tshirtbuilt5,
			clothingcatalogPage3Tshirtbuilt5Button,
			clothingcatalogPage3Tshirtbuilt6,
			clothingcatalogPage3Tshirtbuilt6Button,
			clothingcatalogPage3Tshirtbuilt7,
			clothingcatalogPage3Tshirtbuilt7Button,
			clothingcatalogPage3Tshirtbuilt8,
			clothingcatalogPage3Tshirtbuilt8Button,
			clothingcatalogPage3Art2,
			clothingcatalogPage3Tshirtbuilt9,
			clothingcatalogPage3Tshirtbuilt9Button,
			clothingcatalogPage3Tshirtbuilt10,
			clothingcatalogPage3Tshirtbuilt10Button,
			clothingcatalogPage3Art3,
			clothingcatalogPage3Previous,
			clothingcatalogPage3PreviousButton,
			clothingcatalogPage3Next,
			clothingcatalogPage3NextButton,
			clothingcatalogPage3Coins,
			clothingcatalogPage3Close,
			clothingcatalogPage3CloseButton
		]);
		clothingcatalogPage3.visible = false;

		// clothingcatalogPage4Art1
		const clothingcatalogPage4Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page4Art1");
		clothingcatalogPage4Art1.setOrigin(0, 0);

		// clothingcatalogPage4Buy1
		const clothingcatalogPage4Buy1 = this.add.image(237, 356, "clothingcatalog", "clothingcatalog/page4Buy1");
		clothingcatalogPage4Buy1.setOrigin(0, 0);

		// clothingcatalogPage4Buy1Button
		const clothingcatalogPage4Buy1Button = this.add.zone(237, 356, 368, 131);
		clothingcatalogPage4Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage4Buy2
		const clothingcatalogPage4Buy2 = this.add.image(525, 399, "clothingcatalog", "clothingcatalog/page4Buy2");
		clothingcatalogPage4Buy2.setOrigin(0, 0);

		// clothingcatalogPage4Buy2Button
		const clothingcatalogPage4Buy2Button = this.add.zone(525, 399, 363, 143);
		clothingcatalogPage4Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage4Buy3
		const clothingcatalogPage4Buy3 = this.add.image(336, 559, "clothingcatalog", "clothingcatalog/page4Buy3");
		clothingcatalogPage4Buy3.setOrigin(0, 0);

		// clothingcatalogPage4Buy3Button
		const clothingcatalogPage4Buy3Button = this.add.zone(336, 559, 385, 204);
		clothingcatalogPage4Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage4Buy4
		const clothingcatalogPage4Buy4 = this.add.image(249, 120, "clothingcatalog", "clothingcatalog/page4Buy4");
		clothingcatalogPage4Buy4.setOrigin(0, 0);

		// clothingcatalogPage4Buy4Button
		const clothingcatalogPage4Buy4Button = this.add.zone(249, 120, 371, 129);
		clothingcatalogPage4Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage4Buy5
		const clothingcatalogPage4Buy5 = this.add.image(946, 574, "clothingcatalog", "clothingcatalog/page4Buy5");
		clothingcatalogPage4Buy5.setOrigin(0, 0);

		// clothingcatalogPage4Buy5Button
		const clothingcatalogPage4Buy5Button = this.add.zone(946, 574, 249, 187);
		clothingcatalogPage4Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage4Buy6
		const clothingcatalogPage4Buy6 = this.add.image(953, 150, "clothingcatalog", "clothingcatalog/page4Buy6");
		clothingcatalogPage4Buy6.setOrigin(0, 0);

		// clothingcatalogPage4Buy6Button
		const clothingcatalogPage4Buy6Button = this.add.zone(953, 150, 315, 162);
		clothingcatalogPage4Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage4Buy7
		const clothingcatalogPage4Buy7 = this.add.image(942, 355, "clothingcatalog", "clothingcatalog/page4Buy7");
		clothingcatalogPage4Buy7.setOrigin(0, 0);

		// clothingcatalogPage4Buy7Button
		const clothingcatalogPage4Buy7Button = this.add.zone(942, 355, 337, 183);
		clothingcatalogPage4Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage4Art2
		const clothingcatalogPage4Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page4Art2");
		clothingcatalogPage4Art2.setOrigin(0, 0);

		// clothingcatalogPage4Previous
		const clothingcatalogPage4Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page4Previous");
		clothingcatalogPage4Previous.setOrigin(0, 0);

		// clothingcatalogPage4PreviousButton
		const clothingcatalogPage4PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage4PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage4Next
		const clothingcatalogPage4Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page4Next");
		clothingcatalogPage4Next.setOrigin(0, 0);

		// clothingcatalogPage4NextButton
		const clothingcatalogPage4NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage4NextButton.setOrigin(0, 0);

		// clothingcatalogPage4Coins
		const clothingcatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage4Close
		const clothingcatalogPage4Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page4Close");
		clothingcatalogPage4Close.setOrigin(0, 0);

		// clothingcatalogPage4CloseButton
		const clothingcatalogPage4CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage4CloseButton.setOrigin(0, 0);

		// clothingcatalogPage4
		const clothingcatalogPage4 = this.add.container(0, 0, [
			clothingcatalogPage4Art1,
			clothingcatalogPage4Buy1,
			clothingcatalogPage4Buy1Button,
			clothingcatalogPage4Buy2,
			clothingcatalogPage4Buy2Button,
			clothingcatalogPage4Buy3,
			clothingcatalogPage4Buy3Button,
			clothingcatalogPage4Buy4,
			clothingcatalogPage4Buy4Button,
			clothingcatalogPage4Buy5,
			clothingcatalogPage4Buy5Button,
			clothingcatalogPage4Buy6,
			clothingcatalogPage4Buy6Button,
			clothingcatalogPage4Buy7,
			clothingcatalogPage4Buy7Button,
			clothingcatalogPage4Art2,
			clothingcatalogPage4Previous,
			clothingcatalogPage4PreviousButton,
			clothingcatalogPage4Next,
			clothingcatalogPage4NextButton,
			clothingcatalogPage4Coins,
			clothingcatalogPage4Close,
			clothingcatalogPage4CloseButton
		]);
		clothingcatalogPage4.visible = false;

		// clothingcatalogPage5Art1
		const clothingcatalogPage5Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page5Art1");
		clothingcatalogPage5Art1.setOrigin(0, 0);

		// clothingcatalogPage5Buy1
		const clothingcatalogPage5Buy1 = this.add.image(254, 424, "clothingcatalog", "clothingcatalog/page5Buy1");
		clothingcatalogPage5Buy1.setOrigin(0, 0);

		// clothingcatalogPage5Buy1Button
		const clothingcatalogPage5Buy1Button = this.add.zone(254, 424, 369, 127);
		clothingcatalogPage5Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage5Buy2
		const clothingcatalogPage5Buy2 = this.add.image(325, 599, "clothingcatalog", "clothingcatalog/page5Buy2");
		clothingcatalogPage5Buy2.setOrigin(0, 0);

		// clothingcatalogPage5Buy2Button
		const clothingcatalogPage5Buy2Button = this.add.zone(325, 599, 389, 178);
		clothingcatalogPage5Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage5Buy3
		const clothingcatalogPage5Buy3 = this.add.image(279, 154, "clothingcatalog", "clothingcatalog/page5Buy3");
		clothingcatalogPage5Buy3.setOrigin(0, 0);

		// clothingcatalogPage5Buy3Button
		const clothingcatalogPage5Buy3Button = this.add.zone(279, 154, 373, 125);
		clothingcatalogPage5Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage5Buy4
		const clothingcatalogPage5Buy4 = this.add.image(346, 308, "clothingcatalog", "clothingcatalog/page5Buy4");
		clothingcatalogPage5Buy4.setOrigin(0, 0);

		// clothingcatalogPage5Buy4Button
		const clothingcatalogPage5Buy4Button = this.add.zone(346, 308, 336, 117);
		clothingcatalogPage5Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage5Buy5
		const clothingcatalogPage5Buy5 = this.add.image(952, 265, "clothingcatalog", "clothingcatalog/page5Buy5");
		clothingcatalogPage5Buy5.setOrigin(0, 0);

		// clothingcatalogPage5Buy5Button
		const clothingcatalogPage5Buy5Button = this.add.zone(952, 265, 328, 162);
		clothingcatalogPage5Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage5Buy6
		const clothingcatalogPage5Buy6 = this.add.image(848, 65, "clothingcatalog", "clothingcatalog/page5Buy6");
		clothingcatalogPage5Buy6.setOrigin(0, 0);

		// clothingcatalogPage5Buy6Button
		const clothingcatalogPage5Buy6Button = this.add.zone(848, 65, 281, 176);
		clothingcatalogPage5Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage5Buy7
		const clothingcatalogPage5Buy7 = this.add.image(850, 486, "clothingcatalog", "clothingcatalog/page5Buy7");
		clothingcatalogPage5Buy7.setOrigin(0, 0);

		// clothingcatalogPage5Buy7Button
		const clothingcatalogPage5Buy7Button = this.add.zone(850, 486, 322, 216);
		clothingcatalogPage5Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage5Art2
		const clothingcatalogPage5Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page5Art2");
		clothingcatalogPage5Art2.setOrigin(0, 0);

		// clothingcatalogPage5Previous
		const clothingcatalogPage5Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page5Previous");
		clothingcatalogPage5Previous.setOrigin(0, 0);

		// clothingcatalogPage5PreviousButton
		const clothingcatalogPage5PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage5PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage5Next
		const clothingcatalogPage5Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page5Next");
		clothingcatalogPage5Next.setOrigin(0, 0);

		// clothingcatalogPage5NextButton
		const clothingcatalogPage5NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage5NextButton.setOrigin(0, 0);

		// clothingcatalogPage5Coins
		const clothingcatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage5Close
		const clothingcatalogPage5Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page5Close");
		clothingcatalogPage5Close.setOrigin(0, 0);

		// clothingcatalogPage5CloseButton
		const clothingcatalogPage5CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage5CloseButton.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame1
		const clothingcatalogPage5SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage5SecretClipFrame2Light11Button
		const clothingcatalogPage5SecretClipFrame2Light11Button = this.add.zone(524, 261, 410, 387);
		clothingcatalogPage5SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2Art1
		const clothingcatalogPage5SecretClipFrame2Art1 = this.add.image(516, 255, "clothingcatalog", "clothingcatalog/page5SecretClipFrame2Art1");
		clothingcatalogPage5SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2Buy
		const clothingcatalogPage5SecretClipFrame2Buy = this.add.image(749, 425, "clothingcatalog", "clothingcatalog/page5SecretClipFrame2Buy");
		clothingcatalogPage5SecretClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2BuyButton
		const clothingcatalogPage5SecretClipFrame2BuyButton = this.add.zone(749, 425, 151, 85);
		clothingcatalogPage5SecretClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2Art2
		const clothingcatalogPage5SecretClipFrame2Art2 = this.add.image(559, 297, "clothingcatalog", "clothingcatalog/page5SecretClipFrame2Art2");
		clothingcatalogPage5SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2Light12
		const clothingcatalogPage5SecretClipFrame2Light12 = this.add.image(793, 586, "clothingcatalog", "clothingcatalog/page5SecretClipFrame2Light12");
		clothingcatalogPage5SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2Light12Button
		const clothingcatalogPage5SecretClipFrame2Light12Button = this.add.zone(788, 582, 140, 43);
		clothingcatalogPage5SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage5SecretClipFrame2
		const clothingcatalogPage5SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage5SecretClipFrame2Light11Button,
			clothingcatalogPage5SecretClipFrame2Art1,
			clothingcatalogPage5SecretClipFrame2Buy,
			clothingcatalogPage5SecretClipFrame2BuyButton,
			clothingcatalogPage5SecretClipFrame2Art2,
			clothingcatalogPage5SecretClipFrame2Light12,
			clothingcatalogPage5SecretClipFrame2Light12Button
		]);

		// clothingcatalogPage5SecretButton
		const clothingcatalogPage5SecretButton = this.add.zone(637, 46, 39, 92);
		clothingcatalogPage5SecretButton.setOrigin(0, 0);

		// clothingcatalogPage5
		const clothingcatalogPage5 = this.add.container(0, 0, [
			clothingcatalogPage5Art1,
			clothingcatalogPage5Buy1,
			clothingcatalogPage5Buy1Button,
			clothingcatalogPage5Buy2,
			clothingcatalogPage5Buy2Button,
			clothingcatalogPage5Buy3,
			clothingcatalogPage5Buy3Button,
			clothingcatalogPage5Buy4,
			clothingcatalogPage5Buy4Button,
			clothingcatalogPage5Buy5,
			clothingcatalogPage5Buy5Button,
			clothingcatalogPage5Buy6,
			clothingcatalogPage5Buy6Button,
			clothingcatalogPage5Buy7,
			clothingcatalogPage5Buy7Button,
			clothingcatalogPage5Art2,
			clothingcatalogPage5Previous,
			clothingcatalogPage5PreviousButton,
			clothingcatalogPage5Next,
			clothingcatalogPage5NextButton,
			clothingcatalogPage5Coins,
			clothingcatalogPage5Close,
			clothingcatalogPage5CloseButton,
			clothingcatalogPage5SecretClipFrame1,
			clothingcatalogPage5SecretClipFrame2,
			clothingcatalogPage5SecretButton
		]);
		clothingcatalogPage5.visible = false;

		// clothingcatalogPage6Art1
		const clothingcatalogPage6Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page6Art1");
		clothingcatalogPage6Art1.setOrigin(0, 0);

		// clothingcatalogPage6Buy1
		const clothingcatalogPage6Buy1 = this.add.image(288, 221, "clothingcatalog", "clothingcatalog/page6Buy1");
		clothingcatalogPage6Buy1.setOrigin(0, 0);

		// clothingcatalogPage6Buy1Button
		const clothingcatalogPage6Buy1Button = this.add.zone(288, 221, 369, 127);
		clothingcatalogPage6Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage6Buy2
		const clothingcatalogPage6Buy2 = this.add.image(803, 125, "clothingcatalog", "clothingcatalog/page6Buy2");
		clothingcatalogPage6Buy2.setOrigin(0, 0);

		// clothingcatalogPage6Buy2Button
		const clothingcatalogPage6Buy2Button = this.add.zone(803, 125, 352, 159);
		clothingcatalogPage6Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage6Buy3
		const clothingcatalogPage6Buy3 = this.add.image(425, 520, "clothingcatalog", "clothingcatalog/page6Buy3");
		clothingcatalogPage6Buy3.setOrigin(0, 0);

		// clothingcatalogPage6Buy3Button
		const clothingcatalogPage6Buy3Button = this.add.zone(425, 520, 337, 117);
		clothingcatalogPage6Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage6Buy4
		const clothingcatalogPage6Buy4 = this.add.image(966, 329, "clothingcatalog", "clothingcatalog/page6Buy4");
		clothingcatalogPage6Buy4.setOrigin(0, 0);

		// clothingcatalogPage6Buy4Button
		const clothingcatalogPage6Buy4Button = this.add.zone(966, 329, 328, 162);
		clothingcatalogPage6Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage6Buy5
		const clothingcatalogPage6Buy5 = this.add.image(817, 413, "clothingcatalog", "clothingcatalog/page6Buy5");
		clothingcatalogPage6Buy5.setOrigin(0, 0);

		// clothingcatalogPage6Buy5Button
		const clothingcatalogPage6Buy5Button = this.add.zone(817, 413, 303, 214);
		clothingcatalogPage6Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage6Buy6
		const clothingcatalogPage6Buy6 = this.add.image(936, 577, "clothingcatalog", "clothingcatalog/page6Buy6");
		clothingcatalogPage6Buy6.setOrigin(0, 0);

		// clothingcatalogPage6Buy6Button
		const clothingcatalogPage6Buy6Button = this.add.zone(936, 577, 227, 183);
		clothingcatalogPage6Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage6Art2
		const clothingcatalogPage6Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page6Art2");
		clothingcatalogPage6Art2.setOrigin(0, 0);

		// clothingcatalogPage6Previous
		const clothingcatalogPage6Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page6Previous");
		clothingcatalogPage6Previous.setOrigin(0, 0);

		// clothingcatalogPage6PreviousButton
		const clothingcatalogPage6PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage6PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage6Next
		const clothingcatalogPage6Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page6Next");
		clothingcatalogPage6Next.setOrigin(0, 0);

		// clothingcatalogPage6NextButton
		const clothingcatalogPage6NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage6NextButton.setOrigin(0, 0);

		// clothingcatalogPage6Coins
		const clothingcatalogPage6Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage6Close
		const clothingcatalogPage6Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page6Close");
		clothingcatalogPage6Close.setOrigin(0, 0);

		// clothingcatalogPage6CloseButton
		const clothingcatalogPage6CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage6CloseButton.setOrigin(0, 0);

		// clothingcatalogPage6
		const clothingcatalogPage6 = this.add.container(0, 0, [
			clothingcatalogPage6Art1,
			clothingcatalogPage6Buy1,
			clothingcatalogPage6Buy1Button,
			clothingcatalogPage6Buy2,
			clothingcatalogPage6Buy2Button,
			clothingcatalogPage6Buy3,
			clothingcatalogPage6Buy3Button,
			clothingcatalogPage6Buy4,
			clothingcatalogPage6Buy4Button,
			clothingcatalogPage6Buy5,
			clothingcatalogPage6Buy5Button,
			clothingcatalogPage6Buy6,
			clothingcatalogPage6Buy6Button,
			clothingcatalogPage6Art2,
			clothingcatalogPage6Previous,
			clothingcatalogPage6PreviousButton,
			clothingcatalogPage6Next,
			clothingcatalogPage6NextButton,
			clothingcatalogPage6Coins,
			clothingcatalogPage6Close,
			clothingcatalogPage6CloseButton
		]);
		clothingcatalogPage6.visible = false;

		// clothingcatalogPage7Art1
		const clothingcatalogPage7Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page7Art1");
		clothingcatalogPage7Art1.setOrigin(0, 0);

		// clothingcatalogPage7Buy1
		const clothingcatalogPage7Buy1 = this.add.image(207, 465, "clothingcatalog", "clothingcatalog/page7Buy1");
		clothingcatalogPage7Buy1.setOrigin(0, 0);

		// clothingcatalogPage7Buy1Button
		const clothingcatalogPage7Buy1Button = this.add.zone(207, 465, 283, 177);
		clothingcatalogPage7Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy2
		const clothingcatalogPage7Buy2 = this.add.image(253, 133, "clothingcatalog", "clothingcatalog/page7Buy2");
		clothingcatalogPage7Buy2.setOrigin(0, 0);

		// clothingcatalogPage7Buy2Button
		const clothingcatalogPage7Buy2Button = this.add.zone(253, 133, 224, 163);
		clothingcatalogPage7Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy3
		const clothingcatalogPage7Buy3 = this.add.image(225, 203, "clothingcatalog", "clothingcatalog/page7Buy3");
		clothingcatalogPage7Buy3.setOrigin(0, 0);

		// clothingcatalogPage7Buy3Button
		const clothingcatalogPage7Buy3Button = this.add.zone(225, 203, 305, 128);
		clothingcatalogPage7Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy4
		const clothingcatalogPage7Buy4 = this.add.image(206, 352, "clothingcatalog", "clothingcatalog/page7Buy4");
		clothingcatalogPage7Buy4.setOrigin(0, 0);

		// clothingcatalogPage7Buy4Button
		const clothingcatalogPage7Buy4Button = this.add.zone(206, 352, 331, 128);
		clothingcatalogPage7Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy5
		const clothingcatalogPage7Buy5 = this.add.image(641, 355, "clothingcatalog", "clothingcatalog/page7Buy5");
		clothingcatalogPage7Buy5.setOrigin(0, 0);

		// clothingcatalogPage7Buy5Button
		const clothingcatalogPage7Buy5Button = this.add.zone(641, 355, 301, 225);
		clothingcatalogPage7Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy6
		const clothingcatalogPage7Buy6 = this.add.image(979, 225, "clothingcatalog", "clothingcatalog/page7Buy6");
		clothingcatalogPage7Buy6.setOrigin(0, 0);

		// clothingcatalogPage7Buy6Button
		const clothingcatalogPage7Buy6Button = this.add.zone(979, 225, 275, 203);
		clothingcatalogPage7Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy7
		const clothingcatalogPage7Buy7 = this.add.image(876, 368, "clothingcatalog", "clothingcatalog/page7Buy7");
		clothingcatalogPage7Buy7.setOrigin(0, 0);

		// clothingcatalogPage7Buy7Button
		const clothingcatalogPage7Buy7Button = this.add.zone(876, 368, 236, 219);
		clothingcatalogPage7Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy8
		const clothingcatalogPage7Buy8 = this.add.image(860, 560, "clothingcatalog", "clothingcatalog/page7Buy8");
		clothingcatalogPage7Buy8.setOrigin(0, 0);

		// clothingcatalogPage7Buy8Button
		const clothingcatalogPage7Buy8Button = this.add.zone(860, 560, 421, 206);
		clothingcatalogPage7Buy8Button.setOrigin(0, 0);

		// clothingcatalogPage7Buy9
		const clothingcatalogPage7Buy9 = this.add.image(779, 170, "clothingcatalog", "clothingcatalog/page7Buy9");
		clothingcatalogPage7Buy9.setOrigin(0, 0);

		// clothingcatalogPage7Buy9Button
		const clothingcatalogPage7Buy9Button = this.add.zone(779, 170, 212, 158);
		clothingcatalogPage7Buy9Button.setOrigin(0, 0);

		// clothingcatalogPage7Art2
		const clothingcatalogPage7Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page7Art2");
		clothingcatalogPage7Art2.setOrigin(0, 0);

		// clothingcatalogPage7Previous
		const clothingcatalogPage7Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page7Previous");
		clothingcatalogPage7Previous.setOrigin(0, 0);

		// clothingcatalogPage7PreviousButton
		const clothingcatalogPage7PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage7PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage7Next
		const clothingcatalogPage7Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page7Next");
		clothingcatalogPage7Next.setOrigin(0, 0);

		// clothingcatalogPage7NextButton
		const clothingcatalogPage7NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage7NextButton.setOrigin(0, 0);

		// clothingcatalogPage7Coins
		const clothingcatalogPage7Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage7Close
		const clothingcatalogPage7Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page7Close");
		clothingcatalogPage7Close.setOrigin(0, 0);

		// clothingcatalogPage7CloseButton
		const clothingcatalogPage7CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage7CloseButton.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame1
		const clothingcatalogPage7SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage7SecretClipFrame2Light11Button
		const clothingcatalogPage7SecretClipFrame2Light11Button = this.add.zone(526, 232, 410, 387);
		clothingcatalogPage7SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2Art1
		const clothingcatalogPage7SecretClipFrame2Art1 = this.add.image(518, 226, "clothingcatalog", "clothingcatalog/page7SecretClipFrame2Art1");
		clothingcatalogPage7SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2Buy
		const clothingcatalogPage7SecretClipFrame2Buy = this.add.image(771, 461, "clothingcatalog", "clothingcatalog/page7SecretClipFrame2Buy");
		clothingcatalogPage7SecretClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2BuyButton
		const clothingcatalogPage7SecretClipFrame2BuyButton = this.add.zone(771, 461, 151, 85);
		clothingcatalogPage7SecretClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2Art2
		const clothingcatalogPage7SecretClipFrame2Art2 = this.add.image(562, 256, "clothingcatalog", "clothingcatalog/page7SecretClipFrame2Art2");
		clothingcatalogPage7SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2Light12
		const clothingcatalogPage7SecretClipFrame2Light12 = this.add.image(794, 557, "clothingcatalog", "clothingcatalog/page7SecretClipFrame2Light12");
		clothingcatalogPage7SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2Light12Button
		const clothingcatalogPage7SecretClipFrame2Light12Button = this.add.zone(789, 553, 140, 43);
		clothingcatalogPage7SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage7SecretClipFrame2
		const clothingcatalogPage7SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage7SecretClipFrame2Light11Button,
			clothingcatalogPage7SecretClipFrame2Art1,
			clothingcatalogPage7SecretClipFrame2Buy,
			clothingcatalogPage7SecretClipFrame2BuyButton,
			clothingcatalogPage7SecretClipFrame2Art2,
			clothingcatalogPage7SecretClipFrame2Light12,
			clothingcatalogPage7SecretClipFrame2Light12Button
		]);

		// clothingcatalogPage7Secret1Button
		const clothingcatalogPage7Secret1Button = this.add.zone(1207, 174, 21, 32);
		clothingcatalogPage7Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage7Secret2Button
		const clothingcatalogPage7Secret2Button = this.add.zone(991, 172, 21, 32);
		clothingcatalogPage7Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame1
		const clothingcatalogPage7Secret1ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2Light11Button
		const clothingcatalogPage7Secret1ClipFrame2Light11Button = this.add.zone(550, 186, 410, 459);
		clothingcatalogPage7Secret1ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2Art1
		const clothingcatalogPage7Secret1ClipFrame2Art1 = this.add.image(541, 180, "clothingcatalog", "clothingcatalog/page7Secret1ClipFrame2Art1");
		clothingcatalogPage7Secret1ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2Buy
		const clothingcatalogPage7Secret1ClipFrame2Buy = this.add.image(810, 500, "clothingcatalog", "clothingcatalog/page7Secret1ClipFrame2Buy");
		clothingcatalogPage7Secret1ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2BuyButton
		const clothingcatalogPage7Secret1ClipFrame2BuyButton = this.add.zone(810, 500, 130, 73);
		clothingcatalogPage7Secret1ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2Art2
		const clothingcatalogPage7Secret1ClipFrame2Art2 = this.add.image(604, 204, "clothingcatalog", "clothingcatalog/page7Secret1ClipFrame2Art2");
		clothingcatalogPage7Secret1ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2Light12
		const clothingcatalogPage7Secret1ClipFrame2Light12 = this.add.image(818, 586, "clothingcatalog", "clothingcatalog/page7Secret1ClipFrame2Light12");
		clothingcatalogPage7Secret1ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2Light12Button
		const clothingcatalogPage7Secret1ClipFrame2Light12Button = this.add.zone(813, 582, 140, 43);
		clothingcatalogPage7Secret1ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage7Secret1ClipFrame2
		const clothingcatalogPage7Secret1ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage7Secret1ClipFrame2Light11Button,
			clothingcatalogPage7Secret1ClipFrame2Art1,
			clothingcatalogPage7Secret1ClipFrame2Buy,
			clothingcatalogPage7Secret1ClipFrame2BuyButton,
			clothingcatalogPage7Secret1ClipFrame2Art2,
			clothingcatalogPage7Secret1ClipFrame2Light12,
			clothingcatalogPage7Secret1ClipFrame2Light12Button
		]);

		// clothingcatalogPage7Secret3Button
		const clothingcatalogPage7Secret3Button = this.add.zone(778, 68, 51, 58);
		clothingcatalogPage7Secret3Button.setOrigin(0, 0);

		// clothingcatalogPage7
		const clothingcatalogPage7 = this.add.container(0, 0, [
			clothingcatalogPage7Art1,
			clothingcatalogPage7Buy1,
			clothingcatalogPage7Buy1Button,
			clothingcatalogPage7Buy2,
			clothingcatalogPage7Buy2Button,
			clothingcatalogPage7Buy3,
			clothingcatalogPage7Buy3Button,
			clothingcatalogPage7Buy4,
			clothingcatalogPage7Buy4Button,
			clothingcatalogPage7Buy5,
			clothingcatalogPage7Buy5Button,
			clothingcatalogPage7Buy6,
			clothingcatalogPage7Buy6Button,
			clothingcatalogPage7Buy7,
			clothingcatalogPage7Buy7Button,
			clothingcatalogPage7Buy8,
			clothingcatalogPage7Buy8Button,
			clothingcatalogPage7Buy9,
			clothingcatalogPage7Buy9Button,
			clothingcatalogPage7Art2,
			clothingcatalogPage7Previous,
			clothingcatalogPage7PreviousButton,
			clothingcatalogPage7Next,
			clothingcatalogPage7NextButton,
			clothingcatalogPage7Coins,
			clothingcatalogPage7Close,
			clothingcatalogPage7CloseButton,
			clothingcatalogPage7SecretClipFrame1,
			clothingcatalogPage7SecretClipFrame2,
			clothingcatalogPage7Secret1Button,
			clothingcatalogPage7Secret2Button,
			clothingcatalogPage7Secret1ClipFrame1,
			clothingcatalogPage7Secret1ClipFrame2,
			clothingcatalogPage7Secret3Button
		]);
		clothingcatalogPage7.visible = false;

		// clothingcatalogPage8Art1
		const clothingcatalogPage8Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page8Art1");
		clothingcatalogPage8Art1.setOrigin(0, 0);

		// clothingcatalogPage8Buy1
		const clothingcatalogPage8Buy1 = this.add.image(972, 271, "clothingcatalog", "clothingcatalog/page8Buy1");
		clothingcatalogPage8Buy1.setOrigin(0, 0);

		// clothingcatalogPage8Buy1Button
		const clothingcatalogPage8Buy1Button = this.add.zone(972, 271, 336, 215);
		clothingcatalogPage8Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage8Buy2
		const clothingcatalogPage8Buy2 = this.add.image(447, 201, "clothingcatalog", "clothingcatalog/page8Buy2");
		clothingcatalogPage8Buy2.setOrigin(0, 0);

		// clothingcatalogPage8Buy2Button
		const clothingcatalogPage8Buy2Button = this.add.zone(447, 201, 274, 218);
		clothingcatalogPage8Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage8Buy3
		const clothingcatalogPage8Buy3 = this.add.image(397, 59, "clothingcatalog", "clothingcatalog/page8Buy3");
		clothingcatalogPage8Buy3.setOrigin(0, 0);

		// clothingcatalogPage8Buy3Button
		const clothingcatalogPage8Buy3Button = this.add.zone(397, 59, 297, 166);
		clothingcatalogPage8Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage8Buy4
		const clothingcatalogPage8Buy4 = this.add.image(206, 227, "clothingcatalog", "clothingcatalog/page8Buy4");
		clothingcatalogPage8Buy4.setOrigin(0, 0);

		// clothingcatalogPage8Buy4Button
		const clothingcatalogPage8Buy4Button = this.add.zone(206, 227, 307, 180);
		clothingcatalogPage8Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage8Buy5
		const clothingcatalogPage8Buy5 = this.add.image(222, 420, "clothingcatalog", "clothingcatalog/page8Buy5");
		clothingcatalogPage8Buy5.setOrigin(0, 0);

		// clothingcatalogPage8Buy5Button
		const clothingcatalogPage8Buy5Button = this.add.zone(222, 420, 324, 233);
		clothingcatalogPage8Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage8Art2
		const clothingcatalogPage8Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page8Art2");
		clothingcatalogPage8Art2.setOrigin(0, 0);

		// clothingcatalogPage8Previous
		const clothingcatalogPage8Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page8Previous");
		clothingcatalogPage8Previous.setOrigin(0, 0);

		// clothingcatalogPage8PreviousButton
		const clothingcatalogPage8PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage8PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage8Next
		const clothingcatalogPage8Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page8Next");
		clothingcatalogPage8Next.setOrigin(0, 0);

		// clothingcatalogPage8NextButton
		const clothingcatalogPage8NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage8NextButton.setOrigin(0, 0);

		// clothingcatalogPage8Coins
		const clothingcatalogPage8Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage8Close
		const clothingcatalogPage8Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page8Close");
		clothingcatalogPage8Close.setOrigin(0, 0);

		// clothingcatalogPage8CloseButton
		const clothingcatalogPage8CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage8CloseButton.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame1
		const clothingcatalogPage8SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage8SecretClipFrame2Light11Button
		const clothingcatalogPage8SecretClipFrame2Light11Button = this.add.zone(488, 92, 510, 683);
		clothingcatalogPage8SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Art1
		const clothingcatalogPage8SecretClipFrame2Art1 = this.add.image(478, 93, "clothingcatalog", "clothingcatalog/page8SecretClipFrame2Art1");
		clothingcatalogPage8SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Light12
		const clothingcatalogPage8SecretClipFrame2Light12 = this.add.image(506, 724, "clothingcatalog", "clothingcatalog/page8SecretClipFrame2Light12");
		clothingcatalogPage8SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Light12Button
		const clothingcatalogPage8SecretClipFrame2Light12Button = this.add.zone(501, 720, 140, 43);
		clothingcatalogPage8SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Art2
		const clothingcatalogPage8SecretClipFrame2Art2 = this.add.image(517, 141, "clothingcatalog", "clothingcatalog/page8SecretClipFrame2Art2");
		clothingcatalogPage8SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Buy1
		const clothingcatalogPage8SecretClipFrame2Buy1 = this.add.image(599, 335, "clothingcatalog", "clothingcatalog/page8SecretClipFrame2Buy1");
		clothingcatalogPage8SecretClipFrame2Buy1.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Buy1Button
		const clothingcatalogPage8SecretClipFrame2Buy1Button = this.add.zone(599, 335, 337, 169);
		clothingcatalogPage8SecretClipFrame2Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Buy2
		const clothingcatalogPage8SecretClipFrame2Buy2 = this.add.image(591, 147, "clothingcatalog", "clothingcatalog/page8SecretClipFrame2Buy2");
		clothingcatalogPage8SecretClipFrame2Buy2.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2Buy2Button
		const clothingcatalogPage8SecretClipFrame2Buy2Button = this.add.zone(591, 147, 289, 169);
		clothingcatalogPage8SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage8SecretClipFrame2
		const clothingcatalogPage8SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage8SecretClipFrame2Light11Button,
			clothingcatalogPage8SecretClipFrame2Art1,
			clothingcatalogPage8SecretClipFrame2Light12,
			clothingcatalogPage8SecretClipFrame2Light12Button,
			clothingcatalogPage8SecretClipFrame2Art2,
			clothingcatalogPage8SecretClipFrame2Buy1,
			clothingcatalogPage8SecretClipFrame2Buy1Button,
			clothingcatalogPage8SecretClipFrame2Buy2,
			clothingcatalogPage8SecretClipFrame2Buy2Button
		]);

		// clothingcatalogPage8Secret1Button
		const clothingcatalogPage8Secret1Button = this.add.zone(823, 356, 114, 86);
		clothingcatalogPage8Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame1
		const clothingcatalogPage8Secret1ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2Light11Button
		const clothingcatalogPage8Secret1ClipFrame2Light11Button = this.add.zone(551, 175, 409, 459);
		clothingcatalogPage8Secret1ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2Art1
		const clothingcatalogPage8Secret1ClipFrame2Art1 = this.add.image(542, 169, "clothingcatalog", "clothingcatalog/page8Secret1ClipFrame2Art1");
		clothingcatalogPage8Secret1ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2Buy
		const clothingcatalogPage8Secret1ClipFrame2Buy = this.add.image(819, 498, "clothingcatalog", "clothingcatalog/page8Secret1ClipFrame2Buy");
		clothingcatalogPage8Secret1ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2BuyButton
		const clothingcatalogPage8Secret1ClipFrame2BuyButton = this.add.zone(819, 498, 130, 73);
		clothingcatalogPage8Secret1ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2Art2
		const clothingcatalogPage8Secret1ClipFrame2Art2 = this.add.image(560, 183, "clothingcatalog", "clothingcatalog/page8Secret1ClipFrame2Art2");
		clothingcatalogPage8Secret1ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2Light12
		const clothingcatalogPage8Secret1ClipFrame2Light12 = this.add.image(819, 575, "clothingcatalog", "clothingcatalog/page8Secret1ClipFrame2Light12");
		clothingcatalogPage8Secret1ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2Light12Button
		const clothingcatalogPage8Secret1ClipFrame2Light12Button = this.add.zone(814, 571, 140, 43);
		clothingcatalogPage8Secret1ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage8Secret1ClipFrame2
		const clothingcatalogPage8Secret1ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage8Secret1ClipFrame2Light11Button,
			clothingcatalogPage8Secret1ClipFrame2Art1,
			clothingcatalogPage8Secret1ClipFrame2Buy,
			clothingcatalogPage8Secret1ClipFrame2BuyButton,
			clothingcatalogPage8Secret1ClipFrame2Art2,
			clothingcatalogPage8Secret1ClipFrame2Light12,
			clothingcatalogPage8Secret1ClipFrame2Light12Button
		]);

		// clothingcatalogPage8Secret2Button
		const clothingcatalogPage8Secret2Button = this.add.zone(1198, 503, 117, 122);
		clothingcatalogPage8Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage8
		const clothingcatalogPage8 = this.add.container(0, 0, [
			clothingcatalogPage8Art1,
			clothingcatalogPage8Buy1,
			clothingcatalogPage8Buy1Button,
			clothingcatalogPage8Buy2,
			clothingcatalogPage8Buy2Button,
			clothingcatalogPage8Buy3,
			clothingcatalogPage8Buy3Button,
			clothingcatalogPage8Buy4,
			clothingcatalogPage8Buy4Button,
			clothingcatalogPage8Buy5,
			clothingcatalogPage8Buy5Button,
			clothingcatalogPage8Art2,
			clothingcatalogPage8Previous,
			clothingcatalogPage8PreviousButton,
			clothingcatalogPage8Next,
			clothingcatalogPage8NextButton,
			clothingcatalogPage8Coins,
			clothingcatalogPage8Close,
			clothingcatalogPage8CloseButton,
			clothingcatalogPage8SecretClipFrame1,
			clothingcatalogPage8SecretClipFrame2,
			clothingcatalogPage8Secret1Button,
			clothingcatalogPage8Secret1ClipFrame1,
			clothingcatalogPage8Secret1ClipFrame2,
			clothingcatalogPage8Secret2Button
		]);
		clothingcatalogPage8.visible = false;

		// clothingcatalogPage9Art1
		const clothingcatalogPage9Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page9Art1");
		clothingcatalogPage9Art1.setOrigin(0, 0);

		// clothingcatalogPage9Buy1
		const clothingcatalogPage9Buy1 = this.add.image(241, 282, "clothingcatalog", "clothingcatalog/page9Buy1");
		clothingcatalogPage9Buy1.setOrigin(0, 0);

		// clothingcatalogPage9Buy1Button
		const clothingcatalogPage9Buy1Button = this.add.zone(241, 282, 326, 157);
		clothingcatalogPage9Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage9Buy2
		const clothingcatalogPage9Buy2 = this.add.image(904, 188, "clothingcatalog", "clothingcatalog/page9Buy2");
		clothingcatalogPage9Buy2.setOrigin(0, 0);

		// clothingcatalogPage9Buy2Button
		const clothingcatalogPage9Buy2Button = this.add.zone(904, 188, 303, 285);
		clothingcatalogPage9Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage9Art2
		const clothingcatalogPage9Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page9Art2");
		clothingcatalogPage9Art2.setOrigin(0, 0);

		// clothingcatalogPage9Previous
		const clothingcatalogPage9Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page9Previous");
		clothingcatalogPage9Previous.setOrigin(0, 0);

		// clothingcatalogPage9PreviousButton
		const clothingcatalogPage9PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage9PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage9Next
		const clothingcatalogPage9Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page9Next");
		clothingcatalogPage9Next.setOrigin(0, 0);

		// clothingcatalogPage9NextButton
		const clothingcatalogPage9NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage9NextButton.setOrigin(0, 0);

		// clothingcatalogPage9Coins
		const clothingcatalogPage9Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage9Close
		const clothingcatalogPage9Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page9Close");
		clothingcatalogPage9Close.setOrigin(0, 0);

		// clothingcatalogPage9CloseButton
		const clothingcatalogPage9CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage9CloseButton.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame1
		const clothingcatalogPage9SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage9SecretClipFrame2Light11Button
		const clothingcatalogPage9SecretClipFrame2Light11Button = this.add.zone(524, 171, 410, 387);
		clothingcatalogPage9SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2Art1
		const clothingcatalogPage9SecretClipFrame2Art1 = this.add.image(516, 165, "clothingcatalog", "clothingcatalog/page9SecretClipFrame2Art1");
		clothingcatalogPage9SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2Buy
		const clothingcatalogPage9SecretClipFrame2Buy = this.add.image(769, 400, "clothingcatalog", "clothingcatalog/page9SecretClipFrame2Buy");
		clothingcatalogPage9SecretClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2BuyButton
		const clothingcatalogPage9SecretClipFrame2BuyButton = this.add.zone(769, 400, 152, 85);
		clothingcatalogPage9SecretClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2Art2
		const clothingcatalogPage9SecretClipFrame2Art2 = this.add.image(532, 190, "clothingcatalog", "clothingcatalog/page9SecretClipFrame2Art2");
		clothingcatalogPage9SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2Light12
		const clothingcatalogPage9SecretClipFrame2Light12 = this.add.image(793, 496, "clothingcatalog", "clothingcatalog/page9SecretClipFrame2Light12");
		clothingcatalogPage9SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2Light12Button
		const clothingcatalogPage9SecretClipFrame2Light12Button = this.add.zone(788, 492, 140, 43);
		clothingcatalogPage9SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage9SecretClipFrame2
		const clothingcatalogPage9SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage9SecretClipFrame2Light11Button,
			clothingcatalogPage9SecretClipFrame2Art1,
			clothingcatalogPage9SecretClipFrame2Buy,
			clothingcatalogPage9SecretClipFrame2BuyButton,
			clothingcatalogPage9SecretClipFrame2Art2,
			clothingcatalogPage9SecretClipFrame2Light12,
			clothingcatalogPage9SecretClipFrame2Light12Button
		]);

		// clothingcatalogPage9Secret1Button
		const clothingcatalogPage9Secret1Button = this.add.zone(1198, 58, 50, 42);
		clothingcatalogPage9Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret2Button
		const clothingcatalogPage9Secret2Button = this.add.zone(408, 106, 31, 36);
		clothingcatalogPage9Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret3Button
		const clothingcatalogPage9Secret3Button = this.add.zone(225, 163, 31, 36);
		clothingcatalogPage9Secret3Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame1
		const clothingcatalogPage9Secret2ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2Light11Button
		const clothingcatalogPage9Secret2ClipFrame2Light11Button = this.add.zone(550, 185, 410, 459);
		clothingcatalogPage9Secret2ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2Art1
		const clothingcatalogPage9Secret2ClipFrame2Art1 = this.add.image(541, 178, "clothingcatalog", "clothingcatalog/page9Secret2ClipFrame2Art1");
		clothingcatalogPage9Secret2ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2Buy
		const clothingcatalogPage9Secret2ClipFrame2Buy = this.add.image(810, 498, "clothingcatalog", "clothingcatalog/page9Secret2ClipFrame2Buy");
		clothingcatalogPage9Secret2ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2BuyButton
		const clothingcatalogPage9Secret2ClipFrame2BuyButton = this.add.zone(810, 498, 130, 73);
		clothingcatalogPage9Secret2ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2Art2
		const clothingcatalogPage9Secret2ClipFrame2Art2 = this.add.image(570, 213, "clothingcatalog", "clothingcatalog/page9Secret2ClipFrame2Art2");
		clothingcatalogPage9Secret2ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2Light12
		const clothingcatalogPage9Secret2ClipFrame2Light12 = this.add.image(818, 584, "clothingcatalog", "clothingcatalog/page9Secret2ClipFrame2Light12");
		clothingcatalogPage9Secret2ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2Light12Button
		const clothingcatalogPage9Secret2ClipFrame2Light12Button = this.add.zone(813, 580, 141, 43);
		clothingcatalogPage9Secret2ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret2ClipFrame2
		const clothingcatalogPage9Secret2ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage9Secret2ClipFrame2Light11Button,
			clothingcatalogPage9Secret2ClipFrame2Art1,
			clothingcatalogPage9Secret2ClipFrame2Buy,
			clothingcatalogPage9Secret2ClipFrame2BuyButton,
			clothingcatalogPage9Secret2ClipFrame2Art2,
			clothingcatalogPage9Secret2ClipFrame2Light12,
			clothingcatalogPage9Secret2ClipFrame2Light12Button
		]);

		// clothingcatalogPage9Secret1ClipFrame1
		const clothingcatalogPage9Secret1ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2Light11Button
		const clothingcatalogPage9Secret1ClipFrame2Light11Button = this.add.zone(550, 133, 410, 458);
		clothingcatalogPage9Secret1ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2Art1
		const clothingcatalogPage9Secret1ClipFrame2Art1 = this.add.image(541, 126, "clothingcatalog", "clothingcatalog/page9Secret1ClipFrame2Art1");
		clothingcatalogPage9Secret1ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2Buy
		const clothingcatalogPage9Secret1ClipFrame2Buy = this.add.image(810, 446, "clothingcatalog", "clothingcatalog/page9Secret1ClipFrame2Buy");
		clothingcatalogPage9Secret1ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2BuyButton
		const clothingcatalogPage9Secret1ClipFrame2BuyButton = this.add.zone(810, 446, 130, 73);
		clothingcatalogPage9Secret1ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2Art2
		const clothingcatalogPage9Secret1ClipFrame2Art2 = this.add.image(579, 153, "clothingcatalog", "clothingcatalog/page9Secret1ClipFrame2Art2");
		clothingcatalogPage9Secret1ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2Light12
		const clothingcatalogPage9Secret1ClipFrame2Light12 = this.add.image(818, 532, "clothingcatalog", "clothingcatalog/page9Secret1ClipFrame2Light12");
		clothingcatalogPage9Secret1ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2Light12Button
		const clothingcatalogPage9Secret1ClipFrame2Light12Button = this.add.zone(813, 528, 141, 43);
		clothingcatalogPage9Secret1ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage9Secret1ClipFrame2
		const clothingcatalogPage9Secret1ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage9Secret1ClipFrame2Light11Button,
			clothingcatalogPage9Secret1ClipFrame2Art1,
			clothingcatalogPage9Secret1ClipFrame2Buy,
			clothingcatalogPage9Secret1ClipFrame2BuyButton,
			clothingcatalogPage9Secret1ClipFrame2Art2,
			clothingcatalogPage9Secret1ClipFrame2Light12,
			clothingcatalogPage9Secret1ClipFrame2Light12Button
		]);

		// clothingcatalogPage9
		const clothingcatalogPage9 = this.add.container(0, 0, [
			clothingcatalogPage9Art1,
			clothingcatalogPage9Buy1,
			clothingcatalogPage9Buy1Button,
			clothingcatalogPage9Buy2,
			clothingcatalogPage9Buy2Button,
			clothingcatalogPage9Art2,
			clothingcatalogPage9Previous,
			clothingcatalogPage9PreviousButton,
			clothingcatalogPage9Next,
			clothingcatalogPage9NextButton,
			clothingcatalogPage9Coins,
			clothingcatalogPage9Close,
			clothingcatalogPage9CloseButton,
			clothingcatalogPage9SecretClipFrame1,
			clothingcatalogPage9SecretClipFrame2,
			clothingcatalogPage9Secret1Button,
			clothingcatalogPage9Secret2Button,
			clothingcatalogPage9Secret3Button,
			clothingcatalogPage9Secret2ClipFrame1,
			clothingcatalogPage9Secret2ClipFrame2,
			clothingcatalogPage9Secret1ClipFrame1,
			clothingcatalogPage9Secret1ClipFrame2
		]);
		clothingcatalogPage9.visible = false;

		// clothingcatalogPage10Art1
		const clothingcatalogPage10Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page10Art1");
		clothingcatalogPage10Art1.setOrigin(0, 0);

		// clothingcatalogPage10Buy1
		const clothingcatalogPage10Buy1 = this.add.image(428, 113, "clothingcatalog", "clothingcatalog/page10Buy1");
		clothingcatalogPage10Buy1.setOrigin(0, 0);

		// clothingcatalogPage10Buy1Button
		const clothingcatalogPage10Buy1Button = this.add.zone(428, 113, 231, 147);
		clothingcatalogPage10Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage10Buy2
		const clothingcatalogPage10Buy2 = this.add.image(526, 322, "clothingcatalog", "clothingcatalog/page10Buy2");
		clothingcatalogPage10Buy2.setOrigin(0, 0);

		// clothingcatalogPage10Buy2Button
		const clothingcatalogPage10Buy2Button = this.add.zone(526, 322, 357, 273);
		clothingcatalogPage10Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage10Buy3
		const clothingcatalogPage10Buy3 = this.add.image(201, 299, "clothingcatalog", "clothingcatalog/page10Buy3");
		clothingcatalogPage10Buy3.setOrigin(0, 0);

		// clothingcatalogPage10Buy3Button
		const clothingcatalogPage10Buy3Button = this.add.zone(201, 299, 364, 251);
		clothingcatalogPage10Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage10Buy4
		const clothingcatalogPage10Buy4 = this.add.image(996, 161, "clothingcatalog", "clothingcatalog/page10Buy4");
		clothingcatalogPage10Buy4.setOrigin(0, 0);

		// clothingcatalogPage10Buy4Button
		const clothingcatalogPage10Buy4Button = this.add.zone(996, 161, 325, 135);
		clothingcatalogPage10Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage10Buy5
		const clothingcatalogPage10Buy5 = this.add.image(918, 410, "clothingcatalog", "clothingcatalog/page10Buy5");
		clothingcatalogPage10Buy5.setOrigin(0, 0);

		// clothingcatalogPage10Buy5Button
		const clothingcatalogPage10Buy5Button = this.add.zone(918, 410, 304, 148);
		clothingcatalogPage10Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage10Buy6
		const clothingcatalogPage10Buy6 = this.add.image(828, 651, "clothingcatalog", "clothingcatalog/page10Buy6");
		clothingcatalogPage10Buy6.setOrigin(0, 0);

		// clothingcatalogPage10Buy6Button
		const clothingcatalogPage10Buy6Button = this.add.zone(828, 651, 345, 116);
		clothingcatalogPage10Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage10Art2
		const clothingcatalogPage10Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page10Art2");
		clothingcatalogPage10Art2.setOrigin(0, 0);

		// clothingcatalogPage10Previous
		const clothingcatalogPage10Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page10Previous");
		clothingcatalogPage10Previous.setOrigin(0, 0);

		// clothingcatalogPage10PreviousButton
		const clothingcatalogPage10PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage10PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage10Next
		const clothingcatalogPage10Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page10Next");
		clothingcatalogPage10Next.setOrigin(0, 0);

		// clothingcatalogPage10NextButton
		const clothingcatalogPage10NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage10NextButton.setOrigin(0, 0);

		// clothingcatalogPage10Coins
		const clothingcatalogPage10Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage10Close
		const clothingcatalogPage10Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page10Close");
		clothingcatalogPage10Close.setOrigin(0, 0);

		// clothingcatalogPage10CloseButton
		const clothingcatalogPage10CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage10CloseButton.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame1
		const clothingcatalogPage10SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage10SecretClipFrame2Light11Button
		const clothingcatalogPage10SecretClipFrame2Light11Button = this.add.zone(510, 218, 490, 458);
		clothingcatalogPage10SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Art
		const clothingcatalogPage10SecretClipFrame2Art = this.add.image(500, 211, "clothingcatalog", "clothingcatalog/page10SecretClipFrame2Art");
		clothingcatalogPage10SecretClipFrame2Art.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Buy1
		const clothingcatalogPage10SecretClipFrame2Buy1 = this.add.image(633, 291, "clothingcatalog", "clothingcatalog/page10SecretClipFrame2Buy1");
		clothingcatalogPage10SecretClipFrame2Buy1.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Buy1Button
		const clothingcatalogPage10SecretClipFrame2Buy1Button = this.add.zone(633, 291, 304, 105);
		clothingcatalogPage10SecretClipFrame2Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Buy2
		const clothingcatalogPage10SecretClipFrame2Buy2 = this.add.image(547, 377, "clothingcatalog", "clothingcatalog/page10SecretClipFrame2Buy2");
		clothingcatalogPage10SecretClipFrame2Buy2.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Buy2Button
		const clothingcatalogPage10SecretClipFrame2Buy2Button = this.add.zone(547, 377, 308, 158);
		clothingcatalogPage10SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Light12
		const clothingcatalogPage10SecretClipFrame2Light12 = this.add.image(862, 617, "clothingcatalog", "clothingcatalog/page10SecretClipFrame2Light12");
		clothingcatalogPage10SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2Light12Button
		const clothingcatalogPage10SecretClipFrame2Light12Button = this.add.zone(857, 613, 140, 43);
		clothingcatalogPage10SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage10SecretClipFrame2
		const clothingcatalogPage10SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage10SecretClipFrame2Light11Button,
			clothingcatalogPage10SecretClipFrame2Art,
			clothingcatalogPage10SecretClipFrame2Buy1,
			clothingcatalogPage10SecretClipFrame2Buy1Button,
			clothingcatalogPage10SecretClipFrame2Buy2,
			clothingcatalogPage10SecretClipFrame2Buy2Button,
			clothingcatalogPage10SecretClipFrame2Light12,
			clothingcatalogPage10SecretClipFrame2Light12Button
		]);

		// clothingcatalogPage10Secret1Button
		const clothingcatalogPage10Secret1Button = this.add.zone(1236, 127, 50, 40);
		clothingcatalogPage10Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame1
		const clothingcatalogPage10Secret1ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2Light11Button
		const clothingcatalogPage10Secret1ClipFrame2Light11Button = this.add.zone(550, 179, 410, 459);
		clothingcatalogPage10Secret1ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2Art1
		const clothingcatalogPage10Secret1ClipFrame2Art1 = this.add.image(541, 173, "clothingcatalog", "clothingcatalog/page10Secret1ClipFrame2Art1");
		clothingcatalogPage10Secret1ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2Buy
		const clothingcatalogPage10Secret1ClipFrame2Buy = this.add.image(810, 493, "clothingcatalog", "clothingcatalog/page10Secret1ClipFrame2Buy");
		clothingcatalogPage10Secret1ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2BuyButton
		const clothingcatalogPage10Secret1ClipFrame2BuyButton = this.add.zone(810, 493, 130, 73);
		clothingcatalogPage10Secret1ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2Art2
		const clothingcatalogPage10Secret1ClipFrame2Art2 = this.add.image(578, 451, "clothingcatalog", "clothingcatalog/page10Secret1ClipFrame2Art2");
		clothingcatalogPage10Secret1ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2Light12
		const clothingcatalogPage10Secret1ClipFrame2Light12 = this.add.image(818, 579, "clothingcatalog", "clothingcatalog/page10Secret1ClipFrame2Light12");
		clothingcatalogPage10Secret1ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2Light12Button
		const clothingcatalogPage10Secret1ClipFrame2Light12Button = this.add.zone(813, 575, 140, 43);
		clothingcatalogPage10Secret1ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage10Secret1ClipFrame2
		const clothingcatalogPage10Secret1ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage10Secret1ClipFrame2Light11Button,
			clothingcatalogPage10Secret1ClipFrame2Art1,
			clothingcatalogPage10Secret1ClipFrame2Buy,
			clothingcatalogPage10Secret1ClipFrame2BuyButton,
			clothingcatalogPage10Secret1ClipFrame2Art2,
			clothingcatalogPage10Secret1ClipFrame2Light12,
			clothingcatalogPage10Secret1ClipFrame2Light12Button
		]);

		// clothingcatalogPage10Secret2Button
		const clothingcatalogPage10Secret2Button = this.add.zone(187, 116, 171, 101);
		clothingcatalogPage10Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage10
		const clothingcatalogPage10 = this.add.container(0, 0, [
			clothingcatalogPage10Art1,
			clothingcatalogPage10Buy1,
			clothingcatalogPage10Buy1Button,
			clothingcatalogPage10Buy2,
			clothingcatalogPage10Buy2Button,
			clothingcatalogPage10Buy3,
			clothingcatalogPage10Buy3Button,
			clothingcatalogPage10Buy4,
			clothingcatalogPage10Buy4Button,
			clothingcatalogPage10Buy5,
			clothingcatalogPage10Buy5Button,
			clothingcatalogPage10Buy6,
			clothingcatalogPage10Buy6Button,
			clothingcatalogPage10Art2,
			clothingcatalogPage10Previous,
			clothingcatalogPage10PreviousButton,
			clothingcatalogPage10Next,
			clothingcatalogPage10NextButton,
			clothingcatalogPage10Coins,
			clothingcatalogPage10Close,
			clothingcatalogPage10CloseButton,
			clothingcatalogPage10SecretClipFrame1,
			clothingcatalogPage10SecretClipFrame2,
			clothingcatalogPage10Secret1Button,
			clothingcatalogPage10Secret1ClipFrame1,
			clothingcatalogPage10Secret1ClipFrame2,
			clothingcatalogPage10Secret2Button
		]);
		clothingcatalogPage10.visible = false;

		// clothingcatalogPage11Art1
		const clothingcatalogPage11Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page11Art1");
		clothingcatalogPage11Art1.setOrigin(0, 0);

		// clothingcatalogPage11Buy1
		const clothingcatalogPage11Buy1 = this.add.image(294, 87, "clothingcatalog", "clothingcatalog/page11Buy1");
		clothingcatalogPage11Buy1.setOrigin(0, 0);

		// clothingcatalogPage11Buy1Button
		const clothingcatalogPage11Buy1Button = this.add.zone(294, 87, 231, 195);
		clothingcatalogPage11Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage11Buy2
		const clothingcatalogPage11Buy2 = this.add.image(340, 298, "clothingcatalog", "clothingcatalog/page11Buy2");
		clothingcatalogPage11Buy2.setOrigin(0, 0);

		// clothingcatalogPage11Buy2Button
		const clothingcatalogPage11Buy2Button = this.add.zone(340, 298, 326, 186);
		clothingcatalogPage11Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage11Buy3
		const clothingcatalogPage11Buy3 = this.add.image(292, 439, "clothingcatalog", "clothingcatalog/page11Buy3");
		clothingcatalogPage11Buy3.setOrigin(0, 0);

		// clothingcatalogPage11Buy3Button
		const clothingcatalogPage11Buy3Button = this.add.zone(292, 439, 397, 170);
		clothingcatalogPage11Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage11Buy4
		const clothingcatalogPage11Buy4 = this.add.image(762, 75, "clothingcatalog", "clothingcatalog/page11Buy4");
		clothingcatalogPage11Buy4.setOrigin(0, 0);

		// clothingcatalogPage11Buy4Button
		const clothingcatalogPage11Buy4Button = this.add.zone(762, 75, 246, 238);
		clothingcatalogPage11Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage11Buy5
		const clothingcatalogPage11Buy5 = this.add.image(1012, 250, "clothingcatalog", "clothingcatalog/page11Buy5");
		clothingcatalogPage11Buy5.setOrigin(0, 0);

		// clothingcatalogPage11Buy5Button
		const clothingcatalogPage11Buy5Button = this.add.zone(1012, 250, 278, 123);
		clothingcatalogPage11Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage11Buy6
		const clothingcatalogPage11Buy6 = this.add.image(866, 440, "clothingcatalog", "clothingcatalog/page11Buy6");
		clothingcatalogPage11Buy6.setOrigin(0, 0);

		// clothingcatalogPage11Buy6Button
		const clothingcatalogPage11Buy6Button = this.add.zone(866, 440, 385, 176);
		clothingcatalogPage11Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage11Buy7
		const clothingcatalogPage11Buy7 = this.add.image(855, 654, "clothingcatalog", "clothingcatalog/page11Buy7");
		clothingcatalogPage11Buy7.setOrigin(0, 0);

		// clothingcatalogPage11Buy7Button
		const clothingcatalogPage11Buy7Button = this.add.zone(855, 654, 384, 125);
		clothingcatalogPage11Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage11Art2
		const clothingcatalogPage11Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page11Art2");
		clothingcatalogPage11Art2.setOrigin(0, 0);

		// clothingcatalogPage11Previous
		const clothingcatalogPage11Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page11Previous");
		clothingcatalogPage11Previous.setOrigin(0, 0);

		// clothingcatalogPage11PreviousButton
		const clothingcatalogPage11PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage11PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage11Next
		const clothingcatalogPage11Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page11Next");
		clothingcatalogPage11Next.setOrigin(0, 0);

		// clothingcatalogPage11NextButton
		const clothingcatalogPage11NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage11NextButton.setOrigin(0, 0);

		// clothingcatalogPage11Coins
		const clothingcatalogPage11Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage11Close
		const clothingcatalogPage11Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page11Close");
		clothingcatalogPage11Close.setOrigin(0, 0);

		// clothingcatalogPage11CloseButton
		const clothingcatalogPage11CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage11CloseButton.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame1
		const clothingcatalogPage11SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage11SecretClipFrame2Light11Button
		const clothingcatalogPage11SecretClipFrame2Light11Button = this.add.zone(524, 261, 410, 387);
		clothingcatalogPage11SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2Art1
		const clothingcatalogPage11SecretClipFrame2Art1 = this.add.image(516, 255, "clothingcatalog", "clothingcatalog/page11SecretClipFrame2Art1");
		clothingcatalogPage11SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2Buy
		const clothingcatalogPage11SecretClipFrame2Buy = this.add.image(769, 490, "clothingcatalog", "clothingcatalog/page11SecretClipFrame2Buy");
		clothingcatalogPage11SecretClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2BuyButton
		const clothingcatalogPage11SecretClipFrame2BuyButton = this.add.zone(769, 490, 152, 85);
		clothingcatalogPage11SecretClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2Art2
		const clothingcatalogPage11SecretClipFrame2Art2 = this.add.image(538, 278, "clothingcatalog", "clothingcatalog/page11SecretClipFrame2Art2");
		clothingcatalogPage11SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2Light12
		const clothingcatalogPage11SecretClipFrame2Light12 = this.add.image(793, 586, "clothingcatalog", "clothingcatalog/page11SecretClipFrame2Light12");
		clothingcatalogPage11SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2Light12Button
		const clothingcatalogPage11SecretClipFrame2Light12Button = this.add.zone(788, 582, 140, 43);
		clothingcatalogPage11SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage11SecretClipFrame2
		const clothingcatalogPage11SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage11SecretClipFrame2Light11Button,
			clothingcatalogPage11SecretClipFrame2Art1,
			clothingcatalogPage11SecretClipFrame2Buy,
			clothingcatalogPage11SecretClipFrame2BuyButton,
			clothingcatalogPage11SecretClipFrame2Art2,
			clothingcatalogPage11SecretClipFrame2Light12,
			clothingcatalogPage11SecretClipFrame2Light12Button
		]);

		// clothingcatalogPage11SecretButton
		const clothingcatalogPage11SecretButton = this.add.zone(303, 106, 33, 38);
		clothingcatalogPage11SecretButton.setOrigin(0, 0);

		// clothingcatalogPage11
		const clothingcatalogPage11 = this.add.container(0, 0, [
			clothingcatalogPage11Art1,
			clothingcatalogPage11Buy1,
			clothingcatalogPage11Buy1Button,
			clothingcatalogPage11Buy2,
			clothingcatalogPage11Buy2Button,
			clothingcatalogPage11Buy3,
			clothingcatalogPage11Buy3Button,
			clothingcatalogPage11Buy4,
			clothingcatalogPage11Buy4Button,
			clothingcatalogPage11Buy5,
			clothingcatalogPage11Buy5Button,
			clothingcatalogPage11Buy6,
			clothingcatalogPage11Buy6Button,
			clothingcatalogPage11Buy7,
			clothingcatalogPage11Buy7Button,
			clothingcatalogPage11Art2,
			clothingcatalogPage11Previous,
			clothingcatalogPage11PreviousButton,
			clothingcatalogPage11Next,
			clothingcatalogPage11NextButton,
			clothingcatalogPage11Coins,
			clothingcatalogPage11Close,
			clothingcatalogPage11CloseButton,
			clothingcatalogPage11SecretClipFrame1,
			clothingcatalogPage11SecretClipFrame2,
			clothingcatalogPage11SecretButton
		]);
		clothingcatalogPage11.visible = false;

		// clothingcatalogPage12Art1
		const clothingcatalogPage12Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page12Art1");
		clothingcatalogPage12Art1.setOrigin(0, 0);

		// clothingcatalogPage12Buy1
		const clothingcatalogPage12Buy1 = this.add.image(318, 567, "clothingcatalog", "clothingcatalog/page12Buy1");
		clothingcatalogPage12Buy1.setOrigin(0, 0);

		// clothingcatalogPage12Buy1Button
		const clothingcatalogPage12Buy1Button = this.add.zone(318, 567, 379, 194);
		clothingcatalogPage12Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage12Buy2
		const clothingcatalogPage12Buy2 = this.add.image(366, 426, "clothingcatalog", "clothingcatalog/page12Buy2");
		clothingcatalogPage12Buy2.setOrigin(0, 0);

		// clothingcatalogPage12Buy2Button
		const clothingcatalogPage12Buy2Button = this.add.zone(366, 426, 382, 111);
		clothingcatalogPage12Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage12Buy3
		const clothingcatalogPage12Buy3 = this.add.image(977, 342, "clothingcatalog", "clothingcatalog/page12Buy3");
		clothingcatalogPage12Buy3.setOrigin(0, 0);

		// clothingcatalogPage12Buy3Button
		const clothingcatalogPage12Buy3Button = this.add.zone(977, 342, 303, 134);
		clothingcatalogPage12Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage12Buy4
		const clothingcatalogPage12Buy4 = this.add.image(907, 502, "clothingcatalog", "clothingcatalog/page12Buy4");
		clothingcatalogPage12Buy4.setOrigin(0, 0);

		// clothingcatalogPage12Buy4Button
		const clothingcatalogPage12Buy4Button = this.add.zone(907, 502, 293, 241);
		clothingcatalogPage12Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage12Buy5
		const clothingcatalogPage12Buy5 = this.add.image(446, 79, "clothingcatalog", "clothingcatalog/page12Buy5");
		clothingcatalogPage12Buy5.setOrigin(0, 0);

		// clothingcatalogPage12Buy5Button
		const clothingcatalogPage12Buy5Button = this.add.zone(446, 79, 270, 204);
		clothingcatalogPage12Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage12Art2
		const clothingcatalogPage12Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page12Art2");
		clothingcatalogPage12Art2.setOrigin(0, 0);

		// clothingcatalogPage12Previous
		const clothingcatalogPage12Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page12Previous");
		clothingcatalogPage12Previous.setOrigin(0, 0);

		// clothingcatalogPage12PreviousButton
		const clothingcatalogPage12PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage12PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage12Next
		const clothingcatalogPage12Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page12Next");
		clothingcatalogPage12Next.setOrigin(0, 0);

		// clothingcatalogPage12NextButton
		const clothingcatalogPage12NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage12NextButton.setOrigin(0, 0);

		// clothingcatalogPage12Coins
		const clothingcatalogPage12Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage12Close
		const clothingcatalogPage12Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page12Close");
		clothingcatalogPage12Close.setOrigin(0, 0);

		// clothingcatalogPage12CloseButton
		const clothingcatalogPage12CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage12CloseButton.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame1
		const clothingcatalogPage12Secret3ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Light11Button
		const clothingcatalogPage12Secret3ClipFrame2Light11Button = this.add.zone(489, 83, 509, 683);
		clothingcatalogPage12Secret3ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Art1
		const clothingcatalogPage12Secret3ClipFrame2Art1 = this.add.image(479, 84, "clothingcatalog", "clothingcatalog/page12Secret3ClipFrame2Art1");
		clothingcatalogPage12Secret3ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Light12
		const clothingcatalogPage12Secret3ClipFrame2Light12 = this.add.image(507, 715, "clothingcatalog", "clothingcatalog/page12Secret3ClipFrame2Light12");
		clothingcatalogPage12Secret3ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Light12Button
		const clothingcatalogPage12Secret3ClipFrame2Light12Button = this.add.zone(502, 711, 140, 43);
		clothingcatalogPage12Secret3ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Art2
		const clothingcatalogPage12Secret3ClipFrame2Art2 = this.add.image(556, 166, "clothingcatalog", "clothingcatalog/page12Secret3ClipFrame2Art2");
		clothingcatalogPage12Secret3ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Buy1
		const clothingcatalogPage12Secret3ClipFrame2Buy1 = this.add.image(531, 150, "clothingcatalog", "clothingcatalog/page12Secret3ClipFrame2Buy1");
		clothingcatalogPage12Secret3ClipFrame2Buy1.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Buy1Button
		const clothingcatalogPage12Secret3ClipFrame2Buy1Button = this.add.zone(531, 150, 289, 170);
		clothingcatalogPage12Secret3ClipFrame2Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Buy2
		const clothingcatalogPage12Secret3ClipFrame2Buy2 = this.add.image(575, 380, "clothingcatalog", "clothingcatalog/page12Secret3ClipFrame2Buy2");
		clothingcatalogPage12Secret3ClipFrame2Buy2.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2Buy2Button
		const clothingcatalogPage12Secret3ClipFrame2Buy2Button = this.add.zone(575, 380, 370, 169);
		clothingcatalogPage12Secret3ClipFrame2Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage12Secret3ClipFrame2
		const clothingcatalogPage12Secret3ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage12Secret3ClipFrame2Light11Button,
			clothingcatalogPage12Secret3ClipFrame2Art1,
			clothingcatalogPage12Secret3ClipFrame2Light12,
			clothingcatalogPage12Secret3ClipFrame2Light12Button,
			clothingcatalogPage12Secret3ClipFrame2Art2,
			clothingcatalogPage12Secret3ClipFrame2Buy1,
			clothingcatalogPage12Secret3ClipFrame2Buy1Button,
			clothingcatalogPage12Secret3ClipFrame2Buy2,
			clothingcatalogPage12Secret3ClipFrame2Buy2Button
		]);

		// clothingcatalogPage12SecretButton
		const clothingcatalogPage12SecretButton = this.add.zone(314, 454, 51, 83);
		clothingcatalogPage12SecretButton.setOrigin(0, 0);

		// clothingcatalogPage12
		const clothingcatalogPage12 = this.add.container(0, 0, [
			clothingcatalogPage12Art1,
			clothingcatalogPage12Buy1,
			clothingcatalogPage12Buy1Button,
			clothingcatalogPage12Buy2,
			clothingcatalogPage12Buy2Button,
			clothingcatalogPage12Buy3,
			clothingcatalogPage12Buy3Button,
			clothingcatalogPage12Buy4,
			clothingcatalogPage12Buy4Button,
			clothingcatalogPage12Buy5,
			clothingcatalogPage12Buy5Button,
			clothingcatalogPage12Art2,
			clothingcatalogPage12Previous,
			clothingcatalogPage12PreviousButton,
			clothingcatalogPage12Next,
			clothingcatalogPage12NextButton,
			clothingcatalogPage12Coins,
			clothingcatalogPage12Close,
			clothingcatalogPage12CloseButton,
			clothingcatalogPage12Secret3ClipFrame1,
			clothingcatalogPage12Secret3ClipFrame2,
			clothingcatalogPage12SecretButton
		]);
		clothingcatalogPage12.visible = false;

		// clothingcatalogPage13Art1
		const clothingcatalogPage13Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page13Art1");
		clothingcatalogPage13Art1.setOrigin(0, 0);

		// clothingcatalogPage13Buy1
		const clothingcatalogPage13Buy1 = this.add.image(789, 355, "clothingcatalog", "clothingcatalog/page13Buy1");
		clothingcatalogPage13Buy1.setOrigin(0, 0);

		// clothingcatalogPage13Buy1Button
		const clothingcatalogPage13Buy1Button = this.add.zone(789, 355, 277, 222);
		clothingcatalogPage13Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage13Buy2
		const clothingcatalogPage13Buy2 = this.add.image(756, 157, "clothingcatalog", "clothingcatalog/page13Buy2");
		clothingcatalogPage13Buy2.setOrigin(0, 0);

		// clothingcatalogPage13Buy2Button
		const clothingcatalogPage13Buy2Button = this.add.zone(756, 157, 261, 196);
		clothingcatalogPage13Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage13Buy3
		const clothingcatalogPage13Buy3 = this.add.image(1074, 182, "clothingcatalog", "clothingcatalog/page13Buy3");
		clothingcatalogPage13Buy3.setOrigin(0, 0);

		// clothingcatalogPage13Buy3Button
		const clothingcatalogPage13Buy3Button = this.add.zone(1074, 182, 230, 255);
		clothingcatalogPage13Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage13Buy4
		const clothingcatalogPage13Buy4 = this.add.image(979, 468, "clothingcatalog", "clothingcatalog/page13Buy4");
		clothingcatalogPage13Buy4.setOrigin(0, 0);

		// clothingcatalogPage13Buy4Button
		const clothingcatalogPage13Buy4Button = this.add.zone(979, 468, 256, 222);
		clothingcatalogPage13Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage13Buy5
		const clothingcatalogPage13Buy5 = this.add.image(233, 464, "clothingcatalog", "clothingcatalog/page13Buy5");
		clothingcatalogPage13Buy5.setOrigin(0, 0);

		// clothingcatalogPage13Buy5Button
		const clothingcatalogPage13Buy5Button = this.add.zone(233, 464, 248, 260);
		clothingcatalogPage13Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage13Buy6
		const clothingcatalogPage13Buy6 = this.add.image(272, 235, "clothingcatalog", "clothingcatalog/page13Buy6");
		clothingcatalogPage13Buy6.setOrigin(0, 0);

		// clothingcatalogPage13Buy6Button
		const clothingcatalogPage13Buy6Button = this.add.zone(272, 235, 356, 158);
		clothingcatalogPage13Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage13Art2
		const clothingcatalogPage13Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page13Art2");
		clothingcatalogPage13Art2.setOrigin(0, 0);

		// clothingcatalogPage13Previous
		const clothingcatalogPage13Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page13Previous");
		clothingcatalogPage13Previous.setOrigin(0, 0);

		// clothingcatalogPage13PreviousButton
		const clothingcatalogPage13PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage13PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage13Next
		const clothingcatalogPage13Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page13Next");
		clothingcatalogPage13Next.setOrigin(0, 0);

		// clothingcatalogPage13NextButton
		const clothingcatalogPage13NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage13NextButton.setOrigin(0, 0);

		// clothingcatalogPage13Coins
		const clothingcatalogPage13Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage13Close
		const clothingcatalogPage13Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page13Close");
		clothingcatalogPage13Close.setOrigin(0, 0);

		// clothingcatalogPage13CloseButton
		const clothingcatalogPage13CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage13CloseButton.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame1
		const clothingcatalogPage13Secret11ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2Light11Button
		const clothingcatalogPage13Secret11ClipFrame2Light11Button = this.add.zone(551, 160, 409, 459);
		clothingcatalogPage13Secret11ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2Art1
		const clothingcatalogPage13Secret11ClipFrame2Art1 = this.add.image(542, 154, "clothingcatalog", "clothingcatalog/page13Secret11ClipFrame2Art1");
		clothingcatalogPage13Secret11ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2Buy
		const clothingcatalogPage13Secret11ClipFrame2Buy = this.add.image(810, 474, "clothingcatalog", "clothingcatalog/page13Secret11ClipFrame2Buy");
		clothingcatalogPage13Secret11ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2BuyButton
		const clothingcatalogPage13Secret11ClipFrame2BuyButton = this.add.zone(810, 474, 131, 73);
		clothingcatalogPage13Secret11ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2Art2
		const clothingcatalogPage13Secret11ClipFrame2Art2 = this.add.image(578, 178, "clothingcatalog", "clothingcatalog/page13Secret11ClipFrame2Art2");
		clothingcatalogPage13Secret11ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2Light12
		const clothingcatalogPage13Secret11ClipFrame2Light12 = this.add.image(819, 559, "clothingcatalog", "clothingcatalog/page13Secret11ClipFrame2Light12");
		clothingcatalogPage13Secret11ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2Light12Button
		const clothingcatalogPage13Secret11ClipFrame2Light12Button = this.add.zone(814, 556, 140, 43);
		clothingcatalogPage13Secret11ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage13Secret11ClipFrame2
		const clothingcatalogPage13Secret11ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage13Secret11ClipFrame2Light11Button,
			clothingcatalogPage13Secret11ClipFrame2Art1,
			clothingcatalogPage13Secret11ClipFrame2Buy,
			clothingcatalogPage13Secret11ClipFrame2BuyButton,
			clothingcatalogPage13Secret11ClipFrame2Art2,
			clothingcatalogPage13Secret11ClipFrame2Light12,
			clothingcatalogPage13Secret11ClipFrame2Light12Button
		]);

		// clothingcatalogPage13SecretButton
		const clothingcatalogPage13SecretButton = this.add.zone(479, 300, 96, 55);
		clothingcatalogPage13SecretButton.setOrigin(0, 0);

		// clothingcatalogPage13
		const clothingcatalogPage13 = this.add.container(0, 0, [
			clothingcatalogPage13Art1,
			clothingcatalogPage13Buy1,
			clothingcatalogPage13Buy1Button,
			clothingcatalogPage13Buy2,
			clothingcatalogPage13Buy2Button,
			clothingcatalogPage13Buy3,
			clothingcatalogPage13Buy3Button,
			clothingcatalogPage13Buy4,
			clothingcatalogPage13Buy4Button,
			clothingcatalogPage13Buy5,
			clothingcatalogPage13Buy5Button,
			clothingcatalogPage13Buy6,
			clothingcatalogPage13Buy6Button,
			clothingcatalogPage13Art2,
			clothingcatalogPage13Previous,
			clothingcatalogPage13PreviousButton,
			clothingcatalogPage13Next,
			clothingcatalogPage13NextButton,
			clothingcatalogPage13Coins,
			clothingcatalogPage13Close,
			clothingcatalogPage13CloseButton,
			clothingcatalogPage13Secret11ClipFrame1,
			clothingcatalogPage13Secret11ClipFrame2,
			clothingcatalogPage13SecretButton
		]);
		clothingcatalogPage13.visible = false;

		// clothingcatalogPage14Art1
		const clothingcatalogPage14Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page14Art1");
		clothingcatalogPage14Art1.setOrigin(0, 0);

		// clothingcatalogPage14Buy1
		const clothingcatalogPage14Buy1 = this.add.image(514, 79, "clothingcatalog", "clothingcatalog/page14Buy1");
		clothingcatalogPage14Buy1.setOrigin(0, 0);

		// clothingcatalogPage14Buy1Button
		const clothingcatalogPage14Buy1Button = this.add.zone(514, 79, 238, 178);
		clothingcatalogPage14Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage14Buy2
		const clothingcatalogPage14Buy2 = this.add.image(991, 134, "clothingcatalog", "clothingcatalog/page14Buy2");
		clothingcatalogPage14Buy2.setOrigin(0, 0);

		// clothingcatalogPage14Buy2Button
		const clothingcatalogPage14Buy2Button = this.add.zone(991, 134, 247, 188);
		clothingcatalogPage14Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage14Buy3
		const clothingcatalogPage14Buy3 = this.add.image(203, 280, "clothingcatalog", "clothingcatalog/page14Buy3");
		clothingcatalogPage14Buy3.setOrigin(0, 0);

		// clothingcatalogPage14Buy3Button
		const clothingcatalogPage14Buy3Button = this.add.zone(203, 280, 365, 150);
		clothingcatalogPage14Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage14Buy4
		const clothingcatalogPage14Buy4 = this.add.image(542, 347, "clothingcatalog", "clothingcatalog/page14Buy4");
		clothingcatalogPage14Buy4.setOrigin(0, 0);

		// clothingcatalogPage14Buy4Button
		const clothingcatalogPage14Buy4Button = this.add.zone(542, 347, 353, 244);
		clothingcatalogPage14Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage14Buy5
		const clothingcatalogPage14Buy5 = this.add.image(957, 328, "clothingcatalog", "clothingcatalog/page14Buy5");
		clothingcatalogPage14Buy5.setOrigin(0, 0);

		// clothingcatalogPage14Buy5Button
		const clothingcatalogPage14Buy5Button = this.add.zone(957, 328, 237, 245);
		clothingcatalogPage14Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage14Buy6
		const clothingcatalogPage14Buy6 = this.add.image(309, 521, "clothingcatalog", "clothingcatalog/page14Buy6");
		clothingcatalogPage14Buy6.setOrigin(0, 0);

		// clothingcatalogPage14Buy6Button
		const clothingcatalogPage14Buy6Button = this.add.zone(309, 521, 373, 130);
		clothingcatalogPage14Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage14Buy7
		const clothingcatalogPage14Buy7 = this.add.image(965, 501, "clothingcatalog", "clothingcatalog/page14Buy7");
		clothingcatalogPage14Buy7.setOrigin(0, 0);

		// clothingcatalogPage14Buy7Button
		const clothingcatalogPage14Buy7Button = this.add.zone(965, 501, 342, 169);
		clothingcatalogPage14Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage14Art2
		const clothingcatalogPage14Art2 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page14Art2");
		clothingcatalogPage14Art2.setOrigin(0, 0);

		// clothingcatalogPage14Previous
		const clothingcatalogPage14Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page14Previous");
		clothingcatalogPage14Previous.setOrigin(0, 0);

		// clothingcatalogPage14PreviousButton
		const clothingcatalogPage14PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage14PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage14Next
		const clothingcatalogPage14Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page14Next");
		clothingcatalogPage14Next.setOrigin(0, 0);

		// clothingcatalogPage14NextButton
		const clothingcatalogPage14NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage14NextButton.setOrigin(0, 0);

		// clothingcatalogPage14Coins
		const clothingcatalogPage14Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage14Close
		const clothingcatalogPage14Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page14Close");
		clothingcatalogPage14Close.setOrigin(0, 0);

		// clothingcatalogPage14CloseButton
		const clothingcatalogPage14CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage14CloseButton.setOrigin(0, 0);

		// clothingcatalogPage14Secret1Button
		const clothingcatalogPage14Secret1Button = this.add.zone(938, 271, 124, 88);
		clothingcatalogPage14Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame1
		const clothingcatalogPage14Secret4ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2Light11Button
		const clothingcatalogPage14Secret4ClipFrame2Light11Button = this.add.zone(549, 229, 409, 459);
		clothingcatalogPage14Secret4ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2Art1
		const clothingcatalogPage14Secret4ClipFrame2Art1 = this.add.image(540, 223, "clothingcatalog", "clothingcatalog/page14Secret4ClipFrame2Art1");
		clothingcatalogPage14Secret4ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2Buy
		const clothingcatalogPage14Secret4ClipFrame2Buy = this.add.image(808, 543, "clothingcatalog", "clothingcatalog/page14Secret4ClipFrame2Buy");
		clothingcatalogPage14Secret4ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2BuyButton
		const clothingcatalogPage14Secret4ClipFrame2BuyButton = this.add.zone(808, 543, 130, 73);
		clothingcatalogPage14Secret4ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2Art2
		const clothingcatalogPage14Secret4ClipFrame2Art2 = this.add.image(573, 253, "clothingcatalog", "clothingcatalog/page14Secret4ClipFrame2Art2");
		clothingcatalogPage14Secret4ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2Light12
		const clothingcatalogPage14Secret4ClipFrame2Light12 = this.add.image(817, 629, "clothingcatalog", "clothingcatalog/page14Secret4ClipFrame2Light12");
		clothingcatalogPage14Secret4ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2Light12Button
		const clothingcatalogPage14Secret4ClipFrame2Light12Button = this.add.zone(812, 625, 140, 43);
		clothingcatalogPage14Secret4ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage14Secret4ClipFrame2
		const clothingcatalogPage14Secret4ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage14Secret4ClipFrame2Light11Button,
			clothingcatalogPage14Secret4ClipFrame2Art1,
			clothingcatalogPage14Secret4ClipFrame2Buy,
			clothingcatalogPage14Secret4ClipFrame2BuyButton,
			clothingcatalogPage14Secret4ClipFrame2Art2,
			clothingcatalogPage14Secret4ClipFrame2Light12,
			clothingcatalogPage14Secret4ClipFrame2Light12Button
		]);

		// clothingcatalogPage14Secret2Button
		const clothingcatalogPage14Secret2Button = this.add.zone(524, 305, 94, 84);
		clothingcatalogPage14Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame1
		const clothingcatalogPage14Secret5ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2Light11Button
		const clothingcatalogPage14Secret5ClipFrame2Light11Button = this.add.zone(550, 201, 410, 459);
		clothingcatalogPage14Secret5ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2Art1
		const clothingcatalogPage14Secret5ClipFrame2Art1 = this.add.image(541, 195, "clothingcatalog", "clothingcatalog/page14Secret5ClipFrame2Art1");
		clothingcatalogPage14Secret5ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2Buy
		const clothingcatalogPage14Secret5ClipFrame2Buy = this.add.image(810, 515, "clothingcatalog", "clothingcatalog/page14Secret5ClipFrame2Buy");
		clothingcatalogPage14Secret5ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2BuyButton
		const clothingcatalogPage14Secret5ClipFrame2BuyButton = this.add.zone(810, 515, 130, 73);
		clothingcatalogPage14Secret5ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2Art2
		const clothingcatalogPage14Secret5ClipFrame2Art2 = this.add.image(579, 222, "clothingcatalog", "clothingcatalog/page14Secret5ClipFrame2Art2");
		clothingcatalogPage14Secret5ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2Light12
		const clothingcatalogPage14Secret5ClipFrame2Light12 = this.add.image(819, 601, "clothingcatalog", "clothingcatalog/page14Secret5ClipFrame2Light12");
		clothingcatalogPage14Secret5ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2Light12Button
		const clothingcatalogPage14Secret5ClipFrame2Light12Button = this.add.zone(814, 597, 140, 43);
		clothingcatalogPage14Secret5ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage14Secret5ClipFrame2
		const clothingcatalogPage14Secret5ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage14Secret5ClipFrame2Light11Button,
			clothingcatalogPage14Secret5ClipFrame2Art1,
			clothingcatalogPage14Secret5ClipFrame2Buy,
			clothingcatalogPage14Secret5ClipFrame2BuyButton,
			clothingcatalogPage14Secret5ClipFrame2Art2,
			clothingcatalogPage14Secret5ClipFrame2Light12,
			clothingcatalogPage14Secret5ClipFrame2Light12Button
		]);

		// clothingcatalogPage14
		const clothingcatalogPage14 = this.add.container(0, 0, [
			clothingcatalogPage14Art1,
			clothingcatalogPage14Buy1,
			clothingcatalogPage14Buy1Button,
			clothingcatalogPage14Buy2,
			clothingcatalogPage14Buy2Button,
			clothingcatalogPage14Buy3,
			clothingcatalogPage14Buy3Button,
			clothingcatalogPage14Buy4,
			clothingcatalogPage14Buy4Button,
			clothingcatalogPage14Buy5,
			clothingcatalogPage14Buy5Button,
			clothingcatalogPage14Buy6,
			clothingcatalogPage14Buy6Button,
			clothingcatalogPage14Buy7,
			clothingcatalogPage14Buy7Button,
			clothingcatalogPage14Art2,
			clothingcatalogPage14Previous,
			clothingcatalogPage14PreviousButton,
			clothingcatalogPage14Next,
			clothingcatalogPage14NextButton,
			clothingcatalogPage14Coins,
			clothingcatalogPage14Close,
			clothingcatalogPage14CloseButton,
			clothingcatalogPage14Secret1Button,
			clothingcatalogPage14Secret4ClipFrame1,
			clothingcatalogPage14Secret4ClipFrame2,
			clothingcatalogPage14Secret2Button,
			clothingcatalogPage14Secret5ClipFrame1,
			clothingcatalogPage14Secret5ClipFrame2
		]);
		clothingcatalogPage14.visible = false;

		// clothingcatalogPage15Art1
		const clothingcatalogPage15Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page15Art1");
		clothingcatalogPage15Art1.setOrigin(0, 0);

		// clothingcatalogPage15Buy1
		const clothingcatalogPage15Buy1 = this.add.image(421, 179, "clothingcatalog", "clothingcatalog/page15Buy1");
		clothingcatalogPage15Buy1.setOrigin(0, 0);

		// clothingcatalogPage15Buy1Button
		const clothingcatalogPage15Buy1Button = this.add.zone(421, 179, 195, 137);
		clothingcatalogPage15Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage15Buy2
		const clothingcatalogPage15Buy2 = this.add.image(236, 163, "clothingcatalog", "clothingcatalog/page15Buy2");
		clothingcatalogPage15Buy2.setOrigin(0, 0);

		// clothingcatalogPage15Buy2Button
		const clothingcatalogPage15Buy2Button = this.add.zone(236, 163, 216, 154);
		clothingcatalogPage15Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage15Buy3
		const clothingcatalogPage15Buy3 = this.add.image(372, 218, "clothingcatalog", "clothingcatalog/page15Buy3");
		clothingcatalogPage15Buy3.setOrigin(0, 0);

		// clothingcatalogPage15Buy3Button
		const clothingcatalogPage15Buy3Button = this.add.zone(372, 218, 348, 236);
		clothingcatalogPage15Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage15Art2
		const clothingcatalogPage15Art2 = this.add.image(780, 58, "clothingcatalog", "clothingcatalog/page15Art2");
		clothingcatalogPage15Art2.setOrigin(0, 0);

		// clothingcatalogPage15Buy4
		const clothingcatalogPage15Buy4 = this.add.image(784, 327, "clothingcatalog", "clothingcatalog/page15Buy4");
		clothingcatalogPage15Buy4.setOrigin(0, 0);

		// clothingcatalogPage15Buy4Button
		const clothingcatalogPage15Buy4Button = this.add.zone(784, 327, 313, 190);
		clothingcatalogPage15Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage15Art3
		const clothingcatalogPage15Art3 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page15Art3");
		clothingcatalogPage15Art3.setOrigin(0, 0);

		// clothingcatalogPage15Previous
		const clothingcatalogPage15Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page15Previous");
		clothingcatalogPage15Previous.setOrigin(0, 0);

		// clothingcatalogPage15PreviousButton
		const clothingcatalogPage15PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage15PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage15Next
		const clothingcatalogPage15Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page15Next");
		clothingcatalogPage15Next.setOrigin(0, 0);

		// clothingcatalogPage15NextButton
		const clothingcatalogPage15NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage15NextButton.setOrigin(0, 0);

		// clothingcatalogPage15Coins
		const clothingcatalogPage15Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage15Close
		const clothingcatalogPage15Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page15Close");
		clothingcatalogPage15Close.setOrigin(0, 0);

		// clothingcatalogPage15CloseButton
		const clothingcatalogPage15CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage15CloseButton.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame1
		const clothingcatalogPage15Secret3ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Light11Button
		const clothingcatalogPage15Secret3ClipFrame2Light11Button = this.add.zone(489, 83, 509, 683);
		clothingcatalogPage15Secret3ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Art
		const clothingcatalogPage15Secret3ClipFrame2Art = this.add.image(479, 84, "clothingcatalog", "clothingcatalog/page15Secret3ClipFrame2Art");
		clothingcatalogPage15Secret3ClipFrame2Art.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Light12
		const clothingcatalogPage15Secret3ClipFrame2Light12 = this.add.image(507, 715, "clothingcatalog", "clothingcatalog/page15Secret3ClipFrame2Light12");
		clothingcatalogPage15Secret3ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Light12Button
		const clothingcatalogPage15Secret3ClipFrame2Light12Button = this.add.zone(502, 711, 140, 43);
		clothingcatalogPage15Secret3ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Buy1
		const clothingcatalogPage15Secret3ClipFrame2Buy1 = this.add.image(517, 210, "clothingcatalog", "clothingcatalog/page15Secret3ClipFrame2Buy1");
		clothingcatalogPage15Secret3ClipFrame2Buy1.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Buy1Button
		const clothingcatalogPage15Secret3ClipFrame2Buy1Button = this.add.zone(517, 210, 235, 180);
		clothingcatalogPage15Secret3ClipFrame2Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Buy2
		const clothingcatalogPage15Secret3ClipFrame2Buy2 = this.add.image(486, 398, "clothingcatalog", "clothingcatalog/page15Secret3ClipFrame2Buy2");
		clothingcatalogPage15Secret3ClipFrame2Buy2.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Buy2Button
		const clothingcatalogPage15Secret3ClipFrame2Buy2Button = this.add.zone(486, 398, 351, 155);
		clothingcatalogPage15Secret3ClipFrame2Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Buy3
		const clothingcatalogPage15Secret3ClipFrame2Buy3 = this.add.image(772, 460, "clothingcatalog", "clothingcatalog/page15Secret3ClipFrame2Buy3");
		clothingcatalogPage15Secret3ClipFrame2Buy3.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2Buy3Button
		const clothingcatalogPage15Secret3ClipFrame2Buy3Button = this.add.zone(772, 460, 208, 182);
		clothingcatalogPage15Secret3ClipFrame2Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage15Secret3ClipFrame2
		const clothingcatalogPage15Secret3ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage15Secret3ClipFrame2Light11Button,
			clothingcatalogPage15Secret3ClipFrame2Art,
			clothingcatalogPage15Secret3ClipFrame2Light12,
			clothingcatalogPage15Secret3ClipFrame2Light12Button,
			clothingcatalogPage15Secret3ClipFrame2Buy1,
			clothingcatalogPage15Secret3ClipFrame2Buy1Button,
			clothingcatalogPage15Secret3ClipFrame2Buy2,
			clothingcatalogPage15Secret3ClipFrame2Buy2Button,
			clothingcatalogPage15Secret3ClipFrame2Buy3,
			clothingcatalogPage15Secret3ClipFrame2Buy3Button
		]);

		// clothingcatalogPage15SecretButton
		const clothingcatalogPage15SecretButton = this.add.zone(402, 662, 72, 125);
		clothingcatalogPage15SecretButton.setOrigin(0, 0);

		// clothingcatalogPage15
		const clothingcatalogPage15 = this.add.container(0, 0, [
			clothingcatalogPage15Art1,
			clothingcatalogPage15Buy1,
			clothingcatalogPage15Buy1Button,
			clothingcatalogPage15Buy2,
			clothingcatalogPage15Buy2Button,
			clothingcatalogPage15Buy3,
			clothingcatalogPage15Buy3Button,
			clothingcatalogPage15Art2,
			clothingcatalogPage15Buy4,
			clothingcatalogPage15Buy4Button,
			clothingcatalogPage15Art3,
			clothingcatalogPage15Previous,
			clothingcatalogPage15PreviousButton,
			clothingcatalogPage15Next,
			clothingcatalogPage15NextButton,
			clothingcatalogPage15Coins,
			clothingcatalogPage15Close,
			clothingcatalogPage15CloseButton,
			clothingcatalogPage15Secret3ClipFrame1,
			clothingcatalogPage15Secret3ClipFrame2,
			clothingcatalogPage15SecretButton
		]);
		clothingcatalogPage15.visible = false;

		// clothingcatalogPage16Art1
		const clothingcatalogPage16Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page16Art1");
		clothingcatalogPage16Art1.setOrigin(0, 0);

		// clothingcatalogPage16Buy1
		const clothingcatalogPage16Buy1 = this.add.image(197, 228, "clothingcatalog", "clothingcatalog/page16Buy1");
		clothingcatalogPage16Buy1.setOrigin(0, 0);

		// clothingcatalogPage16Buy1Button
		const clothingcatalogPage16Buy1Button = this.add.zone(197, 228, 301, 182);
		clothingcatalogPage16Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage16Buy2
		const clothingcatalogPage16Buy2 = this.add.image(276, 526, "clothingcatalog", "clothingcatalog/page16Buy2");
		clothingcatalogPage16Buy2.setOrigin(0, 0);

		// clothingcatalogPage16Buy2Button
		const clothingcatalogPage16Buy2Button = this.add.zone(276, 526, 395, 177);
		clothingcatalogPage16Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage16Buy3
		const clothingcatalogPage16Buy3 = this.add.image(471, 60, "clothingcatalog", "clothingcatalog/page16Buy3");
		clothingcatalogPage16Buy3.setOrigin(0, 0);

		// clothingcatalogPage16Buy3Button
		const clothingcatalogPage16Buy3Button = this.add.zone(471, 60, 298, 146);
		clothingcatalogPage16Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage16Buy4
		const clothingcatalogPage16Buy4 = this.add.image(474, 236, "clothingcatalog", "clothingcatalog/page16Buy4");
		clothingcatalogPage16Buy4.setOrigin(0, 0);

		// clothingcatalogPage16Buy4Button
		const clothingcatalogPage16Buy4Button = this.add.zone(474, 236, 279, 164);
		clothingcatalogPage16Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage16Buy5
		const clothingcatalogPage16Buy5 = this.add.image(898, 99, "clothingcatalog", "clothingcatalog/page16Buy5");
		clothingcatalogPage16Buy5.setOrigin(0, 0);

		// clothingcatalogPage16Buy5Button
		const clothingcatalogPage16Buy5Button = this.add.zone(898, 99, 298, 197);
		clothingcatalogPage16Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage16Buy6
		const clothingcatalogPage16Buy6 = this.add.image(1037, 343, "clothingcatalog", "clothingcatalog/page16Buy6");
		clothingcatalogPage16Buy6.setOrigin(0, 0);

		// clothingcatalogPage16Buy6Button
		const clothingcatalogPage16Buy6Button = this.add.zone(1037, 343, 276, 200);
		clothingcatalogPage16Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage16Buy7
		const clothingcatalogPage16Buy7 = this.add.image(766, 466, "clothingcatalog", "clothingcatalog/page16Buy7");
		clothingcatalogPage16Buy7.setOrigin(0, 0);

		// clothingcatalogPage16Buy7Button
		const clothingcatalogPage16Buy7Button = this.add.zone(766, 466, 328, 172);
		clothingcatalogPage16Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage16Art2
		const clothingcatalogPage16Art2 = this.add.image(205, 46, "clothingcatalog", "clothingcatalog/page16Art2");
		clothingcatalogPage16Art2.setOrigin(0, 0);

		// clothingcatalogPage16Previous
		const clothingcatalogPage16Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page16Previous");
		clothingcatalogPage16Previous.setOrigin(0, 0);

		// clothingcatalogPage16PreviousButton
		const clothingcatalogPage16PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage16PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage16Next
		const clothingcatalogPage16Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page16Next");
		clothingcatalogPage16Next.setOrigin(0, 0);

		// clothingcatalogPage16NextButton
		const clothingcatalogPage16NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage16NextButton.setOrigin(0, 0);

		// clothingcatalogPage16Coins
		const clothingcatalogPage16Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage16Close
		const clothingcatalogPage16Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page16Close");
		clothingcatalogPage16Close.setOrigin(0, 0);

		// clothingcatalogPage16CloseButton
		const clothingcatalogPage16CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage16CloseButton.setOrigin(0, 0);

		// clothingcatalogPage16Secret1Button
		const clothingcatalogPage16Secret1Button = this.add.zone(942, 311, 105, 72);
		clothingcatalogPage16Secret1Button.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame1
		const clothingcatalogPage16SecretClip1Frame1 = this.add.container(0, 0);

		// clothingcatalogPage16SecretClip1Frame2Light11Button
		const clothingcatalogPage16SecretClip1Frame2Light11Button = this.add.zone(509, 201, 490, 459);
		clothingcatalogPage16SecretClip1Frame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2Art1
		const clothingcatalogPage16SecretClip1Frame2Art1 = this.add.image(500, 195, "clothingcatalog", "clothingcatalog/page16SecretClip1Frame2Art1");
		clothingcatalogPage16SecretClip1Frame2Art1.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2Buy
		const clothingcatalogPage16SecretClip1Frame2Buy = this.add.image(853, 515, "clothingcatalog", "clothingcatalog/page16SecretClip1Frame2Buy");
		clothingcatalogPage16SecretClip1Frame2Buy.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2BuyButton
		const clothingcatalogPage16SecretClip1Frame2BuyButton = this.add.zone(853, 515, 130, 73);
		clothingcatalogPage16SecretClip1Frame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2Art2
		const clothingcatalogPage16SecretClip1Frame2Art2 = this.add.image(539, 264, "clothingcatalog", "clothingcatalog/page16SecretClip1Frame2Art2");
		clothingcatalogPage16SecretClip1Frame2Art2.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2Light12
		const clothingcatalogPage16SecretClip1Frame2Light12 = this.add.image(862, 601, "clothingcatalog", "clothingcatalog/page16SecretClip1Frame2Light12");
		clothingcatalogPage16SecretClip1Frame2Light12.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2Light12Button
		const clothingcatalogPage16SecretClip1Frame2Light12Button = this.add.zone(856, 597, 141, 43);
		clothingcatalogPage16SecretClip1Frame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip1Frame2
		const clothingcatalogPage16SecretClip1Frame2 = this.add.container(0, 0, [
			clothingcatalogPage16SecretClip1Frame2Light11Button,
			clothingcatalogPage16SecretClip1Frame2Art1,
			clothingcatalogPage16SecretClip1Frame2Buy,
			clothingcatalogPage16SecretClip1Frame2BuyButton,
			clothingcatalogPage16SecretClip1Frame2Art2,
			clothingcatalogPage16SecretClip1Frame2Light12,
			clothingcatalogPage16SecretClip1Frame2Light12Button
		]);

		// clothingcatalogPage16Secret2Button
		const clothingcatalogPage16Secret2Button = this.add.zone(394, 328, 111, 84);
		clothingcatalogPage16Secret2Button.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame1
		const clothingcatalogPage16Secret1ClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2Light11Button
		const clothingcatalogPage16Secret1ClipFrame2Light11Button = this.add.zone(509, 201, 490, 459);
		clothingcatalogPage16Secret1ClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2Art1
		const clothingcatalogPage16Secret1ClipFrame2Art1 = this.add.image(500, 195, "clothingcatalog", "clothingcatalog/page16Secret1ClipFrame2Art1");
		clothingcatalogPage16Secret1ClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2Buy
		const clothingcatalogPage16Secret1ClipFrame2Buy = this.add.image(849, 515, "clothingcatalog", "clothingcatalog/page16Secret1ClipFrame2Buy");
		clothingcatalogPage16Secret1ClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2BuyButton
		const clothingcatalogPage16Secret1ClipFrame2BuyButton = this.add.zone(849, 515, 131, 73);
		clothingcatalogPage16Secret1ClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2Art2
		const clothingcatalogPage16Secret1ClipFrame2Art2 = this.add.image(525, 261, "clothingcatalog", "clothingcatalog/page16Secret1ClipFrame2Art2");
		clothingcatalogPage16Secret1ClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2Light12
		const clothingcatalogPage16Secret1ClipFrame2Light12 = this.add.image(858, 601, "clothingcatalog", "clothingcatalog/page16Secret1ClipFrame2Light12");
		clothingcatalogPage16Secret1ClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2Light12Button
		const clothingcatalogPage16Secret1ClipFrame2Light12Button = this.add.zone(853, 597, 140, 43);
		clothingcatalogPage16Secret1ClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage16Secret1ClipFrame2
		const clothingcatalogPage16Secret1ClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage16Secret1ClipFrame2Light11Button,
			clothingcatalogPage16Secret1ClipFrame2Art1,
			clothingcatalogPage16Secret1ClipFrame2Buy,
			clothingcatalogPage16Secret1ClipFrame2BuyButton,
			clothingcatalogPage16Secret1ClipFrame2Art2,
			clothingcatalogPage16Secret1ClipFrame2Light12,
			clothingcatalogPage16Secret1ClipFrame2Light12Button
		]);

		// clothingcatalogPage16SecretClip2Frame1
		const clothingcatalogPage16SecretClip2Frame1 = this.add.container(0, 0);

		// clothingcatalogPage16SecretClip2Frame2Light11Button
		const clothingcatalogPage16SecretClip2Frame2Light11Button = this.add.zone(508, 171, 490, 459);
		clothingcatalogPage16SecretClip2Frame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2Art1
		const clothingcatalogPage16SecretClip2Frame2Art1 = this.add.image(499, 165, "clothingcatalog", "clothingcatalog/page16SecretClip2Frame2Art1");
		clothingcatalogPage16SecretClip2Frame2Art1.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2Buy
		const clothingcatalogPage16SecretClip2Frame2Buy = this.add.image(852, 485, "clothingcatalog", "clothingcatalog/page16SecretClip2Frame2Buy");
		clothingcatalogPage16SecretClip2Frame2Buy.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2BuyButton
		const clothingcatalogPage16SecretClip2Frame2BuyButton = this.add.zone(852, 485, 130, 73);
		clothingcatalogPage16SecretClip2Frame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2Art2
		const clothingcatalogPage16SecretClip2Frame2Art2 = this.add.image(538, 234, "clothingcatalog", "clothingcatalog/page16SecretClip2Frame2Art2");
		clothingcatalogPage16SecretClip2Frame2Art2.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2Light12
		const clothingcatalogPage16SecretClip2Frame2Light12 = this.add.image(861, 571, "clothingcatalog", "clothingcatalog/page16SecretClip2Frame2Light12");
		clothingcatalogPage16SecretClip2Frame2Light12.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2Light12Button
		const clothingcatalogPage16SecretClip2Frame2Light12Button = this.add.zone(855, 567, 141, 43);
		clothingcatalogPage16SecretClip2Frame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage16SecretClip2Frame2
		const clothingcatalogPage16SecretClip2Frame2 = this.add.container(0, 0, [
			clothingcatalogPage16SecretClip2Frame2Light11Button,
			clothingcatalogPage16SecretClip2Frame2Art1,
			clothingcatalogPage16SecretClip2Frame2Buy,
			clothingcatalogPage16SecretClip2Frame2BuyButton,
			clothingcatalogPage16SecretClip2Frame2Art2,
			clothingcatalogPage16SecretClip2Frame2Light12,
			clothingcatalogPage16SecretClip2Frame2Light12Button
		]);

		// clothingcatalogPage16
		const clothingcatalogPage16 = this.add.container(0, 0, [
			clothingcatalogPage16Art1,
			clothingcatalogPage16Buy1,
			clothingcatalogPage16Buy1Button,
			clothingcatalogPage16Buy2,
			clothingcatalogPage16Buy2Button,
			clothingcatalogPage16Buy3,
			clothingcatalogPage16Buy3Button,
			clothingcatalogPage16Buy4,
			clothingcatalogPage16Buy4Button,
			clothingcatalogPage16Buy5,
			clothingcatalogPage16Buy5Button,
			clothingcatalogPage16Buy6,
			clothingcatalogPage16Buy6Button,
			clothingcatalogPage16Buy7,
			clothingcatalogPage16Buy7Button,
			clothingcatalogPage16Art2,
			clothingcatalogPage16Previous,
			clothingcatalogPage16PreviousButton,
			clothingcatalogPage16Next,
			clothingcatalogPage16NextButton,
			clothingcatalogPage16Coins,
			clothingcatalogPage16Close,
			clothingcatalogPage16CloseButton,
			clothingcatalogPage16Secret1Button,
			clothingcatalogPage16SecretClip1Frame1,
			clothingcatalogPage16SecretClip1Frame2,
			clothingcatalogPage16Secret2Button,
			clothingcatalogPage16Secret1ClipFrame1,
			clothingcatalogPage16Secret1ClipFrame2,
			clothingcatalogPage16SecretClip2Frame1,
			clothingcatalogPage16SecretClip2Frame2
		]);
		clothingcatalogPage16.visible = false;

		// clothingcatalogPage17Art1
		const clothingcatalogPage17Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page17Art1");
		clothingcatalogPage17Art1.setOrigin(0, 0);

		// clothingcatalogPage17Buy1
		const clothingcatalogPage17Buy1 = this.add.image(215, 429, "clothingcatalog", "clothingcatalog/page17Buy1");
		clothingcatalogPage17Buy1.setOrigin(0, 0);

		// clothingcatalogPage17Buy1Button
		const clothingcatalogPage17Buy1Button = this.add.zone(215, 429, 382, 128);
		clothingcatalogPage17Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage17Buy2
		const clothingcatalogPage17Buy2 = this.add.image(468, 80, "clothingcatalog", "clothingcatalog/page17Buy2");
		clothingcatalogPage17Buy2.setOrigin(0, 0);

		// clothingcatalogPage17Buy2Button
		const clothingcatalogPage17Buy2Button = this.add.zone(468, 80, 297, 154);
		clothingcatalogPage17Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage17Buy3
		const clothingcatalogPage17Buy3 = this.add.image(556, 278, "clothingcatalog", "clothingcatalog/page17Buy3");
		clothingcatalogPage17Buy3.setOrigin(0, 0);

		// clothingcatalogPage17Buy3Button
		const clothingcatalogPage17Buy3Button = this.add.zone(556, 278, 368, 132);
		clothingcatalogPage17Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage17Buy4
		const clothingcatalogPage17Buy4 = this.add.image(777, 139, "clothingcatalog", "clothingcatalog/page17Buy4");
		clothingcatalogPage17Buy4.setOrigin(0, 0);

		// clothingcatalogPage17Buy4Button
		const clothingcatalogPage17Buy4Button = this.add.zone(777, 139, 160, 169);
		clothingcatalogPage17Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage17Buy5
		const clothingcatalogPage17Buy5 = this.add.image(977, 179, "clothingcatalog", "clothingcatalog/page17Buy5");
		clothingcatalogPage17Buy5.setOrigin(0, 0);

		// clothingcatalogPage17Buy5Button
		const clothingcatalogPage17Buy5Button = this.add.zone(977, 179, 279, 204);
		clothingcatalogPage17Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage17Buy6
		const clothingcatalogPage17Buy6 = this.add.image(1004, 487, "clothingcatalog", "clothingcatalog/page17Buy6");
		clothingcatalogPage17Buy6.setOrigin(0, 0);

		// clothingcatalogPage17Buy6Button
		const clothingcatalogPage17Buy6Button = this.add.zone(1004, 487, 305, 138);
		clothingcatalogPage17Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage17Art2
		const clothingcatalogPage17Art2 = this.add.image(205, 46, "clothingcatalog", "clothingcatalog/page17Art2");
		clothingcatalogPage17Art2.setOrigin(0, 0);

		// clothingcatalogPage17Previous
		const clothingcatalogPage17Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page17Previous");
		clothingcatalogPage17Previous.setOrigin(0, 0);

		// clothingcatalogPage17PreviousButton
		const clothingcatalogPage17PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage17PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage17Next
		const clothingcatalogPage17Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page17Next");
		clothingcatalogPage17Next.setOrigin(0, 0);

		// clothingcatalogPage17NextButton
		const clothingcatalogPage17NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage17NextButton.setOrigin(0, 0);

		// clothingcatalogPage17Coins
		const clothingcatalogPage17Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage17Close
		const clothingcatalogPage17Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page17Close");
		clothingcatalogPage17Close.setOrigin(0, 0);

		// clothingcatalogPage17CloseButton
		const clothingcatalogPage17CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage17CloseButton.setOrigin(0, 0);

		// clothingcatalogPage17SecretButton
		const clothingcatalogPage17SecretButton = this.add.zone(885, 105, 50, 84);
		clothingcatalogPage17SecretButton.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame1
		const clothingcatalogPage17SecretClipFrame1 = this.add.container(0, 0);

		// clothingcatalogPage17SecretClipFrame2Light11Button
		const clothingcatalogPage17SecretClipFrame2Light11Button = this.add.zone(527, 184, 409, 386);
		clothingcatalogPage17SecretClipFrame2Light11Button.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2Art1
		const clothingcatalogPage17SecretClipFrame2Art1 = this.add.image(519, 178, "clothingcatalog", "clothingcatalog/page17SecretClipFrame2Art1");
		clothingcatalogPage17SecretClipFrame2Art1.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2Buy
		const clothingcatalogPage17SecretClipFrame2Buy = this.add.image(772, 413, "clothingcatalog", "clothingcatalog/page17SecretClipFrame2Buy");
		clothingcatalogPage17SecretClipFrame2Buy.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2BuyButton
		const clothingcatalogPage17SecretClipFrame2BuyButton = this.add.zone(772, 413, 151, 84);
		clothingcatalogPage17SecretClipFrame2BuyButton.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2Art2
		const clothingcatalogPage17SecretClipFrame2Art2 = this.add.image(555, 199, "clothingcatalog", "clothingcatalog/page17SecretClipFrame2Art2");
		clothingcatalogPage17SecretClipFrame2Art2.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2Light12
		const clothingcatalogPage17SecretClipFrame2Light12 = this.add.image(795, 509, "clothingcatalog", "clothingcatalog/page17SecretClipFrame2Light12");
		clothingcatalogPage17SecretClipFrame2Light12.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2Light12Button
		const clothingcatalogPage17SecretClipFrame2Light12Button = this.add.zone(790, 505, 140, 43);
		clothingcatalogPage17SecretClipFrame2Light12Button.setOrigin(0, 0);

		// clothingcatalogPage17SecretClipFrame2
		const clothingcatalogPage17SecretClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage17SecretClipFrame2Light11Button,
			clothingcatalogPage17SecretClipFrame2Art1,
			clothingcatalogPage17SecretClipFrame2Buy,
			clothingcatalogPage17SecretClipFrame2BuyButton,
			clothingcatalogPage17SecretClipFrame2Art2,
			clothingcatalogPage17SecretClipFrame2Light12,
			clothingcatalogPage17SecretClipFrame2Light12Button
		]);

		// clothingcatalogPage17
		const clothingcatalogPage17 = this.add.container(0, 0, [
			clothingcatalogPage17Art1,
			clothingcatalogPage17Buy1,
			clothingcatalogPage17Buy1Button,
			clothingcatalogPage17Buy2,
			clothingcatalogPage17Buy2Button,
			clothingcatalogPage17Buy3,
			clothingcatalogPage17Buy3Button,
			clothingcatalogPage17Buy4,
			clothingcatalogPage17Buy4Button,
			clothingcatalogPage17Buy5,
			clothingcatalogPage17Buy5Button,
			clothingcatalogPage17Buy6,
			clothingcatalogPage17Buy6Button,
			clothingcatalogPage17Art2,
			clothingcatalogPage17Previous,
			clothingcatalogPage17PreviousButton,
			clothingcatalogPage17Next,
			clothingcatalogPage17NextButton,
			clothingcatalogPage17Coins,
			clothingcatalogPage17Close,
			clothingcatalogPage17CloseButton,
			clothingcatalogPage17SecretButton,
			clothingcatalogPage17SecretClipFrame1,
			clothingcatalogPage17SecretClipFrame2
		]);
		clothingcatalogPage17.visible = false;

		// clothingcatalogPage18Art1
		const clothingcatalogPage18Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page18Art1");
		clothingcatalogPage18Art1.setOrigin(0, 0);

		// clothingcatalogPage18Buy1
		const clothingcatalogPage18Buy1 = this.add.image(236, 241, "clothingcatalog", "clothingcatalog/page18Buy1");
		clothingcatalogPage18Buy1.setOrigin(0, 0);

		// clothingcatalogPage18Buy1Button
		const clothingcatalogPage18Buy1Button = this.add.zone(236, 241, 305, 145);
		clothingcatalogPage18Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage18Buy2
		const clothingcatalogPage18Buy2 = this.add.image(316, 530, "clothingcatalog", "clothingcatalog/page18Buy2");
		clothingcatalogPage18Buy2.setOrigin(0, 0);

		// clothingcatalogPage18Buy2Button
		const clothingcatalogPage18Buy2Button = this.add.zone(316, 530, 379, 119);
		clothingcatalogPage18Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage18Buy3
		const clothingcatalogPage18Buy3 = this.add.image(455, 192, "clothingcatalog", "clothingcatalog/page18Buy3");
		clothingcatalogPage18Buy3.setOrigin(0, 0);

		// clothingcatalogPage18Buy3Button
		const clothingcatalogPage18Buy3Button = this.add.zone(455, 192, 227, 230);
		clothingcatalogPage18Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage18Buy4
		const clothingcatalogPage18Buy4 = this.add.image(918, 151, "clothingcatalog", "clothingcatalog/page18Buy4");
		clothingcatalogPage18Buy4.setOrigin(0, 0);

		// clothingcatalogPage18Buy4Button
		const clothingcatalogPage18Buy4Button = this.add.zone(918, 151, 302, 164);
		clothingcatalogPage18Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage18Buy5
		const clothingcatalogPage18Buy5 = this.add.image(991, 334, "clothingcatalog", "clothingcatalog/page18Buy5");
		clothingcatalogPage18Buy5.setOrigin(0, 0);

		// clothingcatalogPage18Buy5Button
		const clothingcatalogPage18Buy5Button = this.add.zone(991, 334, 292, 125);
		clothingcatalogPage18Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage18Buy6
		const clothingcatalogPage18Buy6 = this.add.image(751, 520, "clothingcatalog", "clothingcatalog/page18Buy6");
		clothingcatalogPage18Buy6.setOrigin(0, 0);

		// clothingcatalogPage18Buy6Button
		const clothingcatalogPage18Buy6Button = this.add.zone(751, 520, 290, 186);
		clothingcatalogPage18Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage18Art2
		const clothingcatalogPage18Art2 = this.add.image(205, 46, "clothingcatalog", "clothingcatalog/page18Art2");
		clothingcatalogPage18Art2.setOrigin(0, 0);

		// clothingcatalogPage18Previous
		const clothingcatalogPage18Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page18Previous");
		clothingcatalogPage18Previous.setOrigin(0, 0);

		// clothingcatalogPage18PreviousButton
		const clothingcatalogPage18PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage18PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage18Next
		const clothingcatalogPage18Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page18Next");
		clothingcatalogPage18Next.setOrigin(0, 0);

		// clothingcatalogPage18NextButton
		const clothingcatalogPage18NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage18NextButton.setOrigin(0, 0);

		// clothingcatalogPage18Coins
		const clothingcatalogPage18Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage18Close
		const clothingcatalogPage18Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page18Close");
		clothingcatalogPage18Close.setOrigin(0, 0);

		// clothingcatalogPage18CloseButton
		const clothingcatalogPage18CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage18CloseButton.setOrigin(0, 0);

		// clothingcatalogPage18
		const clothingcatalogPage18 = this.add.container(0, 0, [
			clothingcatalogPage18Art1,
			clothingcatalogPage18Buy1,
			clothingcatalogPage18Buy1Button,
			clothingcatalogPage18Buy2,
			clothingcatalogPage18Buy2Button,
			clothingcatalogPage18Buy3,
			clothingcatalogPage18Buy3Button,
			clothingcatalogPage18Buy4,
			clothingcatalogPage18Buy4Button,
			clothingcatalogPage18Buy5,
			clothingcatalogPage18Buy5Button,
			clothingcatalogPage18Buy6,
			clothingcatalogPage18Buy6Button,
			clothingcatalogPage18Art2,
			clothingcatalogPage18Previous,
			clothingcatalogPage18PreviousButton,
			clothingcatalogPage18Next,
			clothingcatalogPage18NextButton,
			clothingcatalogPage18Coins,
			clothingcatalogPage18Close,
			clothingcatalogPage18CloseButton
		]);
		clothingcatalogPage18.visible = false;

		// clothingcatalogPage19Art1
		const clothingcatalogPage19Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page19Art1");
		clothingcatalogPage19Art1.setOrigin(0, 0);

		// clothingcatalogPage19LettermanjacketClipFrame1Art
		const clothingcatalogPage19LettermanjacketClipFrame1Art = this.add.image(251, 281, "clothingcatalog", "clothingcatalog/page19LettermanjacketClipFrame1Art");
		clothingcatalogPage19LettermanjacketClipFrame1Art.setOrigin(0, 0);

		// clothingcatalogPage19LettermanjacketClipFrame1
		const clothingcatalogPage19LettermanjacketClipFrame1 = this.add.container(0, 0, [
			clothingcatalogPage19LettermanjacketClipFrame1Art
		]);

		// clothingcatalogPage19LettermanjacketClipFrame2Art
		const clothingcatalogPage19LettermanjacketClipFrame2Art = this.add.image(251, 281, "clothingcatalog", "clothingcatalog/page19LettermanjacketClipFrame2Art");
		clothingcatalogPage19LettermanjacketClipFrame2Art.setOrigin(0, 0);

		// clothingcatalogPage19LettermanjacketClipFrame2
		const clothingcatalogPage19LettermanjacketClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage19LettermanjacketClipFrame2Art
		]);

		// clothingcatalogPage19LettermanjacketClipFrame3Art
		const clothingcatalogPage19LettermanjacketClipFrame3Art = this.add.image(251, 281, "clothingcatalog", "clothingcatalog/page19LettermanjacketClipFrame3Art");
		clothingcatalogPage19LettermanjacketClipFrame3Art.setOrigin(0, 0);

		// clothingcatalogPage19LettermanjacketClipFrame3
		const clothingcatalogPage19LettermanjacketClipFrame3 = this.add.container(0, 0, [
			clothingcatalogPage19LettermanjacketClipFrame3Art
		]);

		// clothingcatalogPage19LettermanjacketClipFrame4Art
		const clothingcatalogPage19LettermanjacketClipFrame4Art = this.add.image(251, 281, "clothingcatalog", "clothingcatalog/page19LettermanjacketClipFrame4Art");
		clothingcatalogPage19LettermanjacketClipFrame4Art.setOrigin(0, 0);

		// clothingcatalogPage19LettermanjacketClipFrame4
		const clothingcatalogPage19LettermanjacketClipFrame4 = this.add.container(0, 0, [
			clothingcatalogPage19LettermanjacketClipFrame4Art
		]);

		// clothingcatalogPage19BaseballcapClipFrame1Art
		const clothingcatalogPage19BaseballcapClipFrame1Art = this.add.image(275, 147, "clothingcatalog", "clothingcatalog/page19BaseballcapClipFrame1Art");
		clothingcatalogPage19BaseballcapClipFrame1Art.setOrigin(0, 0);

		// clothingcatalogPage19BaseballcapClipFrame1
		const clothingcatalogPage19BaseballcapClipFrame1 = this.add.container(0, 0, [
			clothingcatalogPage19BaseballcapClipFrame1Art
		]);

		// clothingcatalogPage19BaseballcapClipFrame2Art
		const clothingcatalogPage19BaseballcapClipFrame2Art = this.add.image(275, 147, "clothingcatalog", "clothingcatalog/page19BaseballcapClipFrame2Art");
		clothingcatalogPage19BaseballcapClipFrame2Art.setOrigin(0, 0);

		// clothingcatalogPage19BaseballcapClipFrame2
		const clothingcatalogPage19BaseballcapClipFrame2 = this.add.container(0, 0, [
			clothingcatalogPage19BaseballcapClipFrame2Art
		]);

		// clothingcatalogPage19BaseballcapClipFrame3Art
		const clothingcatalogPage19BaseballcapClipFrame3Art = this.add.image(275, 147, "clothingcatalog", "clothingcatalog/page19BaseballcapClipFrame3Art");
		clothingcatalogPage19BaseballcapClipFrame3Art.setOrigin(0, 0);

		// clothingcatalogPage19BaseballcapClipFrame3
		const clothingcatalogPage19BaseballcapClipFrame3 = this.add.container(0, 0, [
			clothingcatalogPage19BaseballcapClipFrame3Art
		]);

		// clothingcatalogPage19BaseballcapClipFrame4Art
		const clothingcatalogPage19BaseballcapClipFrame4Art = this.add.image(275, 147, "clothingcatalog", "clothingcatalog/page19BaseballcapClipFrame4Art");
		clothingcatalogPage19BaseballcapClipFrame4Art.setOrigin(0, 0);

		// clothingcatalogPage19BaseballcapClipFrame4
		const clothingcatalogPage19BaseballcapClipFrame4 = this.add.container(0, 0, [
			clothingcatalogPage19BaseballcapClipFrame4Art
		]);

		// clothingcatalogPage19Art2
		const clothingcatalogPage19Art2 = this.add.image(205, 39, "clothingcatalog", "clothingcatalog/page19Art2");
		clothingcatalogPage19Art2.setOrigin(0, 0);

		// clothingcatalogPage19Buy1
		const clothingcatalogPage19Buy1 = this.add.image(883, 133, "clothingcatalog", "clothingcatalog/page19Buy1");
		clothingcatalogPage19Buy1.setOrigin(0, 0);

		// clothingcatalogPage19Buy1Button
		const clothingcatalogPage19Buy1Button = this.add.zone(883, 133, 83, 45);
		clothingcatalogPage19Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy2
		const clothingcatalogPage19Buy2 = this.add.image(821, 277, "clothingcatalog", "clothingcatalog/page19Buy2");
		clothingcatalogPage19Buy2.setOrigin(0, 0);

		// clothingcatalogPage19Buy2Button
		const clothingcatalogPage19Buy2Button = this.add.zone(821, 277, 76, 64);
		clothingcatalogPage19Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy3
		const clothingcatalogPage19Buy3 = this.add.image(1085, 264, "clothingcatalog", "clothingcatalog/page19Buy3");
		clothingcatalogPage19Buy3.setOrigin(0, 0);

		// clothingcatalogPage19Buy3Button
		const clothingcatalogPage19Buy3Button = this.add.zone(1085, 264, 82, 51);
		clothingcatalogPage19Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy4
		const clothingcatalogPage19Buy4 = this.add.image(1023, 389, "clothingcatalog", "clothingcatalog/page19Buy4");
		clothingcatalogPage19Buy4.setOrigin(0, 0);

		// clothingcatalogPage19Buy4Button
		const clothingcatalogPage19Buy4Button = this.add.zone(1023, 389, 81, 51);
		clothingcatalogPage19Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy5
		const clothingcatalogPage19Buy5 = this.add.image(826, 401, "clothingcatalog", "clothingcatalog/page19Buy5");
		clothingcatalogPage19Buy5.setOrigin(0, 0);

		// clothingcatalogPage19Buy5Button
		const clothingcatalogPage19Buy5Button = this.add.zone(826, 401, 73, 68);
		clothingcatalogPage19Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy6
		const clothingcatalogPage19Buy6 = this.add.image(813, 529, "clothingcatalog", "clothingcatalog/page19Buy6");
		clothingcatalogPage19Buy6.setOrigin(0, 0);

		// clothingcatalogPage19Buy6Button
		const clothingcatalogPage19Buy6Button = this.add.zone(813, 529, 81, 52);
		clothingcatalogPage19Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy7
		const clothingcatalogPage19Buy7 = this.add.image(1096, 518, "clothingcatalog", "clothingcatalog/page19Buy7");
		clothingcatalogPage19Buy7.setOrigin(0, 0);

		// clothingcatalogPage19Buy7Button
		const clothingcatalogPage19Buy7Button = this.add.zone(1096, 518, 82, 47);
		clothingcatalogPage19Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage19Buy8
		const clothingcatalogPage19Buy8 = this.add.image(1021, 658, "clothingcatalog", "clothingcatalog/page19Buy8");
		clothingcatalogPage19Buy8.setOrigin(0, 0);

		// clothingcatalogPage19Buy8Button
		const clothingcatalogPage19Buy8Button = this.add.zone(1021, 658, 82, 53);
		clothingcatalogPage19Buy8Button.setOrigin(0, 0);

		// clothingcatalogPage19Art3
		const clothingcatalogPage19Art3 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page19Art3");
		clothingcatalogPage19Art3.setOrigin(0, 0);

		// clothingcatalogPage19Previous
		const clothingcatalogPage19Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page19Previous");
		clothingcatalogPage19Previous.setOrigin(0, 0);

		// clothingcatalogPage19PreviousButton
		const clothingcatalogPage19PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage19PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage19Next
		const clothingcatalogPage19Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page19Next");
		clothingcatalogPage19Next.setOrigin(0, 0);

		// clothingcatalogPage19NextButton
		const clothingcatalogPage19NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage19NextButton.setOrigin(0, 0);

		// clothingcatalogPage19Coins
		const clothingcatalogPage19Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage19Close
		const clothingcatalogPage19Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page19Close");
		clothingcatalogPage19Close.setOrigin(0, 0);

		// clothingcatalogPage19CloseButton
		const clothingcatalogPage19CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage19CloseButton.setOrigin(0, 0);

		// clothingcatalogPage19
		const clothingcatalogPage19 = this.add.container(0, 0, [
			clothingcatalogPage19Art1,
			clothingcatalogPage19LettermanjacketClipFrame1,
			clothingcatalogPage19LettermanjacketClipFrame2,
			clothingcatalogPage19LettermanjacketClipFrame3,
			clothingcatalogPage19LettermanjacketClipFrame4,
			clothingcatalogPage19BaseballcapClipFrame1,
			clothingcatalogPage19BaseballcapClipFrame2,
			clothingcatalogPage19BaseballcapClipFrame3,
			clothingcatalogPage19BaseballcapClipFrame4,
			clothingcatalogPage19Art2,
			clothingcatalogPage19Buy1,
			clothingcatalogPage19Buy1Button,
			clothingcatalogPage19Buy2,
			clothingcatalogPage19Buy2Button,
			clothingcatalogPage19Buy3,
			clothingcatalogPage19Buy3Button,
			clothingcatalogPage19Buy4,
			clothingcatalogPage19Buy4Button,
			clothingcatalogPage19Buy5,
			clothingcatalogPage19Buy5Button,
			clothingcatalogPage19Buy6,
			clothingcatalogPage19Buy6Button,
			clothingcatalogPage19Buy7,
			clothingcatalogPage19Buy7Button,
			clothingcatalogPage19Buy8,
			clothingcatalogPage19Buy8Button,
			clothingcatalogPage19Art3,
			clothingcatalogPage19Previous,
			clothingcatalogPage19PreviousButton,
			clothingcatalogPage19Next,
			clothingcatalogPage19NextButton,
			clothingcatalogPage19Coins,
			clothingcatalogPage19Close,
			clothingcatalogPage19CloseButton
		]);
		clothingcatalogPage19.visible = false;

		// clothingcatalogPage20Art1
		const clothingcatalogPage20Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page20Art1");
		clothingcatalogPage20Art1.setOrigin(0, 0);

		// clothingcatalogPage20Buy1
		const clothingcatalogPage20Buy1 = this.add.image(817, 264, "clothingcatalog", "clothingcatalog/page20Buy1Over");
		clothingcatalogPage20Buy1.setOrigin(0, 0);
		clothingcatalogPage20Buy1.visible = false;

		// clothingcatalogPage20Buy1Button
		const clothingcatalogPage20Buy1Button = this.add.zone(817, 264, 224, 225);
		clothingcatalogPage20Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage20Art2
		const clothingcatalogPage20Art2 = this.add.image(205, 69, "clothingcatalog", "clothingcatalog/page20Art2");
		clothingcatalogPage20Art2.setOrigin(0, 0);

		// clothingcatalogPage20Buy2
		const clothingcatalogPage20Buy2 = this.add.image(1059, 510, "clothingcatalog", "clothingcatalog/page20Buy2Over");
		clothingcatalogPage20Buy2.setOrigin(0, 0);
		clothingcatalogPage20Buy2.visible = false;

		// clothingcatalogPage20Buy2Button
		const clothingcatalogPage20Buy2Button = this.add.zone(1059, 510, 224, 225);
		clothingcatalogPage20Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage20Buy3
		const clothingcatalogPage20Buy3 = this.add.image(817, 509, "clothingcatalog", "clothingcatalog/page20Buy3Over");
		clothingcatalogPage20Buy3.setOrigin(0, 0);
		clothingcatalogPage20Buy3.visible = false;

		// clothingcatalogPage20Buy3Button
		const clothingcatalogPage20Buy3Button = this.add.zone(817, 509, 224, 225);
		clothingcatalogPage20Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage20Art3
		const clothingcatalogPage20Art3 = this.add.image(828, 310, "clothingcatalog", "clothingcatalog/page20Art3");
		clothingcatalogPage20Art3.setOrigin(0, 0);

		// clothingcatalogPage20Buy4
		const clothingcatalogPage20Buy4 = this.add.image(1057, 265, "clothingcatalog", "clothingcatalog/page20Buy4Over");
		clothingcatalogPage20Buy4.setOrigin(0, 0);
		clothingcatalogPage20Buy4.visible = false;

		// clothingcatalogPage20Buy4Button
		const clothingcatalogPage20Buy4Button = this.add.zone(1057, 265, 224, 224);
		clothingcatalogPage20Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage20Art4
		const clothingcatalogPage20Art4 = this.add.image(1067, 273, "clothingcatalog", "clothingcatalog/page20Art4");
		clothingcatalogPage20Art4.setOrigin(0, 0);

		// clothingcatalogPage20Buy5
		const clothingcatalogPage20Buy5 = this.add.image(537, 144, "clothingcatalog", "clothingcatalog/page20Buy5");
		clothingcatalogPage20Buy5.setOrigin(0, 0);

		// clothingcatalogPage20Buy5Button
		const clothingcatalogPage20Buy5Button = this.add.zone(537, 144, 199, 141);
		clothingcatalogPage20Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage20Buy6
		const clothingcatalogPage20Buy6 = this.add.image(249, 140, "clothingcatalog", "clothingcatalog/page20Buy6");
		clothingcatalogPage20Buy6.setOrigin(0, 0);

		// clothingcatalogPage20Buy6Button
		const clothingcatalogPage20Buy6Button = this.add.zone(249, 140, 242, 168);
		clothingcatalogPage20Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage20Buy7
		const clothingcatalogPage20Buy7 = this.add.image(346, 504, "clothingcatalog", "clothingcatalog/page20Buy7");
		clothingcatalogPage20Buy7.setOrigin(0, 0);

		// clothingcatalogPage20Buy7Button
		const clothingcatalogPage20Buy7Button = this.add.zone(346, 504, 333, 112);
		clothingcatalogPage20Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage20Art5
		const clothingcatalogPage20Art5 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page20Art5");
		clothingcatalogPage20Art5.setOrigin(0, 0);

		// clothingcatalogPage20Previous
		const clothingcatalogPage20Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page20Previous");
		clothingcatalogPage20Previous.setOrigin(0, 0);

		// clothingcatalogPage20PreviousButton
		const clothingcatalogPage20PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage20PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage20Next
		const clothingcatalogPage20Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page20Next");
		clothingcatalogPage20Next.setOrigin(0, 0);

		// clothingcatalogPage20NextButton
		const clothingcatalogPage20NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage20NextButton.setOrigin(0, 0);

		// clothingcatalogPage20Coins
		const clothingcatalogPage20Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage20Close
		const clothingcatalogPage20Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page20Close");
		clothingcatalogPage20Close.setOrigin(0, 0);

		// clothingcatalogPage20CloseButton
		const clothingcatalogPage20CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage20CloseButton.setOrigin(0, 0);

		// clothingcatalogPage20
		const clothingcatalogPage20 = this.add.container(0, 0, [
			clothingcatalogPage20Art1,
			clothingcatalogPage20Buy1,
			clothingcatalogPage20Buy1Button,
			clothingcatalogPage20Art2,
			clothingcatalogPage20Buy2,
			clothingcatalogPage20Buy2Button,
			clothingcatalogPage20Buy3,
			clothingcatalogPage20Buy3Button,
			clothingcatalogPage20Art3,
			clothingcatalogPage20Buy4,
			clothingcatalogPage20Buy4Button,
			clothingcatalogPage20Art4,
			clothingcatalogPage20Buy5,
			clothingcatalogPage20Buy5Button,
			clothingcatalogPage20Buy6,
			clothingcatalogPage20Buy6Button,
			clothingcatalogPage20Buy7,
			clothingcatalogPage20Buy7Button,
			clothingcatalogPage20Art5,
			clothingcatalogPage20Previous,
			clothingcatalogPage20PreviousButton,
			clothingcatalogPage20Next,
			clothingcatalogPage20NextButton,
			clothingcatalogPage20Coins,
			clothingcatalogPage20Close,
			clothingcatalogPage20CloseButton
		]);
		clothingcatalogPage20.visible = false;

		// clothingcatalogPage21Art1
		const clothingcatalogPage21Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page21Art1");
		clothingcatalogPage21Art1.setOrigin(0, 0);

		// clothingcatalogPage21Buy1
		const clothingcatalogPage21Buy1 = this.add.image(817, 264, "clothingcatalog", "clothingcatalog/page21Buy1Over");
		clothingcatalogPage21Buy1.setOrigin(0, 0);
		clothingcatalogPage21Buy1.visible = false;

		// clothingcatalogPage21Buy1Button
		const clothingcatalogPage21Buy1Button = this.add.zone(817, 264, 224, 225);
		clothingcatalogPage21Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage21Art2
		const clothingcatalogPage21Art2 = this.add.image(827, 275, "clothingcatalog", "clothingcatalog/page21Art2");
		clothingcatalogPage21Art2.setOrigin(0, 0);

		// clothingcatalogPage21Buy2
		const clothingcatalogPage21Buy2 = this.add.image(1059, 510, "clothingcatalog", "clothingcatalog/page21Buy2Over");
		clothingcatalogPage21Buy2.setOrigin(0, 0);
		clothingcatalogPage21Buy2.visible = false;

		// clothingcatalogPage21Buy2Button
		const clothingcatalogPage21Buy2Button = this.add.zone(1059, 510, 224, 225);
		clothingcatalogPage21Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage21Buy3
		const clothingcatalogPage21Buy3 = this.add.image(817, 509, "clothingcatalog", "clothingcatalog/page21Buy3Over");
		clothingcatalogPage21Buy3.setOrigin(0, 0);
		clothingcatalogPage21Buy3.visible = false;

		// clothingcatalogPage21Buy3Button
		const clothingcatalogPage21Buy3Button = this.add.zone(817, 509, 224, 225);
		clothingcatalogPage21Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage21Art3
		const clothingcatalogPage21Art3 = this.add.image(827, 310, "clothingcatalog", "clothingcatalog/page21Art3");
		clothingcatalogPage21Art3.setOrigin(0, 0);

		// clothingcatalogPage21Buy4
		const clothingcatalogPage21Buy4 = this.add.image(1057, 265, "clothingcatalog", "clothingcatalog/page21Buy4Over");
		clothingcatalogPage21Buy4.setOrigin(0, 0);
		clothingcatalogPage21Buy4.visible = false;

		// clothingcatalogPage21Buy4Button
		const clothingcatalogPage21Buy4Button = this.add.zone(1057, 265, 224, 224);
		clothingcatalogPage21Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage21Art4
		const clothingcatalogPage21Art4 = this.add.image(1067, 274, "clothingcatalog", "clothingcatalog/page21Art4");
		clothingcatalogPage21Art4.setOrigin(0, 0);

		// clothingcatalogPage21Buy5
		const clothingcatalogPage21Buy5 = this.add.image(241, 269, "clothingcatalog", "clothingcatalog/page21Buy5Over");
		clothingcatalogPage21Buy5.setOrigin(0, 0);
		clothingcatalogPage21Buy5.visible = false;

		// clothingcatalogPage21Buy5Button
		const clothingcatalogPage21Buy5Button = this.add.zone(241, 269, 224, 225);
		clothingcatalogPage21Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage21Buy6
		const clothingcatalogPage21Buy6 = this.add.image(485, 268, "clothingcatalog", "clothingcatalog/page21Buy6Over");
		clothingcatalogPage21Buy6.setOrigin(0, 0);
		clothingcatalogPage21Buy6.visible = false;

		// clothingcatalogPage21Buy6Button
		const clothingcatalogPage21Buy6Button = this.add.zone(485, 268, 224, 225);
		clothingcatalogPage21Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage21Buy7
		const clothingcatalogPage21Buy7 = this.add.image(483, 509, "clothingcatalog", "clothingcatalog/page21Buy7Over");
		clothingcatalogPage21Buy7.setOrigin(0, 0);
		clothingcatalogPage21Buy7.visible = false;

		// clothingcatalogPage21Buy7Button
		const clothingcatalogPage21Buy7Button = this.add.zone(483, 509, 224, 225);
		clothingcatalogPage21Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage21Buy8
		const clothingcatalogPage21Buy8 = this.add.image(241, 508, "clothingcatalog", "clothingcatalog/page21Buy8Over");
		clothingcatalogPage21Buy8.setOrigin(0, 0);
		clothingcatalogPage21Buy8.visible = false;

		// clothingcatalogPage21Buy8Button
		const clothingcatalogPage21Buy8Button = this.add.zone(241, 508, 224, 225);
		clothingcatalogPage21Buy8Button.setOrigin(0, 0);

		// clothingcatalogPage21Art5
		const clothingcatalogPage21Art5 = this.add.image(250, 46, "clothingcatalog", "clothingcatalog/page21Art5");
		clothingcatalogPage21Art5.setOrigin(0, 0);

		// clothingcatalogPage21Previous
		const clothingcatalogPage21Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page21Previous");
		clothingcatalogPage21Previous.setOrigin(0, 0);

		// clothingcatalogPage21PreviousButton
		const clothingcatalogPage21PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage21PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage21Next
		const clothingcatalogPage21Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page21Next");
		clothingcatalogPage21Next.setOrigin(0, 0);

		// clothingcatalogPage21NextButton
		const clothingcatalogPage21NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage21NextButton.setOrigin(0, 0);

		// clothingcatalogPage21Coins
		const clothingcatalogPage21Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage21Close
		const clothingcatalogPage21Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page21Close");
		clothingcatalogPage21Close.setOrigin(0, 0);

		// clothingcatalogPage21CloseButton
		const clothingcatalogPage21CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage21CloseButton.setOrigin(0, 0);

		// clothingcatalogPage21
		const clothingcatalogPage21 = this.add.container(0, 0, [
			clothingcatalogPage21Art1,
			clothingcatalogPage21Buy1,
			clothingcatalogPage21Buy1Button,
			clothingcatalogPage21Art2,
			clothingcatalogPage21Buy2,
			clothingcatalogPage21Buy2Button,
			clothingcatalogPage21Buy3,
			clothingcatalogPage21Buy3Button,
			clothingcatalogPage21Art3,
			clothingcatalogPage21Buy4,
			clothingcatalogPage21Buy4Button,
			clothingcatalogPage21Art4,
			clothingcatalogPage21Buy5,
			clothingcatalogPage21Buy5Button,
			clothingcatalogPage21Buy6,
			clothingcatalogPage21Buy6Button,
			clothingcatalogPage21Buy7,
			clothingcatalogPage21Buy7Button,
			clothingcatalogPage21Buy8,
			clothingcatalogPage21Buy8Button,
			clothingcatalogPage21Art5,
			clothingcatalogPage21Previous,
			clothingcatalogPage21PreviousButton,
			clothingcatalogPage21Next,
			clothingcatalogPage21NextButton,
			clothingcatalogPage21Coins,
			clothingcatalogPage21Close,
			clothingcatalogPage21CloseButton
		]);
		clothingcatalogPage21.visible = false;

		// clothingcatalogPage22Art1
		const clothingcatalogPage22Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page22Art1");
		clothingcatalogPage22Art1.setOrigin(0, 0);

		// clothingcatalogPage22Buy1
		const clothingcatalogPage22Buy1 = this.add.image(573, 322, "clothingcatalog", "clothingcatalog/page22Buy1Over");
		clothingcatalogPage22Buy1.setOrigin(0, 0);
		clothingcatalogPage22Buy1.visible = false;

		// clothingcatalogPage22Buy1Button
		const clothingcatalogPage22Buy1Button = this.add.zone(573, 322, 106, 105);
		clothingcatalogPage22Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy2
		const clothingcatalogPage22Buy2 = this.add.image(421, 154, "clothingcatalog", "clothingcatalog/page22Buy2Over");
		clothingcatalogPage22Buy2.setOrigin(0, 0);
		clothingcatalogPage22Buy2.visible = false;

		// clothingcatalogPage22Buy2Button
		const clothingcatalogPage22Buy2Button = this.add.zone(421, 154, 106, 106);
		clothingcatalogPage22Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy3
		const clothingcatalogPage22Buy3 = this.add.image(1141, 154, "clothingcatalog", "clothingcatalog/page22Buy3Over");
		clothingcatalogPage22Buy3.setOrigin(0, 0);
		clothingcatalogPage22Buy3.visible = false;

		// clothingcatalogPage22Buy3Button
		const clothingcatalogPage22Buy3Button = this.add.zone(1141, 154, 105, 106);
		clothingcatalogPage22Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy4
		const clothingcatalogPage22Buy4 = this.add.image(571, 152, "clothingcatalog", "clothingcatalog/page22Buy4Over");
		clothingcatalogPage22Buy4.setOrigin(0, 0);
		clothingcatalogPage22Buy4.visible = false;

		// clothingcatalogPage22Buy4Button
		const clothingcatalogPage22Buy4Button = this.add.zone(571, 152, 105, 106);
		clothingcatalogPage22Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy5
		const clothingcatalogPage22Buy5 = this.add.image(422, 322, "clothingcatalog", "clothingcatalog/page22Buy5Over");
		clothingcatalogPage22Buy5.setOrigin(0, 0);
		clothingcatalogPage22Buy5.visible = false;

		// clothingcatalogPage22Buy5Button
		const clothingcatalogPage22Buy5Button = this.add.zone(422, 322, 106, 105);
		clothingcatalogPage22Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy6
		const clothingcatalogPage22Buy6 = this.add.image(423, 487, "clothingcatalog", "clothingcatalog/page22Buy6Over");
		clothingcatalogPage22Buy6.setOrigin(0, 0);
		clothingcatalogPage22Buy6.visible = false;

		// clothingcatalogPage22Buy6Button
		const clothingcatalogPage22Buy6Button = this.add.zone(423, 487, 105, 106);
		clothingcatalogPage22Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy7
		const clothingcatalogPage22Buy7 = this.add.image(270, 649, "clothingcatalog", "clothingcatalog/page22Buy7Over");
		clothingcatalogPage22Buy7.setOrigin(0, 0);
		clothingcatalogPage22Buy7.visible = false;

		// clothingcatalogPage22Buy7Button
		const clothingcatalogPage22Buy7Button = this.add.zone(270, 649, 106, 106);
		clothingcatalogPage22Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy8
		const clothingcatalogPage22Buy8 = this.add.image(573, 649, "clothingcatalog", "clothingcatalog/page22Buy8Over");
		clothingcatalogPage22Buy8.setOrigin(0, 0);
		clothingcatalogPage22Buy8.visible = false;

		// clothingcatalogPage22Buy8Button
		const clothingcatalogPage22Buy8Button = this.add.zone(573, 649, 106, 106);
		clothingcatalogPage22Buy8Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy9
		const clothingcatalogPage22Buy9 = this.add.image(843, 153, "clothingcatalog", "clothingcatalog/page22Buy9Over");
		clothingcatalogPage22Buy9.setOrigin(0, 0);
		clothingcatalogPage22Buy9.visible = false;

		// clothingcatalogPage22Buy9Button
		const clothingcatalogPage22Buy9Button = this.add.zone(843, 153, 106, 106);
		clothingcatalogPage22Buy9Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy10
		const clothingcatalogPage22Buy10 = this.add.image(991, 154, "clothingcatalog", "clothingcatalog/page22Buy10Over");
		clothingcatalogPage22Buy10.setOrigin(0, 0);
		clothingcatalogPage22Buy10.visible = false;

		// clothingcatalogPage22Buy10Button
		const clothingcatalogPage22Buy10Button = this.add.zone(991, 154, 106, 106);
		clothingcatalogPage22Buy10Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy11
		const clothingcatalogPage22Buy11 = this.add.image(845, 486, "clothingcatalog", "clothingcatalog/page22Buy11Over");
		clothingcatalogPage22Buy11.setOrigin(0, 0);
		clothingcatalogPage22Buy11.visible = false;

		// clothingcatalogPage22Buy11Button
		const clothingcatalogPage22Buy11Button = this.add.zone(845, 486, 105, 106);
		clothingcatalogPage22Buy11Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy12
		const clothingcatalogPage22Buy12 = this.add.image(840, 648, "clothingcatalog", "clothingcatalog/page22Buy12Over");
		clothingcatalogPage22Buy12.setOrigin(0, 0);
		clothingcatalogPage22Buy12.visible = false;

		// clothingcatalogPage22Buy12Button
		const clothingcatalogPage22Buy12Button = this.add.zone(840, 648, 106, 106);
		clothingcatalogPage22Buy12Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy13
		const clothingcatalogPage22Buy13 = this.add.image(992, 647, "clothingcatalog", "clothingcatalog/page22Buy13Over");
		clothingcatalogPage22Buy13.setOrigin(0, 0);
		clothingcatalogPage22Buy13.visible = false;

		// clothingcatalogPage22Buy13Button
		const clothingcatalogPage22Buy13Button = this.add.zone(992, 647, 105, 106);
		clothingcatalogPage22Buy13Button.setOrigin(0, 0);

		// clothingcatalogPage22Art2
		const clothingcatalogPage22Art2 = this.add.image(270, 164, "clothingcatalog", "clothingcatalog/page22Art2");
		clothingcatalogPage22Art2.setOrigin(0, 0);

		// clothingcatalogPage22Buy14
		const clothingcatalogPage22Buy14 = this.add.image(1143, 323, "clothingcatalog", "clothingcatalog/page22Buy14Over");
		clothingcatalogPage22Buy14.setOrigin(0, 0);
		clothingcatalogPage22Buy14.visible = false;

		// clothingcatalogPage22Buy14Button
		const clothingcatalogPage22Buy14Button = this.add.zone(1143, 323, 106, 106);
		clothingcatalogPage22Buy14Button.setOrigin(0, 0);

		// clothingcatalogPage22Buy15
		const clothingcatalogPage22Buy15 = this.add.image(1143, 647, "clothingcatalog", "clothingcatalog/page22Buy15Over");
		clothingcatalogPage22Buy15.setOrigin(0, 0);
		clothingcatalogPage22Buy15.visible = false;

		// clothingcatalogPage22Buy15Button
		const clothingcatalogPage22Buy15Button = this.add.zone(1143, 647, 106, 106);
		clothingcatalogPage22Buy15Button.setOrigin(0, 0);

		// clothingcatalogPage22Art3
		const clothingcatalogPage22Art3 = this.add.image(1154, 336, "clothingcatalog", "clothingcatalog/page22Art3");
		clothingcatalogPage22Art3.setOrigin(0, 0);

		// clothingcatalogPage22Buy16
		const clothingcatalogPage22Buy16 = this.add.image(992, 325, "clothingcatalog", "clothingcatalog/page22Buy16Over");
		clothingcatalogPage22Buy16.setOrigin(0, 0);
		clothingcatalogPage22Buy16.visible = false;

		// clothingcatalogPage22Buy16Button
		const clothingcatalogPage22Buy16Button = this.add.zone(992, 325, 105, 106);
		clothingcatalogPage22Buy16Button.setOrigin(0, 0);

		// clothingcatalogPage22Art4
		const clothingcatalogPage22Art4 = this.add.image(992, 337, "clothingcatalog", "clothingcatalog/page22Art4");
		clothingcatalogPage22Art4.setOrigin(0, 0);

		// clothingcatalogPage22Buy17
		const clothingcatalogPage22Buy17 = this.add.image(992, 485, "clothingcatalog", "clothingcatalog/page22Buy17Over");
		clothingcatalogPage22Buy17.setOrigin(0, 0);
		clothingcatalogPage22Buy17.visible = false;

		// clothingcatalogPage22Buy17Button
		const clothingcatalogPage22Buy17Button = this.add.zone(992, 485, 106, 106);
		clothingcatalogPage22Buy17Button.setOrigin(0, 0);

		// clothingcatalogPage22Art5
		const clothingcatalogPage22Art5 = this.add.image(1004, 497, "clothingcatalog", "clothingcatalog/page22Art5");
		clothingcatalogPage22Art5.setOrigin(0, 0);

		// clothingcatalogPage22Buy18
		const clothingcatalogPage22Buy18 = this.add.image(422, 649, "clothingcatalog", "clothingcatalog/page22Buy18Over");
		clothingcatalogPage22Buy18.setOrigin(0, 0);
		clothingcatalogPage22Buy18.visible = false;

		// clothingcatalogPage22Buy18Button
		const clothingcatalogPage22Buy18Button = this.add.zone(422, 649, 106, 106);
		clothingcatalogPage22Buy18Button.setOrigin(0, 0);

		// clothingcatalogPage22Art6
		const clothingcatalogPage22Art6 = this.add.image(431, 661, "clothingcatalog", "clothingcatalog/page22Art6");
		clothingcatalogPage22Art6.setOrigin(0, 0);

		// clothingcatalogPage22Buy19
		const clothingcatalogPage22Buy19 = this.add.image(270, 323, "clothingcatalog", "clothingcatalog/page22Buy19Over");
		clothingcatalogPage22Buy19.setOrigin(0, 0);
		clothingcatalogPage22Buy19.visible = false;

		// clothingcatalogPage22Buy19Button
		const clothingcatalogPage22Buy19Button = this.add.zone(270, 323, 106, 106);
		clothingcatalogPage22Buy19Button.setOrigin(0, 0);

		// clothingcatalogPage22Art7
		const clothingcatalogPage22Art7 = this.add.image(282, 335, "clothingcatalog", "clothingcatalog/page22Art7");
		clothingcatalogPage22Art7.setOrigin(0, 0);

		// clothingcatalogPage22Buy20
		const clothingcatalogPage22Buy20 = this.add.image(840, 324, "clothingcatalog", "clothingcatalog/page22Buy20Over");
		clothingcatalogPage22Buy20.setOrigin(0, 0);
		clothingcatalogPage22Buy20.visible = false;

		// clothingcatalogPage22Buy20Button
		const clothingcatalogPage22Buy20Button = this.add.zone(840, 324, 106, 106);
		clothingcatalogPage22Buy20Button.setOrigin(0, 0);

		// clothingcatalogPage22Art8
		const clothingcatalogPage22Art8 = this.add.image(833, 336, "clothingcatalog", "clothingcatalog/page22Art8");
		clothingcatalogPage22Art8.setOrigin(0, 0);

		// clothingcatalogPage22Buy21
		const clothingcatalogPage22Buy21 = this.add.image(273, 152, "clothingcatalog", "clothingcatalog/page22Buy21Over");
		clothingcatalogPage22Buy21.setOrigin(0, 0);
		clothingcatalogPage22Buy21.visible = false;

		// clothingcatalogPage22Buy21Button
		const clothingcatalogPage22Buy21Button = this.add.zone(273, 152, 106, 106);
		clothingcatalogPage22Buy21Button.setOrigin(0, 0);

		// clothingcatalogPage22Art9
		const clothingcatalogPage22Art9 = this.add.image(278, 164, "clothingcatalog", "clothingcatalog/page22Art9");
		clothingcatalogPage22Art9.setOrigin(0, 0);

		// clothingcatalogPage22Buy22
		const clothingcatalogPage22Buy22 = this.add.image(1142, 485, "clothingcatalog", "clothingcatalog/page22Buy22Over");
		clothingcatalogPage22Buy22.setOrigin(0, 0);
		clothingcatalogPage22Buy22.visible = false;

		// clothingcatalogPage22Buy22Button
		const clothingcatalogPage22Buy22Button = this.add.zone(1142, 485, 106, 106);
		clothingcatalogPage22Buy22Button.setOrigin(0, 0);

		// clothingcatalogPage22Art10
		const clothingcatalogPage22Art10 = this.add.image(1154, 497, "clothingcatalog", "clothingcatalog/page22Art10");
		clothingcatalogPage22Art10.setOrigin(0, 0);

		// clothingcatalogPage22Buy23
		const clothingcatalogPage22Buy23 = this.add.image(275, 486, "clothingcatalog", "clothingcatalog/page22Buy23Over");
		clothingcatalogPage22Buy23.setOrigin(0, 0);
		clothingcatalogPage22Buy23.visible = false;

		// clothingcatalogPage22Buy23Button
		const clothingcatalogPage22Buy23Button = this.add.zone(275, 486, 106, 105);
		clothingcatalogPage22Buy23Button.setOrigin(0, 0);

		// clothingcatalogPage22Art11
		const clothingcatalogPage22Art11 = this.add.image(287, 498, "clothingcatalog", "clothingcatalog/page22Art11");
		clothingcatalogPage22Art11.setOrigin(0, 0);

		// clothingcatalogPage22Buy24
		const clothingcatalogPage22Buy24 = this.add.image(572, 487, "clothingcatalog", "clothingcatalog/page22Buy24Over");
		clothingcatalogPage22Buy24.setOrigin(0, 0);
		clothingcatalogPage22Buy24.visible = false;

		// clothingcatalogPage22Buy24Button
		const clothingcatalogPage22Buy24Button = this.add.zone(572, 487, 106, 106);
		clothingcatalogPage22Buy24Button.setOrigin(0, 0);

		// clothingcatalogPage22Art12
		const clothingcatalogPage22Art12 = this.add.image(578, 46, "clothingcatalog", "clothingcatalog/page22Art12");
		clothingcatalogPage22Art12.setOrigin(0, 0);

		// clothingcatalogPage22Previous
		const clothingcatalogPage22Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page22Previous");
		clothingcatalogPage22Previous.setOrigin(0, 0);

		// clothingcatalogPage22PreviousButton
		const clothingcatalogPage22PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage22PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage22Next
		const clothingcatalogPage22Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page22Next");
		clothingcatalogPage22Next.setOrigin(0, 0);

		// clothingcatalogPage22NextButton
		const clothingcatalogPage22NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage22NextButton.setOrigin(0, 0);

		// clothingcatalogPage22Coins
		const clothingcatalogPage22Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage22Close
		const clothingcatalogPage22Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page22Close");
		clothingcatalogPage22Close.setOrigin(0, 0);

		// clothingcatalogPage22CloseButton
		const clothingcatalogPage22CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage22CloseButton.setOrigin(0, 0);

		// clothingcatalogPage22
		const clothingcatalogPage22 = this.add.container(0, 0, [
			clothingcatalogPage22Art1,
			clothingcatalogPage22Buy1,
			clothingcatalogPage22Buy1Button,
			clothingcatalogPage22Buy2,
			clothingcatalogPage22Buy2Button,
			clothingcatalogPage22Buy3,
			clothingcatalogPage22Buy3Button,
			clothingcatalogPage22Buy4,
			clothingcatalogPage22Buy4Button,
			clothingcatalogPage22Buy5,
			clothingcatalogPage22Buy5Button,
			clothingcatalogPage22Buy6,
			clothingcatalogPage22Buy6Button,
			clothingcatalogPage22Buy7,
			clothingcatalogPage22Buy7Button,
			clothingcatalogPage22Buy8,
			clothingcatalogPage22Buy8Button,
			clothingcatalogPage22Buy9,
			clothingcatalogPage22Buy9Button,
			clothingcatalogPage22Buy10,
			clothingcatalogPage22Buy10Button,
			clothingcatalogPage22Buy11,
			clothingcatalogPage22Buy11Button,
			clothingcatalogPage22Buy12,
			clothingcatalogPage22Buy12Button,
			clothingcatalogPage22Buy13,
			clothingcatalogPage22Buy13Button,
			clothingcatalogPage22Art2,
			clothingcatalogPage22Buy14,
			clothingcatalogPage22Buy14Button,
			clothingcatalogPage22Buy15,
			clothingcatalogPage22Buy15Button,
			clothingcatalogPage22Art3,
			clothingcatalogPage22Buy16,
			clothingcatalogPage22Buy16Button,
			clothingcatalogPage22Art4,
			clothingcatalogPage22Buy17,
			clothingcatalogPage22Buy17Button,
			clothingcatalogPage22Art5,
			clothingcatalogPage22Buy18,
			clothingcatalogPage22Buy18Button,
			clothingcatalogPage22Art6,
			clothingcatalogPage22Buy19,
			clothingcatalogPage22Buy19Button,
			clothingcatalogPage22Art7,
			clothingcatalogPage22Buy20,
			clothingcatalogPage22Buy20Button,
			clothingcatalogPage22Art8,
			clothingcatalogPage22Buy21,
			clothingcatalogPage22Buy21Button,
			clothingcatalogPage22Art9,
			clothingcatalogPage22Buy22,
			clothingcatalogPage22Buy22Button,
			clothingcatalogPage22Art10,
			clothingcatalogPage22Buy23,
			clothingcatalogPage22Buy23Button,
			clothingcatalogPage22Art11,
			clothingcatalogPage22Buy24,
			clothingcatalogPage22Buy24Button,
			clothingcatalogPage22Art12,
			clothingcatalogPage22Previous,
			clothingcatalogPage22PreviousButton,
			clothingcatalogPage22Next,
			clothingcatalogPage22NextButton,
			clothingcatalogPage22Coins,
			clothingcatalogPage22Close,
			clothingcatalogPage22CloseButton
		]);
		clothingcatalogPage22.visible = false;

		// clothingcatalogPage23Art1
		const clothingcatalogPage23Art1 = this.add.image(178, 36, "clothingcatalog", "clothingcatalog/page23Art1");
		clothingcatalogPage23Art1.setOrigin(0, 0);

		// clothingcatalogPage23Buy1
		const clothingcatalogPage23Buy1 = this.add.image(573, 649, "clothingcatalog", "clothingcatalog/page23Buy1Over");
		clothingcatalogPage23Buy1.setOrigin(0, 0);
		clothingcatalogPage23Buy1.visible = false;

		// clothingcatalogPage23Buy1Button
		const clothingcatalogPage23Buy1Button = this.add.zone(573, 649, 105, 105);
		clothingcatalogPage23Buy1Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy2
		const clothingcatalogPage23Buy2 = this.add.image(273, 152, "clothingcatalog", "clothingcatalog/page23Buy2Over");
		clothingcatalogPage23Buy2.setOrigin(0, 0);
		clothingcatalogPage23Buy2.visible = false;

		// clothingcatalogPage23Buy2Button
		const clothingcatalogPage23Buy2Button = this.add.zone(273, 152, 106, 106);
		clothingcatalogPage23Buy2Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy3
		const clothingcatalogPage23Buy3 = this.add.image(571, 152, "clothingcatalog", "clothingcatalog/page23Buy3Over");
		clothingcatalogPage23Buy3.setOrigin(0, 0);
		clothingcatalogPage23Buy3.visible = false;

		// clothingcatalogPage23Buy3Button
		const clothingcatalogPage23Buy3Button = this.add.zone(571, 152, 105, 106);
		clothingcatalogPage23Buy3Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy4
		const clothingcatalogPage23Buy4 = this.add.image(271, 323, "clothingcatalog", "clothingcatalog/page23Buy4Over");
		clothingcatalogPage23Buy4.setOrigin(0, 0);
		clothingcatalogPage23Buy4.visible = false;

		// clothingcatalogPage23Buy4Button
		const clothingcatalogPage23Buy4Button = this.add.zone(271, 323, 106, 106);
		clothingcatalogPage23Buy4Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy5
		const clothingcatalogPage23Buy5 = this.add.image(571, 322, "clothingcatalog", "clothingcatalog/page23Buy5Over");
		clothingcatalogPage23Buy5.setOrigin(0, 0);
		clothingcatalogPage23Buy5.visible = false;

		// clothingcatalogPage23Buy5Button
		const clothingcatalogPage23Buy5Button = this.add.zone(571, 322, 106, 106);
		clothingcatalogPage23Buy5Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy6
		const clothingcatalogPage23Buy6 = this.add.image(424, 488, "clothingcatalog", "clothingcatalog/page23Buy6Over");
		clothingcatalogPage23Buy6.setOrigin(0, 0);
		clothingcatalogPage23Buy6.visible = false;

		// clothingcatalogPage23Buy6Button
		const clothingcatalogPage23Buy6Button = this.add.zone(424, 488, 106, 106);
		clothingcatalogPage23Buy6Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy7
		const clothingcatalogPage23Buy7 = this.add.image(571, 487, "clothingcatalog", "clothingcatalog/page23Buy7Over");
		clothingcatalogPage23Buy7.setOrigin(0, 0);
		clothingcatalogPage23Buy7.visible = false;

		// clothingcatalogPage23Buy7Button
		const clothingcatalogPage23Buy7Button = this.add.zone(571, 487, 105, 106);
		clothingcatalogPage23Buy7Button.setOrigin(0, 0);

		// clothingcatalogPage23Art2
		const clothingcatalogPage23Art2 = this.add.image(283, 164, "clothingcatalog", "clothingcatalog/page23Art2");
		clothingcatalogPage23Art2.setOrigin(0, 0);

		// clothingcatalogPage23Buy8
		const clothingcatalogPage23Buy8 = this.add.image(270, 650, "clothingcatalog", "clothingcatalog/page23Buy8Over");
		clothingcatalogPage23Buy8.setOrigin(0, 0);
		clothingcatalogPage23Buy8.visible = false;

		// clothingcatalogPage23Buy8Button
		const clothingcatalogPage23Buy8Button = this.add.zone(270, 650, 106, 106);
		clothingcatalogPage23Buy8Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy9
		const clothingcatalogPage23Buy9 = this.add.image(421, 154, "clothingcatalog", "clothingcatalog/page23Buy9Over");
		clothingcatalogPage23Buy9.setOrigin(0, 0);
		clothingcatalogPage23Buy9.visible = false;

		// clothingcatalogPage23Buy9Button
		const clothingcatalogPage23Buy9Button = this.add.zone(421, 154, 106, 106);
		clothingcatalogPage23Buy9Button.setOrigin(0, 0);

		// clothingcatalogPage23Art3
		const clothingcatalogPage23Art3 = this.add.image(282, 166, "clothingcatalog", "clothingcatalog/page23Art3");
		clothingcatalogPage23Art3.setOrigin(0, 0);

		// clothingcatalogPage23Buy10
		const clothingcatalogPage23Buy10 = this.add.image(422, 650, "clothingcatalog", "clothingcatalog/page23Buy10Over");
		clothingcatalogPage23Buy10.setOrigin(0, 0);
		clothingcatalogPage23Buy10.visible = false;

		// clothingcatalogPage23Buy10Button
		const clothingcatalogPage23Buy10Button = this.add.zone(422, 650, 106, 106);
		clothingcatalogPage23Buy10Button.setOrigin(0, 0);

		// clothingcatalogPage23Art4
		const clothingcatalogPage23Art4 = this.add.image(433, 662, "clothingcatalog", "clothingcatalog/page23Art4");
		clothingcatalogPage23Art4.setOrigin(0, 0);

		// clothingcatalogPage23Buy11
		const clothingcatalogPage23Buy11 = this.add.image(422, 321, "clothingcatalog", "clothingcatalog/page23Buy11Over");
		clothingcatalogPage23Buy11.setOrigin(0, 0);
		clothingcatalogPage23Buy11.visible = false;

		// clothingcatalogPage23Buy11Button
		const clothingcatalogPage23Buy11Button = this.add.zone(422, 321, 106, 106);
		clothingcatalogPage23Buy11Button.setOrigin(0, 0);

		// clothingcatalogPage23Art5
		const clothingcatalogPage23Art5 = this.add.image(414, 333, "clothingcatalog", "clothingcatalog/page23Art5");
		clothingcatalogPage23Art5.setOrigin(0, 0);

		// clothingcatalogPage23Buy12
		const clothingcatalogPage23Buy12 = this.add.image(276, 486, "clothingcatalog", "clothingcatalog/page23Buy12Over");
		clothingcatalogPage23Buy12.setOrigin(0, 0);
		clothingcatalogPage23Buy12.visible = false;

		// clothingcatalogPage23Buy12Button
		const clothingcatalogPage23Buy12Button = this.add.zone(276, 486, 106, 106);
		clothingcatalogPage23Buy12Button.setOrigin(0, 0);

		// clothingcatalogPage23Art6
		const clothingcatalogPage23Art6 = this.add.image(289, 499, "clothingcatalog", "clothingcatalog/page23Art6");
		clothingcatalogPage23Art6.setOrigin(0, 0);

		// clothingcatalogPage23Buy13
		const clothingcatalogPage23Buy13 = this.add.image(1141, 154, "clothingcatalog", "clothingcatalog/page23Buy13Over");
		clothingcatalogPage23Buy13.setOrigin(0, 0);
		clothingcatalogPage23Buy13.visible = false;

		// clothingcatalogPage23Buy13Button
		const clothingcatalogPage23Buy13Button = this.add.zone(1141, 154, 105, 106);
		clothingcatalogPage23Buy13Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy14
		const clothingcatalogPage23Buy14 = this.add.image(843, 153, "clothingcatalog", "clothingcatalog/page23Buy14Over");
		clothingcatalogPage23Buy14.setOrigin(0, 0);
		clothingcatalogPage23Buy14.visible = false;

		// clothingcatalogPage23Buy14Button
		const clothingcatalogPage23Buy14Button = this.add.zone(843, 153, 106, 106);
		clothingcatalogPage23Buy14Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy15
		const clothingcatalogPage23Buy15 = this.add.image(991, 154, "clothingcatalog", "clothingcatalog/page23Buy15Over");
		clothingcatalogPage23Buy15.setOrigin(0, 0);
		clothingcatalogPage23Buy15.visible = false;

		// clothingcatalogPage23Buy15Button
		const clothingcatalogPage23Buy15Button = this.add.zone(991, 154, 106, 106);
		clothingcatalogPage23Buy15Button.setOrigin(0, 0);

		// clothingcatalogPage23Buy16
		const clothingcatalogPage23Buy16 = this.add.image(845, 486, "clothingcatalog", "clothingcatalog/page23Buy16Over");
		clothingcatalogPage23Buy16.setOrigin(0, 0);
		clothingcatalogPage23Buy16.visible = false;

		// clothingcatalogPage23Buy16Button
		const clothingcatalogPage23Buy16Button = this.add.zone(845, 486, 105, 106);
		clothingcatalogPage23Buy16Button.setOrigin(0, 0);

		// clothingcatalogPage23Art7
		const clothingcatalogPage23Art7 = this.add.image(855, 165, "clothingcatalog", "clothingcatalog/page23Art7");
		clothingcatalogPage23Art7.setOrigin(0, 0);

		// clothingcatalogPage23Buy17
		const clothingcatalogPage23Buy17 = this.add.image(1143, 323, "clothingcatalog", "clothingcatalog/page23Buy17Over");
		clothingcatalogPage23Buy17.setOrigin(0, 0);
		clothingcatalogPage23Buy17.visible = false;

		// clothingcatalogPage23Buy17Button
		const clothingcatalogPage23Buy17Button = this.add.zone(1143, 323, 106, 106);
		clothingcatalogPage23Buy17Button.setOrigin(0, 0);

		// clothingcatalogPage23Art8
		const clothingcatalogPage23Art8 = this.add.image(1137, 335, "clothingcatalog", "clothingcatalog/page23Art8");
		clothingcatalogPage23Art8.setOrigin(0, 0);

		// clothingcatalogPage23Buy18
		const clothingcatalogPage23Buy18 = this.add.image(992, 325, "clothingcatalog", "clothingcatalog/page23Buy18Over");
		clothingcatalogPage23Buy18.setOrigin(0, 0);
		clothingcatalogPage23Buy18.visible = false;

		// clothingcatalogPage23Buy18Button
		const clothingcatalogPage23Buy18Button = this.add.zone(992, 325, 105, 106);
		clothingcatalogPage23Buy18Button.setOrigin(0, 0);

		// clothingcatalogPage23Art9
		const clothingcatalogPage23Art9 = this.add.image(1004, 337, "clothingcatalog", "clothingcatalog/page23Art9");
		clothingcatalogPage23Art9.setOrigin(0, 0);

		// clothingcatalogPage23Buy19
		const clothingcatalogPage23Buy19 = this.add.image(1140, 485, "clothingcatalog", "clothingcatalog/page23Buy19Over");
		clothingcatalogPage23Buy19.setOrigin(0, 0);
		clothingcatalogPage23Buy19.visible = false;

		// clothingcatalogPage23Buy19Button
		const clothingcatalogPage23Buy19Button = this.add.zone(1140, 485, 106, 106);
		clothingcatalogPage23Buy19Button.setOrigin(0, 0);

		// clothingcatalogPage23Art10
		const clothingcatalogPage23Art10 = this.add.image(1143, 497, "clothingcatalog", "clothingcatalog/page23Art10");
		clothingcatalogPage23Art10.setOrigin(0, 0);

		// clothingcatalogPage23Buy20
		const clothingcatalogPage23Buy20 = this.add.image(840, 324, "clothingcatalog", "clothingcatalog/page23Buy20Over");
		clothingcatalogPage23Buy20.setOrigin(0, 0);
		clothingcatalogPage23Buy20.visible = false;

		// clothingcatalogPage23Buy20Button
		const clothingcatalogPage23Buy20Button = this.add.zone(840, 324, 106, 106);
		clothingcatalogPage23Buy20Button.setOrigin(0, 0);

		// clothingcatalogPage23Art11
		const clothingcatalogPage23Art11 = this.add.image(853, 336, "clothingcatalog", "clothingcatalog/page23Art11");
		clothingcatalogPage23Art11.setOrigin(0, 0);

		// clothingcatalogPage23Buy21
		const clothingcatalogPage23Buy21 = this.add.image(991, 485, "clothingcatalog", "clothingcatalog/page23Buy21Over");
		clothingcatalogPage23Buy21.setOrigin(0, 0);
		clothingcatalogPage23Buy21.visible = false;

		// clothingcatalogPage23Buy21Button
		const clothingcatalogPage23Buy21Button = this.add.zone(991, 485, 106, 106);
		clothingcatalogPage23Buy21Button.setOrigin(0, 0);

		// clothingcatalogPage23Art12
		const clothingcatalogPage23Art12 = this.add.image(717, 46, "clothingcatalog", "clothingcatalog/page23Art12");
		clothingcatalogPage23Art12.setOrigin(0, 0);

		// clothingcatalogPage23Previous
		const clothingcatalogPage23Previous = this.add.image(190, 590, "clothingcatalog", "clothingcatalog/page23Previous");
		clothingcatalogPage23Previous.setOrigin(0, 0);

		// clothingcatalogPage23PreviousButton
		const clothingcatalogPage23PreviousButton = this.add.zone(192, 592, 129, 220);
		clothingcatalogPage23PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage23Next
		const clothingcatalogPage23Next = this.add.image(1224, 590, "clothingcatalog", "clothingcatalog/page23Next");
		clothingcatalogPage23Next.setOrigin(0, 0);

		// clothingcatalogPage23NextButton
		const clothingcatalogPage23NextButton = this.add.zone(1201, 592, 129, 220);
		clothingcatalogPage23NextButton.setOrigin(0, 0);

		// clothingcatalogPage23Coins
		const clothingcatalogPage23Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage23Close
		const clothingcatalogPage23Close = this.add.image(1223, 42, "clothingcatalog", "clothingcatalog/page23Close");
		clothingcatalogPage23Close.setOrigin(0, 0);

		// clothingcatalogPage23CloseButton
		const clothingcatalogPage23CloseButton = this.add.zone(1203, 42, 127, 220);
		clothingcatalogPage23CloseButton.setOrigin(0, 0);

		// clothingcatalogPage23
		const clothingcatalogPage23 = this.add.container(0, 0, [
			clothingcatalogPage23Art1,
			clothingcatalogPage23Buy1,
			clothingcatalogPage23Buy1Button,
			clothingcatalogPage23Buy2,
			clothingcatalogPage23Buy2Button,
			clothingcatalogPage23Buy3,
			clothingcatalogPage23Buy3Button,
			clothingcatalogPage23Buy4,
			clothingcatalogPage23Buy4Button,
			clothingcatalogPage23Buy5,
			clothingcatalogPage23Buy5Button,
			clothingcatalogPage23Buy6,
			clothingcatalogPage23Buy6Button,
			clothingcatalogPage23Buy7,
			clothingcatalogPage23Buy7Button,
			clothingcatalogPage23Art2,
			clothingcatalogPage23Buy8,
			clothingcatalogPage23Buy8Button,
			clothingcatalogPage23Buy9,
			clothingcatalogPage23Buy9Button,
			clothingcatalogPage23Art3,
			clothingcatalogPage23Buy10,
			clothingcatalogPage23Buy10Button,
			clothingcatalogPage23Art4,
			clothingcatalogPage23Buy11,
			clothingcatalogPage23Buy11Button,
			clothingcatalogPage23Art5,
			clothingcatalogPage23Buy12,
			clothingcatalogPage23Buy12Button,
			clothingcatalogPage23Art6,
			clothingcatalogPage23Buy13,
			clothingcatalogPage23Buy13Button,
			clothingcatalogPage23Buy14,
			clothingcatalogPage23Buy14Button,
			clothingcatalogPage23Buy15,
			clothingcatalogPage23Buy15Button,
			clothingcatalogPage23Buy16,
			clothingcatalogPage23Buy16Button,
			clothingcatalogPage23Art7,
			clothingcatalogPage23Buy17,
			clothingcatalogPage23Buy17Button,
			clothingcatalogPage23Art8,
			clothingcatalogPage23Buy18,
			clothingcatalogPage23Buy18Button,
			clothingcatalogPage23Art9,
			clothingcatalogPage23Buy19,
			clothingcatalogPage23Buy19Button,
			clothingcatalogPage23Art10,
			clothingcatalogPage23Buy20,
			clothingcatalogPage23Buy20Button,
			clothingcatalogPage23Art11,
			clothingcatalogPage23Buy21,
			clothingcatalogPage23Buy21Button,
			clothingcatalogPage23Art12,
			clothingcatalogPage23Previous,
			clothingcatalogPage23PreviousButton,
			clothingcatalogPage23Next,
			clothingcatalogPage23NextButton,
			clothingcatalogPage23Coins,
			clothingcatalogPage23Close,
			clothingcatalogPage23CloseButton
		]);
		clothingcatalogPage23.visible = false;

		// clothingcatalogPage24Art
		const clothingcatalogPage24Art = this.add.image(479, 34, "clothingcatalog", "clothingcatalog/page24Art");
		clothingcatalogPage24Art.setOrigin(0, 0);

		// clothingcatalogPage24Previous
		const clothingcatalogPage24Previous = this.add.image(490, 589, "clothingcatalog", "clothingcatalog/page24Previous");
		clothingcatalogPage24Previous.setOrigin(0, 0);

		// clothingcatalogPage24PreviousButton
		const clothingcatalogPage24PreviousButton = this.add.zone(492, 591, 129, 220);
		clothingcatalogPage24PreviousButton.setOrigin(0, 0);

		// clothingcatalogPage24Coins
		const clothingcatalogPage24Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// clothingcatalogPage24Close
		const clothingcatalogPage24Close = this.add.image(490, 40, "clothingcatalog", "clothingcatalog/page24Close");
		clothingcatalogPage24Close.setOrigin(0, 0);

		// clothingcatalogPage24CloseButton
		const clothingcatalogPage24CloseButton = this.add.zone(492, 40, 127, 220);
		clothingcatalogPage24CloseButton.setOrigin(0, 0);

		// clothingcatalogPage24
		const clothingcatalogPage24 = this.add.container(0, 0, [
			clothingcatalogPage24Art,
			clothingcatalogPage24Previous,
			clothingcatalogPage24PreviousButton,
			clothingcatalogPage24Coins,
			clothingcatalogPage24Close,
			clothingcatalogPage24CloseButton
		]);
		clothingcatalogPage24.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			clothingcatalogPage1,
			clothingcatalogPage2,
			clothingcatalogPage3,
			clothingcatalogPage4,
			clothingcatalogPage5,
			clothingcatalogPage6,
			clothingcatalogPage7,
			clothingcatalogPage8,
			clothingcatalogPage9,
			clothingcatalogPage10,
			clothingcatalogPage11,
			clothingcatalogPage12,
			clothingcatalogPage13,
			clothingcatalogPage14,
			clothingcatalogPage15,
			clothingcatalogPage16,
			clothingcatalogPage17,
			clothingcatalogPage18,
			clothingcatalogPage19,
			clothingcatalogPage20,
			clothingcatalogPage21,
			clothingcatalogPage22,
			clothingcatalogPage23,
			clothingcatalogPage24
		];
		this.catalogClips = {
			page2PenguinClip: createCatalogClip(1, [clothingcatalogPage2PenguinClipFrame1, clothingcatalogPage2PenguinClipFrame2, clothingcatalogPage2PenguinClipFrame3, clothingcatalogPage2PenguinClipFrame4, clothingcatalogPage2PenguinClipFrame5, clothingcatalogPage2PenguinClipFrame6, clothingcatalogPage2PenguinClipFrame7, clothingcatalogPage2PenguinClipFrame8, clothingcatalogPage2PenguinClipFrame9, clothingcatalogPage2PenguinClipFrame10, clothingcatalogPage2PenguinClipFrame11, clothingcatalogPage2PenguinClipFrame12, clothingcatalogPage2PenguinClipFrame13, clothingcatalogPage2PenguinClipFrame14, clothingcatalogPage2PenguinClipFrame15]),
			page2SecretClip: createCatalogClip(1, [clothingcatalogPage2SecretClipFrame1, clothingcatalogPage2SecretClipFrame2, clothingcatalogPage2SecretClipFrame3]),
			page3TshirtbuiltClip: createCatalogClip(2, [clothingcatalogPage3TshirtbuiltClipFrame1, clothingcatalogPage3TshirtbuiltClipFrame2, clothingcatalogPage3TshirtbuiltClipFrame3, clothingcatalogPage3TshirtbuiltClipFrame4, clothingcatalogPage3TshirtbuiltClipFrame5, clothingcatalogPage3TshirtbuiltClipFrame6, clothingcatalogPage3TshirtbuiltClipFrame7, clothingcatalogPage3TshirtbuiltClipFrame8, clothingcatalogPage3TshirtbuiltClipFrame9, clothingcatalogPage3TshirtbuiltClipFrame10, clothingcatalogPage3TshirtbuiltClipFrame11, clothingcatalogPage3TshirtbuiltClipFrame12, clothingcatalogPage3TshirtbuiltClipFrame13, clothingcatalogPage3TshirtbuiltClipFrame14, clothingcatalogPage3TshirtbuiltClipFrame15, clothingcatalogPage3TshirtbuiltClipFrame16, clothingcatalogPage3TshirtbuiltClipFrame17, clothingcatalogPage3TshirtbuiltClipFrame18, clothingcatalogPage3TshirtbuiltClipFrame19, clothingcatalogPage3TshirtbuiltClipFrame20, clothingcatalogPage3TshirtbuiltClipFrame21, clothingcatalogPage3TshirtbuiltClipFrame22, clothingcatalogPage3TshirtbuiltClipFrame23, clothingcatalogPage3TshirtbuiltClipFrame24, clothingcatalogPage3TshirtbuiltClipFrame25]),
			page5SecretClip: createCatalogClip(4, [clothingcatalogPage5SecretClipFrame1, clothingcatalogPage5SecretClipFrame2]),
			page7SecretClip: createCatalogClip(6, [clothingcatalogPage7SecretClipFrame1, clothingcatalogPage7SecretClipFrame2]),
			page7Secret1Clip: createCatalogClip(6, [clothingcatalogPage7Secret1ClipFrame1, clothingcatalogPage7Secret1ClipFrame2]),
			page8SecretClip: createCatalogClip(7, [clothingcatalogPage8SecretClipFrame1, clothingcatalogPage8SecretClipFrame2]),
			page8Secret1Clip: createCatalogClip(7, [clothingcatalogPage8Secret1ClipFrame1, clothingcatalogPage8Secret1ClipFrame2]),
			page9SecretClip: createCatalogClip(8, [clothingcatalogPage9SecretClipFrame1, clothingcatalogPage9SecretClipFrame2]),
			page9Secret2Clip: createCatalogClip(8, [clothingcatalogPage9Secret2ClipFrame1, clothingcatalogPage9Secret2ClipFrame2]),
			page9Secret1Clip: createCatalogClip(8, [clothingcatalogPage9Secret1ClipFrame1, clothingcatalogPage9Secret1ClipFrame2]),
			page10SecretClip: createCatalogClip(9, [clothingcatalogPage10SecretClipFrame1, clothingcatalogPage10SecretClipFrame2]),
			page10Secret1Clip: createCatalogClip(9, [clothingcatalogPage10Secret1ClipFrame1, clothingcatalogPage10Secret1ClipFrame2]),
			page11SecretClip: createCatalogClip(10, [clothingcatalogPage11SecretClipFrame1, clothingcatalogPage11SecretClipFrame2]),
			page12Secret3Clip: createCatalogClip(11, [clothingcatalogPage12Secret3ClipFrame1, clothingcatalogPage12Secret3ClipFrame2]),
			page13Secret11Clip: createCatalogClip(12, [clothingcatalogPage13Secret11ClipFrame1, clothingcatalogPage13Secret11ClipFrame2]),
			page14Secret4Clip: createCatalogClip(13, [clothingcatalogPage14Secret4ClipFrame1, clothingcatalogPage14Secret4ClipFrame2]),
			page14Secret5Clip: createCatalogClip(13, [clothingcatalogPage14Secret5ClipFrame1, clothingcatalogPage14Secret5ClipFrame2]),
			page15Secret3Clip: createCatalogClip(14, [clothingcatalogPage15Secret3ClipFrame1, clothingcatalogPage15Secret3ClipFrame2]),
			page16SecretClip1: createCatalogClip(15, [clothingcatalogPage16SecretClip1Frame1, clothingcatalogPage16SecretClip1Frame2]),
			page16Secret1Clip: createCatalogClip(15, [clothingcatalogPage16Secret1ClipFrame1, clothingcatalogPage16Secret1ClipFrame2]),
			page16SecretClip2: createCatalogClip(15, [clothingcatalogPage16SecretClip2Frame1, clothingcatalogPage16SecretClip2Frame2]),
			page17SecretClip: createCatalogClip(16, [clothingcatalogPage17SecretClipFrame1, clothingcatalogPage17SecretClipFrame2]),
			page19LettermanjacketClip: createCatalogClip(18, [clothingcatalogPage19LettermanjacketClipFrame1, clothingcatalogPage19LettermanjacketClipFrame2, clothingcatalogPage19LettermanjacketClipFrame3, clothingcatalogPage19LettermanjacketClipFrame4]),
			page19BaseballcapClip: createCatalogClip(18, [clothingcatalogPage19BaseballcapClipFrame1, clothingcatalogPage19BaseballcapClipFrame2, clothingcatalogPage19BaseballcapClipFrame3, clothingcatalogPage19BaseballcapClipFrame4])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, clothingcatalogPage24CloseButton, "clothingcatalog/page24CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage24PreviousButton, "clothingcatalog/page24PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage23CloseButton, "clothingcatalog/page23CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage23NextButton, "clothingcatalog/page23NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage23PreviousButton, "clothingcatalog/page23PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy21Button, "clothingcatalog/page23Buy21Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy20Button, "clothingcatalog/page23Buy20Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy19Button, "clothingcatalog/page23Buy19Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy18Button, "clothingcatalog/page23Buy18Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy17Button, "clothingcatalog/page23Buy17Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy16Button, "clothingcatalog/page23Buy16Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy15Button, "clothingcatalog/page23Buy15Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy14Button, "clothingcatalog/page23Buy14Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy13Button, "clothingcatalog/page23Buy13Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy12Button, "clothingcatalog/page23Buy12Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy11Button, "clothingcatalog/page23Buy11Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy10Button, "clothingcatalog/page23Buy10Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy9Button, "clothingcatalog/page23Buy9Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy8Button, "clothingcatalog/page23Buy8Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy7Button, "clothingcatalog/page23Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy6Button, "clothingcatalog/page23Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy5Button, "clothingcatalog/page23Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy4Button, "clothingcatalog/page23Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy3Button, "clothingcatalog/page23Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy2Button, "clothingcatalog/page23Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage23Buy1Button, "clothingcatalog/page23Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22CloseButton, "clothingcatalog/page22CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage22NextButton, "clothingcatalog/page22NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage22PreviousButton, "clothingcatalog/page22PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy24Button, "clothingcatalog/page22Buy24Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy23Button, "clothingcatalog/page22Buy23Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy22Button, "clothingcatalog/page22Buy22Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy21Button, "clothingcatalog/page22Buy21Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy20Button, "clothingcatalog/page22Buy20Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy19Button, "clothingcatalog/page22Buy19Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy18Button, "clothingcatalog/page22Buy18Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy17Button, "clothingcatalog/page22Buy17Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy16Button, "clothingcatalog/page22Buy16Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy15Button, "clothingcatalog/page22Buy15Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy14Button, "clothingcatalog/page22Buy14Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy13Button, "clothingcatalog/page22Buy13Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy12Button, "clothingcatalog/page22Buy12Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy11Button, "clothingcatalog/page22Buy11Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy10Button, "clothingcatalog/page22Buy10Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy9Button, "clothingcatalog/page22Buy9Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy8Button, "clothingcatalog/page22Buy8Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy7Button, "clothingcatalog/page22Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy6Button, "clothingcatalog/page22Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy5Button, "clothingcatalog/page22Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy4Button, "clothingcatalog/page22Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy3Button, "clothingcatalog/page22Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy2Button, "clothingcatalog/page22Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage22Buy1Button, "clothingcatalog/page22Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage21CloseButton, "clothingcatalog/page21CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage21NextButton, "clothingcatalog/page21NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage21PreviousButton, "clothingcatalog/page21PreviousHit", 4);
		clothingcatalogPage21Buy8Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy7Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy6Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy5Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy4Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy3Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy2Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage21Buy1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage20CloseButton, "clothingcatalog/page20CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage20NextButton, "clothingcatalog/page20NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage20PreviousButton, "clothingcatalog/page20PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage20Buy7Button, "clothingcatalog/page20Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage20Buy6Button, "clothingcatalog/page20Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage20Buy5Button, "clothingcatalog/page20Buy5Hit", 4);
		clothingcatalogPage20Buy4Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage20Buy3Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage20Buy2Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage20Buy1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage19CloseButton, "clothingcatalog/page19CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage19NextButton, "clothingcatalog/page19NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage19PreviousButton, "clothingcatalog/page19PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy8Button, "clothingcatalog/page19Buy8Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy7Button, "clothingcatalog/page19Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy6Button, "clothingcatalog/page19Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy5Button, "clothingcatalog/page19Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy4Button, "clothingcatalog/page19Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy3Button, "clothingcatalog/page19Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy2Button, "clothingcatalog/page19Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage19Buy1Button, "clothingcatalog/page19Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage18CloseButton, "clothingcatalog/page18CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage18NextButton, "clothingcatalog/page18NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage18PreviousButton, "clothingcatalog/page18PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage18Buy6Button, "clothingcatalog/page18Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage18Buy5Button, "clothingcatalog/page18Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage18Buy4Button, "clothingcatalog/page18Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage18Buy3Button, "clothingcatalog/page18Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage18Buy2Button, "clothingcatalog/page18Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage18Buy1Button, "clothingcatalog/page18Buy1Hit", 4);
		clothingcatalogPage17SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage17SecretClipFrame2BuyButton, "clothingcatalog/page17SecretClipFrame2BuyHit", 4);
		clothingcatalogPage17SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage17SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage17CloseButton, "clothingcatalog/page17CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage17NextButton, "clothingcatalog/page17NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage17PreviousButton, "clothingcatalog/page17PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage17Buy6Button, "clothingcatalog/page17Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage17Buy5Button, "clothingcatalog/page17Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage17Buy4Button, "clothingcatalog/page17Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage17Buy3Button, "clothingcatalog/page17Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage17Buy2Button, "clothingcatalog/page17Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage17Buy1Button, "clothingcatalog/page17Buy1Hit", 4);
		clothingcatalogPage16SecretClip2Frame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage16SecretClip2Frame2BuyButton, "clothingcatalog/page16SecretClip2Frame2BuyHit", 4);
		clothingcatalogPage16SecretClip2Frame2Light11Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage16Secret1ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage16Secret1ClipFrame2BuyButton, "clothingcatalog/page16Secret1ClipFrame2BuyHit", 4);
		clothingcatalogPage16Secret1ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage16Secret2Button, "clothingcatalog/page16Secret2Hit", 4);
		clothingcatalogPage16SecretClip1Frame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage16SecretClip1Frame2BuyButton, "clothingcatalog/page16SecretClip1Frame2BuyHit", 4);
		clothingcatalogPage16SecretClip1Frame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage16Secret1Button, "clothingcatalog/page16Secret1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16CloseButton, "clothingcatalog/page16CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage16NextButton, "clothingcatalog/page16NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage16PreviousButton, "clothingcatalog/page16PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy7Button, "clothingcatalog/page16Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy6Button, "clothingcatalog/page16Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy5Button, "clothingcatalog/page16Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy4Button, "clothingcatalog/page16Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy3Button, "clothingcatalog/page16Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy2Button, "clothingcatalog/page16Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage16Buy1Button, "clothingcatalog/page16Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage15SecretButton, "clothingcatalog/page15SecretHit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Secret3ClipFrame2Buy3Button, "clothingcatalog/page15Secret3ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Secret3ClipFrame2Buy2Button, "clothingcatalog/page15Secret3ClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Secret3ClipFrame2Buy1Button, "clothingcatalog/page15Secret3ClipFrame2Buy1Hit", 4);
		clothingcatalogPage15Secret3ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage15Secret3ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage15CloseButton, "clothingcatalog/page15CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage15NextButton, "clothingcatalog/page15NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage15PreviousButton, "clothingcatalog/page15PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Buy4Button, "clothingcatalog/page15Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Buy3Button, "clothingcatalog/page15Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Buy2Button, "clothingcatalog/page15Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage15Buy1Button, "clothingcatalog/page15Buy1Hit", 4);
		clothingcatalogPage14Secret5ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage14Secret5ClipFrame2BuyButton, "clothingcatalog/page14Secret5ClipFrame2BuyHit", 4);
		clothingcatalogPage14Secret5ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage14Secret2Button, "clothingcatalog/page14Secret2Hit", 4);
		clothingcatalogPage14Secret4ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage14Secret4ClipFrame2BuyButton, "clothingcatalog/page14Secret4ClipFrame2BuyHit", 4);
		clothingcatalogPage14Secret4ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage14Secret1Button, "clothingcatalog/page14Secret1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14CloseButton, "clothingcatalog/page14CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage14NextButton, "clothingcatalog/page14NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage14PreviousButton, "clothingcatalog/page14PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy7Button, "clothingcatalog/page14Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy6Button, "clothingcatalog/page14Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy5Button, "clothingcatalog/page14Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy4Button, "clothingcatalog/page14Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy3Button, "clothingcatalog/page14Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy2Button, "clothingcatalog/page14Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage14Buy1Button, "clothingcatalog/page14Buy1Hit", 4);
		clothingcatalogPage13SecretButton.setInteractive({ useHandCursor: true });
		clothingcatalogPage13Secret11ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage13Secret11ClipFrame2BuyButton, "clothingcatalog/page13Secret11ClipFrame2BuyHit", 4);
		clothingcatalogPage13Secret11ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage13CloseButton, "clothingcatalog/page13CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage13NextButton, "clothingcatalog/page13NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage13PreviousButton, "clothingcatalog/page13PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage13Buy6Button, "clothingcatalog/page13Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage13Buy5Button, "clothingcatalog/page13Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage13Buy4Button, "clothingcatalog/page13Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage13Buy3Button, "clothingcatalog/page13Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage13Buy2Button, "clothingcatalog/page13Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage13Buy1Button, "clothingcatalog/page13Buy1Hit", 4);
		clothingcatalogPage12SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage12Secret3ClipFrame2Buy2Button, "clothingcatalog/page12Secret3ClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage12Secret3ClipFrame2Buy1Button, "clothingcatalog/page12Secret3ClipFrame2Buy1Hit", 4);
		clothingcatalogPage12Secret3ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage12Secret3ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage12CloseButton, "clothingcatalog/page12CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage12NextButton, "clothingcatalog/page12NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage12PreviousButton, "clothingcatalog/page12PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage12Buy5Button, "clothingcatalog/page12Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage12Buy4Button, "clothingcatalog/page12Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage12Buy3Button, "clothingcatalog/page12Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage12Buy2Button, "clothingcatalog/page12Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage12Buy1Button, "clothingcatalog/page12Buy1Hit", 4);
		clothingcatalogPage11SecretButton.setInteractive({ useHandCursor: true });
		clothingcatalogPage11SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage11SecretClipFrame2BuyButton, "clothingcatalog/page11SecretClipFrame2BuyHit", 4);
		clothingcatalogPage11SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage11CloseButton, "clothingcatalog/page11CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage11NextButton, "clothingcatalog/page11NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage11PreviousButton, "clothingcatalog/page11PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy7Button, "clothingcatalog/page11Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy6Button, "clothingcatalog/page11Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy5Button, "clothingcatalog/page11Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy4Button, "clothingcatalog/page11Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy3Button, "clothingcatalog/page11Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy2Button, "clothingcatalog/page11Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage11Buy1Button, "clothingcatalog/page11Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Secret2Button, "clothingcatalog/page10Secret2Hit", 4);
		clothingcatalogPage10Secret1ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage10Secret1ClipFrame2BuyButton, "clothingcatalog/page10Secret1ClipFrame2BuyHit", 4);
		clothingcatalogPage10Secret1ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage10Secret1Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage10SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage10SecretClipFrame2Buy2Button, "clothingcatalog/page10SecretClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10SecretClipFrame2Buy1Button, "clothingcatalog/page10SecretClipFrame2Buy1Hit", 4);
		clothingcatalogPage10SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage10CloseButton, "clothingcatalog/page10CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage10NextButton, "clothingcatalog/page10NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage10PreviousButton, "clothingcatalog/page10PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Buy6Button, "clothingcatalog/page10Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Buy5Button, "clothingcatalog/page10Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Buy4Button, "clothingcatalog/page10Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Buy3Button, "clothingcatalog/page10Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Buy2Button, "clothingcatalog/page10Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage10Buy1Button, "clothingcatalog/page10Buy1Hit", 4);
		clothingcatalogPage9Secret1ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage9Secret1ClipFrame2BuyButton, "clothingcatalog/page9Secret1ClipFrame2BuyHit", 4);
		clothingcatalogPage9Secret1ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage9Secret2ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage9Secret2ClipFrame2BuyButton, "clothingcatalog/page9Secret2ClipFrame2BuyHit", 4);
		clothingcatalogPage9Secret2ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage9Secret3Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage9Secret2Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage9Secret1Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage9SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage9SecretClipFrame2BuyButton, "clothingcatalog/page9SecretClipFrame2BuyHit", 4);
		clothingcatalogPage9SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage9CloseButton, "clothingcatalog/page9CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage9NextButton, "clothingcatalog/page9NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage9PreviousButton, "clothingcatalog/page9PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage9Buy2Button, "clothingcatalog/page9Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage9Buy1Button, "clothingcatalog/page9Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8Secret2Button, "clothingcatalog/page8Secret2Hit", 4);
		clothingcatalogPage8Secret1ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage8Secret1ClipFrame2BuyButton, "clothingcatalog/page8Secret1ClipFrame2BuyHit", 4);
		clothingcatalogPage8Secret1ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage8Secret1Button, "clothingcatalog/page8Secret1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8SecretClipFrame2Buy2Button, "clothingcatalog/page8SecretClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8SecretClipFrame2Buy1Button, "clothingcatalog/page8SecretClipFrame2Buy1Hit", 4);
		clothingcatalogPage8SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage8SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage8CloseButton, "clothingcatalog/page8CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage8NextButton, "clothingcatalog/page8NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage8PreviousButton, "clothingcatalog/page8PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage8Buy5Button, "clothingcatalog/page8Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8Buy4Button, "clothingcatalog/page8Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8Buy3Button, "clothingcatalog/page8Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8Buy2Button, "clothingcatalog/page8Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage8Buy1Button, "clothingcatalog/page8Buy1Hit", 4);
		clothingcatalogPage7Secret3Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage7Secret1ClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage7Secret1ClipFrame2BuyButton, "clothingcatalog/page7Secret1ClipFrame2BuyHit", 4);
		clothingcatalogPage7Secret1ClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage7Secret2Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage7Secret1Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage7SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage7SecretClipFrame2BuyButton, "clothingcatalog/page7SecretClipFrame2BuyHit", 4);
		clothingcatalogPage7SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage7CloseButton, "clothingcatalog/page7CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage7NextButton, "clothingcatalog/page7NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage7PreviousButton, "clothingcatalog/page7PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy9Button, "clothingcatalog/page7Buy9Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy8Button, "clothingcatalog/page7Buy8Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy7Button, "clothingcatalog/page7Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy6Button, "clothingcatalog/page7Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy5Button, "clothingcatalog/page7Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy4Button, "clothingcatalog/page7Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy3Button, "clothingcatalog/page7Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy2Button, "clothingcatalog/page7Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage7Buy1Button, "clothingcatalog/page7Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage6CloseButton, "clothingcatalog/page6CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage6NextButton, "clothingcatalog/page6NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage6PreviousButton, "clothingcatalog/page6PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage6Buy6Button, "clothingcatalog/page6Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage6Buy5Button, "clothingcatalog/page6Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage6Buy4Button, "clothingcatalog/page6Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage6Buy3Button, "clothingcatalog/page6Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage6Buy2Button, "clothingcatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage6Buy1Button, "clothingcatalog/page6Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5SecretButton, "clothingcatalog/page5SecretHit", 4);
		clothingcatalogPage5SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage5SecretClipFrame2BuyButton, "clothingcatalog/page5SecretClipFrame2BuyHit", 4);
		clothingcatalogPage5SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage5CloseButton, "clothingcatalog/page5CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage5NextButton, "clothingcatalog/page5NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage5PreviousButton, "clothingcatalog/page5PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy7Button, "clothingcatalog/page5Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy6Button, "clothingcatalog/page5Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy5Button, "clothingcatalog/page5Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy4Button, "clothingcatalog/page5Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy3Button, "clothingcatalog/page5Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy2Button, "clothingcatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage5Buy1Button, "clothingcatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4CloseButton, "clothingcatalog/page4CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage4NextButton, "clothingcatalog/page4NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage4PreviousButton, "clothingcatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy7Button, "clothingcatalog/page4Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy6Button, "clothingcatalog/page4Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy5Button, "clothingcatalog/page4Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy4Button, "clothingcatalog/page4Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy3Button, "clothingcatalog/page4Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy2Button, "clothingcatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage4Buy1Button, "clothingcatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3CloseButton, "clothingcatalog/page3CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage3NextButton, "clothingcatalog/page3NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage3PreviousButton, "clothingcatalog/page3PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt10Button, "clothingcatalog/page3Tshirtbuilt10Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt9Button, "clothingcatalog/page3Tshirtbuilt9Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt8Button, "clothingcatalog/page3Tshirtbuilt8Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt7Button, "clothingcatalog/page3Tshirtbuilt7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt6Button, "clothingcatalog/page3Tshirtbuilt6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt5Button, "clothingcatalog/page3Tshirtbuilt5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt4Button, "clothingcatalog/page3Tshirtbuilt4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt3Button, "clothingcatalog/page3Tshirtbuilt3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt2Button, "clothingcatalog/page3Tshirtbuilt2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3Tshirtbuilt1Button, "clothingcatalog/page3Tshirtbuilt1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage3BuyButton, "clothingcatalog/page3BuyHit", 4);
		setCatalogHitArea(this, clothingcatalogPage2SecretButton, "clothingcatalog/page2SecretHit", 4);
		clothingcatalogPage2SecretClipFrame3Secret2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage2SecretClipFrame3BuyButton, "clothingcatalog/page2SecretClipFrame3BuyHit", 4);
		clothingcatalogPage2SecretClipFrame3Secret1Button.setInteractive({ useHandCursor: true });
		clothingcatalogPage2SecretClipFrame2Secret2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage2SecretClipFrame2BuyButton, "clothingcatalog/page2SecretClipFrame2BuyHit", 4);
		clothingcatalogPage2SecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, clothingcatalogPage2CloseButton, "clothingcatalog/page2CloseHit", 4);
		setCatalogHitArea(this, clothingcatalogPage2NextButton, "clothingcatalog/page2NextHit", 4);
		setCatalogHitArea(this, clothingcatalogPage2PreviousButton, "clothingcatalog/page2PreviousHit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy14Button, "clothingcatalog/page2Buy14Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy13Button, "clothingcatalog/page2Buy13Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy12Button, "clothingcatalog/page2Buy12Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy11Button, "clothingcatalog/page2Buy11Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy10Button, "clothingcatalog/page2Buy10Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy9Button, "clothingcatalog/page2Buy9Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy8Button, "clothingcatalog/page2Buy8Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy7Button, "clothingcatalog/page2Buy7Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy6Button, "clothingcatalog/page2Buy6Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy5Button, "clothingcatalog/page2Buy5Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy4Button, "clothingcatalog/page2Buy4Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy3Button, "clothingcatalog/page2Buy3Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy2Button, "clothingcatalog/page2Buy2Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage2Buy1Button, "clothingcatalog/page2Buy1Hit", 4);
		setCatalogHitArea(this, clothingcatalogPage1CloseButton, "clothingcatalog/page1CloseHit", 4);
		clothingcatalogPage1NextButton.setInteractive({ useHandCursor: true });
		clothingcatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(clothingcatalogPage1NextButton, clothingcatalogPage1Next, "clothingcatalog/page1Next");

		clothingcatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(clothingcatalogPage1CloseButton, clothingcatalogPage1Close, "clothingcatalog/page1Close");

		clothingcatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy1Button, clothingcatalogPage2Buy1, "clothingcatalog/page2Buy1");

		clothingcatalogPage2Buy1Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 1);
		});

		clothingcatalogPage2Buy1Button.on("pointerup", () => {
			buyCatalogItem(1);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy2Button, clothingcatalogPage2Buy2, "clothingcatalog/page2Buy2");

		clothingcatalogPage2Buy2Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 2);
		});

		clothingcatalogPage2Buy2Button.on("pointerup", () => {
			buyCatalogItem(2);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy3Button, clothingcatalogPage2Buy3, "clothingcatalog/page2Buy3");

		clothingcatalogPage2Buy3Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 4);
		});

		clothingcatalogPage2Buy3Button.on("pointerup", () => {
			buyCatalogItem(4);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy4Button, clothingcatalogPage2Buy4, "clothingcatalog/page2Buy4");

		clothingcatalogPage2Buy4Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 5);
		});

		clothingcatalogPage2Buy4Button.on("pointerup", () => {
			buyCatalogItem(5);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy5Button, clothingcatalogPage2Buy5, "clothingcatalog/page2Buy5");

		clothingcatalogPage2Buy5Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 7);
		});

		clothingcatalogPage2Buy5Button.on("pointerup", () => {
			buyCatalogItem(7);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy6Button, clothingcatalogPage2Buy6, "clothingcatalog/page2Buy6");

		clothingcatalogPage2Buy6Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 8);
		});

		clothingcatalogPage2Buy6Button.on("pointerup", () => {
			buyCatalogItem(8);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy7Button, clothingcatalogPage2Buy7, "clothingcatalog/page2Buy7");

		clothingcatalogPage2Buy7Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 10);
		});

		clothingcatalogPage2Buy7Button.on("pointerup", () => {
			buyCatalogItem(10);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy8Button, clothingcatalogPage2Buy8, "clothingcatalog/page2Buy8");

		clothingcatalogPage2Buy8Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 11);
		});

		clothingcatalogPage2Buy8Button.on("pointerup", () => {
			buyCatalogItem(11);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy9Button, clothingcatalogPage2Buy9, "clothingcatalog/page2Buy9");

		clothingcatalogPage2Buy9Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 9);
		});

		clothingcatalogPage2Buy9Button.on("pointerup", () => {
			buyCatalogItem(9);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy10Button, clothingcatalogPage2Buy10, "clothingcatalog/page2Buy10");

		clothingcatalogPage2Buy10Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 3);
		});

		clothingcatalogPage2Buy10Button.on("pointerup", () => {
			buyCatalogItem(3);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy11Button, clothingcatalogPage2Buy11, "clothingcatalog/page2Buy11");

		clothingcatalogPage2Buy11Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 6);
		});

		clothingcatalogPage2Buy11Button.on("pointerup", () => {
			buyCatalogItem(6);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy12Button, clothingcatalogPage2Buy12, "clothingcatalog/page2Buy12");

		clothingcatalogPage2Buy12Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 12);
		});

		clothingcatalogPage2Buy12Button.on("pointerup", () => {
			buyCatalogItem(12);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy13Button, clothingcatalogPage2Buy13, "clothingcatalog/page2Buy13");

		clothingcatalogPage2Buy13Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 13);
		});

		clothingcatalogPage2Buy13Button.on("pointerup", () => {
			buyCatalogItem(13);
		});

		addCatalogButtonStates(clothingcatalogPage2Buy14Button, clothingcatalogPage2Buy14, "clothingcatalog/page2Buy14");

		clothingcatalogPage2Buy14Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page2PenguinClip, 15);
		});

		clothingcatalogPage2Buy14Button.on("pointerup", () => {
			buyCatalogItem(15);
		});

		addCatalogButtonStates(clothingcatalogPage2PreviousButton, clothingcatalogPage2Previous, "clothingcatalog/page2Previous");

		clothingcatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(clothingcatalogPage2NextButton, clothingcatalogPage2Next, "clothingcatalog/page2Next");

		clothingcatalogPage2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(clothingcatalogPage2CloseButton, clothingcatalogPage2Close, "clothingcatalog/page2Close");

		clothingcatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage2SecretClipFrame2Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage2SecretClipFrame2BuyButton, clothingcatalogPage2SecretClipFrame2Buy, "clothingcatalog/page2SecretClipFrame2Buy");

		clothingcatalogPage2SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(452);
		});

		addCatalogButtonStates(clothingcatalogPage2SecretClipFrame2Secret2Button, clothingcatalogPage2SecretClipFrame2Secret2, "clothingcatalog/page2SecretClipFrame2Secret2");

		clothingcatalogPage2SecretClipFrame2Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		clothingcatalogPage2SecretClipFrame3Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage2SecretClipFrame3BuyButton, clothingcatalogPage2SecretClipFrame3Buy, "clothingcatalog/page2SecretClipFrame3Buy");

		clothingcatalogPage2SecretClipFrame3BuyButton.on("pointerup", () => {
			buyCatalogItem(456);
		});

		addCatalogButtonStates(clothingcatalogPage2SecretClipFrame3Secret2Button, clothingcatalogPage2SecretClipFrame3Secret2, "clothingcatalog/page2SecretClipFrame3Secret2");

		clothingcatalogPage2SecretClipFrame3Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage2SecretButton, "default");

		clothingcatalogPage2SecretButton.on("pointerup", () => {
			if(this.catalogClips.page2SecretClip.visits === 3) {
				setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 3);
				return;
			}

			setCatalogClipFrame(this, this.catalogClips.page2SecretClip, 2);
		});

		addCatalogButtonStates(clothingcatalogPage3BuyButton, clothingcatalogPage3Buy, "clothingcatalog/page3Buy");

		clothingcatalogPage3BuyButton.on("pointerup", () => {
			buyCatalogItem(TSHIRT_ITEMS[this.catalogVars.colourChoice ?? 0][this.catalogVars.symbolChoice ?? 0]);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt1Button, clothingcatalogPage3Tshirtbuilt1, "clothingcatalog/page3Tshirtbuilt1");

		clothingcatalogPage3Tshirtbuilt1Button.on("pointerup", () => {
			this.catalogVars.colourChoice = 0;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt2Button, clothingcatalogPage3Tshirtbuilt2, "clothingcatalog/page3Tshirtbuilt2");

		clothingcatalogPage3Tshirtbuilt2Button.on("pointerup", () => {
			this.catalogVars.colourChoice = 2;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt3Button, clothingcatalogPage3Tshirtbuilt3, "clothingcatalog/page3Tshirtbuilt3");

		clothingcatalogPage3Tshirtbuilt3Button.on("pointerup", () => {
			this.catalogVars.colourChoice = 1;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt4Button, clothingcatalogPage3Tshirtbuilt4, "clothingcatalog/page3Tshirtbuilt4");

		clothingcatalogPage3Tshirtbuilt4Button.on("pointerup", () => {
			this.catalogVars.symbolChoice = 0;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt5Button, clothingcatalogPage3Tshirtbuilt5, "clothingcatalog/page3Tshirtbuilt5");

		clothingcatalogPage3Tshirtbuilt5Button.on("pointerup", () => {
			this.catalogVars.symbolChoice = 1;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt6Button, clothingcatalogPage3Tshirtbuilt6, "clothingcatalog/page3Tshirtbuilt6");

		clothingcatalogPage3Tshirtbuilt6Button.on("pointerup", () => {
			this.catalogVars.symbolChoice = 2;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt7Button, clothingcatalogPage3Tshirtbuilt7, "clothingcatalog/page3Tshirtbuilt7");

		clothingcatalogPage3Tshirtbuilt7Button.on("pointerup", () => {
			this.catalogVars.symbolChoice = 3;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt8Button, clothingcatalogPage3Tshirtbuilt8, "clothingcatalog/page3Tshirtbuilt8");

		clothingcatalogPage3Tshirtbuilt8Button.on("pointerup", () => {
			this.catalogVars.symbolChoice = 4;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt9Button, clothingcatalogPage3Tshirtbuilt9, "clothingcatalog/page3Tshirtbuilt9");

		clothingcatalogPage3Tshirtbuilt9Button.on("pointerup", () => {
			this.catalogVars.colourChoice = 3;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3Tshirtbuilt10Button, clothingcatalogPage3Tshirtbuilt10, "clothingcatalog/page3Tshirtbuilt10");

		clothingcatalogPage3Tshirtbuilt10Button.on("pointerup", () => {
			this.catalogVars.colourChoice = 4;
			setCatalogClipFrame(this, this.catalogClips.page3TshirtbuiltClip, 1 + (this.catalogVars.colourChoice ?? 0) * 5 + (this.catalogVars.symbolChoice ?? 0) * 1);
		});

		addCatalogButtonStates(clothingcatalogPage3PreviousButton, clothingcatalogPage3Previous, "clothingcatalog/page3Previous");

		clothingcatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(clothingcatalogPage3NextButton, clothingcatalogPage3Next, "clothingcatalog/page3Next");

		clothingcatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(clothingcatalogPage3CloseButton, clothingcatalogPage3Close, "clothingcatalog/page3Close");

		clothingcatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy1Button, clothingcatalogPage4Buy1, "clothingcatalog/page4Buy1");

		clothingcatalogPage4Buy1Button.on("pointerup", () => {
			buyCatalogItem(4293);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy2Button, clothingcatalogPage4Buy2, "clothingcatalog/page4Buy2");

		clothingcatalogPage4Buy2Button.on("pointerup", () => {
			buyCatalogItem(5002);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy3Button, clothingcatalogPage4Buy3, "clothingcatalog/page4Buy3");

		clothingcatalogPage4Buy3Button.on("pointerup", () => {
			buyCatalogItem(6059);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy4Button, clothingcatalogPage4Buy4, "clothingcatalog/page4Buy4");

		clothingcatalogPage4Buy4Button.on("pointerup", () => {
			buyCatalogItem(1210);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy5Button, clothingcatalogPage4Buy5, "clothingcatalog/page4Buy5");

		clothingcatalogPage4Buy5Button.on("pointerup", () => {
			buyCatalogItem(380);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy6Button, clothingcatalogPage4Buy6, "clothingcatalog/page4Buy6");

		clothingcatalogPage4Buy6Button.on("pointerup", () => {
			buyCatalogItem(1060);
		});

		addCatalogButtonStates(clothingcatalogPage4Buy7Button, clothingcatalogPage4Buy7, "clothingcatalog/page4Buy7");

		clothingcatalogPage4Buy7Button.on("pointerup", () => {
			buyCatalogItem(4134);
		});

		addCatalogButtonStates(clothingcatalogPage4PreviousButton, clothingcatalogPage4Previous, "clothingcatalog/page4Previous");

		clothingcatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(clothingcatalogPage4NextButton, clothingcatalogPage4Next, "clothingcatalog/page4Next");

		clothingcatalogPage4NextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(clothingcatalogPage4CloseButton, clothingcatalogPage4Close, "clothingcatalog/page4Close");

		clothingcatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy1Button, clothingcatalogPage5Buy1, "clothingcatalog/page5Buy1");

		clothingcatalogPage5Buy1Button.on("pointerup", () => {
			buyCatalogItem(4294);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy2Button, clothingcatalogPage5Buy2, "clothingcatalog/page5Buy2");

		clothingcatalogPage5Buy2Button.on("pointerup", () => {
			buyCatalogItem(6060);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy3Button, clothingcatalogPage5Buy3, "clothingcatalog/page5Buy3");

		clothingcatalogPage5Buy3Button.on("pointerup", () => {
			buyCatalogItem(1211);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy4Button, clothingcatalogPage5Buy4, "clothingcatalog/page5Buy4");

		clothingcatalogPage5Buy4Button.on("pointerup", () => {
			buyCatalogItem(2029);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy5Button, clothingcatalogPage5Buy5, "clothingcatalog/page5Buy5");

		clothingcatalogPage5Buy5Button.on("pointerup", () => {
			buyCatalogItem(1212);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy6Button, clothingcatalogPage5Buy6, "clothingcatalog/page5Buy6");

		clothingcatalogPage5Buy6Button.on("pointerup", () => {
			buyCatalogItem(5088);
		});

		addCatalogButtonStates(clothingcatalogPage5Buy7Button, clothingcatalogPage5Buy7, "clothingcatalog/page5Buy7");

		clothingcatalogPage5Buy7Button.on("pointerup", () => {
			buyCatalogItem(4295);
		});

		addCatalogButtonStates(clothingcatalogPage5PreviousButton, clothingcatalogPage5Previous, "clothingcatalog/page5Previous");

		clothingcatalogPage5PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(clothingcatalogPage5NextButton, clothingcatalogPage5Next, "clothingcatalog/page5Next");

		clothingcatalogPage5NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(clothingcatalogPage5CloseButton, clothingcatalogPage5Close, "clothingcatalog/page5Close");

		clothingcatalogPage5CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage5SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage5SecretClipFrame2BuyButton, clothingcatalogPage5SecretClipFrame2Buy, "clothingcatalog/page5SecretClipFrame2Buy");

		clothingcatalogPage5SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(3026);
		});

		addCatalogButtonStates(clothingcatalogPage5SecretClipFrame2Light12Button, clothingcatalogPage5SecretClipFrame2Light12, "clothingcatalog/page5SecretClipFrame2Light12");

		clothingcatalogPage5SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage5SecretButton, "default");

		clothingcatalogPage5SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page5SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage6Buy1Button, clothingcatalogPage6Buy1, "clothingcatalog/page6Buy1");

		clothingcatalogPage6Buy1Button.on("pointerup", () => {
			buyCatalogItem(657);
		});

		addCatalogButtonStates(clothingcatalogPage6Buy2Button, clothingcatalogPage6Buy2, "clothingcatalog/page6Buy2");

		clothingcatalogPage6Buy2Button.on("pointerup", () => {
			buyCatalogItem(1085);
		});

		addCatalogButtonStates(clothingcatalogPage6Buy3Button, clothingcatalogPage6Buy3, "clothingcatalog/page6Buy3");

		clothingcatalogPage6Buy3Button.on("pointerup", () => {
			buyCatalogItem(4296);
		});

		addCatalogButtonStates(clothingcatalogPage6Buy4Button, clothingcatalogPage6Buy4, "clothingcatalog/page6Buy4");

		clothingcatalogPage6Buy4Button.on("pointerup", () => {
			buyCatalogItem(4107);
		});

		addCatalogButtonStates(clothingcatalogPage6Buy5Button, clothingcatalogPage6Buy5, "clothingcatalog/page6Buy5");

		clothingcatalogPage6Buy5Button.on("pointerup", () => {
			buyCatalogItem(307);
		});

		addCatalogButtonStates(clothingcatalogPage6Buy6Button, clothingcatalogPage6Buy6, "clothingcatalog/page6Buy6");

		clothingcatalogPage6Buy6Button.on("pointerup", () => {
			buyCatalogItem(360);
		});

		addCatalogButtonStates(clothingcatalogPage6PreviousButton, clothingcatalogPage6Previous, "clothingcatalog/page6Previous");

		clothingcatalogPage6PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(clothingcatalogPage6NextButton, clothingcatalogPage6Next, "clothingcatalog/page6Next");

		clothingcatalogPage6NextButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(clothingcatalogPage6CloseButton, clothingcatalogPage6Close, "clothingcatalog/page6Close");

		clothingcatalogPage6CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy1Button, clothingcatalogPage7Buy1, "clothingcatalog/page7Buy1");

		clothingcatalogPage7Buy1Button.on("pointerup", () => {
			buyCatalogItem(4146);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy2Button, clothingcatalogPage7Buy2, "clothingcatalog/page7Buy2");

		clothingcatalogPage7Buy2Button.on("pointerup", () => {
			buyCatalogItem(1106);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy3Button, clothingcatalogPage7Buy3, "clothingcatalog/page7Buy3");

		clothingcatalogPage7Buy3Button.on("pointerup", () => {
			buyCatalogItem(2014);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy4Button, clothingcatalogPage7Buy4, "clothingcatalog/page7Buy4");

		clothingcatalogPage7Buy4Button.on("pointerup", () => {
			buyCatalogItem(3038);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy5Button, clothingcatalogPage7Buy5, "clothingcatalog/page7Buy5");

		clothingcatalogPage7Buy5Button.on("pointerup", () => {
			buyCatalogItem(289);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy6Button, clothingcatalogPage7Buy6, "clothingcatalog/page7Buy6");

		clothingcatalogPage7Buy6Button.on("pointerup", () => {
			buyCatalogItem(1091);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy7Button, clothingcatalogPage7Buy7, "clothingcatalog/page7Buy7");

		clothingcatalogPage7Buy7Button.on("pointerup", () => {
			buyCatalogItem(3033);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy8Button, clothingcatalogPage7Buy8, "clothingcatalog/page7Buy8");

		clothingcatalogPage7Buy8Button.on("pointerup", () => {
			buyCatalogItem(4123);
		});

		addCatalogButtonStates(clothingcatalogPage7Buy9Button, clothingcatalogPage7Buy9, "clothingcatalog/page7Buy9");

		clothingcatalogPage7Buy9Button.on("pointerup", () => {
			buyCatalogItem(482);
		});

		addCatalogButtonStates(clothingcatalogPage7PreviousButton, clothingcatalogPage7Previous, "clothingcatalog/page7Previous");

		clothingcatalogPage7PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(clothingcatalogPage7NextButton, clothingcatalogPage7Next, "clothingcatalog/page7Next");

		clothingcatalogPage7NextButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(clothingcatalogPage7CloseButton, clothingcatalogPage7Close, "clothingcatalog/page7Close");

		clothingcatalogPage7CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage7SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage7SecretClipFrame2BuyButton, clothingcatalogPage7SecretClipFrame2Buy, "clothingcatalog/page7SecretClipFrame2Buy");

		clothingcatalogPage7SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4186);
		});

		addCatalogButtonStates(clothingcatalogPage7SecretClipFrame2Light12Button, clothingcatalogPage7SecretClipFrame2Light12, "clothingcatalog/page7SecretClipFrame2Light12");

		clothingcatalogPage7SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage7Secret1Button, "default");

		clothingcatalogPage7Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage7Secret2Button, "default");

		clothingcatalogPage7Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7SecretClip, 1);
		});

		clothingcatalogPage7Secret1ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage7Secret1ClipFrame2BuyButton, clothingcatalogPage7Secret1ClipFrame2Buy, "clothingcatalog/page7Secret1ClipFrame2Buy");

		clothingcatalogPage7Secret1ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(1205);
		});

		addCatalogButtonStates(clothingcatalogPage7Secret1ClipFrame2Light12Button, clothingcatalogPage7Secret1ClipFrame2Light12, "clothingcatalog/page7Secret1ClipFrame2Light12");

		clothingcatalogPage7Secret1ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7Secret1Clip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage7Secret3Button, "default");

		clothingcatalogPage7Secret3Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage8Buy1Button, clothingcatalogPage8Buy1, "clothingcatalog/page8Buy1");

		clothingcatalogPage8Buy1Button.on("pointerup", () => {
			buyCatalogItem(4285);
		});

		addCatalogButtonStates(clothingcatalogPage8Buy2Button, clothingcatalogPage8Buy2, "clothingcatalog/page8Buy2");

		clothingcatalogPage8Buy2Button.on("pointerup", () => {
			buyCatalogItem(4284);
		});

		addCatalogButtonStates(clothingcatalogPage8Buy3Button, clothingcatalogPage8Buy3, "clothingcatalog/page8Buy3");

		clothingcatalogPage8Buy3Button.on("pointerup", () => {
			buyCatalogItem(1204);
		});

		addCatalogButtonStates(clothingcatalogPage8Buy4Button, clothingcatalogPage8Buy4, "clothingcatalog/page8Buy4");

		clothingcatalogPage8Buy4Button.on("pointerup", () => {
			buyCatalogItem(1203);
		});

		addCatalogButtonStates(clothingcatalogPage8Buy5Button, clothingcatalogPage8Buy5, "clothingcatalog/page8Buy5");

		clothingcatalogPage8Buy5Button.on("pointerup", () => {
			buyCatalogItem(4283);
		});

		addCatalogButtonStates(clothingcatalogPage8PreviousButton, clothingcatalogPage8Previous, "clothingcatalog/page8Previous");

		clothingcatalogPage8PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(clothingcatalogPage8NextButton, clothingcatalogPage8Next, "clothingcatalog/page8Next");

		clothingcatalogPage8NextButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(clothingcatalogPage8CloseButton, clothingcatalogPage8Close, "clothingcatalog/page8Close");

		clothingcatalogPage8CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage8SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage8SecretClipFrame2Light12Button, clothingcatalogPage8SecretClipFrame2Light12, "clothingcatalog/page8SecretClipFrame2Light12");

		clothingcatalogPage8SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage8SecretClipFrame2Buy1Button, clothingcatalogPage8SecretClipFrame2Buy1, "clothingcatalog/page8SecretClipFrame2Buy1");

		clothingcatalogPage8SecretClipFrame2Buy1Button.on("pointerup", () => {
			buyCatalogItem(4133);
		});

		addCatalogButtonStates(clothingcatalogPage8SecretClipFrame2Buy2Button, clothingcatalogPage8SecretClipFrame2Buy2, "clothingcatalog/page8SecretClipFrame2Buy2");

		clothingcatalogPage8SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyCatalogItem(1100);
		});

		addCatalogSecretStars(this, clothingcatalogPage8Secret1Button, "default");

		clothingcatalogPage8Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8SecretClip, 1);
		});

		clothingcatalogPage8Secret1ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage8Secret1ClipFrame2BuyButton, clothingcatalogPage8Secret1ClipFrame2Buy, "clothingcatalog/page8Secret1ClipFrame2Buy");

		clothingcatalogPage8Secret1ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(5087);
		});

		addCatalogButtonStates(clothingcatalogPage8Secret1ClipFrame2Light12Button, clothingcatalogPage8Secret1ClipFrame2Light12, "clothingcatalog/page8Secret1ClipFrame2Light12");

		clothingcatalogPage8Secret1ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8Secret1Clip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage8Secret2Button, "default");

		clothingcatalogPage8Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage9Buy1Button, clothingcatalogPage9Buy1, "clothingcatalog/page9Buy1");

		clothingcatalogPage9Buy1Button.on("pointerup", () => {
			buyCatalogItem(241);
		});

		addCatalogButtonStates(clothingcatalogPage9Buy2Button, clothingcatalogPage9Buy2, "clothingcatalog/page9Buy2");

		clothingcatalogPage9Buy2Button.on("pointerup", () => {
			buyCatalogItem(4149);
		});

		addCatalogButtonStates(clothingcatalogPage9PreviousButton, clothingcatalogPage9Previous, "clothingcatalog/page9Previous");

		clothingcatalogPage9PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(clothingcatalogPage9NextButton, clothingcatalogPage9Next, "clothingcatalog/page9Next");

		clothingcatalogPage9NextButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(clothingcatalogPage9CloseButton, clothingcatalogPage9Close, "clothingcatalog/page9Close");

		clothingcatalogPage9CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage9SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage9SecretClipFrame2BuyButton, clothingcatalogPage9SecretClipFrame2Buy, "clothingcatalog/page9SecretClipFrame2Buy");

		clothingcatalogPage9SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(5011);
		});

		addCatalogButtonStates(clothingcatalogPage9SecretClipFrame2Light12Button, clothingcatalogPage9SecretClipFrame2Light12, "clothingcatalog/page9SecretClipFrame2Light12");

		clothingcatalogPage9SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage9Secret1Button, "default");

		clothingcatalogPage9Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage9Secret2Button, "default");

		clothingcatalogPage9Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9Secret1Clip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage9Secret3Button, "default");

		clothingcatalogPage9Secret3Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9Secret2Clip, 1);
		});

		clothingcatalogPage9Secret2ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9Secret2Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage9Secret2ClipFrame2BuyButton, clothingcatalogPage9Secret2ClipFrame2Buy, "clothingcatalog/page9Secret2ClipFrame2Buy");

		clothingcatalogPage9Secret2ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(483);
		});

		addCatalogButtonStates(clothingcatalogPage9Secret2ClipFrame2Light12Button, clothingcatalogPage9Secret2ClipFrame2Light12, "clothingcatalog/page9Secret2ClipFrame2Light12");

		clothingcatalogPage9Secret2ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9Secret2Clip, 1);
		});

		clothingcatalogPage9Secret1ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage9Secret1ClipFrame2BuyButton, clothingcatalogPage9Secret1ClipFrame2Buy, "clothingcatalog/page9Secret1ClipFrame2Buy");

		clothingcatalogPage9Secret1ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(3035);
		});

		addCatalogButtonStates(clothingcatalogPage9Secret1ClipFrame2Light12Button, clothingcatalogPage9Secret1ClipFrame2Light12, "clothingcatalog/page9Secret1ClipFrame2Light12");

		clothingcatalogPage9Secret1ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage10Buy1Button, clothingcatalogPage10Buy1, "clothingcatalog/page10Buy1");

		clothingcatalogPage10Buy1Button.on("pointerup", () => {
			buyCatalogItem(1202);
		});

		addCatalogButtonStates(clothingcatalogPage10Buy2Button, clothingcatalogPage10Buy2, "clothingcatalog/page10Buy2");

		clothingcatalogPage10Buy2Button.on("pointerup", () => {
			buyCatalogItem(4287);
		});

		addCatalogButtonStates(clothingcatalogPage10Buy3Button, clothingcatalogPage10Buy3, "clothingcatalog/page10Buy3");

		clothingcatalogPage10Buy3Button.on("pointerup", () => {
			buyCatalogItem(4286);
		});

		addCatalogButtonStates(clothingcatalogPage10Buy4Button, clothingcatalogPage10Buy4, "clothingcatalog/page10Buy4");

		clothingcatalogPage10Buy4Button.on("pointerup", () => {
			buyCatalogItem(447);
		});

		addCatalogButtonStates(clothingcatalogPage10Buy5Button, clothingcatalogPage10Buy5, "clothingcatalog/page10Buy5");

		clothingcatalogPage10Buy5Button.on("pointerup", () => {
			buyCatalogItem(284);
		});

		addCatalogButtonStates(clothingcatalogPage10Buy6Button, clothingcatalogPage10Buy6, "clothingcatalog/page10Buy6");

		clothingcatalogPage10Buy6Button.on("pointerup", () => {
			buyCatalogItem(370);
		});

		addCatalogButtonStates(clothingcatalogPage10PreviousButton, clothingcatalogPage10Previous, "clothingcatalog/page10Previous");

		clothingcatalogPage10PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(clothingcatalogPage10NextButton, clothingcatalogPage10Next, "clothingcatalog/page10Next");

		clothingcatalogPage10NextButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		addCatalogButtonStates(clothingcatalogPage10CloseButton, clothingcatalogPage10Close, "clothingcatalog/page10Close");

		clothingcatalogPage10CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage10SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage10SecretClipFrame2Buy1Button, clothingcatalogPage10SecretClipFrame2Buy1, "clothingcatalog/page10SecretClipFrame2Buy1");

		clothingcatalogPage10SecretClipFrame2Buy1Button.on("pointerup", () => {
			buyCatalogItem(1026);
		});

		addCatalogButtonStates(clothingcatalogPage10SecretClipFrame2Buy2Button, clothingcatalogPage10SecretClipFrame2Buy2, "clothingcatalog/page10SecretClipFrame2Buy2");

		clothingcatalogPage10SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyCatalogItem(4041);
		});

		addCatalogButtonStates(clothingcatalogPage10SecretClipFrame2Light12Button, clothingcatalogPage10SecretClipFrame2Light12, "clothingcatalog/page10SecretClipFrame2Light12");

		clothingcatalogPage10SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage10Secret1Button, "default");

		clothingcatalogPage10Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page10SecretClip, 1);
		});

		clothingcatalogPage10Secret1ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage10Secret1ClipFrame2BuyButton, clothingcatalogPage10Secret1ClipFrame2Buy, "clothingcatalog/page10Secret1ClipFrame2Buy");

		clothingcatalogPage10Secret1ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4042);
		});

		addCatalogButtonStates(clothingcatalogPage10Secret1ClipFrame2Light12Button, clothingcatalogPage10Secret1ClipFrame2Light12, "clothingcatalog/page10Secret1ClipFrame2Light12");

		clothingcatalogPage10Secret1ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10Secret1Clip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage10Secret2Button, "default");

		clothingcatalogPage10Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page10Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy1Button, clothingcatalogPage11Buy1, "clothingcatalog/page11Buy1");

		clothingcatalogPage11Buy1Button.on("pointerup", () => {
			buyCatalogItem(1206);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy2Button, clothingcatalogPage11Buy2, "clothingcatalog/page11Buy2");

		clothingcatalogPage11Buy2Button.on("pointerup", () => {
			buyCatalogItem(2028);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy3Button, clothingcatalogPage11Buy3, "clothingcatalog/page11Buy3");

		clothingcatalogPage11Buy3Button.on("pointerup", () => {
			buyCatalogItem(4288);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy4Button, clothingcatalogPage11Buy4, "clothingcatalog/page11Buy4");

		clothingcatalogPage11Buy4Button.on("pointerup", () => {
			buyCatalogItem(4147);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy5Button, clothingcatalogPage11Buy5, "clothingcatalog/page11Buy5");

		clothingcatalogPage11Buy5Button.on("pointerup", () => {
			buyCatalogItem(1105);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy6Button, clothingcatalogPage11Buy6, "clothingcatalog/page11Buy6");

		clothingcatalogPage11Buy6Button.on("pointerup", () => {
			buyCatalogItem(4145);
		});

		addCatalogButtonStates(clothingcatalogPage11Buy7Button, clothingcatalogPage11Buy7, "clothingcatalog/page11Buy7");

		clothingcatalogPage11Buy7Button.on("pointerup", () => {
			buyCatalogItem(6010);
		});

		addCatalogButtonStates(clothingcatalogPage11PreviousButton, clothingcatalogPage11Previous, "clothingcatalog/page11Previous");

		clothingcatalogPage11PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(clothingcatalogPage11NextButton, clothingcatalogPage11Next, "clothingcatalog/page11Next");

		clothingcatalogPage11NextButton.on("pointerup", () => {
			goToCatalogPage(this, 11);
		});

		addCatalogButtonStates(clothingcatalogPage11CloseButton, clothingcatalogPage11Close, "clothingcatalog/page11Close");

		clothingcatalogPage11CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage11SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage11SecretClipFrame2BuyButton, clothingcatalogPage11SecretClipFrame2Buy, "clothingcatalog/page11SecretClipFrame2Buy");

		clothingcatalogPage11SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(6058);
		});

		addCatalogButtonStates(clothingcatalogPage11SecretClipFrame2Light12Button, clothingcatalogPage11SecretClipFrame2Light12, "clothingcatalog/page11SecretClipFrame2Light12");

		clothingcatalogPage11SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage11SecretButton, "default");

		clothingcatalogPage11SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page11SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage12Buy1Button, clothingcatalogPage12Buy1, "clothingcatalog/page12Buy1");

		clothingcatalogPage12Buy1Button.on("pointerup", () => {
			buyCatalogItem(6053);
		});

		addCatalogButtonStates(clothingcatalogPage12Buy2Button, clothingcatalogPage12Buy2, "clothingcatalog/page12Buy2");

		clothingcatalogPage12Buy2Button.on("pointerup", () => {
			buyCatalogItem(4276);
		});

		addCatalogButtonStates(clothingcatalogPage12Buy3Button, clothingcatalogPage12Buy3, "clothingcatalog/page12Buy3");

		clothingcatalogPage12Buy3Button.on("pointerup", () => {
			buyCatalogItem(4275);
		});

		addCatalogButtonStates(clothingcatalogPage12Buy4Button, clothingcatalogPage12Buy4, "clothingcatalog/page12Buy4");

		clothingcatalogPage12Buy4Button.on("pointerup", () => {
			buyCatalogItem(373);
		});

		addCatalogButtonStates(clothingcatalogPage12Buy5Button, clothingcatalogPage12Buy5, "clothingcatalog/page12Buy5");

		clothingcatalogPage12Buy5Button.on("pointerup", () => {
			buyCatalogItem(5082);
		});

		addCatalogButtonStates(clothingcatalogPage12PreviousButton, clothingcatalogPage12Previous, "clothingcatalog/page12Previous");

		clothingcatalogPage12PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		addCatalogButtonStates(clothingcatalogPage12NextButton, clothingcatalogPage12Next, "clothingcatalog/page12Next");

		clothingcatalogPage12NextButton.on("pointerup", () => {
			goToCatalogPage(this, 12);
		});

		addCatalogButtonStates(clothingcatalogPage12CloseButton, clothingcatalogPage12Close, "clothingcatalog/page12Close");

		clothingcatalogPage12CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage12Secret3ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12Secret3Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage12Secret3ClipFrame2Light12Button, clothingcatalogPage12Secret3ClipFrame2Light12, "clothingcatalog/page12Secret3ClipFrame2Light12");

		clothingcatalogPage12Secret3ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12Secret3Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage12Secret3ClipFrame2Buy1Button, clothingcatalogPage12Secret3ClipFrame2Buy1, "clothingcatalog/page12Secret3ClipFrame2Buy1");

		clothingcatalogPage12Secret3ClipFrame2Buy1Button.on("pointerup", () => {
			buyCatalogItem(1111);
		});

		addCatalogButtonStates(clothingcatalogPage12Secret3ClipFrame2Buy2Button, clothingcatalogPage12Secret3ClipFrame2Buy2, "clothingcatalog/page12Secret3ClipFrame2Buy2");

		clothingcatalogPage12Secret3ClipFrame2Buy2Button.on("pointerup", () => {
			buyCatalogItem(4023);
		});

		addCatalogSecretStars(this, clothingcatalogPage12SecretButton, "default");

		clothingcatalogPage12SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page12Secret3Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage13Buy1Button, clothingcatalogPage13Buy1, "clothingcatalog/page13Buy1");

		clothingcatalogPage13Buy1Button.on("pointerup", () => {
			buyCatalogItem(4277);
		});

		addCatalogButtonStates(clothingcatalogPage13Buy2Button, clothingcatalogPage13Buy2, "clothingcatalog/page13Buy2");

		clothingcatalogPage13Buy2Button.on("pointerup", () => {
			buyCatalogItem(1195);
		});

		addCatalogButtonStates(clothingcatalogPage13Buy3Button, clothingcatalogPage13Buy3, "clothingcatalog/page13Buy3");

		clothingcatalogPage13Buy3Button.on("pointerup", () => {
			buyCatalogItem(5083);
		});

		addCatalogButtonStates(clothingcatalogPage13Buy4Button, clothingcatalogPage13Buy4, "clothingcatalog/page13Buy4");

		clothingcatalogPage13Buy4Button.on("pointerup", () => {
			buyCatalogItem(6054);
		});

		addCatalogButtonStates(clothingcatalogPage13Buy5Button, clothingcatalogPage13Buy5, "clothingcatalog/page13Buy5");

		clothingcatalogPage13Buy5Button.on("pointerup", () => {
			buyCatalogItem(4024);
		});

		addCatalogButtonStates(clothingcatalogPage13Buy6Button, clothingcatalogPage13Buy6, "clothingcatalog/page13Buy6");

		clothingcatalogPage13Buy6Button.on("pointerup", () => {
			buyCatalogItem(1050);
		});

		addCatalogButtonStates(clothingcatalogPage13PreviousButton, clothingcatalogPage13Previous, "clothingcatalog/page13Previous");

		clothingcatalogPage13PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 11);
		});

		addCatalogButtonStates(clothingcatalogPage13NextButton, clothingcatalogPage13Next, "clothingcatalog/page13Next");

		clothingcatalogPage13NextButton.on("pointerup", () => {
			goToCatalogPage(this, 13);
		});

		addCatalogButtonStates(clothingcatalogPage13CloseButton, clothingcatalogPage13Close, "clothingcatalog/page13Close");

		clothingcatalogPage13CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage13Secret11ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13Secret11Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage13Secret11ClipFrame2BuyButton, clothingcatalogPage13Secret11ClipFrame2Buy, "clothingcatalog/page13Secret11ClipFrame2Buy");

		clothingcatalogPage13Secret11ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(3019);
		});

		addCatalogButtonStates(clothingcatalogPage13Secret11ClipFrame2Light12Button, clothingcatalogPage13Secret11ClipFrame2Light12, "clothingcatalog/page13Secret11ClipFrame2Light12");

		clothingcatalogPage13Secret11ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13Secret11Clip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage13SecretButton, "default");

		clothingcatalogPage13SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page13Secret11Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy1Button, clothingcatalogPage14Buy1, "clothingcatalog/page14Buy1");

		clothingcatalogPage14Buy1Button.on("pointerup", () => {
			buyCatalogItem(1193);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy2Button, clothingcatalogPage14Buy2, "clothingcatalog/page14Buy2");

		clothingcatalogPage14Buy2Button.on("pointerup", () => {
			buyCatalogItem(1110);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy3Button, clothingcatalogPage14Buy3, "clothingcatalog/page14Buy3");

		clothingcatalogPage14Buy3Button.on("pointerup", () => {
			buyCatalogItem(1194);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy4Button, clothingcatalogPage14Buy4, "clothingcatalog/page14Buy4");

		clothingcatalogPage14Buy4Button.on("pointerup", () => {
			buyCatalogItem(3004);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy5Button, clothingcatalogPage14Buy5, "clothingcatalog/page14Buy5");

		clothingcatalogPage14Buy5Button.on("pointerup", () => {
			buyCatalogItem(5001);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy6Button, clothingcatalogPage14Buy6, "clothingcatalog/page14Buy6");

		clothingcatalogPage14Buy6Button.on("pointerup", () => {
			buyCatalogItem(3018);
		});

		addCatalogButtonStates(clothingcatalogPage14Buy7Button, clothingcatalogPage14Buy7, "clothingcatalog/page14Buy7");

		clothingcatalogPage14Buy7Button.on("pointerup", () => {
			buyCatalogItem(3030);
		});

		addCatalogButtonStates(clothingcatalogPage14PreviousButton, clothingcatalogPage14Previous, "clothingcatalog/page14Previous");

		clothingcatalogPage14PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 12);
		});

		addCatalogButtonStates(clothingcatalogPage14NextButton, clothingcatalogPage14Next, "clothingcatalog/page14Next");

		clothingcatalogPage14NextButton.on("pointerup", () => {
			goToCatalogPage(this, 14);
		});

		addCatalogButtonStates(clothingcatalogPage14CloseButton, clothingcatalogPage14Close, "clothingcatalog/page14Close");

		clothingcatalogPage14CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogSecretStars(this, clothingcatalogPage14Secret1Button, "default");

		clothingcatalogPage14Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14Secret4Clip, 1);
		});

		clothingcatalogPage14Secret4ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14Secret4Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage14Secret4ClipFrame2BuyButton, clothingcatalogPage14Secret4ClipFrame2Buy, "clothingcatalog/page14Secret4ClipFrame2Buy");

		clothingcatalogPage14Secret4ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(3013);
		});

		addCatalogButtonStates(clothingcatalogPage14Secret4ClipFrame2Light12Button, clothingcatalogPage14Secret4ClipFrame2Light12, "clothingcatalog/page14Secret4ClipFrame2Light12");

		clothingcatalogPage14Secret4ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14Secret4Clip, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage14Secret2Button, "default");

		clothingcatalogPage14Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14Secret5Clip, 1);
		});

		clothingcatalogPage14Secret5ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14Secret5Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage14Secret5ClipFrame2BuyButton, clothingcatalogPage14Secret5ClipFrame2Buy, "clothingcatalog/page14Secret5ClipFrame2Buy");

		clothingcatalogPage14Secret5ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(3012);
		});

		addCatalogButtonStates(clothingcatalogPage14Secret5ClipFrame2Light12Button, clothingcatalogPage14Secret5ClipFrame2Light12, "clothingcatalog/page14Secret5ClipFrame2Light12");

		clothingcatalogPage14Secret5ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14Secret5Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage15Buy1Button, clothingcatalogPage15Buy1, "clothingcatalog/page15Buy1");

		clothingcatalogPage15Buy1Button.on("pointerup", () => {
			buyCatalogItem(308);
		});

		addCatalogButtonStates(clothingcatalogPage15Buy2Button, clothingcatalogPage15Buy2, "clothingcatalog/page15Buy2");

		clothingcatalogPage15Buy2Button.on("pointerup", () => {
			buyCatalogItem(131);
		});

		addCatalogButtonStates(clothingcatalogPage15Buy3Button, clothingcatalogPage15Buy3, "clothingcatalog/page15Buy3");

		clothingcatalogPage15Buy3Button.on("pointerup", () => {
			buyCatalogItem(239);
		});

		addCatalogButtonStates(clothingcatalogPage15Buy4Button, clothingcatalogPage15Buy4, "clothingcatalog/page15Buy4");

		clothingcatalogPage15Buy4Button.on("pointerup", () => {
			buyCatalogItem(262);
		});

		addCatalogButtonStates(clothingcatalogPage15PreviousButton, clothingcatalogPage15Previous, "clothingcatalog/page15Previous");

		clothingcatalogPage15PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 13);
		});

		addCatalogButtonStates(clothingcatalogPage15NextButton, clothingcatalogPage15Next, "clothingcatalog/page15Next");

		clothingcatalogPage15NextButton.on("pointerup", () => {
			goToCatalogPage(this, 15);
		});

		addCatalogButtonStates(clothingcatalogPage15CloseButton, clothingcatalogPage15Close, "clothingcatalog/page15Close");

		clothingcatalogPage15CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		clothingcatalogPage15Secret3ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15Secret3Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage15Secret3ClipFrame2Light12Button, clothingcatalogPage15Secret3ClipFrame2Light12, "clothingcatalog/page15Secret3ClipFrame2Light12");

		clothingcatalogPage15Secret3ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page15Secret3Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage15Secret3ClipFrame2Buy1Button, clothingcatalogPage15Secret3ClipFrame2Buy1, "clothingcatalog/page15Secret3ClipFrame2Buy1");

		clothingcatalogPage15Secret3ClipFrame2Buy1Button.on("pointerup", () => {
			buyCatalogItem(457);
		});

		addCatalogButtonStates(clothingcatalogPage15Secret3ClipFrame2Buy2Button, clothingcatalogPage15Secret3ClipFrame2Buy2, "clothingcatalog/page15Secret3ClipFrame2Buy2");

		clothingcatalogPage15Secret3ClipFrame2Buy2Button.on("pointerup", () => {
			buyCatalogItem(833);
		});

		addCatalogButtonStates(clothingcatalogPage15Secret3ClipFrame2Buy3Button, clothingcatalogPage15Secret3ClipFrame2Buy3, "clothingcatalog/page15Secret3ClipFrame2Buy3");

		clothingcatalogPage15Secret3ClipFrame2Buy3Button.on("pointerup", () => {
			buyCatalogItem(362);
		});

		addCatalogSecretStars(this, clothingcatalogPage15SecretButton, "default");

		clothingcatalogPage15SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page15Secret3Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy1Button, clothingcatalogPage16Buy1, "clothingcatalog/page16Buy1");

		clothingcatalogPage16Buy1Button.on("pointerup", () => {
			buyCatalogItem(1187);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy2Button, clothingcatalogPage16Buy2, "clothingcatalog/page16Buy2");

		clothingcatalogPage16Buy2Button.on("pointerup", () => {
			buyCatalogItem(4272);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy3Button, clothingcatalogPage16Buy3, "clothingcatalog/page16Buy3");

		clothingcatalogPage16Buy3Button.on("pointerup", () => {
			buyCatalogItem(1186);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy4Button, clothingcatalogPage16Buy4, "clothingcatalog/page16Buy4");

		clothingcatalogPage16Buy4Button.on("pointerup", () => {
			buyCatalogItem(4271);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy5Button, clothingcatalogPage16Buy5, "clothingcatalog/page16Buy5");

		clothingcatalogPage16Buy5Button.on("pointerup", () => {
			buyCatalogItem(1185);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy6Button, clothingcatalogPage16Buy6, "clothingcatalog/page16Buy6");

		clothingcatalogPage16Buy6Button.on("pointerup", () => {
			buyCatalogItem(4270);
		});

		addCatalogButtonStates(clothingcatalogPage16Buy7Button, clothingcatalogPage16Buy7, "clothingcatalog/page16Buy7");

		clothingcatalogPage16Buy7Button.on("pointerup", () => {
			buyCatalogItem(3058);
		});

		addCatalogButtonStates(clothingcatalogPage16PreviousButton, clothingcatalogPage16Previous, "clothingcatalog/page16Previous");

		clothingcatalogPage16PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 14);
		});

		addCatalogButtonStates(clothingcatalogPage16NextButton, clothingcatalogPage16Next, "clothingcatalog/page16Next");

		clothingcatalogPage16NextButton.on("pointerup", () => {
			goToCatalogPage(this, 16);
		});

		addCatalogButtonStates(clothingcatalogPage16CloseButton, clothingcatalogPage16Close, "clothingcatalog/page16Close");

		clothingcatalogPage16CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogSecretStars(this, clothingcatalogPage16Secret1Button, "default");

		clothingcatalogPage16Secret1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page16SecretClip2, 1);
		});

		clothingcatalogPage16SecretClip1Frame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip2, 1);
		});

		addCatalogButtonStates(clothingcatalogPage16SecretClip1Frame2BuyButton, clothingcatalogPage16SecretClip1Frame2Buy, "clothingcatalog/page16SecretClip1Frame2Buy");

		clothingcatalogPage16SecretClip1Frame2BuyButton.on("pointerup", () => {
			buyCatalogItem(1013);
		});

		addCatalogButtonStates(clothingcatalogPage16SecretClip1Frame2Light12Button, clothingcatalogPage16SecretClip1Frame2Light12, "clothingcatalog/page16SecretClip1Frame2Light12");

		clothingcatalogPage16SecretClip1Frame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip2, 1);
		});

		addCatalogSecretStars(this, clothingcatalogPage16Secret2Button, "default");

		clothingcatalogPage16Secret2Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page16Secret1Clip, 1);
		});

		clothingcatalogPage16Secret1ClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16Secret1Clip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage16Secret1ClipFrame2BuyButton, clothingcatalogPage16Secret1ClipFrame2Buy, "clothingcatalog/page16Secret1ClipFrame2Buy");

		clothingcatalogPage16Secret1ClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4016);
		});

		addCatalogButtonStates(clothingcatalogPage16Secret1ClipFrame2Light12Button, clothingcatalogPage16Secret1ClipFrame2Light12, "clothingcatalog/page16Secret1ClipFrame2Light12");

		clothingcatalogPage16Secret1ClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16Secret1Clip, 1);
		});

		clothingcatalogPage16SecretClip2Frame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip2, 1);
		});

		addCatalogButtonStates(clothingcatalogPage16SecretClip2Frame2BuyButton, clothingcatalogPage16SecretClip2Frame2Buy, "clothingcatalog/page16SecretClip2Frame2Buy");

		clothingcatalogPage16SecretClip2Frame2BuyButton.on("pointerup", () => {
			buyCatalogItem(1013);
		});

		addCatalogButtonStates(clothingcatalogPage16SecretClip2Frame2Light12Button, clothingcatalogPage16SecretClip2Frame2Light12, "clothingcatalog/page16SecretClip2Frame2Light12");

		clothingcatalogPage16SecretClip2Frame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page16SecretClip2, 1);
		});

		addCatalogButtonStates(clothingcatalogPage17Buy1Button, clothingcatalogPage17Buy1, "clothingcatalog/page17Buy1");

		clothingcatalogPage17Buy1Button.on("pointerup", () => {
			buyCatalogItem(789);
		});

		addCatalogButtonStates(clothingcatalogPage17Buy2Button, clothingcatalogPage17Buy2, "clothingcatalog/page17Buy2");

		clothingcatalogPage17Buy2Button.on("pointerup", () => {
			buyCatalogItem(666);
		});

		addCatalogButtonStates(clothingcatalogPage17Buy3Button, clothingcatalogPage17Buy3, "clothingcatalog/page17Buy3");

		clothingcatalogPage17Buy3Button.on("pointerup", () => {
			buyCatalogItem(788);
		});

		addCatalogButtonStates(clothingcatalogPage17Buy4Button, clothingcatalogPage17Buy4, "clothingcatalog/page17Buy4");

		clothingcatalogPage17Buy4Button.on("pointerup", () => {
			buyCatalogItem(715);
		});

		addCatalogButtonStates(clothingcatalogPage17Buy5Button, clothingcatalogPage17Buy5, "clothingcatalog/page17Buy5");

		clothingcatalogPage17Buy5Button.on("pointerup", () => {
			buyCatalogItem(1188);
		});

		addCatalogButtonStates(clothingcatalogPage17Buy6Button, clothingcatalogPage17Buy6, "clothingcatalog/page17Buy6");

		clothingcatalogPage17Buy6Button.on("pointerup", () => {
			buyCatalogItem(4273);
		});

		addCatalogButtonStates(clothingcatalogPage17PreviousButton, clothingcatalogPage17Previous, "clothingcatalog/page17Previous");

		clothingcatalogPage17PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 15);
		});

		addCatalogButtonStates(clothingcatalogPage17NextButton, clothingcatalogPage17Next, "clothingcatalog/page17Next");

		clothingcatalogPage17NextButton.on("pointerup", () => {
			goToCatalogPage(this, 17);
		});

		addCatalogButtonStates(clothingcatalogPage17CloseButton, clothingcatalogPage17Close, "clothingcatalog/page17Close");

		clothingcatalogPage17CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogSecretStars(this, clothingcatalogPage17SecretButton, "default");

		clothingcatalogPage17SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page17SecretClip, 1);
		});

		clothingcatalogPage17SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage17SecretClipFrame2BuyButton, clothingcatalogPage17SecretClipFrame2Buy, "clothingcatalog/page17SecretClipFrame2Buy");

		clothingcatalogPage17SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(716);
		});

		addCatalogButtonStates(clothingcatalogPage17SecretClipFrame2Light12Button, clothingcatalogPage17SecretClipFrame2Light12, "clothingcatalog/page17SecretClipFrame2Light12");

		clothingcatalogPage17SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page17SecretClip, 1);
		});

		addCatalogButtonStates(clothingcatalogPage18Buy1Button, clothingcatalogPage18Buy1, "clothingcatalog/page18Buy1");

		clothingcatalogPage18Buy1Button.on("pointerup", () => {
			buyCatalogItem(3006);
		});

		addCatalogButtonStates(clothingcatalogPage18Buy2Button, clothingcatalogPage18Buy2, "clothingcatalog/page18Buy2");

		clothingcatalogPage18Buy2Button.on("pointerup", () => {
			buyCatalogItem(4017);
		});

		addCatalogButtonStates(clothingcatalogPage18Buy3Button, clothingcatalogPage18Buy3, "clothingcatalog/page18Buy3");

		clothingcatalogPage18Buy3Button.on("pointerup", () => {
			buyCatalogItem(1014);
		});

		addCatalogButtonStates(clothingcatalogPage18Buy4Button, clothingcatalogPage18Buy4, "clothingcatalog/page18Buy4");

		clothingcatalogPage18Buy4Button.on("pointerup", () => {
			buyCatalogItem(1093);
		});

		addCatalogButtonStates(clothingcatalogPage18Buy5Button, clothingcatalogPage18Buy5, "clothingcatalog/page18Buy5");

		clothingcatalogPage18Buy5Button.on("pointerup", () => {
			buyCatalogItem(718);
		});

		addCatalogButtonStates(clothingcatalogPage18Buy6Button, clothingcatalogPage18Buy6, "clothingcatalog/page18Buy6");

		clothingcatalogPage18Buy6Button.on("pointerup", () => {
			buyCatalogItem(4128);
		});

		addCatalogButtonStates(clothingcatalogPage18PreviousButton, clothingcatalogPage18Previous, "clothingcatalog/page18Previous");

		clothingcatalogPage18PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 16);
		});

		addCatalogButtonStates(clothingcatalogPage18NextButton, clothingcatalogPage18Next, "clothingcatalog/page18Next");

		clothingcatalogPage18NextButton.on("pointerup", () => {
			goToCatalogPage(this, 18);
		});

		addCatalogButtonStates(clothingcatalogPage18CloseButton, clothingcatalogPage18Close, "clothingcatalog/page18Close");

		clothingcatalogPage18CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy1Button, clothingcatalogPage19Buy1, "clothingcatalog/page19Buy1");

		clothingcatalogPage19Buy1Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19BaseballcapClip, 1);
		});

		clothingcatalogPage19Buy1Button.on("pointerup", () => {
			buyCatalogItem(405);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy2Button, clothingcatalogPage19Buy2, "clothingcatalog/page19Buy2");

		clothingcatalogPage19Buy2Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19LettermanjacketClip, 1);
		});

		clothingcatalogPage19Buy2Button.on("pointerup", () => {
			buyCatalogItem(280);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy3Button, clothingcatalogPage19Buy3, "clothingcatalog/page19Buy3");

		clothingcatalogPage19Buy3Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19BaseballcapClip, 4);
		});

		clothingcatalogPage19Buy3Button.on("pointerup", () => {
			buyCatalogItem(436);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy4Button, clothingcatalogPage19Buy4, "clothingcatalog/page19Buy4");

		clothingcatalogPage19Buy4Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19LettermanjacketClip, 4);
		});

		clothingcatalogPage19Buy4Button.on("pointerup", () => {
			buyCatalogItem(4274);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy5Button, clothingcatalogPage19Buy5, "clothingcatalog/page19Buy5");

		clothingcatalogPage19Buy5Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19BaseballcapClip, 2);
		});

		clothingcatalogPage19Buy5Button.on("pointerup", () => {
			buyCatalogItem(406);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy6Button, clothingcatalogPage19Buy6, "clothingcatalog/page19Buy6");

		clothingcatalogPage19Buy6Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19LettermanjacketClip, 2);
		});

		clothingcatalogPage19Buy6Button.on("pointerup", () => {
			buyCatalogItem(279);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy7Button, clothingcatalogPage19Buy7, "clothingcatalog/page19Buy7");

		clothingcatalogPage19Buy7Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19BaseballcapClip, 3);
		});

		clothingcatalogPage19Buy7Button.on("pointerup", () => {
			buyCatalogItem(435);
		});

		addCatalogButtonStates(clothingcatalogPage19Buy8Button, clothingcatalogPage19Buy8, "clothingcatalog/page19Buy8");

		clothingcatalogPage19Buy8Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.page19LettermanjacketClip, 3);
		});

		clothingcatalogPage19Buy8Button.on("pointerup", () => {
			buyCatalogItem(296);
		});

		addCatalogButtonStates(clothingcatalogPage19PreviousButton, clothingcatalogPage19Previous, "clothingcatalog/page19Previous");

		clothingcatalogPage19PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 17);
		});

		addCatalogButtonStates(clothingcatalogPage19NextButton, clothingcatalogPage19Next, "clothingcatalog/page19Next");

		clothingcatalogPage19NextButton.on("pointerup", () => {
			goToCatalogPage(this, 19);
		});

		addCatalogButtonStates(clothingcatalogPage19CloseButton, clothingcatalogPage19Close, "clothingcatalog/page19Close");

		clothingcatalogPage19CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy1Button, clothingcatalogPage20Buy1, "clothingcatalog/page20Buy1");

		clothingcatalogPage20Buy1Button.on("pointerup", () => {
			buyCatalogItem(930);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy2Button, clothingcatalogPage20Buy2, "clothingcatalog/page20Buy2");

		clothingcatalogPage20Buy2Button.on("pointerup", () => {
			buyCatalogItem(908);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy3Button, clothingcatalogPage20Buy3, "clothingcatalog/page20Buy3");

		clothingcatalogPage20Buy3Button.on("pointerup", () => {
			buyCatalogItem(936);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy4Button, clothingcatalogPage20Buy4, "clothingcatalog/page20Buy4");

		clothingcatalogPage20Buy4Button.on("pointerup", () => {
			buyCatalogItem(985);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy5Button, clothingcatalogPage20Buy5, "clothingcatalog/page20Buy5");

		clothingcatalogPage20Buy5Button.on("pointerup", () => {
			buyCatalogItem(309);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy6Button, clothingcatalogPage20Buy6, "clothingcatalog/page20Buy6");

		clothingcatalogPage20Buy6Button.on("pointerup", () => {
			buyCatalogItem(472);
		});

		addCatalogButtonStates(clothingcatalogPage20Buy7Button, clothingcatalogPage20Buy7, "clothingcatalog/page20Buy7");

		clothingcatalogPage20Buy7Button.on("pointerup", () => {
			buyCatalogItem(227);
		});

		addCatalogButtonStates(clothingcatalogPage20PreviousButton, clothingcatalogPage20Previous, "clothingcatalog/page20Previous");

		clothingcatalogPage20PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 18);
		});

		addCatalogButtonStates(clothingcatalogPage20NextButton, clothingcatalogPage20Next, "clothingcatalog/page20Next");

		clothingcatalogPage20NextButton.on("pointerup", () => {
			goToCatalogPage(this, 20);
		});

		addCatalogButtonStates(clothingcatalogPage20CloseButton, clothingcatalogPage20Close, "clothingcatalog/page20Close");

		clothingcatalogPage20CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy1Button, clothingcatalogPage21Buy1, "clothingcatalog/page21Buy1");

		clothingcatalogPage21Buy1Button.on("pointerup", () => {
			buyCatalogItem(9079);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy2Button, clothingcatalogPage21Buy2, "clothingcatalog/page21Buy2");

		clothingcatalogPage21Buy2Button.on("pointerup", () => {
			buyCatalogItem(932);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy3Button, clothingcatalogPage21Buy3, "clothingcatalog/page21Buy3");

		clothingcatalogPage21Buy3Button.on("pointerup", () => {
			buyCatalogItem(9000);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy4Button, clothingcatalogPage21Buy4, "clothingcatalog/page21Buy4");

		clothingcatalogPage21Buy4Button.on("pointerup", () => {
			buyCatalogItem(9052);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy5Button, clothingcatalogPage21Buy5, "clothingcatalog/page21Buy5");

		clothingcatalogPage21Buy5Button.on("pointerup", () => {
			buyCatalogItem(9081);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy6Button, clothingcatalogPage21Buy6, "clothingcatalog/page21Buy6");

		clothingcatalogPage21Buy6Button.on("pointerup", () => {
			buyCatalogItem(9082);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy7Button, clothingcatalogPage21Buy7, "clothingcatalog/page21Buy7");

		clothingcatalogPage21Buy7Button.on("pointerup", () => {
			buyCatalogItem(9048);
		});

		addCatalogButtonStates(clothingcatalogPage21Buy8Button, clothingcatalogPage21Buy8, "clothingcatalog/page21Buy8");

		clothingcatalogPage21Buy8Button.on("pointerup", () => {
			buyCatalogItem(9046);
		});

		addCatalogButtonStates(clothingcatalogPage21PreviousButton, clothingcatalogPage21Previous, "clothingcatalog/page21Previous");

		clothingcatalogPage21PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 19);
		});

		addCatalogButtonStates(clothingcatalogPage21NextButton, clothingcatalogPage21Next, "clothingcatalog/page21Next");

		clothingcatalogPage21NextButton.on("pointerup", () => {
			goToCatalogPage(this, 21);
		});

		addCatalogButtonStates(clothingcatalogPage21CloseButton, clothingcatalogPage21Close, "clothingcatalog/page21Close");

		clothingcatalogPage21CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy1Button, clothingcatalogPage22Buy1, "clothingcatalog/page22Buy1");

		clothingcatalogPage22Buy1Button.on("pointerup", () => {
			buyCatalogItem(500);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy2Button, clothingcatalogPage22Buy2, "clothingcatalog/page22Buy2");

		clothingcatalogPage22Buy2Button.on("pointerup", () => {
			buyCatalogItem(502);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy3Button, clothingcatalogPage22Buy3, "clothingcatalog/page22Buy3");

		clothingcatalogPage22Buy3Button.on("pointerup", () => {
			buyCatalogItem(510);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy4Button, clothingcatalogPage22Buy4, "clothingcatalog/page22Buy4");

		clothingcatalogPage22Buy4Button.on("pointerup", () => {
			buyCatalogItem(504);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy5Button, clothingcatalogPage22Buy5, "clothingcatalog/page22Buy5");

		clothingcatalogPage22Buy5Button.on("pointerup", () => {
			buyCatalogItem(505);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy6Button, clothingcatalogPage22Buy6, "clothingcatalog/page22Buy6");

		clothingcatalogPage22Buy6Button.on("pointerup", () => {
			buyCatalogItem(506);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy7Button, clothingcatalogPage22Buy7, "clothingcatalog/page22Buy7");

		clothingcatalogPage22Buy7Button.on("pointerup", () => {
			buyCatalogItem(540);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy8Button, clothingcatalogPage22Buy8, "clothingcatalog/page22Buy8");

		clothingcatalogPage22Buy8Button.on("pointerup", () => {
			buyCatalogItem(530);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy9Button, clothingcatalogPage22Buy9, "clothingcatalog/page22Buy9");

		clothingcatalogPage22Buy9Button.on("pointerup", () => {
			buyCatalogItem(508);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy10Button, clothingcatalogPage22Buy10, "clothingcatalog/page22Buy10");

		clothingcatalogPage22Buy10Button.on("pointerup", () => {
			buyCatalogItem(509);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy11Button, clothingcatalogPage22Buy11, "clothingcatalog/page22Buy11");

		clothingcatalogPage22Buy11Button.on("pointerup", () => {
			buyCatalogItem(531);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy12Button, clothingcatalogPage22Buy12, "clothingcatalog/page22Buy12");

		clothingcatalogPage22Buy12Button.on("pointerup", () => {
			buyCatalogItem(511);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy13Button, clothingcatalogPage22Buy13, "clothingcatalog/page22Buy13");

		clothingcatalogPage22Buy13Button.on("pointerup", () => {
			buyCatalogItem(528);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy14Button, clothingcatalogPage22Buy14, "clothingcatalog/page22Buy14");

		clothingcatalogPage22Buy14Button.on("pointerup", () => {
			buyCatalogItem(545);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy15Button, clothingcatalogPage22Buy15, "clothingcatalog/page22Buy15");

		clothingcatalogPage22Buy15Button.on("pointerup", () => {
			buyCatalogItem(534);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy16Button, clothingcatalogPage22Buy16, "clothingcatalog/page22Buy16");

		clothingcatalogPage22Buy16Button.on("pointerup", () => {
			buyCatalogItem(541);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy17Button, clothingcatalogPage22Buy17, "clothingcatalog/page22Buy17");

		clothingcatalogPage22Buy17Button.on("pointerup", () => {
			buyCatalogItem(527);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy18Button, clothingcatalogPage22Buy18, "clothingcatalog/page22Buy18");

		clothingcatalogPage22Buy18Button.on("pointerup", () => {
			buyCatalogItem(507);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy19Button, clothingcatalogPage22Buy19, "clothingcatalog/page22Buy19");

		clothingcatalogPage22Buy19Button.on("pointerup", () => {
			buyCatalogItem(529);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy20Button, clothingcatalogPage22Buy20, "clothingcatalog/page22Buy20");

		clothingcatalogPage22Buy20Button.on("pointerup", () => {
			buyCatalogItem(503);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy21Button, clothingcatalogPage22Buy21, "clothingcatalog/page22Buy21");

		clothingcatalogPage22Buy21Button.on("pointerup", () => {
			buyCatalogItem(533);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy22Button, clothingcatalogPage22Buy22, "clothingcatalog/page22Buy22");

		clothingcatalogPage22Buy22Button.on("pointerup", () => {
			buyCatalogItem(524);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy23Button, clothingcatalogPage22Buy23, "clothingcatalog/page22Buy23");

		clothingcatalogPage22Buy23Button.on("pointerup", () => {
			buyCatalogItem(535);
		});

		addCatalogButtonStates(clothingcatalogPage22Buy24Button, clothingcatalogPage22Buy24, "clothingcatalog/page22Buy24");

		clothingcatalogPage22Buy24Button.on("pointerup", () => {
			buyCatalogItem(536);
		});

		addCatalogButtonStates(clothingcatalogPage22PreviousButton, clothingcatalogPage22Previous, "clothingcatalog/page22Previous");

		clothingcatalogPage22PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 20);
		});

		addCatalogButtonStates(clothingcatalogPage22NextButton, clothingcatalogPage22Next, "clothingcatalog/page22Next");

		clothingcatalogPage22NextButton.on("pointerup", () => {
			goToCatalogPage(this, 22);
		});

		addCatalogButtonStates(clothingcatalogPage22CloseButton, clothingcatalogPage22Close, "clothingcatalog/page22Close");

		clothingcatalogPage22CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy1Button, clothingcatalogPage23Buy1, "clothingcatalog/page23Buy1");

		clothingcatalogPage23Buy1Button.on("pointerup", () => {
			buyCatalogItem(537);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy2Button, clothingcatalogPage23Buy2, "clothingcatalog/page23Buy2");

		clothingcatalogPage23Buy2Button.on("pointerup", () => {
			buyCatalogItem(512);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy3Button, clothingcatalogPage23Buy3, "clothingcatalog/page23Buy3");

		clothingcatalogPage23Buy3Button.on("pointerup", () => {
			buyCatalogItem(543);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy4Button, clothingcatalogPage23Buy4, "clothingcatalog/page23Buy4");

		clothingcatalogPage23Buy4Button.on("pointerup", () => {
			buyCatalogItem(522);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy5Button, clothingcatalogPage23Buy5, "clothingcatalog/page23Buy5");

		clothingcatalogPage23Buy5Button.on("pointerup", () => {
			buyCatalogItem(523);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy6Button, clothingcatalogPage23Buy6, "clothingcatalog/page23Buy6");

		clothingcatalogPage23Buy6Button.on("pointerup", () => {
			buyCatalogItem(538);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy7Button, clothingcatalogPage23Buy7, "clothingcatalog/page23Buy7");

		clothingcatalogPage23Buy7Button.on("pointerup", () => {
			buyCatalogItem(544);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy8Button, clothingcatalogPage23Buy8, "clothingcatalog/page23Buy8");

		clothingcatalogPage23Buy8Button.on("pointerup", () => {
			buyCatalogItem(516);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy9Button, clothingcatalogPage23Buy9, "clothingcatalog/page23Buy9");

		clothingcatalogPage23Buy9Button.on("pointerup", () => {
			buyCatalogItem(513);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy10Button, clothingcatalogPage23Buy10, "clothingcatalog/page23Buy10");

		clothingcatalogPage23Buy10Button.on("pointerup", () => {
			buyCatalogItem(525);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy11Button, clothingcatalogPage23Buy11, "clothingcatalog/page23Buy11");

		clothingcatalogPage23Buy11Button.on("pointerup", () => {
			buyCatalogItem(514);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy12Button, clothingcatalogPage23Buy12, "clothingcatalog/page23Buy12");

		clothingcatalogPage23Buy12Button.on("pointerup", () => {
			buyCatalogItem(515);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy13Button, clothingcatalogPage23Buy13, "clothingcatalog/page23Buy13");

		clothingcatalogPage23Buy13Button.on("pointerup", () => {
			buyCatalogItem(526);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy14Button, clothingcatalogPage23Buy14, "clothingcatalog/page23Buy14");

		clothingcatalogPage23Buy14Button.on("pointerup", () => {
			buyCatalogItem(517);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy15Button, clothingcatalogPage23Buy15, "clothingcatalog/page23Buy15");

		clothingcatalogPage23Buy15Button.on("pointerup", () => {
			buyCatalogItem(542);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy16Button, clothingcatalogPage23Buy16, "clothingcatalog/page23Buy16");

		clothingcatalogPage23Buy16Button.on("pointerup", () => {
			buyCatalogItem(521);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy17Button, clothingcatalogPage23Buy17, "clothingcatalog/page23Buy17");

		clothingcatalogPage23Buy17Button.on("pointerup", () => {
			buyCatalogItem(520);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy18Button, clothingcatalogPage23Buy18, "clothingcatalog/page23Buy18");

		clothingcatalogPage23Buy18Button.on("pointerup", () => {
			buyCatalogItem(519);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy19Button, clothingcatalogPage23Buy19, "clothingcatalog/page23Buy19");

		clothingcatalogPage23Buy19Button.on("pointerup", () => {
			buyCatalogItem(539);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy20Button, clothingcatalogPage23Buy20, "clothingcatalog/page23Buy20");

		clothingcatalogPage23Buy20Button.on("pointerup", () => {
			buyCatalogItem(518);
		});

		addCatalogButtonStates(clothingcatalogPage23Buy21Button, clothingcatalogPage23Buy21, "clothingcatalog/page23Buy21");

		clothingcatalogPage23Buy21Button.on("pointerup", () => {
			buyCatalogItem(501);
		});

		addCatalogButtonStates(clothingcatalogPage23PreviousButton, clothingcatalogPage23Previous, "clothingcatalog/page23Previous");

		clothingcatalogPage23PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 21);
		});

		addCatalogButtonStates(clothingcatalogPage23NextButton, clothingcatalogPage23Next, "clothingcatalog/page23Next");

		clothingcatalogPage23NextButton.on("pointerup", () => {
			goToCatalogPage(this, 23);
		});

		addCatalogButtonStates(clothingcatalogPage23CloseButton, clothingcatalogPage23Close, "clothingcatalog/page23Close");

		clothingcatalogPage23CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});

		addCatalogButtonStates(clothingcatalogPage24PreviousButton, clothingcatalogPage24Previous, "clothingcatalog/page24Previous");

		clothingcatalogPage24PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 22);
		});

		addCatalogButtonStates(clothingcatalogPage24CloseButton, clothingcatalogPage24Close, "clothingcatalog/page24Close");

		clothingcatalogPage24CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_CLOTHING);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_CLOTHING);
	}
}
