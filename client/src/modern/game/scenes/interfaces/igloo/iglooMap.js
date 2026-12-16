import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { createAnimation } from "../../../../../shared/animations/animations.js";
import { closeIglooMap, joinIglooSpot, joinMyIgloo, selectIglooMapTab, setupIglooMap } from "./iglooMapHelper";
import { SCENE_INTERFACE_IGLOO_MAP } from "../../sceneNames";

export class InterfaceIglooMapScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_IGLOO_MAP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "igloomap",
			paths: ["assets/interfaces/igloomap/igloomap.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	createContent() {
		// igloomapMapArt1
		const igloomapMapArt1 = this.add.image(0, 0, "igloomap", "igloomap/mapArt1");
		igloomapMapArt1.setOrigin(0, 0);

		// igloomapMapPostcardArt1
		const igloomapMapPostcardArt1 = this.add.image(73, 93, "igloomap", "igloomap/mapPostcardArt1");
		igloomapMapPostcardArt1.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo26
		const igloomapMapPostcardIgloosIgloo26 = this.add.image(629, 327, "igloomap", "igloomap/mapPostcardIgloosIgloo26");
		igloomapMapPostcardIgloosIgloo26.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo7
		const igloomapMapPostcardIgloosIgloo7 = this.add.image(672, 352, "igloomap", "igloomap/mapPostcardIgloosIgloo7");
		igloomapMapPostcardIgloosIgloo7.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo11
		const igloomapMapPostcardIgloosIgloo11 = this.add.image(741, 367, "igloomap", "igloomap/mapPostcardIgloosIgloo11");
		igloomapMapPostcardIgloosIgloo11.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo4
		const igloomapMapPostcardIgloosIgloo4 = this.add.image(701, 404, "igloomap", "igloomap/mapPostcardIgloosIgloo4");
		igloomapMapPostcardIgloosIgloo4.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo13
		const igloomapMapPostcardIgloosIgloo13 = this.add.image(533, 366, "igloomap", "igloomap/mapPostcardIgloosIgloo13");
		igloomapMapPostcardIgloosIgloo13.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo12
		const igloomapMapPostcardIgloosIgloo12 = this.add.image(581, 404, "igloomap", "igloomap/mapPostcardIgloosIgloo12");
		igloomapMapPostcardIgloosIgloo12.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo25
		const igloomapMapPostcardIgloosIgloo25 = this.add.image(624, 447, "igloomap", "igloomap/mapPostcardIgloosIgloo25");
		igloomapMapPostcardIgloosIgloo25.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo2
		const igloomapMapPostcardIgloosIgloo2 = this.add.image(608, 506, "igloomap", "igloomap/mapPostcardIgloosIgloo2");
		igloomapMapPostcardIgloosIgloo2.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo10
		const igloomapMapPostcardIgloosIgloo10 = this.add.image(767, 578, "igloomap", "igloomap/mapPostcardIgloosIgloo10");
		igloomapMapPostcardIgloosIgloo10.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo14
		const igloomapMapPostcardIgloosIgloo14 = this.add.image(803, 460, "igloomap", "igloomap/mapPostcardIgloosIgloo14");
		igloomapMapPostcardIgloosIgloo14.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo3
		const igloomapMapPostcardIgloosIgloo3 = this.add.image(759, 482, "igloomap", "igloomap/mapPostcardIgloosIgloo3");
		igloomapMapPostcardIgloosIgloo3.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo1
		const igloomapMapPostcardIgloosIgloo1 = this.add.image(705, 519, "igloomap", "igloomap/mapPostcardIgloosIgloo1");
		igloomapMapPostcardIgloosIgloo1.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo0
		const igloomapMapPostcardIgloosIgloo0 = this.add.image(652, 556, "igloomap", "igloomap/mapPostcardIgloosIgloo0");
		igloomapMapPostcardIgloosIgloo0.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo27
		const igloomapMapPostcardIgloosIgloo27 = this.add.image(299, 460, "igloomap", "igloomap/mapPostcardIgloosIgloo27");
		igloomapMapPostcardIgloosIgloo27.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo22
		const igloomapMapPostcardIgloosIgloo22 = this.add.image(363, 482, "igloomap", "igloomap/mapPostcardIgloosIgloo22");
		igloomapMapPostcardIgloosIgloo22.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo21
		const igloomapMapPostcardIgloosIgloo21 = this.add.image(427, 503, "igloomap", "igloomap/mapPostcardIgloosIgloo21");
		igloomapMapPostcardIgloosIgloo21.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo9
		const igloomapMapPostcardIgloosIgloo9 = this.add.image(491, 525, "igloomap", "igloomap/mapPostcardIgloosIgloo9");
		igloomapMapPostcardIgloosIgloo9.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo5
		const igloomapMapPostcardIgloosIgloo5 = this.add.image(537, 573, "igloomap", "igloomap/mapPostcardIgloosIgloo5");
		igloomapMapPostcardIgloosIgloo5.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo8
		const igloomapMapPostcardIgloosIgloo8 = this.add.image(854, 616, "igloomap", "igloomap/mapPostcardIgloosIgloo8");
		igloomapMapPostcardIgloosIgloo8.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo6
		const igloomapMapPostcardIgloosIgloo6 = this.add.image(740, 631, "igloomap", "igloomap/mapPostcardIgloosIgloo6");
		igloomapMapPostcardIgloosIgloo6.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo23
		const igloomapMapPostcardIgloosIgloo23 = this.add.image(517, 439, "igloomap", "igloomap/mapPostcardIgloosIgloo23");
		igloomapMapPostcardIgloosIgloo23.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo24
		const igloomapMapPostcardIgloosIgloo24 = this.add.image(462, 436, "igloomap", "igloomap/mapPostcardIgloosIgloo24");
		igloomapMapPostcardIgloosIgloo24.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo15
		const igloomapMapPostcardIgloosIgloo15 = this.add.image(859, 499, "igloomap", "igloomap/mapPostcardIgloosIgloo15");
		igloomapMapPostcardIgloosIgloo15.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo16
		const igloomapMapPostcardIgloosIgloo16 = this.add.image(415, 603, "igloomap", "igloomap/mapPostcardIgloosIgloo16");
		igloomapMapPostcardIgloosIgloo16.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo29
		const igloomapMapPostcardIgloosIgloo29 = this.add.image(190, 496, "igloomap", "igloomap/mapPostcardIgloosIgloo29");
		igloomapMapPostcardIgloosIgloo29.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo28
		const igloomapMapPostcardIgloosIgloo28 = this.add.image(246, 549, "igloomap", "igloomap/mapPostcardIgloosIgloo28");
		igloomapMapPostcardIgloosIgloo28.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo18
		const igloomapMapPostcardIgloosIgloo18 = this.add.image(308, 570, "igloomap", "igloomap/mapPostcardIgloosIgloo18");
		igloomapMapPostcardIgloosIgloo18.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo17
		const igloomapMapPostcardIgloosIgloo17 = this.add.image(348, 631, "igloomap", "igloomap/mapPostcardIgloosIgloo17");
		igloomapMapPostcardIgloosIgloo17.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo20
		const igloomapMapPostcardIgloosIgloo20 = this.add.image(493, 637, "igloomap", "igloomap/mapPostcardIgloosIgloo20");
		igloomapMapPostcardIgloosIgloo20.setOrigin(0, 0);

		// igloomapMapPostcardIgloosIgloo19
		const igloomapMapPostcardIgloosIgloo19 = this.add.image(557, 658, "igloomap", "igloomap/mapPostcardIgloosIgloo19");
		igloomapMapPostcardIgloosIgloo19.setOrigin(0, 0);

		// igloomapMapPostcardIgloos
		const igloomapMapPostcardIgloos = this.add.container(0, 0, [
			igloomapMapPostcardIgloosIgloo26,
			igloomapMapPostcardIgloosIgloo7,
			igloomapMapPostcardIgloosIgloo11,
			igloomapMapPostcardIgloosIgloo4,
			igloomapMapPostcardIgloosIgloo13,
			igloomapMapPostcardIgloosIgloo12,
			igloomapMapPostcardIgloosIgloo25,
			igloomapMapPostcardIgloosIgloo2,
			igloomapMapPostcardIgloosIgloo10,
			igloomapMapPostcardIgloosIgloo14,
			igloomapMapPostcardIgloosIgloo3,
			igloomapMapPostcardIgloosIgloo1,
			igloomapMapPostcardIgloosIgloo0,
			igloomapMapPostcardIgloosIgloo27,
			igloomapMapPostcardIgloosIgloo22,
			igloomapMapPostcardIgloosIgloo21,
			igloomapMapPostcardIgloosIgloo9,
			igloomapMapPostcardIgloosIgloo5,
			igloomapMapPostcardIgloosIgloo8,
			igloomapMapPostcardIgloosIgloo6,
			igloomapMapPostcardIgloosIgloo23,
			igloomapMapPostcardIgloosIgloo24,
			igloomapMapPostcardIgloosIgloo15,
			igloomapMapPostcardIgloosIgloo16,
			igloomapMapPostcardIgloosIgloo29,
			igloomapMapPostcardIgloosIgloo28,
			igloomapMapPostcardIgloosIgloo18,
			igloomapMapPostcardIgloosIgloo17,
			igloomapMapPostcardIgloosIgloo20,
			igloomapMapPostcardIgloosIgloo19
		]);

		// igloomapMapPostcardProgressIndicator
		const igloomapMapPostcardProgressIndicator = this.add.sprite(594, 442, "igloomap", "igloomap/mapPostcardProgressIndicatorFrame1");
		igloomapMapPostcardProgressIndicator.setOrigin(0, 0);

		// igloomapMapPostcard
		const igloomapMapPostcard = this.add.container(0, 0, [
			igloomapMapPostcardArt1,
			igloomapMapPostcardIgloos,
			igloomapMapPostcardProgressIndicator
		]);

		// igloomapMapListArt1
		const igloomapMapListArt1 = this.add.image(1024, 116, "igloomap", "igloomap/mapListArt1");
		igloomapMapListArt1.setOrigin(0, 0);

		// igloomapMapListTabPaneTab2Art1
		const igloomapMapListTabPaneTab2Art1 = this.add.image(1320, 216, "igloomap", "igloomap/mapListTabPaneTab2Art1");
		igloomapMapListTabPaneTab2Art1.setOrigin(0, 0);

		// igloomapMapListTabPaneTab2Label
		const igloomapMapListTabPaneTab2Label = this.add.text(1323.9, 235.4, "", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "20px",
			color: "#4283c0",
			align: "center",
			fixedWidth: 120.0
		});

		// igloomapMapListTabPaneTab2
		const igloomapMapListTabPaneTab2 = this.add.container(0, 0, [
			igloomapMapListTabPaneTab2Art1,
			igloomapMapListTabPaneTab2Label
		]);

		// igloomapMapListTabPaneTab1Art1
		const igloomapMapListTabPaneTab1Art1 = this.add.image(1186, 216, "igloomap", "igloomap/mapListTabPaneTab1Art1");
		igloomapMapListTabPaneTab1Art1.setOrigin(0, 0);

		// igloomapMapListTabPaneTab1Label
		const igloomapMapListTabPaneTab1Label = this.add.text(1190.5, 235.4, "", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "20px",
			color: "#4283c0",
			align: "center",
			fixedWidth: 120.0
		});

		// igloomapMapListTabPaneTab1
		const igloomapMapListTabPaneTab1 = this.add.container(0, 0, [
			igloomapMapListTabPaneTab1Art1,
			igloomapMapListTabPaneTab1Label
		]);

		// igloomapMapListTabPaneTab0Art1
		const igloomapMapListTabPaneTab0Art1 = this.add.image(1051, 216, "igloomap", "igloomap/mapListTabPaneTab0Art1");
		igloomapMapListTabPaneTab0Art1.setOrigin(0, 0);

		// igloomapMapListTabPaneTab0Label
		const igloomapMapListTabPaneTab0Label = this.add.text(1056.5, 235.4, "", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "20px",
			color: "#4283c0",
			align: "center",
			fixedWidth: 120.0
		});

		// igloomapMapListTabPaneTab0
		const igloomapMapListTabPaneTab0 = this.add.container(0, 0, [
			igloomapMapListTabPaneTab0Art1,
			igloomapMapListTabPaneTab0Label
		]);

		// igloomapMapListTabPaneArt1
		const igloomapMapListTabPaneArt1 = this.add.image(1039, 267, "igloomap", "igloomap/mapListTabPaneArt1");
		igloomapMapListTabPaneArt1.setOrigin(0, 0);

		// igloomapMapListTabPaneSelectedTabArt1
		const igloomapMapListTabPaneSelectedTabArt1 = this.add.image(1051, 216, "igloomap", "igloomap/mapListTabPaneSelectedTabArt1");
		igloomapMapListTabPaneSelectedTabArt1.setOrigin(0, 0);

		// igloomapMapListTabPaneSelectedTabLabel
		const igloomapMapListTabPaneSelectedTabLabel = this.add.text(1056.4, 235.3, "", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "20px",
			color: "#4283c0",
			align: "center",
			fixedWidth: 120.0
		});

		// igloomapMapListTabPaneSelectedTab
		const igloomapMapListTabPaneSelectedTab = this.add.container(0, 0, [
			igloomapMapListTabPaneSelectedTabArt1,
			igloomapMapListTabPaneSelectedTabLabel
		]);

		// igloomapMapListTabPaneSpinningArrowClip
		const igloomapMapListTabPaneSpinningArrowClip = this.add.sprite(1214, 521, "igloomap", "igloomap/mapListTabPaneSpinningArrowClipFrame1");
		igloomapMapListTabPaneSpinningArrowClip.setOrigin(0, 0);

		// igloomapMapListTabPane
		const igloomapMapListTabPane = this.add.container(0, 0, [
			igloomapMapListTabPaneTab2,
			igloomapMapListTabPaneTab1,
			igloomapMapListTabPaneTab0,
			igloomapMapListTabPaneArt1,
			igloomapMapListTabPaneSelectedTab,
			igloomapMapListTabPaneSpinningArrowClip
		]);

		// igloomapMapListLocalPlayerBackground
		const igloomapMapListLocalPlayerBackground = this.add.image(1064, 135, "igloomap", "igloomap/mapListLocalPlayerBackground");
		igloomapMapListLocalPlayerBackground.setOrigin(0, 0);

		// igloomapMapListLocalPlayerNameTxt
		const igloomapMapListLocalPlayerNameTxt = this.add.text(1128.9, 142.6, "Penguin1234", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#4283c0",
			fixedWidth: 249.9
		});

		// igloomapMapListLocalPlayerLikesLabelTxt
		const igloomapMapListLocalPlayerLikesLabelTxt = this.add.text(1128.9, 170.9, "Likes", {
			fontFamily: "cpBurbankSmall",
			fontSize: "16px",
			color: "#1f5380"
		});

		// igloomapMapListLocalPlayerLikesValueTxt
		const igloomapMapListLocalPlayerLikesValueTxt = this.add.text(1315.1, 169.9, "", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "18px",
			color: "#1f5380",
			fixedWidth: 86.9
		});

		// igloomapMapListLocalPlayerPopulationValueTxt
		const igloomapMapListLocalPlayerPopulationValueTxt = this.add.text(1331.9, 158.5, "", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#4283c0",
			fixedWidth: 33.5
		});

		// igloomapMapListLocalPlayerStarIcon
		const igloomapMapListLocalPlayerStarIcon = this.add.image(1078, 149, "igloomap", "igloomap/mapListLocalPlayerStarIcon");
		igloomapMapListLocalPlayerStarIcon.setOrigin(0, 0);

		// igloomapMapListLocalPlayerEveryoneIcon
		const igloomapMapListLocalPlayerEveryoneIcon = this.add.image(1078, 147, "igloomap", "igloomap/mapListLocalPlayerEveryoneIcon");
		igloomapMapListLocalPlayerEveryoneIcon.setOrigin(0, 0);

		// igloomapMapListLocalPlayerFriendsIcon
		const igloomapMapListLocalPlayerFriendsIcon = this.add.image(1081, 150, "igloomap", "igloomap/mapListLocalPlayerFriendsIcon");
		igloomapMapListLocalPlayerFriendsIcon.setOrigin(0, 0);

		// igloomapMapListLocalPlayerBestFriendsIcon
		const igloomapMapListLocalPlayerBestFriendsIcon = this.add.image(1060, 129, "igloomap", "igloomap/mapListLocalPlayerBestFriendsIcon");
		igloomapMapListLocalPlayerBestFriendsIcon.setOrigin(0, 0);

		// igloomapMapListLocalPlayerPenguinIcon
		const igloomapMapListLocalPlayerPenguinIcon = this.add.image(1371, 154, "igloomap", "igloomap/mapListLocalPlayerPenguinIcon");
		igloomapMapListLocalPlayerPenguinIcon.setOrigin(0, 0);

		// igloomapMapListLocalPlayerLockIcon
		const igloomapMapListLocalPlayerLockIcon = this.add.image(1371, 153, "igloomap", "igloomap/mapListLocalPlayerLockIcon");
		igloomapMapListLocalPlayerLockIcon.setOrigin(0, 0);

		// igloomapMapListLocalPlayer
		const igloomapMapListLocalPlayer = this.add.container(0, 0, [
			igloomapMapListLocalPlayerBackground,
			igloomapMapListLocalPlayerNameTxt,
			igloomapMapListLocalPlayerLikesLabelTxt,
			igloomapMapListLocalPlayerLikesValueTxt,
			igloomapMapListLocalPlayerPopulationValueTxt,
			igloomapMapListLocalPlayerStarIcon,
			igloomapMapListLocalPlayerEveryoneIcon,
			igloomapMapListLocalPlayerFriendsIcon,
			igloomapMapListLocalPlayerBestFriendsIcon,
			igloomapMapListLocalPlayerPenguinIcon,
			igloomapMapListLocalPlayerLockIcon
		]);

		// igloomapMapList
		const igloomapMapList = this.add.container(0, 0, [
			igloomapMapListArt1,
			igloomapMapListTabPane,
			igloomapMapListLocalPlayer
		]);

		// igloomapMapCloseButton
		const igloomapMapCloseButton = this.add.image(1418, 130, "igloomap", "igloomap/mapCloseButton");
		igloomapMapCloseButton.setOrigin(0, 0);

		// igloomapMapArt2
		const igloomapMapArt2 = this.add.image(13, 132, "igloomap", "igloomap/mapArt2");
		igloomapMapArt2.setOrigin(0, 0);

		// igloomapMap
		const igloomapMap = this.add.container(0, 0, [
			igloomapMapArt1,
			igloomapMapPostcard,
			igloomapMapList,
			igloomapMapCloseButton,
			igloomapMapArt2
		]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "igloomap_progress",
			"phaserAnimationKey": "igloomap_progress_play",
			"textureKey": "igloomap",
			"framePrefix": "igloomap/mapPostcardProgressIndicatorFrame",
			"frames": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "igloomap_spinner",
			"phaserAnimationKey": "igloomap_spinner_play",
			"textureKey": "igloomap",
			"framePrefix": "igloomap/mapListTabPaneSpinningArrowClipFrame",
			"frames": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
			"frameRate": 24,
			"repeat": -1
		});

		igloomapMapPostcardProgressIndicator.play("igloomap_progress_play");
		igloomapMapListTabPaneSpinningArrowClip.play("igloomap_spinner_play");
		// Creating animations ends here

		// Setting global instances starts here
		this.iglooTabPane = igloomapMapListTabPane;
		this.iglooProgress = igloomapMapPostcardProgressIndicator;
		this.iglooListSpinner = igloomapMapListTabPaneSpinningArrowClip;
		this.iglooSelectedTab = igloomapMapListTabPaneSelectedTab;
		this.iglooSelectedTabLabel = igloomapMapListTabPaneSelectedTabLabel;
		this.iglooMyBackground = igloomapMapListLocalPlayerBackground;
		this.iglooMyName = igloomapMapListLocalPlayerNameTxt;
		this.iglooMyLikesLabel = igloomapMapListLocalPlayerLikesLabelTxt;
		this.iglooMyLikes = igloomapMapListLocalPlayerLikesValueTxt;
		this.iglooMyPopulation = igloomapMapListLocalPlayerPopulationValueTxt;
		this.iglooSpots = [
			igloomapMapPostcardIgloosIgloo0,
			igloomapMapPostcardIgloosIgloo1,
			igloomapMapPostcardIgloosIgloo2,
			igloomapMapPostcardIgloosIgloo3,
			igloomapMapPostcardIgloosIgloo4,
			igloomapMapPostcardIgloosIgloo5,
			igloomapMapPostcardIgloosIgloo6,
			igloomapMapPostcardIgloosIgloo7,
			igloomapMapPostcardIgloosIgloo8,
			igloomapMapPostcardIgloosIgloo9,
			igloomapMapPostcardIgloosIgloo10,
			igloomapMapPostcardIgloosIgloo11,
			igloomapMapPostcardIgloosIgloo12,
			igloomapMapPostcardIgloosIgloo13,
			igloomapMapPostcardIgloosIgloo14,
			igloomapMapPostcardIgloosIgloo15,
			igloomapMapPostcardIgloosIgloo16,
			igloomapMapPostcardIgloosIgloo17,
			igloomapMapPostcardIgloosIgloo18,
			igloomapMapPostcardIgloosIgloo19,
			igloomapMapPostcardIgloosIgloo20,
			igloomapMapPostcardIgloosIgloo21,
			igloomapMapPostcardIgloosIgloo22,
			igloomapMapPostcardIgloosIgloo23,
			igloomapMapPostcardIgloosIgloo24,
			igloomapMapPostcardIgloosIgloo25,
			igloomapMapPostcardIgloosIgloo26,
			igloomapMapPostcardIgloosIgloo27,
			igloomapMapPostcardIgloosIgloo28,
			igloomapMapPostcardIgloosIgloo29
		];
		this.iglooTabs = [
			igloomapMapListTabPaneTab0Art1,
			igloomapMapListTabPaneTab1Art1,
			igloomapMapListTabPaneTab2Art1
		];
		this.iglooTabLabels = [
			igloomapMapListTabPaneTab0Label,
			igloomapMapListTabPaneTab1Label,
			igloomapMapListTabPaneTab2Label
		];
		this.iglooMyIcons = {
			star: igloomapMapListLocalPlayerStarIcon,
			everyone: igloomapMapListLocalPlayerEveryoneIcon,
			friends: igloomapMapListLocalPlayerFriendsIcon,
			bestFriends: igloomapMapListLocalPlayerBestFriendsIcon
		};
		this.iglooMyStatusIcons = [
			igloomapMapListLocalPlayerPenguinIcon,
			igloomapMapListLocalPlayerLockIcon
		];
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		igloomapMapCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapListLocalPlayerBackground.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapListTabPaneTab0Art1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapListTabPaneTab1Art1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapListTabPaneTab2Art1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo19.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo20.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo17.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo18.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo28.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo29.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo16.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo15.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo24.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo23.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo6.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo8.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo9.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo21.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo22.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo27.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo0.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo14.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo10.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo25.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo12.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo13.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo11.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo7.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapPostcardIgloosIgloo26.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomapMapArt1.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		igloomapMapPostcardIgloosIgloo26.on("pointerup", () => {
			joinIglooSpot(this, 26);
		});

		igloomapMapPostcardIgloosIgloo7.on("pointerup", () => {
			joinIglooSpot(this, 7);
		});

		igloomapMapPostcardIgloosIgloo11.on("pointerup", () => {
			joinIglooSpot(this, 11);
		});

		igloomapMapPostcardIgloosIgloo4.on("pointerup", () => {
			joinIglooSpot(this, 4);
		});

		igloomapMapPostcardIgloosIgloo13.on("pointerup", () => {
			joinIglooSpot(this, 13);
		});

		igloomapMapPostcardIgloosIgloo12.on("pointerup", () => {
			joinIglooSpot(this, 12);
		});

		igloomapMapPostcardIgloosIgloo25.on("pointerup", () => {
			joinIglooSpot(this, 25);
		});

		igloomapMapPostcardIgloosIgloo2.on("pointerup", () => {
			joinIglooSpot(this, 2);
		});

		igloomapMapPostcardIgloosIgloo10.on("pointerup", () => {
			joinIglooSpot(this, 10);
		});

		igloomapMapPostcardIgloosIgloo14.on("pointerup", () => {
			joinIglooSpot(this, 14);
		});

		igloomapMapPostcardIgloosIgloo3.on("pointerup", () => {
			joinIglooSpot(this, 3);
		});

		igloomapMapPostcardIgloosIgloo1.on("pointerup", () => {
			joinIglooSpot(this, 1);
		});

		igloomapMapPostcardIgloosIgloo0.on("pointerup", () => {
			joinIglooSpot(this, 0);
		});

		igloomapMapPostcardIgloosIgloo27.on("pointerup", () => {
			joinIglooSpot(this, 27);
		});

		igloomapMapPostcardIgloosIgloo22.on("pointerup", () => {
			joinIglooSpot(this, 22);
		});

		igloomapMapPostcardIgloosIgloo21.on("pointerup", () => {
			joinIglooSpot(this, 21);
		});

		igloomapMapPostcardIgloosIgloo9.on("pointerup", () => {
			joinIglooSpot(this, 9);
		});

		igloomapMapPostcardIgloosIgloo5.on("pointerup", () => {
			joinIglooSpot(this, 5);
		});

		igloomapMapPostcardIgloosIgloo8.on("pointerup", () => {
			joinIglooSpot(this, 8);
		});

		igloomapMapPostcardIgloosIgloo6.on("pointerup", () => {
			joinIglooSpot(this, 6);
		});

		igloomapMapPostcardIgloosIgloo23.on("pointerup", () => {
			joinIglooSpot(this, 23);
		});

		igloomapMapPostcardIgloosIgloo24.on("pointerup", () => {
			joinIglooSpot(this, 24);
		});

		igloomapMapPostcardIgloosIgloo15.on("pointerup", () => {
			joinIglooSpot(this, 15);
		});

		igloomapMapPostcardIgloosIgloo16.on("pointerup", () => {
			joinIglooSpot(this, 16);
		});

		igloomapMapPostcardIgloosIgloo29.on("pointerup", () => {
			joinIglooSpot(this, 29);
		});

		igloomapMapPostcardIgloosIgloo28.on("pointerup", () => {
			joinIglooSpot(this, 28);
		});

		igloomapMapPostcardIgloosIgloo18.on("pointerup", () => {
			joinIglooSpot(this, 18);
		});

		igloomapMapPostcardIgloosIgloo17.on("pointerup", () => {
			joinIglooSpot(this, 17);
		});

		igloomapMapPostcardIgloosIgloo20.on("pointerup", () => {
			joinIglooSpot(this, 20);
		});

		igloomapMapPostcardIgloosIgloo19.on("pointerup", () => {
			joinIglooSpot(this, 19);
		});

		igloomapMapListTabPaneTab2Art1.on("pointerup", () => {
			selectIglooMapTab(this, 2);
		});

		igloomapMapListTabPaneTab1Art1.on("pointerup", () => {
			selectIglooMapTab(this, 1);
		});

		igloomapMapListTabPaneTab0Art1.on("pointerup", () => {
			selectIglooMapTab(this, 0);
		});

		addButtonStates(igloomapMapListLocalPlayerBackground, "igloomap/mapListLocalPlayerBackground");

		igloomapMapListLocalPlayerBackground.on("pointerup", () => {
			joinMyIgloo(this);
		});

		addButtonStates(igloomapMapCloseButton, "igloomap/mapCloseButton");

		igloomapMapCloseButton.on("pointerup", () => {
			closeIglooMap(this);
		});
		// All interactive events end here

		setupIglooMap(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_IGLOO_MAP);
	}
}
