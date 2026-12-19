import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyIglooItem, createCatalogClip, goToCatalogPage, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_IGLOO } from '../../sceneNames.js';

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
			name: "CCComicrazyItalic",
			paths: ["assets/fonts/CCComicrazyItalic.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// igloocatalogBlocker
		const igloocatalogBlocker = this.add.zone(0, 0, 1520, 960);
		igloocatalogBlocker.setOrigin(0, 0);

		// igloocatalogPage1Art1
		const igloocatalogPage1Art1 = this.add.image(479, 34, "igloocatalog", "igloocatalog/page1Art1");
		igloocatalogPage1Art1.setOrigin(0, 0);

		// igloocatalogPage1Next1
		const igloocatalogPage1Next1 = this.add.image(946, 588, "igloocatalog", "igloocatalog/page1Next1Over");
		igloocatalogPage1Next1.setOrigin(0, 0);
		igloocatalogPage1Next1.visible = false;

		// igloocatalogPage1Next1Button
		const igloocatalogPage1Next1Button = this.add.zone(481, 36, 573, 788);
		igloocatalogPage1Next1Button.setOrigin(0, 0);

		// igloocatalogPage1
		const igloocatalogPage1 = this.add.container(0, 0, [
			igloocatalogPage1Art1,
			igloocatalogPage1Next1,
			igloocatalogPage1Next1Button
		]);

		// igloocatalogPage2Art1
		const igloocatalogPage2Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page2Art1");
		igloocatalogPage2Art1.setOrigin(0, 0);

		// igloocatalogPage2Buy1
		const igloocatalogPage2Buy1 = this.add.image(1111, 692, "igloocatalog", "igloocatalog/page2Buy1");
		igloocatalogPage2Buy1.setOrigin(0, 0);

		// igloocatalogPage2Buy1Button
		const igloocatalogPage2Buy1Button = this.add.zone(1111, 692, 96, 54);
		igloocatalogPage2Buy1Button.setOrigin(0, 0);

		// igloocatalogPage2Art2
		const igloocatalogPage2Art2 = this.add.image(522, 586, "igloocatalog", "igloocatalog/page2Art2");
		igloocatalogPage2Art2.setOrigin(0, 0);

		// igloocatalogPage2Buy2
		const igloocatalogPage2Buy2 = this.add.image(563, 666, "igloocatalog", "igloocatalog/page2Buy2");
		igloocatalogPage2Buy2.setOrigin(0, 0);

		// igloocatalogPage2Buy2Button
		const igloocatalogPage2Buy2Button = this.add.zone(563, 666, 95, 54);
		igloocatalogPage2Buy2Button.setOrigin(0, 0);

		// igloocatalogPage2Art3
		const igloocatalogPage2Art3 = this.add.image(498, 376, "igloocatalog", "igloocatalog/page2Art3");
		igloocatalogPage2Art3.setOrigin(0, 0);

		// igloocatalogPage2Buy3
		const igloocatalogPage2Buy3 = this.add.image(560, 457, "igloocatalog", "igloocatalog/page2Buy3");
		igloocatalogPage2Buy3.setOrigin(0, 0);

		// igloocatalogPage2Buy3Button
		const igloocatalogPage2Buy3Button = this.add.zone(560, 457, 96, 53);
		igloocatalogPage2Buy3Button.setOrigin(0, 0);

		// igloocatalogPage2Art4
		const igloocatalogPage2Art4 = this.add.image(1080, 91, "igloocatalog", "igloocatalog/page2Art4");
		igloocatalogPage2Art4.setOrigin(0, 0);

		// igloocatalogPage2Buy4
		const igloocatalogPage2Buy4 = this.add.image(1116, 165, "igloocatalog", "igloocatalog/page2Buy4");
		igloocatalogPage2Buy4.setOrigin(0, 0);

		// igloocatalogPage2Buy4Button
		const igloocatalogPage2Buy4Button = this.add.zone(1116, 165, 96, 53);
		igloocatalogPage2Buy4Button.setOrigin(0, 0);

		// igloocatalogPage2Art5
		const igloocatalogPage2Art5 = this.add.image(830, 249, "igloocatalog", "igloocatalog/page2Art5");
		igloocatalogPage2Art5.setOrigin(0, 0);

		// igloocatalogPage2Buy5
		const igloocatalogPage2Buy5 = this.add.image(1121, 352, "igloocatalog", "igloocatalog/page2Buy5");
		igloocatalogPage2Buy5.setOrigin(0, 0);

		// igloocatalogPage2Buy5Button
		const igloocatalogPage2Buy5Button = this.add.zone(1121, 352, 95, 53);
		igloocatalogPage2Buy5Button.setOrigin(0, 0);

		// igloocatalogPage2Art6
		const igloocatalogPage2Art6 = this.add.image(812, 324, "igloocatalog", "igloocatalog/page2Art6");
		igloocatalogPage2Art6.setOrigin(0, 0);

		// igloocatalogPage2Buy6
		const igloocatalogPage2Buy6 = this.add.image(1125, 514, "igloocatalog", "igloocatalog/page2Buy6");
		igloocatalogPage2Buy6.setOrigin(0, 0);

		// igloocatalogPage2Buy6Button
		const igloocatalogPage2Buy6Button = this.add.zone(1125, 514, 95, 53);
		igloocatalogPage2Buy6Button.setOrigin(0, 0);

		// igloocatalogPage2Art7
		const igloocatalogPage2Art7 = this.add.image(271, 39, "igloocatalog", "igloocatalog/page2Art7");
		igloocatalogPage2Art7.setOrigin(0, 0);

		// igloocatalogPage2Prev7
		const igloocatalogPage2Prev7 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page2Prev7");
		igloocatalogPage2Prev7.setOrigin(0, 0);

		// igloocatalogPage2Prev7Button
		const igloocatalogPage2Prev7Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage2Prev7Button.setOrigin(0, 0);

		// igloocatalogPage2Next8
		const igloocatalogPage2Next8 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page2Next8");
		igloocatalogPage2Next8.setOrigin(0, 0);

		// igloocatalogPage2Next8Button
		const igloocatalogPage2Next8Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage2Next8Button.setOrigin(0, 0);

		// igloocatalogPage2Coins
		const igloocatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage2Close9
		const igloocatalogPage2Close9 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page2Close9");
		igloocatalogPage2Close9.setOrigin(0, 0);

		// igloocatalogPage2Close9Button
		const igloocatalogPage2Close9Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage2Close9Button.setOrigin(0, 0);

		// igloocatalogPage2
		const igloocatalogPage2 = this.add.container(0, 0, [
			igloocatalogPage2Art1,
			igloocatalogPage2Buy1,
			igloocatalogPage2Buy1Button,
			igloocatalogPage2Art2,
			igloocatalogPage2Buy2,
			igloocatalogPage2Buy2Button,
			igloocatalogPage2Art3,
			igloocatalogPage2Buy3,
			igloocatalogPage2Buy3Button,
			igloocatalogPage2Art4,
			igloocatalogPage2Buy4,
			igloocatalogPage2Buy4Button,
			igloocatalogPage2Art5,
			igloocatalogPage2Buy5,
			igloocatalogPage2Buy5Button,
			igloocatalogPage2Art6,
			igloocatalogPage2Buy6,
			igloocatalogPage2Buy6Button,
			igloocatalogPage2Art7,
			igloocatalogPage2Prev7,
			igloocatalogPage2Prev7Button,
			igloocatalogPage2Next8,
			igloocatalogPage2Next8Button,
			igloocatalogPage2Coins,
			igloocatalogPage2Close9,
			igloocatalogPage2Close9Button
		]);

		igloocatalogPage2.visible = false;

		// igloocatalogPage3Art1
		const igloocatalogPage3Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page3Art1");
		igloocatalogPage3Art1.setOrigin(0, 0);

		// igloocatalogPage3Buy1
		const igloocatalogPage3Buy1 = this.add.image(532, 696, "igloocatalog", "igloocatalog/page3Buy1");
		igloocatalogPage3Buy1.setOrigin(0, 0);

		// igloocatalogPage3Buy1Button
		const igloocatalogPage3Buy1Button = this.add.zone(532, 696, 96, 54);
		igloocatalogPage3Buy1Button.setOrigin(0, 0);

		// igloocatalogPage3Art2
		const igloocatalogPage3Art2 = this.add.image(242, 444, "igloocatalog", "igloocatalog/page3Art2");
		igloocatalogPage3Art2.setOrigin(0, 0);

		// igloocatalogPage3Buy2
		const igloocatalogPage3Buy2 = this.add.image(532, 530, "igloocatalog", "igloocatalog/page3Buy2");
		igloocatalogPage3Buy2.setOrigin(0, 0);

		// igloocatalogPage3Buy2Button
		const igloocatalogPage3Buy2Button = this.add.zone(532, 530, 96, 54);
		igloocatalogPage3Buy2Button.setOrigin(0, 0);

		// igloocatalogPage3Art3
		const igloocatalogPage3Art3 = this.add.image(243, 261, "igloocatalog", "igloocatalog/page3Art3");
		igloocatalogPage3Art3.setOrigin(0, 0);

		// igloocatalogPage3Buy3
		const igloocatalogPage3Buy3 = this.add.image(522, 354, "igloocatalog", "igloocatalog/page3Buy3");
		igloocatalogPage3Buy3.setOrigin(0, 0);

		// igloocatalogPage3Buy3Button
		const igloocatalogPage3Buy3Button = this.add.zone(522, 354, 96, 54);
		igloocatalogPage3Buy3Button.setOrigin(0, 0);

		// igloocatalogPage3Art4
		const igloocatalogPage3Art4 = this.add.image(234, 98, "igloocatalog", "igloocatalog/page3Art4");
		igloocatalogPage3Art4.setOrigin(0, 0);

		// igloocatalogPage3Buy4
		const igloocatalogPage3Buy4 = this.add.image(521, 184, "igloocatalog", "igloocatalog/page3Buy4");
		igloocatalogPage3Buy4.setOrigin(0, 0);

		// igloocatalogPage3Buy4Button
		const igloocatalogPage3Buy4Button = this.add.zone(521, 184, 96, 54);
		igloocatalogPage3Buy4Button.setOrigin(0, 0);

		// igloocatalogPage3Art5
		const igloocatalogPage3Art5 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page3Art5");
		igloocatalogPage3Art5.setOrigin(0, 0);

		// igloocatalogPage3Buy5
		const igloocatalogPage3Buy5 = this.add.image(850, 664, "igloocatalog", "igloocatalog/page3Buy5");
		igloocatalogPage3Buy5.setOrigin(0, 0);

		// igloocatalogPage3Buy5Button
		const igloocatalogPage3Buy5Button = this.add.zone(850, 664, 118, 66);
		igloocatalogPage3Buy5Button.setOrigin(0, 0);

		// igloocatalogPage3Prev5
		const igloocatalogPage3Prev5 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page3Prev5");
		igloocatalogPage3Prev5.setOrigin(0, 0);

		// igloocatalogPage3Prev5Button
		const igloocatalogPage3Prev5Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage3Prev5Button.setOrigin(0, 0);

		// igloocatalogPage3Next6
		const igloocatalogPage3Next6 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page3Next6");
		igloocatalogPage3Next6.setOrigin(0, 0);

		// igloocatalogPage3Next6Button
		const igloocatalogPage3Next6Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage3Next6Button.setOrigin(0, 0);

		// igloocatalogPage3Coins
		const igloocatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage3Close7
		const igloocatalogPage3Close7 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page3Close7");
		igloocatalogPage3Close7.setOrigin(0, 0);

		// igloocatalogPage3Close7Button
		const igloocatalogPage3Close7Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage3Close7Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame1
		const igloocatalogPage3SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage3SecretClipFrame2Back1Button
		const igloocatalogPage3SecretClipFrame2Back1Button = this.add.zone(463, 200, 609, 419);
		igloocatalogPage3SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Art1
		const igloocatalogPage3SecretClipFrame2Art1 = this.add.image(460, 196, "igloocatalog", "igloocatalog/page3SecretClipFrame2Art1");
		igloocatalogPage3SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Back2
		const igloocatalogPage3SecretClipFrame2Back2 = this.add.image(963, 217, "igloocatalog", "igloocatalog/page3SecretClipFrame2Back2");
		igloocatalogPage3SecretClipFrame2Back2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Back2Button
		const igloocatalogPage3SecretClipFrame2Back2Button = this.add.zone(939, 214, 55, 36);
		igloocatalogPage3SecretClipFrame2Back2Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Art2
		const igloocatalogPage3SecretClipFrame2Art2 = this.add.image(563, 269, "igloocatalog", "igloocatalog/page3SecretClipFrame2Art2");
		igloocatalogPage3SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Buy3
		const igloocatalogPage3SecretClipFrame2Buy3 = this.add.image(544, 454, "igloocatalog", "igloocatalog/page3SecretClipFrame2Buy3");
		igloocatalogPage3SecretClipFrame2Buy3.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2Buy3Button
		const igloocatalogPage3SecretClipFrame2Buy3Button = this.add.zone(544, 454, 159, 89);
		igloocatalogPage3SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// igloocatalogPage3SecretClipFrame2
		const igloocatalogPage3SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage3SecretClipFrame2Back1Button,
			igloocatalogPage3SecretClipFrame2Art1,
			igloocatalogPage3SecretClipFrame2Back2,
			igloocatalogPage3SecretClipFrame2Back2Button,
			igloocatalogPage3SecretClipFrame2Art2,
			igloocatalogPage3SecretClipFrame2Buy3,
			igloocatalogPage3SecretClipFrame2Buy3Button
		]);

		// igloocatalogPage3Secret8Button
		const igloocatalogPage3Secret8Button = this.add.zone(1215, 83, 86, 39);
		igloocatalogPage3Secret8Button.setOrigin(0, 0);

		// igloocatalogPage3
		const igloocatalogPage3 = this.add.container(0, 0, [
			igloocatalogPage3Art1,
			igloocatalogPage3Buy1,
			igloocatalogPage3Buy1Button,
			igloocatalogPage3Art2,
			igloocatalogPage3Buy2,
			igloocatalogPage3Buy2Button,
			igloocatalogPage3Art3,
			igloocatalogPage3Buy3,
			igloocatalogPage3Buy3Button,
			igloocatalogPage3Art4,
			igloocatalogPage3Buy4,
			igloocatalogPage3Buy4Button,
			igloocatalogPage3Art5,
			igloocatalogPage3Buy5,
			igloocatalogPage3Buy5Button,
			igloocatalogPage3Prev5,
			igloocatalogPage3Prev5Button,
			igloocatalogPage3Next6,
			igloocatalogPage3Next6Button,
			igloocatalogPage3Coins,
			igloocatalogPage3Close7,
			igloocatalogPage3Close7Button,
			igloocatalogPage3SecretClipFrame1,
			igloocatalogPage3SecretClipFrame2,
			igloocatalogPage3Secret8Button
		]);

		igloocatalogPage3.visible = false;

		// igloocatalogPage4Art1
		const igloocatalogPage4Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page4Art1");
		igloocatalogPage4Art1.setOrigin(0, 0);

		// igloocatalogPage4Buy1
		const igloocatalogPage4Buy1 = this.add.image(970, 581, "igloocatalog", "igloocatalog/page4Buy1");
		igloocatalogPage4Buy1.setOrigin(0, 0);

		// igloocatalogPage4Buy1Button
		const igloocatalogPage4Buy1Button = this.add.zone(970, 581, 159, 89);
		igloocatalogPage4Buy1Button.setOrigin(0, 0);

		// igloocatalogPage4Art2
		const igloocatalogPage4Art2 = this.add.image(202, 87, "igloocatalog", "igloocatalog/page4Art2");
		igloocatalogPage4Art2.setOrigin(0, 0);

		// igloocatalogPage4Buy2
		const igloocatalogPage4Buy2 = this.add.image(394, 581, "igloocatalog", "igloocatalog/page4Buy2");
		igloocatalogPage4Buy2.setOrigin(0, 0);

		// igloocatalogPage4Buy2Button
		const igloocatalogPage4Buy2Button = this.add.zone(394, 581, 159, 89);
		igloocatalogPage4Buy2Button.setOrigin(0, 0);

		// igloocatalogPage4Art3
		const igloocatalogPage4Art3 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page4Art3");
		igloocatalogPage4Art3.setOrigin(0, 0);

		// igloocatalogPage4Prev3
		const igloocatalogPage4Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page4Prev3");
		igloocatalogPage4Prev3.setOrigin(0, 0);

		// igloocatalogPage4Prev3Button
		const igloocatalogPage4Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage4Prev3Button.setOrigin(0, 0);

		// igloocatalogPage4Next4
		const igloocatalogPage4Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page4Next4");
		igloocatalogPage4Next4.setOrigin(0, 0);

		// igloocatalogPage4Next4Button
		const igloocatalogPage4Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage4Next4Button.setOrigin(0, 0);

		// igloocatalogPage4Coins
		const igloocatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage4Close5
		const igloocatalogPage4Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page4Close5");
		igloocatalogPage4Close5.setOrigin(0, 0);

		// igloocatalogPage4Close5Button
		const igloocatalogPage4Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage4Close5Button.setOrigin(0, 0);

		// igloocatalogPage4Secret6Button
		const igloocatalogPage4Secret6Button = this.add.zone(1014, 445, 71, 71);
		igloocatalogPage4Secret6Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame1
		const igloocatalogPage4SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage4SecretClipFrame2Back1Button
		const igloocatalogPage4SecretClipFrame2Back1Button = this.add.zone(463, 194, 610, 459);
		igloocatalogPage4SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Art1
		const igloocatalogPage4SecretClipFrame2Art1 = this.add.image(460, 191, "igloocatalog", "igloocatalog/page4SecretClipFrame2Art1");
		igloocatalogPage4SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Back2
		const igloocatalogPage4SecretClipFrame2Back2 = this.add.image(1011, 208, "igloocatalog", "igloocatalog/page4SecretClipFrame2Back2");
		igloocatalogPage4SecretClipFrame2Back2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Back2Button
		const igloocatalogPage4SecretClipFrame2Back2Button = this.add.zone(987, 205, 55, 36);
		igloocatalogPage4SecretClipFrame2Back2Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Art2
		const igloocatalogPage4SecretClipFrame2Art2 = this.add.image(489, 291, "igloocatalog", "igloocatalog/page4SecretClipFrame2Art2");
		igloocatalogPage4SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Buy3
		const igloocatalogPage4SecretClipFrame2Buy3 = this.add.image(512, 520, "igloocatalog", "igloocatalog/page4SecretClipFrame2Buy3");
		igloocatalogPage4SecretClipFrame2Buy3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Buy3Button
		const igloocatalogPage4SecretClipFrame2Buy3Button = this.add.zone(512, 520, 159, 88);
		igloocatalogPage4SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2Art3
		const igloocatalogPage4SecretClipFrame2Art3 = this.add.image(643, 254, "igloocatalog", "igloocatalog/page4SecretClipFrame2Art3");
		igloocatalogPage4SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage4SecretClipFrame2
		const igloocatalogPage4SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage4SecretClipFrame2Back1Button,
			igloocatalogPage4SecretClipFrame2Art1,
			igloocatalogPage4SecretClipFrame2Back2,
			igloocatalogPage4SecretClipFrame2Back2Button,
			igloocatalogPage4SecretClipFrame2Art2,
			igloocatalogPage4SecretClipFrame2Buy3,
			igloocatalogPage4SecretClipFrame2Buy3Button,
			igloocatalogPage4SecretClipFrame2Art3
		]);

		// igloocatalogPage4Secret7Button
		const igloocatalogPage4Secret7Button = this.add.zone(385, 412, 178, 15);
		igloocatalogPage4Secret7Button.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame1
		const igloocatalogPage4Secret2ClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Back1Button
		const igloocatalogPage4Secret2ClipFrame2Back1Button = this.add.zone(463, 171, 610, 459);
		igloocatalogPage4Secret2ClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Art1
		const igloocatalogPage4Secret2ClipFrame2Art1 = this.add.image(460, 168, "igloocatalog", "igloocatalog/page4Secret2ClipFrame2Art1");
		igloocatalogPage4Secret2ClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Back2
		const igloocatalogPage4Secret2ClipFrame2Back2 = this.add.image(1007, 185, "igloocatalog", "igloocatalog/page4Secret2ClipFrame2Back2");
		igloocatalogPage4Secret2ClipFrame2Back2.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Back2Button
		const igloocatalogPage4Secret2ClipFrame2Back2Button = this.add.zone(983, 182, 55, 36);
		igloocatalogPage4Secret2ClipFrame2Back2Button.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Art2
		const igloocatalogPage4Secret2ClipFrame2Art2 = this.add.image(485, 266, "igloocatalog", "igloocatalog/page4Secret2ClipFrame2Art2");
		igloocatalogPage4Secret2ClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Buy3
		const igloocatalogPage4Secret2ClipFrame2Buy3 = this.add.image(512, 497, "igloocatalog", "igloocatalog/page4Secret2ClipFrame2Buy3");
		igloocatalogPage4Secret2ClipFrame2Buy3.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Buy3Button
		const igloocatalogPage4Secret2ClipFrame2Buy3Button = this.add.zone(512, 497, 159, 88);
		igloocatalogPage4Secret2ClipFrame2Buy3Button.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2Art3
		const igloocatalogPage4Secret2ClipFrame2Art3 = this.add.image(643, 231, "igloocatalog", "igloocatalog/page4Secret2ClipFrame2Art3");
		igloocatalogPage4Secret2ClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage4Secret2ClipFrame2
		const igloocatalogPage4Secret2ClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage4Secret2ClipFrame2Back1Button,
			igloocatalogPage4Secret2ClipFrame2Art1,
			igloocatalogPage4Secret2ClipFrame2Back2,
			igloocatalogPage4Secret2ClipFrame2Back2Button,
			igloocatalogPage4Secret2ClipFrame2Art2,
			igloocatalogPage4Secret2ClipFrame2Buy3,
			igloocatalogPage4Secret2ClipFrame2Buy3Button,
			igloocatalogPage4Secret2ClipFrame2Art3
		]);

		// igloocatalogPage4
		const igloocatalogPage4 = this.add.container(0, 0, [
			igloocatalogPage4Art1,
			igloocatalogPage4Buy1,
			igloocatalogPage4Buy1Button,
			igloocatalogPage4Art2,
			igloocatalogPage4Buy2,
			igloocatalogPage4Buy2Button,
			igloocatalogPage4Art3,
			igloocatalogPage4Prev3,
			igloocatalogPage4Prev3Button,
			igloocatalogPage4Next4,
			igloocatalogPage4Next4Button,
			igloocatalogPage4Coins,
			igloocatalogPage4Close5,
			igloocatalogPage4Close5Button,
			igloocatalogPage4Secret6Button,
			igloocatalogPage4SecretClipFrame1,
			igloocatalogPage4SecretClipFrame2,
			igloocatalogPage4Secret7Button,
			igloocatalogPage4Secret2ClipFrame1,
			igloocatalogPage4Secret2ClipFrame2
		]);

		igloocatalogPage4.visible = false;

		// igloocatalogPage5Art1
		const igloocatalogPage5Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page5Art1");
		igloocatalogPage5Art1.setOrigin(0, 0);

		// igloocatalogPage5Buy1
		const igloocatalogPage5Buy1 = this.add.image(967, 589, "igloocatalog", "igloocatalog/page5Buy1");
		igloocatalogPage5Buy1.setOrigin(0, 0);

		// igloocatalogPage5Buy1Button
		const igloocatalogPage5Buy1Button = this.add.zone(967, 589, 159, 89);
		igloocatalogPage5Buy1Button.setOrigin(0, 0);

		// igloocatalogPage5Art2
		const igloocatalogPage5Art2 = this.add.image(200, 89, "igloocatalog", "igloocatalog/page5Art2");
		igloocatalogPage5Art2.setOrigin(0, 0);

		// igloocatalogPage5Buy2
		const igloocatalogPage5Buy2 = this.add.image(391, 585, "igloocatalog", "igloocatalog/page5Buy2");
		igloocatalogPage5Buy2.setOrigin(0, 0);

		// igloocatalogPage5Buy2Button
		const igloocatalogPage5Buy2Button = this.add.zone(391, 585, 159, 89);
		igloocatalogPage5Buy2Button.setOrigin(0, 0);

		// igloocatalogPage5Art3
		const igloocatalogPage5Art3 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page5Art3");
		igloocatalogPage5Art3.setOrigin(0, 0);

		// igloocatalogPage5Prev3
		const igloocatalogPage5Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page5Prev3");
		igloocatalogPage5Prev3.setOrigin(0, 0);

		// igloocatalogPage5Prev3Button
		const igloocatalogPage5Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage5Prev3Button.setOrigin(0, 0);

		// igloocatalogPage5Next4
		const igloocatalogPage5Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page5Next4");
		igloocatalogPage5Next4.setOrigin(0, 0);

		// igloocatalogPage5Next4Button
		const igloocatalogPage5Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage5Next4Button.setOrigin(0, 0);

		// igloocatalogPage5Coins
		const igloocatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage5Close5
		const igloocatalogPage5Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page5Close5");
		igloocatalogPage5Close5.setOrigin(0, 0);

		// igloocatalogPage5Close5Button
		const igloocatalogPage5Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage5Close5Button.setOrigin(0, 0);

		// igloocatalogPage5
		const igloocatalogPage5 = this.add.container(0, 0, [
			igloocatalogPage5Art1,
			igloocatalogPage5Buy1,
			igloocatalogPage5Buy1Button,
			igloocatalogPage5Art2,
			igloocatalogPage5Buy2,
			igloocatalogPage5Buy2Button,
			igloocatalogPage5Art3,
			igloocatalogPage5Prev3,
			igloocatalogPage5Prev3Button,
			igloocatalogPage5Next4,
			igloocatalogPage5Next4Button,
			igloocatalogPage5Coins,
			igloocatalogPage5Close5,
			igloocatalogPage5Close5Button
		]);

		igloocatalogPage5.visible = false;

		// igloocatalogPage6Art1
		const igloocatalogPage6Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page6Art1");
		igloocatalogPage6Art1.setOrigin(0, 0);

		// igloocatalogPage6Buy1
		const igloocatalogPage6Buy1 = this.add.image(973, 575, "igloocatalog", "igloocatalog/page6Buy1");
		igloocatalogPage6Buy1.setOrigin(0, 0);

		// igloocatalogPage6Buy1Button
		const igloocatalogPage6Buy1Button = this.add.zone(973, 575, 159, 89);
		igloocatalogPage6Buy1Button.setOrigin(0, 0);

		// igloocatalogPage6Art2
		const igloocatalogPage6Art2 = this.add.image(198, 81, "igloocatalog", "igloocatalog/page6Art2");
		igloocatalogPage6Art2.setOrigin(0, 0);

		// igloocatalogPage6Buy2
		const igloocatalogPage6Buy2 = this.add.image(389, 577, "igloocatalog", "igloocatalog/page6Buy2");
		igloocatalogPage6Buy2.setOrigin(0, 0);

		// igloocatalogPage6Buy2Button
		const igloocatalogPage6Buy2Button = this.add.zone(389, 577, 159, 89);
		igloocatalogPage6Buy2Button.setOrigin(0, 0);

		// igloocatalogPage6Art3
		const igloocatalogPage6Art3 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page6Art3");
		igloocatalogPage6Art3.setOrigin(0, 0);

		// igloocatalogPage6Prev3
		const igloocatalogPage6Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page6Prev3");
		igloocatalogPage6Prev3.setOrigin(0, 0);

		// igloocatalogPage6Prev3Button
		const igloocatalogPage6Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage6Prev3Button.setOrigin(0, 0);

		// igloocatalogPage6Next4
		const igloocatalogPage6Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page6Next4");
		igloocatalogPage6Next4.setOrigin(0, 0);

		// igloocatalogPage6Next4Button
		const igloocatalogPage6Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage6Next4Button.setOrigin(0, 0);

		// igloocatalogPage6Coins
		const igloocatalogPage6Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage6Close5
		const igloocatalogPage6Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page6Close5");
		igloocatalogPage6Close5.setOrigin(0, 0);

		// igloocatalogPage6Close5Button
		const igloocatalogPage6Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage6Close5Button.setOrigin(0, 0);

		// igloocatalogPage6
		const igloocatalogPage6 = this.add.container(0, 0, [
			igloocatalogPage6Art1,
			igloocatalogPage6Buy1,
			igloocatalogPage6Buy1Button,
			igloocatalogPage6Art2,
			igloocatalogPage6Buy2,
			igloocatalogPage6Buy2Button,
			igloocatalogPage6Art3,
			igloocatalogPage6Prev3,
			igloocatalogPage6Prev3Button,
			igloocatalogPage6Next4,
			igloocatalogPage6Next4Button,
			igloocatalogPage6Coins,
			igloocatalogPage6Close5,
			igloocatalogPage6Close5Button
		]);

		igloocatalogPage6.visible = false;

		// igloocatalogPage7Art1
		const igloocatalogPage7Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page7Art1");
		igloocatalogPage7Art1.setOrigin(0, 0);

		// igloocatalogPage7Buy1
		const igloocatalogPage7Buy1 = this.add.image(971, 554, "igloocatalog", "igloocatalog/page7Buy1");
		igloocatalogPage7Buy1.setOrigin(0, 0);

		// igloocatalogPage7Buy1Button
		const igloocatalogPage7Buy1Button = this.add.zone(971, 554, 159, 89);
		igloocatalogPage7Buy1Button.setOrigin(0, 0);

		// igloocatalogPage7Art2
		const igloocatalogPage7Art2 = this.add.image(200, 83, "igloocatalog", "igloocatalog/page7Art2");
		igloocatalogPage7Art2.setOrigin(0, 0);

		// igloocatalogPage7Buy2
		const igloocatalogPage7Buy2 = this.add.image(389, 579, "igloocatalog", "igloocatalog/page7Buy2");
		igloocatalogPage7Buy2.setOrigin(0, 0);

		// igloocatalogPage7Buy2Button
		const igloocatalogPage7Buy2Button = this.add.zone(389, 579, 159, 89);
		igloocatalogPage7Buy2Button.setOrigin(0, 0);

		// igloocatalogPage7Art3
		const igloocatalogPage7Art3 = this.add.image(260, 39, "igloocatalog", "igloocatalog/page7Art3");
		igloocatalogPage7Art3.setOrigin(0, 0);

		// igloocatalogPage7Prev3
		const igloocatalogPage7Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page7Prev3");
		igloocatalogPage7Prev3.setOrigin(0, 0);

		// igloocatalogPage7Prev3Button
		const igloocatalogPage7Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage7Prev3Button.setOrigin(0, 0);

		// igloocatalogPage7Next4
		const igloocatalogPage7Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page7Next4");
		igloocatalogPage7Next4.setOrigin(0, 0);

		// igloocatalogPage7Next4Button
		const igloocatalogPage7Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage7Next4Button.setOrigin(0, 0);

		// igloocatalogPage7Coins
		const igloocatalogPage7Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage7Close5
		const igloocatalogPage7Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page7Close5");
		igloocatalogPage7Close5.setOrigin(0, 0);

		// igloocatalogPage7Close5Button
		const igloocatalogPage7Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage7Close5Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame1
		const igloocatalogPage7SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage7SecretClipFrame2Back1Button
		const igloocatalogPage7SecretClipFrame2Back1Button = this.add.zone(464, 196, 609, 459);
		igloocatalogPage7SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Art1
		const igloocatalogPage7SecretClipFrame2Art1 = this.add.image(461, 193, "igloocatalog", "igloocatalog/page7SecretClipFrame2Art1");
		igloocatalogPage7SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Back2
		const igloocatalogPage7SecretClipFrame2Back2 = this.add.image(1013, 207, "igloocatalog", "igloocatalog/page7SecretClipFrame2Back2");
		igloocatalogPage7SecretClipFrame2Back2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Back2Button
		const igloocatalogPage7SecretClipFrame2Back2Button = this.add.zone(989, 204, 55, 36);
		igloocatalogPage7SecretClipFrame2Back2Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Art2
		const igloocatalogPage7SecretClipFrame2Art2 = this.add.image(500, 291, "igloocatalog", "igloocatalog/page7SecretClipFrame2Art2");
		igloocatalogPage7SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Buy3
		const igloocatalogPage7SecretClipFrame2Buy3 = this.add.image(479, 505, "igloocatalog", "igloocatalog/page7SecretClipFrame2Buy3");
		igloocatalogPage7SecretClipFrame2Buy3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Buy3Button
		const igloocatalogPage7SecretClipFrame2Buy3Button = this.add.zone(479, 505, 159, 88);
		igloocatalogPage7SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2Art3
		const igloocatalogPage7SecretClipFrame2Art3 = this.add.image(620, 235, "igloocatalog", "igloocatalog/page7SecretClipFrame2Art3");
		igloocatalogPage7SecretClipFrame2Art3.setOrigin(0, 0);

		// igloocatalogPage7SecretClipFrame2
		const igloocatalogPage7SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage7SecretClipFrame2Back1Button,
			igloocatalogPage7SecretClipFrame2Art1,
			igloocatalogPage7SecretClipFrame2Back2,
			igloocatalogPage7SecretClipFrame2Back2Button,
			igloocatalogPage7SecretClipFrame2Art2,
			igloocatalogPage7SecretClipFrame2Buy3,
			igloocatalogPage7SecretClipFrame2Buy3Button,
			igloocatalogPage7SecretClipFrame2Art3
		]);

		// igloocatalogPage7Secret6Button
		const igloocatalogPage7Secret6Button = this.add.zone(918, 129, 66, 38);
		igloocatalogPage7Secret6Button.setOrigin(0, 0);

		// igloocatalogPage7
		const igloocatalogPage7 = this.add.container(0, 0, [
			igloocatalogPage7Art1,
			igloocatalogPage7Buy1,
			igloocatalogPage7Buy1Button,
			igloocatalogPage7Art2,
			igloocatalogPage7Buy2,
			igloocatalogPage7Buy2Button,
			igloocatalogPage7Art3,
			igloocatalogPage7Prev3,
			igloocatalogPage7Prev3Button,
			igloocatalogPage7Next4,
			igloocatalogPage7Next4Button,
			igloocatalogPage7Coins,
			igloocatalogPage7Close5,
			igloocatalogPage7Close5Button,
			igloocatalogPage7SecretClipFrame1,
			igloocatalogPage7SecretClipFrame2,
			igloocatalogPage7Secret6Button
		]);

		igloocatalogPage7.visible = false;

		// igloocatalogPage8Art1
		const igloocatalogPage8Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page8Art1");
		igloocatalogPage8Art1.setOrigin(0, 0);

		// igloocatalogPage8Buy1
		const igloocatalogPage8Buy1 = this.add.image(969, 533, "igloocatalog", "igloocatalog/page8Buy1");
		igloocatalogPage8Buy1.setOrigin(0, 0);

		// igloocatalogPage8Buy1Button
		const igloocatalogPage8Buy1Button = this.add.zone(969, 533, 159, 89);
		igloocatalogPage8Buy1Button.setOrigin(0, 0);

		// igloocatalogPage8Art2
		const igloocatalogPage8Art2 = this.add.image(200, 83, "igloocatalog", "igloocatalog/page8Art2");
		igloocatalogPage8Art2.setOrigin(0, 0);

		// igloocatalogPage8Buy2
		const igloocatalogPage8Buy2 = this.add.image(395, 576, "igloocatalog", "igloocatalog/page8Buy2");
		igloocatalogPage8Buy2.setOrigin(0, 0);

		// igloocatalogPage8Buy2Button
		const igloocatalogPage8Buy2Button = this.add.zone(395, 576, 159, 89);
		igloocatalogPage8Buy2Button.setOrigin(0, 0);

		// igloocatalogPage8Art3
		const igloocatalogPage8Art3 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page8Art3");
		igloocatalogPage8Art3.setOrigin(0, 0);

		// igloocatalogPage8Prev3
		const igloocatalogPage8Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page8Prev3");
		igloocatalogPage8Prev3.setOrigin(0, 0);

		// igloocatalogPage8Prev3Button
		const igloocatalogPage8Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage8Prev3Button.setOrigin(0, 0);

		// igloocatalogPage8Next4
		const igloocatalogPage8Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page8Next4");
		igloocatalogPage8Next4.setOrigin(0, 0);

		// igloocatalogPage8Next4Button
		const igloocatalogPage8Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage8Next4Button.setOrigin(0, 0);

		// igloocatalogPage8Coins
		const igloocatalogPage8Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage8Close5
		const igloocatalogPage8Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page8Close5");
		igloocatalogPage8Close5.setOrigin(0, 0);

		// igloocatalogPage8Close5Button
		const igloocatalogPage8Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage8Close5Button.setOrigin(0, 0);

		// igloocatalogPage8
		const igloocatalogPage8 = this.add.container(0, 0, [
			igloocatalogPage8Art1,
			igloocatalogPage8Buy1,
			igloocatalogPage8Buy1Button,
			igloocatalogPage8Art2,
			igloocatalogPage8Buy2,
			igloocatalogPage8Buy2Button,
			igloocatalogPage8Art3,
			igloocatalogPage8Prev3,
			igloocatalogPage8Prev3Button,
			igloocatalogPage8Next4,
			igloocatalogPage8Next4Button,
			igloocatalogPage8Coins,
			igloocatalogPage8Close5,
			igloocatalogPage8Close5Button
		]);

		igloocatalogPage8.visible = false;

		// igloocatalogPage9Art1
		const igloocatalogPage9Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page9Art1");
		igloocatalogPage9Art1.setOrigin(0, 0);

		// igloocatalogPage9Buy1
		const igloocatalogPage9Buy1 = this.add.image(969, 533, "igloocatalog", "igloocatalog/page9Buy1");
		igloocatalogPage9Buy1.setOrigin(0, 0);

		// igloocatalogPage9Buy1Button
		const igloocatalogPage9Buy1Button = this.add.zone(969, 533, 159, 89);
		igloocatalogPage9Buy1Button.setOrigin(0, 0);

		// igloocatalogPage9Art2
		const igloocatalogPage9Art2 = this.add.image(200, 81, "igloocatalog", "igloocatalog/page9Art2");
		igloocatalogPage9Art2.setOrigin(0, 0);

		// igloocatalogPage9Buy2
		const igloocatalogPage9Buy2 = this.add.image(395, 575, "igloocatalog", "igloocatalog/page9Buy2");
		igloocatalogPage9Buy2.setOrigin(0, 0);

		// igloocatalogPage9Buy2Button
		const igloocatalogPage9Buy2Button = this.add.zone(395, 575, 159, 88);
		igloocatalogPage9Buy2Button.setOrigin(0, 0);

		// igloocatalogPage9Art3
		const igloocatalogPage9Art3 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page9Art3");
		igloocatalogPage9Art3.setOrigin(0, 0);

		// igloocatalogPage9Prev3
		const igloocatalogPage9Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page9Prev3");
		igloocatalogPage9Prev3.setOrigin(0, 0);

		// igloocatalogPage9Prev3Button
		const igloocatalogPage9Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage9Prev3Button.setOrigin(0, 0);

		// igloocatalogPage9Next4
		const igloocatalogPage9Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page9Next4");
		igloocatalogPage9Next4.setOrigin(0, 0);

		// igloocatalogPage9Next4Button
		const igloocatalogPage9Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage9Next4Button.setOrigin(0, 0);

		// igloocatalogPage9Coins
		const igloocatalogPage9Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage9Close5
		const igloocatalogPage9Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page9Close5");
		igloocatalogPage9Close5.setOrigin(0, 0);

		// igloocatalogPage9Close5Button
		const igloocatalogPage9Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage9Close5Button.setOrigin(0, 0);

		// igloocatalogPage9
		const igloocatalogPage9 = this.add.container(0, 0, [
			igloocatalogPage9Art1,
			igloocatalogPage9Buy1,
			igloocatalogPage9Buy1Button,
			igloocatalogPage9Art2,
			igloocatalogPage9Buy2,
			igloocatalogPage9Buy2Button,
			igloocatalogPage9Art3,
			igloocatalogPage9Prev3,
			igloocatalogPage9Prev3Button,
			igloocatalogPage9Next4,
			igloocatalogPage9Next4Button,
			igloocatalogPage9Coins,
			igloocatalogPage9Close5,
			igloocatalogPage9Close5Button
		]);

		igloocatalogPage9.visible = false;

		// igloocatalogPage10Art1
		const igloocatalogPage10Art1 = this.add.image(178, 36, "igloocatalog", "igloocatalog/page10Art1");
		igloocatalogPage10Art1.setOrigin(0, 0);

		// igloocatalogPage10Buy1
		const igloocatalogPage10Buy1 = this.add.image(395, 541, "igloocatalog", "igloocatalog/page10Buy1");
		igloocatalogPage10Buy1.setOrigin(0, 0);

		// igloocatalogPage10Buy1Button
		const igloocatalogPage10Buy1Button = this.add.zone(395, 541, 159, 89);
		igloocatalogPage10Buy1Button.setOrigin(0, 0);

		// igloocatalogPage10Art2
		const igloocatalogPage10Art2 = this.add.image(774, 81, "igloocatalog", "igloocatalog/page10Art2");
		igloocatalogPage10Art2.setOrigin(0, 0);

		// igloocatalogPage10Buy2
		const igloocatalogPage10Buy2 = this.add.image(969, 543, "igloocatalog", "igloocatalog/page10Buy2");
		igloocatalogPage10Buy2.setOrigin(0, 0);

		// igloocatalogPage10Buy2Button
		const igloocatalogPage10Buy2Button = this.add.zone(969, 543, 159, 89);
		igloocatalogPage10Buy2Button.setOrigin(0, 0);

		// igloocatalogPage10Art3
		const igloocatalogPage10Art3 = this.add.image(531, 39, "igloocatalog", "igloocatalog/page10Art3");
		igloocatalogPage10Art3.setOrigin(0, 0);

		// igloocatalogPage10Prev3
		const igloocatalogPage10Prev3 = this.add.image(190, 590, "igloocatalog", "igloocatalog/page10Prev3");
		igloocatalogPage10Prev3.setOrigin(0, 0);

		// igloocatalogPage10Prev3Button
		const igloocatalogPage10Prev3Button = this.add.zone(190, 590, 131, 222);
		igloocatalogPage10Prev3Button.setOrigin(0, 0);

		// igloocatalogPage10Next4
		const igloocatalogPage10Next4 = this.add.image(1224, 590, "igloocatalog", "igloocatalog/page10Next4");
		igloocatalogPage10Next4.setOrigin(0, 0);

		// igloocatalogPage10Next4Button
		const igloocatalogPage10Next4Button = this.add.zone(1201, 590, 131, 222);
		igloocatalogPage10Next4Button.setOrigin(0, 0);

		// igloocatalogPage10Coins
		const igloocatalogPage10Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage10Close5
		const igloocatalogPage10Close5 = this.add.image(1223, 41, "igloocatalog", "igloocatalog/page10Close5");
		igloocatalogPage10Close5.setOrigin(0, 0);

		// igloocatalogPage10Close5Button
		const igloocatalogPage10Close5Button = this.add.zone(1203, 41, 129, 223);
		igloocatalogPage10Close5Button.setOrigin(0, 0);

		// igloocatalogPage10Secret6Button
		const igloocatalogPage10Secret6Button = this.add.zone(292, 421, 40, 64);
		igloocatalogPage10Secret6Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame1
		const igloocatalogPage10SecretClipFrame1 = this.add.container(0, 0);

		// igloocatalogPage10SecretClipFrame2Back1Button
		const igloocatalogPage10SecretClipFrame2Back1Button = this.add.zone(463, 200, 609, 419);
		igloocatalogPage10SecretClipFrame2Back1Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Art1
		const igloocatalogPage10SecretClipFrame2Art1 = this.add.image(460, 196, "igloocatalog", "igloocatalog/page10SecretClipFrame2Art1");
		igloocatalogPage10SecretClipFrame2Art1.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Back2
		const igloocatalogPage10SecretClipFrame2Back2 = this.add.image(1009, 214, "igloocatalog", "igloocatalog/page10SecretClipFrame2Back2");
		igloocatalogPage10SecretClipFrame2Back2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Back2Button
		const igloocatalogPage10SecretClipFrame2Back2Button = this.add.zone(985, 210, 55, 37);
		igloocatalogPage10SecretClipFrame2Back2Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Art2
		const igloocatalogPage10SecretClipFrame2Art2 = this.add.image(522, 284, "igloocatalog", "igloocatalog/page10SecretClipFrame2Art2");
		igloocatalogPage10SecretClipFrame2Art2.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Buy3
		const igloocatalogPage10SecretClipFrame2Buy3 = this.add.image(496, 468, "igloocatalog", "igloocatalog/page10SecretClipFrame2Buy3");
		igloocatalogPage10SecretClipFrame2Buy3.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2Buy3Button
		const igloocatalogPage10SecretClipFrame2Buy3Button = this.add.zone(496, 468, 159, 89);
		igloocatalogPage10SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// igloocatalogPage10SecretClipFrame2
		const igloocatalogPage10SecretClipFrame2 = this.add.container(0, 0, [
			igloocatalogPage10SecretClipFrame2Back1Button,
			igloocatalogPage10SecretClipFrame2Art1,
			igloocatalogPage10SecretClipFrame2Back2,
			igloocatalogPage10SecretClipFrame2Back2Button,
			igloocatalogPage10SecretClipFrame2Art2,
			igloocatalogPage10SecretClipFrame2Buy3,
			igloocatalogPage10SecretClipFrame2Buy3Button
		]);

		// igloocatalogPage10
		const igloocatalogPage10 = this.add.container(0, 0, [
			igloocatalogPage10Art1,
			igloocatalogPage10Buy1,
			igloocatalogPage10Buy1Button,
			igloocatalogPage10Art2,
			igloocatalogPage10Buy2,
			igloocatalogPage10Buy2Button,
			igloocatalogPage10Art3,
			igloocatalogPage10Prev3,
			igloocatalogPage10Prev3Button,
			igloocatalogPage10Next4,
			igloocatalogPage10Next4Button,
			igloocatalogPage10Coins,
			igloocatalogPage10Close5,
			igloocatalogPage10Close5Button,
			igloocatalogPage10Secret6Button,
			igloocatalogPage10SecretClipFrame1,
			igloocatalogPage10SecretClipFrame2
		]);

		igloocatalogPage10.visible = false;

		// igloocatalogPage11Art1
		const igloocatalogPage11Art1 = this.add.image(479, 34, "igloocatalog", "igloocatalog/page11Art1");
		igloocatalogPage11Art1.setOrigin(0, 0);

		// igloocatalogPage11Prev1
		const igloocatalogPage11Prev1 = this.add.image(490, 588, "igloocatalog", "igloocatalog/page11Prev1");
		igloocatalogPage11Prev1.setOrigin(0, 0);

		// igloocatalogPage11Prev1Button
		const igloocatalogPage11Prev1Button = this.add.zone(490, 588, 131, 222);
		igloocatalogPage11Prev1Button.setOrigin(0, 0);

		// igloocatalogPage11Art2
		const igloocatalogPage11Art2 = this.add.image(1048, 822, "igloocatalog", "igloocatalog/page11Art2");
		igloocatalogPage11Art2.setOrigin(0, 0);

		// igloocatalogPage11Coins
		const igloocatalogPage11Coins = this.add.text(261.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// igloocatalogPage11Close2
		const igloocatalogPage11Close2 = this.add.image(492, 39, "igloocatalog", "igloocatalog/page11Close2");
		igloocatalogPage11Close2.setOrigin(0, 0);

		// igloocatalogPage11Close2Button
		const igloocatalogPage11Close2Button = this.add.zone(492, 39, 129, 223);
		igloocatalogPage11Close2Button.setOrigin(0, 0);

		// igloocatalogPage11
		const igloocatalogPage11 = this.add.container(0, 0, [
			igloocatalogPage11Art1,
			igloocatalogPage11Prev1,
			igloocatalogPage11Prev1Button,
			igloocatalogPage11Art2,
			igloocatalogPage11Coins,
			igloocatalogPage11Close2,
			igloocatalogPage11Close2Button
		]);

		igloocatalogPage11.visible = false;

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
			igloocatalogPage11
		];
		this.catalogClips = {
			page3SecretClip: createCatalogClip(2, [igloocatalogPage3SecretClipFrame1, igloocatalogPage3SecretClipFrame2]),
			page4SecretClip: createCatalogClip(3, [igloocatalogPage4SecretClipFrame1, igloocatalogPage4SecretClipFrame2]),
			page4Secret2Clip: createCatalogClip(3, [igloocatalogPage4Secret2ClipFrame1, igloocatalogPage4Secret2ClipFrame2]),
			page7SecretClip: createCatalogClip(6, [igloocatalogPage7SecretClipFrame1, igloocatalogPage7SecretClipFrame2]),
			page10SecretClip: createCatalogClip(9, [igloocatalogPage10SecretClipFrame1, igloocatalogPage10SecretClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, igloocatalogPage11Close2Button, "igloocatalog/page11Close2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage11Prev1Button, "igloocatalog/page11Prev1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame2Buy3Button, "igloocatalog/page10SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10SecretClipFrame2Back2Button, "igloocatalog/page10SecretClipFrame2Back2Hit", 4);
		igloocatalogPage10SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		igloocatalogPage10Secret6Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage10Close5Button, "igloocatalog/page10Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Next4Button, "igloocatalog/page10Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Prev3Button, "igloocatalog/page10Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy2Button, "igloocatalog/page10Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage10Buy1Button, "igloocatalog/page10Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Close5Button, "igloocatalog/page9Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Next4Button, "igloocatalog/page9Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Prev3Button, "igloocatalog/page9Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy2Button, "igloocatalog/page9Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage9Buy1Button, "igloocatalog/page9Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Close5Button, "igloocatalog/page8Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Next4Button, "igloocatalog/page8Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Prev3Button, "igloocatalog/page8Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Buy2Button, "igloocatalog/page8Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage8Buy1Button, "igloocatalog/page8Buy1Hit", 4);
		igloocatalogPage7Secret6Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame2Buy3Button, "igloocatalog/page7SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7SecretClipFrame2Back2Button, "igloocatalog/page7SecretClipFrame2Back2Hit", 4);
		igloocatalogPage7SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage7Close5Button, "igloocatalog/page7Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Next4Button, "igloocatalog/page7Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Prev3Button, "igloocatalog/page7Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy2Button, "igloocatalog/page7Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage7Buy1Button, "igloocatalog/page7Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Close5Button, "igloocatalog/page6Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Next4Button, "igloocatalog/page6Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Prev3Button, "igloocatalog/page6Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Buy2Button, "igloocatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage6Buy1Button, "igloocatalog/page6Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Close5Button, "igloocatalog/page5Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Next4Button, "igloocatalog/page5Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Prev3Button, "igloocatalog/page5Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy2Button, "igloocatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage5Buy1Button, "igloocatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Secret2ClipFrame2Buy3Button, "igloocatalog/page4Secret2ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Secret2ClipFrame2Back2Button, "igloocatalog/page4Secret2ClipFrame2Back2Hit", 4);
		igloocatalogPage4Secret2ClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		igloocatalogPage4Secret7Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame2Buy3Button, "igloocatalog/page4SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4SecretClipFrame2Back2Button, "igloocatalog/page4SecretClipFrame2Back2Hit", 4);
		igloocatalogPage4SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		igloocatalogPage4Secret6Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage4Close5Button, "igloocatalog/page4Close5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Next4Button, "igloocatalog/page4Next4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Prev3Button, "igloocatalog/page4Prev3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Buy2Button, "igloocatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage4Buy1Button, "igloocatalog/page4Buy1Hit", 4);
		igloocatalogPage3Secret8Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame2Buy3Button, "igloocatalog/page3SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3SecretClipFrame2Back2Button, "igloocatalog/page3SecretClipFrame2Back2Hit", 4);
		igloocatalogPage3SecretClipFrame2Back1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3Close7Button, "igloocatalog/page3Close7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Next6Button, "igloocatalog/page3Next6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Prev5Button, "igloocatalog/page3Prev5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Buy4Button, "igloocatalog/page3Buy4Hit", 4);
		igloocatalogPage3Buy5Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, igloocatalogPage3Buy3Button, "igloocatalog/page3Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Buy2Button, "igloocatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage3Buy1Button, "igloocatalog/page3Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Close9Button, "igloocatalog/page2Close9Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Next8Button, "igloocatalog/page2Next8Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Prev7Button, "igloocatalog/page2Prev7Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy6Button, "igloocatalog/page2Buy6Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy5Button, "igloocatalog/page2Buy5Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy4Button, "igloocatalog/page2Buy4Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy3Button, "igloocatalog/page2Buy3Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy2Button, "igloocatalog/page2Buy2Hit", 4);
		setCatalogHitArea(this, igloocatalogPage2Buy1Button, "igloocatalog/page2Buy1Hit", 4);
		setCatalogHitArea(this, igloocatalogPage1Next1Button, "igloocatalog/page1Next1Hit", 4);
		igloocatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(igloocatalogPage1Next1Button, igloocatalogPage1Next1, "igloocatalog/page1Next1");

		igloocatalogPage1Next1Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage2Buy1Button, igloocatalogPage2Buy1, "igloocatalog/page2Buy1");

		igloocatalogPage2Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 21);
		});

		addCatalogButtonStates(igloocatalogPage2Buy2Button, igloocatalogPage2Buy2, "igloocatalog/page2Buy2");

		igloocatalogPage2Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 14);
		});

		addCatalogButtonStates(igloocatalogPage2Buy3Button, igloocatalogPage2Buy3, "igloocatalog/page2Buy3");

		igloocatalogPage2Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 1);
		});

		addCatalogButtonStates(igloocatalogPage2Buy4Button, igloocatalogPage2Buy4, "igloocatalog/page2Buy4");

		igloocatalogPage2Buy4Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 9);
		});

		addCatalogButtonStates(igloocatalogPage2Buy5Button, igloocatalogPage2Buy5, "igloocatalog/page2Buy5");

		igloocatalogPage2Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 607);
		});

		addCatalogButtonStates(igloocatalogPage2Buy6Button, igloocatalogPage2Buy6, "igloocatalog/page2Buy6");

		igloocatalogPage2Buy6Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 22);
		});

		addCatalogButtonStates(igloocatalogPage2Prev7Button, igloocatalogPage2Prev7, "igloocatalog/page2Prev7");

		igloocatalogPage2Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage2Next8Button, igloocatalogPage2Next8, "igloocatalog/page2Next8");

		igloocatalogPage2Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage2Close9Button, igloocatalogPage2Close9, "igloocatalog/page2Close9");

		igloocatalogPage2Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		addCatalogButtonStates(igloocatalogPage3Buy1Button, igloocatalogPage3Buy1, "igloocatalog/page3Buy1");

		igloocatalogPage3Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 17);
		});

		addCatalogButtonStates(igloocatalogPage3Buy2Button, igloocatalogPage3Buy2, "igloocatalog/page3Buy2");

		igloocatalogPage3Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 7);
		});

		addCatalogButtonStates(igloocatalogPage3Buy3Button, igloocatalogPage3Buy3, "igloocatalog/page3Buy3");

		igloocatalogPage3Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 20);
		});

		addCatalogButtonStates(igloocatalogPage3Buy4Button, igloocatalogPage3Buy4, "igloocatalog/page3Buy4");

		igloocatalogPage3Buy4Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 4);
		});

		addCatalogButtonStates(igloocatalogPage3Buy5Button, igloocatalogPage3Buy5, "igloocatalog/page3Buy5");

		igloocatalogPage3Buy5Button.on("pointerup", () => {
			buyIglooItem("IglooFloor", 0);
		});

		addCatalogButtonStates(igloocatalogPage3Prev5Button, igloocatalogPage3Prev5, "igloocatalog/page3Prev5");

		igloocatalogPage3Prev5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage3Next6Button, igloocatalogPage3Next6, "igloocatalog/page3Next6");

		igloocatalogPage3Next6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage3Close7Button, igloocatalogPage3Close7, "igloocatalog/page3Close7");

		igloocatalogPage3Close7Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage3SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame2Back2Button, igloocatalogPage3SecretClipFrame2Back2, "igloocatalog/page3SecretClipFrame2Back2");

		igloocatalogPage3SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage3SecretClipFrame2Buy3Button, igloocatalogPage3SecretClipFrame2Buy3, "igloocatalog/page3SecretClipFrame2Buy3");

		igloocatalogPage3SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 5);
		});

		igloocatalogPage3Secret8Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page3SecretClip, 2);
		});

		addCatalogButtonStates(igloocatalogPage4Buy1Button, igloocatalogPage4Buy1, "igloocatalog/page4Buy1");

		igloocatalogPage4Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 16);
		});

		addCatalogButtonStates(igloocatalogPage4Buy2Button, igloocatalogPage4Buy2, "igloocatalog/page4Buy2");

		igloocatalogPage4Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 39);
		});

		addCatalogButtonStates(igloocatalogPage4Prev3Button, igloocatalogPage4Prev3, "igloocatalog/page4Prev3");

		igloocatalogPage4Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage4Next4Button, igloocatalogPage4Next4, "igloocatalog/page4Next4");

		igloocatalogPage4Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage4Close5Button, igloocatalogPage4Close5, "igloocatalog/page4Close5");

		igloocatalogPage4Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage4Secret6Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 2);
		});

		igloocatalogPage4SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame2Back2Button, igloocatalogPage4SecretClipFrame2Back2, "igloocatalog/page4SecretClipFrame2Back2");

		igloocatalogPage4SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4SecretClipFrame2Buy3Button, igloocatalogPage4SecretClipFrame2Buy3, "igloocatalog/page4SecretClipFrame2Buy3");

		igloocatalogPage4SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 33);
		});

		igloocatalogPage4Secret7Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4Secret2Clip, 2);
		});

		igloocatalogPage4Secret2ClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4Secret2Clip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4Secret2ClipFrame2Back2Button, igloocatalogPage4Secret2ClipFrame2Back2, "igloocatalog/page4Secret2ClipFrame2Back2");

		igloocatalogPage4Secret2ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4Secret2Clip, 1);
		});

		addCatalogButtonStates(igloocatalogPage4Secret2ClipFrame2Buy3Button, igloocatalogPage4Secret2ClipFrame2Buy3, "igloocatalog/page4Secret2ClipFrame2Buy3");

		igloocatalogPage4Secret2ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 38);
		});

		addCatalogButtonStates(igloocatalogPage5Buy1Button, igloocatalogPage5Buy1, "igloocatalog/page5Buy1");

		igloocatalogPage5Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 37);
		});

		addCatalogButtonStates(igloocatalogPage5Buy2Button, igloocatalogPage5Buy2, "igloocatalog/page5Buy2");

		igloocatalogPage5Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 22);
		});

		addCatalogButtonStates(igloocatalogPage5Prev3Button, igloocatalogPage5Prev3, "igloocatalog/page5Prev3");

		igloocatalogPage5Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage5Next4Button, igloocatalogPage5Next4, "igloocatalog/page5Next4");

		igloocatalogPage5Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage5Close5Button, igloocatalogPage5Close5, "igloocatalog/page5Close5");

		igloocatalogPage5Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		addCatalogButtonStates(igloocatalogPage6Buy1Button, igloocatalogPage6Buy1, "igloocatalog/page6Buy1");

		igloocatalogPage6Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 35);
		});

		addCatalogButtonStates(igloocatalogPage6Buy2Button, igloocatalogPage6Buy2, "igloocatalog/page6Buy2");

		igloocatalogPage6Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 36);
		});

		addCatalogButtonStates(igloocatalogPage6Prev3Button, igloocatalogPage6Prev3, "igloocatalog/page6Prev3");

		igloocatalogPage6Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage6Next4Button, igloocatalogPage6Next4, "igloocatalog/page6Next4");

		igloocatalogPage6Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage6Close5Button, igloocatalogPage6Close5, "igloocatalog/page6Close5");

		igloocatalogPage6Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		addCatalogButtonStates(igloocatalogPage7Buy1Button, igloocatalogPage7Buy1, "igloocatalog/page7Buy1");

		igloocatalogPage7Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 18);
		});

		addCatalogButtonStates(igloocatalogPage7Buy2Button, igloocatalogPage7Buy2, "igloocatalog/page7Buy2");

		igloocatalogPage7Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 25);
		});

		addCatalogButtonStates(igloocatalogPage7Prev3Button, igloocatalogPage7Prev3, "igloocatalog/page7Prev3");

		igloocatalogPage7Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage7Next4Button, igloocatalogPage7Next4, "igloocatalog/page7Next4");

		igloocatalogPage7Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage7Close5Button, igloocatalogPage7Close5, "igloocatalog/page7Close5");

		igloocatalogPage7Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage7SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame2Back2Button, igloocatalogPage7SecretClipFrame2Back2, "igloocatalog/page7SecretClipFrame2Back2");

		igloocatalogPage7SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage7SecretClipFrame2Buy3Button, igloocatalogPage7SecretClipFrame2Buy3, "igloocatalog/page7SecretClipFrame2Buy3");

		igloocatalogPage7SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 10);
		});

		igloocatalogPage7Secret6Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 2);
		});

		addCatalogButtonStates(igloocatalogPage8Buy1Button, igloocatalogPage8Buy1, "igloocatalog/page8Buy1");

		igloocatalogPage8Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 1);
		});

		addCatalogButtonStates(igloocatalogPage8Buy2Button, igloocatalogPage8Buy2, "igloocatalog/page8Buy2");

		igloocatalogPage8Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 13);
		});

		addCatalogButtonStates(igloocatalogPage8Prev3Button, igloocatalogPage8Prev3, "igloocatalog/page8Prev3");

		igloocatalogPage8Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage8Next4Button, igloocatalogPage8Next4, "igloocatalog/page8Next4");

		igloocatalogPage8Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage8Close5Button, igloocatalogPage8Close5, "igloocatalog/page8Close5");

		igloocatalogPage8Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		addCatalogButtonStates(igloocatalogPage9Buy1Button, igloocatalogPage9Buy1, "igloocatalog/page9Buy1");

		igloocatalogPage9Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 2);
		});

		addCatalogButtonStates(igloocatalogPage9Buy2Button, igloocatalogPage9Buy2, "igloocatalog/page9Buy2");

		igloocatalogPage9Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 14);
		});

		addCatalogButtonStates(igloocatalogPage9Prev3Button, igloocatalogPage9Prev3, "igloocatalog/page9Prev3");

		igloocatalogPage9Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage9Next4Button, igloocatalogPage9Next4, "igloocatalog/page9Next4");

		igloocatalogPage9Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage9Close5Button, igloocatalogPage9Close5, "igloocatalog/page9Close5");

		igloocatalogPage9Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		addCatalogButtonStates(igloocatalogPage10Buy1Button, igloocatalogPage10Buy1, "igloocatalog/page10Buy1");

		igloocatalogPage10Buy1Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 9);
		});

		addCatalogButtonStates(igloocatalogPage10Buy2Button, igloocatalogPage10Buy2, "igloocatalog/page10Buy2");

		igloocatalogPage10Buy2Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 6);
		});

		addCatalogButtonStates(igloocatalogPage10Prev3Button, igloocatalogPage10Prev3, "igloocatalog/page10Prev3");

		igloocatalogPage10Prev3Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage10Next4Button, igloocatalogPage10Next4, "igloocatalog/page10Next4");

		igloocatalogPage10Next4Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(igloocatalogPage10Close5Button, igloocatalogPage10Close5, "igloocatalog/page10Close5");

		igloocatalogPage10Close5Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});

		igloocatalogPage10Secret6Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 2);
		});

		igloocatalogPage10SecretClipFrame2Back1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame2Back2Button, igloocatalogPage10SecretClipFrame2Back2, "igloocatalog/page10SecretClipFrame2Back2");

		igloocatalogPage10SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(igloocatalogPage10SecretClipFrame2Buy3Button, igloocatalogPage10SecretClipFrame2Buy3, "igloocatalog/page10SecretClipFrame2Buy3");

		igloocatalogPage10SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("IglooUpgrade", 8);
		});

		addCatalogButtonStates(igloocatalogPage11Prev1Button, igloocatalogPage11Prev1, "igloocatalog/page11Prev1");

		igloocatalogPage11Prev1Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(igloocatalogPage11Close2Button, igloocatalogPage11Close2, "igloocatalog/page11Close2");

		igloocatalogPage11Close2Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_IGLOO);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_IGLOO);
	}
}
