import Phaser from 'phaser';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, addCatalogSecretStars, buyCatalogItem, createCatalogClip, goToCatalogPage, loadCatalogSecretStars, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_NINJA } from '../../sceneNames.js';

export class NinjaCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_NINJA);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "ninjacatalog",
			paths: ["assets/catalogs/ninja/ninjacatalog.json"]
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

		// ninjacatalogBlocker
		const ninjacatalogBlocker = this.add.zone(0, 0, 1520, 960);
		ninjacatalogBlocker.setOrigin(0, 0);

		// ninjacatalogPage1Art1
		const ninjacatalogPage1Art1 = this.add.image(451, 46, "ninjacatalog", "ninjacatalog/page1Art1");
		ninjacatalogPage1Art1.setOrigin(0, 0);

		// ninjacatalogPage1NextButton
		const ninjacatalogPage1NextButton = this.add.zone(461, 59, 584, 732);
		ninjacatalogPage1NextButton.setOrigin(0, 0);

		// ninjacatalogPage1Art2
		const ninjacatalogPage1Art2 = this.add.image(636, 156, "ninjacatalog", "ninjacatalog/page1Art2");
		ninjacatalogPage1Art2.setOrigin(0, 0);

		// ninjacatalogPage1
		const ninjacatalogPage1 = this.add.container(0, 0, [
			ninjacatalogPage1Art1,
			ninjacatalogPage1NextButton,
			ninjacatalogPage1Art2
		]);

		// ninjacatalogPage2Art1
		const ninjacatalogPage2Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page2Art1");
		ninjacatalogPage2Art1.setOrigin(0, 0);

		// ninjacatalogPage2Coins
		const ninjacatalogPage2Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage2Art2
		const ninjacatalogPage2Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page2Art2");
		ninjacatalogPage2Art2.setOrigin(0, 0);

		// ninjacatalogPage2Buy
		const ninjacatalogPage2Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page2Buy");
		ninjacatalogPage2Buy.setOrigin(0, 0);
		ninjacatalogPage2Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage2BuyButton
		const ninjacatalogPage2BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage2BuyButton.setOrigin(0, 0);

		// ninjacatalogPage2Art3
		const ninjacatalogPage2Art3 = this.add.image(192, 40, "ninjacatalog", "ninjacatalog/page2Art3");
		ninjacatalogPage2Art3.setOrigin(0, 0);

		// ninjacatalogPage2Next
		const ninjacatalogPage2Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page2Next");
		ninjacatalogPage2Next.setOrigin(0, 0);

		// ninjacatalogPage2NextButton
		const ninjacatalogPage2NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage2NextButton.setOrigin(0, 0);

		// ninjacatalogPage2Close
		const ninjacatalogPage2Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page2Close");
		ninjacatalogPage2Close.setOrigin(0, 0);

		// ninjacatalogPage2CloseButton
		const ninjacatalogPage2CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage2CloseButton.setOrigin(0, 0);

		// ninjacatalogPage2Previous
		const ninjacatalogPage2Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page2Previous");
		ninjacatalogPage2Previous.setOrigin(0, 0);

		// ninjacatalogPage2PreviousButton
		const ninjacatalogPage2PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage2PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage2
		const ninjacatalogPage2 = this.add.container(0, 0, [
			ninjacatalogPage2Art1,
			ninjacatalogPage2Coins,
			ninjacatalogPage2Art2,
			ninjacatalogPage2Buy,
			ninjacatalogPage2BuyButton,
			ninjacatalogPage2Art3,
			ninjacatalogPage2Next,
			ninjacatalogPage2NextButton,
			ninjacatalogPage2Close,
			ninjacatalogPage2CloseButton,
			ninjacatalogPage2Previous,
			ninjacatalogPage2PreviousButton
		]);
		ninjacatalogPage2.visible = false;

		// ninjacatalogPage3Art1
		const ninjacatalogPage3Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page3Art1");
		ninjacatalogPage3Art1.setOrigin(0, 0);

		// ninjacatalogPage3Coins
		const ninjacatalogPage3Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage3Art2
		const ninjacatalogPage3Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page3Art2");
		ninjacatalogPage3Art2.setOrigin(0, 0);

		// ninjacatalogPage3Buy
		const ninjacatalogPage3Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page3Buy");
		ninjacatalogPage3Buy.setOrigin(0, 0);
		ninjacatalogPage3Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage3BuyButton
		const ninjacatalogPage3BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage3BuyButton.setOrigin(0, 0);

		// ninjacatalogPage3Art3
		const ninjacatalogPage3Art3 = this.add.image(430, 40, "ninjacatalog", "ninjacatalog/page3Art3");
		ninjacatalogPage3Art3.setOrigin(0, 0);

		// ninjacatalogPage3Next
		const ninjacatalogPage3Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page3Next");
		ninjacatalogPage3Next.setOrigin(0, 0);

		// ninjacatalogPage3NextButton
		const ninjacatalogPage3NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage3NextButton.setOrigin(0, 0);

		// ninjacatalogPage3Close
		const ninjacatalogPage3Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page3Close");
		ninjacatalogPage3Close.setOrigin(0, 0);

		// ninjacatalogPage3CloseButton
		const ninjacatalogPage3CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage3CloseButton.setOrigin(0, 0);

		// ninjacatalogPage3Previous
		const ninjacatalogPage3Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page3Previous");
		ninjacatalogPage3Previous.setOrigin(0, 0);

		// ninjacatalogPage3PreviousButton
		const ninjacatalogPage3PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage3PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage3
		const ninjacatalogPage3 = this.add.container(0, 0, [
			ninjacatalogPage3Art1,
			ninjacatalogPage3Coins,
			ninjacatalogPage3Art2,
			ninjacatalogPage3Buy,
			ninjacatalogPage3BuyButton,
			ninjacatalogPage3Art3,
			ninjacatalogPage3Next,
			ninjacatalogPage3NextButton,
			ninjacatalogPage3Close,
			ninjacatalogPage3CloseButton,
			ninjacatalogPage3Previous,
			ninjacatalogPage3PreviousButton
		]);
		ninjacatalogPage3.visible = false;

		// ninjacatalogPage4Art1
		const ninjacatalogPage4Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page4Art1");
		ninjacatalogPage4Art1.setOrigin(0, 0);

		// ninjacatalogPage4Coins
		const ninjacatalogPage4Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage4Art2
		const ninjacatalogPage4Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page4Art2");
		ninjacatalogPage4Art2.setOrigin(0, 0);

		// ninjacatalogPage4Buy
		const ninjacatalogPage4Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page4Buy");
		ninjacatalogPage4Buy.setOrigin(0, 0);
		ninjacatalogPage4Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage4BuyButton
		const ninjacatalogPage4BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage4BuyButton.setOrigin(0, 0);

		// ninjacatalogPage4Art3
		const ninjacatalogPage4Art3 = this.add.image(290, 40, "ninjacatalog", "ninjacatalog/page4Art3");
		ninjacatalogPage4Art3.setOrigin(0, 0);

		// ninjacatalogPage4Next
		const ninjacatalogPage4Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page4Next");
		ninjacatalogPage4Next.setOrigin(0, 0);

		// ninjacatalogPage4NextButton
		const ninjacatalogPage4NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage4NextButton.setOrigin(0, 0);

		// ninjacatalogPage4Close
		const ninjacatalogPage4Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page4Close");
		ninjacatalogPage4Close.setOrigin(0, 0);

		// ninjacatalogPage4CloseButton
		const ninjacatalogPage4CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage4CloseButton.setOrigin(0, 0);

		// ninjacatalogPage4Previous
		const ninjacatalogPage4Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page4Previous");
		ninjacatalogPage4Previous.setOrigin(0, 0);

		// ninjacatalogPage4PreviousButton
		const ninjacatalogPage4PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage4PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage4
		const ninjacatalogPage4 = this.add.container(0, 0, [
			ninjacatalogPage4Art1,
			ninjacatalogPage4Coins,
			ninjacatalogPage4Art2,
			ninjacatalogPage4Buy,
			ninjacatalogPage4BuyButton,
			ninjacatalogPage4Art3,
			ninjacatalogPage4Next,
			ninjacatalogPage4NextButton,
			ninjacatalogPage4Close,
			ninjacatalogPage4CloseButton,
			ninjacatalogPage4Previous,
			ninjacatalogPage4PreviousButton
		]);
		ninjacatalogPage4.visible = false;

		// ninjacatalogPage5Art1
		const ninjacatalogPage5Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page5Art1");
		ninjacatalogPage5Art1.setOrigin(0, 0);

		// ninjacatalogPage5Coins
		const ninjacatalogPage5Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage5Art2
		const ninjacatalogPage5Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page5Art2");
		ninjacatalogPage5Art2.setOrigin(0, 0);

		// ninjacatalogPage5Buy
		const ninjacatalogPage5Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page5Buy");
		ninjacatalogPage5Buy.setOrigin(0, 0);
		ninjacatalogPage5Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage5BuyButton
		const ninjacatalogPage5BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage5BuyButton.setOrigin(0, 0);

		// ninjacatalogPage5Art3
		const ninjacatalogPage5Art3 = this.add.image(272, 40, "ninjacatalog", "ninjacatalog/page5Art3");
		ninjacatalogPage5Art3.setOrigin(0, 0);

		// ninjacatalogPage5Next
		const ninjacatalogPage5Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page5Next");
		ninjacatalogPage5Next.setOrigin(0, 0);

		// ninjacatalogPage5NextButton
		const ninjacatalogPage5NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage5NextButton.setOrigin(0, 0);

		// ninjacatalogPage5Close
		const ninjacatalogPage5Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page5Close");
		ninjacatalogPage5Close.setOrigin(0, 0);

		// ninjacatalogPage5CloseButton
		const ninjacatalogPage5CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage5CloseButton.setOrigin(0, 0);

		// ninjacatalogPage5Previous
		const ninjacatalogPage5Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page5Previous");
		ninjacatalogPage5Previous.setOrigin(0, 0);

		// ninjacatalogPage5PreviousButton
		const ninjacatalogPage5PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage5PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage5
		const ninjacatalogPage5 = this.add.container(0, 0, [
			ninjacatalogPage5Art1,
			ninjacatalogPage5Coins,
			ninjacatalogPage5Art2,
			ninjacatalogPage5Buy,
			ninjacatalogPage5BuyButton,
			ninjacatalogPage5Art3,
			ninjacatalogPage5Next,
			ninjacatalogPage5NextButton,
			ninjacatalogPage5Close,
			ninjacatalogPage5CloseButton,
			ninjacatalogPage5Previous,
			ninjacatalogPage5PreviousButton
		]);
		ninjacatalogPage5.visible = false;

		// ninjacatalogPage6Art1
		const ninjacatalogPage6Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page6Art1");
		ninjacatalogPage6Art1.setOrigin(0, 0);

		// ninjacatalogPage6Coins
		const ninjacatalogPage6Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage6Art2
		const ninjacatalogPage6Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page6Art2");
		ninjacatalogPage6Art2.setOrigin(0, 0);

		// ninjacatalogPage6Buy
		const ninjacatalogPage6Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page6Buy");
		ninjacatalogPage6Buy.setOrigin(0, 0);
		ninjacatalogPage6Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage6BuyButton
		const ninjacatalogPage6BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage6BuyButton.setOrigin(0, 0);

		// ninjacatalogPage6Art3
		const ninjacatalogPage6Art3 = this.add.image(416, 40, "ninjacatalog", "ninjacatalog/page6Art3");
		ninjacatalogPage6Art3.setOrigin(0, 0);

		// ninjacatalogPage6Next
		const ninjacatalogPage6Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page6Next");
		ninjacatalogPage6Next.setOrigin(0, 0);

		// ninjacatalogPage6NextButton
		const ninjacatalogPage6NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage6NextButton.setOrigin(0, 0);

		// ninjacatalogPage6Close
		const ninjacatalogPage6Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page6Close");
		ninjacatalogPage6Close.setOrigin(0, 0);

		// ninjacatalogPage6CloseButton
		const ninjacatalogPage6CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage6CloseButton.setOrigin(0, 0);

		// ninjacatalogPage6Previous
		const ninjacatalogPage6Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page6Previous");
		ninjacatalogPage6Previous.setOrigin(0, 0);

		// ninjacatalogPage6PreviousButton
		const ninjacatalogPage6PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage6PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage6
		const ninjacatalogPage6 = this.add.container(0, 0, [
			ninjacatalogPage6Art1,
			ninjacatalogPage6Coins,
			ninjacatalogPage6Art2,
			ninjacatalogPage6Buy,
			ninjacatalogPage6BuyButton,
			ninjacatalogPage6Art3,
			ninjacatalogPage6Next,
			ninjacatalogPage6NextButton,
			ninjacatalogPage6Close,
			ninjacatalogPage6CloseButton,
			ninjacatalogPage6Previous,
			ninjacatalogPage6PreviousButton
		]);
		ninjacatalogPage6.visible = false;

		// ninjacatalogPage7Art1
		const ninjacatalogPage7Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page7Art1");
		ninjacatalogPage7Art1.setOrigin(0, 0);

		// ninjacatalogPage7Coins
		const ninjacatalogPage7Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage7Art2
		const ninjacatalogPage7Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page7Art2");
		ninjacatalogPage7Art2.setOrigin(0, 0);

		// ninjacatalogPage7Buy
		const ninjacatalogPage7Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page7Buy");
		ninjacatalogPage7Buy.setOrigin(0, 0);
		ninjacatalogPage7Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage7BuyButton
		const ninjacatalogPage7BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage7BuyButton.setOrigin(0, 0);

		// ninjacatalogPage7Art3
		const ninjacatalogPage7Art3 = this.add.image(424, 40, "ninjacatalog", "ninjacatalog/page7Art3");
		ninjacatalogPage7Art3.setOrigin(0, 0);

		// ninjacatalogPage7Next
		const ninjacatalogPage7Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page7Next");
		ninjacatalogPage7Next.setOrigin(0, 0);

		// ninjacatalogPage7NextButton
		const ninjacatalogPage7NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage7NextButton.setOrigin(0, 0);

		// ninjacatalogPage7Close
		const ninjacatalogPage7Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page7Close");
		ninjacatalogPage7Close.setOrigin(0, 0);

		// ninjacatalogPage7CloseButton
		const ninjacatalogPage7CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage7CloseButton.setOrigin(0, 0);

		// ninjacatalogPage7Previous
		const ninjacatalogPage7Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page7Previous");
		ninjacatalogPage7Previous.setOrigin(0, 0);

		// ninjacatalogPage7PreviousButton
		const ninjacatalogPage7PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage7PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage7
		const ninjacatalogPage7 = this.add.container(0, 0, [
			ninjacatalogPage7Art1,
			ninjacatalogPage7Coins,
			ninjacatalogPage7Art2,
			ninjacatalogPage7Buy,
			ninjacatalogPage7BuyButton,
			ninjacatalogPage7Art3,
			ninjacatalogPage7Next,
			ninjacatalogPage7NextButton,
			ninjacatalogPage7Close,
			ninjacatalogPage7CloseButton,
			ninjacatalogPage7Previous,
			ninjacatalogPage7PreviousButton
		]);
		ninjacatalogPage7.visible = false;

		// ninjacatalogPage8Art1
		const ninjacatalogPage8Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page8Art1");
		ninjacatalogPage8Art1.setOrigin(0, 0);

		// ninjacatalogPage8Coins
		const ninjacatalogPage8Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage8Art2
		const ninjacatalogPage8Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page8Art2");
		ninjacatalogPage8Art2.setOrigin(0, 0);

		// ninjacatalogPage8Buy
		const ninjacatalogPage8Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page8Buy");
		ninjacatalogPage8Buy.setOrigin(0, 0);
		ninjacatalogPage8Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage8BuyButton
		const ninjacatalogPage8BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage8BuyButton.setOrigin(0, 0);

		// ninjacatalogPage8Art3
		const ninjacatalogPage8Art3 = this.add.image(407, 40, "ninjacatalog", "ninjacatalog/page8Art3");
		ninjacatalogPage8Art3.setOrigin(0, 0);

		// ninjacatalogPage8Next
		const ninjacatalogPage8Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page8Next");
		ninjacatalogPage8Next.setOrigin(0, 0);

		// ninjacatalogPage8NextButton
		const ninjacatalogPage8NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage8NextButton.setOrigin(0, 0);

		// ninjacatalogPage8Close
		const ninjacatalogPage8Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page8Close");
		ninjacatalogPage8Close.setOrigin(0, 0);

		// ninjacatalogPage8CloseButton
		const ninjacatalogPage8CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage8CloseButton.setOrigin(0, 0);

		// ninjacatalogPage8Previous
		const ninjacatalogPage8Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page8Previous");
		ninjacatalogPage8Previous.setOrigin(0, 0);

		// ninjacatalogPage8PreviousButton
		const ninjacatalogPage8PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage8PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage8
		const ninjacatalogPage8 = this.add.container(0, 0, [
			ninjacatalogPage8Art1,
			ninjacatalogPage8Coins,
			ninjacatalogPage8Art2,
			ninjacatalogPage8Buy,
			ninjacatalogPage8BuyButton,
			ninjacatalogPage8Art3,
			ninjacatalogPage8Next,
			ninjacatalogPage8NextButton,
			ninjacatalogPage8Close,
			ninjacatalogPage8CloseButton,
			ninjacatalogPage8Previous,
			ninjacatalogPage8PreviousButton
		]);
		ninjacatalogPage8.visible = false;

		// ninjacatalogPage9Art1
		const ninjacatalogPage9Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page9Art1");
		ninjacatalogPage9Art1.setOrigin(0, 0);

		// ninjacatalogPage9Coins
		const ninjacatalogPage9Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage9Art2
		const ninjacatalogPage9Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page9Art2");
		ninjacatalogPage9Art2.setOrigin(0, 0);

		// ninjacatalogPage9Buy
		const ninjacatalogPage9Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page9Buy");
		ninjacatalogPage9Buy.setOrigin(0, 0);
		ninjacatalogPage9Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage9BuyButton
		const ninjacatalogPage9BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage9BuyButton.setOrigin(0, 0);

		// ninjacatalogPage9Art3
		const ninjacatalogPage9Art3 = this.add.image(710, 40, "ninjacatalog", "ninjacatalog/page9Art3");
		ninjacatalogPage9Art3.setOrigin(0, 0);

		// ninjacatalogPage9Next
		const ninjacatalogPage9Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page9Next");
		ninjacatalogPage9Next.setOrigin(0, 0);

		// ninjacatalogPage9NextButton
		const ninjacatalogPage9NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage9NextButton.setOrigin(0, 0);

		// ninjacatalogPage9Close
		const ninjacatalogPage9Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page9Close");
		ninjacatalogPage9Close.setOrigin(0, 0);

		// ninjacatalogPage9CloseButton
		const ninjacatalogPage9CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage9CloseButton.setOrigin(0, 0);

		// ninjacatalogPage9Previous
		const ninjacatalogPage9Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page9Previous");
		ninjacatalogPage9Previous.setOrigin(0, 0);

		// ninjacatalogPage9PreviousButton
		const ninjacatalogPage9PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage9PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage9
		const ninjacatalogPage9 = this.add.container(0, 0, [
			ninjacatalogPage9Art1,
			ninjacatalogPage9Coins,
			ninjacatalogPage9Art2,
			ninjacatalogPage9Buy,
			ninjacatalogPage9BuyButton,
			ninjacatalogPage9Art3,
			ninjacatalogPage9Next,
			ninjacatalogPage9NextButton,
			ninjacatalogPage9Close,
			ninjacatalogPage9CloseButton,
			ninjacatalogPage9Previous,
			ninjacatalogPage9PreviousButton
		]);
		ninjacatalogPage9.visible = false;

		// ninjacatalogPage10Art1
		const ninjacatalogPage10Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page10Art1");
		ninjacatalogPage10Art1.setOrigin(0, 0);

		// ninjacatalogPage10Coins
		const ninjacatalogPage10Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage10Art2
		const ninjacatalogPage10Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page10Art2");
		ninjacatalogPage10Art2.setOrigin(0, 0);

		// ninjacatalogPage10Buy
		const ninjacatalogPage10Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page10Buy");
		ninjacatalogPage10Buy.setOrigin(0, 0);
		ninjacatalogPage10Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage10BuyButton
		const ninjacatalogPage10BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage10BuyButton.setOrigin(0, 0);

		// ninjacatalogPage10Art3
		const ninjacatalogPage10Art3 = this.add.image(710, 40, "ninjacatalog", "ninjacatalog/page10Art3");
		ninjacatalogPage10Art3.setOrigin(0, 0);

		// ninjacatalogPage10Next
		const ninjacatalogPage10Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page10Next");
		ninjacatalogPage10Next.setOrigin(0, 0);

		// ninjacatalogPage10NextButton
		const ninjacatalogPage10NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage10NextButton.setOrigin(0, 0);

		// ninjacatalogPage10Close
		const ninjacatalogPage10Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page10Close");
		ninjacatalogPage10Close.setOrigin(0, 0);

		// ninjacatalogPage10CloseButton
		const ninjacatalogPage10CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage10CloseButton.setOrigin(0, 0);

		// ninjacatalogPage10Previous
		const ninjacatalogPage10Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page10Previous");
		ninjacatalogPage10Previous.setOrigin(0, 0);

		// ninjacatalogPage10PreviousButton
		const ninjacatalogPage10PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage10PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage10
		const ninjacatalogPage10 = this.add.container(0, 0, [
			ninjacatalogPage10Art1,
			ninjacatalogPage10Coins,
			ninjacatalogPage10Art2,
			ninjacatalogPage10Buy,
			ninjacatalogPage10BuyButton,
			ninjacatalogPage10Art3,
			ninjacatalogPage10Next,
			ninjacatalogPage10NextButton,
			ninjacatalogPage10Close,
			ninjacatalogPage10CloseButton,
			ninjacatalogPage10Previous,
			ninjacatalogPage10PreviousButton
		]);
		ninjacatalogPage10.visible = false;

		// ninjacatalogPage11Art1
		const ninjacatalogPage11Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page11Art1");
		ninjacatalogPage11Art1.setOrigin(0, 0);

		// ninjacatalogPage11Coins
		const ninjacatalogPage11Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage11Art2
		const ninjacatalogPage11Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page11Art2");
		ninjacatalogPage11Art2.setOrigin(0, 0);

		// ninjacatalogPage11Buy
		const ninjacatalogPage11Buy = this.add.image(381, 625, "ninjacatalog", "ninjacatalog/page11Buy");
		ninjacatalogPage11Buy.setOrigin(0, 0);
		ninjacatalogPage11Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage11BuyButton
		const ninjacatalogPage11BuyButton = this.add.zone(381, 625, 173, 95);
		ninjacatalogPage11BuyButton.setOrigin(0, 0);

		// ninjacatalogPage11Art3
		const ninjacatalogPage11Art3 = this.add.image(423, 40, "ninjacatalog", "ninjacatalog/page11Art3");
		ninjacatalogPage11Art3.setOrigin(0, 0);

		// ninjacatalogPage11Next
		const ninjacatalogPage11Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page11Next");
		ninjacatalogPage11Next.setOrigin(0, 0);

		// ninjacatalogPage11NextButton
		const ninjacatalogPage11NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage11NextButton.setOrigin(0, 0);

		// ninjacatalogPage11Close
		const ninjacatalogPage11Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page11Close");
		ninjacatalogPage11Close.setOrigin(0, 0);

		// ninjacatalogPage11CloseButton
		const ninjacatalogPage11CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage11CloseButton.setOrigin(0, 0);

		// ninjacatalogPage11Previous
		const ninjacatalogPage11Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page11Previous");
		ninjacatalogPage11Previous.setOrigin(0, 0);

		// ninjacatalogPage11PreviousButton
		const ninjacatalogPage11PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage11PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage11
		const ninjacatalogPage11 = this.add.container(0, 0, [
			ninjacatalogPage11Art1,
			ninjacatalogPage11Coins,
			ninjacatalogPage11Art2,
			ninjacatalogPage11Buy,
			ninjacatalogPage11BuyButton,
			ninjacatalogPage11Art3,
			ninjacatalogPage11Next,
			ninjacatalogPage11NextButton,
			ninjacatalogPage11Close,
			ninjacatalogPage11CloseButton,
			ninjacatalogPage11Previous,
			ninjacatalogPage11PreviousButton
		]);
		ninjacatalogPage11.visible = false;

		// ninjacatalogPage12Art1
		const ninjacatalogPage12Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page12Art1");
		ninjacatalogPage12Art1.setOrigin(0, 0);

		// ninjacatalogPage12Coins
		const ninjacatalogPage12Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage12Art2
		const ninjacatalogPage12Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page12Art2");
		ninjacatalogPage12Art2.setOrigin(0, 0);

		// ninjacatalogPage12Buy1
		const ninjacatalogPage12Buy1 = this.add.image(304, 264, "ninjacatalog", "ninjacatalog/page12Buy1");
		ninjacatalogPage12Buy1.setOrigin(0, 0);
		ninjacatalogPage12Buy1.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage12Buy1Button
		const ninjacatalogPage12Buy1Button = this.add.zone(304, 264, 174, 95);
		ninjacatalogPage12Buy1Button.setOrigin(0, 0);

		// ninjacatalogPage12Art3
		const ninjacatalogPage12Art3 = this.add.image(293, 174, "ninjacatalog", "ninjacatalog/page12Art3");
		ninjacatalogPage12Art3.setOrigin(0, 0);

		// ninjacatalogPage12Buy2
		const ninjacatalogPage12Buy2 = this.add.image(304, 552, "ninjacatalog", "ninjacatalog/page12Buy2");
		ninjacatalogPage12Buy2.setOrigin(0, 0);
		ninjacatalogPage12Buy2.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage12Buy2Button
		const ninjacatalogPage12Buy2Button = this.add.zone(304, 552, 174, 95);
		ninjacatalogPage12Buy2Button.setOrigin(0, 0);

		// ninjacatalogPage12Art4
		const ninjacatalogPage12Art4 = this.add.image(302, 40, "ninjacatalog", "ninjacatalog/page12Art4");
		ninjacatalogPage12Art4.setOrigin(0, 0);

		// ninjacatalogPage12Next
		const ninjacatalogPage12Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page12Next");
		ninjacatalogPage12Next.setOrigin(0, 0);

		// ninjacatalogPage12NextButton
		const ninjacatalogPage12NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage12NextButton.setOrigin(0, 0);

		// ninjacatalogPage12Close
		const ninjacatalogPage12Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page12Close");
		ninjacatalogPage12Close.setOrigin(0, 0);

		// ninjacatalogPage12CloseButton
		const ninjacatalogPage12CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage12CloseButton.setOrigin(0, 0);

		// ninjacatalogPage12Previous
		const ninjacatalogPage12Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page12Previous");
		ninjacatalogPage12Previous.setOrigin(0, 0);

		// ninjacatalogPage12PreviousButton
		const ninjacatalogPage12PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage12PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame1
		const ninjacatalogPage12SecretClipFrame1 = this.add.container(0, 0);

		// ninjacatalogPage12SecretClipFrame2Light11Button
		const ninjacatalogPage12SecretClipFrame2Light11Button = this.add.zone(540, 120, 475, 577);
		ninjacatalogPage12SecretClipFrame2Light11Button.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Art1
		const ninjacatalogPage12SecretClipFrame2Art1 = this.add.image(539, 109, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Art1");
		ninjacatalogPage12SecretClipFrame2Art1.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Light12
		const ninjacatalogPage12SecretClipFrame2Light12 = this.add.image(968, 129, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Light12");
		ninjacatalogPage12SecretClipFrame2Light12.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Light12Button
		const ninjacatalogPage12SecretClipFrame2Light12Button = this.add.zone(963, 126, 34, 34);
		ninjacatalogPage12SecretClipFrame2Light12Button.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Art2
		const ninjacatalogPage12SecretClipFrame2Art2 = this.add.image(802, 173, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Art2");
		ninjacatalogPage12SecretClipFrame2Art2.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Buy1
		const ninjacatalogPage12SecretClipFrame2Buy1 = this.add.image(600, 260, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Buy1");
		ninjacatalogPage12SecretClipFrame2Buy1.setOrigin(0, 0);
		ninjacatalogPage12SecretClipFrame2Buy1.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage12SecretClipFrame2Buy1Button
		const ninjacatalogPage12SecretClipFrame2Buy1Button = this.add.zone(600, 260, 159, 86);
		ninjacatalogPage12SecretClipFrame2Buy1Button.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Art3
		const ninjacatalogPage12SecretClipFrame2Art3 = this.add.image(608, 177, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Art3");
		ninjacatalogPage12SecretClipFrame2Art3.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Buy2
		const ninjacatalogPage12SecretClipFrame2Buy2 = this.add.image(600, 555, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Buy2");
		ninjacatalogPage12SecretClipFrame2Buy2.setOrigin(0, 0);
		ninjacatalogPage12SecretClipFrame2Buy2.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage12SecretClipFrame2Buy2Button
		const ninjacatalogPage12SecretClipFrame2Buy2Button = this.add.zone(600, 555, 159, 87);
		ninjacatalogPage12SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2Art4
		const ninjacatalogPage12SecretClipFrame2Art4 = this.add.image(610, 429, "ninjacatalog", "ninjacatalog/page12SecretClipFrame2Art4");
		ninjacatalogPage12SecretClipFrame2Art4.setOrigin(0, 0);

		// ninjacatalogPage12SecretClipFrame2
		const ninjacatalogPage12SecretClipFrame2 = this.add.container(0, 0, [
			ninjacatalogPage12SecretClipFrame2Light11Button,
			ninjacatalogPage12SecretClipFrame2Art1,
			ninjacatalogPage12SecretClipFrame2Light12,
			ninjacatalogPage12SecretClipFrame2Light12Button,
			ninjacatalogPage12SecretClipFrame2Art2,
			ninjacatalogPage12SecretClipFrame2Buy1,
			ninjacatalogPage12SecretClipFrame2Buy1Button,
			ninjacatalogPage12SecretClipFrame2Art3,
			ninjacatalogPage12SecretClipFrame2Buy2,
			ninjacatalogPage12SecretClipFrame2Buy2Button,
			ninjacatalogPage12SecretClipFrame2Art4
		]);

		// ninjacatalogPage12SecretButton
		const ninjacatalogPage12SecretButton = this.add.zone(663, 49, 100, 95);
		ninjacatalogPage12SecretButton.setOrigin(0, 0);

		// ninjacatalogPage12
		const ninjacatalogPage12 = this.add.container(0, 0, [
			ninjacatalogPage12Art1,
			ninjacatalogPage12Coins,
			ninjacatalogPage12Art2,
			ninjacatalogPage12Buy1,
			ninjacatalogPage12Buy1Button,
			ninjacatalogPage12Art3,
			ninjacatalogPage12Buy2,
			ninjacatalogPage12Buy2Button,
			ninjacatalogPage12Art4,
			ninjacatalogPage12Next,
			ninjacatalogPage12NextButton,
			ninjacatalogPage12Close,
			ninjacatalogPage12CloseButton,
			ninjacatalogPage12Previous,
			ninjacatalogPage12PreviousButton,
			ninjacatalogPage12SecretClipFrame1,
			ninjacatalogPage12SecretClipFrame2,
			ninjacatalogPage12SecretButton
		]);
		ninjacatalogPage12.visible = false;

		// ninjacatalogPage13Art1
		const ninjacatalogPage13Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page13Art1");
		ninjacatalogPage13Art1.setOrigin(0, 0);

		// ninjacatalogPage13Coins
		const ninjacatalogPage13Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage13Art2
		const ninjacatalogPage13Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page13Art2");
		ninjacatalogPage13Art2.setOrigin(0, 0);

		// ninjacatalogPage13Buy1
		const ninjacatalogPage13Buy1 = this.add.image(304, 552, "ninjacatalog", "ninjacatalog/page13Buy1");
		ninjacatalogPage13Buy1.setOrigin(0, 0);
		ninjacatalogPage13Buy1.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage13Buy1Button
		const ninjacatalogPage13Buy1Button = this.add.zone(304, 552, 174, 95);
		ninjacatalogPage13Buy1Button.setOrigin(0, 0);

		// ninjacatalogPage13Art3
		const ninjacatalogPage13Art3 = this.add.image(285, 129, "ninjacatalog", "ninjacatalog/page13Art3");
		ninjacatalogPage13Art3.setOrigin(0, 0);

		// ninjacatalogPage13Buy2
		const ninjacatalogPage13Buy2 = this.add.image(304, 288, "ninjacatalog", "ninjacatalog/page13Buy2");
		ninjacatalogPage13Buy2.setOrigin(0, 0);
		ninjacatalogPage13Buy2.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage13Buy2Button
		const ninjacatalogPage13Buy2Button = this.add.zone(304, 288, 174, 95);
		ninjacatalogPage13Buy2Button.setOrigin(0, 0);

		// ninjacatalogPage13Art4
		const ninjacatalogPage13Art4 = this.add.image(285, 40, "ninjacatalog", "ninjacatalog/page13Art4");
		ninjacatalogPage13Art4.setOrigin(0, 0);

		// ninjacatalogPage13Next
		const ninjacatalogPage13Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page13Next");
		ninjacatalogPage13Next.setOrigin(0, 0);

		// ninjacatalogPage13NextButton
		const ninjacatalogPage13NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage13NextButton.setOrigin(0, 0);

		// ninjacatalogPage13Close
		const ninjacatalogPage13Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page13Close");
		ninjacatalogPage13Close.setOrigin(0, 0);

		// ninjacatalogPage13CloseButton
		const ninjacatalogPage13CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage13CloseButton.setOrigin(0, 0);

		// ninjacatalogPage13Previous
		const ninjacatalogPage13Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page13Previous");
		ninjacatalogPage13Previous.setOrigin(0, 0);

		// ninjacatalogPage13PreviousButton
		const ninjacatalogPage13PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage13PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage13SecretButton
		const ninjacatalogPage13SecretButton = this.add.zone(663, 653, 100, 95);
		ninjacatalogPage13SecretButton.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame1
		const ninjacatalogPage13SecretClipFrame1 = this.add.container(0, 0);

		// ninjacatalogPage13SecretClipFrame2Light11Button
		const ninjacatalogPage13SecretClipFrame2Light11Button = this.add.zone(540, 120, 475, 577);
		ninjacatalogPage13SecretClipFrame2Light11Button.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Art1
		const ninjacatalogPage13SecretClipFrame2Art1 = this.add.image(539, 109, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Art1");
		ninjacatalogPage13SecretClipFrame2Art1.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Light12
		const ninjacatalogPage13SecretClipFrame2Light12 = this.add.image(968, 129, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Light12");
		ninjacatalogPage13SecretClipFrame2Light12.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Light12Button
		const ninjacatalogPage13SecretClipFrame2Light12Button = this.add.zone(963, 126, 34, 34);
		ninjacatalogPage13SecretClipFrame2Light12Button.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Art2
		const ninjacatalogPage13SecretClipFrame2Art2 = this.add.image(802, 183, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Art2");
		ninjacatalogPage13SecretClipFrame2Art2.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Buy1
		const ninjacatalogPage13SecretClipFrame2Buy1 = this.add.image(601, 260, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Buy1");
		ninjacatalogPage13SecretClipFrame2Buy1.setOrigin(0, 0);
		ninjacatalogPage13SecretClipFrame2Buy1.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage13SecretClipFrame2Buy1Button
		const ninjacatalogPage13SecretClipFrame2Buy1Button = this.add.zone(601, 260, 159, 86);
		ninjacatalogPage13SecretClipFrame2Buy1Button.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Art3
		const ninjacatalogPage13SecretClipFrame2Art3 = this.add.image(590, 177, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Art3");
		ninjacatalogPage13SecretClipFrame2Art3.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Buy2
		const ninjacatalogPage13SecretClipFrame2Buy2 = this.add.image(611, 555, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Buy2");
		ninjacatalogPage13SecretClipFrame2Buy2.setOrigin(0, 0);
		ninjacatalogPage13SecretClipFrame2Buy2.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage13SecretClipFrame2Buy2Button
		const ninjacatalogPage13SecretClipFrame2Buy2Button = this.add.zone(611, 555, 158, 87);
		ninjacatalogPage13SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2Art4
		const ninjacatalogPage13SecretClipFrame2Art4 = this.add.image(574, 430, "ninjacatalog", "ninjacatalog/page13SecretClipFrame2Art4");
		ninjacatalogPage13SecretClipFrame2Art4.setOrigin(0, 0);

		// ninjacatalogPage13SecretClipFrame2
		const ninjacatalogPage13SecretClipFrame2 = this.add.container(0, 0, [
			ninjacatalogPage13SecretClipFrame2Light11Button,
			ninjacatalogPage13SecretClipFrame2Art1,
			ninjacatalogPage13SecretClipFrame2Light12,
			ninjacatalogPage13SecretClipFrame2Light12Button,
			ninjacatalogPage13SecretClipFrame2Art2,
			ninjacatalogPage13SecretClipFrame2Buy1,
			ninjacatalogPage13SecretClipFrame2Buy1Button,
			ninjacatalogPage13SecretClipFrame2Art3,
			ninjacatalogPage13SecretClipFrame2Buy2,
			ninjacatalogPage13SecretClipFrame2Buy2Button,
			ninjacatalogPage13SecretClipFrame2Art4
		]);

		// ninjacatalogPage13
		const ninjacatalogPage13 = this.add.container(0, 0, [
			ninjacatalogPage13Art1,
			ninjacatalogPage13Coins,
			ninjacatalogPage13Art2,
			ninjacatalogPage13Buy1,
			ninjacatalogPage13Buy1Button,
			ninjacatalogPage13Art3,
			ninjacatalogPage13Buy2,
			ninjacatalogPage13Buy2Button,
			ninjacatalogPage13Art4,
			ninjacatalogPage13Next,
			ninjacatalogPage13NextButton,
			ninjacatalogPage13Close,
			ninjacatalogPage13CloseButton,
			ninjacatalogPage13Previous,
			ninjacatalogPage13PreviousButton,
			ninjacatalogPage13SecretButton,
			ninjacatalogPage13SecretClipFrame1,
			ninjacatalogPage13SecretClipFrame2
		]);
		ninjacatalogPage13.visible = false;

		// ninjacatalogPage14Art1
		const ninjacatalogPage14Art1 = this.add.image(123, 35, "ninjacatalog", "ninjacatalog/page14Art1");
		ninjacatalogPage14Art1.setOrigin(0, 0);

		// ninjacatalogPage14Coins
		const ninjacatalogPage14Coins = this.add.text(757.67, 834.27, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "26.86px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 621.97,
			stroke: "#000000",
			strokeThickness: 6
		});

		// ninjacatalogPage14Art2
		const ninjacatalogPage14Art2 = this.add.image(178, 39, "ninjacatalog", "ninjacatalog/page14Art2");
		ninjacatalogPage14Art2.setOrigin(0, 0);

		// ninjacatalogPage14Buy
		const ninjacatalogPage14Buy = this.add.image(383, 625, "ninjacatalog", "ninjacatalog/page14Buy");
		ninjacatalogPage14Buy.setOrigin(0, 0);
		ninjacatalogPage14Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage14BuyButton
		const ninjacatalogPage14BuyButton = this.add.zone(383, 625, 174, 95);
		ninjacatalogPage14BuyButton.setOrigin(0, 0);

		// ninjacatalogPage14Art3
		const ninjacatalogPage14Art3 = this.add.image(299, 40, "ninjacatalog", "ninjacatalog/page14Art3");
		ninjacatalogPage14Art3.setOrigin(0, 0);

		// ninjacatalogPage14Next
		const ninjacatalogPage14Next = this.add.image(1242, 630, "ninjacatalog", "ninjacatalog/page14Next");
		ninjacatalogPage14Next.setOrigin(0, 0);

		// ninjacatalogPage14NextButton
		const ninjacatalogPage14NextButton = this.add.zone(1296, 656, 46, 117);
		ninjacatalogPage14NextButton.setOrigin(0, 0);

		// ninjacatalogPage14Close
		const ninjacatalogPage14Close = this.add.image(1250, 54, "ninjacatalog", "ninjacatalog/page14Close");
		ninjacatalogPage14Close.setOrigin(0, 0);

		// ninjacatalogPage14CloseButton
		const ninjacatalogPage14CloseButton = this.add.zone(1231, 55, 108, 187);
		ninjacatalogPage14CloseButton.setOrigin(0, 0);

		// ninjacatalogPage14Previous
		const ninjacatalogPage14Previous = this.add.image(175, 628, "ninjacatalog", "ninjacatalog/page14Previous");
		ninjacatalogPage14Previous.setOrigin(0, 0);

		// ninjacatalogPage14PreviousButton
		const ninjacatalogPage14PreviousButton = this.add.zone(175, 654, 46, 117);
		ninjacatalogPage14PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame1
		const ninjacatalogPage14SecretClipFrame1 = this.add.container(0, 0);

		// ninjacatalogPage14SecretClipFrame2Light11Button
		const ninjacatalogPage14SecretClipFrame2Light11Button = this.add.zone(540, 120, 475, 577);
		ninjacatalogPage14SecretClipFrame2Light11Button.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame2Art1
		const ninjacatalogPage14SecretClipFrame2Art1 = this.add.image(539, 109, "ninjacatalog", "ninjacatalog/page14SecretClipFrame2Art1");
		ninjacatalogPage14SecretClipFrame2Art1.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame2Light12
		const ninjacatalogPage14SecretClipFrame2Light12 = this.add.image(968, 129, "ninjacatalog", "ninjacatalog/page14SecretClipFrame2Light12");
		ninjacatalogPage14SecretClipFrame2Light12.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame2Light12Button
		const ninjacatalogPage14SecretClipFrame2Light12Button = this.add.zone(963, 126, 34, 34);
		ninjacatalogPage14SecretClipFrame2Light12Button.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame2Buy
		const ninjacatalogPage14SecretClipFrame2Buy = this.add.image(812, 542, "ninjacatalog", "ninjacatalog/page14SecretClipFrame2Buy");
		ninjacatalogPage14SecretClipFrame2Buy.setOrigin(0, 0);
		ninjacatalogPage14SecretClipFrame2Buy.setBlendMode(Phaser.BlendModes.MULTIPLY);

		// ninjacatalogPage14SecretClipFrame2BuyButton
		const ninjacatalogPage14SecretClipFrame2BuyButton = this.add.zone(812, 542, 159, 86);
		ninjacatalogPage14SecretClipFrame2BuyButton.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame2Art2
		const ninjacatalogPage14SecretClipFrame2Art2 = this.add.image(604, 226, "ninjacatalog", "ninjacatalog/page14SecretClipFrame2Art2");
		ninjacatalogPage14SecretClipFrame2Art2.setOrigin(0, 0);

		// ninjacatalogPage14SecretClipFrame2
		const ninjacatalogPage14SecretClipFrame2 = this.add.container(0, 0, [
			ninjacatalogPage14SecretClipFrame2Light11Button,
			ninjacatalogPage14SecretClipFrame2Art1,
			ninjacatalogPage14SecretClipFrame2Light12,
			ninjacatalogPage14SecretClipFrame2Light12Button,
			ninjacatalogPage14SecretClipFrame2Buy,
			ninjacatalogPage14SecretClipFrame2BuyButton,
			ninjacatalogPage14SecretClipFrame2Art2
		]);

		// ninjacatalogPage14SecretButton
		const ninjacatalogPage14SecretButton = this.add.zone(174, 49, 100, 95);
		ninjacatalogPage14SecretButton.setOrigin(0, 0);

		// ninjacatalogPage14
		const ninjacatalogPage14 = this.add.container(0, 0, [
			ninjacatalogPage14Art1,
			ninjacatalogPage14Coins,
			ninjacatalogPage14Art2,
			ninjacatalogPage14Buy,
			ninjacatalogPage14BuyButton,
			ninjacatalogPage14Art3,
			ninjacatalogPage14Next,
			ninjacatalogPage14NextButton,
			ninjacatalogPage14Close,
			ninjacatalogPage14CloseButton,
			ninjacatalogPage14Previous,
			ninjacatalogPage14PreviousButton,
			ninjacatalogPage14SecretClipFrame1,
			ninjacatalogPage14SecretClipFrame2,
			ninjacatalogPage14SecretButton
		]);
		ninjacatalogPage14.visible = false;

		// ninjacatalogPage15Art
		const ninjacatalogPage15Art = this.add.image(452, 46, "ninjacatalog", "ninjacatalog/page15Art");
		ninjacatalogPage15Art.setOrigin(0, 0);

		// ninjacatalogPage15PreviousButton
		const ninjacatalogPage15PreviousButton = this.add.zone(461, 59, 584, 732);
		ninjacatalogPage15PreviousButton.setOrigin(0, 0);

		// ninjacatalogPage15Close
		const ninjacatalogPage15Close = this.add.image(1021, 69, "ninjacatalog", "ninjacatalog/page15Close");
		ninjacatalogPage15Close.setOrigin(0, 0);

		// ninjacatalogPage15CloseButton
		const ninjacatalogPage15CloseButton = this.add.zone(1011, 62, 52, 50);
		ninjacatalogPage15CloseButton.setOrigin(0, 0);

		// ninjacatalogPage15
		const ninjacatalogPage15 = this.add.container(0, 0, [
			ninjacatalogPage15Art,
			ninjacatalogPage15PreviousButton,
			ninjacatalogPage15Close,
			ninjacatalogPage15CloseButton
		]);
		ninjacatalogPage15.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			ninjacatalogPage1,
			ninjacatalogPage2,
			ninjacatalogPage3,
			ninjacatalogPage4,
			ninjacatalogPage5,
			ninjacatalogPage6,
			ninjacatalogPage7,
			ninjacatalogPage8,
			ninjacatalogPage9,
			ninjacatalogPage10,
			ninjacatalogPage11,
			ninjacatalogPage12,
			ninjacatalogPage13,
			ninjacatalogPage14,
			ninjacatalogPage15
		];
		this.catalogClips = {
			page12SecretClip: createCatalogClip(11, [ninjacatalogPage12SecretClipFrame1, ninjacatalogPage12SecretClipFrame2]),
			page13SecretClip: createCatalogClip(12, [ninjacatalogPage13SecretClipFrame1, ninjacatalogPage13SecretClipFrame2]),
			page14SecretClip: createCatalogClip(13, [ninjacatalogPage14SecretClipFrame1, ninjacatalogPage14SecretClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		ninjacatalogPage15CloseButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage15PreviousButton.setInteractive({ useHandCursor: true });
		ninjacatalogPage14SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, ninjacatalogPage14SecretClipFrame2BuyButton, "ninjacatalog/page14SecretClipFrame2BuyHit", 4);
		ninjacatalogPage14SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage14SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, ninjacatalogPage14PreviousButton, "ninjacatalog/page14PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage14CloseButton, "ninjacatalog/page14CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage14NextButton, "ninjacatalog/page14NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage14BuyButton, "ninjacatalog/page14BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage13SecretClipFrame2Buy2Button, "ninjacatalog/page13SecretClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, ninjacatalogPage13SecretClipFrame2Buy1Button, "ninjacatalog/page13SecretClipFrame2Buy1Hit", 4);
		ninjacatalogPage13SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage13SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage13SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, ninjacatalogPage13PreviousButton, "ninjacatalog/page13PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage13CloseButton, "ninjacatalog/page13CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage13NextButton, "ninjacatalog/page13NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage13Buy2Button, "ninjacatalog/page13Buy2Hit", 4);
		setCatalogHitArea(this, ninjacatalogPage13Buy1Button, "ninjacatalog/page13Buy1Hit", 4);
		ninjacatalogPage12SecretButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, ninjacatalogPage12SecretClipFrame2Buy2Button, "ninjacatalog/page12SecretClipFrame2Buy2Hit", 4);
		setCatalogHitArea(this, ninjacatalogPage12SecretClipFrame2Buy1Button, "ninjacatalog/page12SecretClipFrame2Buy1Hit", 4);
		ninjacatalogPage12SecretClipFrame2Light12Button.setInteractive({ useHandCursor: true });
		ninjacatalogPage12SecretClipFrame2Light11Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, ninjacatalogPage12PreviousButton, "ninjacatalog/page12PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage12CloseButton, "ninjacatalog/page12CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage12NextButton, "ninjacatalog/page12NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage12Buy2Button, "ninjacatalog/page12Buy2Hit", 4);
		setCatalogHitArea(this, ninjacatalogPage12Buy1Button, "ninjacatalog/page12Buy1Hit", 4);
		setCatalogHitArea(this, ninjacatalogPage11PreviousButton, "ninjacatalog/page11PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage11CloseButton, "ninjacatalog/page11CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage11NextButton, "ninjacatalog/page11NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage11BuyButton, "ninjacatalog/page11BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage10PreviousButton, "ninjacatalog/page10PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage10CloseButton, "ninjacatalog/page10CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage10NextButton, "ninjacatalog/page10NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage10BuyButton, "ninjacatalog/page10BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage9PreviousButton, "ninjacatalog/page9PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage9CloseButton, "ninjacatalog/page9CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage9NextButton, "ninjacatalog/page9NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage9BuyButton, "ninjacatalog/page9BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage8PreviousButton, "ninjacatalog/page8PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage8CloseButton, "ninjacatalog/page8CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage8NextButton, "ninjacatalog/page8NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage8BuyButton, "ninjacatalog/page8BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage7PreviousButton, "ninjacatalog/page7PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage7CloseButton, "ninjacatalog/page7CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage7NextButton, "ninjacatalog/page7NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage7BuyButton, "ninjacatalog/page7BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage6PreviousButton, "ninjacatalog/page6PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage6CloseButton, "ninjacatalog/page6CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage6NextButton, "ninjacatalog/page6NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage6BuyButton, "ninjacatalog/page6BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage5PreviousButton, "ninjacatalog/page5PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage5CloseButton, "ninjacatalog/page5CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage5NextButton, "ninjacatalog/page5NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage5BuyButton, "ninjacatalog/page5BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage4PreviousButton, "ninjacatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage4CloseButton, "ninjacatalog/page4CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage4NextButton, "ninjacatalog/page4NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage4BuyButton, "ninjacatalog/page4BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage3PreviousButton, "ninjacatalog/page3PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage3CloseButton, "ninjacatalog/page3CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage3NextButton, "ninjacatalog/page3NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage3BuyButton, "ninjacatalog/page3BuyHit", 4);
		setCatalogHitArea(this, ninjacatalogPage2PreviousButton, "ninjacatalog/page2PreviousHit", 4);
		setCatalogHitArea(this, ninjacatalogPage2CloseButton, "ninjacatalog/page2CloseHit", 4);
		setCatalogHitArea(this, ninjacatalogPage2NextButton, "ninjacatalog/page2NextHit", 4);
		setCatalogHitArea(this, ninjacatalogPage2BuyButton, "ninjacatalog/page2BuyHit", 4);
		ninjacatalogPage1NextButton.setInteractive({ useHandCursor: true });
		ninjacatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		ninjacatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(ninjacatalogPage2BuyButton, ninjacatalogPage2Buy, "ninjacatalog/page2Buy");

		ninjacatalogPage2BuyButton.on("pointerup", () => {
			buyCatalogItem(3032);
		});

		addCatalogButtonStates(ninjacatalogPage2NextButton, ninjacatalogPage2Next, "ninjacatalog/page2Next");

		ninjacatalogPage2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(ninjacatalogPage2CloseButton, ninjacatalogPage2Close, "ninjacatalog/page2Close");

		ninjacatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage2PreviousButton, ninjacatalogPage2Previous, "ninjacatalog/page2Previous");

		ninjacatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(ninjacatalogPage3BuyButton, ninjacatalogPage3Buy, "ninjacatalog/page3Buy");

		ninjacatalogPage3BuyButton.on("pointerup", () => {
			buyCatalogItem(4132);
		});

		addCatalogButtonStates(ninjacatalogPage3NextButton, ninjacatalogPage3Next, "ninjacatalog/page3Next");

		ninjacatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(ninjacatalogPage3CloseButton, ninjacatalogPage3Close, "ninjacatalog/page3Close");

		ninjacatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage3PreviousButton, ninjacatalogPage3Previous, "ninjacatalog/page3Previous");

		ninjacatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(ninjacatalogPage4BuyButton, ninjacatalogPage4Buy, "ninjacatalog/page4Buy");

		ninjacatalogPage4BuyButton.on("pointerup", () => {
			buyCatalogItem(4034);
		});

		addCatalogButtonStates(ninjacatalogPage4NextButton, ninjacatalogPage4Next, "ninjacatalog/page4Next");

		ninjacatalogPage4NextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(ninjacatalogPage4CloseButton, ninjacatalogPage4Close, "ninjacatalog/page4Close");

		ninjacatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage4PreviousButton, ninjacatalogPage4Previous, "ninjacatalog/page4Previous");

		ninjacatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(ninjacatalogPage5BuyButton, ninjacatalogPage5Buy, "ninjacatalog/page5Buy");

		ninjacatalogPage5BuyButton.on("pointerup", () => {
			buyCatalogItem(5040);
		});

		addCatalogButtonStates(ninjacatalogPage5NextButton, ninjacatalogPage5Next, "ninjacatalog/page5Next");

		ninjacatalogPage5NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(ninjacatalogPage5CloseButton, ninjacatalogPage5Close, "ninjacatalog/page5Close");

		ninjacatalogPage5CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage5PreviousButton, ninjacatalogPage5Previous, "ninjacatalog/page5Previous");

		ninjacatalogPage5PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(ninjacatalogPage6BuyButton, ninjacatalogPage6Buy, "ninjacatalog/page6Buy");

		ninjacatalogPage6BuyButton.on("pointerup", () => {
			buyCatalogItem(4075);
		});

		addCatalogButtonStates(ninjacatalogPage6NextButton, ninjacatalogPage6Next, "ninjacatalog/page6Next");

		ninjacatalogPage6NextButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(ninjacatalogPage6CloseButton, ninjacatalogPage6Close, "ninjacatalog/page6Close");

		ninjacatalogPage6CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage6PreviousButton, ninjacatalogPage6Previous, "ninjacatalog/page6Previous");

		ninjacatalogPage6PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(ninjacatalogPage7BuyButton, ninjacatalogPage7Buy, "ninjacatalog/page7Buy");

		ninjacatalogPage7BuyButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(ninjacatalogPage7NextButton, ninjacatalogPage7Next, "ninjacatalog/page7Next");

		ninjacatalogPage7NextButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(ninjacatalogPage7CloseButton, ninjacatalogPage7Close, "ninjacatalog/page7Close");

		ninjacatalogPage7CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage7PreviousButton, ninjacatalogPage7Previous, "ninjacatalog/page7Previous");

		ninjacatalogPage7PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(ninjacatalogPage8BuyButton, ninjacatalogPage8Buy, "ninjacatalog/page8Buy");

		ninjacatalogPage8BuyButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(ninjacatalogPage8NextButton, ninjacatalogPage8Next, "ninjacatalog/page8Next");

		ninjacatalogPage8NextButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(ninjacatalogPage8CloseButton, ninjacatalogPage8Close, "ninjacatalog/page8Close");

		ninjacatalogPage8CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage8PreviousButton, ninjacatalogPage8Previous, "ninjacatalog/page8Previous");

		ninjacatalogPage8PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(ninjacatalogPage9BuyButton, ninjacatalogPage9Buy, "ninjacatalog/page9Buy");

		ninjacatalogPage9BuyButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(ninjacatalogPage9NextButton, ninjacatalogPage9Next, "ninjacatalog/page9Next");

		ninjacatalogPage9NextButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(ninjacatalogPage9CloseButton, ninjacatalogPage9Close, "ninjacatalog/page9Close");

		ninjacatalogPage9CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage9PreviousButton, ninjacatalogPage9Previous, "ninjacatalog/page9Previous");

		ninjacatalogPage9PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(ninjacatalogPage10BuyButton, ninjacatalogPage10Buy, "ninjacatalog/page10Buy");

		ninjacatalogPage10BuyButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(ninjacatalogPage10NextButton, ninjacatalogPage10Next, "ninjacatalog/page10Next");

		ninjacatalogPage10NextButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		addCatalogButtonStates(ninjacatalogPage10CloseButton, ninjacatalogPage10Close, "ninjacatalog/page10Close");

		ninjacatalogPage10CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage10PreviousButton, ninjacatalogPage10Previous, "ninjacatalog/page10Previous");

		ninjacatalogPage10PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(ninjacatalogPage11BuyButton, ninjacatalogPage11Buy, "ninjacatalog/page11Buy");

		ninjacatalogPage11BuyButton.on("pointerup", () => {
			buyCatalogItem(5012);
		});

		addCatalogButtonStates(ninjacatalogPage11NextButton, ninjacatalogPage11Next, "ninjacatalog/page11Next");

		ninjacatalogPage11NextButton.on("pointerup", () => {
			goToCatalogPage(this, 11);
		});

		addCatalogButtonStates(ninjacatalogPage11CloseButton, ninjacatalogPage11Close, "ninjacatalog/page11Close");

		ninjacatalogPage11CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage11PreviousButton, ninjacatalogPage11Previous, "ninjacatalog/page11Previous");

		ninjacatalogPage11PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(ninjacatalogPage12Buy1Button, ninjacatalogPage12Buy1, "ninjacatalog/page12Buy1");

		ninjacatalogPage12Buy1Button.on("pointerup", () => {
			buyCatalogItem(1230);
		});

		addCatalogButtonStates(ninjacatalogPage12Buy2Button, ninjacatalogPage12Buy2, "ninjacatalog/page12Buy2");

		ninjacatalogPage12Buy2Button.on("pointerup", () => {
			buyCatalogItem(4332);
		});

		addCatalogButtonStates(ninjacatalogPage12NextButton, ninjacatalogPage12Next, "ninjacatalog/page12Next");

		ninjacatalogPage12NextButton.on("pointerup", () => {
			goToCatalogPage(this, 12);
		});

		addCatalogButtonStates(ninjacatalogPage12CloseButton, ninjacatalogPage12Close, "ninjacatalog/page12Close");

		ninjacatalogPage12CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage12PreviousButton, ninjacatalogPage12Previous, "ninjacatalog/page12Previous");

		ninjacatalogPage12PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		ninjacatalogPage12SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage12SecretClipFrame2Light12Button, ninjacatalogPage12SecretClipFrame2Light12, "ninjacatalog/page12SecretClipFrame2Light12");

		ninjacatalogPage12SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage12SecretClipFrame2Buy1Button, ninjacatalogPage12SecretClipFrame2Buy1, "ninjacatalog/page12SecretClipFrame2Buy1");

		ninjacatalogPage12SecretClipFrame2Buy1Button.on("pointerup", () => {
			buyCatalogItem(1231);
		});

		addCatalogButtonStates(ninjacatalogPage12SecretClipFrame2Buy2Button, ninjacatalogPage12SecretClipFrame2Buy2, "ninjacatalog/page12SecretClipFrame2Buy2");

		ninjacatalogPage12SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyCatalogItem(4333);
		});

		addCatalogSecretStars(this, ninjacatalogPage12SecretButton, "default");

		ninjacatalogPage12SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage13Buy1Button, ninjacatalogPage13Buy1, "ninjacatalog/page13Buy1");

		ninjacatalogPage13Buy1Button.on("pointerup", () => {
			buyCatalogItem(4337);
		});

		addCatalogButtonStates(ninjacatalogPage13Buy2Button, ninjacatalogPage13Buy2, "ninjacatalog/page13Buy2");

		ninjacatalogPage13Buy2Button.on("pointerup", () => {
			buyCatalogItem(1232);
		});

		addCatalogButtonStates(ninjacatalogPage13NextButton, ninjacatalogPage13Next, "ninjacatalog/page13Next");

		ninjacatalogPage13NextButton.on("pointerup", () => {
			goToCatalogPage(this, 13);
		});

		addCatalogButtonStates(ninjacatalogPage13CloseButton, ninjacatalogPage13Close, "ninjacatalog/page13Close");

		ninjacatalogPage13CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage13PreviousButton, ninjacatalogPage13Previous, "ninjacatalog/page13Previous");

		ninjacatalogPage13PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 11);
		});

		addCatalogSecretStars(this, ninjacatalogPage13SecretButton, "default");

		ninjacatalogPage13SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page13SecretClip, 1);
		});

		ninjacatalogPage13SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage13SecretClipFrame2Light12Button, ninjacatalogPage13SecretClipFrame2Light12, "ninjacatalog/page13SecretClipFrame2Light12");

		ninjacatalogPage13SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage13SecretClipFrame2Buy1Button, ninjacatalogPage13SecretClipFrame2Buy1, "ninjacatalog/page13SecretClipFrame2Buy1");

		ninjacatalogPage13SecretClipFrame2Buy1Button.on("pointerup", () => {
			buyCatalogItem(1233);
		});

		addCatalogButtonStates(ninjacatalogPage13SecretClipFrame2Buy2Button, ninjacatalogPage13SecretClipFrame2Buy2, "ninjacatalog/page13SecretClipFrame2Buy2");

		ninjacatalogPage13SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyCatalogItem(4336);
		});

		addCatalogButtonStates(ninjacatalogPage14BuyButton, ninjacatalogPage14Buy, "ninjacatalog/page14Buy");

		ninjacatalogPage14BuyButton.on("pointerup", () => {
			buyCatalogItem(4335);
		});

		addCatalogButtonStates(ninjacatalogPage14NextButton, ninjacatalogPage14Next, "ninjacatalog/page14Next");

		ninjacatalogPage14NextButton.on("pointerup", () => {
			goToCatalogPage(this, 14);
		});

		addCatalogButtonStates(ninjacatalogPage14CloseButton, ninjacatalogPage14Close, "ninjacatalog/page14Close");

		ninjacatalogPage14CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		addCatalogButtonStates(ninjacatalogPage14PreviousButton, ninjacatalogPage14Previous, "ninjacatalog/page14Previous");

		ninjacatalogPage14PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 12);
		});

		ninjacatalogPage14SecretClipFrame2Light11Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage14SecretClipFrame2Light12Button, ninjacatalogPage14SecretClipFrame2Light12, "ninjacatalog/page14SecretClipFrame2Light12");

		ninjacatalogPage14SecretClipFrame2Light12Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		addCatalogButtonStates(ninjacatalogPage14SecretClipFrame2BuyButton, ninjacatalogPage14SecretClipFrame2Buy, "ninjacatalog/page14SecretClipFrame2Buy");

		ninjacatalogPage14SecretClipFrame2BuyButton.on("pointerup", () => {
			buyCatalogItem(4334);
		});

		addCatalogSecretStars(this, ninjacatalogPage14SecretButton, "default");

		ninjacatalogPage14SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14SecretClip, 1);
		});

		ninjacatalogPage15PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 13);
		});

		addCatalogButtonStates(ninjacatalogPage15CloseButton, ninjacatalogPage15Close, "ninjacatalog/page15Close");

		ninjacatalogPage15CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_NINJA);
	}
}
