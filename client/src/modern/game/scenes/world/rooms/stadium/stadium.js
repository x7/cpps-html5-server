import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_SKATE_PARK, SCENE_ROOM_SCHOOL, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_STADIUM } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";
import { BallGame } from "../../../../../../shared/game/hockey/ballGame.js";
import { sendGetPuckPacket, sendPuckMovePacket } from "../../../../../network/packets/world/puckPacket.js";

export class StadiumScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_STADIUM);
	}

	init(data) {
		super.init(data);
		this.ballGame = null;
	}

	preloadContent() {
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
		// stadiumBoundingBox
		const stadiumBoundingBox = this.add.image(90, 234, "stadium", "DefineSprite_89");
		stadiumBoundingBox.setOrigin(0, 0);
		stadiumBoundingBox.visible = false;
		stadiumBoundingBox.setDepth(270382);

		// stadiumPuck
		const stadiumPuck = this.add.image(739, 504.9, "stadium", "DefineSprite_92");
		stadiumPuck.setOrigin(0, 0);
		stadiumPuck.setDepth(270382);

		// stadiumP9
		const stadiumP9 = this.add.image(296, 396, "stadium", "DefineSprite_94");
		stadiumP9.setOrigin(0, 0);
		stadiumP9.visible = false;
		stadiumP9.setDepth(270382);

		// stadiumP1
		const stadiumP1 = this.add.image(1288, 498, "stadium", "DefineSprite_94");
		stadiumP1.setOrigin(0, 0);
		stadiumP1.visible = false;
		stadiumP1.setDepth(270382);

		// stadiumP8
		const stadiumP8 = this.add.image(192, 502, "stadium", "DefineSprite_94");
		stadiumP8.setOrigin(0, 0);
		stadiumP8.visible = false;
		stadiumP8.setDepth(270382);

		// stadiumP7
		const stadiumP7 = this.add.image(178, 642, "stadium", "DefineSprite_94");
		stadiumP7.setOrigin(0, 0);
		stadiumP7.visible = false;
		stadiumP7.setDepth(270382);

		// stadiumP6
		const stadiumP6 = this.add.image(278, 730, "stadium", "DefineSprite_94");
		stadiumP6.setOrigin(0, 0);
		stadiumP6.visible = false;
		stadiumP6.setDepth(270382);

		// stadiumP5
		const stadiumP5 = this.add.image(420, 786, "stadium", "DefineSprite_94");
		stadiumP5.setOrigin(0, 0);
		stadiumP5.visible = false;
		stadiumP5.setDepth(270382);

		// stadiumP4
		const stadiumP4 = this.add.image(1112, 782, "stadium", "DefineSprite_94");
		stadiumP4.setOrigin(0, 0);
		stadiumP4.visible = false;
		stadiumP4.setDepth(270382);

		// stadiumP3
		const stadiumP3 = this.add.image(1238, 716, "stadium", "DefineSprite_94");
		stadiumP3.setOrigin(0, 0);
		stadiumP3.visible = false;
		stadiumP3.setDepth(270382);

		// stadiumP2
		const stadiumP2 = this.add.image(1310, 628, "stadium", "DefineSprite_94");
		stadiumP2.setOrigin(0, 0);
		stadiumP2.visible = false;
		stadiumP2.setDepth(270382);

		// stadiumP10
		const stadiumP10 = this.add.image(474, 356, "stadium", "DefineSprite_94");
		stadiumP10.setOrigin(0, 0);
		stadiumP10.visible = false;
		stadiumP10.setDepth(270382);

		// stadiumP0
		const stadiumP0 = this.add.image(1200, 400, "stadium", "DefineSprite_94");
		stadiumP0.setOrigin(0, 0);
		stadiumP0.visible = false;
		stadiumP0.setDepth(270382);

		// stadiumP11
		const stadiumP11 = this.add.image(1044, 357, "stadium", "DefineSprite_94");
		stadiumP11.setOrigin(0, 0);
		stadiumP11.visible = false;
		stadiumP11.setDepth(270382);

		// stadiumNetBlockLeft
		const stadiumNetBlockLeft = this.add.image(173.1, 512.9724, "stadium", "DefineSprite_95");
		stadiumNetBlockLeft.setOrigin(0, 0);
		stadiumNetBlockLeft.scaleX = 1.0087;
		stadiumNetBlockLeft.scaleY = 0.5298;
		stadiumNetBlockLeft.visible = false;
		stadiumNetBlockLeft.setDepth(270382);

		// stadiumNetBlockRight
		const stadiumNetBlockRight = this.add.image(1245.1, 512.9724, "stadium", "DefineSprite_95");
		stadiumNetBlockRight.setOrigin(0, 0);
		stadiumNetBlockRight.scaleX = 1.0087;
		stadiumNetBlockRight.scaleY = 0.5298;
		stadiumNetBlockRight.visible = false;
		stadiumNetBlockRight.setDepth(270382);

		// stadiumWeatherEffects
		const stadiumWeatherEffects = this.add.image(-4, -4, "stadium", "DefineSprite_182");
		stadiumWeatherEffects.setOrigin(0, 0);

		// stadiumBackground208
		const stadiumBackground208 = this.add.image(-53, -52.6, "stadium", "DefineSprite_208");
		stadiumBackground208.setOrigin(0, 0);

		// stadiumBackground209
		const stadiumBackground209 = this.add.image(1142.2, 111.6, "stadium", "Shape_209");
		stadiumBackground209.setOrigin(0, 0);

		// stadiumBackground215
		const stadiumBackground215 = this.add.sprite(884.3, -168.9, "stadium", "DefineSprite_215/DefineSprite_215_0001");
		stadiumBackground215.setOrigin(0, 0);

		// stadiumLightBtn
		const stadiumLightBtn = this.add.image(884.3, 16.6, "stadium", "Shape_213");
		stadiumLightBtn.setOrigin(0, 0);
		stadiumLightBtn.alpha = 0.001;

		// stadiumChair1Btn
		const stadiumChair1Btn = this.add.image(377.3, 121.3, "stadium", "Shape_216");
		stadiumChair1Btn.setOrigin(0, 0);
		stadiumChair1Btn.alpha = 0.001;

		// stadiumChair2Btn
		const stadiumChair2Btn = this.add.image(446.9, 115.7, "stadium", "Shape_216");
		stadiumChair2Btn.setOrigin(0, 0);
		stadiumChair2Btn.alpha = 0.001;

		// stadiumChair3Btn
		const stadiumChair3Btn = this.add.image(507.8, 109.5, "stadium", "Shape_216");
		stadiumChair3Btn.setOrigin(0, 0);
		stadiumChair3Btn.alpha = 0.001;

		// stadiumChair4Btn
		const stadiumChair4Btn = this.add.image(570.3, 104.9, "stadium", "Shape_216");
		stadiumChair4Btn.setOrigin(0, 0);
		stadiumChair4Btn.alpha = 0.001;

		// stadiumBackground218
		const stadiumBackground218 = this.add.image(1369.7, 108.4, "stadium", "Shape_218");
		stadiumBackground218.setOrigin(0, 0);

		// stadiumFishdog
		const stadiumFishdog = this.add.sprite(84.8, 109.2, "stadium", "DefineSprite_231/DefineSprite_231_0001");
		stadiumFishdog.setOrigin(0, 0);
		stadiumFishdog.setDepth(108075);

		// stadiumFishdogBtn
		const stadiumFishdogBtn = this.add.image(117.6, 205, "stadium", "Shape_224");
		stadiumFishdogBtn.setOrigin(0, 0);
		stadiumFishdogBtn.alpha = 0.001;
		stadiumFishdogBtn.setDepth(108075);

		// stadium233
		const stadium233 = this.add.image(846.7054, 175.5093, "stadium", "DefineSprite_233");
		stadium233.setOrigin(0, 0);
		stadium233.scaleX = 1.009;
		stadium233.scaleY = 1.0133;
		stadium233.angle = 5.212;
		stadium233.setDepth(107429);

		// stadium235
		const stadium235 = this.add.image(-40.2, 217.4, "stadium", "DefineSprite_235");
		stadium235.setOrigin(0, 0);
		stadium235.setDepth(127053);

		// stadium239
		const stadium239 = this.add.image(-4.9, 197.3, "stadium", "DefineSprite_239");
		stadium239.setOrigin(0, 0);
		stadium239.setDepth(127053);

		// stadium241
		const stadium241 = this.add.image(-5.3699, 245.8, "stadium", "DefineSprite_241");
		stadium241.setOrigin(0, 0);
		stadium241.scaleX = 1.0188;
		stadium241.scaleY = 1.012;
		stadium241.setDepth(127053);

		// stadium243
		const stadium243 = this.add.image(-3.1155, 273.2, "stadium", "DefineSprite_243");
		stadium243.setOrigin(0, 0);
		stadium243.scaleX = 1.0011;
		stadium243.scaleY = 1.0016;
		stadium243.setDepth(127053);

		// stadium245
		const stadium245 = this.add.image(-0.7314, 300.7, "stadium", "DefineSprite_245");
		stadium245.setOrigin(0, 0);
		stadium245.scaleX = 1.0055;
		stadium245.scaleY = 1.0006;
		stadium245.setDepth(127053);

		// stadium247
		const stadium247 = this.add.image(3.1104, 328.5, "stadium", "DefineSprite_247");
		stadium247.setOrigin(0, 0);
		stadium247.scaleX = 1.0055;
		stadium247.scaleY = 1.0037;
		stadium247.setTint(0xf0f5fa);
		stadium247.setDepth(127053);

		// stadium249
		const stadium249 = this.add.image(15.4, 356.9, "stadium", "DefineSprite_249");
		stadium249.setOrigin(0, 0);
		stadium249.setDepth(127053);

		// stadium252
		const stadium252 = this.add.image(76.0901, 449.8326, "stadium", "DefineSprite_252");
		stadium252.setOrigin(0, 0);
		stadium252.scaleX = -1.0172;
		stadium252.scaleY = 1.0077;
		stadium252.setDepth(241033);

		// stadium2352
		const stadium2352 = this.add.image(-197.5, 405.2, "stadium", "DefineSprite_235");
		stadium2352.setOrigin(0, 0);
		stadium2352.setDepth(277021);

		// stadium2392
		const stadium2392 = this.add.image(-162.2, 385.1, "stadium", "DefineSprite_239");
		stadium2392.setOrigin(0, 0);
		stadium2392.setDepth(277021);

		// stadiumSnack
		const stadiumSnack = this.add.image(871.3, -6.7, "stadium", "stadium_snack_idle_0001");
		stadiumSnack.setOrigin(0, 0);
		stadiumSnack.setDepth(115519);

		// stadiumDoorBtn
		const stadiumDoorBtn = this.add.image(1193.4, 112.5, "stadium", "Shape_258");
		stadiumDoorBtn.setOrigin(0, 0);
		stadiumDoorBtn.alpha = 0.001;
		stadiumDoorBtn.setDepth(115519);

		// stadiumDoorBtnUp
		const stadiumDoorBtnUp = this.add.image(1190.9, 117.3, "stadium", "Shape_256");
		stadiumDoorBtnUp.setOrigin(0, 0);
		stadiumDoorBtnUp.setDepth(115519);

		// stadiumDoorBtnDownOver
		const stadiumDoorBtnDownOver = this.add.image(1192.3, 117.7, "stadium", "Shape_257");
		stadiumDoorBtnDownOver.setOrigin(0, 0);
		stadiumDoorBtnDownOver.visible = false;
		stadiumDoorBtnDownOver.setDepth(115519);

		// stadiumDoorBtnUp2
		const stadiumDoorBtnUp2 = this.add.image(1195.2718, 229.5537, "stadium", "DefineSprite_188");
		stadiumDoorBtnUp2.setOrigin(0, 0);
		stadiumDoorBtnUp2.scaleX = 1.0265;
		stadiumDoorBtnUp2.scaleY = 0.9992;
		stadiumDoorBtnUp2.angle = 2.3497;
		stadiumDoorBtnUp2.setDepth(115519);

		// stadiumDoorBtnDownOver2
		const stadiumDoorBtnDownOver2 = this.add.image(1197.6718, 205.3537, "stadium", "DefineSprite_188");
		stadiumDoorBtnDownOver2.setOrigin(0, 0);
		stadiumDoorBtnDownOver2.scaleX = 1.0265;
		stadiumDoorBtnDownOver2.scaleY = 0.9992;
		stadiumDoorBtnDownOver2.angle = 2.3497;
		stadiumDoorBtnDownOver2.visible = false;
		stadiumDoorBtnDownOver2.setDepth(115519);

		// stadiumDoorBtnUp3
		const stadiumDoorBtnUp3 = this.add.image(1202.4718, 222.3537, "stadium", "DefineSprite_188");
		stadiumDoorBtnUp3.setOrigin(0, 0);
		stadiumDoorBtnUp3.scaleX = 1.0265;
		stadiumDoorBtnUp3.scaleY = 0.9992;
		stadiumDoorBtnUp3.angle = 2.3497;
		stadiumDoorBtnUp3.setDepth(115519);

		// stadiumDoorBtnDownOver3
		const stadiumDoorBtnDownOver3 = this.add.image(1205.1718, 204.5537, "stadium", "DefineSprite_188");
		stadiumDoorBtnDownOver3.setOrigin(0, 0);
		stadiumDoorBtnDownOver3.scaleX = 1.0265;
		stadiumDoorBtnDownOver3.scaleY = 0.9992;
		stadiumDoorBtnDownOver3.angle = 2.3497;
		stadiumDoorBtnDownOver3.visible = false;
		stadiumDoorBtnDownOver3.setDepth(115519);

		// stadiumDoorBtnUp4
		const stadiumDoorBtnUp4 = this.add.image(1209.5718, 215.2537, "stadium", "DefineSprite_188");
		stadiumDoorBtnUp4.setOrigin(0, 0);
		stadiumDoorBtnUp4.scaleX = 1.0265;
		stadiumDoorBtnUp4.scaleY = 0.9992;
		stadiumDoorBtnUp4.angle = 2.3497;
		stadiumDoorBtnUp4.setDepth(115519);

		// stadiumDoorBtnDownOver4
		const stadiumDoorBtnDownOver4 = this.add.image(1212.8718, 203.7537, "stadium", "DefineSprite_188");
		stadiumDoorBtnDownOver4.setOrigin(0, 0);
		stadiumDoorBtnDownOver4.scaleX = 1.0265;
		stadiumDoorBtnDownOver4.scaleY = 0.9992;
		stadiumDoorBtnDownOver4.angle = 2.3497;
		stadiumDoorBtnDownOver4.visible = false;
		stadiumDoorBtnDownOver4.setDepth(115519);

		// stadiumDoorBtnUp5
		const stadiumDoorBtnUp5 = this.add.image(1216.1718, 208.6537, "stadium", "DefineSprite_188");
		stadiumDoorBtnUp5.setOrigin(0, 0);
		stadiumDoorBtnUp5.scaleX = 1.0265;
		stadiumDoorBtnUp5.scaleY = 0.9992;
		stadiumDoorBtnUp5.angle = 2.3497;
		stadiumDoorBtnUp5.setDepth(115519);

		// stadiumDoorBtnDownOver5
		const stadiumDoorBtnDownOver5 = this.add.image(1220.7718, 202.6537, "stadium", "DefineSprite_188");
		stadiumDoorBtnDownOver5.setOrigin(0, 0);
		stadiumDoorBtnDownOver5.scaleX = 1.0265;
		stadiumDoorBtnDownOver5.scaleY = 0.9992;
		stadiumDoorBtnDownOver5.angle = 2.3497;
		stadiumDoorBtnDownOver5.visible = false;
		stadiumDoorBtnDownOver5.setDepth(115519);

		// stadiumDoorBtnUp6
		const stadiumDoorBtnUp6 = this.add.image(1222.7718, 202.1537, "stadium", "DefineSprite_188");
		stadiumDoorBtnUp6.setOrigin(0, 0);
		stadiumDoorBtnUp6.scaleX = 1.0265;
		stadiumDoorBtnUp6.scaleY = 0.9992;
		stadiumDoorBtnUp6.angle = 2.3497;
		stadiumDoorBtnUp6.setDepth(115519);

		// stadium2353
		const stadium2353 = this.add.image(1556.3, 217.4, "stadium", "DefineSprite_235");
		stadium2353.setOrigin(0, 0);
		stadium2353.scaleX = -1.0011;
		stadium2353.scaleY = 1.0011;
		stadium2353.setTint(0xfff2d9);
		stadium2353.setDepth(127704);

		// stadium2393
		const stadium2393 = this.add.image(1521, 197.3, "stadium", "DefineSprite_239");
		stadium2393.setOrigin(0, 0);
		stadium2393.scaleX = -1.0033;
		stadium2393.setTint(0xfff2d9);
		stadium2393.setDepth(127704);

		// stadium2412
		const stadium2412 = this.add.image(1521.4699, 245.8, "stadium", "DefineSprite_241");
		stadium2412.setOrigin(0, 0);
		stadium2412.scaleX = -1.0188;
		stadium2412.scaleY = 1.012;
		stadium2412.setTint(0xfff2d9);
		stadium2412.setDepth(127704);

		// stadium2432
		const stadium2432 = this.add.image(1519.2155, 273.2, "stadium", "DefineSprite_243");
		stadium2432.setOrigin(0, 0);
		stadium2432.scaleX = -1.0011;
		stadium2432.scaleY = 1.0016;
		stadium2432.setTint(0xfff2d9);
		stadium2432.setDepth(127704);

		// stadium2452
		const stadium2452 = this.add.image(1516.8314, 300.7, "stadium", "DefineSprite_245");
		stadium2452.setOrigin(0, 0);
		stadium2452.scaleX = -1.0055;
		stadium2452.scaleY = 1.0006;
		stadium2452.setTint(0xfff2d9);
		stadium2452.setDepth(127704);

		// stadium2472
		const stadium2472 = this.add.image(1512.9896, 328.5, "stadium", "DefineSprite_247");
		stadium2472.setOrigin(0, 0);
		stadium2472.scaleX = -1.0055;
		stadium2472.scaleY = 1.0037;
		stadium2472.setTint(0xf0e9d5);
		stadium2472.setDepth(127704);

		// stadium2492
		const stadium2492 = this.add.image(1500.7, 356.9, "stadium", "DefineSprite_249");
		stadium2492.setOrigin(0, 0);
		stadium2492.scaleX = -1.001;
		stadium2492.scaleY = 1.0005;
		stadium2492.setTint(0xfff2d9);
		stadium2492.setDepth(127704);

		// stadium2354
		const stadium2354 = this.add.image(1714.2, 405.2, "stadium", "DefineSprite_235");
		stadium2354.setOrigin(0, 0);
		stadium2354.scaleX = -1.0011;
		stadium2354.scaleY = 1.0011;
		stadium2354.setTint(0xfff2d9);
		stadium2354.setDepth(277737);

		// stadium2394
		const stadium2394 = this.add.image(1678.9, 385.1, "stadium", "DefineSprite_239");
		stadium2394.setOrigin(0, 0);
		stadium2394.scaleX = -1.0033;
		stadium2394.setTint(0xfff2d9);
		stadium2394.setDepth(277737);

		// stadiumBoxseats
		const stadiumBoxseats = this.add.sprite(310.3, 21, "stadium", "DefineSprite_310/DefineSprite_310_0001");
		stadiumBoxseats.setOrigin(0, 0);
		stadiumBoxseats.setDepth(83262);

		// stadium312
		const stadium312 = this.add.image(9.6, 292.1, "stadium", "DefineSprite_312");
		stadium312.setOrigin(0, 0);
		stadium312.setDepth(148014);

		// stadium314
		const stadium314 = this.add.image(96, 354.6, "stadium", "DefineSprite_314");
		stadium314.setOrigin(0, 0);
		stadium314.setDepth(179058);

		// stadium2522
		const stadium2522 = this.add.image(1407.9935, 272.6005, "stadium", "DefineSprite_252");
		stadium2522.setOrigin(0, 0);
		stadium2522.scaleX = 1.0169;
		stadium2522.scaleY = 1.0074;
		stadium2522.angle = -1.9919;
		stadium2522.setDepth(152709);

		// stadium316
		const stadium316 = this.add.image(1437.1, 415.7, "stadium", "DefineSprite_316");
		stadium316.setOrigin(0, 0);
		stadium316.setDepth(210735);

		// stadiumWalls
		const stadiumWalls = this.add.sprite(-41.8, 289.9, "stadium", "DefineSprite_338/DefineSprite_338_0001");
		stadiumWalls.setOrigin(0, 0);
		stadiumWalls.setDepth(163380);

		// stadiumGateBtn
		const stadiumGateBtn = this.add.zone(762.9597, 335.6686, 71.3366, 90.3981);
		stadiumGateBtn.setDepth(163380);

		// stadiumGateBtnUp
		const stadiumGateBtnUp = this.add.image(706.1543, 290.74, "stadium", "DefineSprite_322");
		stadiumGateBtnUp.setOrigin(0, 0);
		stadiumGateBtnUp.scaleX = 1.0464;
		stadiumGateBtnUp.scaleY = 1.0464;
		stadiumGateBtnUp.setDepth(163380);

		// stadiumGateBtnDownOver
		const stadiumGateBtnDownOver = this.add.image(727.2914, 290.6354, "stadium", "Shape_323");
		stadiumGateBtnDownOver.setOrigin(0, 0);
		stadiumGateBtnDownOver.scaleX = 1.0464;
		stadiumGateBtnDownOver.scaleY = 1.0464;
		stadiumGateBtnDownOver.visible = false;
		stadiumGateBtnDownOver.setDepth(163380);

		// stadiumGateBtnDownOver2
		const stadiumGateBtnDownOver2 = this.add.image(730.6466, 318.503, "stadium", "DefineSprite_322");
		stadiumGateBtnDownOver2.setOrigin(0, 0);
		stadiumGateBtnDownOver2.scaleX = 0.8381;
		stadiumGateBtnDownOver2.scaleY = 0.9537;
		stadiumGateBtnDownOver2.angle = -24.2945;
		stadiumGateBtnDownOver2.visible = false;
		stadiumGateBtnDownOver2.setDepth(163380);

		// stadium340
		const stadium340 = this.add.image(185.6, 440.2, "stadium", "DefineSprite_340");
		stadium340.setOrigin(0, 0);
		stadium340.setDepth(248124);

		// stadium342
		const stadium342 = this.add.image(185.1, 437, "stadium", "DefineSprite_342");
		stadium342.setOrigin(0, 0);
		stadium342.setDepth(281124);

		// stadium3402
		const stadium3402 = this.add.image(1335.4, 440.2, "stadium", "DefineSprite_340");
		stadium3402.setOrigin(0, 0);
		stadium3402.scaleX = -1.0032;
		stadium3402.scaleY = 1.0014;
		stadium3402.setDepth(248636);

		// stadium3422
		const stadium3422 = this.add.image(1335.9, 437, "stadium", "DefineSprite_342");
		stadium3422.setOrigin(0, 0);
		stadium3422.scaleX = -1.0071;
		stadium3422.setDepth(281636);

		// stadiumInterface
		const stadiumInterface = this.add.image(239, -81, "stadium", "DefineSprite_363");
		stadiumInterface.setOrigin(0, 0);
		stadiumInterface.setDepth(900002);

		// stadiumSportsBtn
		const stadiumSportsBtn = this.add.zone(1405.55, 865.65, 152.9, 115.3);
		stadiumSportsBtn.setDepth(950000);

		// stadiumSportsBtnUp
		const stadiumSportsBtnUp = this.add.image(1370, 808, "stadium", "Shape_343");
		stadiumSportsBtnUp.setOrigin(0, 0);
		stadiumSportsBtnUp.setDepth(950000);

		// stadiumSportsBtnDownOver
		const stadiumSportsBtnDownOver = this.add.image(1329.1, 808, "stadium", "Shape_347");
		stadiumSportsBtnDownOver.setOrigin(0, 0);
		stadiumSportsBtnDownOver.visible = false;
		stadiumSportsBtnDownOver.setDepth(950000);

		// stadiumSportsBtnUp2
		const stadiumSportsBtnUp2 = this.add.image(1400, 849.4, "stadium", "Shape_344");
		stadiumSportsBtnUp2.setOrigin(0, 0);
		stadiumSportsBtnUp2.setDepth(950000);

		// stadiumSportsBtnDownOver2
		const stadiumSportsBtnDownOver2 = this.add.image(1394.8, 820, "stadium", "Shape_348");
		stadiumSportsBtnDownOver2.setOrigin(0, 0);
		stadiumSportsBtnDownOver2.visible = false;
		stadiumSportsBtnDownOver2.setDepth(950000);

		// stadiumSportsBtnUp3
		const stadiumSportsBtnUp3 = this.add.image(1387.4589, 814.2798, "stadium", "Text_346");
		stadiumSportsBtnUp3.setOrigin(0, 0);
		stadiumSportsBtnUp3.setDepth(950000);

		// stadiumForts
		const stadiumForts = this.add.image(716, 140, "stadium", "DefineSprite_365");
		stadiumForts.setOrigin(0, 0);
		stadiumForts.scaleX = 0.6211;
		stadiumForts.scaleY = 0.6211;
		stadiumForts.visible = false;
		stadiumForts.setDepth(900002);

		// stadiumShack
		const stadiumShack = this.add.image(1271.3, 174.0009, "stadium", "DefineSprite_365");
		stadiumShack.setOrigin(0, 0);
		stadiumShack.scaleX = 1.0316;
		stadiumShack.scaleY = 1.0722;
		stadiumShack.angle = -13.9356;
		stadiumShack.visible = false;
		stadiumShack.setDepth(900002);

		// stadiumForeground368
		const stadiumForeground368 = this.add.image(82.4, 743.1, "stadium", "DefineSprite_368");
		stadiumForeground368.setOrigin(0, 0);
		stadiumForeground368.setDepth(900001);

		// stadiumForeground370
		const stadiumForeground370 = this.add.image(-193.2, 646.7, "stadium", "DefineSprite_370");
		stadiumForeground370.setOrigin(0, 0);
		stadiumForeground370.setDepth(900001);

		// stadiumBlock
		const stadiumBlock = this.add.image(0, 0, "stadium", "DefineSprite_373");
		stadiumBlock.setOrigin(0, 0);
		stadiumBlock.visible = false;

		// stadiumWalkingTrigger
		const stadiumWalkingTrigger = this.physics.add.sprite(760, 480, "stadium_walking_trigger");
		stadiumWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "stadium_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([stadiumWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([stadiumForts, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS, 580, 408);
		}]);

		this.triggers.push([stadiumShack, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		stadiumLightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadiumChair1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair3Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumChair4Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumFishdogBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		stadiumGateBtn.setInteractive({ useHandCursor: true });
		stadiumSportsBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		stadiumDoorBtn.on("pointerover", () => {
			stadiumDoorBtnUp.visible = false;
			stadiumDoorBtnUp2.visible = false;
			stadiumDoorBtnUp3.visible = false;
			stadiumDoorBtnUp4.visible = false;
			stadiumDoorBtnUp5.visible = false;
			stadiumDoorBtnUp6.visible = false;
			stadiumDoorBtnDownOver.visible = true;
			stadiumDoorBtnDownOver2.visible = true;
			stadiumDoorBtnDownOver3.visible = true;
			stadiumDoorBtnDownOver4.visible = true;
			stadiumDoorBtnDownOver5.visible = true;
		});

		stadiumDoorBtn.on("pointerout", () => {
			stadiumDoorBtnUp.visible = true;
			stadiumDoorBtnUp2.visible = true;
			stadiumDoorBtnUp3.visible = true;
			stadiumDoorBtnUp4.visible = true;
			stadiumDoorBtnUp5.visible = true;
			stadiumDoorBtnUp6.visible = true;
			stadiumDoorBtnDownOver.visible = false;
			stadiumDoorBtnDownOver2.visible = false;
			stadiumDoorBtnDownOver3.visible = false;
			stadiumDoorBtnDownOver4.visible = false;
			stadiumDoorBtnDownOver5.visible = false;
		});

		stadiumGateBtn.on("pointerover", () => {
			stadiumGateBtnUp.visible = false;
			stadiumGateBtnDownOver.visible = true;
			stadiumGateBtnDownOver2.visible = true;
		});

		stadiumGateBtn.on("pointerout", () => {
			stadiumGateBtnUp.visible = true;
			stadiumGateBtnDownOver.visible = false;
			stadiumGateBtnDownOver2.visible = false;
		});

		stadiumSportsBtn.on("pointerover", () => {
			stadiumSportsBtnUp.visible = false;
			stadiumSportsBtnUp2.visible = false;
			stadiumSportsBtnUp3.visible = false;
			stadiumSportsBtnDownOver.visible = true;
			stadiumSportsBtnDownOver2.visible = true;
		});

		stadiumSportsBtn.on("pointerout", () => {
			stadiumSportsBtnUp.visible = true;
			stadiumSportsBtnUp2.visible = true;
			stadiumSportsBtnUp3.visible = true;
			stadiumSportsBtnDownOver.visible = false;
			stadiumSportsBtnDownOver2.visible = false;
		});
		stadiumSportsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKATE_PARK);
		});

		stadiumFishdogBtn.on("pointerup", () => {
			walkToPoint(this, 126, 228);
		});

		stadiumChair1Btn.on("pointerup", () => {
			walkToPoint(this, 408, 164);
		});

		stadiumChair2Btn.on("pointerup", () => {
			walkToPoint(this, 472, 158);
		});

		stadiumChair3Btn.on("pointerup", () => {
			walkToPoint(this, 534, 154);
		});

		stadiumChair4Btn.on("pointerup", () => {
			walkToPoint(this, 596, 148);
		});

		stadiumDoorBtn.on("pointerup", () => {
			walkToPoint(this, 1114, 224);
		});

		stadiumGateBtn.on("pointerup", () => {
			walkToPoint(this, 770, 260);
		});
		// All interactive events end here

		super.createContent(this);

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
