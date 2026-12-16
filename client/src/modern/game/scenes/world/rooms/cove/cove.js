import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_COVE, SCENE_CLOSEUP_BINOCULARS, SCENE_GAME_CATCHIN_WAVES, SCENE_ROOM_COVE, SCENE_ROOM_FOREST } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { COVE_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

export class CoveScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_COVE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cove",
			paths: ["assets/world/rooms/cove/cove.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cove-hit-triggers",
			paths: ["assets/world/rooms/cove/cove-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "cove_walking_trigger",
			paths: ["assets/world/rooms/cove/cove_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": COVE_ROOM_MUSIC,
			"paths": ["assets/world/rooms/cove/cove_music.mp3"]
		});
	}

	createContent() {
		// coveBlock
		const coveBlock = this.add.image(0, 0, "cove", "DefineSprite_87");
		coveBlock.setOrigin(0, 0);
		coveBlock.visible = false;

		// coveWeatherEffects
		const coveWeatherEffects = this.add.image(-1520, -160, "cove", "DefineSprite_176");
		coveWeatherEffects.setOrigin(0, 0);

		// coveBackground285
		const coveBackground285 = this.add.image(-79.2, -107.7, "cove", "DefineSprite_285");
		coveBackground285.setOrigin(0, 0);

		// cove290
		const cove290 = this.add.image(83.6, 311.5, "cove", "DefineSprite_290");
		cove290.setOrigin(0, 0);
		cove290.setDepth(263120);

		// coveCoveCatObjBtn
		const coveCoveCatObjBtn = this.add.image(1039.1003, 243.7684, "cove", "Shape_299");
		coveCoveCatObjBtn.setOrigin(0, 0);
		coveCoveCatObjBtn.scaleX = 0.9989;
		coveCoveCatObjBtn.scaleY = -0.9989;
		coveCoveCatObjBtn.angle = -171.2508;
		coveCoveCatObjBtn.alpha = 0.001;
		coveCoveCatObjBtn.setDepth(349477);

		// coveCoveCatObjBtnUp
		const coveCoveCatObjBtnUp = this.add.image(1033.3739, 242.8872, "cove", "Shape_291");
		coveCoveCatObjBtnUp.setOrigin(0, 0);
		coveCoveCatObjBtnUp.scaleX = 0.9989;
		coveCoveCatObjBtnUp.scaleY = -0.9989;
		coveCoveCatObjBtnUp.angle = -171.2508;
		coveCoveCatObjBtnUp.setDepth(349477);

		// coveCoveCatObjBtnDownOver
		const coveCoveCatObjBtnDownOver = this.add.sprite(1033.7538, 240.4189, "cove", "DefineSprite_298/DefineSprite_298_0001");
		coveCoveCatObjBtnDownOver.setOrigin(0, 0);
		coveCoveCatObjBtnDownOver.scaleX = 0.9989;
		coveCoveCatObjBtnDownOver.scaleY = -0.9989;
		coveCoveCatObjBtnDownOver.angle = -171.2508;
		coveCoveCatObjBtnDownOver.visible = false;
		coveCoveCatObjBtnDownOver.setDepth(349477);

		// coveCoveCatObjBtnDownOverUp
		const coveCoveCatObjBtnDownOverUp = this.add.image(1016.6204, 236.1649, "cove", "Shape_292");
		coveCoveCatObjBtnDownOverUp.setOrigin(0, 0);
		coveCoveCatObjBtnDownOverUp.scaleX = 0.9989;
		coveCoveCatObjBtnDownOverUp.scaleY = -0.9989;
		coveCoveCatObjBtnDownOverUp.angle = -171.2508;
		coveCoveCatObjBtnDownOverUp.setDepth(349477);

		// cove306
		const cove306 = this.add.image(1242.9704, 490.8591, "cove", "DefineSprite_306");
		cove306.setOrigin(0, 0);
		cove306.setDepth(248654);

		// cove310
		const cove310 = this.add.image(1298.7369, 440.2513, "cove", "DefineSprite_310");
		cove310.setOrigin(0, 0);
		cove310.setDepth(273657);

		// cove308
		const cove308 = this.add.image(1349.7402, 440.2513, "cove", "DefineSprite_308");
		cove308.setOrigin(0, 0);
		cove308.scaleX = 1.084;
		cove308.scaleY = 1.0833;
		cove308.setDepth(273657);

		// cove314
		const cove314 = this.add.image(999.2, 446.1, "cove", "DefineSprite_314");
		cove314.setOrigin(0, 0);
		cove314.setDepth(249515);

		// cove312
		const cove312 = this.add.image(1006.9, 468.7, "cove", "DefineSprite_312");
		cove312.setOrigin(0, 0);
		cove312.setDepth(249515);

		// cove444
		const cove444 = this.add.sprite(270.5, 518.4856, "cove", "cove_444_idle_0001");
		cove444.setOrigin(0, 0);
		cove444.setDepth(310184);

		// cove446
		const cove446 = this.add.image(1118.2, 514.5, "cove", "DefineSprite_446");
		cove446.setOrigin(0, 0);
		cove446.scaleX = 1.0382;
		cove446.scaleY = 1.0579;
		cove446.setDepth(287633);

		// cove3142
		const cove3142 = this.add.image(1218.1, 509.7, "cove", "DefineSprite_314");
		cove3142.setOrigin(0, 0);
		cove3142.setDepth(248654);

		// cove4462
		const cove4462 = this.add.image(1265.663, 549.5875, "cove", "DefineSprite_446");
		cove4462.setOrigin(0, 0);
		cove4462.scaleX = 1.0382;
		cove4462.scaleY = 1.0579;
		cove4462.angle = -15.2155;
		cove4462.setDepth(248654);

		// cove448
		const cove448 = this.add.image(1418.5, 522.6, "cove", "DefineSprite_448");
		cove448.setOrigin(0, 0);
		cove448.scaleX = 1.0093;
		cove448.scaleY = -1.0122;
		cove448.angle = 180;
		cove448.setDepth(287633);

		// cove451
		const cove451 = this.add.image(1053.3544, 372.7179, "cove", "DefineSprite_451");
		cove451.setOrigin(0, 0);
		cove451.scaleX = 1.005;
		cove451.scaleY = 1.0018;
		cove451.angle = -1.5219;
		cove451.setDepth(223561);

		// cove454
		const cove454 = this.add.image(1049.0015, 445.3354, "cove", "DefineSprite_454");
		cove454.setOrigin(0, 0);
		cove454.scaleX = 1.0028;
		cove454.scaleY = 1.0129;
		cove454.angle = -3.6975;
		cove454.setDepth(223561);

		// cove457
		const cove457 = this.add.image(1038.4081, 488.446, "cove", "DefineSprite_457");
		cove457.setOrigin(0, 0);
		cove457.scaleX = 1.0059;
		cove457.scaleY = 1.02;
		cove457.angle = -5.9575;
		cove457.setDepth(276552);

		// cove4482
		const cove4482 = this.add.image(1083.5, 491.6, "cove", "DefineSprite_448");
		cove4482.setOrigin(0, 0);
		cove4482.setDepth(276552);

		// cove460
		const cove460 = this.add.image(147.2181, 555.8282, "cove", "DefineSprite_460");
		cove460.setOrigin(0, 0);
		cove460.scaleX = 1.0054;
		cove460.scaleY = -1.0061;
		cove460.angle = -175.2912;
		cove460.setDepth(278072);

		// cove465
		const cove465 = this.add.image(353.3, 782.1, "cove", "DefineSprite_465");
		cove465.setOrigin(0, 0);
		cove465.setDepth(403251);

		// cove468
		const cove468 = this.add.image(1367, 377, "cove", "DefineSprite_468");
		cove468.setOrigin(0, 0);
		cove468.setDepth(295722);

		// cove470
		const cove470 = this.add.image(895.5481, 476.2043, "cove", "DefineSprite_470");
		cove470.setOrigin(0, 0);
		cove470.scaleX = 1.0243;
		cove470.scaleY = 1.0127;
		cove470.angle = 6.4429;
		cove470.setDepth(262453);

		// cove472
		const cove472 = this.add.image(35.8, 461.6, "cove", "DefineSprite_472");
		cove472.setOrigin(0, 0);
		cove472.setDepth(274071);

		// cove474
		const cove474 = this.add.image(816.9, 89.4, "cove", "DefineSprite_474");
		cove474.setOrigin(0, 0);
		cove474.setDepth(130420);

		// cove476
		const cove476 = this.add.image(785.2, 233.3, "cove", "DefineSprite_476");
		cove476.setOrigin(0, 0);
		cove476.setDepth(130420);

		// cove478
		const cove478 = this.add.image(869.8, 104.7, "cove", "DefineSprite_478");
		cove478.setOrigin(0, 0);
		cove478.setDepth(130420);

		// cove481
		const cove481 = this.add.image(417.9, 276.6, "cove", "DefineSprite_481");
		cove481.setOrigin(0, 0);
		cove481.setDepth(182227);

		// coveChairFront483
		const coveChairFront483 = this.add.image(434.9567, 213.7631, "cove", "DefineSprite_483");
		coveChairFront483.setOrigin(0, 0);
		coveChairFront483.scaleX = 1.0086;
		coveChairFront483.scaleY = 1.0179;
		coveChairFront483.angle = -0.2282;
		coveChairFront483.setDepth(95204);

		// coveBinocularsBtn
		const coveBinocularsBtn = this.add.image(406.1111, 194.9489, "cove", "Shape_488");
		coveBinocularsBtn.setOrigin(0, 0);
		coveBinocularsBtn.angle = -7.223;
		coveBinocularsBtn.alpha = 0.001;
		coveBinocularsBtn.setDepth(95204);

		// coveBinocularsBtnDownOver
		const coveBinocularsBtnDownOver = this.add.image(404.2737, 193.9722, "cove", "Shape_487");
		coveBinocularsBtnDownOver.setOrigin(0, 0);
		coveBinocularsBtnDownOver.angle = -7.223;
		coveBinocularsBtnDownOver.visible = false;
		coveBinocularsBtnDownOver.setDepth(95204);

		// coveBinocularsBtnDownOverUp
		const coveBinocularsBtnDownOverUp = this.add.image(407.6271, 196.5712, "cove", "Shape_484");
		coveBinocularsBtnDownOverUp.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp.angle = -7.223;
		coveBinocularsBtnDownOverUp.setDepth(95204);

		// coveBinocularsBtnDownOverUp2
		const coveBinocularsBtnDownOverUp2 = this.add.image(409.3038, 197.8707, "cove", "Shape_485");
		coveBinocularsBtnDownOverUp2.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp2.angle = -7.223;
		coveBinocularsBtnDownOverUp2.setDepth(95204);

		// coveBinocularsBtnDownOverUp3
		const coveBinocularsBtnDownOverUp3 = this.add.image(429.662, 200.2297, "cove", "Shape_485");
		coveBinocularsBtnDownOverUp3.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp3.angle = -7.223;
		coveBinocularsBtnDownOverUp3.setDepth(95204);

		// coveBinocularsBtnDownOverUp4
		const coveBinocularsBtnDownOverUp4 = this.add.image(430.3928, 199.6331, "cove", "Shape_486");
		coveBinocularsBtnDownOverUp4.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp4.angle = -7.223;
		coveBinocularsBtnDownOverUp4.setDepth(95204);

		// coveSurfShack493
		const coveSurfShack493 = this.add.image(1032, 276.6, "cove", "DefineSprite_493");
		coveSurfShack493.setOrigin(0, 0);
		coveSurfShack493.setDepth(184629);

		// coveSurfShack495
		const coveSurfShack495 = this.add.image(1179.7984, 13.571, "cove", "DefineSprite_495");
		coveSurfShack495.setOrigin(0, 0);
		coveSurfShack495.scaleX = 20.2553;
		coveSurfShack495.scaleY = 19.2664;
		coveSurfShack495.angle = -62.2985;
		coveSurfShack495.setDepth(184629);

		// coveSurfShack4952
		const coveSurfShack4952 = this.add.image(1176.5773, 42.5774, "cove", "DefineSprite_495");
		coveSurfShack4952.setOrigin(0, 0);
		coveSurfShack4952.scaleX = 20.2544;
		coveSurfShack4952.scaleY = 19.2658;
		coveSurfShack4952.angle = -86.2964;
		coveSurfShack4952.setTint(0xb7b7b7);
		coveSurfShack4952.setDepth(184629);

		// coveSurfShack497
		const coveSurfShack497 = this.add.image(1129.9, 294, "cove", "DefineSprite_497");
		coveSurfShack497.setOrigin(0, 0);
		coveSurfShack497.setDepth(184629);

		// coveSurfShack499
		const coveSurfShack499 = this.add.image(1145.3, 124.5, "cove", "DefineSprite_499");
		coveSurfShack499.setOrigin(0, 0);
		coveSurfShack499.scaleX = 0.9583;
		coveSurfShack499.scaleY = 0.9497;
		coveSurfShack499.setDepth(184629);

		// coveSurfShack4992
		const coveSurfShack4992 = this.add.image(1184.5158, 127.7054, "cove", "DefineSprite_499");
		coveSurfShack4992.setOrigin(0, 0);
		coveSurfShack4992.scaleX = 0.8705;
		coveSurfShack4992.scaleY = 0.9196;
		coveSurfShack4992.setTint(0xb7b7b7);
		coveSurfShack4992.setDepth(184629);

		// coveSurfShack4993
		const coveSurfShack4993 = this.add.image(1395.0076, 146.8705, "cove", "DefineSprite_499");
		coveSurfShack4993.setOrigin(0, 0);
		coveSurfShack4993.scaleX = 1.0843;
		coveSurfShack4993.scaleY = 1.0746;
		coveSurfShack4993.setDepth(184629);

		// coveSurfShack4994
		const coveSurfShack4994 = this.add.image(1434.1709, 149.0844, "cove", "DefineSprite_499");
		coveSurfShack4994.setOrigin(0, 0);
		coveSurfShack4994.scaleX = 0.9493;
		coveSurfShack4994.scaleY = 1.0028;
		coveSurfShack4994.setTint(0xb7b7b7);
		coveSurfShack4994.setDepth(184629);

		// coveSurfShackRoof
		const coveSurfShackRoof = this.add.image(1109.1, -4.4, "cove", "cove_surf_shack_roof_idle_0001");
		coveSurfShackRoof.setOrigin(0, 0);
		coveSurfShackRoof.setDepth(184629);

		// coveSurfShack522
		const coveSurfShack522 = this.add.image(1330.8265, 266.6236, "cove", "DefineSprite_522");
		coveSurfShack522.setOrigin(0, 0);
		coveSurfShack522.scaleX = 1.0561;
		coveSurfShack522.scaleY = 1.0573;
		coveSurfShack522.angle = 16.708;
		coveSurfShack522.setDepth(184629);

		// coveSurfShack524
		const coveSurfShack524 = this.add.image(1196.0568, 269.8498, "cove", "DefineSprite_524");
		coveSurfShack524.setOrigin(0, 0);
		coveSurfShack524.scaleX = 1.0199;
		coveSurfShack524.scaleY = 1.0299;
		coveSurfShack524.angle = -9.7239;
		coveSurfShack524.setDepth(184629);

		// cove527
		const cove527 = this.add.image(1117.3, 422.8, "cove", "DefineSprite_527");
		cove527.setOrigin(0, 0);
		cove527.setDepth(237607);

		// cove522
		const cove522 = this.add.image(1184.1735, 397.7236, "cove", "DefineSprite_522");
		cove522.setOrigin(0, 0);
		cove522.scaleX = 1.0561;
		cove522.scaleY = -1.0573;
		cove522.angle = 163.292;
		cove522.setDepth(237607);

		// cove533
		const cove533 = this.add.image(1284.0638, 358.0154, "cove", "DefineSprite_533");
		cove533.setOrigin(0, 0);
		cove533.scaleX = 1.002;
		cove533.scaleY = -1.0046;
		cove533.angle = 178.3968;
		cove533.setDepth(237607);

		// cove536
		const cove536 = this.add.image(1065.8, 629.7, "cove", "DefineSprite_536");
		cove536.setOrigin(0, 0);
		cove536.setDepth(330554);

		// cove538
		const cove538 = this.add.image(697.2, 652, "cove", "DefineSprite_538");
		cove538.setOrigin(0, 0);
		cove538.setDepth(342518);

		// cove540
		const cove540 = this.add.image(582.2, 673.9, "cove", "DefineSprite_540");
		cove540.setOrigin(0, 0);
		cove540.setDepth(353502);

		// cove542
		const cove542 = this.add.image(514.7, 695.9, "cove", "DefineSprite_542");
		cove542.setOrigin(0, 0);
		cove542.setDepth(364497);

		// cove544
		const cove544 = this.add.image(484.7, 718, "cove", "DefineSprite_544");
		cove544.setOrigin(0, 0);
		cove544.setDepth(375504);

		// cove546
		const cove546 = this.add.image(477, 739.9, "cove", "DefineSprite_546");
		cove546.setOrigin(0, 0);
		cove546.setDepth(386513);

		// cove548
		const cove548 = this.add.image(476.7, 762, "cove", "DefineSprite_548");
		cove548.setOrigin(0, 0);
		cove548.setDepth(397510);

		// cove550
		const cove550 = this.add.image(478.5, 784, "cove", "DefineSprite_550");
		cove550.setOrigin(0, 0);
		cove550.setDepth(408504);

		// cove552
		const cove552 = this.add.image(587.2, 806, "cove", "DefineSprite_552");
		cove552.setOrigin(0, 0);
		cove552.setDepth(419501);

		// cove554
		const cove554 = this.add.image(633.9, 828, "cove", "DefineSprite_554");
		cove554.setOrigin(0, 0);
		cove554.setDepth(430501);

		// cove556
		const cove556 = this.add.image(652, 850, "cove", "DefineSprite_556");
		cove556.setOrigin(0, 0);
		cove556.setDepth(441507);

		// cove558
		const cove558 = this.add.image(538.9, 872, "cove", "DefineSprite_558");
		cove558.setOrigin(0, 0);
		cove558.setDepth(452511);

		// cove560
		const cove560 = this.add.image(652, 894, "cove", "DefineSprite_560");
		cove560.setOrigin(0, 0);
		cove560.setDepth(463501);

		// cove562
		const cove562 = this.add.image(655.7, 916, "cove", "DefineSprite_562");
		cove562.setOrigin(0, 0);
		cove562.setDepth(474501);

		// coveForeground
		const coveForeground = this.add.image(657.6, 938, "cove", "DefineSprite_564");
		coveForeground.setOrigin(0, 0);
		coveForeground.setDepth(474501);

		// coveWavesBtn
		const coveWavesBtn = this.add.zone(1194.15, 661.75, 308.3, 224.1);

		// coveWavesBtnDownOver
		const coveWavesBtnDownOver = this.add.image(1131.5, 547.4, "cove", "Shape_571");
		coveWavesBtnDownOver.setOrigin(0, 0);
		coveWavesBtnDownOver.visible = false;
		coveWavesBtnDownOver.setDepth(330593);

		// coveWavesBtnDownOverUp
		const coveWavesBtnDownOverUp = this.add.image(1133.8, 549.7, "cove", "DefineSprite_570");
		coveWavesBtnDownOverUp.setOrigin(0, 0);
		coveWavesBtnDownOverUp.setDepth(330593);

		// coveOceanWater
		const coveOceanWater = this.add.image(476.3, 631.2, "cove", "DefineSprite_577");
		coveOceanWater.setOrigin(0, 0);
		coveOceanWater.visible = false;
		coveOceanWater.setDepth(311235);

		// coveForeground580
		const coveForeground580 = this.add.image(-82.8, 731.4, "cove", "DefineSprite_580");
		coveForeground580.setOrigin(0, 0);
		coveForeground580.setDepth(474501);

		// coveForeground588
		const coveForeground588 = this.add.image(1182, 787.6, "cove", "DefineSprite_588");
		coveForeground588.setOrigin(0, 0);
		coveForeground588.setDepth(474501);

		// coveCoveCatBtn
		const coveCoveCatBtn = this.add.zone(1440.35, 890.5, 125.3, 107.8);
		coveCoveCatBtn.setDepth(950000);

		// coveCoveCatBtnUp
		const coveCoveCatBtnUp = this.add.image(1383, 842.2, "cove", "Shape_590");
		coveCoveCatBtnUp.setOrigin(0, 0);
		coveCoveCatBtnUp.setDepth(950000);

		// coveCoveCatBtnDownOver
		const coveCoveCatBtnDownOver = this.add.image(1377.7, 837.7, "cove", "Shape_591");
		coveCoveCatBtnDownOver.setOrigin(0, 0);
		coveCoveCatBtnDownOver.visible = false;
		coveCoveCatBtnDownOver.setDepth(950000);

		// coveInterface594
		const coveInterface594 = this.add.image(239, -81, "cove", "Shape_594");
		coveInterface594.setOrigin(0, 0);
		coveInterface594.setDepth(900002);

		// coveForest
		const coveForest = this.add.image(195.3, 235.8, "cove", "DefineSprite_597");
		coveForest.setOrigin(0, 0);
		coveForest.visible = false;

		// coveWaves
		const coveWaves = this.add.image(1134.9, 566.3, "cove", "DefineSprite_599");
		coveWaves.setOrigin(0, 0);
		coveWaves.visible = false;
		coveWaves.setDepth(330593);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cove_cove_cat_obj_btn_down_over_animation",
			"phaserAnimationKey": "cove_cove_cat_obj_btn_down_over_animation_play",
			"textureKey": "cove",
			"framePrefix": "DefineSprite_298/DefineSprite_298_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cove_444_idle",
			"phaserAnimationKey": "cove_444_idle_play",
			"textureKey": "cove",
			"framePrefix": "cove_444_idle_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		cove444.play("cove_444_idle_play");
		// Creating animations ends here

		// coveWalkingTrigger
		const coveWalkingTrigger = this.physics.add.sprite(760, 480, "cove_walking_trigger");
		coveWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "cove_walking_trigger");
		// coveWavesGameTrigger
		const coveWavesGameTrigger = this.add.image(1240, 667, "cove-hit-triggers", "coveWavesGameTrigger");
		coveWavesGameTrigger.visible = false;

		this.triggers.push([coveWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// coveForestExit
		const coveForestExit = this.add.image(301, 276, "cove-hit-triggers", "coveForestExit");
		coveForestExit.visible = false;
		this.triggers.push([coveForestExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST, 1190, 750);
		}]);

		this.triggers.push([coveWavesGameTrigger, () => {
			onGamePromptTrigger(this, "cove_waves_game_trigger", "Would you like to\ncatch some waves?", SCENE_GAME_CATCHIN_WAVES);
		}]);

		// Setting all interactives sprites starts here
		coveCoveCatObjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coveBinocularsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coveWavesBtn.setInteractive({ useHandCursor: true });
		coveCoveCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, coveWavesBtn, "waves_hint", 1235.4, 611.8);

		coveCoveCatObjBtn.on("pointerover", () => {
			coveCoveCatObjBtnUp.visible = false;
			coveCoveCatObjBtnDownOver.visible = true;
			coveCoveCatObjBtnDownOver.play("cove_cove_cat_obj_btn_down_over_animation_play");
		});

		coveCoveCatObjBtn.on("pointerout", () => {
			coveCoveCatObjBtnUp.visible = true;
			coveCoveCatObjBtnDownOver.visible = false;
			coveCoveCatObjBtnDownOver.stop();
		});

		coveBinocularsBtn.on("pointerover", () => {
			coveBinocularsBtnDownOver.visible = true;
		});

		coveBinocularsBtn.on("pointerout", () => {
			coveBinocularsBtnDownOver.visible = false;
		});

		coveBinocularsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_BINOCULARS);
		});

		coveWavesBtn.on("pointerover", () => {
			coveWavesBtnDownOver.visible = true;
		});

		coveWavesBtn.on("pointerout", () => {
			coveWavesBtnDownOver.visible = false;
		});

		coveCoveCatBtn.on("pointerover", () => {
			coveCoveCatBtnUp.visible = false;
			coveCoveCatBtnDownOver.visible = true;
		});

		coveCoveCatBtn.on("pointerout", () => {
			coveCoveCatBtnUp.visible = true;
			coveCoveCatBtnDownOver.visible = false;
		});

		coveCoveCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COVE);
		});

		coveCoveCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COVE);
		});
		coveWavesBtn.on("pointerup", () => {
			walkToPoint(this, 1230, 700);
		});
		// All interactive events end here

		this.audioManager.play(COVE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
