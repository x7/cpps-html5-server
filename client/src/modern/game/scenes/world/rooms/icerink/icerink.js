import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_SKATE_PARK, SCENE_ROOM_ICE_RINK, SCENE_ROOM_SCHOOL, SCENE_ROOM_SNOW_FORTS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";
import { HockeyGame } from "../../../../../../shared/game/hockey/hockeyGame.js";
import { sendGetPuckPacket, sendPuckMovePacket } from "../../../../../network/packets/world/puckPacket.js";

export class IceRinkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_RINK);
	}

	init(data) {
		super.init(data);
		this.hockeyGame = null;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "icerink",
			paths: ["assets/world/rooms/icerink/icerink.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "icerink-hit-triggers",
			paths: ["assets/world/rooms/icerink/icerink-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ice_hockey_walk_trigger",
			"paths": ["assets/world/rooms/icerink/ice_hockey_walk_trigger.png"]
		});
	}

	createContent() {
		// icerinkBoundingBox
		const icerinkBoundingBox = this.add.image(90, 234, "icerink", "DefineSprite_89");
		icerinkBoundingBox.setOrigin(0, 0);
		icerinkBoundingBox.setDepth(270382);
		icerinkBoundingBox.visible = false;

		// icerinkPuck
		const icerinkPuck = this.add.image(734, 532, "icerink", "DefineSprite_91");
		icerinkPuck.setOrigin(0, 0);
		icerinkPuck.setDepth(270382);

		// icerinkP9
		const icerinkP9 = this.add.image(296, 396, "icerink", "DefineSprite_93");
		icerinkP9.setOrigin(0, 0);
		icerinkP9.setDepth(270382);
		icerinkP9.visible = false;

		// icerinkP1
		const icerinkP1 = this.add.image(1288, 498, "icerink", "DefineSprite_93");
		icerinkP1.setOrigin(0, 0);
		icerinkP1.setDepth(270382);
		icerinkP1.visible = false;

		// icerinkP8
		const icerinkP8 = this.add.image(192, 502, "icerink", "DefineSprite_93");
		icerinkP8.setOrigin(0, 0);
		icerinkP8.setDepth(270382);
		icerinkP8.visible = false;

		// icerinkP7
		const icerinkP7 = this.add.image(178, 642, "icerink", "DefineSprite_93");
		icerinkP7.setOrigin(0, 0);
		icerinkP7.setDepth(270382);
		icerinkP7.visible = false;

		// icerinkP6
		const icerinkP6 = this.add.image(278, 730, "icerink", "DefineSprite_93");
		icerinkP6.setOrigin(0, 0);
		icerinkP6.setDepth(270382);
		icerinkP6.visible = false;

		// icerinkP5
		const icerinkP5 = this.add.image(420, 786, "icerink", "DefineSprite_93");
		icerinkP5.setOrigin(0, 0);
		icerinkP5.setDepth(270382);
		icerinkP5.visible = false;

		// icerinkP4
		const icerinkP4 = this.add.image(1112, 782, "icerink", "DefineSprite_93");
		icerinkP4.setOrigin(0, 0);
		icerinkP4.setDepth(270382);
		icerinkP4.visible = false;

		// icerinkP3
		const icerinkP3 = this.add.image(1238, 716, "icerink", "DefineSprite_93");
		icerinkP3.setOrigin(0, 0);
		icerinkP3.setDepth(270382);
		icerinkP3.visible = false;

		// icerinkP2
		const icerinkP2 = this.add.image(1310, 628, "icerink", "DefineSprite_93");
		icerinkP2.setOrigin(0, 0);
		icerinkP2.setDepth(270382);
		icerinkP2.visible = false;

		// icerinkP10
		const icerinkP10 = this.add.image(474, 356, "icerink", "DefineSprite_93");
		icerinkP10.setOrigin(0, 0);
		icerinkP10.setDepth(270382);
		icerinkP10.visible = false;

		// icerinkP0
		const icerinkP0 = this.add.image(1200, 400, "icerink", "DefineSprite_93");
		icerinkP0.setOrigin(0, 0);
		icerinkP0.setDepth(270382);
		icerinkP0.visible = false;

		// icerinkP11
		const icerinkP11 = this.add.image(1044, 357, "icerink", "DefineSprite_93");
		icerinkP11.setOrigin(0, 0);
		icerinkP11.setDepth(270382);
		icerinkP11.visible = false;

		// icerinkNetBlockLeft
		const icerinkNetBlockLeft = this.add.image(173.1, 512.9724, "icerink", "DefineSprite_94");
		icerinkNetBlockLeft.setOrigin(0, 0);
		icerinkNetBlockLeft.scaleX = 1.0087;
		icerinkNetBlockLeft.scaleY = 0.5298;
		icerinkNetBlockLeft.setDepth(270382);
		icerinkNetBlockLeft.visible = false;

		// icerinkNetBlockRight
		const icerinkNetBlockRight = this.add.image(1245.1, 512.9724, "icerink", "DefineSprite_94");
		icerinkNetBlockRight.setOrigin(0, 0);
		icerinkNetBlockRight.scaleX = 1.0087;
		icerinkNetBlockRight.scaleY = 0.5298;
		icerinkNetBlockRight.setDepth(270382);
		icerinkNetBlockRight.visible = false;

		// icerinkWeatherEffects
		const icerinkWeatherEffects = this.add.image(-1520, -160, "icerink", "DefineSprite_181");
		icerinkWeatherEffects.setOrigin(0, 0);

		// icerinkBackground207
		const icerinkBackground207 = this.add.image(-126.7, -52.6, "icerink", "DefineSprite_207");
		icerinkBackground207.setOrigin(0, 0);

		// icerinkBackground208
		const icerinkBackground208 = this.add.image(1142.2, 111.6, "icerink", "Shape_208");
		icerinkBackground208.setOrigin(0, 0);

		// icerinkBackground214
		const icerinkBackground214 = this.add.sprite(884.3, -168.9, "icerink", "DefineSprite_214/DefineSprite_214_0001");
		icerinkBackground214.setOrigin(0, 0);

		// icerinkLightBtn
		const icerinkLightBtn = this.add.image(884.3, 16.6, "icerink", "Shape_212");
		icerinkLightBtn.setOrigin(0, 0);
		icerinkLightBtn.alpha = 0.001;

		// icerinkChair1Btn
		const icerinkChair1Btn = this.add.image(377.3, 121.3, "icerink", "Shape_215");
		icerinkChair1Btn.setOrigin(0, 0);
		icerinkChair1Btn.alpha = 0.001;

		// icerinkChair2Btn
		const icerinkChair2Btn = this.add.image(446.9, 115.7, "icerink", "Shape_215");
		icerinkChair2Btn.setOrigin(0, 0);
		icerinkChair2Btn.alpha = 0.001;

		// icerinkChair3Btn
		const icerinkChair3Btn = this.add.image(507.8, 109.5, "icerink", "Shape_215");
		icerinkChair3Btn.setOrigin(0, 0);
		icerinkChair3Btn.alpha = 0.001;

		// icerinkChair4Btn
		const icerinkChair4Btn = this.add.image(570.3, 104.9, "icerink", "Shape_215");
		icerinkChair4Btn.setOrigin(0, 0);
		icerinkChair4Btn.alpha = 0.001;

		// icerinkBackground217
		const icerinkBackground217 = this.add.image(1369.7, 108.4, "icerink", "Shape_217");
		icerinkBackground217.setOrigin(0, 0);

		// icerinkFishdog
		const icerinkFishdog = this.add.sprite(84.8, 77.2, "icerink", "DefineSprite_231/DefineSprite_231_0001");
		icerinkFishdog.setOrigin(0, 0);
		icerinkFishdog.setDepth(108075);

		// icerinkFishdogBtn
		const icerinkFishdogBtn = this.add.image(117.6, 205, "icerink", "Shape_223");
		icerinkFishdogBtn.setOrigin(0, 0);
		icerinkFishdogBtn.alpha = 0.001;
		icerinkFishdogBtn.setDepth(108075);

		// icerink233
		const icerink233 = this.add.image(846.7054, 175.5093, "icerink", "DefineSprite_233");
		icerink233.setOrigin(0, 0);
		icerink233.scaleX = 1.009;
		icerink233.scaleY = 1.0133;
		icerink233.angle = 5.212;
		icerink233.setDepth(107429);

		// icerink235
		const icerink235 = this.add.image(-40.2, 217.4, "icerink", "DefineSprite_235");
		icerink235.setOrigin(0, 0);
		icerink235.setDepth(127053);

		// icerink239
		const icerink239 = this.add.image(-4.9, 197.3, "icerink", "DefineSprite_239");
		icerink239.setOrigin(0, 0);
		icerink239.setDepth(127053);

		// icerink241
		const icerink241 = this.add.image(-5.3699, 245.8, "icerink", "DefineSprite_241");
		icerink241.setOrigin(0, 0);
		icerink241.scaleX = 1.0188;
		icerink241.scaleY = 1.012;
		icerink241.setDepth(127053);

		// icerink243
		const icerink243 = this.add.image(-3.1155, 273.2, "icerink", "DefineSprite_243");
		icerink243.setOrigin(0, 0);
		icerink243.scaleX = 1.0011;
		icerink243.scaleY = 1.0016;
		icerink243.setDepth(127053);

		// icerink245
		const icerink245 = this.add.image(-0.7314, 300.7, "icerink", "DefineSprite_245");
		icerink245.setOrigin(0, 0);
		icerink245.scaleX = 1.0055;
		icerink245.scaleY = 1.0006;
		icerink245.setDepth(127053);

		// icerink247
		const icerink247 = this.add.image(3.1104, 328.5, "icerink", "DefineSprite_247");
		icerink247.setOrigin(0, 0);
		icerink247.scaleX = 1.0055;
		icerink247.scaleY = 1.0037;
		icerink247.setTint(0xf0f5fa);
		icerink247.setDepth(127053);

		// icerink249
		const icerink249 = this.add.image(15.4, 356.9, "icerink", "DefineSprite_249");
		icerink249.setOrigin(0, 0);
		icerink249.setDepth(127053);

		// icerink252
		const icerink252 = this.add.image(76.0901, 449.8326, "icerink", "DefineSprite_252");
		icerink252.setOrigin(0, 0);
		icerink252.scaleX = 1.0172;
		icerink252.scaleY = -1.0077;
		icerink252.angle = 180;
		icerink252.setDepth(241033);

		// icerink2352
		const icerink2352 = this.add.image(-197.5, 405.2, "icerink", "DefineSprite_235");
		icerink2352.setOrigin(0, 0);
		icerink2352.setDepth(277021);

		// icerink2392
		const icerink2392 = this.add.image(-162.2, 385.1, "icerink", "DefineSprite_239");
		icerink2392.setOrigin(0, 0);
		icerink2392.setDepth(277021);

		// icerinkSnack
		const icerinkSnack = this.add.image(871.3, -6.7, "icerink", "icerink_snack_idle_0001");
		icerinkSnack.setOrigin(0, 0);
		icerinkSnack.setDepth(115519);

		// icerinkDoorBtn
		const icerinkDoorBtn = this.add.image(1193.4, 112.5, "icerink", "Shape_258");
		icerinkDoorBtn.setOrigin(0, 0);
		icerinkDoorBtn.alpha = 0.001;
		icerinkDoorBtn.setDepth(115519);

		// icerinkDoorBtnUp
		const icerinkDoorBtnUp = this.add.image(1190.9, 117.3, "icerink", "Shape_256");
		icerinkDoorBtnUp.setOrigin(0, 0);
		icerinkDoorBtnUp.setDepth(115519);

		// icerinkDoorBtnDownOver
		const icerinkDoorBtnDownOver = this.add.image(1192.3, 117.7, "icerink", "Shape_257");
		icerinkDoorBtnDownOver.setOrigin(0, 0);
		icerinkDoorBtnDownOver.visible = false;
		icerinkDoorBtnDownOver.setDepth(115519);

		// icerinkDoorBtnUp2
		const icerinkDoorBtnUp2 = this.add.image(1195.2718, 229.5537, "icerink", "DefineSprite_187");
		icerinkDoorBtnUp2.setOrigin(0, 0);
		icerinkDoorBtnUp2.scaleX = 1.0265;
		icerinkDoorBtnUp2.scaleY = 0.9992;
		icerinkDoorBtnUp2.angle = 2.3497;
		icerinkDoorBtnUp2.setDepth(115519);

		// icerinkDoorBtnDownOver2
		const icerinkDoorBtnDownOver2 = this.add.image(1197.6718, 205.3537, "icerink", "DefineSprite_187");
		icerinkDoorBtnDownOver2.setOrigin(0, 0);
		icerinkDoorBtnDownOver2.scaleX = 1.0265;
		icerinkDoorBtnDownOver2.scaleY = 0.9992;
		icerinkDoorBtnDownOver2.angle = 2.3497;
		icerinkDoorBtnDownOver2.visible = false;
		icerinkDoorBtnDownOver2.setDepth(115519);

		// icerinkDoorBtnUp3
		const icerinkDoorBtnUp3 = this.add.image(1202.4718, 222.3537, "icerink", "DefineSprite_187");
		icerinkDoorBtnUp3.setOrigin(0, 0);
		icerinkDoorBtnUp3.scaleX = 1.0265;
		icerinkDoorBtnUp3.scaleY = 0.9992;
		icerinkDoorBtnUp3.angle = 2.3497;
		icerinkDoorBtnUp3.setDepth(115519);

		// icerinkDoorBtnDownOver3
		const icerinkDoorBtnDownOver3 = this.add.image(1205.1718, 204.5537, "icerink", "DefineSprite_187");
		icerinkDoorBtnDownOver3.setOrigin(0, 0);
		icerinkDoorBtnDownOver3.scaleX = 1.0265;
		icerinkDoorBtnDownOver3.scaleY = 0.9992;
		icerinkDoorBtnDownOver3.angle = 2.3497;
		icerinkDoorBtnDownOver3.visible = false;
		icerinkDoorBtnDownOver3.setDepth(115519);

		// icerinkDoorBtnUp4
		const icerinkDoorBtnUp4 = this.add.image(1209.5718, 215.2537, "icerink", "DefineSprite_187");
		icerinkDoorBtnUp4.setOrigin(0, 0);
		icerinkDoorBtnUp4.scaleX = 1.0265;
		icerinkDoorBtnUp4.scaleY = 0.9992;
		icerinkDoorBtnUp4.angle = 2.3497;
		icerinkDoorBtnUp4.setDepth(115519);

		// icerinkDoorBtnDownOver4
		const icerinkDoorBtnDownOver4 = this.add.image(1212.8718, 203.7537, "icerink", "DefineSprite_187");
		icerinkDoorBtnDownOver4.setOrigin(0, 0);
		icerinkDoorBtnDownOver4.scaleX = 1.0265;
		icerinkDoorBtnDownOver4.scaleY = 0.9992;
		icerinkDoorBtnDownOver4.angle = 2.3497;
		icerinkDoorBtnDownOver4.visible = false;
		icerinkDoorBtnDownOver4.setDepth(115519);

		// icerinkDoorBtnUp5
		const icerinkDoorBtnUp5 = this.add.image(1216.1718, 208.6537, "icerink", "DefineSprite_187");
		icerinkDoorBtnUp5.setOrigin(0, 0);
		icerinkDoorBtnUp5.scaleX = 1.0265;
		icerinkDoorBtnUp5.scaleY = 0.9992;
		icerinkDoorBtnUp5.angle = 2.3497;
		icerinkDoorBtnUp5.setDepth(115519);

		// icerinkDoorBtnDownOver5
		const icerinkDoorBtnDownOver5 = this.add.image(1220.7718, 202.6537, "icerink", "DefineSprite_187");
		icerinkDoorBtnDownOver5.setOrigin(0, 0);
		icerinkDoorBtnDownOver5.scaleX = 1.0265;
		icerinkDoorBtnDownOver5.scaleY = 0.9992;
		icerinkDoorBtnDownOver5.angle = 2.3497;
		icerinkDoorBtnDownOver5.visible = false;
		icerinkDoorBtnDownOver5.setDepth(115519);

		// icerinkDoorBtnUp6
		const icerinkDoorBtnUp6 = this.add.image(1222.7718, 202.1537, "icerink", "DefineSprite_187");
		icerinkDoorBtnUp6.setOrigin(0, 0);
		icerinkDoorBtnUp6.scaleX = 1.0265;
		icerinkDoorBtnUp6.scaleY = 0.9992;
		icerinkDoorBtnUp6.angle = 2.3497;
		icerinkDoorBtnUp6.setDepth(115519);

		// icerink2353
		const icerink2353 = this.add.image(1556.3, 217.4, "icerink", "DefineSprite_235");
		icerink2353.setOrigin(0, 0);
		icerink2353.scaleX = 1.0011;
		icerink2353.scaleY = -1.0011;
		icerink2353.angle = 180;
		icerink2353.setTint(0xfff2d9);
		icerink2353.setDepth(127704);

		// icerink2393
		const icerink2393 = this.add.image(1521, 197.3, "icerink", "DefineSprite_239");
		icerink2393.setOrigin(0, 0);
		icerink2393.scaleX = 1.0033;
		icerink2393.scaleY = -1;
		icerink2393.angle = 180;
		icerink2393.setTint(0xfff2d9);
		icerink2393.setDepth(127704);

		// icerink2412
		const icerink2412 = this.add.image(1521.4699, 245.8, "icerink", "DefineSprite_241");
		icerink2412.setOrigin(0, 0);
		icerink2412.scaleX = 1.0188;
		icerink2412.scaleY = -1.012;
		icerink2412.angle = 180;
		icerink2412.setTint(0xfff2d9);
		icerink2412.setDepth(127704);

		// icerink2432
		const icerink2432 = this.add.image(1519.2155, 273.2, "icerink", "DefineSprite_243");
		icerink2432.setOrigin(0, 0);
		icerink2432.scaleX = 1.0011;
		icerink2432.scaleY = -1.0016;
		icerink2432.angle = 180;
		icerink2432.setTint(0xfff2d9);
		icerink2432.setDepth(127704);

		// icerink2452
		const icerink2452 = this.add.image(1516.8314, 300.7, "icerink", "DefineSprite_245");
		icerink2452.setOrigin(0, 0);
		icerink2452.scaleX = 1.0055;
		icerink2452.scaleY = -1.0006;
		icerink2452.angle = 180;
		icerink2452.setTint(0xfff2d9);
		icerink2452.setDepth(127704);

		// icerink2472
		const icerink2472 = this.add.image(1512.9896, 328.5, "icerink", "DefineSprite_247");
		icerink2472.setOrigin(0, 0);
		icerink2472.scaleX = 1.0055;
		icerink2472.scaleY = -1.0037;
		icerink2472.angle = 180;
		icerink2472.setTint(0xf0e9d5);
		icerink2472.setDepth(127704);

		// icerink2492
		const icerink2492 = this.add.image(1500.7, 356.9, "icerink", "DefineSprite_249");
		icerink2492.setOrigin(0, 0);
		icerink2492.scaleX = 1.001;
		icerink2492.scaleY = -1.0005;
		icerink2492.angle = 180;
		icerink2492.setTint(0xfff2d9);
		icerink2492.setDepth(127704);

		// icerink2354
		const icerink2354 = this.add.image(1714.2, 405.2, "icerink", "DefineSprite_235");
		icerink2354.setOrigin(0, 0);
		icerink2354.scaleX = 1.0011;
		icerink2354.scaleY = -1.0011;
		icerink2354.angle = 180;
		icerink2354.setTint(0xfff2d9);
		icerink2354.setDepth(277737);

		// icerink2394
		const icerink2394 = this.add.image(1678.9, 385.1, "icerink", "DefineSprite_239");
		icerink2394.setOrigin(0, 0);
		icerink2394.scaleX = 1.0033;
		icerink2394.scaleY = -1;
		icerink2394.angle = 180;
		icerink2394.setTint(0xfff2d9);
		icerink2394.setDepth(277737);

		// icerinkBoxseats
		const icerinkBoxseats = this.add.sprite(310.3, 21, "icerink", "DefineSprite_312/DefineSprite_312_0001");
		icerinkBoxseats.setOrigin(0, 0);
		icerinkBoxseats.setDepth(83262);

		// icerink314
		const icerink314 = this.add.image(9.6, 292.1, "icerink", "DefineSprite_314");
		icerink314.setOrigin(0, 0);
		icerink314.setDepth(148014);

		// icerink316
		const icerink316 = this.add.image(96, 354.6, "icerink", "DefineSprite_316");
		icerink316.setOrigin(0, 0);
		icerink316.scaleY = 1.0321;
		icerink316.setDepth(179058);

		// icerink2522
		const icerink2522 = this.add.image(1407.9935, 272.6005, "icerink", "DefineSprite_252");
		icerink2522.setOrigin(0, 0);
		icerink2522.scaleX = 1.0169;
		icerink2522.scaleY = 1.0074;
		icerink2522.angle = -1.9919;
		icerink2522.setDepth(152709);

		// icerink318
		const icerink318 = this.add.image(1437.1, 415.7, "icerink", "DefineSprite_318");
		icerink318.setOrigin(0, 0);
		icerink318.setDepth(210735);

		// icerinkDoorBtn2
		const icerinkDoorBtn2 = this.add.image(701.0734, 255.6, "icerink", "Shape_324");
		icerinkDoorBtn2.setOrigin(0, 0);
		icerinkDoorBtn2.scaleX = 1.1059;
		icerinkDoorBtn2.alpha = 0.001;
		icerinkDoorBtn2.setDepth(168377);

		// icerinkDoorBtn2DownOverUp
		const icerinkDoorBtn2DownOverUp = this.add.image(706.6029, 287.9, "icerink", "Shape_319");
		icerinkDoorBtn2DownOverUp.setOrigin(0, 0);
		icerinkDoorBtn2DownOverUp.scaleX = 1.1059;
		icerinkDoorBtn2DownOverUp.setDepth(168377);

		// icerinkDoorBtn2Up
		const icerinkDoorBtn2Up = this.add.image(712.9065, 281.3, "icerink", "DefineSprite_321");
		icerinkDoorBtn2Up.setOrigin(0, 0);
		icerinkDoorBtn2Up.scaleX = 1.1059;
		icerinkDoorBtn2Up.setDepth(168377);

		// icerinkDoorBtn2DownOver
		const icerinkDoorBtn2DownOver = this.add.image(708, 287.3, "icerink", "icerink_door2_open");
		icerinkDoorBtn2DownOver.setOrigin(0, 0);
		icerinkDoorBtn2DownOver.visible = false;
		icerinkDoorBtn2DownOver.setDepth(168377);

		// icerinkDoorBtn2DownOver2
		const icerinkDoorBtn2DownOver2 = this.add.image(716, 288, "icerink", "Shape_320");
		icerinkDoorBtn2DownOver2.setOrigin(0, 0);
		icerinkDoorBtn2DownOver2.scaleX = 0.78;
		icerinkDoorBtn2DownOver2.scaleY = 0.92;
		icerinkDoorBtn2DownOver2.angle = -20;
		icerinkDoorBtn2DownOver2.visible = false;
		icerinkDoorBtn2DownOver2.setDepth(168377);

		// icerinkDoorBtn2Up2
		const icerinkDoorBtn2Up2 = this.add.image(734.1397, 298.1, "icerink", "Shape_322");
		icerinkDoorBtn2Up2.setOrigin(0, 0);
		icerinkDoorBtn2Up2.scaleX = 1.1059;
		icerinkDoorBtn2Up2.setDepth(168377);

		// icerinkDoorBtn2Up3
		const icerinkDoorBtn2Up3 = this.add.image(712.9065, 286.9, "icerink", "DefineSprite_321");
		icerinkDoorBtn2Up3.setOrigin(0, 0);
		icerinkDoorBtn2Up3.scaleX = 1.1059;
		icerinkDoorBtn2Up3.setDepth(168377);

		// icerinkBackwall330
		const icerinkBackwall330 = this.add.image(126.8, 279.4, "icerink", "DefineSprite_330");
		icerinkBackwall330.setOrigin(0, 0);
		icerinkBackwall330.setDepth(168377);

		// icerink335
		const icerink335 = this.add.image(187.2, 440.1, "icerink", "DefineSprite_335");
		icerink335.setOrigin(0, 0);
		icerink335.setDepth(250135);

		// icerink3352
		const icerink3352 = this.add.image(1334.6, 438.5, "icerink", "DefineSprite_335");
		icerink3352.setOrigin(0, 0);
		icerink3352.scaleX = 1.0032;
		icerink3352.scaleY = -1.0014;
		icerink3352.angle = 180;
		icerink3352.setDepth(250625);

		// icerink337
		const icerink337 = this.add.image(187, 435.8, "icerink", "DefineSprite_337");
		icerink337.setOrigin(0, 0);
		icerink337.setDepth(279121);

		// icerink3372
		const icerink3372 = this.add.image(1335.4, 435.8, "icerink", "DefineSprite_337");
		icerink3372.setOrigin(0, 0);
		icerink3372.scaleX = 1.0071;
		icerink3372.scaleY = -1;
		icerink3372.angle = 180;
		icerink3372.setDepth(279639);

		// icerinkInterface
		const icerinkInterface = this.add.image(239, -81, "icerink", "DefineSprite_360");
		icerinkInterface.setOrigin(0, 0);
		icerinkInterface.visible = false;
		icerinkInterface.setDepth(900002);

		// icerinkInterface358
		const icerinkInterface358 = this.add.sprite(1329.1, 808, "icerink", "DefineSprite_358/DefineSprite_358_0001");
		icerinkInterface358.setOrigin(0, 0);
		icerinkInterface358.setDepth(900002);

		// icerinkSportsBtn
		const icerinkSportsBtn = this.add.zone(1405.55, 865.65, 152.9, 115.3);
		icerinkSportsBtn.setDepth(950000);

		// icerinkSportsBtnDownOver
		const icerinkSportsBtnDownOver = this.add.image(1329.1, 808, "icerink", "Shape_343");
		icerinkSportsBtnDownOver.setOrigin(0, 0);
		icerinkSportsBtnDownOver.visible = false;
		icerinkSportsBtnDownOver.setDepth(950000);

		// icerinkSportsBtnDownOver2
		const icerinkSportsBtnDownOver2 = this.add.image(1394.8, 820, "icerink", "Shape_344");
		icerinkSportsBtnDownOver2.setOrigin(0, 0);
		icerinkSportsBtnDownOver2.visible = false;
		icerinkSportsBtnDownOver2.setDepth(950000);

		// icerinkInterface359
		const icerinkInterface359 = this.add.image(239, -81, "icerink", "Shape_359");
		icerinkInterface359.setOrigin(0, 0);
		icerinkInterface359.setDepth(900002);

		// icerinkForts
		const icerinkForts = this.add.image(716, 140, "icerink", "DefineSprite_362");
		icerinkForts.setOrigin(0, 0);
		icerinkForts.scaleX = 0.6211;
		icerinkForts.scaleY = 0.6211;
		icerinkForts.visible = false;
		icerinkForts.setDepth(900002);

		// icerinkShack
		const icerinkShack = this.add.image(1271.3, 174.0009, "icerink", "DefineSprite_362");
		icerinkShack.setOrigin(0, 0);
		icerinkShack.scaleX = 1.0316;
		icerinkShack.scaleY = 1.0722;
		icerinkShack.angle = -13.9356;
		icerinkShack.visible = false;
		icerinkShack.setDepth(900002);

		// icerinkForeground
		const icerinkForeground = this.add.image(-193.2, 557.1, "icerink", "DefineSprite_369");
		icerinkForeground.setOrigin(0, 0);
		icerinkForeground.setDepth(900001);

		// icerinkBlock
		const icerinkBlock = this.add.image(0, 0, "icerink", "DefineSprite_371");
		icerinkBlock.setOrigin(0, 0);
		icerinkBlock.visible = false;

		icerinkInterface358.visible = true;
		icerinkInterface359.visible = true;

		// iceHockeyWalkTrigger
		const iceHockeyWalkTrigger = this.physics.add.sprite(760, 480, "ice_hockey_walk_trigger");
		iceHockeyWalkTrigger.alpha = 0.001;
		iceHockeyWalkTrigger.alphaTopLeft = 0.001;
		iceHockeyWalkTrigger.alphaTopRight = 0.001;
		iceHockeyWalkTrigger.alphaBottomLeft = 0.001;
		iceHockeyWalkTrigger.alphaBottomRight = 0.001;

		// iceHockeySnowFortsTrigger
		const iceHockeySnowFortsTrigger = this.add.image(766, 190, "icerink-hit-triggers", "iceHockeySnowFortsTrigger");
		iceHockeySnowFortsTrigger.visible = false;

		// iceHockeySchoolTrigger
		const iceHockeySchoolTrigger = this.add.image(1388, 234, "icerink-hit-triggers", "iceHockeySchoolTrigger");
		iceHockeySchoolTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "ice_hockey_walk_trigger");

		// Setting triggers starts here
		this.triggers.push([iceHockeyWalkTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([iceHockeySnowFortsTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS, 580, 408);
		}]);

		this.triggers.push([iceHockeySchoolTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL, 110, 720);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		icerinkLightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		icerinkChair1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkChair2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkChair3Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkChair4Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkFishdogBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkDoorBtn2.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerinkSportsBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		icerinkDoorBtn.on("pointerover", () => {
			icerinkDoorBtnUp.visible = false;
			icerinkDoorBtnUp2.visible = false;
			icerinkDoorBtnUp3.visible = false;
			icerinkDoorBtnUp4.visible = false;
			icerinkDoorBtnUp5.visible = false;
			icerinkDoorBtnUp6.visible = false;
			icerinkDoorBtnDownOver.visible = true;
			icerinkDoorBtnDownOver2.visible = true;
			icerinkDoorBtnDownOver3.visible = true;
			icerinkDoorBtnDownOver4.visible = true;
			icerinkDoorBtnDownOver5.visible = true;
		});

		icerinkDoorBtn.on("pointerout", () => {
			icerinkDoorBtnUp.visible = true;
			icerinkDoorBtnUp2.visible = true;
			icerinkDoorBtnUp3.visible = true;
			icerinkDoorBtnUp4.visible = true;
			icerinkDoorBtnUp5.visible = true;
			icerinkDoorBtnUp6.visible = true;
			icerinkDoorBtnDownOver.visible = false;
			icerinkDoorBtnDownOver2.visible = false;
			icerinkDoorBtnDownOver3.visible = false;
			icerinkDoorBtnDownOver4.visible = false;
			icerinkDoorBtnDownOver5.visible = false;
		});

		icerinkDoorBtn2.on("pointerover", () => {
			icerinkDoorBtn2Up.visible = false;
			icerinkDoorBtn2Up2.visible = false;
			icerinkDoorBtn2Up3.visible = false;
			icerinkDoorBtn2DownOver.visible = true;
		});

		icerinkDoorBtn2.on("pointerout", () => {
			icerinkDoorBtn2Up.visible = true;
			icerinkDoorBtn2Up2.visible = true;
			icerinkDoorBtn2Up3.visible = true;
			icerinkDoorBtn2DownOver.visible = false;
		});

		icerinkSportsBtn.on("pointerover", () => {
			icerinkSportsBtnDownOver.visible = true;
			icerinkSportsBtnDownOver2.visible = true;
		});

		icerinkSportsBtn.on("pointerout", () => {
			icerinkSportsBtnDownOver.visible = false;
			icerinkSportsBtnDownOver2.visible = false;
		});

		icerinkSportsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKATE_PARK);
		});
		icerinkDoorBtn.on("pointerup", () => {
			walkToPoint(this, 1336, 240);
		});

		icerinkFishdogBtn.on("pointerup", () => {
			walkToPoint(this, 126, 228);
		});

		icerinkChair1Btn.on("pointerup", () => {
			walkToPoint(this, 408, 164);
		});

		icerinkChair2Btn.on("pointerup", () => {
			walkToPoint(this, 472, 158);
		});

		icerinkChair3Btn.on("pointerup", () => {
			walkToPoint(this, 534, 154);
		});

		icerinkChair4Btn.on("pointerup", () => {
			walkToPoint(this, 596, 148);
		});
		// All interactive events end here

		super.createContent(this);

		this.hockeyGame = new HockeyGame(this, {
			puck: icerinkPuck,
			corners: [icerinkP0, icerinkP1, icerinkP2, icerinkP3, icerinkP4, icerinkP5, icerinkP6, icerinkP7, icerinkP8, icerinkP9, icerinkP10, icerinkP11],
			leftNet: icerinkNetBlockLeft,
			rightNet: icerinkNetBlockRight,
			boundingBox: icerinkBoundingBox
		}, sendPuckMovePacket);
		sendGetPuckPacket();
	}

	update(time, delta) {
		super.update();
		this.hockeyGame?.update(delta);
	}
}
