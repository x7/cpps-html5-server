import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_SNOW_FORTS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { showFeatureNotAdded } from '../../../error/errorHelper.js';

export class IceRinkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_RINK, "Ice Rink");
	}

	init(data) {
		super.init(data);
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
		// rinkBackground41
		const rinkBackground41 = this.add.image(-36.5, -8.4, "rink", "DefineSprite_41");
		rinkBackground41.setOrigin(0, 0);

		// rinkBackground46
		const rinkBackground46 = this.add.sprite(1278.4, 98.4, "rink", "DefineSprite_46/DefineSprite_46_0001");
		rinkBackground46.setOrigin(0, 0);

		// rinkSportslightBtn
		const rinkSportslightBtn = this.add.image(1278.4, 98.4, "rink", "Shape_44");
		rinkSportslightBtn.setOrigin(0, 0);
		rinkSportslightBtn.alpha = 0.001;

		// rinkSnackint
		const rinkSnackint = this.add.sprite(884.3, 16.6, "rink", "DefineSprite_51/DefineSprite_51_0001");
		rinkSnackint.setOrigin(0, 0);

		// rinkSnackslightBtn
		const rinkSnackslightBtn = this.add.image(884.3, 16.6, "rink", "Shape_49");
		rinkSnackslightBtn.setOrigin(0, 0);
		rinkSnackslightBtn.alpha = 0.001;

		// rinkBoundingBox
		const rinkBoundingBox = this.add.image(90, 234, "rink", "DefineSprite_54");
		rinkBoundingBox.setOrigin(0, 0);
		rinkBoundingBox.visible = false;
		rinkBoundingBox.setDepth(270382);

		// rinkPuck
		const rinkPuck = this.add.image(739, 504.9, "rink", "DefineSprite_57");
		rinkPuck.setOrigin(0, 0);
		rinkPuck.setDepth(270382);

		// rinkP9
		const rinkP9 = this.add.image(296, 396, "rink", "DefineSprite_59");
		rinkP9.setOrigin(0, 0);
		rinkP9.visible = false;
		rinkP9.setDepth(270382);

		// rinkP1
		const rinkP1 = this.add.image(1288, 498, "rink", "DefineSprite_59");
		rinkP1.setOrigin(0, 0);
		rinkP1.visible = false;
		rinkP1.setDepth(270382);

		// rinkP8
		const rinkP8 = this.add.image(192, 502, "rink", "DefineSprite_59");
		rinkP8.setOrigin(0, 0);
		rinkP8.visible = false;
		rinkP8.setDepth(270382);

		// rinkP7
		const rinkP7 = this.add.image(178, 642, "rink", "DefineSprite_59");
		rinkP7.setOrigin(0, 0);
		rinkP7.visible = false;
		rinkP7.setDepth(270382);

		// rinkP6
		const rinkP6 = this.add.image(278, 730, "rink", "DefineSprite_59");
		rinkP6.setOrigin(0, 0);
		rinkP6.visible = false;
		rinkP6.setDepth(270382);

		// rinkP5
		const rinkP5 = this.add.image(420, 786, "rink", "DefineSprite_59");
		rinkP5.setOrigin(0, 0);
		rinkP5.visible = false;
		rinkP5.setDepth(270382);

		// rinkP4
		const rinkP4 = this.add.image(1112, 782, "rink", "DefineSprite_59");
		rinkP4.setOrigin(0, 0);
		rinkP4.visible = false;
		rinkP4.setDepth(270382);

		// rinkP3
		const rinkP3 = this.add.image(1238, 716, "rink", "DefineSprite_59");
		rinkP3.setOrigin(0, 0);
		rinkP3.visible = false;
		rinkP3.setDepth(270382);

		// rinkP2
		const rinkP2 = this.add.image(1310, 628, "rink", "DefineSprite_59");
		rinkP2.setOrigin(0, 0);
		rinkP2.visible = false;
		rinkP2.setDepth(270382);

		// rinkP10
		const rinkP10 = this.add.image(474, 356, "rink", "DefineSprite_59");
		rinkP10.setOrigin(0, 0);
		rinkP10.visible = false;
		rinkP10.setDepth(270382);

		// rinkP0
		const rinkP0 = this.add.image(1200, 400, "rink", "DefineSprite_59");
		rinkP0.setOrigin(0, 0);
		rinkP0.visible = false;
		rinkP0.setDepth(270382);

		// rinkP11
		const rinkP11 = this.add.image(1044, 357, "rink", "DefineSprite_59");
		rinkP11.setOrigin(0, 0);
		rinkP11.visible = false;
		rinkP11.setDepth(270382);

		// rinkNetBlockLeft
		const rinkNetBlockLeft = this.add.image(173.1, 512.9724, "rink", "DefineSprite_60");
		rinkNetBlockLeft.setOrigin(0, 0);
		rinkNetBlockLeft.visible = false;
		rinkNetBlockLeft.scaleX = 1.0087;
		rinkNetBlockLeft.scaleY = 0.5298;
		rinkNetBlockLeft.setDepth(270382);

		// rinkNetBlockRight
		const rinkNetBlockRight = this.add.image(1245.1, 512.9724, "rink", "DefineSprite_60");
		rinkNetBlockRight.setOrigin(0, 0);
		rinkNetBlockRight.visible = false;
		rinkNetBlockRight.scaleX = 1.0087;
		rinkNetBlockRight.scaleY = 0.5298;
		rinkNetBlockRight.setDepth(270382);

		// rinkFishdog
		const rinkFishdog = this.add.sprite(100.8, 96.4, "rink", "DefineSprite_82/DefineSprite_82_0001");
		rinkFishdog.setOrigin(0, 0);
		rinkFishdog.setDepth(121083);

		// rinkFishdogBtn
		const rinkFishdogBtn = this.add.image(134.2, 186.8, "rink", "Shape_76");
		rinkFishdogBtn.setOrigin(0, 0);
		rinkFishdogBtn.alpha = 0.001;
		rinkFishdogBtn.setDepth(121083);

		// rink85
		const rink85 = this.add.image(846.7054, 175.5093, "rink", "DefineSprite_85");
		rink85.setOrigin(0, 0);
		rink85.scaleX = 1.0215;
		rink85.scaleY = 1.0181;
		rink85.angle = 5.212;
		rink85.setDepth(107429);

		// rink104
		const rink104 = this.add.image(-9.5, 197.3, "rink", "DefineSprite_104");
		rink104.setOrigin(0, 0);
		rink104.setDepth(122053);

		// rink106
		const rink106 = this.add.image(77.2065, 450.2005, "rink", "DefineSprite_106");
		rink106.setOrigin(0, 0);
		rink106.scaleX = -1.0169;
		rink106.scaleY = 1.0074;
		rink106.angle = 1.9919;
		rink106.setDepth(241033);

		// rink108
		const rink108 = this.add.image(-162.2, 385.1, "rink", "DefineSprite_108");
		rink108.setOrigin(0, 0);
		rink108.setDepth(277021);

		// rinkBleachers109
		const rinkBleachers109 = this.add.image(232, 229.5, "rink", "Shape_109");
		rinkBleachers109.setOrigin(0, 0);
		rinkBleachers109.setDepth(60379);

		// rinkBleachers111
		const rinkBleachers111 = this.add.image(683.2, 31.9, "rink", "DefineSprite_111");
		rinkBleachers111.setOrigin(0, 0);
		rinkBleachers111.setDepth(60379);

		// rinkBleachers112
		const rinkBleachers112 = this.add.image(229.9, 67.2, "rink", "Shape_112");
		rinkBleachers112.setOrigin(0, 0);
		rinkBleachers112.setDepth(60379);

		// rinkBleachers117
		const rinkBleachers117 = this.add.image(374.2, 125.2, "rink", "DefineSprite_117");
		rinkBleachers117.setOrigin(0, 0);
		rinkBleachers117.setDepth(60379);

		// rinkBleachers118
		const rinkBleachers118 = this.add.image(441.4, 119.6, "rink", "DefineSprite_118");
		rinkBleachers118.setOrigin(0, 0);
		rinkBleachers118.setDepth(60379);

		// rinkBleachers119
		const rinkBleachers119 = this.add.image(503, 113.6, "rink", "DefineSprite_119");
		rinkBleachers119.setOrigin(0, 0);
		rinkBleachers119.setDepth(60379);

		// rinkBleachers120
		const rinkBleachers120 = this.add.image(565, 108, "rink", "DefineSprite_120");
		rinkBleachers120.setOrigin(0, 0);
		rinkBleachers120.setDepth(60379);

		// rinkBleachers1172
		const rinkBleachers1172 = this.add.image(377.2, 120.5, "rink", "DefineSprite_117");
		rinkBleachers1172.setOrigin(0, 0);
		rinkBleachers1172.setDepth(60379);

		// rinkBleachers1182
		const rinkBleachers1182 = this.add.image(444.4, 114.9, "rink", "DefineSprite_118");
		rinkBleachers1182.setOrigin(0, 0);
		rinkBleachers1182.setDepth(60379);

		// rinkBleachers1192
		const rinkBleachers1192 = this.add.image(506, 108.9, "rink", "DefineSprite_119");
		rinkBleachers1192.setOrigin(0, 0);
		rinkBleachers1192.setDepth(60379);

		// rinkBleachers1202
		const rinkBleachers1202 = this.add.image(568, 103.3, "rink", "DefineSprite_120");
		rinkBleachers1202.setOrigin(0, 0);
		rinkBleachers1202.setDepth(60379);

		// rinkChair1Btn
		const rinkChair1Btn = this.add.image(377.3, 121.3, "rink", "Shape_121");
		rinkChair1Btn.setOrigin(0, 0);
		rinkChair1Btn.alpha = 0.001;
		rinkChair1Btn.setDepth(60379);

		// rinkChair2Btn
		const rinkChair2Btn = this.add.image(446.9, 115.7, "rink", "Shape_121");
		rinkChair2Btn.setOrigin(0, 0);
		rinkChair2Btn.alpha = 0.001;
		rinkChair2Btn.setDepth(60379);

		// rinkChair3Btn
		const rinkChair3Btn = this.add.image(507.8, 109.5, "rink", "Shape_121");
		rinkChair3Btn.setOrigin(0, 0);
		rinkChair3Btn.alpha = 0.001;
		rinkChair3Btn.setDepth(60379);

		// rinkChair4Btn
		const rinkChair4Btn = this.add.image(570.3, 104.9, "rink", "Shape_121");
		rinkChair4Btn.setOrigin(0, 0);
		rinkChair4Btn.alpha = 0.001;
		rinkChair4Btn.setDepth(60379);

		// rinkSnacks146
		const rinkSnacks146 = this.add.image(871.3, 19, "rink", "DefineSprite_146");
		rinkSnacks146.setOrigin(0, 0);
		rinkSnacks146.setDepth(115519);

		// rinkSnackdoorBtn
		const rinkSnackdoorBtn = this.add.image(1193.4, 112.5, "rink", "Shape_149");
		rinkSnackdoorBtn.setOrigin(0, 0);
		rinkSnackdoorBtn.alpha = 0.001;
		rinkSnackdoorBtn.setDepth(115519);

		// rinkSnackdoorBtnStates
		const rinkSnackdoorBtnStates = this.add.sprite(1191, 117, "rink", "rinkSnackdoorBtnStates0001");
		rinkSnackdoorBtnStates.setOrigin(0, 0);
		rinkSnackdoorBtnStates.setDepth(115519);

		// rinkSnackssign
		const rinkSnackssign = this.add.image(880.3, 14.8, "rink", "DefineSprite_158");
		rinkSnackssign.setOrigin(0, 0);
		rinkSnackssign.setDepth(115519);

		// rinkSnacks160
		const rinkSnacks160 = this.add.image(1222.9, 122.7, "rink", "DefineSprite_160");
		rinkSnacks160.setOrigin(0, 0);
		rinkSnacks160.setDepth(115519);

		// rinkSnacks1602
		const rinkSnacks1602 = this.add.image(1119.6, 21.4, "rink", "DefineSprite_160");
		rinkSnacks1602.setOrigin(0, 0);
		rinkSnacks1602.scaleX = -1.0175;
		rinkSnacks1602.scaleY = 1.0257;
		rinkSnacks1602.setDepth(115519);

		// rinkSnacks1603
		const rinkSnacks1603 = this.add.image(1035.7, 17.3, "rink", "DefineSprite_160");
		rinkSnacks1603.setOrigin(0, 0);
		rinkSnacks1603.scaleX = -1.0175;
		rinkSnacks1603.scaleY = 1.0257;
		rinkSnacks1603.setDepth(115519);

		// rinkSnacks1604
		const rinkSnacks1604 = this.add.image(960.5, 13.8, "rink", "DefineSprite_160");
		rinkSnacks1604.setOrigin(0, 0);
		rinkSnacks1604.scaleX = -1.0175;
		rinkSnacks1604.scaleY = 1.0257;
		rinkSnacks1604.setDepth(115519);

		// rinkSnacks162
		const rinkSnacks162 = this.add.image(1092.6, 0.8, "rink", "DefineSprite_162");
		rinkSnacks162.setOrigin(0, 0);
		rinkSnacks162.setDepth(115519);

		// rinkSnacks1622
		const rinkSnacks1622 = this.add.image(1008.5, -3.2, "rink", "DefineSprite_162");
		rinkSnacks1622.setOrigin(0, 0);
		rinkSnacks1622.setDepth(115519);

		// rinkSnacks1623
		const rinkSnacks1623 = this.add.image(933.2, -6.7, "rink", "DefineSprite_162");
		rinkSnacks1623.setOrigin(0, 0);
		rinkSnacks1623.setDepth(115519);

		// rinkSports
		const rinkSports = this.add.image(1262.9, 34, "rink", "rinkSportsIdle0001");
		rinkSports.setOrigin(0, 0);
		rinkSports.setDepth(125691);

		// rinkSportdoorBtn
		const rinkSportdoorBtn = this.add.image(1297.2, 234.6, "rink", "Shape_172");
		rinkSportdoorBtn.setOrigin(0, 0);
		rinkSportdoorBtn.alpha = 0.001;
		rinkSportdoorBtn.setDepth(125691);

		// rinkSportdoorBtnUp
		const rinkSportdoorBtnUp = this.add.image(1284.9, 229.1, "rink", "Shape_170");
		rinkSportdoorBtnUp.setOrigin(0, 0);
		rinkSportdoorBtnUp.setDepth(125691);

		// rinkSportdoorBtnDownOver
		const rinkSportdoorBtnDownOver = this.add.image(1299.8, 238.9, "rink", "Shape_171");
		rinkSportdoorBtnDownOver.setOrigin(0, 0);
		rinkSportdoorBtnDownOver.visible = false;
		rinkSportdoorBtnDownOver.setDepth(125691);

		// rink183
		const rink183 = this.add.image(1525.6364, 197.3, "rink", "DefineSprite_183");
		rink183.setOrigin(0, 0);
		rink183.scaleX = -1.0018;
		rink183.scaleY = 1.0003;
		rink183.setDepth(128704);

		// rink1082
		const rink1082 = this.add.image(1678.9, 385.1, "rink", "DefineSprite_108");
		rink1082.setOrigin(0, 0);
		rink1082.scaleX = -1.0033;
		rink1082.scaleY = 1.0012;
		rink1082.setTint(0xfffff0);
		rink1082.setDepth(277737);

		// rinkStadium185
		const rinkStadium185 = this.add.image(367.2, 128.8, "rink", "DefineSprite_185");
		rinkStadium185.setOrigin(0, 0);
		rinkStadium185.setDepth(83262);

		// rinkBanner
		const rinkBanner = this.add.image(407.3, 150.3, "rink", "DefineSprite_203");
		rinkBanner.setOrigin(0, 0);
		rinkBanner.setDepth(83262);

		// rinkStadium205
		const rinkStadium205 = this.add.image(507.9, 135.4, "rink", "DefineSprite_205");
		rinkStadium205.setOrigin(0, 0);
		rinkStadium205.setDepth(83262);

		// rinkStadium207
		const rinkStadium207 = this.add.image(491.8, 128.3, "rink", "DefineSprite_207");
		rinkStadium207.setOrigin(0, 0);
		rinkStadium207.setDepth(83262);

		// rinkStadium211
		const rinkStadium211 = this.add.image(430.3, 123.2, "rink", "DefineSprite_211");
		rinkStadium211.setOrigin(0, 0);
		rinkStadium211.setDepth(83262);

		// rinkStadium213
		const rinkStadium213 = this.add.image(557.9, 110.3, "rink", "DefineSprite_213");
		rinkStadium213.setOrigin(0, 0);
		rinkStadium213.setDepth(83262);

		// rink218
		const rink218 = this.add.image(310.3, 21, "rink", "DefineSprite_218");
		rink218.setOrigin(0, 0);
		rink218.setDepth(84253);

		// rinkWalls
		const rinkWalls = this.add.image(-54.4023, 277.7, "rink", "rinkWallsIdle0001");
		rinkWalls.setOrigin(0, 0);
		rinkWalls.setDepth(166222);

		// rinkFortsBtn
		const rinkFortsBtn = this.add.zone(758.5375, 326.9264, 79.4887, 79.2265);
		rinkFortsBtn.setDepth(166222);

		// rinkFortsBtnUp
		const rinkFortsBtnUp = this.add.image(710.9074, 306.8386, "rink", "DefineSprite_232");
		rinkFortsBtnUp.setOrigin(0, 0);
		rinkFortsBtnUp.scaleX = 1.3918;
		rinkFortsBtnUp.scaleY = 1.0223;
		rinkFortsBtnUp.setDepth(166222);

		// rinkFortsBtnDownOver
		const rinkFortsBtnDownOver = this.add.image(759.7993, 301.625, "rink", "Shape_237");
		rinkFortsBtnDownOver.setOrigin(0, 0);
		rinkFortsBtnDownOver.scaleX = 1.0514;
		rinkFortsBtnDownOver.scaleY = 1.0223;
		rinkFortsBtnDownOver.visible = false;
		rinkFortsBtnDownOver.setDepth(166222);

		// rinkFortsBtnDownOver2
		const rinkFortsBtnDownOver2 = this.add.image(746.0254, 292.5267, "rink", "Shape_238");
		rinkFortsBtnDownOver2.setOrigin(0, 0);
		rinkFortsBtnDownOver2.scaleX = 1.0514;
		rinkFortsBtnDownOver2.scaleY = 1.0223;
		rinkFortsBtnDownOver2.visible = false;
		rinkFortsBtnDownOver2.setDepth(166222);

		// rinkFortsBtnUp2
		const rinkFortsBtnUp2 = this.add.image(724.9967, 291.3, "rink", "DefineSprite_234");
		rinkFortsBtnUp2.setOrigin(0, 0);
		rinkFortsBtnUp2.scaleX = 1.0514;
		rinkFortsBtnUp2.scaleY = 1.0223;
		rinkFortsBtnUp2.setDepth(166222);

		// rinkFortsBtnDownOverUp
		const rinkFortsBtnDownOverUp = this.add.image(788.7138, 305.7141, "rink", "DefineSprite_236");
		rinkFortsBtnDownOverUp.setOrigin(0, 0);
		rinkFortsBtnDownOverUp.scaleX = 1.2924;
		rinkFortsBtnDownOverUp.scaleY = 1.0223;
		rinkFortsBtnDownOverUp.setDepth(166222);

		// rinkFortsBtnDownOverUp2
		const rinkFortsBtnDownOverUp2 = this.add.image(788.2932, 333.6223, "rink", "DefineSprite_236");
		rinkFortsBtnDownOverUp2.setOrigin(0, 0);
		rinkFortsBtnDownOverUp2.scaleX = 1.2924;
		rinkFortsBtnDownOverUp2.scaleY = 1.0223;
		rinkFortsBtnDownOverUp2.setDepth(166222);

		// rink266
		const rink266 = this.add.image(263.9401, 352.9757, "rink", "DefineSprite_266");
		rink266.setOrigin(0, 0);
		rink266.scaleX = 0.8498;
		rink266.scaleY = 1.0055;
		rink266.setDepth(224131);

		// rink268
		const rink268 = this.add.image(192.8569, 350.5687, "rink", "DefineSprite_268");
		rink268.setOrigin(0, 0);
		rink268.scaleX = 0.8978;
		rink268.scaleY = 1.0007;
		rink268.setDepth(289124);

		// rink2662
		const rink2662 = this.add.image(1259.6599, 350.9757, "rink", "DefineSprite_266");
		rink2662.setOrigin(0, 0);
		rink2662.scaleX = -0.8498;
		rink2662.scaleY = 1.0055;
		rink2662.setDepth(223630);

		// rink2682
		const rink2682 = this.add.image(1331.5431, 350.5687, "rink", "DefineSprite_268");
		rink2682.setOrigin(0, 0);
		rink2682.scaleX = -0.8978;
		rink2682.scaleY = 1.0007;
		rink2682.setDepth(289637);

		// rinkForeground
		const rinkForeground = this.add.image(-67.1, 531.1, "rink", "DefineSprite_278");
		rinkForeground.setOrigin(0, 0);
		rinkForeground.setDepth(FOREGROUND_DEPTH);

		// rinkSportsBtn
		const rinkSportsBtn = this.add.zone(1405.55, 865.65, 152.9, 115.3);
		rinkSportsBtn.setDepth(FOREGROUND_DEPTH);

		// rinkSportsBtnStates
		const rinkSportsBtnStates = this.add.sprite(1329, 808, "rink", "rinkSportsBtnStates0001");
		rinkSportsBtnStates.setOrigin(0, 0);
		rinkSportsBtnStates.setDepth(FOREGROUND_DEPTH);

		// rinkWalkingTrigger
		const rinkWalkingTrigger = this.add.image(768.5, 480, "rink_walking_trigger");
		rinkWalkingTrigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 768.5, 480, "rink_walking_trigger");

		// rinkFortsExit
		const rinkFortsExit = this.add.image(719.5731, 132.2028, "rink", "DefineSprite_299");
		rinkFortsExit.setOrigin(0, 0);
		rinkFortsExit.scaleX = 1.0003;
		rinkFortsExit.scaleY = 0.6266;
		rinkFortsExit.alpha = 0.001;
		this.triggers.push([rinkFortsExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SNOW_FORTS, 560, 400);
		}]);

		// rinkSportsTrigger
		const rinkSportsTrigger = this.add.image(1289.1059, 229.9, "rink", "DefineSprite_301");
		rinkSportsTrigger.setOrigin(0, 0);
		rinkSportsTrigger.alpha = 0.001;
		this.triggers.push([rinkSportsTrigger, () => {
			showFeatureNotAdded();
		}]);

		// Setting all interactives sprites starts here
		rinkSportslightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rinkSnackslightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rinkFishdogBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair3Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkChair4Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkSnackdoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkSportdoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		rinkFortsBtn.setInteractive({ useHandCursor: true });
		rinkSportsBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here


		rinkSportdoorBtn.on("pointerover", () => {
			rinkSportdoorBtnUp.visible = false;
			rinkSportdoorBtnDownOver.visible = true;
		});

		rinkSportdoorBtn.on("pointerout", () => {
			rinkSportdoorBtnUp.visible = true;
			rinkSportdoorBtnDownOver.visible = false;
		});

		rinkFortsBtn.on("pointerover", () => {
			rinkFortsBtnUp.visible = false;
			rinkFortsBtnUp2.visible = false;
			rinkFortsBtnDownOver.visible = true;
			rinkFortsBtnDownOver2.visible = true;
		});

		rinkFortsBtn.on("pointerout", () => {
			rinkFortsBtnUp.visible = true;
			rinkFortsBtnUp2.visible = true;
			rinkFortsBtnDownOver.visible = false;
			rinkFortsBtnDownOver2.visible = false;
		});



		rinkSnackslightBtn.on("pointerup", () => {
			rinkSnackint.setFrame("DefineSprite_51/DefineSprite_51_0002");
			rinkSnackint.setFrame("DefineSprite_51/DefineSprite_51_0001");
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
			this.roomMouseMovement.movePlayer(1114, 224);
		});

		rinkSportsBtn.on("pointerup", () => {
			showFeatureNotAdded();
		});
		rinkSnackdoorBtn.on("pointerover", () => {
			rinkSnackdoorBtnStates.setFrame("rinkSnackdoorBtnStates0002");
		});

		rinkSnackdoorBtn.on("pointerout", () => {
			rinkSnackdoorBtnStates.setFrame("rinkSnackdoorBtnStates0001");
		});

		rinkSportsBtn.on("pointerover", () => {
			rinkSportsBtnStates.setFrame("rinkSportsBtnStates0002");
		});

		rinkSportsBtn.on("pointerout", () => {
			rinkSportsBtnStates.setFrame("rinkSportsBtnStates0001");
		});
		// All interactive events end here

		super.createContent(770, 400);
	}
}
