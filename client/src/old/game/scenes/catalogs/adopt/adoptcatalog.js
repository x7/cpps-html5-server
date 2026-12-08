import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, createCatalogClip, goToCatalogPage, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea } from '../catalogHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_ADOPT } from '../../sceneNames.js';

export class AdoptCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_ADOPT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "adoptcatalog",
			paths: ["assets/catalogs/adopt/adoptcatalog.json"]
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

		// adoptcatalogBlocker
		const adoptcatalogBlocker = this.add.zone(0, 0, 1520, 960);
		adoptcatalogBlocker.setOrigin(0, 0);

		// adoptcatalogPage1Art
		const adoptcatalogPage1Art = this.add.image(479, 34, "adoptcatalog", "adoptcatalog/page1Art");
		adoptcatalogPage1Art.setOrigin(0, 0);

		// adoptcatalogPage1Next
		const adoptcatalogPage1Next = this.add.image(946, 588, "adoptcatalog", "adoptcatalog/page1NextOver");
		adoptcatalogPage1Next.setOrigin(0, 0);
		adoptcatalogPage1Next.visible = false;

		// adoptcatalogPage1NextButton
		const adoptcatalogPage1NextButton = this.add.zone(481, 36, 570, 788);
		adoptcatalogPage1NextButton.setOrigin(0, 0);

		// adoptcatalogPage1Close
		const adoptcatalogPage1Close = this.add.image(944, 39, "adoptcatalog", "adoptcatalog/page1Close");
		adoptcatalogPage1Close.setOrigin(0, 0);

		// adoptcatalogPage1CloseButton
		const adoptcatalogPage1CloseButton = this.add.zone(923, 40, 127, 220);
		adoptcatalogPage1CloseButton.setOrigin(0, 0);

		// adoptcatalogPage1
		const adoptcatalogPage1 = this.add.container(0, 0, [
			adoptcatalogPage1Art,
			adoptcatalogPage1Next,
			adoptcatalogPage1NextButton,
			adoptcatalogPage1Close,
			adoptcatalogPage1CloseButton
		]);

		// adoptcatalogPage2Art1
		const adoptcatalogPage2Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page2Art1");
		adoptcatalogPage2Art1.setOrigin(0, 0);

		// adoptcatalogPage2Next1Button
		const adoptcatalogPage2Next1Button = this.add.zone(280, 297, 359, 56);
		adoptcatalogPage2Next1Button.setOrigin(0, 0);

		// adoptcatalogPage2ToPage9Button
		const adoptcatalogPage2ToPage9Button = this.add.zone(393, 486, 194, 47);
		adoptcatalogPage2ToPage9Button.setOrigin(0, 0);

		// adoptcatalogPage2ToPage8Button
		const adoptcatalogPage2ToPage8Button = this.add.zone(331, 399, 219, 48);
		adoptcatalogPage2ToPage8Button.setOrigin(0, 0);

		// adoptcatalogPage2Art2
		const adoptcatalogPage2Art2 = this.add.image(531, 39, "adoptcatalog", "adoptcatalog/page2Art2");
		adoptcatalogPage2Art2.setOrigin(0, 0);

		// adoptcatalogPage2Previous
		const adoptcatalogPage2Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page2Previous");
		adoptcatalogPage2Previous.setOrigin(0, 0);

		// adoptcatalogPage2PreviousButton
		const adoptcatalogPage2PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage2PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage2Next2
		const adoptcatalogPage2Next2 = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page2Next2");
		adoptcatalogPage2Next2.setOrigin(0, 0);

		// adoptcatalogPage2Next2Button
		const adoptcatalogPage2Next2Button = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage2Next2Button.setOrigin(0, 0);

		// adoptcatalogPage2Coins
		const adoptcatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage2Close
		const adoptcatalogPage2Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page2Close");
		adoptcatalogPage2Close.setOrigin(0, 0);

		// adoptcatalogPage2CloseButton
		const adoptcatalogPage2CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage2CloseButton.setOrigin(0, 0);

		// adoptcatalogPage2
		const adoptcatalogPage2 = this.add.container(0, 0, [
			adoptcatalogPage2Art1,
			adoptcatalogPage2Next1Button,
			adoptcatalogPage2ToPage9Button,
			adoptcatalogPage2ToPage8Button,
			adoptcatalogPage2Art2,
			adoptcatalogPage2Previous,
			adoptcatalogPage2PreviousButton,
			adoptcatalogPage2Next2,
			adoptcatalogPage2Next2Button,
			adoptcatalogPage2Coins,
			adoptcatalogPage2Close,
			adoptcatalogPage2CloseButton
		]);
		adoptcatalogPage2.visible = false;

		// adoptcatalogPage3Art1
		const adoptcatalogPage3Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page3Art1");
		adoptcatalogPage3Art1.setOrigin(0, 0);

		// adoptcatalogPage3Buy1
		const adoptcatalogPage3Buy1 = this.add.image(835, 491, "adoptcatalog", "adoptcatalog/page3Buy1");
		adoptcatalogPage3Buy1.setOrigin(0, 0);

		// adoptcatalogPage3Buy1Button
		const adoptcatalogPage3Buy1Button = this.add.zone(835, 491, 216, 90);
		adoptcatalogPage3Buy1Button.setOrigin(0, 0);

		// adoptcatalogPage3Art2
		const adoptcatalogPage3Art2 = this.add.image(836, 100, "adoptcatalog", "adoptcatalog/page3Art2");
		adoptcatalogPage3Art2.setOrigin(0, 0);

		// adoptcatalogPage3Buy2
		const adoptcatalogPage3Buy2 = this.add.image(251, 519, "adoptcatalog", "adoptcatalog/page3Buy2");
		adoptcatalogPage3Buy2.setOrigin(0, 0);

		// adoptcatalogPage3Buy2Button
		const adoptcatalogPage3Buy2Button = this.add.zone(251, 519, 216, 90);
		adoptcatalogPage3Buy2Button.setOrigin(0, 0);

		// adoptcatalogPage3Art3
		const adoptcatalogPage3Art3 = this.add.image(197, 39, "adoptcatalog", "adoptcatalog/page3Art3");
		adoptcatalogPage3Art3.setOrigin(0, 0);

		// adoptcatalogPage3Previous
		const adoptcatalogPage3Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page3Previous");
		adoptcatalogPage3Previous.setOrigin(0, 0);

		// adoptcatalogPage3PreviousButton
		const adoptcatalogPage3PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage3PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage3Next
		const adoptcatalogPage3Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page3Next");
		adoptcatalogPage3Next.setOrigin(0, 0);

		// adoptcatalogPage3NextButton
		const adoptcatalogPage3NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage3NextButton.setOrigin(0, 0);

		// adoptcatalogPage3Coins
		const adoptcatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage3Close
		const adoptcatalogPage3Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page3Close");
		adoptcatalogPage3Close.setOrigin(0, 0);

		// adoptcatalogPage3CloseButton
		const adoptcatalogPage3CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage3CloseButton.setOrigin(0, 0);

		// adoptcatalogPage3
		const adoptcatalogPage3 = this.add.container(0, 0, [
			adoptcatalogPage3Art1,
			adoptcatalogPage3Buy1,
			adoptcatalogPage3Buy1Button,
			adoptcatalogPage3Art2,
			adoptcatalogPage3Buy2,
			adoptcatalogPage3Buy2Button,
			adoptcatalogPage3Art3,
			adoptcatalogPage3Previous,
			adoptcatalogPage3PreviousButton,
			adoptcatalogPage3Next,
			adoptcatalogPage3NextButton,
			adoptcatalogPage3Coins,
			adoptcatalogPage3Close,
			adoptcatalogPage3CloseButton
		]);
		adoptcatalogPage3.visible = false;

		// adoptcatalogPage4Art1
		const adoptcatalogPage4Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page4Art1");
		adoptcatalogPage4Art1.setOrigin(0, 0);

		// adoptcatalogPage4Buy1
		const adoptcatalogPage4Buy1 = this.add.image(492, 461, "adoptcatalog", "adoptcatalog/page4Buy1");
		adoptcatalogPage4Buy1.setOrigin(0, 0);

		// adoptcatalogPage4Buy1Button
		const adoptcatalogPage4Buy1Button = this.add.zone(492, 461, 216, 90);
		adoptcatalogPage4Buy1Button.setOrigin(0, 0);

		// adoptcatalogPage4Art2
		const adoptcatalogPage4Art2 = this.add.image(293, 100, "adoptcatalog", "adoptcatalog/page4Art2");
		adoptcatalogPage4Art2.setOrigin(0, 0);

		// adoptcatalogPage4Buy2
		const adoptcatalogPage4Buy2 = this.add.image(1051, 496, "adoptcatalog", "adoptcatalog/page4Buy2");
		adoptcatalogPage4Buy2.setOrigin(0, 0);

		// adoptcatalogPage4Buy2Button
		const adoptcatalogPage4Buy2Button = this.add.zone(1051, 496, 217, 90);
		adoptcatalogPage4Buy2Button.setOrigin(0, 0);

		// adoptcatalogPage4Art3
		const adoptcatalogPage4Art3 = this.add.image(197, 39, "adoptcatalog", "adoptcatalog/page4Art3");
		adoptcatalogPage4Art3.setOrigin(0, 0);

		// adoptcatalogPage4Previous
		const adoptcatalogPage4Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page4Previous");
		adoptcatalogPage4Previous.setOrigin(0, 0);

		// adoptcatalogPage4PreviousButton
		const adoptcatalogPage4PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage4PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage4Next
		const adoptcatalogPage4Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page4Next");
		adoptcatalogPage4Next.setOrigin(0, 0);

		// adoptcatalogPage4NextButton
		const adoptcatalogPage4NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage4NextButton.setOrigin(0, 0);

		// adoptcatalogPage4Coins
		const adoptcatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage4Close
		const adoptcatalogPage4Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page4Close");
		adoptcatalogPage4Close.setOrigin(0, 0);

		// adoptcatalogPage4CloseButton
		const adoptcatalogPage4CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage4CloseButton.setOrigin(0, 0);

		// adoptcatalogPage4
		const adoptcatalogPage4 = this.add.container(0, 0, [
			adoptcatalogPage4Art1,
			adoptcatalogPage4Buy1,
			adoptcatalogPage4Buy1Button,
			adoptcatalogPage4Art2,
			adoptcatalogPage4Buy2,
			adoptcatalogPage4Buy2Button,
			adoptcatalogPage4Art3,
			adoptcatalogPage4Previous,
			adoptcatalogPage4PreviousButton,
			adoptcatalogPage4Next,
			adoptcatalogPage4NextButton,
			adoptcatalogPage4Coins,
			adoptcatalogPage4Close,
			adoptcatalogPage4CloseButton
		]);
		adoptcatalogPage4.visible = false;

		// adoptcatalogPage5Art1
		const adoptcatalogPage5Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page5Art1");
		adoptcatalogPage5Art1.setOrigin(0, 0);

		// adoptcatalogPage5Buy1
		const adoptcatalogPage5Buy1 = this.add.image(248, 491, "adoptcatalog", "adoptcatalog/page5Buy1");
		adoptcatalogPage5Buy1.setOrigin(0, 0);

		// adoptcatalogPage5Buy1Button
		const adoptcatalogPage5Buy1Button = this.add.zone(248, 491, 216, 91);
		adoptcatalogPage5Buy1Button.setOrigin(0, 0);

		// adoptcatalogPage5Art2
		const adoptcatalogPage5Art2 = this.add.image(253, 105, "adoptcatalog", "adoptcatalog/page5Art2");
		adoptcatalogPage5Art2.setOrigin(0, 0);

		// adoptcatalogPage5Buy2
		const adoptcatalogPage5Buy2 = this.add.image(807, 483, "adoptcatalog", "adoptcatalog/page5Buy2");
		adoptcatalogPage5Buy2.setOrigin(0, 0);

		// adoptcatalogPage5Buy2Button
		const adoptcatalogPage5Buy2Button = this.add.zone(807, 483, 217, 90);
		adoptcatalogPage5Buy2Button.setOrigin(0, 0);

		// adoptcatalogPage5Art3
		const adoptcatalogPage5Art3 = this.add.image(197, 39, "adoptcatalog", "adoptcatalog/page5Art3");
		adoptcatalogPage5Art3.setOrigin(0, 0);

		// adoptcatalogPage5Previous
		const adoptcatalogPage5Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page5Previous");
		adoptcatalogPage5Previous.setOrigin(0, 0);

		// adoptcatalogPage5PreviousButton
		const adoptcatalogPage5PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage5PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage5Next
		const adoptcatalogPage5Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page5Next");
		adoptcatalogPage5Next.setOrigin(0, 0);

		// adoptcatalogPage5NextButton
		const adoptcatalogPage5NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage5NextButton.setOrigin(0, 0);

		// adoptcatalogPage5Coins
		const adoptcatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage5Close
		const adoptcatalogPage5Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page5Close");
		adoptcatalogPage5Close.setOrigin(0, 0);

		// adoptcatalogPage5CloseButton
		const adoptcatalogPage5CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage5CloseButton.setOrigin(0, 0);

		// adoptcatalogPage5
		const adoptcatalogPage5 = this.add.container(0, 0, [
			adoptcatalogPage5Art1,
			adoptcatalogPage5Buy1,
			adoptcatalogPage5Buy1Button,
			adoptcatalogPage5Art2,
			adoptcatalogPage5Buy2,
			adoptcatalogPage5Buy2Button,
			adoptcatalogPage5Art3,
			adoptcatalogPage5Previous,
			adoptcatalogPage5PreviousButton,
			adoptcatalogPage5Next,
			adoptcatalogPage5NextButton,
			adoptcatalogPage5Coins,
			adoptcatalogPage5Close,
			adoptcatalogPage5CloseButton
		]);
		adoptcatalogPage5.visible = false;

		// adoptcatalogPage6Art1
		const adoptcatalogPage6Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page6Art1");
		adoptcatalogPage6Art1.setOrigin(0, 0);

		// adoptcatalogPage6Buy1
		const adoptcatalogPage6Buy1 = this.add.image(1061, 489, "adoptcatalog", "adoptcatalog/page6Buy1");
		adoptcatalogPage6Buy1.setOrigin(0, 0);

		// adoptcatalogPage6Buy1Button
		const adoptcatalogPage6Buy1Button = this.add.zone(1061, 489, 216, 90);
		adoptcatalogPage6Buy1Button.setOrigin(0, 0);

		// adoptcatalogPage6Buy2
		const adoptcatalogPage6Buy2 = this.add.image(481, 490, "adoptcatalog", "adoptcatalog/page6Buy2");
		adoptcatalogPage6Buy2.setOrigin(0, 0);

		// adoptcatalogPage6Buy2Button
		const adoptcatalogPage6Buy2Button = this.add.zone(481, 490, 217, 90);
		adoptcatalogPage6Buy2Button.setOrigin(0, 0);

		// adoptcatalogPage6Art2
		const adoptcatalogPage6Art2 = this.add.image(201, 39, "adoptcatalog", "adoptcatalog/page6Art2");
		adoptcatalogPage6Art2.setOrigin(0, 0);

		// adoptcatalogPage6Previous
		const adoptcatalogPage6Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page6Previous");
		adoptcatalogPage6Previous.setOrigin(0, 0);

		// adoptcatalogPage6PreviousButton
		const adoptcatalogPage6PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage6PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage6Next
		const adoptcatalogPage6Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page6Next");
		adoptcatalogPage6Next.setOrigin(0, 0);

		// adoptcatalogPage6NextButton
		const adoptcatalogPage6NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage6NextButton.setOrigin(0, 0);

		// adoptcatalogPage6Coins
		const adoptcatalogPage6Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage6Close
		const adoptcatalogPage6Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page6Close");
		adoptcatalogPage6Close.setOrigin(0, 0);

		// adoptcatalogPage6CloseButton
		const adoptcatalogPage6CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage6CloseButton.setOrigin(0, 0);

		// adoptcatalogPage6
		const adoptcatalogPage6 = this.add.container(0, 0, [
			adoptcatalogPage6Art1,
			adoptcatalogPage6Buy1,
			adoptcatalogPage6Buy1Button,
			adoptcatalogPage6Buy2,
			adoptcatalogPage6Buy2Button,
			adoptcatalogPage6Art2,
			adoptcatalogPage6Previous,
			adoptcatalogPage6PreviousButton,
			adoptcatalogPage6Next,
			adoptcatalogPage6NextButton,
			adoptcatalogPage6Coins,
			adoptcatalogPage6Close,
			adoptcatalogPage6CloseButton
		]);
		adoptcatalogPage6.visible = false;

		// adoptcatalogPage7Art1
		const adoptcatalogPage7Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page7Art1");
		adoptcatalogPage7Art1.setOrigin(0, 0);

		// adoptcatalogPage7Buy1
		const adoptcatalogPage7Buy1 = this.add.image(257, 470, "adoptcatalog", "adoptcatalog/page7Buy1");
		adoptcatalogPage7Buy1.setOrigin(0, 0);

		// adoptcatalogPage7Buy1Button
		const adoptcatalogPage7Buy1Button = this.add.zone(257, 470, 216, 90);
		adoptcatalogPage7Buy1Button.setOrigin(0, 0);

		// adoptcatalogPage7Art2
		const adoptcatalogPage7Art2 = this.add.image(192, 93, "adoptcatalog", "adoptcatalog/page7Art2");
		adoptcatalogPage7Art2.setOrigin(0, 0);

		// adoptcatalogPage7Buy2
		const adoptcatalogPage7Buy2 = this.add.image(805, 499, "adoptcatalog", "adoptcatalog/page7Buy2");
		adoptcatalogPage7Buy2.setOrigin(0, 0);

		// adoptcatalogPage7Buy2Button
		const adoptcatalogPage7Buy2Button = this.add.zone(805, 499, 217, 90);
		adoptcatalogPage7Buy2Button.setOrigin(0, 0);

		// adoptcatalogPage7Art3
		const adoptcatalogPage7Art3 = this.add.image(531, 39, "adoptcatalog", "adoptcatalog/page7Art3");
		adoptcatalogPage7Art3.setOrigin(0, 0);

		// adoptcatalogPage7Previous
		const adoptcatalogPage7Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page7Previous");
		adoptcatalogPage7Previous.setOrigin(0, 0);

		// adoptcatalogPage7PreviousButton
		const adoptcatalogPage7PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage7PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage7Next
		const adoptcatalogPage7Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page7Next");
		adoptcatalogPage7Next.setOrigin(0, 0);

		// adoptcatalogPage7NextButton
		const adoptcatalogPage7NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage7NextButton.setOrigin(0, 0);

		// adoptcatalogPage7Coins
		const adoptcatalogPage7Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage7Close
		const adoptcatalogPage7Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page7Close");
		adoptcatalogPage7Close.setOrigin(0, 0);

		// adoptcatalogPage7CloseButton
		const adoptcatalogPage7CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage7CloseButton.setOrigin(0, 0);

		// adoptcatalogPage7
		const adoptcatalogPage7 = this.add.container(0, 0, [
			adoptcatalogPage7Art1,
			adoptcatalogPage7Buy1,
			adoptcatalogPage7Buy1Button,
			adoptcatalogPage7Art2,
			adoptcatalogPage7Buy2,
			adoptcatalogPage7Buy2Button,
			adoptcatalogPage7Art3,
			adoptcatalogPage7Previous,
			adoptcatalogPage7PreviousButton,
			adoptcatalogPage7Next,
			adoptcatalogPage7NextButton,
			adoptcatalogPage7Coins,
			adoptcatalogPage7Close,
			adoptcatalogPage7CloseButton
		]);
		adoptcatalogPage7.visible = false;

		// adoptcatalogPage8Art1
		const adoptcatalogPage8Art1 = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page8Art1");
		adoptcatalogPage8Art1.setOrigin(0, 0);

		// adoptcatalogPage8Art2
		const adoptcatalogPage8Art2 = this.add.image(263, 200, "adoptcatalog", "adoptcatalog/page8Art2");
		adoptcatalogPage8Art2.setOrigin(0, 0);

		// adoptcatalogPage8Button1
		const adoptcatalogPage8Button1 = this.add.image(935, 252, "adoptcatalog", "adoptcatalog/page8Button1");
		adoptcatalogPage8Button1.setOrigin(0, 0);

		// adoptcatalogPage8Button1Button
		const adoptcatalogPage8Button1Button = this.add.zone(935, 252, 114, 114);
		adoptcatalogPage8Button1Button.setOrigin(0, 0);

		// adoptcatalogPage8Art3
		const adoptcatalogPage8Art3 = this.add.image(1181, 255, "adoptcatalog", "adoptcatalog/page8Art3");
		adoptcatalogPage8Art3.setOrigin(0, 0);

		// adoptcatalogPage8Button2
		const adoptcatalogPage8Button2 = this.add.image(1052, 252, "adoptcatalog", "adoptcatalog/page8Button2");
		adoptcatalogPage8Button2.setOrigin(0, 0);

		// adoptcatalogPage8Button2Button
		const adoptcatalogPage8Button2Button = this.add.zone(1052, 252, 113, 114);
		adoptcatalogPage8Button2Button.setOrigin(0, 0);

		// adoptcatalogPage8Button3
		const adoptcatalogPage8Button3 = this.add.image(935, 369, "adoptcatalog", "adoptcatalog/page8Button3");
		adoptcatalogPage8Button3.setOrigin(0, 0);

		// adoptcatalogPage8Button3Button
		const adoptcatalogPage8Button3Button = this.add.zone(935, 369, 114, 113);
		adoptcatalogPage8Button3Button.setOrigin(0, 0);

		// adoptcatalogPage8Button4
		const adoptcatalogPage8Button4 = this.add.image(1052, 369, "adoptcatalog", "adoptcatalog/page8Button4");
		adoptcatalogPage8Button4.setOrigin(0, 0);

		// adoptcatalogPage8Button4Button
		const adoptcatalogPage8Button4Button = this.add.zone(1052, 369, 113, 113);
		adoptcatalogPage8Button4Button.setOrigin(0, 0);

		// adoptcatalogPage8Art4
		const adoptcatalogPage8Art4 = this.add.image(287, 252, "adoptcatalog", "adoptcatalog/page8Art4");
		adoptcatalogPage8Art4.setOrigin(0, 0);

		// adoptcatalogPage8Button5
		const adoptcatalogPage8Button5 = this.add.image(365, 702, "adoptcatalog", "adoptcatalog/page8Button5");
		adoptcatalogPage8Button5.setOrigin(0, 0);

		// adoptcatalogPage8Button5Button
		const adoptcatalogPage8Button5Button = this.add.zone(365, 702, 51, 52);
		adoptcatalogPage8Button5Button.setOrigin(0, 0);

		// adoptcatalogPage8Button6
		const adoptcatalogPage8Button6 = this.add.image(419, 702, "adoptcatalog", "adoptcatalog/page8Button6");
		adoptcatalogPage8Button6.setOrigin(0, 0);

		// adoptcatalogPage8Button6Button
		const adoptcatalogPage8Button6Button = this.add.zone(419, 702, 52, 52);
		adoptcatalogPage8Button6Button.setOrigin(0, 0);

		// adoptcatalogPage8Art5
		const adoptcatalogPage8Art5 = this.add.image(376, 711, "adoptcatalog", "adoptcatalog/page8Art5");
		adoptcatalogPage8Art5.setOrigin(0, 0);

		// adoptcatalogPage8Button7
		const adoptcatalogPage8Button7 = this.add.image(474, 702, "adoptcatalog", "adoptcatalog/page8Button7");
		adoptcatalogPage8Button7.setOrigin(0, 0);

		// adoptcatalogPage8Button7Button
		const adoptcatalogPage8Button7Button = this.add.zone(474, 702, 51, 52);
		adoptcatalogPage8Button7Button.setOrigin(0, 0);

		// adoptcatalogPage8Art6
		const adoptcatalogPage8Art6 = this.add.image(488, 714, "adoptcatalog", "adoptcatalog/page8Art6");
		adoptcatalogPage8Art6.setOrigin(0, 0);

		// adoptcatalogPage8Button8
		const adoptcatalogPage8Button8 = this.add.image(530, 702, "adoptcatalog", "adoptcatalog/page8Button8");
		adoptcatalogPage8Button8.setOrigin(0, 0);

		// adoptcatalogPage8Button8Button
		const adoptcatalogPage8Button8Button = this.add.zone(530, 702, 52, 52);
		adoptcatalogPage8Button8Button.setOrigin(0, 0);

		// adoptcatalogPage8Art7
		const adoptcatalogPage8Art7 = this.add.image(544, 713, "adoptcatalog", "adoptcatalog/page8Art7");
		adoptcatalogPage8Art7.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame1
		const adoptcatalogPage8HintClipFrame1 = this.add.container(0, 0);

		// adoptcatalogPage8HintClipFrame2Art
		const adoptcatalogPage8HintClipFrame2Art = this.add.image(540, 229, "adoptcatalog", "adoptcatalog/page8HintClipFrame2Art");
		adoptcatalogPage8HintClipFrame2Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame2
		const adoptcatalogPage8HintClipFrame2 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame2Art
		]);

		// adoptcatalogPage8HintClipFrame3Art
		const adoptcatalogPage8HintClipFrame3Art = this.add.image(533, 332, "adoptcatalog", "adoptcatalog/page8HintClipFrame3Art");
		adoptcatalogPage8HintClipFrame3Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame3
		const adoptcatalogPage8HintClipFrame3 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame3Art
		]);

		// adoptcatalogPage8HintClipFrame4Art
		const adoptcatalogPage8HintClipFrame4Art = this.add.image(401, 365, "adoptcatalog", "adoptcatalog/page8HintClipFrame4Art");
		adoptcatalogPage8HintClipFrame4Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame4
		const adoptcatalogPage8HintClipFrame4 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame4Art
		]);

		// adoptcatalogPage8HintClipFrame5Art
		const adoptcatalogPage8HintClipFrame5Art = this.add.image(221, 553, "adoptcatalog", "adoptcatalog/page8HintClipFrame5Art");
		adoptcatalogPage8HintClipFrame5Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame5
		const adoptcatalogPage8HintClipFrame5 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame5Art
		]);

		// adoptcatalogPage8HintClipFrame6Art
		const adoptcatalogPage8HintClipFrame6Art = this.add.image(245, 602, "adoptcatalog", "adoptcatalog/page8HintClipFrame6Art");
		adoptcatalogPage8HintClipFrame6Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame6
		const adoptcatalogPage8HintClipFrame6 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame6Art
		]);

		// adoptcatalogPage8HintClipFrame7Art
		const adoptcatalogPage8HintClipFrame7Art = this.add.image(373, 556, "adoptcatalog", "adoptcatalog/page8HintClipFrame7Art");
		adoptcatalogPage8HintClipFrame7Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame7
		const adoptcatalogPage8HintClipFrame7 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame7Art
		]);

		// adoptcatalogPage8HintClipFrame8Art
		const adoptcatalogPage8HintClipFrame8Art = this.add.image(397, 600, "adoptcatalog", "adoptcatalog/page8HintClipFrame8Art");
		adoptcatalogPage8HintClipFrame8Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame8
		const adoptcatalogPage8HintClipFrame8 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame8Art
		]);

		// adoptcatalogPage8HintClipFrame9Art
		const adoptcatalogPage8HintClipFrame9Art = this.add.image(782, 324, "adoptcatalog", "adoptcatalog/page8HintClipFrame9Art");
		adoptcatalogPage8HintClipFrame9Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame9
		const adoptcatalogPage8HintClipFrame9 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame9Art
		]);

		// adoptcatalogPage8HintClipFrame10Art
		const adoptcatalogPage8HintClipFrame10Art = this.add.image(922, 335, "adoptcatalog", "adoptcatalog/page8HintClipFrame10Art");
		adoptcatalogPage8HintClipFrame10Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame10
		const adoptcatalogPage8HintClipFrame10 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame10Art
		]);

		// adoptcatalogPage8HintClipFrame11Art
		const adoptcatalogPage8HintClipFrame11Art = this.add.image(799, 449, "adoptcatalog", "adoptcatalog/page8HintClipFrame11Art");
		adoptcatalogPage8HintClipFrame11Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame11
		const adoptcatalogPage8HintClipFrame11 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame11Art
		]);

		// adoptcatalogPage8HintClipFrame12Art
		const adoptcatalogPage8HintClipFrame12Art = this.add.image(913, 453, "adoptcatalog", "adoptcatalog/page8HintClipFrame12Art");
		adoptcatalogPage8HintClipFrame12Art.setOrigin(0, 0);

		// adoptcatalogPage8HintClipFrame12
		const adoptcatalogPage8HintClipFrame12 = this.add.container(0, 0, [
			adoptcatalogPage8HintClipFrame12Art
		]);

		// adoptcatalogPage8Button9Button
		const adoptcatalogPage8Button9Button = this.add.zone(367, 262, 210, 40);
		adoptcatalogPage8Button9Button.setOrigin(0, 0);

		// adoptcatalogPage8Button10Button
		const adoptcatalogPage8Button10Button = this.add.zone(367, 338, 216, 190);
		adoptcatalogPage8Button10Button.setOrigin(0, 0);

		// adoptcatalogPage8Button11Button
		const adoptcatalogPage8Button11Button = this.add.zone(304, 540, 345, 128);
		adoptcatalogPage8Button11Button.setOrigin(0, 0);

		// adoptcatalogPage8Previous
		const adoptcatalogPage8Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page8Previous");
		adoptcatalogPage8Previous.setOrigin(0, 0);

		// adoptcatalogPage8PreviousButton
		const adoptcatalogPage8PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage8PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage8Next
		const adoptcatalogPage8Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page8Next");
		adoptcatalogPage8Next.setOrigin(0, 0);

		// adoptcatalogPage8NextButton
		const adoptcatalogPage8NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage8NextButton.setOrigin(0, 0);

		// adoptcatalogPage8Coins
		const adoptcatalogPage8Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage8Close
		const adoptcatalogPage8Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page8Close");
		adoptcatalogPage8Close.setOrigin(0, 0);

		// adoptcatalogPage8CloseButton
		const adoptcatalogPage8CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage8CloseButton.setOrigin(0, 0);

		// adoptcatalogPage8
		const adoptcatalogPage8 = this.add.container(0, 0, [
			adoptcatalogPage8Art1,
			adoptcatalogPage8Art2,
			adoptcatalogPage8Button1,
			adoptcatalogPage8Button1Button,
			adoptcatalogPage8Art3,
			adoptcatalogPage8Button2,
			adoptcatalogPage8Button2Button,
			adoptcatalogPage8Button3,
			adoptcatalogPage8Button3Button,
			adoptcatalogPage8Button4,
			adoptcatalogPage8Button4Button,
			adoptcatalogPage8Art4,
			adoptcatalogPage8Button5,
			adoptcatalogPage8Button5Button,
			adoptcatalogPage8Button6,
			adoptcatalogPage8Button6Button,
			adoptcatalogPage8Art5,
			adoptcatalogPage8Button7,
			adoptcatalogPage8Button7Button,
			adoptcatalogPage8Art6,
			adoptcatalogPage8Button8,
			adoptcatalogPage8Button8Button,
			adoptcatalogPage8Art7,
			adoptcatalogPage8HintClipFrame1,
			adoptcatalogPage8HintClipFrame2,
			adoptcatalogPage8HintClipFrame3,
			adoptcatalogPage8HintClipFrame4,
			adoptcatalogPage8HintClipFrame5,
			adoptcatalogPage8HintClipFrame6,
			adoptcatalogPage8HintClipFrame7,
			adoptcatalogPage8HintClipFrame8,
			adoptcatalogPage8HintClipFrame9,
			adoptcatalogPage8HintClipFrame10,
			adoptcatalogPage8HintClipFrame11,
			adoptcatalogPage8HintClipFrame12,
			adoptcatalogPage8Button9Button,
			adoptcatalogPage8Button10Button,
			adoptcatalogPage8Button11Button,
			adoptcatalogPage8Previous,
			adoptcatalogPage8PreviousButton,
			adoptcatalogPage8Next,
			adoptcatalogPage8NextButton,
			adoptcatalogPage8Coins,
			adoptcatalogPage8Close,
			adoptcatalogPage8CloseButton
		]);
		adoptcatalogPage8.visible = false;

		// adoptcatalogPage9Art
		const adoptcatalogPage9Art = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page9Art");
		adoptcatalogPage9Art.setOrigin(0, 0);

		// adoptcatalogPage9Previous
		const adoptcatalogPage9Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page9Previous");
		adoptcatalogPage9Previous.setOrigin(0, 0);

		// adoptcatalogPage9PreviousButton
		const adoptcatalogPage9PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage9PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage9Next
		const adoptcatalogPage9Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page9Next");
		adoptcatalogPage9Next.setOrigin(0, 0);

		// adoptcatalogPage9NextButton
		const adoptcatalogPage9NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage9NextButton.setOrigin(0, 0);

		// adoptcatalogPage9Coins
		const adoptcatalogPage9Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage9Close
		const adoptcatalogPage9Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page9Close");
		adoptcatalogPage9Close.setOrigin(0, 0);

		// adoptcatalogPage9CloseButton
		const adoptcatalogPage9CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage9CloseButton.setOrigin(0, 0);

		// adoptcatalogPage9
		const adoptcatalogPage9 = this.add.container(0, 0, [
			adoptcatalogPage9Art,
			adoptcatalogPage9Previous,
			adoptcatalogPage9PreviousButton,
			adoptcatalogPage9Next,
			adoptcatalogPage9NextButton,
			adoptcatalogPage9Coins,
			adoptcatalogPage9Close,
			adoptcatalogPage9CloseButton
		]);
		adoptcatalogPage9.visible = false;

		// adoptcatalogPage10Art
		const adoptcatalogPage10Art = this.add.image(178, 36, "adoptcatalog", "adoptcatalog/page10Art");
		adoptcatalogPage10Art.setOrigin(0, 0);

		// adoptcatalogPage10Previous
		const adoptcatalogPage10Previous = this.add.image(190, 590, "adoptcatalog", "adoptcatalog/page10Previous");
		adoptcatalogPage10Previous.setOrigin(0, 0);

		// adoptcatalogPage10PreviousButton
		const adoptcatalogPage10PreviousButton = this.add.zone(192, 592, 129, 220);
		adoptcatalogPage10PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage10Next
		const adoptcatalogPage10Next = this.add.image(1224, 590, "adoptcatalog", "adoptcatalog/page10Next");
		adoptcatalogPage10Next.setOrigin(0, 0);

		// adoptcatalogPage10NextButton
		const adoptcatalogPage10NextButton = this.add.zone(1201, 592, 129, 220);
		adoptcatalogPage10NextButton.setOrigin(0, 0);

		// adoptcatalogPage10Coins
		const adoptcatalogPage10Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage10Close
		const adoptcatalogPage10Close = this.add.image(1223, 41, "adoptcatalog", "adoptcatalog/page10Close");
		adoptcatalogPage10Close.setOrigin(0, 0);

		// adoptcatalogPage10CloseButton
		const adoptcatalogPage10CloseButton = this.add.zone(1203, 42, 127, 220);
		adoptcatalogPage10CloseButton.setOrigin(0, 0);

		// adoptcatalogPage10
		const adoptcatalogPage10 = this.add.container(0, 0, [
			adoptcatalogPage10Art,
			adoptcatalogPage10Previous,
			adoptcatalogPage10PreviousButton,
			adoptcatalogPage10Next,
			adoptcatalogPage10NextButton,
			adoptcatalogPage10Coins,
			adoptcatalogPage10Close,
			adoptcatalogPage10CloseButton
		]);
		adoptcatalogPage10.visible = false;

		// adoptcatalogPage11Art1
		const adoptcatalogPage11Art1 = this.add.image(479, 34, "adoptcatalog", "adoptcatalog/page11Art1");
		adoptcatalogPage11Art1.setOrigin(0, 0);

		// adoptcatalogPage11Previous
		const adoptcatalogPage11Previous = this.add.image(490, 588, "adoptcatalog", "adoptcatalog/page11Previous");
		adoptcatalogPage11Previous.setOrigin(0, 0);

		// adoptcatalogPage11PreviousButton
		const adoptcatalogPage11PreviousButton = this.add.zone(492, 590, 129, 220);
		adoptcatalogPage11PreviousButton.setOrigin(0, 0);

		// adoptcatalogPage11Art2
		const adoptcatalogPage11Art2 = this.add.image(1048, 822, "adoptcatalog", "adoptcatalog/page11Art2");
		adoptcatalogPage11Art2.setOrigin(0, 0);

		// adoptcatalogPage11Coins
		const adoptcatalogPage11Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// adoptcatalogPage11Close
		const adoptcatalogPage11Close = this.add.image(492, 39, "adoptcatalog", "adoptcatalog/page11Close");
		adoptcatalogPage11Close.setOrigin(0, 0);

		// adoptcatalogPage11CloseButton
		const adoptcatalogPage11CloseButton = this.add.zone(494, 40, 127, 220);
		adoptcatalogPage11CloseButton.setOrigin(0, 0);

		// adoptcatalogPage11
		const adoptcatalogPage11 = this.add.container(0, 0, [
			adoptcatalogPage11Art1,
			adoptcatalogPage11Previous,
			adoptcatalogPage11PreviousButton,
			adoptcatalogPage11Art2,
			adoptcatalogPage11Coins,
			adoptcatalogPage11Close,
			adoptcatalogPage11CloseButton
		]);
		adoptcatalogPage11.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			adoptcatalogPage1,
			adoptcatalogPage2,
			adoptcatalogPage3,
			adoptcatalogPage4,
			adoptcatalogPage5,
			adoptcatalogPage6,
			adoptcatalogPage7,
			adoptcatalogPage8,
			adoptcatalogPage9,
			adoptcatalogPage10,
			adoptcatalogPage11
		];
		this.catalogClips = {
			page8HintClip: createCatalogClip(7, [adoptcatalogPage8HintClipFrame1, adoptcatalogPage8HintClipFrame2, adoptcatalogPage8HintClipFrame3, adoptcatalogPage8HintClipFrame4, adoptcatalogPage8HintClipFrame5, adoptcatalogPage8HintClipFrame6, adoptcatalogPage8HintClipFrame7, adoptcatalogPage8HintClipFrame8, adoptcatalogPage8HintClipFrame9, adoptcatalogPage8HintClipFrame10, adoptcatalogPage8HintClipFrame11, adoptcatalogPage8HintClipFrame12])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, adoptcatalogPage11CloseButton, "adoptcatalog/page11CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage11PreviousButton, "adoptcatalog/page11PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage10CloseButton, "adoptcatalog/page10CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage10NextButton, "adoptcatalog/page10NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage10PreviousButton, "adoptcatalog/page10PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage9CloseButton, "adoptcatalog/page9CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage9NextButton, "adoptcatalog/page9NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage9PreviousButton, "adoptcatalog/page9PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage8CloseButton, "adoptcatalog/page8CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage8NextButton, "adoptcatalog/page8NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage8PreviousButton, "adoptcatalog/page8PreviousHit", 4);
		adoptcatalogPage8Button11Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage8Button10Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage8Button9Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, adoptcatalogPage8Button8Button, "adoptcatalog/page8Button8Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage8Button7Button, "adoptcatalog/page8Button7Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage8Button6Button, "adoptcatalog/page8Button6Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage8Button5Button, "adoptcatalog/page8Button5Hit", 4);
		adoptcatalogPage8Button4Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage8Button3Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage8Button2Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage8Button1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, adoptcatalogPage7CloseButton, "adoptcatalog/page7CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage7NextButton, "adoptcatalog/page7NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage7PreviousButton, "adoptcatalog/page7PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage7Buy2Button, "adoptcatalog/page7Buy2Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage7Buy1Button, "adoptcatalog/page7Buy1Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage6CloseButton, "adoptcatalog/page6CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage6NextButton, "adoptcatalog/page6NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage6PreviousButton, "adoptcatalog/page6PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage6Buy2Button, "adoptcatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage6Buy1Button, "adoptcatalog/page6Buy1Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage5CloseButton, "adoptcatalog/page5CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage5NextButton, "adoptcatalog/page5NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage5PreviousButton, "adoptcatalog/page5PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage5Buy2Button, "adoptcatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage5Buy1Button, "adoptcatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage4CloseButton, "adoptcatalog/page4CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage4NextButton, "adoptcatalog/page4NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage4PreviousButton, "adoptcatalog/page4PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage4Buy2Button, "adoptcatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage4Buy1Button, "adoptcatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage3CloseButton, "adoptcatalog/page3CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage3NextButton, "adoptcatalog/page3NextHit", 4);
		setCatalogHitArea(this, adoptcatalogPage3PreviousButton, "adoptcatalog/page3PreviousHit", 4);
		setCatalogHitArea(this, adoptcatalogPage3Buy2Button, "adoptcatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage3Buy1Button, "adoptcatalog/page3Buy1Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage2CloseButton, "adoptcatalog/page2CloseHit", 4);
		setCatalogHitArea(this, adoptcatalogPage2Next2Button, "adoptcatalog/page2Next2Hit", 4);
		setCatalogHitArea(this, adoptcatalogPage2PreviousButton, "adoptcatalog/page2PreviousHit", 4);
		adoptcatalogPage2ToPage8Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage2ToPage9Button.setInteractive({ useHandCursor: true });
		adoptcatalogPage2Next1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, adoptcatalogPage1CloseButton, "adoptcatalog/page1CloseHit", 4);
		adoptcatalogPage1NextButton.setInteractive({ useHandCursor: true });
		adoptcatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(adoptcatalogPage1NextButton, adoptcatalogPage1Next, "adoptcatalog/page1Next");

		adoptcatalogPage1NextButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(adoptcatalogPage1CloseButton, adoptcatalogPage1Close, "adoptcatalog/page1Close");

		adoptcatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		adoptcatalogPage2Next1Button.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		adoptcatalogPage2ToPage9Button.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		adoptcatalogPage2ToPage8Button.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(adoptcatalogPage2PreviousButton, adoptcatalogPage2Previous, "adoptcatalog/page2Previous");

		adoptcatalogPage2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(adoptcatalogPage2Next2Button, adoptcatalogPage2Next2, "adoptcatalog/page2Next2");

		adoptcatalogPage2Next2Button.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(adoptcatalogPage2CloseButton, adoptcatalogPage2Close, "adoptcatalog/page2Close");

		adoptcatalogPage2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage3Buy1Button, adoptcatalogPage3Buy1, "adoptcatalog/page3Buy1");

		adoptcatalogPage3Buy1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage3Buy2Button, adoptcatalogPage3Buy2, "adoptcatalog/page3Buy2");

		adoptcatalogPage3Buy2Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage3PreviousButton, adoptcatalogPage3Previous, "adoptcatalog/page3Previous");

		adoptcatalogPage3PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(adoptcatalogPage3NextButton, adoptcatalogPage3Next, "adoptcatalog/page3Next");

		adoptcatalogPage3NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(adoptcatalogPage3CloseButton, adoptcatalogPage3Close, "adoptcatalog/page3Close");

		adoptcatalogPage3CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage4Buy1Button, adoptcatalogPage4Buy1, "adoptcatalog/page4Buy1");

		adoptcatalogPage4Buy1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage4Buy2Button, adoptcatalogPage4Buy2, "adoptcatalog/page4Buy2");

		adoptcatalogPage4Buy2Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage4PreviousButton, adoptcatalogPage4Previous, "adoptcatalog/page4Previous");

		adoptcatalogPage4PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(adoptcatalogPage4NextButton, adoptcatalogPage4Next, "adoptcatalog/page4Next");

		adoptcatalogPage4NextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(adoptcatalogPage4CloseButton, adoptcatalogPage4Close, "adoptcatalog/page4Close");

		adoptcatalogPage4CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage5Buy1Button, adoptcatalogPage5Buy1, "adoptcatalog/page5Buy1");

		adoptcatalogPage5Buy1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage5Buy2Button, adoptcatalogPage5Buy2, "adoptcatalog/page5Buy2");

		adoptcatalogPage5Buy2Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage5PreviousButton, adoptcatalogPage5Previous, "adoptcatalog/page5Previous");

		adoptcatalogPage5PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(adoptcatalogPage5NextButton, adoptcatalogPage5Next, "adoptcatalog/page5Next");

		adoptcatalogPage5NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(adoptcatalogPage5CloseButton, adoptcatalogPage5Close, "adoptcatalog/page5Close");

		adoptcatalogPage5CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage6Buy1Button, adoptcatalogPage6Buy1, "adoptcatalog/page6Buy1");

		adoptcatalogPage6Buy1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage6Buy2Button, adoptcatalogPage6Buy2, "adoptcatalog/page6Buy2");

		adoptcatalogPage6Buy2Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage6PreviousButton, adoptcatalogPage6Previous, "adoptcatalog/page6Previous");

		adoptcatalogPage6PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(adoptcatalogPage6NextButton, adoptcatalogPage6Next, "adoptcatalog/page6Next");

		adoptcatalogPage6NextButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(adoptcatalogPage6CloseButton, adoptcatalogPage6Close, "adoptcatalog/page6Close");

		adoptcatalogPage6CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage7Buy1Button, adoptcatalogPage7Buy1, "adoptcatalog/page7Buy1");

		adoptcatalogPage7Buy1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage7Buy2Button, adoptcatalogPage7Buy2, "adoptcatalog/page7Buy2");

		adoptcatalogPage7Buy2Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(adoptcatalogPage7PreviousButton, adoptcatalogPage7Previous, "adoptcatalog/page7Previous");

		adoptcatalogPage7PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(adoptcatalogPage7NextButton, adoptcatalogPage7Next, "adoptcatalog/page7Next");

		adoptcatalogPage7NextButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(adoptcatalogPage7CloseButton, adoptcatalogPage7Close, "adoptcatalog/page7Close");

		adoptcatalogPage7CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage8Button1Button, adoptcatalogPage8Button1, "adoptcatalog/page8Button1");

		adoptcatalogPage8Button1Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button2Button, adoptcatalogPage8Button2, "adoptcatalog/page8Button2");

		adoptcatalogPage8Button2Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button3Button, adoptcatalogPage8Button3, "adoptcatalog/page8Button3");

		adoptcatalogPage8Button3Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button4Button, adoptcatalogPage8Button4, "adoptcatalog/page8Button4");

		adoptcatalogPage8Button4Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button5Button, adoptcatalogPage8Button5, "adoptcatalog/page8Button5");

		adoptcatalogPage8Button5Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button6Button, adoptcatalogPage8Button6, "adoptcatalog/page8Button6");

		adoptcatalogPage8Button6Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button7Button, adoptcatalogPage8Button7, "adoptcatalog/page8Button7");

		adoptcatalogPage8Button7Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8Button8Button, adoptcatalogPage8Button8, "adoptcatalog/page8Button8");

		adoptcatalogPage8Button8Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		adoptcatalogPage8Button9Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		adoptcatalogPage8Button10Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		adoptcatalogPage8Button11Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.page8HintClip, 1);
		});

		addCatalogButtonStates(adoptcatalogPage8PreviousButton, adoptcatalogPage8Previous, "adoptcatalog/page8Previous");

		adoptcatalogPage8PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(adoptcatalogPage8NextButton, adoptcatalogPage8Next, "adoptcatalog/page8Next");

		adoptcatalogPage8NextButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(adoptcatalogPage8CloseButton, adoptcatalogPage8Close, "adoptcatalog/page8Close");

		adoptcatalogPage8CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage9PreviousButton, adoptcatalogPage9Previous, "adoptcatalog/page9Previous");

		adoptcatalogPage9PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(adoptcatalogPage9NextButton, adoptcatalogPage9Next, "adoptcatalog/page9Next");

		adoptcatalogPage9NextButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(adoptcatalogPage9CloseButton, adoptcatalogPage9Close, "adoptcatalog/page9Close");

		adoptcatalogPage9CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage10PreviousButton, adoptcatalogPage10Previous, "adoptcatalog/page10Previous");

		adoptcatalogPage10PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(adoptcatalogPage10NextButton, adoptcatalogPage10Next, "adoptcatalog/page10Next");

		adoptcatalogPage10NextButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		addCatalogButtonStates(adoptcatalogPage10CloseButton, adoptcatalogPage10Close, "adoptcatalog/page10Close");

		adoptcatalogPage10CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		addCatalogButtonStates(adoptcatalogPage11PreviousButton, adoptcatalogPage11Previous, "adoptcatalog/page11Previous");

		adoptcatalogPage11PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(adoptcatalogPage11CloseButton, adoptcatalogPage11Close, "adoptcatalog/page11Close");

		adoptcatalogPage11CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_ADOPT);
	}
}
