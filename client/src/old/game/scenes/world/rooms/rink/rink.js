import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_CATALOG_SPORT, SCENE_ROOM_ICE_RINK, SCENE_ROOM_SNOW_FORTS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { HockeyGame } from '../../../../../../shared/game/hockey/hockeyGame.js';
import { sendGetPuckPacket, sendPuckMovePacket } from '../../../../../network/packets/world/puckPacket.js';

export class IceRinkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_RINK, "Ice Rink");
	}

	init(data) {
		super.init(data);
		this.hockeyGame = null;
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "rink",
			paths: ["assets/world/rooms/rink/rink.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "rink_walking_trigger",
			paths: ["assets/world/rooms/rink/rink_walking_trigger.png"]
		});
	}

	createContent() {
		// rinkBackground
		const rinkBackground = this.add.image(-32.5, -4.1, "rink", "rinkBackgroundIdle0001");
		rinkBackground.setOrigin(0, 0);

		// rinkSnacksLight
		const rinkSnacksLight = this.add.image(956.5, 94.9, "rink", "rinkSnacksLight");
		rinkSnacksLight.setOrigin(0, 0);
		rinkSnacksLight.visible = false;
		rinkSnacksLight.scaleY = 1.057;

		// rinkSnackslightBtn
		const rinkSnackslightBtn = this.add.image(926.3, -25.4682, "rink", "Shape_29");
		rinkSnackslightBtn.setOrigin(0, 0);
		rinkSnackslightBtn.alpha = 0.001;
		rinkSnackslightBtn.scaleY = 1.057;

		// rinkSportsLight
		const rinkSportsLight = this.add.image(1280.5, 139.9, "rink", "rinkSportsLight");
		rinkSportsLight.setOrigin(0, 0);
		rinkSportsLight.visible = false;
		rinkSportsLight.scaleY = 1.057;

		// rinkSportslightBtn
		const rinkSportslightBtn = this.add.image(1276.4, 65.0608, "rink", "Shape_34");
		rinkSportslightBtn.setOrigin(0, 0);
		rinkSportslightBtn.alpha = 0.001;
		rinkSportslightBtn.scaleY = 1.057;

		// rink45
		const rink45 = this.add.image(300.1, 237.9, "rink", "DefineSprite_45");
		rink45.setOrigin(0, 0);
		rink45.setDepth(175264);

		// rinkBoundingBox
		const rinkBoundingBox = this.add.image(120, 234, "rink", "DefineSprite_47");
		rinkBoundingBox.setOrigin(0, 0);
		rinkBoundingBox.visible = false;
		rinkBoundingBox.setDepth(240397);

		// rinkPuck
		const rinkPuck = this.add.image(776, 523, "rink", "DefineSprite_49");
		rinkPuck.setOrigin(0, 0);
		rinkPuck.setDepth(240397);

		// rinkP9
		const rinkP9 = this.add.image(326, 396, "rink", "DefineSprite_51");
		rinkP9.setOrigin(0, 0);
		rinkP9.visible = false;
		rinkP9.setDepth(240397);

		// rinkP1
		const rinkP1 = this.add.image(1318, 498, "rink", "DefineSprite_51");
		rinkP1.setOrigin(0, 0);
		rinkP1.visible = false;
		rinkP1.setDepth(240397);

		// rinkP8
		const rinkP8 = this.add.image(222, 502, "rink", "DefineSprite_51");
		rinkP8.setOrigin(0, 0);
		rinkP8.visible = false;
		rinkP8.setDepth(240397);

		// rinkP7
		const rinkP7 = this.add.image(208, 642, "rink", "DefineSprite_51");
		rinkP7.setOrigin(0, 0);
		rinkP7.visible = false;
		rinkP7.setDepth(240397);

		// rinkP6
		const rinkP6 = this.add.image(308, 730, "rink", "DefineSprite_51");
		rinkP6.setOrigin(0, 0);
		rinkP6.visible = false;
		rinkP6.setDepth(240397);

		// rinkP5
		const rinkP5 = this.add.image(450, 786, "rink", "DefineSprite_51");
		rinkP5.setOrigin(0, 0);
		rinkP5.visible = false;
		rinkP5.setDepth(240397);

		// rinkP4
		const rinkP4 = this.add.image(1142, 782, "rink", "DefineSprite_51");
		rinkP4.setOrigin(0, 0);
		rinkP4.visible = false;
		rinkP4.setDepth(240397);

		// rinkP3
		const rinkP3 = this.add.image(1268, 716, "rink", "DefineSprite_51");
		rinkP3.setOrigin(0, 0);
		rinkP3.visible = false;
		rinkP3.setDepth(240397);

		// rinkP2
		const rinkP2 = this.add.image(1340, 628, "rink", "DefineSprite_51");
		rinkP2.setOrigin(0, 0);
		rinkP2.visible = false;
		rinkP2.setDepth(240397);

		// rinkP10
		const rinkP10 = this.add.image(504, 356, "rink", "DefineSprite_51");
		rinkP10.setOrigin(0, 0);
		rinkP10.visible = false;
		rinkP10.setDepth(240397);

		// rinkP0
		const rinkP0 = this.add.image(1230, 400, "rink", "DefineSprite_51");
		rinkP0.setOrigin(0, 0);
		rinkP0.visible = false;
		rinkP0.setDepth(240397);

		// rinkP11
		const rinkP11 = this.add.image(1074, 357, "rink", "DefineSprite_51");
		rinkP11.setOrigin(0, 0);
		rinkP11.visible = false;
		rinkP11.setDepth(240397);

		// rinkNetBlockLeft
		const rinkNetBlockLeft = this.add.image(203.1, 512.972, "rink", "DefineSprite_52");
		rinkNetBlockLeft.setOrigin(0, 0);
		rinkNetBlockLeft.visible = false;
		rinkNetBlockLeft.scaleX = 1.0087;
		rinkNetBlockLeft.scaleY = 0.5298;
		rinkNetBlockLeft.setDepth(240397);

		// rinkNetBlockRight
		const rinkNetBlockRight = this.add.image(1255.1, 512.972, "rink", "DefineSprite_52");
		rinkNetBlockRight.setOrigin(0, 0);
		rinkNetBlockRight.visible = false;
		rinkNetBlockRight.scaleX = 1.0087;
		rinkNetBlockRight.scaleY = 0.5298;
		rinkNetBlockRight.setDepth(240397);

		// rinkFishdog
		const rinkFishdog = this.add.sprite(100.8, 96.4, "rink", "DefineSprite_74/DefineSprite_74_0001");
		rinkFishdog.setOrigin(0, 0);
		rinkFishdog.setDepth(121083);

		// rinkFishdogBtn
		const rinkFishdogBtn = this.add.image(134.2, 186.8, "rink", "Shape_68");
		rinkFishdogBtn.setOrigin(0, 0);
		rinkFishdogBtn.alpha = 0.001;
		rinkFishdogBtn.setDepth(121083);

		// rink77
		const rink77 = this.add.image(846.705, 175.509, "rink", "DefineSprite_77");
		rink77.setOrigin(0, 0);
		rink77.scaleX = 1.0215;
		rink77.scaleY = 1.0181;
		rink77.angle = 5.212;
		rink77.setDepth(107429);

		// rink96
		const rink96 = this.add.image(-35.5, 197.3, "rink", "DefineSprite_96");
		rink96.setOrigin(0, 0);
		rink96.setDepth(122040);

		// rink98
		const rink98 = this.add.image(77.2065, 450.2, "rink", "DefineSprite_98");
		rink98.setOrigin(0, 0);
		rink98.scaleX = -1.0169;
		rink98.scaleY = 1.0074;
		rink98.angle = 1.9919;
		rink98.setDepth(241033);

		// rink102
		const rink102 = this.add.image(-162.2, 385.1, "rink", "DefineSprite_102");
		rink102.setOrigin(0, 0);
		rink102.setDepth(277021);

		// rinkBleachers103
		const rinkBleachers103 = this.add.image(232, 213.5, "rink", "Shape_103");
		rinkBleachers103.setOrigin(0, 0);
		rinkBleachers103.setDepth(52379);

		// rinkBleachers105
		const rinkBleachers105 = this.add.image(683.2, 15.9, "rink", "DefineSprite_105");
		rinkBleachers105.setOrigin(0, 0);
		rinkBleachers105.setDepth(52379);

		// rinkBleachers106
		const rinkBleachers106 = this.add.image(229.9, 51.2, "rink", "Shape_106");
		rinkBleachers106.setOrigin(0, 0);
		rinkBleachers106.setDepth(52379);

		// rinkBleachers111
		const rinkBleachers111 = this.add.image(374.2, 109.2, "rink", "DefineSprite_111");
		rinkBleachers111.setOrigin(0, 0);
		rinkBleachers111.setDepth(52379);

		// rinkBleachers112
		const rinkBleachers112 = this.add.image(441.4, 103.6, "rink", "DefineSprite_112");
		rinkBleachers112.setOrigin(0, 0);
		rinkBleachers112.setDepth(52379);

		// rinkBleachers113
		const rinkBleachers113 = this.add.image(503, 97.6, "rink", "DefineSprite_113");
		rinkBleachers113.setOrigin(0, 0);
		rinkBleachers113.setDepth(52379);

		// rinkBleachers114
		const rinkBleachers114 = this.add.image(565, 92, "rink", "DefineSprite_114");
		rinkBleachers114.setOrigin(0, 0);
		rinkBleachers114.setDepth(52379);

		// rinkBleachers1112
		const rinkBleachers1112 = this.add.image(377.2, 104.5, "rink", "DefineSprite_111");
		rinkBleachers1112.setOrigin(0, 0);
		rinkBleachers1112.setDepth(52379);

		// rinkBleachers1122
		const rinkBleachers1122 = this.add.image(444.4, 98.9, "rink", "DefineSprite_112");
		rinkBleachers1122.setOrigin(0, 0);
		rinkBleachers1122.setDepth(52379);

		// rinkBleachers1132
		const rinkBleachers1132 = this.add.image(506, 92.9, "rink", "DefineSprite_113");
		rinkBleachers1132.setOrigin(0, 0);
		rinkBleachers1132.setDepth(52379);

		// rinkBleachers1142
		const rinkBleachers1142 = this.add.image(568, 87.3, "rink", "DefineSprite_114");
		rinkBleachers1142.setOrigin(0, 0);
		rinkBleachers1142.setDepth(52379);

		// rinkChair1Btn
		const rinkChair1Btn = this.add.image(377.3, 105.3, "rink", "Shape_115");
		rinkChair1Btn.setOrigin(0, 0);
		rinkChair1Btn.alpha = 0.001;
		rinkChair1Btn.setDepth(52379);

		// rinkChair2Btn
		const rinkChair2Btn = this.add.image(446.9, 99.7, "rink", "Shape_115");
		rinkChair2Btn.setOrigin(0, 0);
		rinkChair2Btn.alpha = 0.001;
		rinkChair2Btn.setDepth(52379);

		// rinkChair3Btn
		const rinkChair3Btn = this.add.image(507.8, 93.5, "rink", "Shape_115");
		rinkChair3Btn.setOrigin(0, 0);
		rinkChair3Btn.alpha = 0.001;
		rinkChair3Btn.setDepth(52379);

		// rinkChair4Btn
		const rinkChair4Btn = this.add.image(570.3, 88.9, "rink", "Shape_115");
		rinkChair4Btn.setOrigin(0, 0);
		rinkChair4Btn.alpha = 0.001;
		rinkChair4Btn.setDepth(52379);

		// rinkSnacks140
		const rinkSnacks140 = this.add.image(911.3, -15, "rink", "DefineSprite_140");
		rinkSnacks140.setOrigin(0, 0);
		rinkSnacks140.setDepth(98539);

		// rinkSnackdoorBtn
		const rinkSnackdoorBtn = this.add.image(1233.4, 78.5, "rink", "Shape_143");
		rinkSnackdoorBtn.setOrigin(0, 0);
		rinkSnackdoorBtn.alpha = 0.001;
		rinkSnackdoorBtn.setDepth(98539);

		// rinkSnackdoorBtnStates
		const rinkSnackdoorBtnStates = this.add.sprite(1231, 83, "rink", "rinkSnackdoorBtnStates0001");
		rinkSnackdoorBtnStates.setOrigin(0, 0);
		rinkSnackdoorBtnStates.setDepth(98539);

		// rinkSnackssign
		const rinkSnackssign = this.add.image(920.3, -19.2, "rink", "DefineSprite_152");
		rinkSnackssign.setOrigin(0, 0);
		rinkSnackssign.setDepth(98539);

		// rinkSnacks154
		const rinkSnacks154 = this.add.image(1262.9, 88.7, "rink", "DefineSprite_154");
		rinkSnacks154.setOrigin(0, 0);
		rinkSnacks154.setDepth(98539);

		// rinkSnacks1542
		const rinkSnacks1542 = this.add.image(1159.6, -12.6, "rink", "DefineSprite_154");
		rinkSnacks1542.setOrigin(0, 0);
		rinkSnacks1542.scaleX = -1.0175;
		rinkSnacks1542.scaleY = 1.0257;
		rinkSnacks1542.setDepth(98539);

		// rinkSnacks1543
		const rinkSnacks1543 = this.add.image(1075.7, -16.7, "rink", "DefineSprite_154");
		rinkSnacks1543.setOrigin(0, 0);
		rinkSnacks1543.scaleX = -1.0175;
		rinkSnacks1543.scaleY = 1.0257;
		rinkSnacks1543.setDepth(98539);

		// rinkSnacks1544
		const rinkSnacks1544 = this.add.image(1000.5, -20.2, "rink", "DefineSprite_154");
		rinkSnacks1544.setOrigin(0, 0);
		rinkSnacks1544.scaleX = -1.0175;
		rinkSnacks1544.scaleY = 1.0257;
		rinkSnacks1544.setDepth(98539);

		// rinkSnacks156
		const rinkSnacks156 = this.add.image(1132.6, -33.2, "rink", "DefineSprite_156");
		rinkSnacks156.setOrigin(0, 0);
		rinkSnacks156.setDepth(98539);

		// rinkSnacks1562
		const rinkSnacks1562 = this.add.image(1048.5, -37.2, "rink", "DefineSprite_156");
		rinkSnacks1562.setOrigin(0, 0);
		rinkSnacks1562.setDepth(98539);

		// rinkSnacks1563
		const rinkSnacks1563 = this.add.image(973.2, -40.7, "rink", "DefineSprite_156");
		rinkSnacks1563.setOrigin(0, 0);
		rinkSnacks1563.setDepth(98539);

		// rinkSports
		const rinkSports = this.add.image(1262.9, 34, "rink", "rinkSportsIdle0001");
		rinkSports.setOrigin(0, 0);
		rinkSports.setDepth(125691);

		// rinkSportdoorBtn
		const rinkSportdoorBtn = this.add.image(1297.2, 234.6, "rink", "Shape_164");
		rinkSportdoorBtn.setOrigin(0, 0);
		rinkSportdoorBtn.alpha = 0.001;
		rinkSportdoorBtn.setDepth(125691);

		// rinkSportdoorBtnStates
		const rinkSportdoorBtnStates = this.add.sprite(1285, 229, "rink", "rinkSportdoorBtnStates0001");
		rinkSportdoorBtnStates.setOrigin(0, 0);
		rinkSportdoorBtnStates.setDepth(125691);

		// rink174
		const rink174 = this.add.image(1585.6364, 197.3, "rink", "DefineSprite_174");
		rink174.setOrigin(0, 0);
		rink174.scaleX = -1.0018;
		rink174.scaleY = 1.0003;
		rink174.setDepth(128734);

		// rink1022
		const rink1022 = this.add.image(1698.9, 385.1, "rink", "DefineSprite_102");
		rink1022.setOrigin(0, 0);
		rink1022.scaleX = -1.0033;
		rink1022.scaleY = 1.0012;
		rink1022.setTint(0xfffff0);
		rink1022.setDepth(277747);

		// rinkStadium176
		const rinkStadium176 = this.add.image(367.2, 112.8, "rink", "DefineSprite_176");
		rinkStadium176.setOrigin(0, 0);
		rinkStadium176.setDepth(75262);

		// rinkBanner
		const rinkBanner = this.add.image(407.3, 134.3, "rink", "DefineSprite_188");
		rinkBanner.setOrigin(0, 0);
		rinkBanner.setDepth(75262);

		// rinkStadium190
		const rinkStadium190 = this.add.image(507.9, 119.4, "rink", "DefineSprite_190");
		rinkStadium190.setOrigin(0, 0);
		rinkStadium190.setDepth(75262);

		// rinkStadium192
		const rinkStadium192 = this.add.image(491.8, 112.3, "rink", "DefineSprite_192");
		rinkStadium192.setOrigin(0, 0);
		rinkStadium192.setDepth(75262);

		// rinkStadium196
		const rinkStadium196 = this.add.image(430.3, 107.2, "rink", "DefineSprite_196");
		rinkStadium196.setOrigin(0, 0);
		rinkStadium196.setDepth(75262);

		// rinkStadium198
		const rinkStadium198 = this.add.image(557.9, 94.3, "rink", "DefineSprite_198");
		rinkStadium198.setOrigin(0, 0);
		rinkStadium198.setDepth(75262);

		// rink203
		const rink203 = this.add.image(310.3, 5, "rink", "DefineSprite_203");
		rink203.setOrigin(0, 0);
		rink203.setDepth(76253);

		// rinkFortsBtn
		const rinkFortsBtn = this.add.image(730.5, 253.6, "rink", "Shape_208");
		rinkFortsBtn.setOrigin(0, 0);
		rinkFortsBtn.alpha = 0.001;
		rinkFortsBtn.setDepth(169390);

		// rinkFortsBtnStates
		const rinkFortsBtnStates = this.add.sprite(736, 277, "rink", "rinkFortsBtnStates0001");
		rinkFortsBtnStates.setOrigin(0, 0);
		rinkFortsBtnStates.setDepth(169390);

		// rink212
		const rink212 = this.add.image(283, 452.2, "rink", "DefineSprite_212");
		rink212.setOrigin(0, 0);
		rink212.setDepth(252146);

		// rink2122
		const rink2122 = this.add.image(1273, 452.2, "rink", "DefineSprite_212");
		rink2122.setOrigin(0, 0);
		rink2122.scaleX = -1;
		rink2122.scaleY = 1.0108;
		rink2122.setDepth(252632);

		// rink214
		const rink214 = this.add.image(219.1, 446.4, "rink", "DefineSprite_214");
		rink214.setOrigin(0, 0);
		rink214.setDepth(282136);

		// rink2142
		const rink2142 = this.add.image(1336.9, 446.4, "rink", "DefineSprite_214");
		rink2142.setOrigin(0, 0);
		rink2142.scaleX = -1.0011;
		rink2142.scaleY = 1.0019;
		rink2142.setDepth(282642);

		// rinkForeground
		const rinkForeground = this.add.image(-2, 223.6, "rink", "DefineSprite_222");
		rinkForeground.setOrigin(0, 0);
		rinkForeground.setDepth(FOREGROUND_DEPTH);

		// rinkSportsBtn
		const rinkSportsBtn = this.add.zone(1405.55, 859.65, 152.9, 115.3);
		rinkSportsBtn.setDepth(FOREGROUND_DEPTH);

		// rinkSportsBtnStates
		const rinkSportsBtnStates = this.add.sprite(1329, 802, "rink", "rinkSportsBtnStates0001");
		rinkSportsBtnStates.setOrigin(0, 0);
		rinkSportsBtnStates.setDepth(FOREGROUND_DEPTH);

		// rinkWalkingTrigger
		const rinkWalkingTrigger = this.add.image(768.5, 480, "rink_walking_trigger");
		rinkWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 768.5, 480, "rink_walking_trigger");

		// rinkFortsExit
		const rinkFortsExit = this.add.image(686.8949, 116.3733, "rink", "DefineSprite_242");
		rinkFortsExit.setOrigin(0, 0);
		rinkFortsExit.scaleY = 0.628;
		rinkFortsExit.alpha = 0.001;
		this.triggers.push([rinkFortsExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SNOW_FORTS, 560, 400);
		}]);

		// Setting all interactives sprites starts here
		rinkSnackslightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rinkSportslightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rinkFishdogBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair3Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair4Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkSnackdoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkSportdoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkFortsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rinkSportsBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		rinkSnackslightBtn.on("pointerup", () => {
			rinkSnacksLight.visible = !rinkSnacksLight.visible;
		});

		rinkSportslightBtn.on("pointerup", () => {
			rinkSportsLight.visible = !rinkSportsLight.visible;
		});

		rinkFortsBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(760, 296);
		});

		rinkSportdoorBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1336, 240);
		});

		rinkFishdogBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(126, 228);
		});

		rinkChair1Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(408, 164);
		});

		rinkChair2Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(472, 158);
		});

		rinkChair3Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(534, 154);
		});

		rinkChair4Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(596, 148);
		});

		rinkSnackdoorBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1150, 180);
		});

		rinkSportsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SPORT);
		});

		rinkSnackdoorBtn.on("pointerover", () => {
			rinkSnackdoorBtnStates.setFrame("rinkSnackdoorBtnStates0002");
		});

		rinkSnackdoorBtn.on("pointerout", () => {
			rinkSnackdoorBtnStates.setFrame("rinkSnackdoorBtnStates0001");
		});

		rinkSportdoorBtn.on("pointerover", () => {
			rinkSportdoorBtnStates.setFrame("rinkSportdoorBtnStates0002");
		});

		rinkSportdoorBtn.on("pointerout", () => {
			rinkSportdoorBtnStates.setFrame("rinkSportdoorBtnStates0001");
		});

		rinkFortsBtn.on("pointerover", () => {
			rinkFortsBtnStates.setFrame("rinkFortsBtnStates0002");
		});

		rinkFortsBtn.on("pointerout", () => {
			rinkFortsBtnStates.setFrame("rinkFortsBtnStates0001");
		});

		rinkSportsBtn.on("pointerover", () => {
			rinkSportsBtnStates.setFrame("rinkSportsBtnStates0002");
		});

		rinkSportsBtn.on("pointerout", () => {
			rinkSportsBtnStates.setFrame("rinkSportsBtnStates0001");
		});
		// All interactive events end here

		super.createContent(780, 560);

		this.hockeyGame = new HockeyGame(this, {
			puck: rinkPuck,
			corners: [rinkP0, rinkP1, rinkP2, rinkP3, rinkP4, rinkP5, rinkP6, rinkP7, rinkP8, rinkP9, rinkP10, rinkP11],
			leftNet: rinkNetBlockLeft,
			rightNet: rinkNetBlockRight,
			boundingBox: rinkBoundingBox
		}, sendPuckMovePacket);
		sendGetPuckPacket();
	}

	update(time, delta) {
		super.update();
		this.hockeyGame?.update(delta);
	}
}
