import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { joinIglooRow, joinIglooSpot, joinMyIgloo, setupIglooMap, showIglooPage } from './iglooMapHelper.js';
import { closeMenu } from '../interfaceHelper.js';
import { SCENE_INTERFACE_IGLOO_MAP } from '../../sceneNames.js';

export class InterfaceIglooMapScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_IGLOO_MAP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "igloomap",
			paths: ["assets/interfaces/igloo/igloomap.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// igloomapMapBlocker
		const igloomapMapBlocker = this.add.zone(0, 0, 1520, 960);
		igloomapMapBlocker.setOrigin(0, 0);

		// igloomapMapArt1
		const igloomapMapArt1 = this.add.image(218, 98, "igloomap", "igloomap/mapArt1");
		igloomapMapArt1.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo26
		const igloomapMapIgloosContainerIgloo26 = this.add.image(682, 261, "igloomap", "igloomap/mapIgloosContainerIgloo26");
		igloomapMapIgloosContainerIgloo26.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo7
		const igloomapMapIgloosContainerIgloo7 = this.add.image(724, 282, "igloomap", "igloomap/mapIgloosContainerIgloo7");
		igloomapMapIgloosContainerIgloo7.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo11
		const igloomapMapIgloosContainerIgloo11 = this.add.image(790, 290, "igloomap", "igloomap/mapIgloosContainerIgloo11");
		igloomapMapIgloosContainerIgloo11.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo4
		const igloomapMapIgloosContainerIgloo4 = this.add.image(756, 328, "igloomap", "igloomap/mapIgloosContainerIgloo4");
		igloomapMapIgloosContainerIgloo4.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo13
		const igloomapMapIgloosContainerIgloo13 = this.add.image(596, 306, "igloomap", "igloomap/mapIgloosContainerIgloo13");
		igloomapMapIgloosContainerIgloo13.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo12
		const igloomapMapIgloosContainerIgloo12 = this.add.image(644, 338, "igloomap", "igloomap/mapIgloosContainerIgloo12");
		igloomapMapIgloosContainerIgloo12.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo25
		const igloomapMapIgloosContainerIgloo25 = this.add.image(687, 374, "igloomap", "igloomap/mapIgloosContainerIgloo25");
		igloomapMapIgloosContainerIgloo25.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo2
		const igloomapMapIgloosContainerIgloo2 = this.add.image(677, 430, "igloomap", "igloomap/mapIgloosContainerIgloo2");
		igloomapMapIgloosContainerIgloo2.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo10
		const igloomapMapIgloosContainerIgloo10 = this.add.image(832, 484, "igloomap", "igloomap/mapIgloosContainerIgloo10");
		igloomapMapIgloosContainerIgloo10.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo14
		const igloomapMapIgloosContainerIgloo14 = this.add.image(855, 371, "igloomap", "igloomap/mapIgloosContainerIgloo14");
		igloomapMapIgloosContainerIgloo14.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo3
		const igloomapMapIgloosContainerIgloo3 = this.add.image(816, 396, "igloomap", "igloomap/mapIgloosContainerIgloo3");
		igloomapMapIgloosContainerIgloo3.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo1
		const igloomapMapIgloosContainerIgloo1 = this.add.image(769, 434, "igloomap", "igloomap/mapIgloosContainerIgloo1");
		igloomapMapIgloosContainerIgloo1.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo0
		const igloomapMapIgloosContainerIgloo0 = this.add.image(722, 473, "igloomap", "igloomap/mapIgloosContainerIgloo0");
		igloomapMapIgloosContainerIgloo0.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo27
		const igloomapMapIgloosContainerIgloo27 = this.add.image(385, 413, "igloomap", "igloomap/mapIgloosContainerIgloo27");
		igloomapMapIgloosContainerIgloo27.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo22
		const igloomapMapIgloosContainerIgloo22 = this.add.image(446, 428, "igloomap", "igloomap/mapIgloosContainerIgloo22");
		igloomapMapIgloosContainerIgloo22.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo21
		const igloomapMapIgloosContainerIgloo21 = this.add.image(508, 442, "igloomap", "igloomap/mapIgloosContainerIgloo21");
		igloomapMapIgloosContainerIgloo21.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo9
		const igloomapMapIgloosContainerIgloo9 = this.add.image(569, 457, "igloomap", "igloomap/mapIgloosContainerIgloo9");
		igloomapMapIgloosContainerIgloo9.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo5
		const igloomapMapIgloosContainerIgloo5 = this.add.image(617, 498, "igloomap", "igloomap/mapIgloosContainerIgloo5");
		igloomapMapIgloosContainerIgloo5.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo8
		const igloomapMapIgloosContainerIgloo8 = this.add.image(917, 512, "igloomap", "igloomap/mapIgloosContainerIgloo8");
		igloomapMapIgloosContainerIgloo8.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo6
		const igloomapMapIgloosContainerIgloo6 = this.add.image(811, 536, "igloomap", "igloomap/mapIgloosContainerIgloo6");
		igloomapMapIgloosContainerIgloo6.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo23
		const igloomapMapIgloosContainerIgloo23 = this.add.image(586, 375, "igloomap", "igloomap/mapIgloosContainerIgloo23");
		igloomapMapIgloosContainerIgloo23.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo24
		const igloomapMapIgloosContainerIgloo24 = this.add.image(534, 378, "igloomap", "igloomap/mapIgloosContainerIgloo24");
		igloomapMapIgloosContainerIgloo24.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo15
		const igloomapMapIgloosContainerIgloo15 = this.add.image(911, 403, "igloomap", "igloomap/mapIgloosContainerIgloo15");
		igloomapMapIgloosContainerIgloo15.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo16
		const igloomapMapIgloosContainerIgloo16 = this.add.image(505, 536, "igloomap", "igloomap/mapIgloosContainerIgloo16");
		igloomapMapIgloosContainerIgloo16.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo29
		const igloomapMapIgloosContainerIgloo29 = this.add.image(286, 455, "igloomap", "igloomap/mapIgloosContainerIgloo29");
		igloomapMapIgloosContainerIgloo29.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo28
		const igloomapMapIgloosContainerIgloo28 = this.add.image(343, 499, "igloomap", "igloomap/mapIgloosContainerIgloo28");
		igloomapMapIgloosContainerIgloo28.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo18
		const igloomapMapIgloosContainerIgloo18 = this.add.image(403, 514, "igloomap", "igloomap/mapIgloosContainerIgloo18");
		igloomapMapIgloosContainerIgloo18.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo17
		const igloomapMapIgloosContainerIgloo17 = this.add.image(445, 568, "igloomap", "igloomap/mapIgloosContainerIgloo17");
		igloomapMapIgloosContainerIgloo17.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo20
		const igloomapMapIgloosContainerIgloo20 = this.add.image(581, 561, "igloomap", "igloomap/mapIgloosContainerIgloo20");
		igloomapMapIgloosContainerIgloo20.setOrigin(0, 0);

		// igloomapMapIgloosContainerIgloo19
		const igloomapMapIgloosContainerIgloo19 = this.add.image(643, 576, "igloomap", "igloomap/mapIgloosContainerIgloo19");
		igloomapMapIgloosContainerIgloo19.setOrigin(0, 0);

		// igloomapMapIgloosContainer
		const igloomapMapIgloosContainer = this.add.container(0, 0, [
			igloomapMapIgloosContainerIgloo26,
			igloomapMapIgloosContainerIgloo7,
			igloomapMapIgloosContainerIgloo11,
			igloomapMapIgloosContainerIgloo4,
			igloomapMapIgloosContainerIgloo13,
			igloomapMapIgloosContainerIgloo12,
			igloomapMapIgloosContainerIgloo25,
			igloomapMapIgloosContainerIgloo2,
			igloomapMapIgloosContainerIgloo10,
			igloomapMapIgloosContainerIgloo14,
			igloomapMapIgloosContainerIgloo3,
			igloomapMapIgloosContainerIgloo1,
			igloomapMapIgloosContainerIgloo0,
			igloomapMapIgloosContainerIgloo27,
			igloomapMapIgloosContainerIgloo22,
			igloomapMapIgloosContainerIgloo21,
			igloomapMapIgloosContainerIgloo9,
			igloomapMapIgloosContainerIgloo5,
			igloomapMapIgloosContainerIgloo8,
			igloomapMapIgloosContainerIgloo6,
			igloomapMapIgloosContainerIgloo23,
			igloomapMapIgloosContainerIgloo24,
			igloomapMapIgloosContainerIgloo15,
			igloomapMapIgloosContainerIgloo16,
			igloomapMapIgloosContainerIgloo29,
			igloomapMapIgloosContainerIgloo28,
			igloomapMapIgloosContainerIgloo18,
			igloomapMapIgloosContainerIgloo17,
			igloomapMapIgloosContainerIgloo20,
			igloomapMapIgloosContainerIgloo19
		]);

		// igloomapMapCloseButton
		const igloomapMapCloseButton = this.add.image(1185, 118, "igloomap", "igloomap/mapCloseButton");
		igloomapMapCloseButton.setOrigin(0, 0);

		// igloomapNoteArt1
		const igloomapNoteArt1 = this.add.image(134, 91, "igloomap", "igloomap/noteArt1");
		igloomapNoteArt1.setOrigin(0, 0);

		// igloomapMap
		const igloomapMap = this.add.container(0, 0, [
			igloomapMapBlocker,
			igloomapMapArt1,
			igloomapMapIgloosContainer,
			igloomapMapCloseButton,
			igloomapNoteArt1
		]);

		// igloomapMenuArt1
		const igloomapMenuArt1 = this.add.image(988, 237, "igloomap", "igloomap/menuArt1");
		igloomapMenuArt1.setOrigin(0, 0);

		// igloomapMenuItem0McItemBtn
		const igloomapMenuItem0McItemBtn = this.add.image(1014, 395, "igloomap", "igloomap/menuItem0McItemBtn");
		igloomapMenuItem0McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem0McNameTxt
		const igloomapMenuItem0McNameTxt = this.add.text(1078.0, 405.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem0McIconMc
		const igloomapMenuItem0McIconMc = this.add.image(1028, 400, "igloomap", "igloomap/menuItem0McIconMcFrame1");
		igloomapMenuItem0McIconMc.setOrigin(0, 0);

		// igloomapMenuItem0Mc
		const igloomapMenuItem0Mc = this.add.container(0, 0, [
			igloomapMenuItem0McItemBtn,
			igloomapMenuItem0McNameTxt,
			igloomapMenuItem0McIconMc
		]);

		// igloomapMenuItem1McItemBtn
		const igloomapMenuItem1McItemBtn = this.add.image(1014, 447, "igloomap", "igloomap/menuItem1McItemBtn");
		igloomapMenuItem1McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem1McNameTxt
		const igloomapMenuItem1McNameTxt = this.add.text(1078.0, 457.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem1McIconMc
		const igloomapMenuItem1McIconMc = this.add.image(1028, 452, "igloomap", "igloomap/menuItem1McIconMcFrame1");
		igloomapMenuItem1McIconMc.setOrigin(0, 0);

		// igloomapMenuItem1Mc
		const igloomapMenuItem1Mc = this.add.container(0, 0, [
			igloomapMenuItem1McItemBtn,
			igloomapMenuItem1McNameTxt,
			igloomapMenuItem1McIconMc
		]);

		// igloomapMenuItem2McItemBtn
		const igloomapMenuItem2McItemBtn = this.add.image(1014, 499, "igloomap", "igloomap/menuItem2McItemBtn");
		igloomapMenuItem2McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem2McNameTxt
		const igloomapMenuItem2McNameTxt = this.add.text(1078.0, 509.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem2McIconMc
		const igloomapMenuItem2McIconMc = this.add.image(1028, 504, "igloomap", "igloomap/menuItem2McIconMcFrame1");
		igloomapMenuItem2McIconMc.setOrigin(0, 0);

		// igloomapMenuItem2Mc
		const igloomapMenuItem2Mc = this.add.container(0, 0, [
			igloomapMenuItem2McItemBtn,
			igloomapMenuItem2McNameTxt,
			igloomapMenuItem2McIconMc
		]);

		// igloomapMenuItem4McItemBtn
		const igloomapMenuItem4McItemBtn = this.add.image(1014, 603, "igloomap", "igloomap/menuItem4McItemBtn");
		igloomapMenuItem4McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem4McNameTxt
		const igloomapMenuItem4McNameTxt = this.add.text(1078.0, 613.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem4McIconMc
		const igloomapMenuItem4McIconMc = this.add.image(1028, 608, "igloomap", "igloomap/menuItem4McIconMcFrame1");
		igloomapMenuItem4McIconMc.setOrigin(0, 0);

		// igloomapMenuItem4Mc
		const igloomapMenuItem4Mc = this.add.container(0, 0, [
			igloomapMenuItem4McItemBtn,
			igloomapMenuItem4McNameTxt,
			igloomapMenuItem4McIconMc
		]);

		// igloomapMenuItem5McItemBtn
		const igloomapMenuItem5McItemBtn = this.add.image(1014, 655, "igloomap", "igloomap/menuItem5McItemBtn");
		igloomapMenuItem5McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem5McNameTxt
		const igloomapMenuItem5McNameTxt = this.add.text(1078.0, 665.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem5McIconMc
		const igloomapMenuItem5McIconMc = this.add.image(1028, 660, "igloomap", "igloomap/menuItem5McIconMcFrame1");
		igloomapMenuItem5McIconMc.setOrigin(0, 0);

		// igloomapMenuItem5Mc
		const igloomapMenuItem5Mc = this.add.container(0, 0, [
			igloomapMenuItem5McItemBtn,
			igloomapMenuItem5McNameTxt,
			igloomapMenuItem5McIconMc
		]);

		// igloomapMenuItem6McItemBtn
		const igloomapMenuItem6McItemBtn = this.add.image(1014, 707, "igloomap", "igloomap/menuItem6McItemBtn");
		igloomapMenuItem6McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem6McNameTxt
		const igloomapMenuItem6McNameTxt = this.add.text(1078.0, 717.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem6McIconMc
		const igloomapMenuItem6McIconMc = this.add.image(1028, 712, "igloomap", "igloomap/menuItem6McIconMcFrame1");
		igloomapMenuItem6McIconMc.setOrigin(0, 0);

		// igloomapMenuItem6Mc
		const igloomapMenuItem6Mc = this.add.container(0, 0, [
			igloomapMenuItem6McItemBtn,
			igloomapMenuItem6McNameTxt,
			igloomapMenuItem6McIconMc
		]);

		// igloomapMenuItem7McItemBtn
		const igloomapMenuItem7McItemBtn = this.add.image(1014, 759, "igloomap", "igloomap/menuItem7McItemBtn");
		igloomapMenuItem7McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem7McNameTxt
		const igloomapMenuItem7McNameTxt = this.add.text(1078.0, 769.7, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem7McIconMc
		const igloomapMenuItem7McIconMc = this.add.image(1028, 764, "igloomap", "igloomap/menuItem7McIconMcFrame1");
		igloomapMenuItem7McIconMc.setOrigin(0, 0);

		// igloomapMenuItem7Mc
		const igloomapMenuItem7Mc = this.add.container(0, 0, [
			igloomapMenuItem7McItemBtn,
			igloomapMenuItem7McNameTxt,
			igloomapMenuItem7McIconMc
		]);

		// igloomapMenuScrollDownButton
		const igloomapMenuScrollDownButton = this.add.image(1358, 756, "igloomap", "igloomap/menuScrollDownButton");
		igloomapMenuScrollDownButton.setOrigin(0, 0);

		// igloomapMenuScrollUpButton
		const igloomapMenuScrollUpButton = this.add.image(1358, 388, "igloomap", "igloomap/menuScrollUpButton");
		igloomapMenuScrollUpButton.setOrigin(0, 0);

		// igloomapMenuMyPlayerMcItemBtn
		const igloomapMenuMyPlayerMcItemBtn = this.add.image(1014, 284, "igloomap", "igloomap/menuMyPlayerMcItemBtn");
		igloomapMenuMyPlayerMcItemBtn.setOrigin(0, 0);

		// igloomapMenuMyPlayerMcNameTxt
		const igloomapMenuMyPlayerMcNameTxt = this.add.text(1078.0, 294.5, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuMyPlayerMcArt1
		const igloomapMenuMyPlayerMcArt1 = this.add.image(1028, 293, "igloomap", "igloomap/menuMyPlayerMcArt1");
		igloomapMenuMyPlayerMcArt1.setOrigin(0, 0);

		// igloomapMenuMyPlayerMc
		const igloomapMenuMyPlayerMc = this.add.container(0, 0, [
			igloomapMenuMyPlayerMcItemBtn,
			igloomapMenuMyPlayerMcNameTxt,
			igloomapMenuMyPlayerMcArt1
		]);

		// igloomapMenuItem3McItemBtn
		const igloomapMenuItem3McItemBtn = this.add.image(1014, 551, "igloomap", "igloomap/menuItem3McItemBtn");
		igloomapMenuItem3McItemBtn.setOrigin(0, 0);

		// igloomapMenuItem3McNameTxt
		const igloomapMenuItem3McNameTxt = this.add.text(1078.0, 561.5, "", {
			fontFamily: "Arial",
			fontSize: "24px",
			color: "#000000",
			fixedWidth: 275.6
		});

		// igloomapMenuItem3McIconMc
		const igloomapMenuItem3McIconMc = this.add.image(1028, 556, "igloomap", "igloomap/menuItem3McIconMcFrame1");
		igloomapMenuItem3McIconMc.setOrigin(0, 0);

		// igloomapMenuItem3Mc
		const igloomapMenuItem3Mc = this.add.container(0, 0, [
			igloomapMenuItem3McItemBtn,
			igloomapMenuItem3McNameTxt,
			igloomapMenuItem3McIconMc
		]);

		// igloomapMenuArt2
		const igloomapMenuArt2 = this.add.image(890, 145, "igloomap", "igloomap/menuArt2");
		igloomapMenuArt2.setOrigin(0, 0);

		// igloomapMenuOpenIgloosText
		const igloomapMenuOpenIgloosText = this.add.text(1030.8, 363.5, "Open igloos", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "22px",
			color: "#999999",
			fixedWidth: 360.2
		});

		// igloomapMenu
		const igloomapMenu = this.add.container(0, 0, [
			igloomapMenuArt1,
			igloomapMenuItem0Mc,
			igloomapMenuItem1Mc,
			igloomapMenuItem2Mc,
			igloomapMenuItem4Mc,
			igloomapMenuItem5Mc,
			igloomapMenuItem6Mc,
			igloomapMenuItem7Mc,
			igloomapMenuScrollDownButton,
			igloomapMenuScrollUpButton,
			igloomapMenuMyPlayerMc,
			igloomapMenuItem3Mc,
			igloomapMenuArt2,
			igloomapMenuOpenIgloosText
		]);

		// Setting global instances starts here
		this.iglooMenu = igloomapMenu;
		this.iglooScrollUp = igloomapMenuScrollUpButton;
		this.iglooScrollDown = igloomapMenuScrollDownButton;
		this.iglooMyName = igloomapMenuMyPlayerMcNameTxt;
		this.iglooSpots = [
			igloomapMapIgloosContainerIgloo0,
			igloomapMapIgloosContainerIgloo1,
			igloomapMapIgloosContainerIgloo2,
			igloomapMapIgloosContainerIgloo3,
			igloomapMapIgloosContainerIgloo4,
			igloomapMapIgloosContainerIgloo5,
			igloomapMapIgloosContainerIgloo6,
			igloomapMapIgloosContainerIgloo7,
			igloomapMapIgloosContainerIgloo8,
			igloomapMapIgloosContainerIgloo9,
			igloomapMapIgloosContainerIgloo10,
			igloomapMapIgloosContainerIgloo11,
			igloomapMapIgloosContainerIgloo12,
			igloomapMapIgloosContainerIgloo13,
			igloomapMapIgloosContainerIgloo14,
			igloomapMapIgloosContainerIgloo15,
			igloomapMapIgloosContainerIgloo16,
			igloomapMapIgloosContainerIgloo17,
			igloomapMapIgloosContainerIgloo18,
			igloomapMapIgloosContainerIgloo19,
			igloomapMapIgloosContainerIgloo20,
			igloomapMapIgloosContainerIgloo21,
			igloomapMapIgloosContainerIgloo22,
			igloomapMapIgloosContainerIgloo23,
			igloomapMapIgloosContainerIgloo24,
			igloomapMapIgloosContainerIgloo25,
			igloomapMapIgloosContainerIgloo26,
			igloomapMapIgloosContainerIgloo27,
			igloomapMapIgloosContainerIgloo28,
			igloomapMapIgloosContainerIgloo29
		];
		this.iglooNames = [
			igloomapMenuItem0McNameTxt,
			igloomapMenuItem1McNameTxt,
			igloomapMenuItem2McNameTxt,
			igloomapMenuItem3McNameTxt,
			igloomapMenuItem4McNameTxt,
			igloomapMenuItem5McNameTxt,
			igloomapMenuItem6McNameTxt,
			igloomapMenuItem7McNameTxt
		];
		this.iglooIcons = [
			igloomapMenuItem0McIconMc,
			igloomapMenuItem1McIconMc,
			igloomapMenuItem2McIconMc,
			igloomapMenuItem3McIconMc,
			igloomapMenuItem4McIconMc,
			igloomapMenuItem5McIconMc,
			igloomapMenuItem6McIconMc,
			igloomapMenuItem7McIconMc
		];
		this.iglooButtons = [
			igloomapMenuItem0McItemBtn,
			igloomapMenuItem1McItemBtn,
			igloomapMenuItem2McItemBtn,
			igloomapMenuItem3McItemBtn,
			igloomapMenuItem4McItemBtn,
			igloomapMenuItem5McItemBtn,
			igloomapMenuItem6McItemBtn,
			igloomapMenuItem7McItemBtn
		];
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		igloomapMenuItem3McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuMyPlayerMcItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuScrollUpButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuScrollDownButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem7McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem6McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem5McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem4McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem2McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem1McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMenuItem0McItemBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo19.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo20.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo17.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo18.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo28.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo29.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo16.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo15.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo24.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo23.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo6.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo8.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo9.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo21.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo22.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo27.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo0.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo14.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo10.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo25.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo12.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo13.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo11.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo7.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapIgloosContainerIgloo26.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		igloomapMapIgloosContainerIgloo26.on("pointerup", () => {
			joinIglooSpot(this, 26);
		});

		igloomapMapIgloosContainerIgloo7.on("pointerup", () => {
			joinIglooSpot(this, 7);
		});

		igloomapMapIgloosContainerIgloo11.on("pointerup", () => {
			joinIglooSpot(this, 11);
		});

		igloomapMapIgloosContainerIgloo4.on("pointerup", () => {
			joinIglooSpot(this, 4);
		});

		igloomapMapIgloosContainerIgloo13.on("pointerup", () => {
			joinIglooSpot(this, 13);
		});

		igloomapMapIgloosContainerIgloo12.on("pointerup", () => {
			joinIglooSpot(this, 12);
		});

		igloomapMapIgloosContainerIgloo25.on("pointerup", () => {
			joinIglooSpot(this, 25);
		});

		igloomapMapIgloosContainerIgloo2.on("pointerup", () => {
			joinIglooSpot(this, 2);
		});

		igloomapMapIgloosContainerIgloo10.on("pointerup", () => {
			joinIglooSpot(this, 10);
		});

		igloomapMapIgloosContainerIgloo14.on("pointerup", () => {
			joinIglooSpot(this, 14);
		});

		igloomapMapIgloosContainerIgloo3.on("pointerup", () => {
			joinIglooSpot(this, 3);
		});

		igloomapMapIgloosContainerIgloo1.on("pointerup", () => {
			joinIglooSpot(this, 1);
		});

		igloomapMapIgloosContainerIgloo0.on("pointerup", () => {
			joinIglooSpot(this, 0);
		});

		igloomapMapIgloosContainerIgloo27.on("pointerup", () => {
			joinIglooSpot(this, 27);
		});

		igloomapMapIgloosContainerIgloo22.on("pointerup", () => {
			joinIglooSpot(this, 22);
		});

		igloomapMapIgloosContainerIgloo21.on("pointerup", () => {
			joinIglooSpot(this, 21);
		});

		igloomapMapIgloosContainerIgloo9.on("pointerup", () => {
			joinIglooSpot(this, 9);
		});

		igloomapMapIgloosContainerIgloo5.on("pointerup", () => {
			joinIglooSpot(this, 5);
		});

		igloomapMapIgloosContainerIgloo8.on("pointerup", () => {
			joinIglooSpot(this, 8);
		});

		igloomapMapIgloosContainerIgloo6.on("pointerup", () => {
			joinIglooSpot(this, 6);
		});

		igloomapMapIgloosContainerIgloo23.on("pointerup", () => {
			joinIglooSpot(this, 23);
		});

		igloomapMapIgloosContainerIgloo24.on("pointerup", () => {
			joinIglooSpot(this, 24);
		});

		igloomapMapIgloosContainerIgloo15.on("pointerup", () => {
			joinIglooSpot(this, 15);
		});

		igloomapMapIgloosContainerIgloo16.on("pointerup", () => {
			joinIglooSpot(this, 16);
		});

		igloomapMapIgloosContainerIgloo29.on("pointerup", () => {
			joinIglooSpot(this, 29);
		});

		igloomapMapIgloosContainerIgloo28.on("pointerup", () => {
			joinIglooSpot(this, 28);
		});

		igloomapMapIgloosContainerIgloo18.on("pointerup", () => {
			joinIglooSpot(this, 18);
		});

		igloomapMapIgloosContainerIgloo17.on("pointerup", () => {
			joinIglooSpot(this, 17);
		});

		igloomapMapIgloosContainerIgloo20.on("pointerup", () => {
			joinIglooSpot(this, 20);
		});

		igloomapMapIgloosContainerIgloo19.on("pointerup", () => {
			joinIglooSpot(this, 19);
		});

		addButtonStates(igloomapMapCloseButton, "igloomap/mapCloseButton");

		igloomapMapCloseButton.on("pointerup", () => {
			closeMenu(this, SCENE_INTERFACE_IGLOO_MAP);
		});

		addButtonStates(igloomapMenuItem0McItemBtn, "igloomap/menuItem0McItemBtn");

		igloomapMenuItem0McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 0);
		});

		addButtonStates(igloomapMenuItem1McItemBtn, "igloomap/menuItem1McItemBtn");

		igloomapMenuItem1McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 1);
		});

		addButtonStates(igloomapMenuItem2McItemBtn, "igloomap/menuItem2McItemBtn");

		igloomapMenuItem2McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 2);
		});

		addButtonStates(igloomapMenuItem4McItemBtn, "igloomap/menuItem4McItemBtn");

		igloomapMenuItem4McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 4);
		});

		addButtonStates(igloomapMenuItem5McItemBtn, "igloomap/menuItem5McItemBtn");

		igloomapMenuItem5McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 5);
		});

		addButtonStates(igloomapMenuItem6McItemBtn, "igloomap/menuItem6McItemBtn");

		igloomapMenuItem6McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 6);
		});

		addButtonStates(igloomapMenuItem7McItemBtn, "igloomap/menuItem7McItemBtn");

		igloomapMenuItem7McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 7);
		});

		addButtonStates(igloomapMenuScrollDownButton, "igloomap/menuScrollDownButton");

		igloomapMenuScrollDownButton.on("pointerup", () => {
			showIglooPage(this, this.iglooPage + 1);
		});

		addButtonStates(igloomapMenuScrollUpButton, "igloomap/menuScrollUpButton");

		igloomapMenuScrollUpButton.on("pointerup", () => {
			showIglooPage(this, this.iglooPage - 1);
		});

		addButtonStates(igloomapMenuMyPlayerMcItemBtn, "igloomap/menuMyPlayerMcItemBtn");

		igloomapMenuMyPlayerMcItemBtn.on("pointerup", () => {
			joinMyIgloo(this);
		});

		addButtonStates(igloomapMenuItem3McItemBtn, "igloomap/menuItem3McItemBtn");

		igloomapMenuItem3McItemBtn.on("pointerup", () => {
			joinIglooRow(this, 3);
		});
		// All interactive events end here

		setupIglooMap(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_IGLOO_MAP);
	}
}
