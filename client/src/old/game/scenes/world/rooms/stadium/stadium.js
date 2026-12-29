import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_CATALOG_SPORT, SCENE_ROOM_STADIUM, SCENE_ROOM_SNOW_FORTS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { BallGame } from '../../../../../../shared/game/hockey/ballGame.js';
import { sendGetPuckPacket, sendPuckMovePacket } from '../../../../../network/packets/world/puckPacket.js';

export class StadiumScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_STADIUM, "Stadium");
	}

	init(data) {
		super.init(data);
		this.ballGame = null;
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stadium",
			paths: ["assets/world/rooms/stadium/stadium.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "stadium_walking_trigger",
			paths: ["assets/world/rooms/stadium/stadium_walking_trigger.png"]
		});
	}

	createContent() {
		// stadiumBackground41
		const stadiumBackground41 = this.add.image(-36.5, -8.4, "stadium", "DefineSprite_41");
		stadiumBackground41.setOrigin(0, 0);

		// stadiumBackground46
		const stadiumBackground46 = this.add.sprite(1278.4, 98.4, "stadium", "DefineSprite_46/DefineSprite_46_0001");
		stadiumBackground46.setOrigin(0, 0);

		// stadiumSportslightBtn
		const stadiumSportslightBtn = this.add.image(1278.4, 98.4, "stadium", "Shape_44");
		stadiumSportslightBtn.setOrigin(0, 0);
		stadiumSportslightBtn.alpha = 0.001;

		// stadiumSnackint
		const stadiumSnackint = this.add.sprite(884.3, 16.6, "stadium", "DefineSprite_51/DefineSprite_51_0001");
		stadiumSnackint.setOrigin(0, 0);

		// stadiumSnackslightBtn
		const stadiumSnackslightBtn = this.add.image(884.3, 16.6, "stadium", "Shape_49");
		stadiumSnackslightBtn.setOrigin(0, 0);
		stadiumSnackslightBtn.alpha = 0.001;

		// stadiumBoundingBox
		const stadiumBoundingBox = this.add.image(90, 234, "stadium", "DefineSprite_54");
		stadiumBoundingBox.setOrigin(0, 0);
		stadiumBoundingBox.visible = false;
		stadiumBoundingBox.setDepth(270382);

		// stadiumPuck
		const stadiumPuck = this.add.image(739, 504.9, "stadium", "DefineSprite_57");
		stadiumPuck.setOrigin(0, 0);
		stadiumPuck.setDepth(270382);

		// stadiumP9
		const stadiumP9 = this.add.image(296, 396, "stadium", "DefineSprite_59");
		stadiumP9.setOrigin(0, 0);
		stadiumP9.visible = false;
		stadiumP9.setDepth(270382);

		// stadiumP1
		const stadiumP1 = this.add.image(1288, 498, "stadium", "DefineSprite_59");
		stadiumP1.setOrigin(0, 0);
		stadiumP1.visible = false;
		stadiumP1.setDepth(270382);

		// stadiumP8
		const stadiumP8 = this.add.image(192, 502, "stadium", "DefineSprite_59");
		stadiumP8.setOrigin(0, 0);
		stadiumP8.visible = false;
		stadiumP8.setDepth(270382);

		// stadiumP7
		const stadiumP7 = this.add.image(178, 642, "stadium", "DefineSprite_59");
		stadiumP7.setOrigin(0, 0);
		stadiumP7.visible = false;
		stadiumP7.setDepth(270382);

		// stadiumP6
		const stadiumP6 = this.add.image(278, 730, "stadium", "DefineSprite_59");
		stadiumP6.setOrigin(0, 0);
		stadiumP6.visible = false;
		stadiumP6.setDepth(270382);

		// stadiumP5
		const stadiumP5 = this.add.image(420, 786, "stadium", "DefineSprite_59");
		stadiumP5.setOrigin(0, 0);
		stadiumP5.visible = false;
		stadiumP5.setDepth(270382);

		// stadiumP4
		const stadiumP4 = this.add.image(1112, 782, "stadium", "DefineSprite_59");
		stadiumP4.setOrigin(0, 0);
		stadiumP4.visible = false;
		stadiumP4.setDepth(270382);

		// stadiumP3
		const stadiumP3 = this.add.image(1238, 716, "stadium", "DefineSprite_59");
		stadiumP3.setOrigin(0, 0);
		stadiumP3.visible = false;
		stadiumP3.setDepth(270382);

		// stadiumP2
		const stadiumP2 = this.add.image(1310, 628, "stadium", "DefineSprite_59");
		stadiumP2.setOrigin(0, 0);
		stadiumP2.visible = false;
		stadiumP2.setDepth(270382);

		// stadiumP10
		const stadiumP10 = this.add.image(474, 356, "stadium", "DefineSprite_59");
		stadiumP10.setOrigin(0, 0);
		stadiumP10.visible = false;
		stadiumP10.setDepth(270382);

		// stadiumP0
		const stadiumP0 = this.add.image(1200, 400, "stadium", "DefineSprite_59");
		stadiumP0.setOrigin(0, 0);
		stadiumP0.visible = false;
		stadiumP0.setDepth(270382);

		// stadiumP11
		const stadiumP11 = this.add.image(1044, 357, "stadium", "DefineSprite_59");
		stadiumP11.setOrigin(0, 0);
		stadiumP11.visible = false;
		stadiumP11.setDepth(270382);

		// stadiumNetBlockLeft
		const stadiumNetBlockLeft = this.add.image(173.1, 512.9724, "stadium", "DefineSprite_60");
		stadiumNetBlockLeft.setOrigin(0, 0);
		stadiumNetBlockLeft.visible = false;
		stadiumNetBlockLeft.scaleX = 1.0087;
		stadiumNetBlockLeft.scaleY = 0.5298;
		stadiumNetBlockLeft.setDepth(270382);

		// stadiumNetBlockRight
		const stadiumNetBlockRight = this.add.image(1245.1, 512.9724, "stadium", "DefineSprite_60");
		stadiumNetBlockRight.setOrigin(0, 0);
		stadiumNetBlockRight.visible = false;
		stadiumNetBlockRight.scaleX = 1.0087;
		stadiumNetBlockRight.scaleY = 0.5298;
		stadiumNetBlockRight.setDepth(270382);

		// stadiumFishdog
		const stadiumFishdog = this.add.sprite(100.8, 96.4, "stadium", "DefineSprite_82/DefineSprite_82_0001");
		stadiumFishdog.setOrigin(0, 0);
		stadiumFishdog.setDepth(121083);

		// stadiumFishdogBtn
		const stadiumFishdogBtn = this.add.image(134.2, 186.8, "stadium", "Shape_76");
		stadiumFishdogBtn.setOrigin(0, 0);
		stadiumFishdogBtn.alpha = 0.001;
		stadiumFishdogBtn.setDepth(121083);

		// stadium85
		const stadium85 = this.add.image(846.7054, 175.5093, "stadium", "DefineSprite_85");
		stadium85.setOrigin(0, 0);
		stadium85.scaleX = 1.0215;
		stadium85.scaleY = 1.0181;
		stadium85.angle = 5.212;
		stadium85.setDepth(107429);

		// stadium104
		const stadium104 = this.add.image(-9.5, 197.3, "stadium", "DefineSprite_104");
		stadium104.setOrigin(0, 0);
		stadium104.setDepth(122053);

		// stadium106
		const stadium106 = this.add.image(77.2065, 450.2005, "stadium", "DefineSprite_106");
		stadium106.setOrigin(0, 0);
		stadium106.scaleX = -1.0169;
		stadium106.scaleY = 1.0074;
		stadium106.angle = 1.9919;
		stadium106.setDepth(241033);

		// stadium108
		const stadium108 = this.add.image(-162.2, 385.1, "stadium", "DefineSprite_108");
		stadium108.setOrigin(0, 0);
		stadium108.setDepth(277021);

		// stadiumBleachers109
		const stadiumBleachers109 = this.add.image(232, 229.5, "stadium", "Shape_109");
		stadiumBleachers109.setOrigin(0, 0);
		stadiumBleachers109.setDepth(60379);

		// stadiumBleachers111
		const stadiumBleachers111 = this.add.image(683.2, 31.9, "stadium", "DefineSprite_111");
		stadiumBleachers111.setOrigin(0, 0);
		stadiumBleachers111.setDepth(60379);

		// stadiumBleachers112
		const stadiumBleachers112 = this.add.image(229.9, 67.2, "stadium", "Shape_112");
		stadiumBleachers112.setOrigin(0, 0);
		stadiumBleachers112.setDepth(60379);

		// stadiumBleachers117
		const stadiumBleachers117 = this.add.image(374.2, 125.2, "stadium", "DefineSprite_117");
		stadiumBleachers117.setOrigin(0, 0);
		stadiumBleachers117.setDepth(60379);

		// stadiumBleachers118
		const stadiumBleachers118 = this.add.image(441.4, 119.6, "stadium", "DefineSprite_118");
		stadiumBleachers118.setOrigin(0, 0);
		stadiumBleachers118.setDepth(60379);

		// stadiumBleachers119
		const stadiumBleachers119 = this.add.image(503, 113.6, "stadium", "DefineSprite_119");
		stadiumBleachers119.setOrigin(0, 0);
		stadiumBleachers119.setDepth(60379);

		// stadiumBleachers120
		const stadiumBleachers120 = this.add.image(565, 108, "stadium", "DefineSprite_120");
		stadiumBleachers120.setOrigin(0, 0);
		stadiumBleachers120.setDepth(60379);

		// stadiumBleachers1172
		const stadiumBleachers1172 = this.add.image(377.2, 120.5, "stadium", "DefineSprite_117");
		stadiumBleachers1172.setOrigin(0, 0);
		stadiumBleachers1172.setDepth(60379);

		// stadiumBleachers1182
		const stadiumBleachers1182 = this.add.image(444.4, 114.9, "stadium", "DefineSprite_118");
		stadiumBleachers1182.setOrigin(0, 0);
		stadiumBleachers1182.setDepth(60379);

		// stadiumBleachers1192
		const stadiumBleachers1192 = this.add.image(506, 108.9, "stadium", "DefineSprite_119");
		stadiumBleachers1192.setOrigin(0, 0);
		stadiumBleachers1192.setDepth(60379);

		// stadiumBleachers1202
		const stadiumBleachers1202 = this.add.image(568, 103.3, "stadium", "DefineSprite_120");
		stadiumBleachers1202.setOrigin(0, 0);
		stadiumBleachers1202.setDepth(60379);

		// stadiumChair1Btn
		const stadiumChair1Btn = this.add.image(377.3, 121.3, "stadium", "Shape_121");
		stadiumChair1Btn.setOrigin(0, 0);
		stadiumChair1Btn.alpha = 0.001;
		stadiumChair1Btn.setDepth(60379);

		// stadiumChair2Btn
		const stadiumChair2Btn = this.add.image(446.9, 115.7, "stadium", "Shape_121");
		stadiumChair2Btn.setOrigin(0, 0);
		stadiumChair2Btn.alpha = 0.001;
		stadiumChair2Btn.setDepth(60379);

		// stadiumChair3Btn
		const stadiumChair3Btn = this.add.image(507.8, 109.5, "stadium", "Shape_121");
		stadiumChair3Btn.setOrigin(0, 0);
		stadiumChair3Btn.alpha = 0.001;
		stadiumChair3Btn.setDepth(60379);

		// stadiumChair4Btn
		const stadiumChair4Btn = this.add.image(570.3, 104.9, "stadium", "Shape_121");
		stadiumChair4Btn.setOrigin(0, 0);
		stadiumChair4Btn.alpha = 0.001;
		stadiumChair4Btn.setDepth(60379);

		// stadiumSnacks146
		const stadiumSnacks146 = this.add.image(871.3, 19, "stadium", "DefineSprite_146");
		stadiumSnacks146.setOrigin(0, 0);
		stadiumSnacks146.setDepth(115519);

		// stadiumSnackdoorBtn
		const stadiumSnackdoorBtn = this.add.image(1193.4, 112.5, "stadium", "Shape_149");
		stadiumSnackdoorBtn.setOrigin(0, 0);
		stadiumSnackdoorBtn.alpha = 0.001;
		stadiumSnackdoorBtn.setDepth(115519);

		// stadiumSnackdoorBtnStates
		const stadiumSnackdoorBtnStates = this.add.sprite(1191, 117, "stadium", "stadiumSnackdoorBtnStates0001");
		stadiumSnackdoorBtnStates.setOrigin(0, 0);
		stadiumSnackdoorBtnStates.setDepth(115519);

		// stadiumSnackssign
		const stadiumSnackssign = this.add.image(880.3, 14.8, "stadium", "DefineSprite_158");
		stadiumSnackssign.setOrigin(0, 0);
		stadiumSnackssign.setDepth(115519);

		// stadiumSnacks160
		const stadiumSnacks160 = this.add.image(1222.9, 122.7, "stadium", "DefineSprite_160");
		stadiumSnacks160.setOrigin(0, 0);
		stadiumSnacks160.setDepth(115519);

		// stadiumSnacks1602
		const stadiumSnacks1602 = this.add.image(1119.6, 21.4, "stadium", "DefineSprite_160");
		stadiumSnacks1602.setOrigin(0, 0);
		stadiumSnacks1602.scaleX = -1.0175;
		stadiumSnacks1602.scaleY = 1.0257;
		stadiumSnacks1602.setDepth(115519);

		// stadiumSnacks1603
		const stadiumSnacks1603 = this.add.image(1035.7, 17.3, "stadium", "DefineSprite_160");
		stadiumSnacks1603.setOrigin(0, 0);
		stadiumSnacks1603.scaleX = -1.0175;
		stadiumSnacks1603.scaleY = 1.0257;
		stadiumSnacks1603.setDepth(115519);

		// stadiumSnacks1604
		const stadiumSnacks1604 = this.add.image(960.5, 13.8, "stadium", "DefineSprite_160");
		stadiumSnacks1604.setOrigin(0, 0);
		stadiumSnacks1604.scaleX = -1.0175;
		stadiumSnacks1604.scaleY = 1.0257;
		stadiumSnacks1604.setDepth(115519);

		// stadiumSnacks162
		const stadiumSnacks162 = this.add.image(1092.6, 0.8, "stadium", "DefineSprite_162");
		stadiumSnacks162.setOrigin(0, 0);
		stadiumSnacks162.setDepth(115519);

		// stadiumSnacks1622
		const stadiumSnacks1622 = this.add.image(1008.5, -3.2, "stadium", "DefineSprite_162");
		stadiumSnacks1622.setOrigin(0, 0);
		stadiumSnacks1622.setDepth(115519);

		// stadiumSnacks1623
		const stadiumSnacks1623 = this.add.image(933.2, -6.7, "stadium", "DefineSprite_162");
		stadiumSnacks1623.setOrigin(0, 0);
		stadiumSnacks1623.setDepth(115519);

		// stadiumSports
		const stadiumSports = this.add.image(1262.9, 34, "stadium", "stadiumSportsIdle0001");
		stadiumSports.setOrigin(0, 0);
		stadiumSports.setDepth(125691);

		// stadiumSportdoorBtn
		const stadiumSportdoorBtn = this.add.image(1297.2, 234.6, "stadium", "Shape_172");
		stadiumSportdoorBtn.setOrigin(0, 0);
		stadiumSportdoorBtn.alpha = 0.001;
		stadiumSportdoorBtn.setDepth(125691);

		// stadiumSportdoorBtnUp
		const stadiumSportdoorBtnUp = this.add.image(1284.9, 229.1, "stadium", "Shape_170");
		stadiumSportdoorBtnUp.setOrigin(0, 0);
		stadiumSportdoorBtnUp.setDepth(125691);

		// stadiumSportdoorBtnDownOver
		const stadiumSportdoorBtnDownOver = this.add.image(1299.8, 238.9, "stadium", "Shape_171");
		stadiumSportdoorBtnDownOver.setOrigin(0, 0);
		stadiumSportdoorBtnDownOver.visible = false;
		stadiumSportdoorBtnDownOver.setDepth(125691);

		// stadium183
		const stadium183 = this.add.image(1525.6364, 197.3, "stadium", "DefineSprite_183");
		stadium183.setOrigin(0, 0);
		stadium183.scaleX = -1.0018;
		stadium183.scaleY = 1.0003;
		stadium183.setDepth(128704);

		// stadium1082
		const stadium1082 = this.add.image(1678.9, 385.1, "stadium", "DefineSprite_108");
		stadium1082.setOrigin(0, 0);
		stadium1082.scaleX = -1.0033;
		stadium1082.scaleY = 1.0012;
		stadium1082.setTint(0xfffff0);
		stadium1082.setDepth(277737);

		// stadiumStadium185
		const stadiumStadium185 = this.add.image(367.2, 128.8, "stadium", "DefineSprite_185");
		stadiumStadium185.setOrigin(0, 0);
		stadiumStadium185.setDepth(83262);

		// stadiumBanner
		const stadiumBanner = this.add.image(407.3, 150.3, "stadium", "DefineSprite_203");
		stadiumBanner.setOrigin(0, 0);
		stadiumBanner.setDepth(83262);

		// stadiumStadium205
		const stadiumStadium205 = this.add.image(507.9, 135.4, "stadium", "DefineSprite_205");
		stadiumStadium205.setOrigin(0, 0);
		stadiumStadium205.setDepth(83262);

		// stadiumStadium207
		const stadiumStadium207 = this.add.image(491.8, 128.3, "stadium", "DefineSprite_207");
		stadiumStadium207.setOrigin(0, 0);
		stadiumStadium207.setDepth(83262);

		// stadiumStadium211
		const stadiumStadium211 = this.add.image(430.3, 123.2, "stadium", "DefineSprite_211");
		stadiumStadium211.setOrigin(0, 0);
		stadiumStadium211.setDepth(83262);

		// stadiumStadium213
		const stadiumStadium213 = this.add.image(557.9, 110.3, "stadium", "DefineSprite_213");
		stadiumStadium213.setOrigin(0, 0);
		stadiumStadium213.setDepth(83262);

		// stadium218
		const stadium218 = this.add.image(310.3, 21, "stadium", "DefineSprite_218");
		stadium218.setOrigin(0, 0);
		stadium218.setDepth(84253);

		// stadiumWalls
		const stadiumWalls = this.add.image(-54.4023, 277.7, "stadium", "stadiumWallsIdle0001");
		stadiumWalls.setOrigin(0, 0);
		stadiumWalls.setDepth(166222);

		// stadiumFortsBtn
		const stadiumFortsBtn = this.add.zone(758.5375, 326.9264, 79.4887, 79.2265);
		stadiumFortsBtn.setDepth(166222);

		// stadiumFortsBtnUp
		const stadiumFortsBtnUp = this.add.image(710.9074, 306.8386, "stadium", "DefineSprite_232");
		stadiumFortsBtnUp.setOrigin(0, 0);
		stadiumFortsBtnUp.scaleX = 1.3918;
		stadiumFortsBtnUp.scaleY = 1.0223;
		stadiumFortsBtnUp.setDepth(166222);

		// stadiumFortsBtnDownOver
		const stadiumFortsBtnDownOver = this.add.image(759.7993, 301.625, "stadium", "Shape_237");
		stadiumFortsBtnDownOver.setOrigin(0, 0);
		stadiumFortsBtnDownOver.scaleX = 1.0514;
		stadiumFortsBtnDownOver.scaleY = 1.0223;
		stadiumFortsBtnDownOver.visible = false;
		stadiumFortsBtnDownOver.setDepth(166222);

		// stadiumFortsBtnDownOver2
		const stadiumFortsBtnDownOver2 = this.add.image(746.0254, 292.5267, "stadium", "Shape_238");
		stadiumFortsBtnDownOver2.setOrigin(0, 0);
		stadiumFortsBtnDownOver2.scaleX = 1.0514;
		stadiumFortsBtnDownOver2.scaleY = 1.0223;
		stadiumFortsBtnDownOver2.visible = false;
		stadiumFortsBtnDownOver2.setDepth(166222);

		// stadiumFortsBtnUp2
		const stadiumFortsBtnUp2 = this.add.image(724.9967, 291.3, "stadium", "DefineSprite_234");
		stadiumFortsBtnUp2.setOrigin(0, 0);
		stadiumFortsBtnUp2.scaleX = 1.0514;
		stadiumFortsBtnUp2.scaleY = 1.0223;
		stadiumFortsBtnUp2.setDepth(166222);

		// stadiumFortsBtnDownOverUp
		const stadiumFortsBtnDownOverUp = this.add.image(788.7138, 305.7141, "stadium", "DefineSprite_236");
		stadiumFortsBtnDownOverUp.setOrigin(0, 0);
		stadiumFortsBtnDownOverUp.scaleX = 1.2924;
		stadiumFortsBtnDownOverUp.scaleY = 1.0223;
		stadiumFortsBtnDownOverUp.setDepth(166222);

		// stadiumFortsBtnDownOverUp2
		const stadiumFortsBtnDownOverUp2 = this.add.image(788.2932, 333.6223, "stadium", "DefineSprite_236");
		stadiumFortsBtnDownOverUp2.setOrigin(0, 0);
		stadiumFortsBtnDownOverUp2.scaleX = 1.2924;
		stadiumFortsBtnDownOverUp2.scaleY = 1.0223;
		stadiumFortsBtnDownOverUp2.setDepth(166222);

		// stadium266
		const stadium266 = this.add.image(263.9401, 352.9757, "stadium", "DefineSprite_266");
		stadium266.setOrigin(0, 0);
		stadium266.scaleX = 0.8498;
		stadium266.scaleY = 1.0055;
		stadium266.setDepth(224131);

		// stadium268
		const stadium268 = this.add.image(192.8569, 350.5687, "stadium", "DefineSprite_268");
		stadium268.setOrigin(0, 0);
		stadium268.scaleX = 0.8978;
		stadium268.scaleY = 1.0007;
		stadium268.setDepth(289124);

		// stadium2662
		const stadium2662 = this.add.image(1259.6599, 350.9757, "stadium", "DefineSprite_266");
		stadium2662.setOrigin(0, 0);
		stadium2662.scaleX = -0.8498;
		stadium2662.scaleY = 1.0055;
		stadium2662.setDepth(223630);

		// stadium2682
		const stadium2682 = this.add.image(1331.5431, 350.5687, "stadium", "DefineSprite_268");
		stadium2682.setOrigin(0, 0);
		stadium2682.scaleX = -0.8978;
		stadium2682.scaleY = 1.0007;
		stadium2682.setDepth(289637);

		// stadiumForeground
		const stadiumForeground = this.add.image(-67.1, 531.1, "stadium", "DefineSprite_278");
		stadiumForeground.setOrigin(0, 0);
		stadiumForeground.setDepth(FOREGROUND_DEPTH);

		// stadiumSportsBtn
		const stadiumSportsBtn = this.add.zone(1405.55, 865.65, 152.9, 115.3);
		stadiumSportsBtn.setDepth(FOREGROUND_DEPTH);

		// stadiumSportsBtnStates
		const stadiumSportsBtnStates = this.add.sprite(1329, 808, "stadium", "stadiumSportsBtnStates0001");
		stadiumSportsBtnStates.setOrigin(0, 0);
		stadiumSportsBtnStates.setDepth(FOREGROUND_DEPTH);

		// stadiumWalkingTrigger
		const stadiumWalkingTrigger = this.add.image(768.5, 480, "stadium_walking_trigger");
		stadiumWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 768.5, 480, "stadium_walking_trigger");

		// stadiumFortsExit
		const stadiumFortsExit = this.add.image(719.5731, 132.2028, "stadium", "DefineSprite_299");
		stadiumFortsExit.setOrigin(0, 0);
		stadiumFortsExit.scaleX = 1.0003;
		stadiumFortsExit.scaleY = 0.6266;
		stadiumFortsExit.alpha = 0.001;
		this.triggers.push([stadiumFortsExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SNOW_FORTS, 560, 400);
		}]);

		// stadiumSportsTrigger
		const stadiumSportsTrigger = this.add.image(1289.1059, 229.9, "stadium", "DefineSprite_301");
		stadiumSportsTrigger.setOrigin(0, 0);
		stadiumSportsTrigger.alpha = 0.001;
		this.triggers.push([stadiumSportsTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_SPORT);
		}]);

		// Setting all interactives sprites starts here
		stadiumSportslightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadiumSnackslightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadiumFishdogBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair3Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair4Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumSnackdoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumSportdoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumFortsBtn.setInteractive({ useHandCursor: true });
		stadiumSportsBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here


		stadiumSportdoorBtn.on("pointerover", () => {
			stadiumSportdoorBtnUp.visible = false;
			stadiumSportdoorBtnDownOver.visible = true;
		});

		stadiumSportdoorBtn.on("pointerout", () => {
			stadiumSportdoorBtnUp.visible = true;
			stadiumSportdoorBtnDownOver.visible = false;
		});

		stadiumFortsBtn.on("pointerover", () => {
			stadiumFortsBtnUp.visible = false;
			stadiumFortsBtnUp2.visible = false;
			stadiumFortsBtnDownOver.visible = true;
			stadiumFortsBtnDownOver2.visible = true;
		});

		stadiumFortsBtn.on("pointerout", () => {
			stadiumFortsBtnUp.visible = true;
			stadiumFortsBtnUp2.visible = true;
			stadiumFortsBtnDownOver.visible = false;
			stadiumFortsBtnDownOver2.visible = false;
		});



		stadiumSnackslightBtn.on("pointerup", () => {
			stadiumSnackint.setFrame("DefineSprite_51/DefineSprite_51_0002");
			stadiumSnackint.setFrame("DefineSprite_51/DefineSprite_51_0001");
		});

		stadiumFortsBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(760, 296);
		});

		stadiumSportdoorBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1336, 240);
		});

		stadiumFishdogBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(126, 228);
		});

		stadiumChair1Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(408, 164);
		});

		stadiumChair2Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(472, 158);
		});

		stadiumChair3Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(534, 154);
		});

		stadiumChair4Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(596, 148);
		});

		stadiumSnackdoorBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1114, 224);
		});

		stadiumSportsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SPORT);
		});
		stadiumSnackdoorBtn.on("pointerover", () => {
			stadiumSnackdoorBtnStates.setFrame("stadiumSnackdoorBtnStates0002");
		});

		stadiumSnackdoorBtn.on("pointerout", () => {
			stadiumSnackdoorBtnStates.setFrame("stadiumSnackdoorBtnStates0001");
		});

		stadiumSportsBtn.on("pointerover", () => {
			stadiumSportsBtnStates.setFrame("stadiumSportsBtnStates0002");
		});

		stadiumSportsBtn.on("pointerout", () => {
			stadiumSportsBtnStates.setFrame("stadiumSportsBtnStates0001");
		});
		// All interactive events end here

		super.createContent(770, 400);

		this.ballGame = new BallGame(this, {
			puck: stadiumPuck,
			corners: [stadiumP0, stadiumP1, stadiumP2, stadiumP3, stadiumP4, stadiumP5, stadiumP6, stadiumP7, stadiumP8, stadiumP9, stadiumP10, stadiumP11],
			leftNet: stadiumNetBlockLeft,
			rightNet: stadiumNetBlockRight,
			boundingBox: stadiumBoundingBox
		}, sendPuckMovePacket);
		sendGetPuckPacket();
	}

	update(time, delta) {
		super.update();
		this.ballGame?.update(delta);
	}
}
