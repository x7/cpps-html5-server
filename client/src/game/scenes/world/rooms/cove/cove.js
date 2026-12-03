import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_COVE, SCENE_CLOSEUP_BINOCULARS, SCENE_ROOM_COVE, SCENE_ROOM_FOREST } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { COVE_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "cove",
			paths: ["assets/world/rooms/cove/cove-pack.json"]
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
		// cove_block
		const cove_block = this.add.image(0, 0, "cove", "DefineSprite_87");
		cove_block.setOrigin(0, 0);
		cove_block.visible = false;

		// cove_weather_effects
		const cove_weather_effects = this.add.image(-1520, -160, "cove", "DefineSprite_176");
		cove_weather_effects.setOrigin(0, 0);

		// cove_background_285
		const cove_background_285 = this.add.image(-79.2, -107.7, "cove", "DefineSprite_285");
		cove_background_285.setOrigin(0, 0);

		// cove_290
		const cove_290 = this.add.image(83.6, 311.5, "cove", "DefineSprite_290");
		cove_290.setOrigin(0, 0);

		// cove_cove_cat_obj_btn
		const cove_cove_cat_obj_btn = this.add.image(1039.1003, 243.7684, "cove", "Shape_299");
		cove_cove_cat_obj_btn.setOrigin(0, 0);
		cove_cove_cat_obj_btn.scaleX = 0.9989;
		cove_cove_cat_obj_btn.scaleY = -0.9989;
		cove_cove_cat_obj_btn.angle = -171.2508;
		cove_cove_cat_obj_btn.alpha = 0.001;

		// cove_cove_cat_obj_btn_up
		const cove_cove_cat_obj_btn_up = this.add.image(1033.3739, 242.8872, "cove", "Shape_291");
		cove_cove_cat_obj_btn_up.setOrigin(0, 0);
		cove_cove_cat_obj_btn_up.scaleX = 0.9989;
		cove_cove_cat_obj_btn_up.scaleY = -0.9989;
		cove_cove_cat_obj_btn_up.angle = -171.2508;

		// cove_cove_cat_obj_btn_down_over
		const cove_cove_cat_obj_btn_down_over = this.add.sprite(1033.7538, 240.4189, "cove", "DefineSprite_298/DefineSprite_298_0001");
		cove_cove_cat_obj_btn_down_over.setOrigin(0, 0);
		cove_cove_cat_obj_btn_down_over.scaleX = 0.9989;
		cove_cove_cat_obj_btn_down_over.scaleY = -0.9989;
		cove_cove_cat_obj_btn_down_over.angle = -171.2508;
		cove_cove_cat_obj_btn_down_over.visible = false;

		// cove_cove_cat_obj_btn_down_over_up
		const cove_cove_cat_obj_btn_down_over_up = this.add.image(1016.6204, 236.1649, "cove", "Shape_292");
		cove_cove_cat_obj_btn_down_over_up.setOrigin(0, 0);
		cove_cove_cat_obj_btn_down_over_up.scaleX = 0.9989;
		cove_cove_cat_obj_btn_down_over_up.scaleY = -0.9989;
		cove_cove_cat_obj_btn_down_over_up.angle = -171.2508;

		// cove_306
		const cove_306 = this.add.image(1242.9704, 490.8591, "cove", "DefineSprite_306");
		cove_306.setOrigin(0, 0);

		// cove_310
		const cove_310 = this.add.image(1298.7369, 440.2513, "cove", "DefineSprite_310");
		cove_310.setOrigin(0, 0);

		// cove_308
		const cove_308 = this.add.image(1349.7402, 440.2513, "cove", "DefineSprite_308");
		cove_308.setOrigin(0, 0);
		cove_308.scaleX = 1.084;
		cove_308.scaleY = 1.0833;

		// cove_314
		const cove_314 = this.add.image(999.2, 446.1, "cove", "DefineSprite_314");
		cove_314.setOrigin(0, 0);

		// cove_312
		const cove_312 = this.add.image(1006.9, 468.7, "cove", "DefineSprite_312");
		cove_312.setOrigin(0, 0);

		// cove_444
		const cove_444 = this.add.sprite(270.5, 518.4856, "cove", "cove_444_idle_0001");
		cove_444.setOrigin(0, 0);

		// cove_446
		const cove_446 = this.add.image(1118.2, 514.5, "cove", "DefineSprite_446");
		cove_446.setOrigin(0, 0);
		cove_446.scaleX = 1.0382;
		cove_446.scaleY = 1.0579;

		// cove_314_2
		const cove_314_2 = this.add.image(1218.1, 509.7, "cove", "DefineSprite_314");
		cove_314_2.setOrigin(0, 0);

		// cove_446_2
		const cove_446_2 = this.add.image(1265.663, 549.5875, "cove", "DefineSprite_446");
		cove_446_2.setOrigin(0, 0);
		cove_446_2.scaleX = 1.0382;
		cove_446_2.scaleY = 1.0579;
		cove_446_2.angle = -15.2155;

		// cove_448
		const cove_448 = this.add.image(1418.5, 522.6, "cove", "DefineSprite_448");
		cove_448.setOrigin(0, 0);
		cove_448.scaleX = 1.0093;
		cove_448.scaleY = -1.0122;
		cove_448.angle = 180;

		// cove_451
		const cove_451 = this.add.image(1053.3544, 372.7179, "cove", "DefineSprite_451");
		cove_451.setOrigin(0, 0);
		cove_451.scaleX = 1.005;
		cove_451.scaleY = 1.0018;
		cove_451.angle = -1.5219;

		// cove_454
		const cove_454 = this.add.image(1049.0015, 445.3354, "cove", "DefineSprite_454");
		cove_454.setOrigin(0, 0);
		cove_454.scaleX = 1.0028;
		cove_454.scaleY = 1.0129;
		cove_454.angle = -3.6975;

		// cove_457
		const cove_457 = this.add.image(1038.4081, 488.446, "cove", "DefineSprite_457");
		cove_457.setOrigin(0, 0);
		cove_457.scaleX = 1.0059;
		cove_457.scaleY = 1.02;
		cove_457.angle = -5.9575;

		// cove_448_2
		const cove_448_2 = this.add.image(1083.5, 491.6, "cove", "DefineSprite_448");
		cove_448_2.setOrigin(0, 0);

		// cove_460
		const cove_460 = this.add.image(147.2181, 555.8282, "cove", "DefineSprite_460");
		cove_460.setOrigin(0, 0);
		cove_460.scaleX = 1.0054;
		cove_460.scaleY = -1.0061;
		cove_460.angle = -175.2912;

		// cove_465
		const cove_465 = this.add.image(353.3, 782.1, "cove", "DefineSprite_465");
		cove_465.setOrigin(0, 0);

		// cove_468
		const cove_468 = this.add.image(1367, 377, "cove", "DefineSprite_468");
		cove_468.setOrigin(0, 0);

		// cove_470
		const cove_470 = this.add.image(895.5481, 476.2043, "cove", "DefineSprite_470");
		cove_470.setOrigin(0, 0);
		cove_470.scaleX = 1.0243;
		cove_470.scaleY = 1.0127;
		cove_470.angle = 6.4429;

		// cove_472
		const cove_472 = this.add.image(35.8, 461.6, "cove", "DefineSprite_472");
		cove_472.setOrigin(0, 0);

		// cove_474
		const cove_474 = this.add.image(816.9, 89.4, "cove", "DefineSprite_474");
		cove_474.setOrigin(0, 0);

		// cove_476
		const cove_476 = this.add.image(785.2, 233.3, "cove", "DefineSprite_476");
		cove_476.setOrigin(0, 0);

		// cove_478
		const cove_478 = this.add.image(869.8, 104.7, "cove", "DefineSprite_478");
		cove_478.setOrigin(0, 0);

		// cove_481
		const cove_481 = this.add.image(417.9, 276.6, "cove", "DefineSprite_481");
		cove_481.setOrigin(0, 0);

		// cove_chair_front_483
		const cove_chair_front_483 = this.add.image(434.9567, 213.7631, "cove", "DefineSprite_483");
		cove_chair_front_483.setOrigin(0, 0);
		cove_chair_front_483.scaleX = 1.0086;
		cove_chair_front_483.scaleY = 1.0179;
		cove_chair_front_483.angle = -0.2282;

		// cove_binoculars_btn
		const cove_binoculars_btn = this.add.image(406.1111, 194.9489, "cove", "Shape_488");
		cove_binoculars_btn.setOrigin(0, 0);
		cove_binoculars_btn.angle = -7.223;
		cove_binoculars_btn.alpha = 0.001;

		// cove_binoculars_btn_down_over
		const cove_binoculars_btn_down_over = this.add.image(404.2737, 193.9722, "cove", "Shape_487");
		cove_binoculars_btn_down_over.setOrigin(0, 0);
		cove_binoculars_btn_down_over.angle = -7.223;
		cove_binoculars_btn_down_over.visible = false;

		// cove_binoculars_btn_down_over_up
		const cove_binoculars_btn_down_over_up = this.add.image(407.6271, 196.5712, "cove", "Shape_484");
		cove_binoculars_btn_down_over_up.setOrigin(0, 0);
		cove_binoculars_btn_down_over_up.angle = -7.223;

		// cove_binoculars_btn_down_over_up_2
		const cove_binoculars_btn_down_over_up_2 = this.add.image(409.3038, 197.8707, "cove", "Shape_485");
		cove_binoculars_btn_down_over_up_2.setOrigin(0, 0);
		cove_binoculars_btn_down_over_up_2.angle = -7.223;

		// cove_binoculars_btn_down_over_up_3
		const cove_binoculars_btn_down_over_up_3 = this.add.image(429.662, 200.2297, "cove", "Shape_485");
		cove_binoculars_btn_down_over_up_3.setOrigin(0, 0);
		cove_binoculars_btn_down_over_up_3.angle = -7.223;

		// cove_binoculars_btn_down_over_up_4
		const cove_binoculars_btn_down_over_up_4 = this.add.image(430.3928, 199.6331, "cove", "Shape_486");
		cove_binoculars_btn_down_over_up_4.setOrigin(0, 0);
		cove_binoculars_btn_down_over_up_4.angle = -7.223;

		// cove_surf_shack_493
		const cove_surf_shack_493 = this.add.image(1032, 276.6, "cove", "DefineSprite_493");
		cove_surf_shack_493.setOrigin(0, 0);

		// cove_surf_shack_495
		const cove_surf_shack_495 = this.add.image(1179.7984, 13.571, "cove", "DefineSprite_495");
		cove_surf_shack_495.setOrigin(0, 0);
		cove_surf_shack_495.scaleX = 20.2553;
		cove_surf_shack_495.scaleY = 19.2664;
		cove_surf_shack_495.angle = -62.2985;

		// cove_surf_shack_495_2
		const cove_surf_shack_495_2 = this.add.image(1176.5773, 42.5774, "cove", "DefineSprite_495");
		cove_surf_shack_495_2.setOrigin(0, 0);
		cove_surf_shack_495_2.scaleX = 20.2544;
		cove_surf_shack_495_2.scaleY = 19.2658;
		cove_surf_shack_495_2.angle = -86.2964;
		cove_surf_shack_495_2.setTint(0xb7b7b7);

		// cove_surf_shack_497
		const cove_surf_shack_497 = this.add.image(1129.9, 294, "cove", "DefineSprite_497");
		cove_surf_shack_497.setOrigin(0, 0);

		// cove_surf_shack_499
		const cove_surf_shack_499 = this.add.image(1145.3, 124.5, "cove", "DefineSprite_499");
		cove_surf_shack_499.setOrigin(0, 0);
		cove_surf_shack_499.scaleX = 0.9583;
		cove_surf_shack_499.scaleY = 0.9497;

		// cove_surf_shack_499_2
		const cove_surf_shack_499_2 = this.add.image(1184.5158, 127.7054, "cove", "DefineSprite_499");
		cove_surf_shack_499_2.setOrigin(0, 0);
		cove_surf_shack_499_2.scaleX = 0.8705;
		cove_surf_shack_499_2.scaleY = 0.9196;
		cove_surf_shack_499_2.setTint(0xb7b7b7);

		// cove_surf_shack_499_3
		const cove_surf_shack_499_3 = this.add.image(1395.0076, 146.8705, "cove", "DefineSprite_499");
		cove_surf_shack_499_3.setOrigin(0, 0);
		cove_surf_shack_499_3.scaleX = 1.0843;
		cove_surf_shack_499_3.scaleY = 1.0746;

		// cove_surf_shack_499_4
		const cove_surf_shack_499_4 = this.add.image(1434.1709, 149.0844, "cove", "DefineSprite_499");
		cove_surf_shack_499_4.setOrigin(0, 0);
		cove_surf_shack_499_4.scaleX = 0.9493;
		cove_surf_shack_499_4.scaleY = 1.0028;
		cove_surf_shack_499_4.setTint(0xb7b7b7);

		// cove_surf_shack_roof
		const cove_surf_shack_roof = this.add.image(1109.1, -4.4, "cove", "cove_surf_shack_roof_idle_0001");
		cove_surf_shack_roof.setOrigin(0, 0);

		// cove_surf_shack_522
		const cove_surf_shack_522 = this.add.image(1330.8265, 266.6236, "cove", "DefineSprite_522");
		cove_surf_shack_522.setOrigin(0, 0);
		cove_surf_shack_522.scaleX = 1.0561;
		cove_surf_shack_522.scaleY = 1.0573;
		cove_surf_shack_522.angle = 16.708;

		// cove_surf_shack_524
		const cove_surf_shack_524 = this.add.image(1196.0568, 269.8498, "cove", "DefineSprite_524");
		cove_surf_shack_524.setOrigin(0, 0);
		cove_surf_shack_524.scaleX = 1.0199;
		cove_surf_shack_524.scaleY = 1.0299;
		cove_surf_shack_524.angle = -9.7239;

		// cove_527
		const cove_527 = this.add.image(1117.3, 422.8, "cove", "DefineSprite_527");
		cove_527.setOrigin(0, 0);

		// cove_522
		const cove_522 = this.add.image(1184.1735, 397.7236, "cove", "DefineSprite_522");
		cove_522.setOrigin(0, 0);
		cove_522.scaleX = 1.0561;
		cove_522.scaleY = -1.0573;
		cove_522.angle = 163.292;

		// cove_533
		const cove_533 = this.add.image(1284.0638, 358.0154, "cove", "DefineSprite_533");
		cove_533.setOrigin(0, 0);
		cove_533.scaleX = 1.002;
		cove_533.scaleY = -1.0046;
		cove_533.angle = 178.3968;

		// cove_536
		const cove_536 = this.add.image(1065.8, 629.7, "cove", "DefineSprite_536");
		cove_536.setOrigin(0, 0);

		// cove_538
		const cove_538 = this.add.image(697.2, 652, "cove", "DefineSprite_538");
		cove_538.setOrigin(0, 0);

		// cove_540
		const cove_540 = this.add.image(582.2, 673.9, "cove", "DefineSprite_540");
		cove_540.setOrigin(0, 0);

		// cove_542
		const cove_542 = this.add.image(514.7, 695.9, "cove", "DefineSprite_542");
		cove_542.setOrigin(0, 0);

		// cove_544
		const cove_544 = this.add.image(484.7, 718, "cove", "DefineSprite_544");
		cove_544.setOrigin(0, 0);

		// cove_546
		const cove_546 = this.add.image(477, 739.9, "cove", "DefineSprite_546");
		cove_546.setOrigin(0, 0);

		// cove_548
		const cove_548 = this.add.image(476.7, 762, "cove", "DefineSprite_548");
		cove_548.setOrigin(0, 0);

		// cove_550
		const cove_550 = this.add.image(478.5, 784, "cove", "DefineSprite_550");
		cove_550.setOrigin(0, 0);

		// cove_552
		const cove_552 = this.add.image(587.2, 806, "cove", "DefineSprite_552");
		cove_552.setOrigin(0, 0);

		// cove_554
		const cove_554 = this.add.image(633.9, 828, "cove", "DefineSprite_554");
		cove_554.setOrigin(0, 0);

		// cove_556
		const cove_556 = this.add.image(652, 850, "cove", "DefineSprite_556");
		cove_556.setOrigin(0, 0);

		// cove_558
		const cove_558 = this.add.image(538.9, 872, "cove", "DefineSprite_558");
		cove_558.setOrigin(0, 0);

		// cove_560
		const cove_560 = this.add.image(652, 894, "cove", "DefineSprite_560");
		cove_560.setOrigin(0, 0);

		// cove_562
		const cove_562 = this.add.image(655.7, 916, "cove", "DefineSprite_562");
		cove_562.setOrigin(0, 0);

		// cove_foreground
		const cove_foreground = this.add.image(657.6, 938, "cove", "DefineSprite_564");
		cove_foreground.setOrigin(0, 0);

		// cove_waves_btn
		const cove_waves_btn = this.add.zone(1194.15, 661.75, 308.3, 224.1);

		// cove_waves_btn_down_over
		const cove_waves_btn_down_over = this.add.image(1131.5, 547.4, "cove", "Shape_571");
		cove_waves_btn_down_over.setOrigin(0, 0);
		cove_waves_btn_down_over.visible = false;

		// cove_waves_btn_down_over_up
		const cove_waves_btn_down_over_up = this.add.image(1133.8, 549.7, "cove", "DefineSprite_570");
		cove_waves_btn_down_over_up.setOrigin(0, 0);

		// cove_ocean_water
		const cove_ocean_water = this.add.image(476.3, 631.2, "cove", "DefineSprite_577");
		cove_ocean_water.setOrigin(0, 0);
		cove_ocean_water.visible = false;

		// cove_foreground_580
		const cove_foreground_580 = this.add.image(-82.8, 731.4, "cove", "DefineSprite_580");
		cove_foreground_580.setOrigin(0, 0);

		// cove_foreground_588
		const cove_foreground_588 = this.add.image(1182, 787.6, "cove", "DefineSprite_588");
		cove_foreground_588.setOrigin(0, 0);

		// cove_cove_cat_btn
		const cove_cove_cat_btn = this.add.zone(1440.35, 890.5, 125.3, 107.8);

		// cove_cove_cat_btn_up
		const cove_cove_cat_btn_up = this.add.image(1383, 842.2, "cove", "Shape_590");
		cove_cove_cat_btn_up.setOrigin(0, 0);

		// cove_cove_cat_btn_down_over
		const cove_cove_cat_btn_down_over = this.add.image(1377.7, 837.7, "cove", "Shape_591");
		cove_cove_cat_btn_down_over.setOrigin(0, 0);
		cove_cove_cat_btn_down_over.visible = false;

		// cove_interface_594
		const cove_interface_594 = this.add.image(239, -81, "cove", "Shape_594");
		cove_interface_594.setOrigin(0, 0);

		// cove_forest
		const cove_forest = this.add.image(195.3, 235.8, "cove", "DefineSprite_597");
		cove_forest.setOrigin(0, 0);
		cove_forest.visible = false;

		// cove_waves
		const cove_waves = this.add.image(1134.9, 566.3, "cove", "DefineSprite_599");
		cove_waves.setOrigin(0, 0);
		cove_waves.visible = false;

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

		cove_444.play("cove_444_idle_play");
		// Creating animations ends here

		// cove_walking_trigger
		const cove_walking_trigger = this.physics.add.sprite(760, 480, "cove_walking_trigger");
		cove_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "cove_walking_trigger");
		// cove_waves_game_trigger
		const cove_waves_game_trigger = this.add.rectangle(1239.9, 666.9, 210, 201.2);
		cove_waves_game_trigger.alpha = 0.001;
		cove_waves_game_trigger.isFilled = true;
		this.physics.add.existing(cove_waves_game_trigger);

		this.triggers.push([cove_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// cove_forest_exit
		const cove_forest_exit = this.physics.add.sprite(195.3, 235.8, "cove", "DefineSprite_597");
		cove_forest_exit.setOrigin(0, 0);
		cove_forest_exit.alpha = 0.001;
		this.triggers.push([cove_forest_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST);
		}]);

		this.triggers.push([cove_waves_game_trigger, () => {
			onGameTrigger(this, "cove_waves_game_trigger");
		}]);

		// TODO: waves_mc doesn't go anywhere yet

		// Setting all interactives sprites starts here
		cove_cove_cat_obj_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cove_binoculars_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cove_waves_btn.setInteractive({ useHandCursor: true });
		cove_cove_cat_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, cove_waves_btn, "waves_hint", 1235.4, 611.8);

		cove_cove_cat_obj_btn.on("pointerover", () => {
			cove_cove_cat_obj_btn_up.visible = false;
			cove_cove_cat_obj_btn_down_over.visible = true;
			cove_cove_cat_obj_btn_down_over.play("cove_cove_cat_obj_btn_down_over_animation_play");
		});

		cove_cove_cat_obj_btn.on("pointerout", () => {
			cove_cove_cat_obj_btn_up.visible = true;
			cove_cove_cat_obj_btn_down_over.visible = false;
			cove_cove_cat_obj_btn_down_over.stop();
		});

		cove_binoculars_btn.on("pointerover", () => {
			cove_binoculars_btn_down_over.visible = true;
		});

		cove_binoculars_btn.on("pointerout", () => {
			cove_binoculars_btn_down_over.visible = false;
		});

		cove_binoculars_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_BINOCULARS);
		});

		cove_waves_btn.on("pointerover", () => {
			cove_waves_btn_down_over.visible = true;
		});

		cove_waves_btn.on("pointerout", () => {
			cove_waves_btn_down_over.visible = false;
		});

		cove_cove_cat_btn.on("pointerover", () => {
			cove_cove_cat_btn_up.visible = false;
			cove_cove_cat_btn_down_over.visible = true;
		});

		cove_cove_cat_btn.on("pointerout", () => {
			cove_cove_cat_btn_up.visible = true;
			cove_cove_cat_btn_down_over.visible = false;
		});

		cove_cove_cat_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COVE);
		});

		cove_cove_cat_obj_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COVE);
		});
		// All interactive events end here

		this.audioManager.play(COVE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
