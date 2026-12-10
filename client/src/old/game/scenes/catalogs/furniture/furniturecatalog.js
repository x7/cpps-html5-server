import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyIglooItem, createCatalogClip, goToCatalogPage, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea, stepCatalogClip } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_FURNITURE } from '../../sceneNames.js';

export class FurnitureCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_FURNITURE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "furniturecatalog",
			paths: ["assets/catalogs/furniture/furniturecatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "CCComicrazyItalic",
			paths: ["assets/fonts/CCComicrazyItalic.ttf"]
		});
	}

	changeBuiltItem(choice, value) {
		this.catalogVars[choice] = value;

		const { item = 0, colour = 0, symbol = 0 } = this.catalogVars;
		setCatalogClipFrame(this, this.catalogClips.page2ItembuiltClip, item * 15 + colour * 5 + symbol + 1);
	}

	buyBuiltItem() {
		const { item = 0, colour = 0, symbol = 0 } = this.catalogVars;
		buyIglooItem("Furniture", 1100 + (item * 3 + colour) * 5 + symbol);
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// furniturecatalogBlocker
		const furniturecatalogBlocker = this.add.zone(0, 0, 1520, 960);
		furniturecatalogBlocker.setOrigin(0, 0);

		// furniturecatalogPage1Art1
		const furniturecatalogPage1Art1 = this.add.image(479, 34, "furniturecatalog", "furniturecatalog/page1Art1");
		furniturecatalogPage1Art1.setOrigin(0, 0);

		// furniturecatalogPage1Next1
		const furniturecatalogPage1Next1 = this.add.image(946, 588, "furniturecatalog", "furniturecatalog/page1Next1Over");
		furniturecatalogPage1Next1.setOrigin(0, 0);
		furniturecatalogPage1Next1.visible = false;

		// furniturecatalogPage1Next1Button
		const furniturecatalogPage1Next1Button = this.add.zone(481, 36, 573, 788);
		furniturecatalogPage1Next1Button.setOrigin(0, 0);

		// furniturecatalogPage1Close2
		const furniturecatalogPage1Close2 = this.add.image(944, 39, "furniturecatalog", "furniturecatalog/page1Close2");
		furniturecatalogPage1Close2.setOrigin(0, 0);

		// furniturecatalogPage1Close2Button
		const furniturecatalogPage1Close2Button = this.add.zone(923, 39, 129, 223);
		furniturecatalogPage1Close2Button.setOrigin(0, 0);

		// furniturecatalogPage1
		const furniturecatalogPage1 = this.add.container(0, 0, [
			furniturecatalogPage1Art1,
			furniturecatalogPage1Next1,
			furniturecatalogPage1Next1Button,
			furniturecatalogPage1Close2,
			furniturecatalogPage1Close2Button
		]);

		// furniturecatalogPage2Art1
		const furniturecatalogPage2Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page2Art1");
		furniturecatalogPage2Art1.setOrigin(0, 0);

		// furniturecatalogPage2Button1
		const furniturecatalogPage2Button1 = this.add.image(422, 573, "furniturecatalog", "furniturecatalog/page2Button1");
		furniturecatalogPage2Button1.setOrigin(0, 0);

		// furniturecatalogPage2Button1Button
		const furniturecatalogPage2Button1Button = this.add.zone(422, 573, 87, 86);
		furniturecatalogPage2Button1Button.setOrigin(0, 0);

		// furniturecatalogPage2Art2
		const furniturecatalogPage2Art2 = this.add.image(249, 143, "furniturecatalog", "furniturecatalog/page2Art2");
		furniturecatalogPage2Art2.setOrigin(0, 0);

		// furniturecatalogPage2Button2
		const furniturecatalogPage2Button2 = this.add.image(428, 439, "furniturecatalog", "furniturecatalog/page2Button2");
		furniturecatalogPage2Button2.setOrigin(0, 0);

		// furniturecatalogPage2Button2Button
		const furniturecatalogPage2Button2Button = this.add.zone(428, 439, 87, 87);
		furniturecatalogPage2Button2Button.setOrigin(0, 0);

		// furniturecatalogPage2Button3
		const furniturecatalogPage2Button3 = this.add.image(340, 436, "furniturecatalog", "furniturecatalog/page2Button3");
		furniturecatalogPage2Button3.setOrigin(0, 0);

		// furniturecatalogPage2Button3Button
		const furniturecatalogPage2Button3Button = this.add.zone(340, 436, 87, 87);
		furniturecatalogPage2Button3Button.setOrigin(0, 0);

		// furniturecatalogPage2Button4
		const furniturecatalogPage2Button4 = this.add.image(245, 566, "furniturecatalog", "furniturecatalog/page2Button4");
		furniturecatalogPage2Button4.setOrigin(0, 0);

		// furniturecatalogPage2Button4Button
		const furniturecatalogPage2Button4Button = this.add.zone(245, 566, 87, 87);
		furniturecatalogPage2Button4Button.setOrigin(0, 0);

		// furniturecatalogPage2Button5
		const furniturecatalogPage2Button5 = this.add.image(333, 569, "furniturecatalog", "furniturecatalog/page2Button5");
		furniturecatalogPage2Button5.setOrigin(0, 0);

		// furniturecatalogPage2Button5Button
		const furniturecatalogPage2Button5Button = this.add.zone(333, 569, 87, 87);
		furniturecatalogPage2Button5Button.setOrigin(0, 0);

		// furniturecatalogPage2Button6
		const furniturecatalogPage2Button6 = this.add.image(511, 576, "furniturecatalog", "furniturecatalog/page2Button6");
		furniturecatalogPage2Button6.setOrigin(0, 0);

		// furniturecatalogPage2Button6Button
		const furniturecatalogPage2Button6Button = this.add.zone(511, 576, 87, 87);
		furniturecatalogPage2Button6Button.setOrigin(0, 0);

		// furniturecatalogPage2Button7
		const furniturecatalogPage2Button7 = this.add.image(599, 579, "furniturecatalog", "furniturecatalog/page2Button7");
		furniturecatalogPage2Button7.setOrigin(0, 0);

		// furniturecatalogPage2Button7Button
		const furniturecatalogPage2Button7Button = this.add.zone(599, 579, 87, 87);
		furniturecatalogPage2Button7Button.setOrigin(0, 0);

		// furniturecatalogPage2Button8
		const furniturecatalogPage2Button8 = this.add.image(518, 442, "furniturecatalog", "furniturecatalog/page2Button8");
		furniturecatalogPage2Button8.setOrigin(0, 0);

		// furniturecatalogPage2Button8Button
		const furniturecatalogPage2Button8Button = this.add.zone(518, 442, 87, 87);
		furniturecatalogPage2Button8Button.setOrigin(0, 0);

		// furniturecatalogPage2Button9
		const furniturecatalogPage2Button9 = this.add.image(271, 281, "furniturecatalog", "furniturecatalog/page2Button9");
		furniturecatalogPage2Button9.setOrigin(0, 0);

		// furniturecatalogPage2Button9Button
		const furniturecatalogPage2Button9Button = this.add.zone(271, 281, 122, 84);
		furniturecatalogPage2Button9Button.setOrigin(0, 0);

		// furniturecatalogPage2Button10
		const furniturecatalogPage2Button10 = this.add.image(401, 286, "furniturecatalog", "furniturecatalog/page2Button10");
		furniturecatalogPage2Button10.setOrigin(0, 0);

		// furniturecatalogPage2Button10Button
		const furniturecatalogPage2Button10Button = this.add.zone(401, 286, 171, 94);
		furniturecatalogPage2Button10Button.setOrigin(0, 0);

		// furniturecatalogPage2Button11
		const furniturecatalogPage2Button11 = this.add.image(581, 291, "furniturecatalog", "furniturecatalog/page2Button11");
		furniturecatalogPage2Button11.setOrigin(0, 0);

		// furniturecatalogPage2Button11Button
		const furniturecatalogPage2Button11Button = this.add.zone(581, 291, 134, 104);
		furniturecatalogPage2Button11Button.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame1Art1
		const furniturecatalogPage2ItembuiltClipFrame1Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame1Art1");
		furniturecatalogPage2ItembuiltClipFrame1Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame1
		const furniturecatalogPage2ItembuiltClipFrame1 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame1Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame2Art1
		const furniturecatalogPage2ItembuiltClipFrame2Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame2Art1");
		furniturecatalogPage2ItembuiltClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame2
		const furniturecatalogPage2ItembuiltClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame2Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame3Art1
		const furniturecatalogPage2ItembuiltClipFrame3Art1 = this.add.image(849, 269, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame3Art1");
		furniturecatalogPage2ItembuiltClipFrame3Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame3
		const furniturecatalogPage2ItembuiltClipFrame3 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame3Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame4Art1
		const furniturecatalogPage2ItembuiltClipFrame4Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame4Art1");
		furniturecatalogPage2ItembuiltClipFrame4Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame4
		const furniturecatalogPage2ItembuiltClipFrame4 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame4Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame5Art1
		const furniturecatalogPage2ItembuiltClipFrame5Art1 = this.add.image(848, 269, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame5Art1");
		furniturecatalogPage2ItembuiltClipFrame5Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame5
		const furniturecatalogPage2ItembuiltClipFrame5 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame5Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame6Art1
		const furniturecatalogPage2ItembuiltClipFrame6Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame6Art1");
		furniturecatalogPage2ItembuiltClipFrame6Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame6
		const furniturecatalogPage2ItembuiltClipFrame6 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame6Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame7Art1
		const furniturecatalogPage2ItembuiltClipFrame7Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame7Art1");
		furniturecatalogPage2ItembuiltClipFrame7Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame7
		const furniturecatalogPage2ItembuiltClipFrame7 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame7Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame8Art1
		const furniturecatalogPage2ItembuiltClipFrame8Art1 = this.add.image(849, 269, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame8Art1");
		furniturecatalogPage2ItembuiltClipFrame8Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame8
		const furniturecatalogPage2ItembuiltClipFrame8 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame8Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame9Art1
		const furniturecatalogPage2ItembuiltClipFrame9Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame9Art1");
		furniturecatalogPage2ItembuiltClipFrame9Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame9
		const furniturecatalogPage2ItembuiltClipFrame9 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame9Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame10Art1
		const furniturecatalogPage2ItembuiltClipFrame10Art1 = this.add.image(848, 269, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame10Art1");
		furniturecatalogPage2ItembuiltClipFrame10Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame10
		const furniturecatalogPage2ItembuiltClipFrame10 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame10Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame11Art1
		const furniturecatalogPage2ItembuiltClipFrame11Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame11Art1");
		furniturecatalogPage2ItembuiltClipFrame11Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame11
		const furniturecatalogPage2ItembuiltClipFrame11 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame11Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame12Art1
		const furniturecatalogPage2ItembuiltClipFrame12Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame12Art1");
		furniturecatalogPage2ItembuiltClipFrame12Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame12
		const furniturecatalogPage2ItembuiltClipFrame12 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame12Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame13Art1
		const furniturecatalogPage2ItembuiltClipFrame13Art1 = this.add.image(849, 269, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame13Art1");
		furniturecatalogPage2ItembuiltClipFrame13Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame13
		const furniturecatalogPage2ItembuiltClipFrame13 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame13Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame14Art1
		const furniturecatalogPage2ItembuiltClipFrame14Art1 = this.add.image(848, 268, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame14Art1");
		furniturecatalogPage2ItembuiltClipFrame14Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame14
		const furniturecatalogPage2ItembuiltClipFrame14 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame14Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame15Art1
		const furniturecatalogPage2ItembuiltClipFrame15Art1 = this.add.image(848, 269, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame15Art1");
		furniturecatalogPage2ItembuiltClipFrame15Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame15
		const furniturecatalogPage2ItembuiltClipFrame15 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame15Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame16Art1
		const furniturecatalogPage2ItembuiltClipFrame16Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame16Art1");
		furniturecatalogPage2ItembuiltClipFrame16Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame16
		const furniturecatalogPage2ItembuiltClipFrame16 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame16Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame17Art1
		const furniturecatalogPage2ItembuiltClipFrame17Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame17Art1");
		furniturecatalogPage2ItembuiltClipFrame17Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame17
		const furniturecatalogPage2ItembuiltClipFrame17 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame17Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame18Art1
		const furniturecatalogPage2ItembuiltClipFrame18Art1 = this.add.image(812, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame18Art1");
		furniturecatalogPage2ItembuiltClipFrame18Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame18
		const furniturecatalogPage2ItembuiltClipFrame18 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame18Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame19Art1
		const furniturecatalogPage2ItembuiltClipFrame19Art1 = this.add.image(812, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame19Art1");
		furniturecatalogPage2ItembuiltClipFrame19Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame19
		const furniturecatalogPage2ItembuiltClipFrame19 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame19Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame20Art1
		const furniturecatalogPage2ItembuiltClipFrame20Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame20Art1");
		furniturecatalogPage2ItembuiltClipFrame20Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame20
		const furniturecatalogPage2ItembuiltClipFrame20 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame20Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame21Art1
		const furniturecatalogPage2ItembuiltClipFrame21Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame21Art1");
		furniturecatalogPage2ItembuiltClipFrame21Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame21
		const furniturecatalogPage2ItembuiltClipFrame21 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame21Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame22Art1
		const furniturecatalogPage2ItembuiltClipFrame22Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame22Art1");
		furniturecatalogPage2ItembuiltClipFrame22Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame22
		const furniturecatalogPage2ItembuiltClipFrame22 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame22Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame23Art1
		const furniturecatalogPage2ItembuiltClipFrame23Art1 = this.add.image(812, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame23Art1");
		furniturecatalogPage2ItembuiltClipFrame23Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame23
		const furniturecatalogPage2ItembuiltClipFrame23 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame23Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame24Art1
		const furniturecatalogPage2ItembuiltClipFrame24Art1 = this.add.image(812, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame24Art1");
		furniturecatalogPage2ItembuiltClipFrame24Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame24
		const furniturecatalogPage2ItembuiltClipFrame24 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame24Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame25Art1
		const furniturecatalogPage2ItembuiltClipFrame25Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame25Art1");
		furniturecatalogPage2ItembuiltClipFrame25Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame25
		const furniturecatalogPage2ItembuiltClipFrame25 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame25Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame26Art1
		const furniturecatalogPage2ItembuiltClipFrame26Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame26Art1");
		furniturecatalogPage2ItembuiltClipFrame26Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame26
		const furniturecatalogPage2ItembuiltClipFrame26 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame26Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame27Art1
		const furniturecatalogPage2ItembuiltClipFrame27Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame27Art1");
		furniturecatalogPage2ItembuiltClipFrame27Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame27
		const furniturecatalogPage2ItembuiltClipFrame27 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame27Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame28Art1
		const furniturecatalogPage2ItembuiltClipFrame28Art1 = this.add.image(812, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame28Art1");
		furniturecatalogPage2ItembuiltClipFrame28Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame28
		const furniturecatalogPage2ItembuiltClipFrame28 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame28Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame29Art1
		const furniturecatalogPage2ItembuiltClipFrame29Art1 = this.add.image(812, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame29Art1");
		furniturecatalogPage2ItembuiltClipFrame29Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame29
		const furniturecatalogPage2ItembuiltClipFrame29 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame29Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame30Art1
		const furniturecatalogPage2ItembuiltClipFrame30Art1 = this.add.image(811, 294, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame30Art1");
		furniturecatalogPage2ItembuiltClipFrame30Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame30
		const furniturecatalogPage2ItembuiltClipFrame30 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame30Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame31Art1
		const furniturecatalogPage2ItembuiltClipFrame31Art1 = this.add.image(839, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame31Art1");
		furniturecatalogPage2ItembuiltClipFrame31Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame31
		const furniturecatalogPage2ItembuiltClipFrame31 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame31Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame32Art1
		const furniturecatalogPage2ItembuiltClipFrame32Art1 = this.add.image(838, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame32Art1");
		furniturecatalogPage2ItembuiltClipFrame32Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame32
		const furniturecatalogPage2ItembuiltClipFrame32 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame32Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame33Art1
		const furniturecatalogPage2ItembuiltClipFrame33Art1 = this.add.image(839, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame33Art1");
		furniturecatalogPage2ItembuiltClipFrame33Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame33
		const furniturecatalogPage2ItembuiltClipFrame33 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame33Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame34Art1
		const furniturecatalogPage2ItembuiltClipFrame34Art1 = this.add.image(838, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame34Art1");
		furniturecatalogPage2ItembuiltClipFrame34Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame34
		const furniturecatalogPage2ItembuiltClipFrame34 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame34Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame35Art1
		const furniturecatalogPage2ItembuiltClipFrame35Art1 = this.add.image(839, 246, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame35Art1");
		furniturecatalogPage2ItembuiltClipFrame35Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame35
		const furniturecatalogPage2ItembuiltClipFrame35 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame35Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame36Art1
		const furniturecatalogPage2ItembuiltClipFrame36Art1 = this.add.image(839, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame36Art1");
		furniturecatalogPage2ItembuiltClipFrame36Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame36
		const furniturecatalogPage2ItembuiltClipFrame36 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame36Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame37Art1
		const furniturecatalogPage2ItembuiltClipFrame37Art1 = this.add.image(838, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame37Art1");
		furniturecatalogPage2ItembuiltClipFrame37Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame37
		const furniturecatalogPage2ItembuiltClipFrame37 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame37Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame38Art1
		const furniturecatalogPage2ItembuiltClipFrame38Art1 = this.add.image(839, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame38Art1");
		furniturecatalogPage2ItembuiltClipFrame38Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame38
		const furniturecatalogPage2ItembuiltClipFrame38 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame38Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame39Art1
		const furniturecatalogPage2ItembuiltClipFrame39Art1 = this.add.image(838, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame39Art1");
		furniturecatalogPage2ItembuiltClipFrame39Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame39
		const furniturecatalogPage2ItembuiltClipFrame39 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame39Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame40Art1
		const furniturecatalogPage2ItembuiltClipFrame40Art1 = this.add.image(839, 246, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame40Art1");
		furniturecatalogPage2ItembuiltClipFrame40Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame40
		const furniturecatalogPage2ItembuiltClipFrame40 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame40Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame41Art1
		const furniturecatalogPage2ItembuiltClipFrame41Art1 = this.add.image(839, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame41Art1");
		furniturecatalogPage2ItembuiltClipFrame41Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame41
		const furniturecatalogPage2ItembuiltClipFrame41 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame41Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame42Art1
		const furniturecatalogPage2ItembuiltClipFrame42Art1 = this.add.image(838, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame42Art1");
		furniturecatalogPage2ItembuiltClipFrame42Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame42
		const furniturecatalogPage2ItembuiltClipFrame42 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame42Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame43Art1
		const furniturecatalogPage2ItembuiltClipFrame43Art1 = this.add.image(839, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame43Art1");
		furniturecatalogPage2ItembuiltClipFrame43Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame43
		const furniturecatalogPage2ItembuiltClipFrame43 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame43Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame44Art1
		const furniturecatalogPage2ItembuiltClipFrame44Art1 = this.add.image(838, 245, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame44Art1");
		furniturecatalogPage2ItembuiltClipFrame44Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame44
		const furniturecatalogPage2ItembuiltClipFrame44 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame44Art1
		]);

		// furniturecatalogPage2ItembuiltClipFrame45Art1
		const furniturecatalogPage2ItembuiltClipFrame45Art1 = this.add.image(839, 246, "furniturecatalog", "furniturecatalog/page2ItembuiltClipFrame45Art1");
		furniturecatalogPage2ItembuiltClipFrame45Art1.setOrigin(0, 0);

		// furniturecatalogPage2ItembuiltClipFrame45
		const furniturecatalogPage2ItembuiltClipFrame45 = this.add.container(0, 0, [
			furniturecatalogPage2ItembuiltClipFrame45Art1
		]);

		// furniturecatalogPage2Button12
		const furniturecatalogPage2Button12 = this.add.image(1061, 153, "furniturecatalog", "furniturecatalog/page2Button12");
		furniturecatalogPage2Button12.setOrigin(0, 0);

		// furniturecatalogPage2Button12Button
		const furniturecatalogPage2Button12Button = this.add.zone(1058, 150, 148, 89);
		furniturecatalogPage2Button12Button.setOrigin(0, 0);

		// furniturecatalogPage2Art3
		const furniturecatalogPage2Art3 = this.add.image(311, 49, "furniturecatalog", "furniturecatalog/page2Art3");
		furniturecatalogPage2Art3.setOrigin(0, 0);

		// furniturecatalogPage2Prev13
		const furniturecatalogPage2Prev13 = this.add.image(192, 592, "furniturecatalog", "furniturecatalog/page2Prev13");
		furniturecatalogPage2Prev13.setOrigin(0, 0);

		// furniturecatalogPage2Prev13Button
		const furniturecatalogPage2Prev13Button = this.add.zone(192, 592, 126, 217);
		furniturecatalogPage2Prev13Button.setOrigin(0, 0);

		// furniturecatalogPage2Next14
		const furniturecatalogPage2Next14 = this.add.image(1224, 592, "furniturecatalog", "furniturecatalog/page2Next14");
		furniturecatalogPage2Next14.setOrigin(0, 0);

		// furniturecatalogPage2Next14Button
		const furniturecatalogPage2Next14Button = this.add.zone(1204, 592, 125, 217);
		furniturecatalogPage2Next14Button.setOrigin(0, 0);

		// furniturecatalogPage2Close15
		const furniturecatalogPage2Close15 = this.add.image(1223, 44, "furniturecatalog", "furniturecatalog/page2Close15");
		furniturecatalogPage2Close15.setOrigin(0, 0);

		// furniturecatalogPage2Close15Button
		const furniturecatalogPage2Close15Button = this.add.zone(1203, 44, 126, 222);
		furniturecatalogPage2Close15Button.setOrigin(0, 0);

		// furniturecatalogPage2Art4
		const furniturecatalogPage2Art4 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page2Art4");
		furniturecatalogPage2Art4.setOrigin(0, 0);

		// furniturecatalogPage2Prev16
		const furniturecatalogPage2Prev16 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page2Prev16");
		furniturecatalogPage2Prev16.setOrigin(0, 0);

		// furniturecatalogPage2Prev16Button
		const furniturecatalogPage2Prev16Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage2Prev16Button.setOrigin(0, 0);

		// furniturecatalogPage2Next17
		const furniturecatalogPage2Next17 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page2Next17");
		furniturecatalogPage2Next17.setOrigin(0, 0);

		// furniturecatalogPage2Next17Button
		const furniturecatalogPage2Next17Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage2Next17Button.setOrigin(0, 0);

		// furniturecatalogPage2Coins
		const furniturecatalogPage2Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage2Close18
		const furniturecatalogPage2Close18 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page2Close18");
		furniturecatalogPage2Close18.setOrigin(0, 0);

		// furniturecatalogPage2Close18Button
		const furniturecatalogPage2Close18Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage2Close18Button.setOrigin(0, 0);

		// furniturecatalogPage2
		const furniturecatalogPage2 = this.add.container(0, 0, [
			furniturecatalogPage2Art1,
			furniturecatalogPage2Button1,
			furniturecatalogPage2Button1Button,
			furniturecatalogPage2Art2,
			furniturecatalogPage2Button2,
			furniturecatalogPage2Button2Button,
			furniturecatalogPage2Button3,
			furniturecatalogPage2Button3Button,
			furniturecatalogPage2Button4,
			furniturecatalogPage2Button4Button,
			furniturecatalogPage2Button5,
			furniturecatalogPage2Button5Button,
			furniturecatalogPage2Button6,
			furniturecatalogPage2Button6Button,
			furniturecatalogPage2Button7,
			furniturecatalogPage2Button7Button,
			furniturecatalogPage2Button8,
			furniturecatalogPage2Button8Button,
			furniturecatalogPage2Button9,
			furniturecatalogPage2Button9Button,
			furniturecatalogPage2Button10,
			furniturecatalogPage2Button10Button,
			furniturecatalogPage2Button11,
			furniturecatalogPage2Button11Button,
			furniturecatalogPage2ItembuiltClipFrame1,
			furniturecatalogPage2ItembuiltClipFrame2,
			furniturecatalogPage2ItembuiltClipFrame3,
			furniturecatalogPage2ItembuiltClipFrame4,
			furniturecatalogPage2ItembuiltClipFrame5,
			furniturecatalogPage2ItembuiltClipFrame6,
			furniturecatalogPage2ItembuiltClipFrame7,
			furniturecatalogPage2ItembuiltClipFrame8,
			furniturecatalogPage2ItembuiltClipFrame9,
			furniturecatalogPage2ItembuiltClipFrame10,
			furniturecatalogPage2ItembuiltClipFrame11,
			furniturecatalogPage2ItembuiltClipFrame12,
			furniturecatalogPage2ItembuiltClipFrame13,
			furniturecatalogPage2ItembuiltClipFrame14,
			furniturecatalogPage2ItembuiltClipFrame15,
			furniturecatalogPage2ItembuiltClipFrame16,
			furniturecatalogPage2ItembuiltClipFrame17,
			furniturecatalogPage2ItembuiltClipFrame18,
			furniturecatalogPage2ItembuiltClipFrame19,
			furniturecatalogPage2ItembuiltClipFrame20,
			furniturecatalogPage2ItembuiltClipFrame21,
			furniturecatalogPage2ItembuiltClipFrame22,
			furniturecatalogPage2ItembuiltClipFrame23,
			furniturecatalogPage2ItembuiltClipFrame24,
			furniturecatalogPage2ItembuiltClipFrame25,
			furniturecatalogPage2ItembuiltClipFrame26,
			furniturecatalogPage2ItembuiltClipFrame27,
			furniturecatalogPage2ItembuiltClipFrame28,
			furniturecatalogPage2ItembuiltClipFrame29,
			furniturecatalogPage2ItembuiltClipFrame30,
			furniturecatalogPage2ItembuiltClipFrame31,
			furniturecatalogPage2ItembuiltClipFrame32,
			furniturecatalogPage2ItembuiltClipFrame33,
			furniturecatalogPage2ItembuiltClipFrame34,
			furniturecatalogPage2ItembuiltClipFrame35,
			furniturecatalogPage2ItembuiltClipFrame36,
			furniturecatalogPage2ItembuiltClipFrame37,
			furniturecatalogPage2ItembuiltClipFrame38,
			furniturecatalogPage2ItembuiltClipFrame39,
			furniturecatalogPage2ItembuiltClipFrame40,
			furniturecatalogPage2ItembuiltClipFrame41,
			furniturecatalogPage2ItembuiltClipFrame42,
			furniturecatalogPage2ItembuiltClipFrame43,
			furniturecatalogPage2ItembuiltClipFrame44,
			furniturecatalogPage2ItembuiltClipFrame45,
			furniturecatalogPage2Button12,
			furniturecatalogPage2Button12Button,
			furniturecatalogPage2Art3,
			furniturecatalogPage2Prev13,
			furniturecatalogPage2Prev13Button,
			furniturecatalogPage2Next14,
			furniturecatalogPage2Next14Button,
			furniturecatalogPage2Close15,
			furniturecatalogPage2Close15Button,
			furniturecatalogPage2Art4,
			furniturecatalogPage2Prev16,
			furniturecatalogPage2Prev16Button,
			furniturecatalogPage2Next17,
			furniturecatalogPage2Next17Button,
			furniturecatalogPage2Coins,
			furniturecatalogPage2Close18,
			furniturecatalogPage2Close18Button
		]);

		furniturecatalogPage2.visible = false;

		// furniturecatalogPage3Art1
		const furniturecatalogPage3Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page3Art1");
		furniturecatalogPage3Art1.setOrigin(0, 0);

		// furniturecatalogPage3Buy1
		const furniturecatalogPage3Buy1 = this.add.image(286, 389, "furniturecatalog", "furniturecatalog/page3Buy1");
		furniturecatalogPage3Buy1.setOrigin(0, 0);

		// furniturecatalogPage3Buy1Button
		const furniturecatalogPage3Buy1Button = this.add.zone(286, 389, 109, 61);
		furniturecatalogPage3Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage3Buy2
		const furniturecatalogPage3Buy2 = this.add.image(559, 387, "furniturecatalog", "furniturecatalog/page3Buy2");
		furniturecatalogPage3Buy2.setOrigin(0, 0);

		// furniturecatalogPage3Buy2Button
		const furniturecatalogPage3Buy2Button = this.add.zone(559, 387, 109, 61);
		furniturecatalogPage3Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage3Art2
		const furniturecatalogPage3Art2 = this.add.image(260, 309, "furniturecatalog", "furniturecatalog/page3Art2");
		furniturecatalogPage3Art2.setOrigin(0, 0);

		// furniturecatalogPage3Buy3
		const furniturecatalogPage3Buy3 = this.add.image(562, 603, "furniturecatalog", "furniturecatalog/page3Buy3");
		furniturecatalogPage3Buy3.setOrigin(0, 0);

		// furniturecatalogPage3Buy3Button
		const furniturecatalogPage3Buy3Button = this.add.zone(562, 603, 109, 61);
		furniturecatalogPage3Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage3Art3
		const furniturecatalogPage3Art3 = this.add.image(274, 565, "furniturecatalog", "furniturecatalog/page3Art3");
		furniturecatalogPage3Art3.setOrigin(0, 0);

		// furniturecatalogPage3Buy4
		const furniturecatalogPage3Buy4 = this.add.image(1104, 264, "furniturecatalog", "furniturecatalog/page3Buy4");
		furniturecatalogPage3Buy4.setOrigin(0, 0);

		// furniturecatalogPage3Buy4Button
		const furniturecatalogPage3Buy4Button = this.add.zone(1104, 264, 109, 61);
		furniturecatalogPage3Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage3Art4
		const furniturecatalogPage3Art4 = this.add.image(1070, 185, "furniturecatalog", "furniturecatalog/page3Art4");
		furniturecatalogPage3Art4.setOrigin(0, 0);

		// furniturecatalogPage3Buy5
		const furniturecatalogPage3Buy5 = this.add.image(926, 590, "furniturecatalog", "furniturecatalog/page3Buy5");
		furniturecatalogPage3Buy5.setOrigin(0, 0);

		// furniturecatalogPage3Buy5Button
		const furniturecatalogPage3Buy5Button = this.add.zone(926, 590, 109, 61);
		furniturecatalogPage3Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage3Art5
		const furniturecatalogPage3Art5 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page3Art5");
		furniturecatalogPage3Art5.setOrigin(0, 0);

		// furniturecatalogPage3Prev6
		const furniturecatalogPage3Prev6 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page3Prev6");
		furniturecatalogPage3Prev6.setOrigin(0, 0);

		// furniturecatalogPage3Prev6Button
		const furniturecatalogPage3Prev6Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage3Prev6Button.setOrigin(0, 0);

		// furniturecatalogPage3Next7
		const furniturecatalogPage3Next7 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page3Next7");
		furniturecatalogPage3Next7.setOrigin(0, 0);

		// furniturecatalogPage3Next7Button
		const furniturecatalogPage3Next7Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage3Next7Button.setOrigin(0, 0);

		// furniturecatalogPage3Coins
		const furniturecatalogPage3Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage3Close8
		const furniturecatalogPage3Close8 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page3Close8");
		furniturecatalogPage3Close8.setOrigin(0, 0);

		// furniturecatalogPage3Close8Button
		const furniturecatalogPage3Close8Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage3Close8Button.setOrigin(0, 0);

		// furniturecatalogPage3
		const furniturecatalogPage3 = this.add.container(0, 0, [
			furniturecatalogPage3Art1,
			furniturecatalogPage3Buy1,
			furniturecatalogPage3Buy1Button,
			furniturecatalogPage3Buy2,
			furniturecatalogPage3Buy2Button,
			furniturecatalogPage3Art2,
			furniturecatalogPage3Buy3,
			furniturecatalogPage3Buy3Button,
			furniturecatalogPage3Art3,
			furniturecatalogPage3Buy4,
			furniturecatalogPage3Buy4Button,
			furniturecatalogPage3Art4,
			furniturecatalogPage3Buy5,
			furniturecatalogPage3Buy5Button,
			furniturecatalogPage3Art5,
			furniturecatalogPage3Prev6,
			furniturecatalogPage3Prev6Button,
			furniturecatalogPage3Next7,
			furniturecatalogPage3Next7Button,
			furniturecatalogPage3Coins,
			furniturecatalogPage3Close8,
			furniturecatalogPage3Close8Button
		]);

		furniturecatalogPage3.visible = false;

		// furniturecatalogPage4Art1
		const furniturecatalogPage4Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page4Art1");
		furniturecatalogPage4Art1.setOrigin(0, 0);

		// furniturecatalogPage4Buy1
		const furniturecatalogPage4Buy1 = this.add.image(538, 264, "furniturecatalog", "furniturecatalog/page4Buy1");
		furniturecatalogPage4Buy1.setOrigin(0, 0);

		// furniturecatalogPage4Buy1Button
		const furniturecatalogPage4Buy1Button = this.add.zone(538, 264, 109, 61);
		furniturecatalogPage4Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage4Art2
		const furniturecatalogPage4Art2 = this.add.image(496, 186, "furniturecatalog", "furniturecatalog/page4Art2");
		furniturecatalogPage4Art2.setOrigin(0, 0);

		// furniturecatalogPage4Buy2
		const furniturecatalogPage4Buy2 = this.add.image(320, 590, "furniturecatalog", "furniturecatalog/page4Buy2");
		furniturecatalogPage4Buy2.setOrigin(0, 0);

		// furniturecatalogPage4Buy2Button
		const furniturecatalogPage4Buy2Button = this.add.zone(320, 590, 108, 61);
		furniturecatalogPage4Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage4Art3
		const furniturecatalogPage4Art3 = this.add.image(288, 512, "furniturecatalog", "furniturecatalog/page4Art3");
		furniturecatalogPage4Art3.setOrigin(0, 0);

		// furniturecatalogPage4Buy3
		const furniturecatalogPage4Buy3 = this.add.image(1102, 264, "furniturecatalog", "furniturecatalog/page4Buy3");
		furniturecatalogPage4Buy3.setOrigin(0, 0);

		// furniturecatalogPage4Buy3Button
		const furniturecatalogPage4Buy3Button = this.add.zone(1102, 264, 109, 61);
		furniturecatalogPage4Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage4Art4
		const furniturecatalogPage4Art4 = this.add.image(865, 503, "furniturecatalog", "furniturecatalog/page4Art4");
		furniturecatalogPage4Art4.setOrigin(0, 0);

		// furniturecatalogPage4Buy4
		const furniturecatalogPage4Buy4 = this.add.image(901, 590, "furniturecatalog", "furniturecatalog/page4Buy4");
		furniturecatalogPage4Buy4.setOrigin(0, 0);

		// furniturecatalogPage4Buy4Button
		const furniturecatalogPage4Buy4Button = this.add.zone(901, 590, 109, 61);
		furniturecatalogPage4Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage4Art5
		const furniturecatalogPage4Art5 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page4Art5");
		furniturecatalogPage4Art5.setOrigin(0, 0);

		// furniturecatalogPage4Prev5
		const furniturecatalogPage4Prev5 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page4Prev5");
		furniturecatalogPage4Prev5.setOrigin(0, 0);

		// furniturecatalogPage4Prev5Button
		const furniturecatalogPage4Prev5Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage4Prev5Button.setOrigin(0, 0);

		// furniturecatalogPage4Next6
		const furniturecatalogPage4Next6 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page4Next6");
		furniturecatalogPage4Next6.setOrigin(0, 0);

		// furniturecatalogPage4Next6Button
		const furniturecatalogPage4Next6Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage4Next6Button.setOrigin(0, 0);

		// furniturecatalogPage4Coins
		const furniturecatalogPage4Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage4Close7
		const furniturecatalogPage4Close7 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page4Close7");
		furniturecatalogPage4Close7.setOrigin(0, 0);

		// furniturecatalogPage4Close7Button
		const furniturecatalogPage4Close7Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage4Close7Button.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame1
		const furniturecatalogPage4SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage4SecretClipFrame2Prev1Button
		const furniturecatalogPage4SecretClipFrame2Prev1Button = this.add.zone(526, 277, 477, 348);
		furniturecatalogPage4SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Art1
		const furniturecatalogPage4SecretClipFrame2Art1 = this.add.image(518, 264, "furniturecatalog", "furniturecatalog/page4SecretClipFrame2Art1");
		furniturecatalogPage4SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Back2
		const furniturecatalogPage4SecretClipFrame2Back2 = this.add.image(959, 278, "furniturecatalog", "furniturecatalog/page4SecretClipFrame2Back2");
		furniturecatalogPage4SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Back2Button
		const furniturecatalogPage4SecretClipFrame2Back2Button = this.add.zone(954, 275, 36, 36);
		furniturecatalogPage4SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Art2
		const furniturecatalogPage4SecretClipFrame2Art2 = this.add.image(565, 342, "furniturecatalog", "furniturecatalog/page4SecretClipFrame2Art2");
		furniturecatalogPage4SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Buy3
		const furniturecatalogPage4SecretClipFrame2Buy3 = this.add.image(810, 450, "furniturecatalog", "furniturecatalog/page4SecretClipFrame2Buy3");
		furniturecatalogPage4SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Buy3Button
		const furniturecatalogPage4SecretClipFrame2Buy3Button = this.add.zone(810, 450, 127, 72);
		furniturecatalogPage4SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2Art3
		const furniturecatalogPage4SecretClipFrame2Art3 = this.add.image(786, 358, "furniturecatalog", "furniturecatalog/page4SecretClipFrame2Art3");
		furniturecatalogPage4SecretClipFrame2Art3.setOrigin(0, 0);

		// furniturecatalogPage4SecretClipFrame2
		const furniturecatalogPage4SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage4SecretClipFrame2Prev1Button,
			furniturecatalogPage4SecretClipFrame2Art1,
			furniturecatalogPage4SecretClipFrame2Back2,
			furniturecatalogPage4SecretClipFrame2Back2Button,
			furniturecatalogPage4SecretClipFrame2Art2,
			furniturecatalogPage4SecretClipFrame2Buy3,
			furniturecatalogPage4SecretClipFrame2Buy3Button,
			furniturecatalogPage4SecretClipFrame2Art3
		]);

		// furniturecatalogPage4Secret8Button
		const furniturecatalogPage4Secret8Button = this.add.zone(258, 423, 47, 32);
		furniturecatalogPage4Secret8Button.setOrigin(0, 0);

		// furniturecatalogPage4
		const furniturecatalogPage4 = this.add.container(0, 0, [
			furniturecatalogPage4Art1,
			furniturecatalogPage4Buy1,
			furniturecatalogPage4Buy1Button,
			furniturecatalogPage4Art2,
			furniturecatalogPage4Buy2,
			furniturecatalogPage4Buy2Button,
			furniturecatalogPage4Art3,
			furniturecatalogPage4Buy3,
			furniturecatalogPage4Buy3Button,
			furniturecatalogPage4Art4,
			furniturecatalogPage4Buy4,
			furniturecatalogPage4Buy4Button,
			furniturecatalogPage4Art5,
			furniturecatalogPage4Prev5,
			furniturecatalogPage4Prev5Button,
			furniturecatalogPage4Next6,
			furniturecatalogPage4Next6Button,
			furniturecatalogPage4Coins,
			furniturecatalogPage4Close7,
			furniturecatalogPage4Close7Button,
			furniturecatalogPage4SecretClipFrame1,
			furniturecatalogPage4SecretClipFrame2,
			furniturecatalogPage4Secret8Button
		]);

		furniturecatalogPage4.visible = false;

		// furniturecatalogPage5Art1
		const furniturecatalogPage5Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page5Art1");
		furniturecatalogPage5Art1.setOrigin(0, 0);

		// furniturecatalogPage5Buy1
		const furniturecatalogPage5Buy1 = this.add.image(286, 678, "furniturecatalog", "furniturecatalog/page5Buy1");
		furniturecatalogPage5Buy1.setOrigin(0, 0);

		// furniturecatalogPage5Buy1Button
		const furniturecatalogPage5Buy1Button = this.add.zone(286, 678, 109, 61);
		furniturecatalogPage5Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage5Art2
		const furniturecatalogPage5Art2 = this.add.image(264, 120, "furniturecatalog", "furniturecatalog/page5Art2");
		furniturecatalogPage5Art2.setOrigin(0, 0);

		// furniturecatalogPage5Buy2
		const furniturecatalogPage5Buy2 = this.add.image(298, 203, "furniturecatalog", "furniturecatalog/page5Buy2");
		furniturecatalogPage5Buy2.setOrigin(0, 0);

		// furniturecatalogPage5Buy2Button
		const furniturecatalogPage5Buy2Button = this.add.zone(298, 203, 109, 61);
		furniturecatalogPage5Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage5Buy3
		const furniturecatalogPage5Buy3 = this.add.image(554, 495, "furniturecatalog", "furniturecatalog/page5Buy3");
		furniturecatalogPage5Buy3.setOrigin(0, 0);

		// furniturecatalogPage5Buy3Button
		const furniturecatalogPage5Buy3Button = this.add.zone(554, 495, 109, 61);
		furniturecatalogPage5Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage5Art3
		const furniturecatalogPage5Art3 = this.add.image(851, 192, "furniturecatalog", "furniturecatalog/page5Art3");
		furniturecatalogPage5Art3.setOrigin(0, 0);

		// furniturecatalogPage5Buy4
		const furniturecatalogPage5Buy4 = this.add.image(873, 115, "furniturecatalog", "furniturecatalog/page5Buy4");
		furniturecatalogPage5Buy4.setOrigin(0, 0);

		// furniturecatalogPage5Buy4Button
		const furniturecatalogPage5Buy4Button = this.add.zone(873, 115, 109, 61);
		furniturecatalogPage5Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage5Art4
		const furniturecatalogPage5Art4 = this.add.image(844, 594, "furniturecatalog", "furniturecatalog/page5Art4");
		furniturecatalogPage5Art4.setOrigin(0, 0);

		// furniturecatalogPage5Buy5
		const furniturecatalogPage5Buy5 = this.add.image(858, 673, "furniturecatalog", "furniturecatalog/page5Buy5");
		furniturecatalogPage5Buy5.setOrigin(0, 0);

		// furniturecatalogPage5Buy5Button
		const furniturecatalogPage5Buy5Button = this.add.zone(858, 673, 108, 61);
		furniturecatalogPage5Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage5Art5
		const furniturecatalogPage5Art5 = this.add.image(1091, 590, "furniturecatalog", "furniturecatalog/page5Art5");
		furniturecatalogPage5Art5.setOrigin(0, 0);

		// furniturecatalogPage5Buy6
		const furniturecatalogPage5Buy6 = this.add.image(1129, 670, "furniturecatalog", "furniturecatalog/page5Buy6");
		furniturecatalogPage5Buy6.setOrigin(0, 0);

		// furniturecatalogPage5Buy6Button
		const furniturecatalogPage5Buy6Button = this.add.zone(1129, 670, 109, 61);
		furniturecatalogPage5Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage5Art6
		const furniturecatalogPage5Art6 = this.add.image(283, 40, "furniturecatalog", "furniturecatalog/page5Art6");
		furniturecatalogPage5Art6.setOrigin(0, 0);

		// furniturecatalogPage5Prev7
		const furniturecatalogPage5Prev7 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page5Prev7");
		furniturecatalogPage5Prev7.setOrigin(0, 0);

		// furniturecatalogPage5Prev7Button
		const furniturecatalogPage5Prev7Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage5Prev7Button.setOrigin(0, 0);

		// furniturecatalogPage5Next8
		const furniturecatalogPage5Next8 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page5Next8");
		furniturecatalogPage5Next8.setOrigin(0, 0);

		// furniturecatalogPage5Next8Button
		const furniturecatalogPage5Next8Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage5Next8Button.setOrigin(0, 0);

		// furniturecatalogPage5Coins
		const furniturecatalogPage5Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage5Close9
		const furniturecatalogPage5Close9 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page5Close9");
		furniturecatalogPage5Close9.setOrigin(0, 0);

		// furniturecatalogPage5Close9Button
		const furniturecatalogPage5Close9Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage5Close9Button.setOrigin(0, 0);

		// furniturecatalogPage5
		const furniturecatalogPage5 = this.add.container(0, 0, [
			furniturecatalogPage5Art1,
			furniturecatalogPage5Buy1,
			furniturecatalogPage5Buy1Button,
			furniturecatalogPage5Art2,
			furniturecatalogPage5Buy2,
			furniturecatalogPage5Buy2Button,
			furniturecatalogPage5Buy3,
			furniturecatalogPage5Buy3Button,
			furniturecatalogPage5Art3,
			furniturecatalogPage5Buy4,
			furniturecatalogPage5Buy4Button,
			furniturecatalogPage5Art4,
			furniturecatalogPage5Buy5,
			furniturecatalogPage5Buy5Button,
			furniturecatalogPage5Art5,
			furniturecatalogPage5Buy6,
			furniturecatalogPage5Buy6Button,
			furniturecatalogPage5Art6,
			furniturecatalogPage5Prev7,
			furniturecatalogPage5Prev7Button,
			furniturecatalogPage5Next8,
			furniturecatalogPage5Next8Button,
			furniturecatalogPage5Coins,
			furniturecatalogPage5Close9,
			furniturecatalogPage5Close9Button
		]);

		furniturecatalogPage5.visible = false;

		// furniturecatalogPage6Art1
		const furniturecatalogPage6Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page6Art1");
		furniturecatalogPage6Art1.setOrigin(0, 0);

		// furniturecatalogPage6Buy1
		const furniturecatalogPage6Buy1 = this.add.image(282, 412, "furniturecatalog", "furniturecatalog/page6Buy1");
		furniturecatalogPage6Buy1.setOrigin(0, 0);

		// furniturecatalogPage6Buy1Button
		const furniturecatalogPage6Buy1Button = this.add.zone(282, 412, 109, 61);
		furniturecatalogPage6Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage6Art2
		const furniturecatalogPage6Art2 = this.add.image(246, 125, "furniturecatalog", "furniturecatalog/page6Art2");
		furniturecatalogPage6Art2.setOrigin(0, 0);

		// furniturecatalogPage6Buy2
		const furniturecatalogPage6Buy2 = this.add.image(558, 241, "furniturecatalog", "furniturecatalog/page6Buy2");
		furniturecatalogPage6Buy2.setOrigin(0, 0);

		// furniturecatalogPage6Buy2Button
		const furniturecatalogPage6Buy2Button = this.add.zone(558, 241, 108, 61);
		furniturecatalogPage6Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage6Buy3
		const furniturecatalogPage6Buy3 = this.add.image(332, 679, "furniturecatalog", "furniturecatalog/page6Buy3");
		furniturecatalogPage6Buy3.setOrigin(0, 0);

		// furniturecatalogPage6Buy3Button
		const furniturecatalogPage6Buy3Button = this.add.zone(332, 679, 109, 60);
		furniturecatalogPage6Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage6Art3
		const furniturecatalogPage6Art3 = this.add.image(849, 597, "furniturecatalog", "furniturecatalog/page6Art3");
		furniturecatalogPage6Art3.setOrigin(0, 0);

		// furniturecatalogPage6Buy4
		const furniturecatalogPage6Buy4 = this.add.image(912, 677, "furniturecatalog", "furniturecatalog/page6Buy4");
		furniturecatalogPage6Buy4.setOrigin(0, 0);

		// furniturecatalogPage6Buy4Button
		const furniturecatalogPage6Buy4Button = this.add.zone(912, 677, 109, 60);
		furniturecatalogPage6Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage6Art4
		const furniturecatalogPage6Art4 = this.add.image(824, 312, "furniturecatalog", "furniturecatalog/page6Art4");
		furniturecatalogPage6Art4.setOrigin(0, 0);

		// furniturecatalogPage6Buy5
		const furniturecatalogPage6Buy5 = this.add.image(855, 408, "furniturecatalog", "furniturecatalog/page6Buy5");
		furniturecatalogPage6Buy5.setOrigin(0, 0);

		// furniturecatalogPage6Buy5Button
		const furniturecatalogPage6Buy5Button = this.add.zone(855, 408, 109, 61);
		furniturecatalogPage6Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage6Art5
		const furniturecatalogPage6Art5 = this.add.image(1092, 327, "furniturecatalog", "furniturecatalog/page6Art5");
		furniturecatalogPage6Art5.setOrigin(0, 0);

		// furniturecatalogPage6Buy6
		const furniturecatalogPage6Buy6 = this.add.image(1129, 412, "furniturecatalog", "furniturecatalog/page6Buy6");
		furniturecatalogPage6Buy6.setOrigin(0, 0);

		// furniturecatalogPage6Buy6Button
		const furniturecatalogPage6Buy6Button = this.add.zone(1129, 412, 109, 61);
		furniturecatalogPage6Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage6Art6
		const furniturecatalogPage6Art6 = this.add.image(266, 40, "furniturecatalog", "furniturecatalog/page6Art6");
		furniturecatalogPage6Art6.setOrigin(0, 0);

		// furniturecatalogPage6Prev7
		const furniturecatalogPage6Prev7 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page6Prev7");
		furniturecatalogPage6Prev7.setOrigin(0, 0);

		// furniturecatalogPage6Prev7Button
		const furniturecatalogPage6Prev7Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage6Prev7Button.setOrigin(0, 0);

		// furniturecatalogPage6Next8
		const furniturecatalogPage6Next8 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page6Next8");
		furniturecatalogPage6Next8.setOrigin(0, 0);

		// furniturecatalogPage6Next8Button
		const furniturecatalogPage6Next8Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage6Next8Button.setOrigin(0, 0);

		// furniturecatalogPage6Coins
		const furniturecatalogPage6Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage6Close9
		const furniturecatalogPage6Close9 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page6Close9");
		furniturecatalogPage6Close9.setOrigin(0, 0);

		// furniturecatalogPage6Close9Button
		const furniturecatalogPage6Close9Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage6Close9Button.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame1
		const furniturecatalogPage6SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage6SecretClipFrame2Prev1Button
		const furniturecatalogPage6SecretClipFrame2Prev1Button = this.add.zone(524, 275, 477, 268);
		furniturecatalogPage6SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2Art1
		const furniturecatalogPage6SecretClipFrame2Art1 = this.add.image(516, 264, "furniturecatalog", "furniturecatalog/page6SecretClipFrame2Art1");
		furniturecatalogPage6SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2Buy2
		const furniturecatalogPage6SecretClipFrame2Buy2 = this.add.image(808, 424, "furniturecatalog", "furniturecatalog/page6SecretClipFrame2Buy2");
		furniturecatalogPage6SecretClipFrame2Buy2.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2Buy2Button
		const furniturecatalogPage6SecretClipFrame2Buy2Button = this.add.zone(808, 424, 127, 72);
		furniturecatalogPage6SecretClipFrame2Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2Art2
		const furniturecatalogPage6SecretClipFrame2Art2 = this.add.image(552, 332, "furniturecatalog", "furniturecatalog/page6SecretClipFrame2Art2");
		furniturecatalogPage6SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2Back3
		const furniturecatalogPage6SecretClipFrame2Back3 = this.add.image(959, 278, "furniturecatalog", "furniturecatalog/page6SecretClipFrame2Back3");
		furniturecatalogPage6SecretClipFrame2Back3.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2Back3Button
		const furniturecatalogPage6SecretClipFrame2Back3Button = this.add.zone(954, 275, 36, 36);
		furniturecatalogPage6SecretClipFrame2Back3Button.setOrigin(0, 0);

		// furniturecatalogPage6SecretClipFrame2
		const furniturecatalogPage6SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage6SecretClipFrame2Prev1Button,
			furniturecatalogPage6SecretClipFrame2Art1,
			furniturecatalogPage6SecretClipFrame2Buy2,
			furniturecatalogPage6SecretClipFrame2Buy2Button,
			furniturecatalogPage6SecretClipFrame2Art2,
			furniturecatalogPage6SecretClipFrame2Back3,
			furniturecatalogPage6SecretClipFrame2Back3Button
		]);

		// furniturecatalogPage6Secret10Button
		const furniturecatalogPage6Secret10Button = this.add.zone(313, 148, 47, 64);
		furniturecatalogPage6Secret10Button.setOrigin(0, 0);

		// furniturecatalogPage6
		const furniturecatalogPage6 = this.add.container(0, 0, [
			furniturecatalogPage6Art1,
			furniturecatalogPage6Buy1,
			furniturecatalogPage6Buy1Button,
			furniturecatalogPage6Art2,
			furniturecatalogPage6Buy2,
			furniturecatalogPage6Buy2Button,
			furniturecatalogPage6Buy3,
			furniturecatalogPage6Buy3Button,
			furniturecatalogPage6Art3,
			furniturecatalogPage6Buy4,
			furniturecatalogPage6Buy4Button,
			furniturecatalogPage6Art4,
			furniturecatalogPage6Buy5,
			furniturecatalogPage6Buy5Button,
			furniturecatalogPage6Art5,
			furniturecatalogPage6Buy6,
			furniturecatalogPage6Buy6Button,
			furniturecatalogPage6Art6,
			furniturecatalogPage6Prev7,
			furniturecatalogPage6Prev7Button,
			furniturecatalogPage6Next8,
			furniturecatalogPage6Next8Button,
			furniturecatalogPage6Coins,
			furniturecatalogPage6Close9,
			furniturecatalogPage6Close9Button,
			furniturecatalogPage6SecretClipFrame1,
			furniturecatalogPage6SecretClipFrame2,
			furniturecatalogPage6Secret10Button
		]);

		furniturecatalogPage6.visible = false;

		// furniturecatalogPage7Art1
		const furniturecatalogPage7Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page7Art1");
		furniturecatalogPage7Art1.setOrigin(0, 0);

		// furniturecatalogPage7Buy1
		const furniturecatalogPage7Buy1 = this.add.image(280, 641, "furniturecatalog", "furniturecatalog/page7Buy1");
		furniturecatalogPage7Buy1.setOrigin(0, 0);

		// furniturecatalogPage7Buy1Button
		const furniturecatalogPage7Buy1Button = this.add.zone(280, 641, 109, 61);
		furniturecatalogPage7Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage7Art2
		const furniturecatalogPage7Art2 = this.add.image(261, 109, "furniturecatalog", "furniturecatalog/page7Art2");
		furniturecatalogPage7Art2.setOrigin(0, 0);

		// furniturecatalogPage7Buy2
		const furniturecatalogPage7Buy2 = this.add.image(562, 480, "furniturecatalog", "furniturecatalog/page7Buy2");
		furniturecatalogPage7Buy2.setOrigin(0, 0);

		// furniturecatalogPage7Buy2Button
		const furniturecatalogPage7Buy2Button = this.add.zone(562, 480, 108, 61);
		furniturecatalogPage7Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage7Buy3
		const furniturecatalogPage7Buy3 = this.add.image(522, 118, "furniturecatalog", "furniturecatalog/page7Buy3");
		furniturecatalogPage7Buy3.setOrigin(0, 0);

		// furniturecatalogPage7Buy3Button
		const furniturecatalogPage7Buy3Button = this.add.zone(522, 118, 108, 61);
		furniturecatalogPage7Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage7Art3
		const furniturecatalogPage7Art3 = this.add.image(851, 223, "furniturecatalog", "furniturecatalog/page7Art3");
		furniturecatalogPage7Art3.setOrigin(0, 0);

		// furniturecatalogPage7Buy4
		const furniturecatalogPage7Buy4 = this.add.image(1103, 218, "furniturecatalog", "furniturecatalog/page7Buy4");
		furniturecatalogPage7Buy4.setOrigin(0, 0);

		// furniturecatalogPage7Buy4Button
		const furniturecatalogPage7Buy4Button = this.add.zone(1103, 218, 109, 61);
		furniturecatalogPage7Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage7Art4
		const furniturecatalogPage7Art4 = this.add.image(851, 573, "furniturecatalog", "furniturecatalog/page7Art4");
		furniturecatalogPage7Art4.setOrigin(0, 0);

		// furniturecatalogPage7Buy5
		const furniturecatalogPage7Buy5 = this.add.image(841, 690, "furniturecatalog", "furniturecatalog/page7Buy5");
		furniturecatalogPage7Buy5.setOrigin(0, 0);

		// furniturecatalogPage7Buy5Button
		const furniturecatalogPage7Buy5Button = this.add.zone(841, 690, 109, 61);
		furniturecatalogPage7Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage7Art5
		const furniturecatalogPage7Art5 = this.add.image(1133, 573, "furniturecatalog", "furniturecatalog/page7Art5");
		furniturecatalogPage7Art5.setOrigin(0, 0);

		// furniturecatalogPage7Buy6
		const furniturecatalogPage7Buy6 = this.add.image(1121, 690, "furniturecatalog", "furniturecatalog/page7Buy6");
		furniturecatalogPage7Buy6.setOrigin(0, 0);

		// furniturecatalogPage7Buy6Button
		const furniturecatalogPage7Buy6Button = this.add.zone(1121, 690, 109, 61);
		furniturecatalogPage7Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret7Button
		const furniturecatalogPage7Secret7Button = this.add.zone(604, 675, 11, 19);
		furniturecatalogPage7Secret7Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret8Button
		const furniturecatalogPage7Secret8Button = this.add.zone(865, 108, 30, 88);
		furniturecatalogPage7Secret8Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret9Button
		const furniturecatalogPage7Secret9Button = this.add.zone(1162, 461, 25, 29);
		furniturecatalogPage7Secret9Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret10Button
		const furniturecatalogPage7Secret10Button = this.add.zone(397, 139, 26, 40);
		furniturecatalogPage7Secret10Button.setOrigin(0, 0);

		// furniturecatalogPage7Art6
		const furniturecatalogPage7Art6 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page7Art6");
		furniturecatalogPage7Art6.setOrigin(0, 0);

		// furniturecatalogPage7Prev11
		const furniturecatalogPage7Prev11 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page7Prev11");
		furniturecatalogPage7Prev11.setOrigin(0, 0);

		// furniturecatalogPage7Prev11Button
		const furniturecatalogPage7Prev11Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage7Prev11Button.setOrigin(0, 0);

		// furniturecatalogPage7Next12
		const furniturecatalogPage7Next12 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page7Next12");
		furniturecatalogPage7Next12.setOrigin(0, 0);

		// furniturecatalogPage7Next12Button
		const furniturecatalogPage7Next12Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage7Next12Button.setOrigin(0, 0);

		// furniturecatalogPage7Coins
		const furniturecatalogPage7Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage7Close13
		const furniturecatalogPage7Close13 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page7Close13");
		furniturecatalogPage7Close13.setOrigin(0, 0);

		// furniturecatalogPage7Close13Button
		const furniturecatalogPage7Close13Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage7Close13Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame1
		const furniturecatalogPage7Secret2ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Prev1Button
		const furniturecatalogPage7Secret2ClipFrame2Prev1Button = this.add.zone(520, 221, 477, 348);
		furniturecatalogPage7Secret2ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Art1
		const furniturecatalogPage7Secret2ClipFrame2Art1 = this.add.image(516, 216, "furniturecatalog", "furniturecatalog/page7Secret2ClipFrame2Art1");
		furniturecatalogPage7Secret2ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Back2
		const furniturecatalogPage7Secret2ClipFrame2Back2 = this.add.image(959, 232, "furniturecatalog", "furniturecatalog/page7Secret2ClipFrame2Back2");
		furniturecatalogPage7Secret2ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Back2Button
		const furniturecatalogPage7Secret2ClipFrame2Back2Button = this.add.zone(954, 229, 36, 36);
		furniturecatalogPage7Secret2ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Buy3
		const furniturecatalogPage7Secret2ClipFrame2Buy3 = this.add.image(799, 405, "furniturecatalog", "furniturecatalog/page7Secret2ClipFrame2Buy3");
		furniturecatalogPage7Secret2ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Buy3Button
		const furniturecatalogPage7Secret2ClipFrame2Buy3Button = this.add.zone(799, 405, 127, 71);
		furniturecatalogPage7Secret2ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2Art2
		const furniturecatalogPage7Secret2ClipFrame2Art2 = this.add.image(535, 263, "furniturecatalog", "furniturecatalog/page7Secret2ClipFrame2Art2");
		furniturecatalogPage7Secret2ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage7Secret2ClipFrame2
		const furniturecatalogPage7Secret2ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage7Secret2ClipFrame2Prev1Button,
			furniturecatalogPage7Secret2ClipFrame2Art1,
			furniturecatalogPage7Secret2ClipFrame2Back2,
			furniturecatalogPage7Secret2ClipFrame2Back2Button,
			furniturecatalogPage7Secret2ClipFrame2Buy3,
			furniturecatalogPage7Secret2ClipFrame2Buy3Button,
			furniturecatalogPage7Secret2ClipFrame2Art2
		]);

		// furniturecatalogPage7Secret1ClipFrame1
		const furniturecatalogPage7Secret1ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Prev1Button
		const furniturecatalogPage7Secret1ClipFrame2Prev1Button = this.add.zone(526, 277, 477, 348);
		furniturecatalogPage7Secret1ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Art1
		const furniturecatalogPage7Secret1ClipFrame2Art1 = this.add.image(518, 264, "furniturecatalog", "furniturecatalog/page7Secret1ClipFrame2Art1");
		furniturecatalogPage7Secret1ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Back2
		const furniturecatalogPage7Secret1ClipFrame2Back2 = this.add.image(959, 278, "furniturecatalog", "furniturecatalog/page7Secret1ClipFrame2Back2");
		furniturecatalogPage7Secret1ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Back2Button
		const furniturecatalogPage7Secret1ClipFrame2Back2Button = this.add.zone(954, 275, 36, 36);
		furniturecatalogPage7Secret1ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Buy3
		const furniturecatalogPage7Secret1ClipFrame2Buy3 = this.add.image(775, 441, "furniturecatalog", "furniturecatalog/page7Secret1ClipFrame2Buy3");
		furniturecatalogPage7Secret1ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Buy3Button
		const furniturecatalogPage7Secret1ClipFrame2Buy3Button = this.add.zone(775, 441, 127, 71);
		furniturecatalogPage7Secret1ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2Art2
		const furniturecatalogPage7Secret1ClipFrame2Art2 = this.add.image(610, 328, "furniturecatalog", "furniturecatalog/page7Secret1ClipFrame2Art2");
		furniturecatalogPage7Secret1ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage7Secret1ClipFrame2
		const furniturecatalogPage7Secret1ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage7Secret1ClipFrame2Prev1Button,
			furniturecatalogPage7Secret1ClipFrame2Art1,
			furniturecatalogPage7Secret1ClipFrame2Back2,
			furniturecatalogPage7Secret1ClipFrame2Back2Button,
			furniturecatalogPage7Secret1ClipFrame2Buy3,
			furniturecatalogPage7Secret1ClipFrame2Buy3Button,
			furniturecatalogPage7Secret1ClipFrame2Art2
		]);

		// furniturecatalogPage7SecretClipFrame1
		const furniturecatalogPage7SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage7SecretClipFrame2Prev1Button
		const furniturecatalogPage7SecretClipFrame2Prev1Button = this.add.zone(522, 197, 477, 348);
		furniturecatalogPage7SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2Art1
		const furniturecatalogPage7SecretClipFrame2Art1 = this.add.image(518, 192, "furniturecatalog", "furniturecatalog/page7SecretClipFrame2Art1");
		furniturecatalogPage7SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2Back2
		const furniturecatalogPage7SecretClipFrame2Back2 = this.add.image(961, 208, "furniturecatalog", "furniturecatalog/page7SecretClipFrame2Back2");
		furniturecatalogPage7SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2Back2Button
		const furniturecatalogPage7SecretClipFrame2Back2Button = this.add.zone(956, 205, 36, 36);
		furniturecatalogPage7SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2Buy3
		const furniturecatalogPage7SecretClipFrame2Buy3 = this.add.image(821, 420, "furniturecatalog", "furniturecatalog/page7SecretClipFrame2Buy3");
		furniturecatalogPage7SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2Buy3Button
		const furniturecatalogPage7SecretClipFrame2Buy3Button = this.add.zone(821, 420, 151, 84);
		furniturecatalogPage7SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2Art2
		const furniturecatalogPage7SecretClipFrame2Art2 = this.add.image(561, 237, "furniturecatalog", "furniturecatalog/page7SecretClipFrame2Art2");
		furniturecatalogPage7SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage7SecretClipFrame2
		const furniturecatalogPage7SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage7SecretClipFrame2Prev1Button,
			furniturecatalogPage7SecretClipFrame2Art1,
			furniturecatalogPage7SecretClipFrame2Back2,
			furniturecatalogPage7SecretClipFrame2Back2Button,
			furniturecatalogPage7SecretClipFrame2Buy3,
			furniturecatalogPage7SecretClipFrame2Buy3Button,
			furniturecatalogPage7SecretClipFrame2Art2
		]);

		// furniturecatalogPage7Secret3ClipFrame1
		const furniturecatalogPage7Secret3ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Prev1Button
		const furniturecatalogPage7Secret3ClipFrame2Prev1Button = this.add.zone(522, 273, 477, 348);
		furniturecatalogPage7Secret3ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Art1
		const furniturecatalogPage7Secret3ClipFrame2Art1 = this.add.image(519, 268, "furniturecatalog", "furniturecatalog/page7Secret3ClipFrame2Art1");
		furniturecatalogPage7Secret3ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Back2
		const furniturecatalogPage7Secret3ClipFrame2Back2 = this.add.image(949, 287, "furniturecatalog", "furniturecatalog/page7Secret3ClipFrame2Back2");
		furniturecatalogPage7Secret3ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Back2Button
		const furniturecatalogPage7Secret3ClipFrame2Back2Button = this.add.zone(943, 282, 46, 46);
		furniturecatalogPage7Secret3ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Buy3
		const furniturecatalogPage7Secret3ClipFrame2Buy3 = this.add.image(789, 474, "furniturecatalog", "furniturecatalog/page7Secret3ClipFrame2Buy3");
		furniturecatalogPage7Secret3ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Buy3Button
		const furniturecatalogPage7Secret3ClipFrame2Buy3Button = this.add.zone(789, 474, 146, 81);
		furniturecatalogPage7Secret3ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2Art2
		const furniturecatalogPage7Secret3ClipFrame2Art2 = this.add.image(561, 343, "furniturecatalog", "furniturecatalog/page7Secret3ClipFrame2Art2");
		furniturecatalogPage7Secret3ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage7Secret3ClipFrame2
		const furniturecatalogPage7Secret3ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage7Secret3ClipFrame2Prev1Button,
			furniturecatalogPage7Secret3ClipFrame2Art1,
			furniturecatalogPage7Secret3ClipFrame2Back2,
			furniturecatalogPage7Secret3ClipFrame2Back2Button,
			furniturecatalogPage7Secret3ClipFrame2Buy3,
			furniturecatalogPage7Secret3ClipFrame2Buy3Button,
			furniturecatalogPage7Secret3ClipFrame2Art2
		]);

		// furniturecatalogPage7
		const furniturecatalogPage7 = this.add.container(0, 0, [
			furniturecatalogPage7Art1,
			furniturecatalogPage7Buy1,
			furniturecatalogPage7Buy1Button,
			furniturecatalogPage7Art2,
			furniturecatalogPage7Buy2,
			furniturecatalogPage7Buy2Button,
			furniturecatalogPage7Buy3,
			furniturecatalogPage7Buy3Button,
			furniturecatalogPage7Art3,
			furniturecatalogPage7Buy4,
			furniturecatalogPage7Buy4Button,
			furniturecatalogPage7Art4,
			furniturecatalogPage7Buy5,
			furniturecatalogPage7Buy5Button,
			furniturecatalogPage7Art5,
			furniturecatalogPage7Buy6,
			furniturecatalogPage7Buy6Button,
			furniturecatalogPage7Secret7Button,
			furniturecatalogPage7Secret8Button,
			furniturecatalogPage7Secret9Button,
			furniturecatalogPage7Secret10Button,
			furniturecatalogPage7Art6,
			furniturecatalogPage7Prev11,
			furniturecatalogPage7Prev11Button,
			furniturecatalogPage7Next12,
			furniturecatalogPage7Next12Button,
			furniturecatalogPage7Coins,
			furniturecatalogPage7Close13,
			furniturecatalogPage7Close13Button,
			furniturecatalogPage7Secret2ClipFrame1,
			furniturecatalogPage7Secret2ClipFrame2,
			furniturecatalogPage7Secret1ClipFrame1,
			furniturecatalogPage7Secret1ClipFrame2,
			furniturecatalogPage7SecretClipFrame1,
			furniturecatalogPage7SecretClipFrame2,
			furniturecatalogPage7Secret3ClipFrame1,
			furniturecatalogPage7Secret3ClipFrame2
		]);

		furniturecatalogPage7.visible = false;

		// furniturecatalogPage8Art1
		const furniturecatalogPage8Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page8Art1");
		furniturecatalogPage8Art1.setOrigin(0, 0);

		// furniturecatalogPage8Buy1
		const furniturecatalogPage8Buy1 = this.add.image(514, 217, "furniturecatalog", "furniturecatalog/page8Buy1");
		furniturecatalogPage8Buy1.setOrigin(0, 0);

		// furniturecatalogPage8Buy1Button
		const furniturecatalogPage8Buy1Button = this.add.zone(514, 217, 108, 61);
		furniturecatalogPage8Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage8Art2
		const furniturecatalogPage8Art2 = this.add.image(289, 559, "furniturecatalog", "furniturecatalog/page8Art2");
		furniturecatalogPage8Art2.setOrigin(0, 0);

		// furniturecatalogPage8Buy2
		const furniturecatalogPage8Buy2 = this.add.image(510, 551, "furniturecatalog", "furniturecatalog/page8Buy2");
		furniturecatalogPage8Buy2.setOrigin(0, 0);

		// furniturecatalogPage8Buy2Button
		const furniturecatalogPage8Buy2Button = this.add.zone(510, 551, 108, 61);
		furniturecatalogPage8Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage8Art3
		const furniturecatalogPage8Art3 = this.add.image(412, 588, "furniturecatalog", "furniturecatalog/page8Art3");
		furniturecatalogPage8Art3.setOrigin(0, 0);

		// furniturecatalogPage8Buy3
		const furniturecatalogPage8Buy3 = this.add.image(855, 701, "furniturecatalog", "furniturecatalog/page8Buy3");
		furniturecatalogPage8Buy3.setOrigin(0, 0);

		// furniturecatalogPage8Buy3Button
		const furniturecatalogPage8Buy3Button = this.add.zone(855, 701, 109, 61);
		furniturecatalogPage8Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage8Art4
		const furniturecatalogPage8Art4 = this.add.image(1033, 124, "furniturecatalog", "furniturecatalog/page8Art4");
		furniturecatalogPage8Art4.setOrigin(0, 0);

		// furniturecatalogPage8Buy4
		const furniturecatalogPage8Buy4 = this.add.image(1062, 203, "furniturecatalog", "furniturecatalog/page8Buy4");
		furniturecatalogPage8Buy4.setOrigin(0, 0);

		// furniturecatalogPage8Buy4Button
		const furniturecatalogPage8Buy4Button = this.add.zone(1062, 203, 108, 61);
		furniturecatalogPage8Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage8Art5
		const furniturecatalogPage8Art5 = this.add.image(873, 363, "furniturecatalog", "furniturecatalog/page8Art5");
		furniturecatalogPage8Art5.setOrigin(0, 0);

		// furniturecatalogPage8Buy5
		const furniturecatalogPage8Buy5 = this.add.image(894, 442, "furniturecatalog", "furniturecatalog/page8Buy5");
		furniturecatalogPage8Buy5.setOrigin(0, 0);

		// furniturecatalogPage8Buy5Button
		const furniturecatalogPage8Buy5Button = this.add.zone(894, 442, 108, 61);
		furniturecatalogPage8Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret6Button
		const furniturecatalogPage8Secret6Button = this.add.zone(1164, 422, 42, 46);
		furniturecatalogPage8Secret6Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret7Button
		const furniturecatalogPage8Secret7Button = this.add.zone(317, 195, 24, 26);
		furniturecatalogPage8Secret7Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret8Button
		const furniturecatalogPage8Secret8Button = this.add.zone(437, 702, 57, 58);
		furniturecatalogPage8Secret8Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret9Button
		const furniturecatalogPage8Secret9Button = this.add.zone(867, 217, 39, 38);
		furniturecatalogPage8Secret9Button.setOrigin(0, 0);

		// furniturecatalogPage8Art6
		const furniturecatalogPage8Art6 = this.add.image(1049, 532, "furniturecatalog", "furniturecatalog/page8Art6");
		furniturecatalogPage8Art6.setOrigin(0, 0);

		// furniturecatalogPage8Buy10
		const furniturecatalogPage8Buy10 = this.add.image(1115, 701, "furniturecatalog", "furniturecatalog/page8Buy10");
		furniturecatalogPage8Buy10.setOrigin(0, 0);

		// furniturecatalogPage8Buy10Button
		const furniturecatalogPage8Buy10Button = this.add.zone(1115, 701, 109, 61);
		furniturecatalogPage8Buy10Button.setOrigin(0, 0);

		// furniturecatalogPage8Art7
		const furniturecatalogPage8Art7 = this.add.image(222, 310, "furniturecatalog", "furniturecatalog/page8Art7");
		furniturecatalogPage8Art7.setOrigin(0, 0);

		// furniturecatalogPage8Buy11
		const furniturecatalogPage8Buy11 = this.add.image(304, 431, "furniturecatalog", "furniturecatalog/page8Buy11");
		furniturecatalogPage8Buy11.setOrigin(0, 0);

		// furniturecatalogPage8Buy11Button
		const furniturecatalogPage8Buy11Button = this.add.zone(304, 431, 108, 61);
		furniturecatalogPage8Buy11Button.setOrigin(0, 0);

		// furniturecatalogPage8Art8
		const furniturecatalogPage8Art8 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page8Art8");
		furniturecatalogPage8Art8.setOrigin(0, 0);

		// furniturecatalogPage8Prev12
		const furniturecatalogPage8Prev12 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page8Prev12");
		furniturecatalogPage8Prev12.setOrigin(0, 0);

		// furniturecatalogPage8Prev12Button
		const furniturecatalogPage8Prev12Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage8Prev12Button.setOrigin(0, 0);

		// furniturecatalogPage8Next13
		const furniturecatalogPage8Next13 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page8Next13");
		furniturecatalogPage8Next13.setOrigin(0, 0);

		// furniturecatalogPage8Next13Button
		const furniturecatalogPage8Next13Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage8Next13Button.setOrigin(0, 0);

		// furniturecatalogPage8Coins
		const furniturecatalogPage8Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage8Close14
		const furniturecatalogPage8Close14 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page8Close14");
		furniturecatalogPage8Close14.setOrigin(0, 0);

		// furniturecatalogPage8Close14Button
		const furniturecatalogPage8Close14Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage8Close14Button.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame1
		const furniturecatalogPage8SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage8SecretClipFrame2Prev1Button
		const furniturecatalogPage8SecretClipFrame2Prev1Button = this.add.zone(525, 258, 477, 348);
		furniturecatalogPage8SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2Art1
		const furniturecatalogPage8SecretClipFrame2Art1 = this.add.image(518, 245, "furniturecatalog", "furniturecatalog/page8SecretClipFrame2Art1");
		furniturecatalogPage8SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2Back2
		const furniturecatalogPage8SecretClipFrame2Back2 = this.add.image(960, 260, "furniturecatalog", "furniturecatalog/page8SecretClipFrame2Back2");
		furniturecatalogPage8SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2Back2Button
		const furniturecatalogPage8SecretClipFrame2Back2Button = this.add.zone(955, 256, 36, 36);
		furniturecatalogPage8SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2Buy3
		const furniturecatalogPage8SecretClipFrame2Buy3 = this.add.image(786, 453, "furniturecatalog", "furniturecatalog/page8SecretClipFrame2Buy3");
		furniturecatalogPage8SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2Buy3Button
		const furniturecatalogPage8SecretClipFrame2Buy3Button = this.add.zone(786, 453, 152, 85);
		furniturecatalogPage8SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2Art2
		const furniturecatalogPage8SecretClipFrame2Art2 = this.add.image(801, 328, "furniturecatalog", "furniturecatalog/page8SecretClipFrame2Art2");
		furniturecatalogPage8SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage8SecretClipFrame2
		const furniturecatalogPage8SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage8SecretClipFrame2Prev1Button,
			furniturecatalogPage8SecretClipFrame2Art1,
			furniturecatalogPage8SecretClipFrame2Back2,
			furniturecatalogPage8SecretClipFrame2Back2Button,
			furniturecatalogPage8SecretClipFrame2Buy3,
			furniturecatalogPage8SecretClipFrame2Buy3Button,
			furniturecatalogPage8SecretClipFrame2Art2
		]);

		// furniturecatalogPage8Secret1ClipFrame1
		const furniturecatalogPage8Secret1ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Prev1Button
		const furniturecatalogPage8Secret1ClipFrame2Prev1Button = this.add.zone(521, 257, 477, 348);
		furniturecatalogPage8Secret1ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Art1
		const furniturecatalogPage8Secret1ClipFrame2Art1 = this.add.image(517, 252, "furniturecatalog", "furniturecatalog/page8Secret1ClipFrame2Art1");
		furniturecatalogPage8Secret1ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Back2
		const furniturecatalogPage8Secret1ClipFrame2Back2 = this.add.image(960, 269, "furniturecatalog", "furniturecatalog/page8Secret1ClipFrame2Back2");
		furniturecatalogPage8Secret1ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Back2Button
		const furniturecatalogPage8Secret1ClipFrame2Back2Button = this.add.zone(955, 265, 36, 36);
		furniturecatalogPage8Secret1ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Buy3
		const furniturecatalogPage8Secret1ClipFrame2Buy3 = this.add.image(820, 480, "furniturecatalog", "furniturecatalog/page8Secret1ClipFrame2Buy3");
		furniturecatalogPage8Secret1ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Buy3Button
		const furniturecatalogPage8Secret1ClipFrame2Buy3Button = this.add.zone(820, 480, 152, 85);
		furniturecatalogPage8Secret1ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2Art2
		const furniturecatalogPage8Secret1ClipFrame2Art2 = this.add.image(543, 499, "furniturecatalog", "furniturecatalog/page8Secret1ClipFrame2Art2");
		furniturecatalogPage8Secret1ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage8Secret1ClipFrame2
		const furniturecatalogPage8Secret1ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage8Secret1ClipFrame2Prev1Button,
			furniturecatalogPage8Secret1ClipFrame2Art1,
			furniturecatalogPage8Secret1ClipFrame2Back2,
			furniturecatalogPage8Secret1ClipFrame2Back2Button,
			furniturecatalogPage8Secret1ClipFrame2Buy3,
			furniturecatalogPage8Secret1ClipFrame2Buy3Button,
			furniturecatalogPage8Secret1ClipFrame2Art2
		]);

		// furniturecatalogPage8Secret2ClipFrame1
		const furniturecatalogPage8Secret2ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Prev1Button
		const furniturecatalogPage8Secret2ClipFrame2Prev1Button = this.add.zone(520, 233, 477, 348);
		furniturecatalogPage8Secret2ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Art1
		const furniturecatalogPage8Secret2ClipFrame2Art1 = this.add.image(517, 228, "furniturecatalog", "furniturecatalog/page8Secret2ClipFrame2Art1");
		furniturecatalogPage8Secret2ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Back2
		const furniturecatalogPage8Secret2ClipFrame2Back2 = this.add.image(957, 243, "furniturecatalog", "furniturecatalog/page8Secret2ClipFrame2Back2");
		furniturecatalogPage8Secret2ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Back2Button
		const furniturecatalogPage8Secret2ClipFrame2Back2Button = this.add.zone(952, 239, 36, 36);
		furniturecatalogPage8Secret2ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Buy3
		const furniturecatalogPage8Secret2ClipFrame2Buy3 = this.add.image(556, 426, "furniturecatalog", "furniturecatalog/page8Secret2ClipFrame2Buy3");
		furniturecatalogPage8Secret2ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Buy3Button
		const furniturecatalogPage8Secret2ClipFrame2Buy3Button = this.add.zone(556, 426, 152, 84);
		furniturecatalogPage8Secret2ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2Art2
		const furniturecatalogPage8Secret2ClipFrame2Art2 = this.add.image(547, 334, "furniturecatalog", "furniturecatalog/page8Secret2ClipFrame2Art2");
		furniturecatalogPage8Secret2ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage8Secret2ClipFrame2
		const furniturecatalogPage8Secret2ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage8Secret2ClipFrame2Prev1Button,
			furniturecatalogPage8Secret2ClipFrame2Art1,
			furniturecatalogPage8Secret2ClipFrame2Back2,
			furniturecatalogPage8Secret2ClipFrame2Back2Button,
			furniturecatalogPage8Secret2ClipFrame2Buy3,
			furniturecatalogPage8Secret2ClipFrame2Buy3Button,
			furniturecatalogPage8Secret2ClipFrame2Art2
		]);

		// furniturecatalogPage8Secret3ClipFrame1
		const furniturecatalogPage8Secret3ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Prev1Button
		const furniturecatalogPage8Secret3ClipFrame2Prev1Button = this.add.zone(520, 243, 477, 348);
		furniturecatalogPage8Secret3ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Art1
		const furniturecatalogPage8Secret3ClipFrame2Art1 = this.add.image(517, 238, "furniturecatalog", "furniturecatalog/page8Secret3ClipFrame2Art1");
		furniturecatalogPage8Secret3ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Back2
		const furniturecatalogPage8Secret3ClipFrame2Back2 = this.add.image(957, 255, "furniturecatalog", "furniturecatalog/page8Secret3ClipFrame2Back2");
		furniturecatalogPage8Secret3ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Back2Button
		const furniturecatalogPage8Secret3ClipFrame2Back2Button = this.add.zone(952, 251, 36, 36);
		furniturecatalogPage8Secret3ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Buy3
		const furniturecatalogPage8Secret3ClipFrame2Buy3 = this.add.image(785, 410, "furniturecatalog", "furniturecatalog/page8Secret3ClipFrame2Buy3");
		furniturecatalogPage8Secret3ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Buy3Button
		const furniturecatalogPage8Secret3ClipFrame2Buy3Button = this.add.zone(785, 410, 152, 84);
		furniturecatalogPage8Secret3ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2Art2
		const furniturecatalogPage8Secret3ClipFrame2Art2 = this.add.image(560, 302, "furniturecatalog", "furniturecatalog/page8Secret3ClipFrame2Art2");
		furniturecatalogPage8Secret3ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage8Secret3ClipFrame2
		const furniturecatalogPage8Secret3ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage8Secret3ClipFrame2Prev1Button,
			furniturecatalogPage8Secret3ClipFrame2Art1,
			furniturecatalogPage8Secret3ClipFrame2Back2,
			furniturecatalogPage8Secret3ClipFrame2Back2Button,
			furniturecatalogPage8Secret3ClipFrame2Buy3,
			furniturecatalogPage8Secret3ClipFrame2Buy3Button,
			furniturecatalogPage8Secret3ClipFrame2Art2
		]);

		// furniturecatalogPage8Secret4ClipFrame1
		const furniturecatalogPage8Secret4ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Prev1Button
		const furniturecatalogPage8Secret4ClipFrame2Prev1Button = this.add.zone(520, 237, 477, 348);
		furniturecatalogPage8Secret4ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Art1
		const furniturecatalogPage8Secret4ClipFrame2Art1 = this.add.image(517, 232, "furniturecatalog", "furniturecatalog/page8Secret4ClipFrame2Art1");
		furniturecatalogPage8Secret4ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Back2
		const furniturecatalogPage8Secret4ClipFrame2Back2 = this.add.image(959, 249, "furniturecatalog", "furniturecatalog/page8Secret4ClipFrame2Back2");
		furniturecatalogPage8Secret4ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Back2Button
		const furniturecatalogPage8Secret4ClipFrame2Back2Button = this.add.zone(954, 245, 36, 36);
		furniturecatalogPage8Secret4ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Buy3
		const furniturecatalogPage8Secret4ClipFrame2Buy3 = this.add.image(846, 326, "furniturecatalog", "furniturecatalog/page8Secret4ClipFrame2Buy3");
		furniturecatalogPage8Secret4ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Buy3Button
		const furniturecatalogPage8Secret4ClipFrame2Buy3Button = this.add.zone(846, 326, 127, 71);
		furniturecatalogPage8Secret4ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2Art2
		const furniturecatalogPage8Secret4ClipFrame2Art2 = this.add.image(602, 305, "furniturecatalog", "furniturecatalog/page8Secret4ClipFrame2Art2");
		furniturecatalogPage8Secret4ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage8Secret4ClipFrame2
		const furniturecatalogPage8Secret4ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage8Secret4ClipFrame2Prev1Button,
			furniturecatalogPage8Secret4ClipFrame2Art1,
			furniturecatalogPage8Secret4ClipFrame2Back2,
			furniturecatalogPage8Secret4ClipFrame2Back2Button,
			furniturecatalogPage8Secret4ClipFrame2Buy3,
			furniturecatalogPage8Secret4ClipFrame2Buy3Button,
			furniturecatalogPage8Secret4ClipFrame2Art2
		]);

		// furniturecatalogPage8Secret15Button
		const furniturecatalogPage8Secret15Button = this.add.zone(376, 374, 42, 46);
		furniturecatalogPage8Secret15Button.setOrigin(0, 0);

		// furniturecatalogPage8
		const furniturecatalogPage8 = this.add.container(0, 0, [
			furniturecatalogPage8Art1,
			furniturecatalogPage8Buy1,
			furniturecatalogPage8Buy1Button,
			furniturecatalogPage8Art2,
			furniturecatalogPage8Buy2,
			furniturecatalogPage8Buy2Button,
			furniturecatalogPage8Art3,
			furniturecatalogPage8Buy3,
			furniturecatalogPage8Buy3Button,
			furniturecatalogPage8Art4,
			furniturecatalogPage8Buy4,
			furniturecatalogPage8Buy4Button,
			furniturecatalogPage8Art5,
			furniturecatalogPage8Buy5,
			furniturecatalogPage8Buy5Button,
			furniturecatalogPage8Secret6Button,
			furniturecatalogPage8Secret7Button,
			furniturecatalogPage8Secret8Button,
			furniturecatalogPage8Secret9Button,
			furniturecatalogPage8Art6,
			furniturecatalogPage8Buy10,
			furniturecatalogPage8Buy10Button,
			furniturecatalogPage8Art7,
			furniturecatalogPage8Buy11,
			furniturecatalogPage8Buy11Button,
			furniturecatalogPage8Art8,
			furniturecatalogPage8Prev12,
			furniturecatalogPage8Prev12Button,
			furniturecatalogPage8Next13,
			furniturecatalogPage8Next13Button,
			furniturecatalogPage8Coins,
			furniturecatalogPage8Close14,
			furniturecatalogPage8Close14Button,
			furniturecatalogPage8SecretClipFrame1,
			furniturecatalogPage8SecretClipFrame2,
			furniturecatalogPage8Secret1ClipFrame1,
			furniturecatalogPage8Secret1ClipFrame2,
			furniturecatalogPage8Secret2ClipFrame1,
			furniturecatalogPage8Secret2ClipFrame2,
			furniturecatalogPage8Secret3ClipFrame1,
			furniturecatalogPage8Secret3ClipFrame2,
			furniturecatalogPage8Secret4ClipFrame1,
			furniturecatalogPage8Secret4ClipFrame2,
			furniturecatalogPage8Secret15Button
		]);

		furniturecatalogPage8.visible = false;

		// furniturecatalogPage9Art1
		const furniturecatalogPage9Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page9Art1");
		furniturecatalogPage9Art1.setOrigin(0, 0);

		// furniturecatalogPage9Buy1
		const furniturecatalogPage9Buy1 = this.add.image(533, 256, "furniturecatalog", "furniturecatalog/page9Buy1");
		furniturecatalogPage9Buy1.setOrigin(0, 0);

		// furniturecatalogPage9Buy1Button
		const furniturecatalogPage9Buy1Button = this.add.zone(533, 256, 109, 60);
		furniturecatalogPage9Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage9Art2
		const furniturecatalogPage9Art2 = this.add.image(226, 162, "furniturecatalog", "furniturecatalog/page9Art2");
		furniturecatalogPage9Art2.setOrigin(0, 0);

		// furniturecatalogPage9Buy2
		const furniturecatalogPage9Buy2 = this.add.image(325, 635, "furniturecatalog", "furniturecatalog/page9Buy2");
		furniturecatalogPage9Buy2.setOrigin(0, 0);

		// furniturecatalogPage9Buy2Button
		const furniturecatalogPage9Buy2Button = this.add.zone(325, 635, 109, 61);
		furniturecatalogPage9Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage9Art3
		const furniturecatalogPage9Art3 = this.add.image(283, 81, "furniturecatalog", "furniturecatalog/page9Art3");
		furniturecatalogPage9Art3.setOrigin(0, 0);

		// furniturecatalogPage9Buy3
		const furniturecatalogPage9Buy3 = this.add.image(1109, 211, "furniturecatalog", "furniturecatalog/page9Buy3");
		furniturecatalogPage9Buy3.setOrigin(0, 0);

		// furniturecatalogPage9Buy3Button
		const furniturecatalogPage9Buy3Button = this.add.zone(1109, 211, 109, 60);
		furniturecatalogPage9Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage9Art4
		const furniturecatalogPage9Art4 = this.add.image(1081, 126, "furniturecatalog", "furniturecatalog/page9Art4");
		furniturecatalogPage9Art4.setOrigin(0, 0);

		// furniturecatalogPage9Buy4
		const furniturecatalogPage9Buy4 = this.add.image(1110, 445, "furniturecatalog", "furniturecatalog/page9Buy4");
		furniturecatalogPage9Buy4.setOrigin(0, 0);

		// furniturecatalogPage9Buy4Button
		const furniturecatalogPage9Buy4Button = this.add.zone(1110, 445, 109, 61);
		furniturecatalogPage9Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage9Art5
		const furniturecatalogPage9Art5 = this.add.image(838, 452, "furniturecatalog", "furniturecatalog/page9Art5");
		furniturecatalogPage9Art5.setOrigin(0, 0);

		// furniturecatalogPage9Buy5
		const furniturecatalogPage9Buy5 = this.add.image(1110, 673, "furniturecatalog", "furniturecatalog/page9Buy5");
		furniturecatalogPage9Buy5.setOrigin(0, 0);

		// furniturecatalogPage9Buy5Button
		const furniturecatalogPage9Buy5Button = this.add.zone(1110, 673, 109, 61);
		furniturecatalogPage9Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage9Art6
		const furniturecatalogPage9Art6 = this.add.image(857, 106, "furniturecatalog", "furniturecatalog/page9Art6");
		furniturecatalogPage9Art6.setOrigin(0, 0);

		// furniturecatalogPage9Secret2ClipFrame1
		const furniturecatalogPage9Secret2ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage9Secret2ClipFrame2
		const furniturecatalogPage9Secret2ClipFrame2 = this.add.container(0, 0);

		// furniturecatalogPage9Secret6Button
		const furniturecatalogPage9Secret6Button = this.add.zone(1171, 392, 41, 46);
		furniturecatalogPage9Secret6Button.setOrigin(0, 0);

		// furniturecatalogPage9Secret7Button
		const furniturecatalogPage9Secret7Button = this.add.zone(571, 494, 48, 35);
		furniturecatalogPage9Secret7Button.setOrigin(0, 0);

		// furniturecatalogPage9Art7
		const furniturecatalogPage9Art7 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page9Art7");
		furniturecatalogPage9Art7.setOrigin(0, 0);

		// furniturecatalogPage9Prev8
		const furniturecatalogPage9Prev8 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page9Prev8");
		furniturecatalogPage9Prev8.setOrigin(0, 0);

		// furniturecatalogPage9Prev8Button
		const furniturecatalogPage9Prev8Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage9Prev8Button.setOrigin(0, 0);

		// furniturecatalogPage9Next9
		const furniturecatalogPage9Next9 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page9Next9");
		furniturecatalogPage9Next9.setOrigin(0, 0);

		// furniturecatalogPage9Next9Button
		const furniturecatalogPage9Next9Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage9Next9Button.setOrigin(0, 0);

		// furniturecatalogPage9Coins
		const furniturecatalogPage9Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage9Close10
		const furniturecatalogPage9Close10 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page9Close10");
		furniturecatalogPage9Close10.setOrigin(0, 0);

		// furniturecatalogPage9Close10Button
		const furniturecatalogPage9Close10Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage9Close10Button.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame1
		const furniturecatalogPage9SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage9SecretClipFrame2Prev1Button
		const furniturecatalogPage9SecretClipFrame2Prev1Button = this.add.zone(526, 255, 477, 348);
		furniturecatalogPage9SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2Art1
		const furniturecatalogPage9SecretClipFrame2Art1 = this.add.image(519, 242, "furniturecatalog", "furniturecatalog/page9SecretClipFrame2Art1");
		furniturecatalogPage9SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2Back2
		const furniturecatalogPage9SecretClipFrame2Back2 = this.add.image(961, 257, "furniturecatalog", "furniturecatalog/page9SecretClipFrame2Back2");
		furniturecatalogPage9SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2Back2Button
		const furniturecatalogPage9SecretClipFrame2Back2Button = this.add.zone(956, 253, 36, 36);
		furniturecatalogPage9SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2Buy3
		const furniturecatalogPage9SecretClipFrame2Buy3 = this.add.image(797, 424, "furniturecatalog", "furniturecatalog/page9SecretClipFrame2Buy3");
		furniturecatalogPage9SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2Buy3Button
		const furniturecatalogPage9SecretClipFrame2Buy3Button = this.add.zone(797, 424, 152, 84);
		furniturecatalogPage9SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2Art2
		const furniturecatalogPage9SecretClipFrame2Art2 = this.add.image(564, 277, "furniturecatalog", "furniturecatalog/page9SecretClipFrame2Art2");
		furniturecatalogPage9SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage9SecretClipFrame2
		const furniturecatalogPage9SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage9SecretClipFrame2Prev1Button,
			furniturecatalogPage9SecretClipFrame2Art1,
			furniturecatalogPage9SecretClipFrame2Back2,
			furniturecatalogPage9SecretClipFrame2Back2Button,
			furniturecatalogPage9SecretClipFrame2Buy3,
			furniturecatalogPage9SecretClipFrame2Buy3Button,
			furniturecatalogPage9SecretClipFrame2Art2
		]);

		// furniturecatalogPage9Secret1ClipFrame1
		const furniturecatalogPage9Secret1ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Prev1Button
		const furniturecatalogPage9Secret1ClipFrame2Prev1Button = this.add.zone(522, 285, 477, 348);
		furniturecatalogPage9Secret1ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Art1
		const furniturecatalogPage9Secret1ClipFrame2Art1 = this.add.image(519, 280, "furniturecatalog", "furniturecatalog/page9Secret1ClipFrame2Art1");
		furniturecatalogPage9Secret1ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Back2
		const furniturecatalogPage9Secret1ClipFrame2Back2 = this.add.image(959, 295, "furniturecatalog", "furniturecatalog/page9Secret1ClipFrame2Back2");
		furniturecatalogPage9Secret1ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Back2Button
		const furniturecatalogPage9Secret1ClipFrame2Back2Button = this.add.zone(954, 291, 36, 36);
		furniturecatalogPage9Secret1ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Buy3
		const furniturecatalogPage9Secret1ClipFrame2Buy3 = this.add.image(831, 471, "furniturecatalog", "furniturecatalog/page9Secret1ClipFrame2Buy3");
		furniturecatalogPage9Secret1ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Buy3Button
		const furniturecatalogPage9Secret1ClipFrame2Buy3Button = this.add.zone(831, 471, 109, 61);
		furniturecatalogPage9Secret1ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2Art2
		const furniturecatalogPage9Secret1ClipFrame2Art2 = this.add.image(561, 339, "furniturecatalog", "furniturecatalog/page9Secret1ClipFrame2Art2");
		furniturecatalogPage9Secret1ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage9Secret1ClipFrame2
		const furniturecatalogPage9Secret1ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage9Secret1ClipFrame2Prev1Button,
			furniturecatalogPage9Secret1ClipFrame2Art1,
			furniturecatalogPage9Secret1ClipFrame2Back2,
			furniturecatalogPage9Secret1ClipFrame2Back2Button,
			furniturecatalogPage9Secret1ClipFrame2Buy3,
			furniturecatalogPage9Secret1ClipFrame2Buy3Button,
			furniturecatalogPage9Secret1ClipFrame2Art2
		]);

		// furniturecatalogPage9
		const furniturecatalogPage9 = this.add.container(0, 0, [
			furniturecatalogPage9Art1,
			furniturecatalogPage9Buy1,
			furniturecatalogPage9Buy1Button,
			furniturecatalogPage9Art2,
			furniturecatalogPage9Buy2,
			furniturecatalogPage9Buy2Button,
			furniturecatalogPage9Art3,
			furniturecatalogPage9Buy3,
			furniturecatalogPage9Buy3Button,
			furniturecatalogPage9Art4,
			furniturecatalogPage9Buy4,
			furniturecatalogPage9Buy4Button,
			furniturecatalogPage9Art5,
			furniturecatalogPage9Buy5,
			furniturecatalogPage9Buy5Button,
			furniturecatalogPage9Art6,
			furniturecatalogPage9Secret2ClipFrame1,
			furniturecatalogPage9Secret2ClipFrame2,
			furniturecatalogPage9Secret6Button,
			furniturecatalogPage9Secret7Button,
			furniturecatalogPage9Art7,
			furniturecatalogPage9Prev8,
			furniturecatalogPage9Prev8Button,
			furniturecatalogPage9Next9,
			furniturecatalogPage9Next9Button,
			furniturecatalogPage9Coins,
			furniturecatalogPage9Close10,
			furniturecatalogPage9Close10Button,
			furniturecatalogPage9SecretClipFrame1,
			furniturecatalogPage9SecretClipFrame2,
			furniturecatalogPage9Secret1ClipFrame1,
			furniturecatalogPage9Secret1ClipFrame2
		]);

		furniturecatalogPage9.visible = false;

		// furniturecatalogPage10Art1
		const furniturecatalogPage10Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page10Art1");
		furniturecatalogPage10Art1.setOrigin(0, 0);

		// furniturecatalogPage10Buy1
		const furniturecatalogPage10Buy1 = this.add.image(566, 165, "furniturecatalog", "furniturecatalog/page10Buy1");
		furniturecatalogPage10Buy1.setOrigin(0, 0);

		// furniturecatalogPage10Buy1Button
		const furniturecatalogPage10Buy1Button = this.add.zone(566, 165, 109, 61);
		furniturecatalogPage10Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage10Art2
		const furniturecatalogPage10Art2 = this.add.image(283, 161, "furniturecatalog", "furniturecatalog/page10Art2");
		furniturecatalogPage10Art2.setOrigin(0, 0);

		// furniturecatalogPage10Buy2
		const furniturecatalogPage10Buy2 = this.add.image(286, 659, "furniturecatalog", "furniturecatalog/page10Buy2");
		furniturecatalogPage10Buy2.setOrigin(0, 0);

		// furniturecatalogPage10Buy2Button
		const furniturecatalogPage10Buy2Button = this.add.zone(286, 659, 109, 61);
		furniturecatalogPage10Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage10Art3
		const furniturecatalogPage10Art3 = this.add.image(288, 575, "furniturecatalog", "furniturecatalog/page10Art3");
		furniturecatalogPage10Art3.setOrigin(0, 0);

		// furniturecatalogPage10Buy3
		const furniturecatalogPage10Buy3 = this.add.image(551, 661, "furniturecatalog", "furniturecatalog/page10Buy3");
		furniturecatalogPage10Buy3.setOrigin(0, 0);

		// furniturecatalogPage10Buy3Button
		const furniturecatalogPage10Buy3Button = this.add.zone(551, 661, 109, 61);
		furniturecatalogPage10Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage10Art4
		const furniturecatalogPage10Art4 = this.add.image(521, 72, "furniturecatalog", "furniturecatalog/page10Art4");
		furniturecatalogPage10Art4.setOrigin(0, 0);

		// furniturecatalogPage10Buy4
		const furniturecatalogPage10Buy4 = this.add.image(857, 383, "furniturecatalog", "furniturecatalog/page10Buy4");
		furniturecatalogPage10Buy4.setOrigin(0, 0);

		// furniturecatalogPage10Buy4Button
		const furniturecatalogPage10Buy4Button = this.add.zone(857, 383, 109, 61);
		furniturecatalogPage10Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage10Buy5
		const furniturecatalogPage10Buy5 = this.add.image(868, 657, "furniturecatalog", "furniturecatalog/page10Buy5");
		furniturecatalogPage10Buy5.setOrigin(0, 0);

		// furniturecatalogPage10Buy5Button
		const furniturecatalogPage10Buy5Button = this.add.zone(868, 657, 109, 61);
		furniturecatalogPage10Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage10Buy6
		const furniturecatalogPage10Buy6 = this.add.image(1130, 387, "furniturecatalog", "furniturecatalog/page10Buy6");
		furniturecatalogPage10Buy6.setOrigin(0, 0);

		// furniturecatalogPage10Buy6Button
		const furniturecatalogPage10Buy6Button = this.add.zone(1130, 387, 109, 61);
		furniturecatalogPage10Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage10Art5
		const furniturecatalogPage10Art5 = this.add.image(239, 40, "furniturecatalog", "furniturecatalog/page10Art5");
		furniturecatalogPage10Art5.setOrigin(0, 0);

		// furniturecatalogPage10Prev7
		const furniturecatalogPage10Prev7 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page10Prev7");
		furniturecatalogPage10Prev7.setOrigin(0, 0);

		// furniturecatalogPage10Prev7Button
		const furniturecatalogPage10Prev7Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage10Prev7Button.setOrigin(0, 0);

		// furniturecatalogPage10Next8
		const furniturecatalogPage10Next8 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page10Next8");
		furniturecatalogPage10Next8.setOrigin(0, 0);

		// furniturecatalogPage10Next8Button
		const furniturecatalogPage10Next8Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage10Next8Button.setOrigin(0, 0);

		// furniturecatalogPage10Coins
		const furniturecatalogPage10Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage10Close9
		const furniturecatalogPage10Close9 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page10Close9");
		furniturecatalogPage10Close9.setOrigin(0, 0);

		// furniturecatalogPage10Close9Button
		const furniturecatalogPage10Close9Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage10Close9Button.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame1
		const furniturecatalogPage10SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage10SecretClipFrame2Prev1Button
		const furniturecatalogPage10SecretClipFrame2Prev1Button = this.add.zone(520, 241, 477, 348);
		furniturecatalogPage10SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2Art1
		const furniturecatalogPage10SecretClipFrame2Art1 = this.add.image(516, 236, "furniturecatalog", "furniturecatalog/page10SecretClipFrame2Art1");
		furniturecatalogPage10SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2Back2
		const furniturecatalogPage10SecretClipFrame2Back2 = this.add.image(947, 254, "furniturecatalog", "furniturecatalog/page10SecretClipFrame2Back2");
		furniturecatalogPage10SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2Back2Button
		const furniturecatalogPage10SecretClipFrame2Back2Button = this.add.zone(941, 250, 46, 46);
		furniturecatalogPage10SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2Buy3
		const furniturecatalogPage10SecretClipFrame2Buy3 = this.add.image(809, 424, "furniturecatalog", "furniturecatalog/page10SecretClipFrame2Buy3");
		furniturecatalogPage10SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2Buy3Button
		const furniturecatalogPage10SecretClipFrame2Buy3Button = this.add.zone(809, 424, 146, 81);
		furniturecatalogPage10SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2Art2
		const furniturecatalogPage10SecretClipFrame2Art2 = this.add.image(544, 287, "furniturecatalog", "furniturecatalog/page10SecretClipFrame2Art2");
		furniturecatalogPage10SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage10SecretClipFrame2
		const furniturecatalogPage10SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage10SecretClipFrame2Prev1Button,
			furniturecatalogPage10SecretClipFrame2Art1,
			furniturecatalogPage10SecretClipFrame2Back2,
			furniturecatalogPage10SecretClipFrame2Back2Button,
			furniturecatalogPage10SecretClipFrame2Buy3,
			furniturecatalogPage10SecretClipFrame2Buy3Button,
			furniturecatalogPage10SecretClipFrame2Art2
		]);

		// furniturecatalogPage10Secret10Button
		const furniturecatalogPage10Secret10Button = this.add.zone(1061, 532, 80, 96);
		furniturecatalogPage10Secret10Button.setOrigin(0, 0);

		// furniturecatalogPage10
		const furniturecatalogPage10 = this.add.container(0, 0, [
			furniturecatalogPage10Art1,
			furniturecatalogPage10Buy1,
			furniturecatalogPage10Buy1Button,
			furniturecatalogPage10Art2,
			furniturecatalogPage10Buy2,
			furniturecatalogPage10Buy2Button,
			furniturecatalogPage10Art3,
			furniturecatalogPage10Buy3,
			furniturecatalogPage10Buy3Button,
			furniturecatalogPage10Art4,
			furniturecatalogPage10Buy4,
			furniturecatalogPage10Buy4Button,
			furniturecatalogPage10Buy5,
			furniturecatalogPage10Buy5Button,
			furniturecatalogPage10Buy6,
			furniturecatalogPage10Buy6Button,
			furniturecatalogPage10Art5,
			furniturecatalogPage10Prev7,
			furniturecatalogPage10Prev7Button,
			furniturecatalogPage10Next8,
			furniturecatalogPage10Next8Button,
			furniturecatalogPage10Coins,
			furniturecatalogPage10Close9,
			furniturecatalogPage10Close9Button,
			furniturecatalogPage10SecretClipFrame1,
			furniturecatalogPage10SecretClipFrame2,
			furniturecatalogPage10Secret10Button
		]);

		furniturecatalogPage10.visible = false;

		// furniturecatalogPage11Art1
		const furniturecatalogPage11Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page11Art1");
		furniturecatalogPage11Art1.setOrigin(0, 0);

		// furniturecatalogPage11Buy1
		const furniturecatalogPage11Buy1 = this.add.image(883, 223, "furniturecatalog", "furniturecatalog/page11Buy1");
		furniturecatalogPage11Buy1.setOrigin(0, 0);

		// furniturecatalogPage11Buy1Button
		const furniturecatalogPage11Buy1Button = this.add.zone(883, 223, 108, 61);
		furniturecatalogPage11Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage11Art2
		const furniturecatalogPage11Art2 = this.add.image(862, 113, "furniturecatalog", "furniturecatalog/page11Art2");
		furniturecatalogPage11Art2.setOrigin(0, 0);

		// furniturecatalogPage11Buy2
		const furniturecatalogPage11Buy2 = this.add.image(857, 678, "furniturecatalog", "furniturecatalog/page11Buy2");
		furniturecatalogPage11Buy2.setOrigin(0, 0);

		// furniturecatalogPage11Buy2Button
		const furniturecatalogPage11Buy2Button = this.add.zone(857, 678, 109, 61);
		furniturecatalogPage11Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage11Art3
		const furniturecatalogPage11Art3 = this.add.image(837, 572, "furniturecatalog", "furniturecatalog/page11Art3");
		furniturecatalogPage11Art3.setOrigin(0, 0);

		// furniturecatalogPage11Buy3
		const furniturecatalogPage11Buy3 = this.add.image(286, 389, "furniturecatalog", "furniturecatalog/page11Buy3");
		furniturecatalogPage11Buy3.setOrigin(0, 0);

		// furniturecatalogPage11Buy3Button
		const furniturecatalogPage11Buy3Button = this.add.zone(286, 389, 109, 61);
		furniturecatalogPage11Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage11Buy4
		const furniturecatalogPage11Buy4 = this.add.image(570, 571, "furniturecatalog", "furniturecatalog/page11Buy4");
		furniturecatalogPage11Buy4.setOrigin(0, 0);

		// furniturecatalogPage11Buy4Button
		const furniturecatalogPage11Buy4Button = this.add.zone(570, 571, 109, 61);
		furniturecatalogPage11Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage11Buy5
		const furniturecatalogPage11Buy5 = this.add.image(559, 387, "furniturecatalog", "furniturecatalog/page11Buy5");
		furniturecatalogPage11Buy5.setOrigin(0, 0);

		// furniturecatalogPage11Buy5Button
		const furniturecatalogPage11Buy5Button = this.add.zone(559, 387, 109, 61);
		furniturecatalogPage11Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage11Art4
		const furniturecatalogPage11Art4 = this.add.image(253, 75, "furniturecatalog", "furniturecatalog/page11Art4");
		furniturecatalogPage11Art4.setOrigin(0, 0);

		// furniturecatalogPage11Buy6
		const furniturecatalogPage11Buy6 = this.add.image(1130, 678, "furniturecatalog", "furniturecatalog/page11Buy6");
		furniturecatalogPage11Buy6.setOrigin(0, 0);

		// furniturecatalogPage11Buy6Button
		const furniturecatalogPage11Buy6Button = this.add.zone(1130, 678, 109, 61);
		furniturecatalogPage11Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage11Art5
		const furniturecatalogPage11Art5 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page11Art5");
		furniturecatalogPage11Art5.setOrigin(0, 0);

		// furniturecatalogPage11Prev7
		const furniturecatalogPage11Prev7 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page11Prev7");
		furniturecatalogPage11Prev7.setOrigin(0, 0);

		// furniturecatalogPage11Prev7Button
		const furniturecatalogPage11Prev7Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage11Prev7Button.setOrigin(0, 0);

		// furniturecatalogPage11Next8
		const furniturecatalogPage11Next8 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page11Next8");
		furniturecatalogPage11Next8.setOrigin(0, 0);

		// furniturecatalogPage11Next8Button
		const furniturecatalogPage11Next8Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage11Next8Button.setOrigin(0, 0);

		// furniturecatalogPage11Coins
		const furniturecatalogPage11Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage11Close9
		const furniturecatalogPage11Close9 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page11Close9");
		furniturecatalogPage11Close9.setOrigin(0, 0);

		// furniturecatalogPage11Close9Button
		const furniturecatalogPage11Close9Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage11Close9Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame1
		const furniturecatalogPage11Secret1ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Prev1Button
		const furniturecatalogPage11Secret1ClipFrame2Prev1Button = this.add.zone(522, 241, 477, 348);
		furniturecatalogPage11Secret1ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Art1
		const furniturecatalogPage11Secret1ClipFrame2Art1 = this.add.image(518, 236, "furniturecatalog", "furniturecatalog/page11Secret1ClipFrame2Art1");
		furniturecatalogPage11Secret1ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Back2
		const furniturecatalogPage11Secret1ClipFrame2Back2 = this.add.image(959, 252, "furniturecatalog", "furniturecatalog/page11Secret1ClipFrame2Back2");
		furniturecatalogPage11Secret1ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Back2Button
		const furniturecatalogPage11Secret1ClipFrame2Back2Button = this.add.zone(954, 249, 36, 36);
		furniturecatalogPage11Secret1ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Buy3
		const furniturecatalogPage11Secret1ClipFrame2Buy3 = this.add.image(784, 414, "furniturecatalog", "furniturecatalog/page11Secret1ClipFrame2Buy3");
		furniturecatalogPage11Secret1ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Buy3Button
		const furniturecatalogPage11Secret1ClipFrame2Buy3Button = this.add.zone(784, 414, 152, 84);
		furniturecatalogPage11Secret1ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2Art2
		const furniturecatalogPage11Secret1ClipFrame2Art2 = this.add.image(629, 279, "furniturecatalog", "furniturecatalog/page11Secret1ClipFrame2Art2");
		furniturecatalogPage11Secret1ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage11Secret1ClipFrame2
		const furniturecatalogPage11Secret1ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage11Secret1ClipFrame2Prev1Button,
			furniturecatalogPage11Secret1ClipFrame2Art1,
			furniturecatalogPage11Secret1ClipFrame2Back2,
			furniturecatalogPage11Secret1ClipFrame2Back2Button,
			furniturecatalogPage11Secret1ClipFrame2Buy3,
			furniturecatalogPage11Secret1ClipFrame2Buy3Button,
			furniturecatalogPage11Secret1ClipFrame2Art2
		]);

		// furniturecatalogPage11Secret10Button
		const furniturecatalogPage11Secret10Button = this.add.zone(1104, 163, 74, 77);
		furniturecatalogPage11Secret10Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame1
		const furniturecatalogPage11Secret2ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Prev1Button
		const furniturecatalogPage11Secret2ClipFrame2Prev1Button = this.add.zone(526, 243, 477, 348);
		furniturecatalogPage11Secret2ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Art1
		const furniturecatalogPage11Secret2ClipFrame2Art1 = this.add.image(518, 230, "furniturecatalog", "furniturecatalog/page11Secret2ClipFrame2Art1");
		furniturecatalogPage11Secret2ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Back2
		const furniturecatalogPage11Secret2ClipFrame2Back2 = this.add.image(961, 244, "furniturecatalog", "furniturecatalog/page11Secret2ClipFrame2Back2");
		furniturecatalogPage11Secret2ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Back2Button
		const furniturecatalogPage11Secret2ClipFrame2Back2Button = this.add.zone(956, 241, 36, 36);
		furniturecatalogPage11Secret2ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Buy3
		const furniturecatalogPage11Secret2ClipFrame2Buy3 = this.add.image(797, 412, "furniturecatalog", "furniturecatalog/page11Secret2ClipFrame2Buy3");
		furniturecatalogPage11Secret2ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Buy3Button
		const furniturecatalogPage11Secret2ClipFrame2Buy3Button = this.add.zone(797, 412, 152, 84);
		furniturecatalogPage11Secret2ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2Art2
		const furniturecatalogPage11Secret2ClipFrame2Art2 = this.add.image(591, 258, "furniturecatalog", "furniturecatalog/page11Secret2ClipFrame2Art2");
		furniturecatalogPage11Secret2ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage11Secret2ClipFrame2
		const furniturecatalogPage11Secret2ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage11Secret2ClipFrame2Prev1Button,
			furniturecatalogPage11Secret2ClipFrame2Art1,
			furniturecatalogPage11Secret2ClipFrame2Back2,
			furniturecatalogPage11Secret2ClipFrame2Back2Button,
			furniturecatalogPage11Secret2ClipFrame2Buy3,
			furniturecatalogPage11Secret2ClipFrame2Buy3Button,
			furniturecatalogPage11Secret2ClipFrame2Art2
		]);

		// furniturecatalogPage11Secret11Button
		const furniturecatalogPage11Secret11Button = this.add.zone(1146, 423, 79, 74);
		furniturecatalogPage11Secret11Button.setOrigin(0, 0);

		// furniturecatalogPage11
		const furniturecatalogPage11 = this.add.container(0, 0, [
			furniturecatalogPage11Art1,
			furniturecatalogPage11Buy1,
			furniturecatalogPage11Buy1Button,
			furniturecatalogPage11Art2,
			furniturecatalogPage11Buy2,
			furniturecatalogPage11Buy2Button,
			furniturecatalogPage11Art3,
			furniturecatalogPage11Buy3,
			furniturecatalogPage11Buy3Button,
			furniturecatalogPage11Buy4,
			furniturecatalogPage11Buy4Button,
			furniturecatalogPage11Buy5,
			furniturecatalogPage11Buy5Button,
			furniturecatalogPage11Art4,
			furniturecatalogPage11Buy6,
			furniturecatalogPage11Buy6Button,
			furniturecatalogPage11Art5,
			furniturecatalogPage11Prev7,
			furniturecatalogPage11Prev7Button,
			furniturecatalogPage11Next8,
			furniturecatalogPage11Next8Button,
			furniturecatalogPage11Coins,
			furniturecatalogPage11Close9,
			furniturecatalogPage11Close9Button,
			furniturecatalogPage11Secret1ClipFrame1,
			furniturecatalogPage11Secret1ClipFrame2,
			furniturecatalogPage11Secret10Button,
			furniturecatalogPage11Secret2ClipFrame1,
			furniturecatalogPage11Secret2ClipFrame2,
			furniturecatalogPage11Secret11Button
		]);

		furniturecatalogPage11.visible = false;

		// furniturecatalogPage12Art1
		const furniturecatalogPage12Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page12Art1");
		furniturecatalogPage12Art1.setOrigin(0, 0);

		// furniturecatalogPage12Buy1
		const furniturecatalogPage12Buy1 = this.add.image(568, 171, "furniturecatalog", "furniturecatalog/page12Buy1");
		furniturecatalogPage12Buy1.setOrigin(0, 0);

		// furniturecatalogPage12Buy1Button
		const furniturecatalogPage12Buy1Button = this.add.zone(568, 171, 109, 61);
		furniturecatalogPage12Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage12Art2
		const furniturecatalogPage12Art2 = this.add.image(250, 161, "furniturecatalog", "furniturecatalog/page12Art2");
		furniturecatalogPage12Art2.setOrigin(0, 0);

		// furniturecatalogPage12Buy2
		const furniturecatalogPage12Buy2 = this.add.image(288, 665, "furniturecatalog", "furniturecatalog/page12Buy2");
		furniturecatalogPage12Buy2.setOrigin(0, 0);

		// furniturecatalogPage12Buy2Button
		const furniturecatalogPage12Buy2Button = this.add.zone(288, 665, 109, 61);
		furniturecatalogPage12Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage12Art3
		const furniturecatalogPage12Art3 = this.add.image(254, 587, "furniturecatalog", "furniturecatalog/page12Art3");
		furniturecatalogPage12Art3.setOrigin(0, 0);

		// furniturecatalogPage12Buy3
		const furniturecatalogPage12Buy3 = this.add.image(552, 661, "furniturecatalog", "furniturecatalog/page12Buy3");
		furniturecatalogPage12Buy3.setOrigin(0, 0);

		// furniturecatalogPage12Buy3Button
		const furniturecatalogPage12Buy3Button = this.add.zone(552, 661, 109, 61);
		furniturecatalogPage12Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage12Art4
		const furniturecatalogPage12Art4 = this.add.image(547, 583, "furniturecatalog", "furniturecatalog/page12Art4");
		furniturecatalogPage12Art4.setOrigin(0, 0);

		// furniturecatalogPage12Buy4
		const furniturecatalogPage12Buy4 = this.add.image(856, 661, "furniturecatalog", "furniturecatalog/page12Buy4");
		furniturecatalogPage12Buy4.setOrigin(0, 0);

		// furniturecatalogPage12Buy4Button
		const furniturecatalogPage12Buy4Button = this.add.zone(856, 661, 109, 61);
		furniturecatalogPage12Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage12Art5
		const furniturecatalogPage12Art5 = this.add.image(837, 573, "furniturecatalog", "furniturecatalog/page12Art5");
		furniturecatalogPage12Art5.setOrigin(0, 0);

		// furniturecatalogPage12Buy5
		const furniturecatalogPage12Buy5 = this.add.image(858, 163, "furniturecatalog", "furniturecatalog/page12Buy5");
		furniturecatalogPage12Buy5.setOrigin(0, 0);

		// furniturecatalogPage12Buy5Button
		const furniturecatalogPage12Buy5Button = this.add.zone(858, 163, 109, 61);
		furniturecatalogPage12Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage12Art6
		const furniturecatalogPage12Art6 = this.add.image(267, 147, "furniturecatalog", "furniturecatalog/page12Art6");
		furniturecatalogPage12Art6.setOrigin(0, 0);

		// furniturecatalogPage12Buy6
		const furniturecatalogPage12Buy6 = this.add.image(1138, 661, "furniturecatalog", "furniturecatalog/page12Buy6");
		furniturecatalogPage12Buy6.setOrigin(0, 0);

		// furniturecatalogPage12Buy6Button
		const furniturecatalogPage12Buy6Button = this.add.zone(1138, 661, 109, 61);
		furniturecatalogPage12Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage12Art7
		const furniturecatalogPage12Art7 = this.add.image(531, 40, "furniturecatalog", "furniturecatalog/page12Art7");
		furniturecatalogPage12Art7.setOrigin(0, 0);

		// furniturecatalogPage12Prev7
		const furniturecatalogPage12Prev7 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page12Prev7");
		furniturecatalogPage12Prev7.setOrigin(0, 0);

		// furniturecatalogPage12Prev7Button
		const furniturecatalogPage12Prev7Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage12Prev7Button.setOrigin(0, 0);

		// furniturecatalogPage12Next8
		const furniturecatalogPage12Next8 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page12Next8");
		furniturecatalogPage12Next8.setOrigin(0, 0);

		// furniturecatalogPage12Next8Button
		const furniturecatalogPage12Next8Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage12Next8Button.setOrigin(0, 0);

		// furniturecatalogPage12Coins
		const furniturecatalogPage12Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage12Close9
		const furniturecatalogPage12Close9 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page12Close9");
		furniturecatalogPage12Close9.setOrigin(0, 0);

		// furniturecatalogPage12Close9Button
		const furniturecatalogPage12Close9Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage12Close9Button.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame1
		const furniturecatalogPage12SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage12SecretClipFrame2Prev1Button
		const furniturecatalogPage12SecretClipFrame2Prev1Button = this.add.zone(520, 241, 477, 348);
		furniturecatalogPage12SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2Art1
		const furniturecatalogPage12SecretClipFrame2Art1 = this.add.image(516, 236, "furniturecatalog", "furniturecatalog/page12SecretClipFrame2Art1");
		furniturecatalogPage12SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2Back2
		const furniturecatalogPage12SecretClipFrame2Back2 = this.add.image(957, 250, "furniturecatalog", "furniturecatalog/page12SecretClipFrame2Back2");
		furniturecatalogPage12SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2Back2Button
		const furniturecatalogPage12SecretClipFrame2Back2Button = this.add.zone(952, 247, 36, 36);
		furniturecatalogPage12SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2Buy3
		const furniturecatalogPage12SecretClipFrame2Buy3 = this.add.image(795, 424, "furniturecatalog", "furniturecatalog/page12SecretClipFrame2Buy3");
		furniturecatalogPage12SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2Buy3Button
		const furniturecatalogPage12SecretClipFrame2Buy3Button = this.add.zone(795, 424, 146, 81);
		furniturecatalogPage12SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2Art2
		const furniturecatalogPage12SecretClipFrame2Art2 = this.add.image(583, 272, "furniturecatalog", "furniturecatalog/page12SecretClipFrame2Art2");
		furniturecatalogPage12SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage12SecretClipFrame2
		const furniturecatalogPage12SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage12SecretClipFrame2Prev1Button,
			furniturecatalogPage12SecretClipFrame2Art1,
			furniturecatalogPage12SecretClipFrame2Back2,
			furniturecatalogPage12SecretClipFrame2Back2Button,
			furniturecatalogPage12SecretClipFrame2Buy3,
			furniturecatalogPage12SecretClipFrame2Buy3Button,
			furniturecatalogPage12SecretClipFrame2Art2
		]);

		// furniturecatalogPage12Secret10Button
		const furniturecatalogPage12Secret10Button = this.add.zone(605, 390, 47, 64);
		furniturecatalogPage12Secret10Button.setOrigin(0, 0);

		// furniturecatalogPage12
		const furniturecatalogPage12 = this.add.container(0, 0, [
			furniturecatalogPage12Art1,
			furniturecatalogPage12Buy1,
			furniturecatalogPage12Buy1Button,
			furniturecatalogPage12Art2,
			furniturecatalogPage12Buy2,
			furniturecatalogPage12Buy2Button,
			furniturecatalogPage12Art3,
			furniturecatalogPage12Buy3,
			furniturecatalogPage12Buy3Button,
			furniturecatalogPage12Art4,
			furniturecatalogPage12Buy4,
			furniturecatalogPage12Buy4Button,
			furniturecatalogPage12Art5,
			furniturecatalogPage12Buy5,
			furniturecatalogPage12Buy5Button,
			furniturecatalogPage12Art6,
			furniturecatalogPage12Buy6,
			furniturecatalogPage12Buy6Button,
			furniturecatalogPage12Art7,
			furniturecatalogPage12Prev7,
			furniturecatalogPage12Prev7Button,
			furniturecatalogPage12Next8,
			furniturecatalogPage12Next8Button,
			furniturecatalogPage12Coins,
			furniturecatalogPage12Close9,
			furniturecatalogPage12Close9Button,
			furniturecatalogPage12SecretClipFrame1,
			furniturecatalogPage12SecretClipFrame2,
			furniturecatalogPage12Secret10Button
		]);

		furniturecatalogPage12.visible = false;

		// furniturecatalogPage13Art1
		const furniturecatalogPage13Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page13Art1");
		furniturecatalogPage13Art1.setOrigin(0, 0);

		// furniturecatalogPage13Buy1
		const furniturecatalogPage13Buy1 = this.add.image(1138, 595, "furniturecatalog", "furniturecatalog/page13Buy1");
		furniturecatalogPage13Buy1.setOrigin(0, 0);

		// furniturecatalogPage13Buy1Button
		const furniturecatalogPage13Buy1Button = this.add.zone(1138, 595, 109, 61);
		furniturecatalogPage13Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage13Art2
		const furniturecatalogPage13Art2 = this.add.image(794, 154, "furniturecatalog", "furniturecatalog/page13Art2");
		furniturecatalogPage13Art2.setOrigin(0, 0);

		// furniturecatalogPage13Buy2
		const furniturecatalogPage13Buy2 = this.add.image(854, 403, "furniturecatalog", "furniturecatalog/page13Buy2");
		furniturecatalogPage13Buy2.setOrigin(0, 0);

		// furniturecatalogPage13Buy2Button
		const furniturecatalogPage13Buy2Button = this.add.zone(854, 403, 109, 60);
		furniturecatalogPage13Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage13Art3
		const furniturecatalogPage13Art3 = this.add.image(819, 182, "furniturecatalog", "furniturecatalog/page13Art3");
		furniturecatalogPage13Art3.setOrigin(0, 0);

		// furniturecatalogPage13Buy3
		const furniturecatalogPage13Buy3 = this.add.image(1133, 403, "furniturecatalog", "furniturecatalog/page13Buy3");
		furniturecatalogPage13Buy3.setOrigin(0, 0);

		// furniturecatalogPage13Buy3Button
		const furniturecatalogPage13Buy3Button = this.add.zone(1133, 403, 109, 60);
		furniturecatalogPage13Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage13Art4
		const furniturecatalogPage13Art4 = this.add.image(227, 151, "furniturecatalog", "furniturecatalog/page13Art4");
		furniturecatalogPage13Art4.setOrigin(0, 0);

		// furniturecatalogPage13Buy4
		const furniturecatalogPage13Buy4 = this.add.image(582, 271, "furniturecatalog", "furniturecatalog/page13Buy4");
		furniturecatalogPage13Buy4.setOrigin(0, 0);

		// furniturecatalogPage13Buy4Button
		const furniturecatalogPage13Buy4Button = this.add.zone(582, 271, 109, 60);
		furniturecatalogPage13Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage13Art5
		const furniturecatalogPage13Art5 = this.add.image(227, 246, "furniturecatalog", "furniturecatalog/page13Art5");
		furniturecatalogPage13Art5.setOrigin(0, 0);

		// furniturecatalogPage13Buy5
		const furniturecatalogPage13Buy5 = this.add.image(287, 662, "furniturecatalog", "furniturecatalog/page13Buy5");
		furniturecatalogPage13Buy5.setOrigin(0, 0);

		// furniturecatalogPage13Buy5Button
		const furniturecatalogPage13Buy5Button = this.add.zone(287, 662, 109, 61);
		furniturecatalogPage13Buy5Button.setOrigin(0, 0);

		// furniturecatalogPage13Art6
		const furniturecatalogPage13Art6 = this.add.image(243, 433, "furniturecatalog", "furniturecatalog/page13Art6");
		furniturecatalogPage13Art6.setOrigin(0, 0);

		// furniturecatalogPage13Buy6
		const furniturecatalogPage13Buy6 = this.add.image(561, 662, "furniturecatalog", "furniturecatalog/page13Buy6");
		furniturecatalogPage13Buy6.setOrigin(0, 0);

		// furniturecatalogPage13Buy6Button
		const furniturecatalogPage13Buy6Button = this.add.zone(561, 662, 108, 61);
		furniturecatalogPage13Buy6Button.setOrigin(0, 0);

		// furniturecatalogPage13Art7
		const furniturecatalogPage13Art7 = this.add.image(217, 40, "furniturecatalog", "furniturecatalog/page13Art7");
		furniturecatalogPage13Art7.setOrigin(0, 0);

		// furniturecatalogPage13Prev7
		const furniturecatalogPage13Prev7 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page13Prev7");
		furniturecatalogPage13Prev7.setOrigin(0, 0);

		// furniturecatalogPage13Prev7Button
		const furniturecatalogPage13Prev7Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage13Prev7Button.setOrigin(0, 0);

		// furniturecatalogPage13Next8
		const furniturecatalogPage13Next8 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page13Next8");
		furniturecatalogPage13Next8.setOrigin(0, 0);

		// furniturecatalogPage13Next8Button
		const furniturecatalogPage13Next8Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage13Next8Button.setOrigin(0, 0);

		// furniturecatalogPage13Coins
		const furniturecatalogPage13Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage13Close9
		const furniturecatalogPage13Close9 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page13Close9");
		furniturecatalogPage13Close9.setOrigin(0, 0);

		// furniturecatalogPage13Close9Button
		const furniturecatalogPage13Close9Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage13Close9Button.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame1
		const furniturecatalogPage13Secret2ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Prev1Button
		const furniturecatalogPage13Secret2ClipFrame2Prev1Button = this.add.zone(490, 226, 532, 388);
		furniturecatalogPage13Secret2ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Art1
		const furniturecatalogPage13Secret2ClipFrame2Art1 = this.add.image(488, 223, "furniturecatalog", "furniturecatalog/page13Secret2ClipFrame2Art1");
		furniturecatalogPage13Secret2ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Back2
		const furniturecatalogPage13Secret2ClipFrame2Back2 = this.add.image(985, 237, "furniturecatalog", "furniturecatalog/page13Secret2ClipFrame2Back2");
		furniturecatalogPage13Secret2ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Back2Button
		const furniturecatalogPage13Secret2ClipFrame2Back2Button = this.add.zone(981, 234, 33, 34);
		furniturecatalogPage13Secret2ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Buy3
		const furniturecatalogPage13Secret2ClipFrame2Buy3 = this.add.image(764, 250, "furniturecatalog", "furniturecatalog/page13Secret2ClipFrame2Buy3");
		furniturecatalogPage13Secret2ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Buy3Button
		const furniturecatalogPage13Secret2ClipFrame2Buy3Button = this.add.zone(764, 250, 140, 78);
		furniturecatalogPage13Secret2ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2Art2
		const furniturecatalogPage13Secret2ClipFrame2Art2 = this.add.image(543, 273, "furniturecatalog", "furniturecatalog/page13Secret2ClipFrame2Art2");
		furniturecatalogPage13Secret2ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage13Secret2ClipFrame2
		const furniturecatalogPage13Secret2ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage13Secret2ClipFrame2Prev1Button,
			furniturecatalogPage13Secret2ClipFrame2Art1,
			furniturecatalogPage13Secret2ClipFrame2Back2,
			furniturecatalogPage13Secret2ClipFrame2Back2Button,
			furniturecatalogPage13Secret2ClipFrame2Buy3,
			furniturecatalogPage13Secret2ClipFrame2Buy3Button,
			furniturecatalogPage13Secret2ClipFrame2Art2
		]);

		// furniturecatalogPage13SecretClipFrame1
		const furniturecatalogPage13SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage13SecretClipFrame2Prev1Button
		const furniturecatalogPage13SecretClipFrame2Prev1Button = this.add.zone(520, 241, 477, 348);
		furniturecatalogPage13SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2Art1
		const furniturecatalogPage13SecretClipFrame2Art1 = this.add.image(516, 236, "furniturecatalog", "furniturecatalog/page13SecretClipFrame2Art1");
		furniturecatalogPage13SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2Back2
		const furniturecatalogPage13SecretClipFrame2Back2 = this.add.image(957, 250, "furniturecatalog", "furniturecatalog/page13SecretClipFrame2Back2");
		furniturecatalogPage13SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2Back2Button
		const furniturecatalogPage13SecretClipFrame2Back2Button = this.add.zone(952, 247, 36, 36);
		furniturecatalogPage13SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2Art2
		const furniturecatalogPage13SecretClipFrame2Art2 = this.add.image(551, 293, "furniturecatalog", "furniturecatalog/page13SecretClipFrame2Art2");
		furniturecatalogPage13SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2Buy3
		const furniturecatalogPage13SecretClipFrame2Buy3 = this.add.image(795, 430, "furniturecatalog", "furniturecatalog/page13SecretClipFrame2Buy3");
		furniturecatalogPage13SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2Buy3Button
		const furniturecatalogPage13SecretClipFrame2Buy3Button = this.add.zone(795, 430, 146, 82);
		furniturecatalogPage13SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage13SecretClipFrame2
		const furniturecatalogPage13SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage13SecretClipFrame2Prev1Button,
			furniturecatalogPage13SecretClipFrame2Art1,
			furniturecatalogPage13SecretClipFrame2Back2,
			furniturecatalogPage13SecretClipFrame2Back2Button,
			furniturecatalogPage13SecretClipFrame2Art2,
			furniturecatalogPage13SecretClipFrame2Buy3,
			furniturecatalogPage13SecretClipFrame2Buy3Button
		]);

		// furniturecatalogPage13Secret10Button
		const furniturecatalogPage13Secret10Button = this.add.zone(991, 666, 47, 56);
		furniturecatalogPage13Secret10Button.setOrigin(0, 0);

		// furniturecatalogPage13Secret11Button
		const furniturecatalogPage13Secret11Button = this.add.zone(318, 431, 53, 68);
		furniturecatalogPage13Secret11Button.setOrigin(0, 0);

		// furniturecatalogPage13
		const furniturecatalogPage13 = this.add.container(0, 0, [
			furniturecatalogPage13Art1,
			furniturecatalogPage13Buy1,
			furniturecatalogPage13Buy1Button,
			furniturecatalogPage13Art2,
			furniturecatalogPage13Buy2,
			furniturecatalogPage13Buy2Button,
			furniturecatalogPage13Art3,
			furniturecatalogPage13Buy3,
			furniturecatalogPage13Buy3Button,
			furniturecatalogPage13Art4,
			furniturecatalogPage13Buy4,
			furniturecatalogPage13Buy4Button,
			furniturecatalogPage13Art5,
			furniturecatalogPage13Buy5,
			furniturecatalogPage13Buy5Button,
			furniturecatalogPage13Art6,
			furniturecatalogPage13Buy6,
			furniturecatalogPage13Buy6Button,
			furniturecatalogPage13Art7,
			furniturecatalogPage13Prev7,
			furniturecatalogPage13Prev7Button,
			furniturecatalogPage13Next8,
			furniturecatalogPage13Next8Button,
			furniturecatalogPage13Coins,
			furniturecatalogPage13Close9,
			furniturecatalogPage13Close9Button,
			furniturecatalogPage13Secret2ClipFrame1,
			furniturecatalogPage13Secret2ClipFrame2,
			furniturecatalogPage13SecretClipFrame1,
			furniturecatalogPage13SecretClipFrame2,
			furniturecatalogPage13Secret10Button,
			furniturecatalogPage13Secret11Button
		]);

		furniturecatalogPage13.visible = false;

		// furniturecatalogPage14Art1
		const furniturecatalogPage14Art1 = this.add.image(178, 36, "furniturecatalog", "furniturecatalog/page14Art1");
		furniturecatalogPage14Art1.setOrigin(0, 0);

		// furniturecatalogPage14Buy1
		const furniturecatalogPage14Buy1 = this.add.image(895, 620, "furniturecatalog", "furniturecatalog/page14Buy1");
		furniturecatalogPage14Buy1.setOrigin(0, 0);

		// furniturecatalogPage14Buy1Button
		const furniturecatalogPage14Buy1Button = this.add.zone(895, 620, 109, 61);
		furniturecatalogPage14Buy1Button.setOrigin(0, 0);

		// furniturecatalogPage14Art2
		const furniturecatalogPage14Art2 = this.add.image(309, 483, "furniturecatalog", "furniturecatalog/page14Art2");
		furniturecatalogPage14Art2.setOrigin(0, 0);

		// furniturecatalogPage14Buy2
		const furniturecatalogPage14Buy2 = this.add.image(579, 482, "furniturecatalog", "furniturecatalog/page14Buy2");
		furniturecatalogPage14Buy2.setOrigin(0, 0);

		// furniturecatalogPage14Buy2Button
		const furniturecatalogPage14Buy2Button = this.add.zone(579, 482, 109, 61);
		furniturecatalogPage14Buy2Button.setOrigin(0, 0);

		// furniturecatalogPage14Art3
		const furniturecatalogPage14Art3 = this.add.image(218, 149, "furniturecatalog", "furniturecatalog/page14Art3");
		furniturecatalogPage14Art3.setOrigin(0, 0);

		// furniturecatalogPage14Buy3
		const furniturecatalogPage14Buy3 = this.add.image(581, 340, "furniturecatalog", "furniturecatalog/page14Buy3");
		furniturecatalogPage14Buy3.setOrigin(0, 0);

		// furniturecatalogPage14Buy3Button
		const furniturecatalogPage14Buy3Button = this.add.zone(581, 340, 109, 61);
		furniturecatalogPage14Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage14Art4
		const furniturecatalogPage14Art4 = this.add.image(538, 149, "furniturecatalog", "furniturecatalog/page14Art4");
		furniturecatalogPage14Art4.setOrigin(0, 0);

		// furniturecatalogPage14Buy4
		const furniturecatalogPage14Buy4 = this.add.image(1078, 304, "furniturecatalog", "furniturecatalog/page14Buy4");
		furniturecatalogPage14Buy4.setOrigin(0, 0);

		// furniturecatalogPage14Buy4Button
		const furniturecatalogPage14Buy4Button = this.add.zone(1078, 304, 109, 61);
		furniturecatalogPage14Buy4Button.setOrigin(0, 0);

		// furniturecatalogPage14Art5
		const furniturecatalogPage14Art5 = this.add.image(217, 40, "furniturecatalog", "furniturecatalog/page14Art5");
		furniturecatalogPage14Art5.setOrigin(0, 0);

		// furniturecatalogPage14Prev5
		const furniturecatalogPage14Prev5 = this.add.image(190, 590, "furniturecatalog", "furniturecatalog/page14Prev5");
		furniturecatalogPage14Prev5.setOrigin(0, 0);

		// furniturecatalogPage14Prev5Button
		const furniturecatalogPage14Prev5Button = this.add.zone(190, 590, 131, 222);
		furniturecatalogPage14Prev5Button.setOrigin(0, 0);

		// furniturecatalogPage14Next6
		const furniturecatalogPage14Next6 = this.add.image(1224, 590, "furniturecatalog", "furniturecatalog/page14Next6");
		furniturecatalogPage14Next6.setOrigin(0, 0);

		// furniturecatalogPage14Next6Button
		const furniturecatalogPage14Next6Button = this.add.zone(1201, 590, 131, 222);
		furniturecatalogPage14Next6Button.setOrigin(0, 0);

		// furniturecatalogPage14Coins
		const furniturecatalogPage14Coins = this.add.text(587.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage14Close7
		const furniturecatalogPage14Close7 = this.add.image(1223, 41, "furniturecatalog", "furniturecatalog/page14Close7");
		furniturecatalogPage14Close7.setOrigin(0, 0);

		// furniturecatalogPage14Close7Button
		const furniturecatalogPage14Close7Button = this.add.zone(1203, 41, 129, 223);
		furniturecatalogPage14Close7Button.setOrigin(0, 0);

		// furniturecatalogPage14Secret8Button
		const furniturecatalogPage14Secret8Button = this.add.zone(526, 573, 53, 38);
		furniturecatalogPage14Secret8Button.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame1
		const furniturecatalogPage14SecretClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage14SecretClipFrame2Prev1Button
		const furniturecatalogPage14SecretClipFrame2Prev1Button = this.add.zone(520, 241, 477, 348);
		furniturecatalogPage14SecretClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2Art1
		const furniturecatalogPage14SecretClipFrame2Art1 = this.add.image(516, 236, "furniturecatalog", "furniturecatalog/page14SecretClipFrame2Art1");
		furniturecatalogPage14SecretClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2Back2
		const furniturecatalogPage14SecretClipFrame2Back2 = this.add.image(959, 250, "furniturecatalog", "furniturecatalog/page14SecretClipFrame2Back2");
		furniturecatalogPage14SecretClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2Back2Button
		const furniturecatalogPage14SecretClipFrame2Back2Button = this.add.zone(954, 247, 36, 36);
		furniturecatalogPage14SecretClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2Buy3
		const furniturecatalogPage14SecretClipFrame2Buy3 = this.add.image(794, 434, "furniturecatalog", "furniturecatalog/page14SecretClipFrame2Buy3");
		furniturecatalogPage14SecretClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2Buy3Button
		const furniturecatalogPage14SecretClipFrame2Buy3Button = this.add.zone(794, 434, 152, 84);
		furniturecatalogPage14SecretClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2Art2
		const furniturecatalogPage14SecretClipFrame2Art2 = this.add.image(571, 267, "furniturecatalog", "furniturecatalog/page14SecretClipFrame2Art2");
		furniturecatalogPage14SecretClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage14SecretClipFrame2
		const furniturecatalogPage14SecretClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage14SecretClipFrame2Prev1Button,
			furniturecatalogPage14SecretClipFrame2Art1,
			furniturecatalogPage14SecretClipFrame2Back2,
			furniturecatalogPage14SecretClipFrame2Back2Button,
			furniturecatalogPage14SecretClipFrame2Buy3,
			furniturecatalogPage14SecretClipFrame2Buy3Button,
			furniturecatalogPage14SecretClipFrame2Art2
		]);

		// furniturecatalogPage14Secret1ClipFrame1
		const furniturecatalogPage14Secret1ClipFrame1 = this.add.container(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Prev1Button
		const furniturecatalogPage14Secret1ClipFrame2Prev1Button = this.add.zone(524, 277, 477, 348);
		furniturecatalogPage14Secret1ClipFrame2Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Art1
		const furniturecatalogPage14Secret1ClipFrame2Art1 = this.add.image(521, 272, "furniturecatalog", "furniturecatalog/page14Secret1ClipFrame2Art1");
		furniturecatalogPage14Secret1ClipFrame2Art1.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Back2
		const furniturecatalogPage14Secret1ClipFrame2Back2 = this.add.image(961, 287, "furniturecatalog", "furniturecatalog/page14Secret1ClipFrame2Back2");
		furniturecatalogPage14Secret1ClipFrame2Back2.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Back2Button
		const furniturecatalogPage14Secret1ClipFrame2Back2Button = this.add.zone(956, 283, 36, 36);
		furniturecatalogPage14Secret1ClipFrame2Back2Button.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Buy3
		const furniturecatalogPage14Secret1ClipFrame2Buy3 = this.add.image(760, 470, "furniturecatalog", "furniturecatalog/page14Secret1ClipFrame2Buy3");
		furniturecatalogPage14Secret1ClipFrame2Buy3.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Buy3Button
		const furniturecatalogPage14Secret1ClipFrame2Buy3Button = this.add.zone(760, 470, 152, 84);
		furniturecatalogPage14Secret1ClipFrame2Buy3Button.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2Art2
		const furniturecatalogPage14Secret1ClipFrame2Art2 = this.add.image(593, 286, "furniturecatalog", "furniturecatalog/page14Secret1ClipFrame2Art2");
		furniturecatalogPage14Secret1ClipFrame2Art2.setOrigin(0, 0);

		// furniturecatalogPage14Secret1ClipFrame2
		const furniturecatalogPage14Secret1ClipFrame2 = this.add.container(0, 0, [
			furniturecatalogPage14Secret1ClipFrame2Prev1Button,
			furniturecatalogPage14Secret1ClipFrame2Art1,
			furniturecatalogPage14Secret1ClipFrame2Back2,
			furniturecatalogPage14Secret1ClipFrame2Back2Button,
			furniturecatalogPage14Secret1ClipFrame2Buy3,
			furniturecatalogPage14Secret1ClipFrame2Buy3Button,
			furniturecatalogPage14Secret1ClipFrame2Art2
		]);

		// furniturecatalogPage14Secret9Button
		const furniturecatalogPage14Secret9Button = this.add.zone(468, 216, 21, 24);
		furniturecatalogPage14Secret9Button.setOrigin(0, 0);

		// furniturecatalogPage14
		const furniturecatalogPage14 = this.add.container(0, 0, [
			furniturecatalogPage14Art1,
			furniturecatalogPage14Buy1,
			furniturecatalogPage14Buy1Button,
			furniturecatalogPage14Art2,
			furniturecatalogPage14Buy2,
			furniturecatalogPage14Buy2Button,
			furniturecatalogPage14Art3,
			furniturecatalogPage14Buy3,
			furniturecatalogPage14Buy3Button,
			furniturecatalogPage14Art4,
			furniturecatalogPage14Buy4,
			furniturecatalogPage14Buy4Button,
			furniturecatalogPage14Art5,
			furniturecatalogPage14Prev5,
			furniturecatalogPage14Prev5Button,
			furniturecatalogPage14Next6,
			furniturecatalogPage14Next6Button,
			furniturecatalogPage14Coins,
			furniturecatalogPage14Close7,
			furniturecatalogPage14Close7Button,
			furniturecatalogPage14Secret8Button,
			furniturecatalogPage14SecretClipFrame1,
			furniturecatalogPage14SecretClipFrame2,
			furniturecatalogPage14Secret1ClipFrame1,
			furniturecatalogPage14Secret1ClipFrame2,
			furniturecatalogPage14Secret9Button
		]);

		furniturecatalogPage14.visible = false;

		// furniturecatalogPage15Art1
		const furniturecatalogPage15Art1 = this.add.image(479, 34, "furniturecatalog", "furniturecatalog/page15Art1");
		furniturecatalogPage15Art1.setOrigin(0, 0);

		// furniturecatalogPage15Prev1
		const furniturecatalogPage15Prev1 = this.add.image(490, 589, "furniturecatalog", "furniturecatalog/page15Prev1");
		furniturecatalogPage15Prev1.setOrigin(0, 0);

		// furniturecatalogPage15Prev1Button
		const furniturecatalogPage15Prev1Button = this.add.zone(490, 589, 131, 222);
		furniturecatalogPage15Prev1Button.setOrigin(0, 0);

		// furniturecatalogPage15Coins
		const furniturecatalogPage15Coins = this.add.text(261.4, 836.2, "YOUR COINS: " + coins, {
			fontFamily: "CCComicrazyItalic",
			fontSize: "32px",
			color: "#ffffff",
			align: "right",
			fixedWidth: 742.5,
			stroke: "#000000",
			strokeThickness: 6
		});

		// furniturecatalogPage15Close2
		const furniturecatalogPage15Close2 = this.add.image(492, 39, "furniturecatalog", "furniturecatalog/page15Close2");
		furniturecatalogPage15Close2.setOrigin(0, 0);

		// furniturecatalogPage15Close2Button
		const furniturecatalogPage15Close2Button = this.add.zone(492, 39, 129, 223);
		furniturecatalogPage15Close2Button.setOrigin(0, 0);

		// furniturecatalogPage15
		const furniturecatalogPage15 = this.add.container(0, 0, [
			furniturecatalogPage15Art1,
			furniturecatalogPage15Prev1,
			furniturecatalogPage15Prev1Button,
			furniturecatalogPage15Coins,
			furniturecatalogPage15Close2,
			furniturecatalogPage15Close2Button
		]);

		furniturecatalogPage15.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			furniturecatalogPage1,
			furniturecatalogPage2,
			furniturecatalogPage3,
			furniturecatalogPage4,
			furniturecatalogPage5,
			furniturecatalogPage6,
			furniturecatalogPage7,
			furniturecatalogPage8,
			furniturecatalogPage9,
			furniturecatalogPage10,
			furniturecatalogPage11,
			furniturecatalogPage12,
			furniturecatalogPage13,
			furniturecatalogPage14,
			furniturecatalogPage15
		];
		this.catalogClips = {
			page2ItembuiltClip: createCatalogClip(1, [furniturecatalogPage2ItembuiltClipFrame1, furniturecatalogPage2ItembuiltClipFrame2, furniturecatalogPage2ItembuiltClipFrame3, furniturecatalogPage2ItembuiltClipFrame4, furniturecatalogPage2ItembuiltClipFrame5, furniturecatalogPage2ItembuiltClipFrame6, furniturecatalogPage2ItembuiltClipFrame7, furniturecatalogPage2ItembuiltClipFrame8, furniturecatalogPage2ItembuiltClipFrame9, furniturecatalogPage2ItembuiltClipFrame10, furniturecatalogPage2ItembuiltClipFrame11, furniturecatalogPage2ItembuiltClipFrame12, furniturecatalogPage2ItembuiltClipFrame13, furniturecatalogPage2ItembuiltClipFrame14, furniturecatalogPage2ItembuiltClipFrame15, furniturecatalogPage2ItembuiltClipFrame16, furniturecatalogPage2ItembuiltClipFrame17, furniturecatalogPage2ItembuiltClipFrame18, furniturecatalogPage2ItembuiltClipFrame19, furniturecatalogPage2ItembuiltClipFrame20, furniturecatalogPage2ItembuiltClipFrame21, furniturecatalogPage2ItembuiltClipFrame22, furniturecatalogPage2ItembuiltClipFrame23, furniturecatalogPage2ItembuiltClipFrame24, furniturecatalogPage2ItembuiltClipFrame25, furniturecatalogPage2ItembuiltClipFrame26, furniturecatalogPage2ItembuiltClipFrame27, furniturecatalogPage2ItembuiltClipFrame28, furniturecatalogPage2ItembuiltClipFrame29, furniturecatalogPage2ItembuiltClipFrame30, furniturecatalogPage2ItembuiltClipFrame31, furniturecatalogPage2ItembuiltClipFrame32, furniturecatalogPage2ItembuiltClipFrame33, furniturecatalogPage2ItembuiltClipFrame34, furniturecatalogPage2ItembuiltClipFrame35, furniturecatalogPage2ItembuiltClipFrame36, furniturecatalogPage2ItembuiltClipFrame37, furniturecatalogPage2ItembuiltClipFrame38, furniturecatalogPage2ItembuiltClipFrame39, furniturecatalogPage2ItembuiltClipFrame40, furniturecatalogPage2ItembuiltClipFrame41, furniturecatalogPage2ItembuiltClipFrame42, furniturecatalogPage2ItembuiltClipFrame43, furniturecatalogPage2ItembuiltClipFrame44, furniturecatalogPage2ItembuiltClipFrame45]),
			page4SecretClip: createCatalogClip(3, [furniturecatalogPage4SecretClipFrame1, furniturecatalogPage4SecretClipFrame2]),
			page6SecretClip: createCatalogClip(5, [furniturecatalogPage6SecretClipFrame1, furniturecatalogPage6SecretClipFrame2]),
			page7Secret2Clip: createCatalogClip(6, [furniturecatalogPage7Secret2ClipFrame1, furniturecatalogPage7Secret2ClipFrame2]),
			page7Secret1Clip: createCatalogClip(6, [furniturecatalogPage7Secret1ClipFrame1, furniturecatalogPage7Secret1ClipFrame2]),
			page7SecretClip: createCatalogClip(6, [furniturecatalogPage7SecretClipFrame1, furniturecatalogPage7SecretClipFrame2]),
			page7Secret3Clip: createCatalogClip(6, [furniturecatalogPage7Secret3ClipFrame1, furniturecatalogPage7Secret3ClipFrame2]),
			page8SecretClip: createCatalogClip(7, [furniturecatalogPage8SecretClipFrame1, furniturecatalogPage8SecretClipFrame2]),
			page8Secret1Clip: createCatalogClip(7, [furniturecatalogPage8Secret1ClipFrame1, furniturecatalogPage8Secret1ClipFrame2]),
			page8Secret2Clip: createCatalogClip(7, [furniturecatalogPage8Secret2ClipFrame1, furniturecatalogPage8Secret2ClipFrame2]),
			page8Secret3Clip: createCatalogClip(7, [furniturecatalogPage8Secret3ClipFrame1, furniturecatalogPage8Secret3ClipFrame2]),
			page8Secret4Clip: createCatalogClip(7, [furniturecatalogPage8Secret4ClipFrame1, furniturecatalogPage8Secret4ClipFrame2]),
			page9Secret2Clip: createCatalogClip(8, [furniturecatalogPage9Secret2ClipFrame1, furniturecatalogPage9Secret2ClipFrame2]),
			page9SecretClip: createCatalogClip(8, [furniturecatalogPage9SecretClipFrame1, furniturecatalogPage9SecretClipFrame2]),
			page9Secret1Clip: createCatalogClip(8, [furniturecatalogPage9Secret1ClipFrame1, furniturecatalogPage9Secret1ClipFrame2]),
			page10SecretClip: createCatalogClip(9, [furniturecatalogPage10SecretClipFrame1, furniturecatalogPage10SecretClipFrame2]),
			page11Secret1Clip: createCatalogClip(10, [furniturecatalogPage11Secret1ClipFrame1, furniturecatalogPage11Secret1ClipFrame2]),
			page11Secret2Clip: createCatalogClip(10, [furniturecatalogPage11Secret2ClipFrame1, furniturecatalogPage11Secret2ClipFrame2]),
			page12SecretClip: createCatalogClip(11, [furniturecatalogPage12SecretClipFrame1, furniturecatalogPage12SecretClipFrame2]),
			page13Secret2Clip: createCatalogClip(12, [furniturecatalogPage13Secret2ClipFrame1, furniturecatalogPage13Secret2ClipFrame2]),
			page13SecretClip: createCatalogClip(12, [furniturecatalogPage13SecretClipFrame1, furniturecatalogPage13SecretClipFrame2]),
			page14SecretClip: createCatalogClip(13, [furniturecatalogPage14SecretClipFrame1, furniturecatalogPage14SecretClipFrame2]),
			page14Secret1Clip: createCatalogClip(13, [furniturecatalogPage14Secret1ClipFrame1, furniturecatalogPage14Secret1ClipFrame2])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, furniturecatalogPage15Close2Button, "furniturecatalog/page15Close2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage15Prev1Button, "furniturecatalog/page15Prev1Hit", 4);
		furniturecatalogPage14Secret9Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage14Secret1ClipFrame2Buy3Button, "furniturecatalog/page14Secret1ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Secret1ClipFrame2Back2Button, "furniturecatalog/page14Secret1ClipFrame2Back2Hit", 4);
		furniturecatalogPage14Secret1ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage14SecretClipFrame2Buy3Button, "furniturecatalog/page14SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14SecretClipFrame2Back2Button, "furniturecatalog/page14SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage14SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		furniturecatalogPage14Secret8Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage14Close7Button, "furniturecatalog/page14Close7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Next6Button, "furniturecatalog/page14Next6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Prev5Button, "furniturecatalog/page14Prev5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Buy4Button, "furniturecatalog/page14Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Buy3Button, "furniturecatalog/page14Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Buy2Button, "furniturecatalog/page14Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage14Buy1Button, "furniturecatalog/page14Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Secret11Button, "furniturecatalog/page13Secret11Hit", 4);
		furniturecatalogPage13Secret10Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage13SecretClipFrame2Buy3Button, "furniturecatalog/page13SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13SecretClipFrame2Back2Button, "furniturecatalog/page13SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage13SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage13Secret2ClipFrame2Buy3Button, "furniturecatalog/page13Secret2ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Secret2ClipFrame2Back2Button, "furniturecatalog/page13Secret2ClipFrame2Back2Hit", 4);
		furniturecatalogPage13Secret2ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage13Close9Button, "furniturecatalog/page13Close9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Next8Button, "furniturecatalog/page13Next8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Prev7Button, "furniturecatalog/page13Prev7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Buy6Button, "furniturecatalog/page13Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Buy5Button, "furniturecatalog/page13Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Buy4Button, "furniturecatalog/page13Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Buy3Button, "furniturecatalog/page13Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Buy2Button, "furniturecatalog/page13Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage13Buy1Button, "furniturecatalog/page13Buy1Hit", 4);
		furniturecatalogPage12Secret10Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage12SecretClipFrame2Buy3Button, "furniturecatalog/page12SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12SecretClipFrame2Back2Button, "furniturecatalog/page12SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage12SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage12Close9Button, "furniturecatalog/page12Close9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Next8Button, "furniturecatalog/page12Next8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Prev7Button, "furniturecatalog/page12Prev7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Buy6Button, "furniturecatalog/page12Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Buy5Button, "furniturecatalog/page12Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Buy4Button, "furniturecatalog/page12Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Buy3Button, "furniturecatalog/page12Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Buy2Button, "furniturecatalog/page12Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage12Buy1Button, "furniturecatalog/page12Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Secret11Button, "furniturecatalog/page11Secret11Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Secret2ClipFrame2Buy3Button, "furniturecatalog/page11Secret2ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Secret2ClipFrame2Back2Button, "furniturecatalog/page11Secret2ClipFrame2Back2Hit", 4);
		furniturecatalogPage11Secret2ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage11Secret10Button, "furniturecatalog/page11Secret10Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Secret1ClipFrame2Buy3Button, "furniturecatalog/page11Secret1ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Secret1ClipFrame2Back2Button, "furniturecatalog/page11Secret1ClipFrame2Back2Hit", 4);
		furniturecatalogPage11Secret1ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage11Close9Button, "furniturecatalog/page11Close9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Next8Button, "furniturecatalog/page11Next8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Prev7Button, "furniturecatalog/page11Prev7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Buy6Button, "furniturecatalog/page11Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Buy5Button, "furniturecatalog/page11Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Buy4Button, "furniturecatalog/page11Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Buy3Button, "furniturecatalog/page11Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Buy2Button, "furniturecatalog/page11Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage11Buy1Button, "furniturecatalog/page11Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Secret10Button, "furniturecatalog/page10Secret10Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10SecretClipFrame2Buy3Button, "furniturecatalog/page10SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10SecretClipFrame2Back2Button, "furniturecatalog/page10SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage10SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage10Close9Button, "furniturecatalog/page10Close9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Next8Button, "furniturecatalog/page10Next8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Prev7Button, "furniturecatalog/page10Prev7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Buy6Button, "furniturecatalog/page10Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Buy5Button, "furniturecatalog/page10Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Buy4Button, "furniturecatalog/page10Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Buy3Button, "furniturecatalog/page10Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Buy2Button, "furniturecatalog/page10Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage10Buy1Button, "furniturecatalog/page10Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Secret1ClipFrame2Buy3Button, "furniturecatalog/page9Secret1ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Secret1ClipFrame2Back2Button, "furniturecatalog/page9Secret1ClipFrame2Back2Hit", 4);
		furniturecatalogPage9Secret1ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage9SecretClipFrame2Buy3Button, "furniturecatalog/page9SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9SecretClipFrame2Back2Button, "furniturecatalog/page9SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage9SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage9Close10Button, "furniturecatalog/page9Close10Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Next9Button, "furniturecatalog/page9Next9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Prev8Button, "furniturecatalog/page9Prev8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Secret7Button, "furniturecatalog/page9Secret7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Secret6Button, "furniturecatalog/page9Secret6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Buy5Button, "furniturecatalog/page9Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Buy4Button, "furniturecatalog/page9Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Buy3Button, "furniturecatalog/page9Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Buy2Button, "furniturecatalog/page9Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage9Buy1Button, "furniturecatalog/page9Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret15Button, "furniturecatalog/page8Secret15Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret4ClipFrame2Buy3Button, "furniturecatalog/page8Secret4ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret4ClipFrame2Back2Button, "furniturecatalog/page8Secret4ClipFrame2Back2Hit", 4);
		furniturecatalogPage8Secret4ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage8Secret3ClipFrame2Buy3Button, "furniturecatalog/page8Secret3ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret3ClipFrame2Back2Button, "furniturecatalog/page8Secret3ClipFrame2Back2Hit", 4);
		furniturecatalogPage8Secret3ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage8Secret2ClipFrame2Buy3Button, "furniturecatalog/page8Secret2ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret2ClipFrame2Back2Button, "furniturecatalog/page8Secret2ClipFrame2Back2Hit", 4);
		furniturecatalogPage8Secret2ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage8Secret1ClipFrame2Buy3Button, "furniturecatalog/page8Secret1ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret1ClipFrame2Back2Button, "furniturecatalog/page8Secret1ClipFrame2Back2Hit", 4);
		furniturecatalogPage8Secret1ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage8SecretClipFrame2Buy3Button, "furniturecatalog/page8SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8SecretClipFrame2Back2Button, "furniturecatalog/page8SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage8SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage8Close14Button, "furniturecatalog/page8Close14Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Next13Button, "furniturecatalog/page8Next13Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Prev12Button, "furniturecatalog/page8Prev12Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy11Button, "furniturecatalog/page8Buy11Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy10Button, "furniturecatalog/page8Buy10Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret9Button, "furniturecatalog/page8Secret9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret8Button, "furniturecatalog/page8Secret8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret7Button, "furniturecatalog/page8Secret7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Secret6Button, "furniturecatalog/page8Secret6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy5Button, "furniturecatalog/page8Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy4Button, "furniturecatalog/page8Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy3Button, "furniturecatalog/page8Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy2Button, "furniturecatalog/page8Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage8Buy1Button, "furniturecatalog/page8Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret3ClipFrame2Buy3Button, "furniturecatalog/page7Secret3ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret3ClipFrame2Back2Button, "furniturecatalog/page7Secret3ClipFrame2Back2Hit", 4);
		furniturecatalogPage7Secret3ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage7SecretClipFrame2Buy3Button, "furniturecatalog/page7SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7SecretClipFrame2Back2Button, "furniturecatalog/page7SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage7SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage7Secret1ClipFrame2Buy3Button, "furniturecatalog/page7Secret1ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret1ClipFrame2Back2Button, "furniturecatalog/page7Secret1ClipFrame2Back2Hit", 4);
		furniturecatalogPage7Secret1ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage7Secret2ClipFrame2Buy3Button, "furniturecatalog/page7Secret2ClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret2ClipFrame2Back2Button, "furniturecatalog/page7Secret2ClipFrame2Back2Hit", 4);
		furniturecatalogPage7Secret2ClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage7Close13Button, "furniturecatalog/page7Close13Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Next12Button, "furniturecatalog/page7Next12Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Prev11Button, "furniturecatalog/page7Prev11Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret10Button, "furniturecatalog/page7Secret10Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret9Button, "furniturecatalog/page7Secret9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret8Button, "furniturecatalog/page7Secret8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Secret7Button, "furniturecatalog/page7Secret7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Buy6Button, "furniturecatalog/page7Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Buy5Button, "furniturecatalog/page7Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Buy4Button, "furniturecatalog/page7Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Buy3Button, "furniturecatalog/page7Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Buy2Button, "furniturecatalog/page7Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage7Buy1Button, "furniturecatalog/page7Buy1Hit", 4);
		furniturecatalogPage6Secret10Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage6SecretClipFrame2Back3Button, "furniturecatalog/page6SecretClipFrame2Back3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6SecretClipFrame2Buy2Button, "furniturecatalog/page6SecretClipFrame2Buy2Hit", 4);
		furniturecatalogPage6SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage6Close9Button, "furniturecatalog/page6Close9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Next8Button, "furniturecatalog/page6Next8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Prev7Button, "furniturecatalog/page6Prev7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Buy6Button, "furniturecatalog/page6Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Buy5Button, "furniturecatalog/page6Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Buy4Button, "furniturecatalog/page6Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Buy3Button, "furniturecatalog/page6Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Buy2Button, "furniturecatalog/page6Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage6Buy1Button, "furniturecatalog/page6Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Close9Button, "furniturecatalog/page5Close9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Next8Button, "furniturecatalog/page5Next8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Prev7Button, "furniturecatalog/page5Prev7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Buy6Button, "furniturecatalog/page5Buy6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Buy5Button, "furniturecatalog/page5Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Buy4Button, "furniturecatalog/page5Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Buy3Button, "furniturecatalog/page5Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Buy2Button, "furniturecatalog/page5Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage5Buy1Button, "furniturecatalog/page5Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Secret8Button, "furniturecatalog/page4Secret8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4SecretClipFrame2Buy3Button, "furniturecatalog/page4SecretClipFrame2Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4SecretClipFrame2Back2Button, "furniturecatalog/page4SecretClipFrame2Back2Hit", 4);
		furniturecatalogPage4SecretClipFrame2Prev1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, furniturecatalogPage4Close7Button, "furniturecatalog/page4Close7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Next6Button, "furniturecatalog/page4Next6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Prev5Button, "furniturecatalog/page4Prev5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Buy4Button, "furniturecatalog/page4Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Buy3Button, "furniturecatalog/page4Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Buy2Button, "furniturecatalog/page4Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage4Buy1Button, "furniturecatalog/page4Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Close8Button, "furniturecatalog/page3Close8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Next7Button, "furniturecatalog/page3Next7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Prev6Button, "furniturecatalog/page3Prev6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Buy5Button, "furniturecatalog/page3Buy5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Buy4Button, "furniturecatalog/page3Buy4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Buy3Button, "furniturecatalog/page3Buy3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Buy2Button, "furniturecatalog/page3Buy2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage3Buy1Button, "furniturecatalog/page3Buy1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Close18Button, "furniturecatalog/page2Close18Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Next17Button, "furniturecatalog/page2Next17Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Prev16Button, "furniturecatalog/page2Prev16Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Close15Button, "furniturecatalog/page2Close15Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Next14Button, "furniturecatalog/page2Next14Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Prev13Button, "furniturecatalog/page2Prev13Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button12Button, "furniturecatalog/page2Button12Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button11Button, "furniturecatalog/page2Button11Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button10Button, "furniturecatalog/page2Button10Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button9Button, "furniturecatalog/page2Button9Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button8Button, "furniturecatalog/page2Button8Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button7Button, "furniturecatalog/page2Button7Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button6Button, "furniturecatalog/page2Button6Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button5Button, "furniturecatalog/page2Button5Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button4Button, "furniturecatalog/page2Button4Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button3Button, "furniturecatalog/page2Button3Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button2Button, "furniturecatalog/page2Button2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage2Button1Button, "furniturecatalog/page2Button1Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage1Close2Button, "furniturecatalog/page1Close2Hit", 4);
		setCatalogHitArea(this, furniturecatalogPage1Next1Button, "furniturecatalog/page1Next1Hit", 4);
		furniturecatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(furniturecatalogPage1Next1Button, furniturecatalogPage1Next1, "furniturecatalog/page1Next1");

		furniturecatalogPage1Next1Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage1Close2Button, furniturecatalogPage1Close2, "furniturecatalog/page1Close2");

		furniturecatalogPage1Close2Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		addCatalogButtonStates(furniturecatalogPage2Button1Button, furniturecatalogPage2Button1, "furniturecatalog/page2Button1");

		furniturecatalogPage2Button1Button.on("pointerup", () => {
			this.changeBuiltItem("symbol", 2);
		});

		addCatalogButtonStates(furniturecatalogPage2Button2Button, furniturecatalogPage2Button2, "furniturecatalog/page2Button2");

		furniturecatalogPage2Button2Button.on("pointerup", () => {
			this.changeBuiltItem("colour", 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Button3Button, furniturecatalogPage2Button3, "furniturecatalog/page2Button3");

		furniturecatalogPage2Button3Button.on("pointerup", () => {
			this.changeBuiltItem("colour", 0);
		});

		addCatalogButtonStates(furniturecatalogPage2Button4Button, furniturecatalogPage2Button4, "furniturecatalog/page2Button4");

		furniturecatalogPage2Button4Button.on("pointerup", () => {
			this.changeBuiltItem("symbol", 0);
		});

		addCatalogButtonStates(furniturecatalogPage2Button5Button, furniturecatalogPage2Button5, "furniturecatalog/page2Button5");

		furniturecatalogPage2Button5Button.on("pointerup", () => {
			this.changeBuiltItem("symbol", 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Button6Button, furniturecatalogPage2Button6, "furniturecatalog/page2Button6");

		furniturecatalogPage2Button6Button.on("pointerup", () => {
			this.changeBuiltItem("symbol", 3);
		});

		addCatalogButtonStates(furniturecatalogPage2Button7Button, furniturecatalogPage2Button7, "furniturecatalog/page2Button7");

		furniturecatalogPage2Button7Button.on("pointerup", () => {
			this.changeBuiltItem("symbol", 4);
		});

		addCatalogButtonStates(furniturecatalogPage2Button8Button, furniturecatalogPage2Button8, "furniturecatalog/page2Button8");

		furniturecatalogPage2Button8Button.on("pointerup", () => {
			this.changeBuiltItem("colour", 2);
		});

		addCatalogButtonStates(furniturecatalogPage2Button9Button, furniturecatalogPage2Button9, "furniturecatalog/page2Button9");

		furniturecatalogPage2Button9Button.on("pointerup", () => {
			this.changeBuiltItem("item", 0);
		});

		addCatalogButtonStates(furniturecatalogPage2Button10Button, furniturecatalogPage2Button10, "furniturecatalog/page2Button10");

		furniturecatalogPage2Button10Button.on("pointerup", () => {
			this.changeBuiltItem("item", 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Button11Button, furniturecatalogPage2Button11, "furniturecatalog/page2Button11");

		furniturecatalogPage2Button11Button.on("pointerup", () => {
			this.changeBuiltItem("item", 2);
		});

		addCatalogButtonStates(furniturecatalogPage2Button12Button, furniturecatalogPage2Button12, "furniturecatalog/page2Button12");

		furniturecatalogPage2Button12Button.on("pointerup", () => {
			this.buyBuiltItem();
		});

		addCatalogButtonStates(furniturecatalogPage2Prev13Button, furniturecatalogPage2Prev13, "furniturecatalog/page2Prev13");

		furniturecatalogPage2Prev13Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Next14Button, furniturecatalogPage2Next14, "furniturecatalog/page2Next14");

		furniturecatalogPage2Next14Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Close15Button, furniturecatalogPage2Close15, "furniturecatalog/page2Close15");

		furniturecatalogPage2Close15Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		addCatalogButtonStates(furniturecatalogPage2Prev16Button, furniturecatalogPage2Prev16, "furniturecatalog/page2Prev16");

		furniturecatalogPage2Prev16Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Next17Button, furniturecatalogPage2Next17, "furniturecatalog/page2Next17");

		furniturecatalogPage2Next17Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage2Close18Button, furniturecatalogPage2Close18, "furniturecatalog/page2Close18");

		furniturecatalogPage2Close18Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		addCatalogButtonStates(furniturecatalogPage3Buy1Button, furniturecatalogPage3Buy1, "furniturecatalog/page3Buy1");

		furniturecatalogPage3Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 725);
		});

		addCatalogButtonStates(furniturecatalogPage3Buy2Button, furniturecatalogPage3Buy2, "furniturecatalog/page3Buy2");

		furniturecatalogPage3Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 724);
		});

		addCatalogButtonStates(furniturecatalogPage3Buy3Button, furniturecatalogPage3Buy3, "furniturecatalog/page3Buy3");

		furniturecatalogPage3Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 722);
		});

		addCatalogButtonStates(furniturecatalogPage3Buy4Button, furniturecatalogPage3Buy4, "furniturecatalog/page3Buy4");

		furniturecatalogPage3Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 720);
		});

		addCatalogButtonStates(furniturecatalogPage3Buy5Button, furniturecatalogPage3Buy5, "furniturecatalog/page3Buy5");

		furniturecatalogPage3Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 721);
		});

		addCatalogButtonStates(furniturecatalogPage3Prev6Button, furniturecatalogPage3Prev6, "furniturecatalog/page3Prev6");

		furniturecatalogPage3Prev6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage3Next7Button, furniturecatalogPage3Next7, "furniturecatalog/page3Next7");

		furniturecatalogPage3Next7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage3Close8Button, furniturecatalogPage3Close8, "furniturecatalog/page3Close8");

		furniturecatalogPage3Close8Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		addCatalogButtonStates(furniturecatalogPage4Buy1Button, furniturecatalogPage4Buy1, "furniturecatalog/page4Buy1");

		furniturecatalogPage4Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 723);
		});

		addCatalogButtonStates(furniturecatalogPage4Buy2Button, furniturecatalogPage4Buy2, "furniturecatalog/page4Buy2");

		furniturecatalogPage4Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 728);
		});

		addCatalogButtonStates(furniturecatalogPage4Buy3Button, furniturecatalogPage4Buy3, "furniturecatalog/page4Buy3");

		furniturecatalogPage4Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 727);
		});

		addCatalogButtonStates(furniturecatalogPage4Buy4Button, furniturecatalogPage4Buy4, "furniturecatalog/page4Buy4");

		furniturecatalogPage4Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 726);
		});

		addCatalogButtonStates(furniturecatalogPage4Prev5Button, furniturecatalogPage4Prev5, "furniturecatalog/page4Prev5");

		furniturecatalogPage4Prev5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage4Next6Button, furniturecatalogPage4Next6, "furniturecatalog/page4Next6");

		furniturecatalogPage4Next6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage4Close7Button, furniturecatalogPage4Close7, "furniturecatalog/page4Close7");

		furniturecatalogPage4Close7Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage4SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page4SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage4SecretClipFrame2Back2Button, furniturecatalogPage4SecretClipFrame2Back2, "furniturecatalog/page4SecretClipFrame2Back2");

		furniturecatalogPage4SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage4SecretClipFrame2Buy3Button, furniturecatalogPage4SecretClipFrame2Buy3, "furniturecatalog/page4SecretClipFrame2Buy3");

		furniturecatalogPage4SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 729);
		});

		furniturecatalogPage4Secret8Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page4SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage5Buy1Button, furniturecatalogPage5Buy1, "furniturecatalog/page5Buy1");

		furniturecatalogPage5Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 311);
		});

		addCatalogButtonStates(furniturecatalogPage5Buy2Button, furniturecatalogPage5Buy2, "furniturecatalog/page5Buy2");

		furniturecatalogPage5Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 360);
		});

		addCatalogButtonStates(furniturecatalogPage5Buy3Button, furniturecatalogPage5Buy3, "furniturecatalog/page5Buy3");

		furniturecatalogPage5Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 305);
		});

		addCatalogButtonStates(furniturecatalogPage5Buy4Button, furniturecatalogPage5Buy4, "furniturecatalog/page5Buy4");

		furniturecatalogPage5Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 312);
		});

		addCatalogButtonStates(furniturecatalogPage5Buy5Button, furniturecatalogPage5Buy5, "furniturecatalog/page5Buy5");

		furniturecatalogPage5Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 361);
		});

		addCatalogButtonStates(furniturecatalogPage5Buy6Button, furniturecatalogPage5Buy6, "furniturecatalog/page5Buy6");

		furniturecatalogPage5Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 492);
		});

		addCatalogButtonStates(furniturecatalogPage5Prev7Button, furniturecatalogPage5Prev7, "furniturecatalog/page5Prev7");

		furniturecatalogPage5Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage5Next8Button, furniturecatalogPage5Next8, "furniturecatalog/page5Next8");

		furniturecatalogPage5Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage5Close9Button, furniturecatalogPage5Close9, "furniturecatalog/page5Close9");

		furniturecatalogPage5Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		addCatalogButtonStates(furniturecatalogPage6Buy1Button, furniturecatalogPage6Buy1, "furniturecatalog/page6Buy1");

		furniturecatalogPage6Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 91);
		});

		addCatalogButtonStates(furniturecatalogPage6Buy2Button, furniturecatalogPage6Buy2, "furniturecatalog/page6Buy2");

		furniturecatalogPage6Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 93);
		});

		addCatalogButtonStates(furniturecatalogPage6Buy3Button, furniturecatalogPage6Buy3, "furniturecatalog/page6Buy3");

		furniturecatalogPage6Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 94);
		});

		addCatalogButtonStates(furniturecatalogPage6Buy4Button, furniturecatalogPage6Buy4, "furniturecatalog/page6Buy4");

		furniturecatalogPage6Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 95);
		});

		addCatalogButtonStates(furniturecatalogPage6Buy5Button, furniturecatalogPage6Buy5, "furniturecatalog/page6Buy5");

		furniturecatalogPage6Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 96);
		});

		addCatalogButtonStates(furniturecatalogPage6Buy6Button, furniturecatalogPage6Buy6, "furniturecatalog/page6Buy6");

		furniturecatalogPage6Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 97);
		});

		addCatalogButtonStates(furniturecatalogPage6Prev7Button, furniturecatalogPage6Prev7, "furniturecatalog/page6Prev7");

		furniturecatalogPage6Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage6Next8Button, furniturecatalogPage6Next8, "furniturecatalog/page6Next8");

		furniturecatalogPage6Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage6Close9Button, furniturecatalogPage6Close9, "furniturecatalog/page6Close9");

		furniturecatalogPage6Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage6SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page6SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage6SecretClipFrame2Buy2Button, furniturecatalogPage6SecretClipFrame2Buy2, "furniturecatalog/page6SecretClipFrame2Buy2");

		furniturecatalogPage6SecretClipFrame2Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 92);
		});

		addCatalogButtonStates(furniturecatalogPage6SecretClipFrame2Back3Button, furniturecatalogPage6SecretClipFrame2Back3, "furniturecatalog/page6SecretClipFrame2Back3");

		furniturecatalogPage6SecretClipFrame2Back3Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page6SecretClip, 1);
		});

		furniturecatalogPage6Secret10Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page6SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Buy1Button, furniturecatalogPage7Buy1, "furniturecatalog/page7Buy1");

		furniturecatalogPage7Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 715);
		});

		addCatalogButtonStates(furniturecatalogPage7Buy2Button, furniturecatalogPage7Buy2, "furniturecatalog/page7Buy2");

		furniturecatalogPage7Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 707);
		});

		addCatalogButtonStates(furniturecatalogPage7Buy3Button, furniturecatalogPage7Buy3, "furniturecatalog/page7Buy3");

		furniturecatalogPage7Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 708);
		});

		addCatalogButtonStates(furniturecatalogPage7Buy4Button, furniturecatalogPage7Buy4, "furniturecatalog/page7Buy4");

		furniturecatalogPage7Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 717);
		});

		addCatalogButtonStates(furniturecatalogPage7Buy5Button, furniturecatalogPage7Buy5, "furniturecatalog/page7Buy5");

		furniturecatalogPage7Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 718);
		});

		addCatalogButtonStates(furniturecatalogPage7Buy6Button, furniturecatalogPage7Buy6, "furniturecatalog/page7Buy6");

		furniturecatalogPage7Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 716);
		});

		furniturecatalogPage7Secret7Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret2Clip, 1);
		});

		furniturecatalogPage7Secret8Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret1Clip, 1);
		});

		furniturecatalogPage7Secret9Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7SecretClip, 1);
		});

		furniturecatalogPage7Secret10Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret3Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Prev11Button, furniturecatalogPage7Prev11, "furniturecatalog/page7Prev11");

		furniturecatalogPage7Prev11Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Next12Button, furniturecatalogPage7Next12, "furniturecatalog/page7Next12");

		furniturecatalogPage7Next12Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Close13Button, furniturecatalogPage7Close13, "furniturecatalog/page7Close13");

		furniturecatalogPage7Close13Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage7Secret2ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret2Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage7Secret2ClipFrame2Back2Button, furniturecatalogPage7Secret2ClipFrame2Back2, "furniturecatalog/page7Secret2ClipFrame2Back2");

		furniturecatalogPage7Secret2ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7Secret2Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Secret2ClipFrame2Buy3Button, furniturecatalogPage7Secret2ClipFrame2Buy3, "furniturecatalog/page7Secret2ClipFrame2Buy3");

		furniturecatalogPage7Secret2ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 413);
		});

		furniturecatalogPage7Secret1ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret1Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage7Secret1ClipFrame2Back2Button, furniturecatalogPage7Secret1ClipFrame2Back2, "furniturecatalog/page7Secret1ClipFrame2Back2");

		furniturecatalogPage7Secret1ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Secret1ClipFrame2Buy3Button, furniturecatalogPage7Secret1ClipFrame2Buy3, "furniturecatalog/page7Secret1ClipFrame2Buy3");

		furniturecatalogPage7Secret1ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 353);
		});

		furniturecatalogPage7SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage7SecretClipFrame2Back2Button, furniturecatalogPage7SecretClipFrame2Back2, "furniturecatalog/page7SecretClipFrame2Back2");

		furniturecatalogPage7SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage7SecretClipFrame2Buy3Button, furniturecatalogPage7SecretClipFrame2Buy3, "furniturecatalog/page7SecretClipFrame2Buy3");

		furniturecatalogPage7SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 252);
		});

		furniturecatalogPage7Secret3ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page7Secret3Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage7Secret3ClipFrame2Back2Button, furniturecatalogPage7Secret3ClipFrame2Back2, "furniturecatalog/page7Secret3ClipFrame2Back2");

		furniturecatalogPage7Secret3ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page7Secret3Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage7Secret3ClipFrame2Buy3Button, furniturecatalogPage7Secret3ClipFrame2Buy3, "furniturecatalog/page7Secret3ClipFrame2Buy3");

		furniturecatalogPage7Secret3ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 251);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy1Button, furniturecatalogPage8Buy1, "furniturecatalog/page8Buy1");

		furniturecatalogPage8Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 712);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy2Button, furniturecatalogPage8Buy2, "furniturecatalog/page8Buy2");

		furniturecatalogPage8Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 711);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy3Button, furniturecatalogPage8Buy3, "furniturecatalog/page8Buy3");

		furniturecatalogPage8Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 710);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy4Button, furniturecatalogPage8Buy4, "furniturecatalog/page8Buy4");

		furniturecatalogPage8Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 714);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy5Button, furniturecatalogPage8Buy5, "furniturecatalog/page8Buy5");

		furniturecatalogPage8Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 719);
		});

		furniturecatalogPage8Secret6Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8SecretClip, 1);
		});

		furniturecatalogPage8Secret7Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret1Clip, 1);
		});

		furniturecatalogPage8Secret8Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret2Clip, 1);
		});

		furniturecatalogPage8Secret9Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret4Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy10Button, furniturecatalogPage8Buy10, "furniturecatalog/page8Buy10");

		furniturecatalogPage8Buy10Button.on("pointerup", () => {
			buyIglooItem("Furniture", 364);
		});

		addCatalogButtonStates(furniturecatalogPage8Buy11Button, furniturecatalogPage8Buy11, "furniturecatalog/page8Buy11");

		furniturecatalogPage8Buy11Button.on("pointerup", () => {
			buyIglooItem("Furniture", 713);
		});

		addCatalogButtonStates(furniturecatalogPage8Prev12Button, furniturecatalogPage8Prev12, "furniturecatalog/page8Prev12");

		furniturecatalogPage8Prev12Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Next13Button, furniturecatalogPage8Next13, "furniturecatalog/page8Next13");

		furniturecatalogPage8Next13Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Close14Button, furniturecatalogPage8Close14, "furniturecatalog/page8Close14");

		furniturecatalogPage8Close14Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage8SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage8SecretClipFrame2Back2Button, furniturecatalogPage8SecretClipFrame2Back2, "furniturecatalog/page8SecretClipFrame2Back2");

		furniturecatalogPage8SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage8SecretClipFrame2Buy3Button, furniturecatalogPage8SecretClipFrame2Buy3, "furniturecatalog/page8SecretClipFrame2Buy3");

		furniturecatalogPage8SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 338);
		});

		furniturecatalogPage8Secret1ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret1Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret1ClipFrame2Back2Button, furniturecatalogPage8Secret1ClipFrame2Back2, "furniturecatalog/page8Secret1ClipFrame2Back2");

		furniturecatalogPage8Secret1ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret1ClipFrame2Buy3Button, furniturecatalogPage8Secret1ClipFrame2Buy3, "furniturecatalog/page8Secret1ClipFrame2Buy3");

		furniturecatalogPage8Secret1ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 339);
		});

		furniturecatalogPage8Secret2ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret2Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret2ClipFrame2Back2Button, furniturecatalogPage8Secret2ClipFrame2Back2, "furniturecatalog/page8Secret2ClipFrame2Back2");

		furniturecatalogPage8Secret2ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8Secret2Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret2ClipFrame2Buy3Button, furniturecatalogPage8Secret2ClipFrame2Buy3, "furniturecatalog/page8Secret2ClipFrame2Buy3");

		furniturecatalogPage8Secret2ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 337);
		});

		furniturecatalogPage8Secret3ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret3Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret3ClipFrame2Back2Button, furniturecatalogPage8Secret3ClipFrame2Back2, "furniturecatalog/page8Secret3ClipFrame2Back2");

		furniturecatalogPage8Secret3ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8Secret3Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret3ClipFrame2Buy3Button, furniturecatalogPage8Secret3ClipFrame2Buy3, "furniturecatalog/page8Secret3ClipFrame2Buy3");

		furniturecatalogPage8Secret3ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 340);
		});

		furniturecatalogPage8Secret4ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret4Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret4ClipFrame2Back2Button, furniturecatalogPage8Secret4ClipFrame2Back2, "furniturecatalog/page8Secret4ClipFrame2Back2");

		furniturecatalogPage8Secret4ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page8Secret4Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage8Secret4ClipFrame2Buy3Button, furniturecatalogPage8Secret4ClipFrame2Buy3, "furniturecatalog/page8Secret4ClipFrame2Buy3");

		furniturecatalogPage8Secret4ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 414);
		});

		furniturecatalogPage8Secret15Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page8Secret3Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage9Buy1Button, furniturecatalogPage9Buy1, "furniturecatalog/page9Buy1");

		furniturecatalogPage9Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 637);
		});

		addCatalogButtonStates(furniturecatalogPage9Buy2Button, furniturecatalogPage9Buy2, "furniturecatalog/page9Buy2");

		furniturecatalogPage9Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 636);
		});

		addCatalogButtonStates(furniturecatalogPage9Buy3Button, furniturecatalogPage9Buy3, "furniturecatalog/page9Buy3");

		furniturecatalogPage9Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 418);
		});

		addCatalogButtonStates(furniturecatalogPage9Buy4Button, furniturecatalogPage9Buy4, "furniturecatalog/page9Buy4");

		furniturecatalogPage9Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 355);
		});

		addCatalogButtonStates(furniturecatalogPage9Buy5Button, furniturecatalogPage9Buy5, "furniturecatalog/page9Buy5");

		furniturecatalogPage9Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 354);
		});

		furniturecatalogPage9Secret6Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9SecretClip, 1);
		});

		furniturecatalogPage9Secret7Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage9Prev8Button, furniturecatalogPage9Prev8, "furniturecatalog/page9Prev8");

		furniturecatalogPage9Prev8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage9Next9Button, furniturecatalogPage9Next9, "furniturecatalog/page9Next9");

		furniturecatalogPage9Next9Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage9Close10Button, furniturecatalogPage9Close10, "furniturecatalog/page9Close10");

		furniturecatalogPage9Close10Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage9SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage9SecretClipFrame2Back2Button, furniturecatalogPage9SecretClipFrame2Back2, "furniturecatalog/page9SecretClipFrame2Back2");

		furniturecatalogPage9SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage9SecretClipFrame2Buy3Button, furniturecatalogPage9SecretClipFrame2Buy3, "furniturecatalog/page9SecretClipFrame2Buy3");

		furniturecatalogPage9SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 544);
		});

		furniturecatalogPage9Secret1ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page9Secret1Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage9Secret1ClipFrame2Back2Button, furniturecatalogPage9Secret1ClipFrame2Back2, "furniturecatalog/page9Secret1ClipFrame2Back2");

		furniturecatalogPage9Secret1ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page9Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage9Secret1ClipFrame2Buy3Button, furniturecatalogPage9Secret1ClipFrame2Buy3, "furniturecatalog/page9Secret1ClipFrame2Buy3");

		furniturecatalogPage9Secret1ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 411);
		});

		addCatalogButtonStates(furniturecatalogPage10Buy1Button, furniturecatalogPage10Buy1, "furniturecatalog/page10Buy1");

		furniturecatalogPage10Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 699);
		});

		addCatalogButtonStates(furniturecatalogPage10Buy2Button, furniturecatalogPage10Buy2, "furniturecatalog/page10Buy2");

		furniturecatalogPage10Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 691);
		});

		addCatalogButtonStates(furniturecatalogPage10Buy3Button, furniturecatalogPage10Buy3, "furniturecatalog/page10Buy3");

		furniturecatalogPage10Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 695);
		});

		addCatalogButtonStates(furniturecatalogPage10Buy4Button, furniturecatalogPage10Buy4, "furniturecatalog/page10Buy4");

		furniturecatalogPage10Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 692);
		});

		addCatalogButtonStates(furniturecatalogPage10Buy5Button, furniturecatalogPage10Buy5, "furniturecatalog/page10Buy5");

		furniturecatalogPage10Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 694);
		});

		addCatalogButtonStates(furniturecatalogPage10Buy6Button, furniturecatalogPage10Buy6, "furniturecatalog/page10Buy6");

		furniturecatalogPage10Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 693);
		});

		addCatalogButtonStates(furniturecatalogPage10Prev7Button, furniturecatalogPage10Prev7, "furniturecatalog/page10Prev7");

		furniturecatalogPage10Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage10Next8Button, furniturecatalogPage10Next8, "furniturecatalog/page10Next8");

		furniturecatalogPage10Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage10Close9Button, furniturecatalogPage10Close9, "furniturecatalog/page10Close9");

		furniturecatalogPage10Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage10SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page10SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage10SecretClipFrame2Back2Button, furniturecatalogPage10SecretClipFrame2Back2, "furniturecatalog/page10SecretClipFrame2Back2");

		furniturecatalogPage10SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage10SecretClipFrame2Buy3Button, furniturecatalogPage10SecretClipFrame2Buy3, "furniturecatalog/page10SecretClipFrame2Buy3");

		furniturecatalogPage10SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 57);
		});

		furniturecatalogPage10Secret10Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page10SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage11Buy1Button, furniturecatalogPage11Buy1, "furniturecatalog/page11Buy1");

		furniturecatalogPage11Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 696);
		});

		addCatalogButtonStates(furniturecatalogPage11Buy2Button, furniturecatalogPage11Buy2, "furniturecatalog/page11Buy2");

		furniturecatalogPage11Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 697);
		});

		addCatalogButtonStates(furniturecatalogPage11Buy3Button, furniturecatalogPage11Buy3, "furniturecatalog/page11Buy3");

		furniturecatalogPage11Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 547);
		});

		addCatalogButtonStates(furniturecatalogPage11Buy4Button, furniturecatalogPage11Buy4, "furniturecatalog/page11Buy4");

		furniturecatalogPage11Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 535);
		});

		addCatalogButtonStates(furniturecatalogPage11Buy5Button, furniturecatalogPage11Buy5, "furniturecatalog/page11Buy5");

		furniturecatalogPage11Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 546);
		});

		addCatalogButtonStates(furniturecatalogPage11Buy6Button, furniturecatalogPage11Buy6, "furniturecatalog/page11Buy6");

		furniturecatalogPage11Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 698);
		});

		addCatalogButtonStates(furniturecatalogPage11Prev7Button, furniturecatalogPage11Prev7, "furniturecatalog/page11Prev7");

		furniturecatalogPage11Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage11Next8Button, furniturecatalogPage11Next8, "furniturecatalog/page11Next8");

		furniturecatalogPage11Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage11Close9Button, furniturecatalogPage11Close9, "furniturecatalog/page11Close9");

		furniturecatalogPage11Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage11Secret1ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page11Secret1Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage11Secret1ClipFrame2Back2Button, furniturecatalogPage11Secret1ClipFrame2Back2, "furniturecatalog/page11Secret1ClipFrame2Back2");

		furniturecatalogPage11Secret1ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage11Secret1ClipFrame2Buy3Button, furniturecatalogPage11Secret1ClipFrame2Buy3, "furniturecatalog/page11Secret1ClipFrame2Buy3");

		furniturecatalogPage11Secret1ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 137);
		});

		furniturecatalogPage11Secret10Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page11Secret2Clip, 1);
		});

		furniturecatalogPage11Secret2ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page11Secret2Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage11Secret2ClipFrame2Back2Button, furniturecatalogPage11Secret2ClipFrame2Back2, "furniturecatalog/page11Secret2ClipFrame2Back2");

		furniturecatalogPage11Secret2ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page11Secret2Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage11Secret2ClipFrame2Buy3Button, furniturecatalogPage11Secret2ClipFrame2Buy3, "furniturecatalog/page11Secret2ClipFrame2Buy3");

		furniturecatalogPage11Secret2ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 410);
		});

		furniturecatalogPage11Secret11Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page11Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage12Buy1Button, furniturecatalogPage12Buy1, "furniturecatalog/page12Buy1");

		furniturecatalogPage12Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 343);
		});

		addCatalogButtonStates(furniturecatalogPage12Buy2Button, furniturecatalogPage12Buy2, "furniturecatalog/page12Buy2");

		furniturecatalogPage12Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 536);
		});

		addCatalogButtonStates(furniturecatalogPage12Buy3Button, furniturecatalogPage12Buy3, "furniturecatalog/page12Buy3");

		furniturecatalogPage12Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 342);
		});

		addCatalogButtonStates(furniturecatalogPage12Buy4Button, furniturecatalogPage12Buy4, "furniturecatalog/page12Buy4");

		furniturecatalogPage12Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 539);
		});

		addCatalogButtonStates(furniturecatalogPage12Buy5Button, furniturecatalogPage12Buy5, "furniturecatalog/page12Buy5");

		furniturecatalogPage12Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 537);
		});

		addCatalogButtonStates(furniturecatalogPage12Buy6Button, furniturecatalogPage12Buy6, "furniturecatalog/page12Buy6");

		furniturecatalogPage12Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 538);
		});

		addCatalogButtonStates(furniturecatalogPage12Prev7Button, furniturecatalogPage12Prev7, "furniturecatalog/page12Prev7");

		furniturecatalogPage12Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage12Next8Button, furniturecatalogPage12Next8, "furniturecatalog/page12Next8");

		furniturecatalogPage12Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage12Close9Button, furniturecatalogPage12Close9, "furniturecatalog/page12Close9");

		furniturecatalogPage12Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage12SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page12SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage12SecretClipFrame2Back2Button, furniturecatalogPage12SecretClipFrame2Back2, "furniturecatalog/page12SecretClipFrame2Back2");

		furniturecatalogPage12SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage12SecretClipFrame2Buy3Button, furniturecatalogPage12SecretClipFrame2Buy3, "furniturecatalog/page12SecretClipFrame2Buy3");

		furniturecatalogPage12SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 341);
		});

		furniturecatalogPage12Secret10Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page12SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage13Buy1Button, furniturecatalogPage13Buy1, "furniturecatalog/page13Buy1");

		furniturecatalogPage13Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 65);
		});

		addCatalogButtonStates(furniturecatalogPage13Buy2Button, furniturecatalogPage13Buy2, "furniturecatalog/page13Buy2");

		furniturecatalogPage13Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 67);
		});

		addCatalogButtonStates(furniturecatalogPage13Buy3Button, furniturecatalogPage13Buy3, "furniturecatalog/page13Buy3");

		furniturecatalogPage13Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 66);
		});

		addCatalogButtonStates(furniturecatalogPage13Buy4Button, furniturecatalogPage13Buy4, "furniturecatalog/page13Buy4");

		furniturecatalogPage13Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 61);
		});

		addCatalogButtonStates(furniturecatalogPage13Buy5Button, furniturecatalogPage13Buy5, "furniturecatalog/page13Buy5");

		furniturecatalogPage13Buy5Button.on("pointerup", () => {
			buyIglooItem("Furniture", 62);
		});

		addCatalogButtonStates(furniturecatalogPage13Buy6Button, furniturecatalogPage13Buy6, "furniturecatalog/page13Buy6");

		furniturecatalogPage13Buy6Button.on("pointerup", () => {
			buyIglooItem("Furniture", 63);
		});

		addCatalogButtonStates(furniturecatalogPage13Prev7Button, furniturecatalogPage13Prev7, "furniturecatalog/page13Prev7");

		furniturecatalogPage13Prev7Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage13Next8Button, furniturecatalogPage13Next8, "furniturecatalog/page13Next8");

		furniturecatalogPage13Next8Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage13Close9Button, furniturecatalogPage13Close9, "furniturecatalog/page13Close9");

		furniturecatalogPage13Close9Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage13Secret2ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page13Secret2Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage13Secret2ClipFrame2Back2Button, furniturecatalogPage13Secret2ClipFrame2Back2, "furniturecatalog/page13Secret2ClipFrame2Back2");

		furniturecatalogPage13Secret2ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13Secret2Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage13Secret2ClipFrame2Buy3Button, furniturecatalogPage13Secret2ClipFrame2Buy3, "furniturecatalog/page13Secret2ClipFrame2Buy3");

		furniturecatalogPage13Secret2ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 596);
		});

		furniturecatalogPage13SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page13SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage13SecretClipFrame2Back2Button, furniturecatalogPage13SecretClipFrame2Back2, "furniturecatalog/page13SecretClipFrame2Back2");

		furniturecatalogPage13SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page13SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage13SecretClipFrame2Buy3Button, furniturecatalogPage13SecretClipFrame2Buy3, "furniturecatalog/page13SecretClipFrame2Buy3");

		furniturecatalogPage13SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 359);
		});

		furniturecatalogPage13Secret10Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page13SecretClip, 1);
		});

		furniturecatalogPage13Secret11Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page13Secret2Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage14Buy1Button, furniturecatalogPage14Buy1, "furniturecatalog/page14Buy1");

		furniturecatalogPage14Buy1Button.on("pointerup", () => {
			buyIglooItem("Furniture", 688);
		});

		addCatalogButtonStates(furniturecatalogPage14Buy2Button, furniturecatalogPage14Buy2, "furniturecatalog/page14Buy2");

		furniturecatalogPage14Buy2Button.on("pointerup", () => {
			buyIglooItem("Furniture", 686);
		});

		addCatalogButtonStates(furniturecatalogPage14Buy3Button, furniturecatalogPage14Buy3, "furniturecatalog/page14Buy3");

		furniturecatalogPage14Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 685);
		});

		addCatalogButtonStates(furniturecatalogPage14Buy4Button, furniturecatalogPage14Buy4, "furniturecatalog/page14Buy4");

		furniturecatalogPage14Buy4Button.on("pointerup", () => {
			buyIglooItem("Furniture", 687);
		});

		addCatalogButtonStates(furniturecatalogPage14Prev5Button, furniturecatalogPage14Prev5, "furniturecatalog/page14Prev5");

		furniturecatalogPage14Prev5Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage14Next6Button, furniturecatalogPage14Next6, "furniturecatalog/page14Next6");

		furniturecatalogPage14Next6Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage + 1);
		});

		addCatalogButtonStates(furniturecatalogPage14Close7Button, furniturecatalogPage14Close7, "furniturecatalog/page14Close7");

		furniturecatalogPage14Close7Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});

		furniturecatalogPage14Secret8Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14SecretClip, 1);
		});

		furniturecatalogPage14SecretClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14SecretClip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage14SecretClipFrame2Back2Button, furniturecatalogPage14SecretClipFrame2Back2, "furniturecatalog/page14SecretClipFrame2Back2");

		furniturecatalogPage14SecretClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14SecretClip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage14SecretClipFrame2Buy3Button, furniturecatalogPage14SecretClipFrame2Buy3, "furniturecatalog/page14SecretClipFrame2Buy3");

		furniturecatalogPage14SecretClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 626);
		});

		furniturecatalogPage14Secret1ClipFrame2Prev1Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14Secret1Clip, -1);
		});

		addCatalogButtonStates(furniturecatalogPage14Secret1ClipFrame2Back2Button, furniturecatalogPage14Secret1ClipFrame2Back2, "furniturecatalog/page14Secret1ClipFrame2Back2");

		furniturecatalogPage14Secret1ClipFrame2Back2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.page14Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage14Secret1ClipFrame2Buy3Button, furniturecatalogPage14Secret1ClipFrame2Buy3, "furniturecatalog/page14Secret1ClipFrame2Buy3");

		furniturecatalogPage14Secret1ClipFrame2Buy3Button.on("pointerup", () => {
			buyIglooItem("Furniture", 31);
		});

		furniturecatalogPage14Secret9Button.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.page14Secret1Clip, 1);
		});

		addCatalogButtonStates(furniturecatalogPage15Prev1Button, furniturecatalogPage15Prev1, "furniturecatalog/page15Prev1");

		furniturecatalogPage15Prev1Button.on("pointerup", () => {
			goToCatalogPage(this, this.catalogPage - 1);
		});

		addCatalogButtonStates(furniturecatalogPage15Close2Button, furniturecatalogPage15Close2, "furniturecatalog/page15Close2");

		furniturecatalogPage15Close2Button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_FURNITURE);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_FURNITURE);
	}
}
