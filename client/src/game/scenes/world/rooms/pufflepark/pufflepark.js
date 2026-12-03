import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PUFFLE_PARK_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"pufflepark_slideCatPuffle.mp3",
	"pufflepark_slideDogPuffle.mp3",
	"pufflepark_slideGeneric01.mp3",
	"pufflepark_slideGeneric02.mp3",
	"pufflepark_snoringLoopSFX.mp3",
	"pufflepark_sound_356.mp3",
	"pufflepark_sound_371.mp3",
	"pufflepark_sound_372.mp3",
	"pufflepark_ziplineCatPuffle.mp3",
	"pufflepark_ziplineDogPuffle.mp3",
	"pufflepark_ziplineGeneric01.mp3",
	"pufflepark_ziplineGeneric02.mp3"
];

export class PuffleParkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_PARK);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pufflepark",
			paths: ["assets/world/rooms/pufflepark/pufflepark-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "puffle_park_walking_trigger",
			"paths": ["assets/world/rooms/pufflepark/puffle_park_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflepark/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_PARK_ROOM_MUSIC,
			"paths": [`assets/world/rooms/plaza/${PUFFLE_PARK_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pufflepark_weather_effects
		const pufflepark_weather_effects = this.add.image(-1520, -160, "pufflepark", "DefineSprite_258");
		pufflepark_weather_effects.setOrigin(0, 0);

		// pufflepark_background_cache_as_bitmap01
		const pufflepark_background_cache_as_bitmap01 = this.add.image(-136, -42, "pufflepark", "DefineSprite_288");
		pufflepark_background_cache_as_bitmap01.setOrigin(0, 0);

		// pufflepark_background_290
		const pufflepark_background_290 = this.add.image(1283.8, 667.2, "pufflepark", "DefineSprite_290");
		pufflepark_background_290.setOrigin(0, 0);

		// pufflepark_gate
		const pufflepark_gate = this.add.sprite(543.4, -483.6, "pufflepark", "DefineSprite_310/DefineSprite_310_0001");
		pufflepark_gate.setOrigin(0, 0);

		// pufflepark_puffle_otrough
		const pufflepark_puffle_otrough = this.add.sprite(299, -288.7, "pufflepark", "DefineSprite_319/DefineSprite_319_0001");
		pufflepark_puffle_otrough.setOrigin(0, 0);

		// pufflepark_petshop_cache_as_bitmap
		const pufflepark_petshop_cache_as_bitmap = this.add.image(-136, -42, "pufflepark", "DefineSprite_326");
		pufflepark_petshop_cache_as_bitmap.setOrigin(0, 0);

		// pufflepark_door_btn
		const pufflepark_door_btn = this.add.image(90.9, 123.9, "pufflepark", "Shape_329");
		pufflepark_door_btn.setOrigin(0, 0);
		pufflepark_door_btn.alpha = 0.001;

		// pufflepark_door_btn_up
		const pufflepark_door_btn_up = this.add.image(89.3, 122.4, "pufflepark", "Shape_327");
		pufflepark_door_btn_up.setOrigin(0, 0);

		// pufflepark_door_btn_down_over
		const pufflepark_door_btn_down_over = this.add.image(89.3, 122.4, "pufflepark", "Shape_328");
		pufflepark_door_btn_down_over.setOrigin(0, 0);
		pufflepark_door_btn_down_over.visible = false;

		// pufflepark_petshop_right_side_cache_as_bitmap
		const pufflepark_petshop_right_side_cache_as_bitmap = this.add.image(-168.9, 68.8, "pufflepark", "DefineSprite_337");
		pufflepark_petshop_right_side_cache_as_bitmap.setOrigin(0, 0);

		// pufflepark_slide_snow_puff
		const pufflepark_slide_snow_puff = this.add.sprite(-381.8207, 851.177, "pufflepark", "DefineSprite_352/DefineSprite_352_0001");
		pufflepark_slide_snow_puff.setOrigin(0, 0);

		// pufflepark_food_bowl02
		const pufflepark_food_bowl02 = this.add.image(122.6, -312.1, "pufflepark", "pufflepark_food_bowl02_idle_0001");
		pufflepark_food_bowl02.setOrigin(0, 0);

		// pufflepark_food_bowl01
		const pufflepark_food_bowl01 = this.add.image(15.2, -296.9, "pufflepark", "pufflepark_food_bowl01_idle_0001");
		pufflepark_food_bowl01.setOrigin(0, 0);

		// pufflepark_puffle_tree_back
		const pufflepark_puffle_tree_back = this.add.sprite(1038.2, 193.7, "pufflepark", "DefineSprite_377/DefineSprite_377_0001");
		pufflepark_puffle_tree_back.setOrigin(0, 0);

		// pufflepark_379
		const pufflepark_379 = this.add.image(820.7, 202.5, "pufflepark", "DefineSprite_379");
		pufflepark_379.setOrigin(0, 0);

		// pufflepark_381
		const pufflepark_381 = this.add.image(833.8, 337, "pufflepark", "DefineSprite_381");
		pufflepark_381.setOrigin(0, 0);

		// pufflepark_385
		const pufflepark_385 = this.add.image(716.7, 328.1, "pufflepark", "DefineSprite_385");
		pufflepark_385.setOrigin(0, 0);

		// pufflepark_387
		const pufflepark_387 = this.add.image(718, 397.4, "pufflepark", "DefineSprite_387");
		pufflepark_387.setOrigin(0, 0);

		// pufflepark_389
		const pufflepark_389 = this.add.image(925.6, 408.8, "pufflepark", "DefineSprite_389");
		pufflepark_389.setOrigin(0, 0);

		// pufflepark_puffle_toy_comp
		const pufflepark_puffle_toy_comp = this.add.sprite(1039.2, 143.8, "pufflepark", "DefineSprite_398/DefineSprite_398_0001");
		pufflepark_puffle_toy_comp.setOrigin(0, 0);

		// pufflepark_puffle_tree_front_400
		const pufflepark_puffle_tree_front_400 = this.add.image(1269, 476.3, "pufflepark", "DefineSprite_400");
		pufflepark_puffle_tree_front_400.setOrigin(0, 0);

		// pufflepark_resting_tree
		const pufflepark_resting_tree = this.add.sprite(995.2, 205, "pufflepark", "DefineSprite_405/DefineSprite_405_0001");
		pufflepark_resting_tree.setOrigin(0, 0);

		// pufflepark_play_sign_comp
		const pufflepark_play_sign_comp = this.add.image(1220.7, 556, "pufflepark", "pufflepark_play_sign_comp_idle_0001");
		pufflepark_play_sign_comp.setOrigin(0, 0);

		// pufflepark_play_sign_comp_2
		const pufflepark_play_sign_comp_2 = this.add.sprite(1204.4, 477.4, "pufflepark", "pufflepark_play_sign_comp_2_idle_0001");
		pufflepark_play_sign_comp_2.setOrigin(0, 0);

		// pufflepark_puffle_tree_front_419
		const pufflepark_puffle_tree_front_419 = this.add.image(948.2, 553.7, "pufflepark", "DefineSprite_419");
		pufflepark_puffle_tree_front_419.setOrigin(0, 0);

		// pufflepark_pole
		const pufflepark_pole = this.add.sprite(1203.2, 173.2, "pufflepark", "DefineSprite_424/DefineSprite_424_0001");
		pufflepark_pole.setOrigin(0, 0);

		// pufflepark_427
		const pufflepark_427 = this.add.image(1071.6, 608.4, "pufflepark", "DefineSprite_427");
		pufflepark_427.setOrigin(0, 0);

		// pufflepark_tire_swing
		const pufflepark_tire_swing = this.add.sprite(1274.1, 222, "pufflepark", "DefineSprite_433/DefineSprite_433_0001");
		pufflepark_tire_swing.setOrigin(0, 0);

		// pufflepark_zip_seat_animation
		const pufflepark_zip_seat_animation = this.add.sprite(363.3, -129, "pufflepark", "DefineSprite_440/DefineSprite_440_0001");
		pufflepark_zip_seat_animation.setOrigin(0, 0);
		pufflepark_zip_seat_animation.visible = false;

		// pufflepark_442
		const pufflepark_442 = this.add.image(382.8, 308.2, "pufflepark", "DefineSprite_442");
		pufflepark_442.setOrigin(0, 0);

		// pufflepark_hydrant
		const pufflepark_hydrant = this.add.sprite(581.1, -313.4, "pufflepark", "DefineSprite_447/DefineSprite_447_0001");
		pufflepark_hydrant.setOrigin(0, 0);

		// pufflepark_zipline_comp
		const pufflepark_zipline_comp = this.add.sprite(505.7052, 318.5754, "pufflepark", "pufflepark_zipline_comp_idle_0001");
		pufflepark_zipline_comp.setOrigin(0, 0);

		// pufflepark_zipline_comp_2
		const pufflepark_zipline_comp_2 = this.add.sprite(420.6654, 330.1754, "pufflepark", "pufflepark_zipline_comp_2_idle_0001");
		pufflepark_zipline_comp_2.setOrigin(0, 0);

		// pufflepark_zipline_comp_3
		const pufflepark_zipline_comp_3 = this.add.image(455.6, 329.4, "pufflepark", "pufflepark_zipline_comp_3_idle_0001");
		pufflepark_zipline_comp_3.setOrigin(0, 0);

		// pufflepark_zipline_comp_4
		const pufflepark_zipline_comp_4 = this.add.sprite(511.9402, 309.4805, "pufflepark", "pufflepark_zipline_comp_4_idle_0001");
		pufflepark_zipline_comp_4.setOrigin(0, 0);

		// pufflepark_zipline_comp_5
		const pufflepark_zipline_comp_5 = this.add.sprite(433.3004, 321.9805, "pufflepark", "pufflepark_zipline_comp_5_idle_0001");
		pufflepark_zipline_comp_5.setOrigin(0, 0);

		// pufflepark_zipline_comp_6
		const pufflepark_zipline_comp_6 = this.add.image(819.1, 645.6, "pufflepark", "pufflepark_zipline_comp_6_idle_0001");
		pufflepark_zipline_comp_6.setOrigin(0, 0);

		// pufflepark_slide_side_post
		const pufflepark_slide_side_post = this.add.sprite(-644.7, 469.1, "pufflepark", "DefineSprite_484/DefineSprite_484_0001");
		pufflepark_slide_side_post.setOrigin(0, 0);

		// pufflepark_slide_comp_486
		const pufflepark_slide_comp_486 = this.add.image(336.5, 716.2, "pufflepark", "DefineSprite_486");
		pufflepark_slide_comp_486.setOrigin(0, 0);

		// pufflepark_slide
		const pufflepark_slide = this.add.sprite(-763.5, 473.6, "pufflepark", "DefineSprite_491/DefineSprite_491_0001");
		pufflepark_slide.setOrigin(0, 0);

		// pufflepark_slide_comp_493
		const pufflepark_slide_comp_493 = this.add.image(165.6, 743.7, "pufflepark", "DefineSprite_493");
		pufflepark_slide_comp_493.setOrigin(0, 0);

		// pufflepark_496
		const pufflepark_496 = this.add.image(18.1, 515.8, "pufflepark", "DefineSprite_496");
		pufflepark_496.setOrigin(0, 0);

		// pufflepark_498
		const pufflepark_498 = this.add.image(-160.1, 475.5, "pufflepark", "DefineSprite_498");
		pufflepark_498.setOrigin(0, 0);

		// pufflepark_500
		const pufflepark_500 = this.add.image(-15.3, 654.5, "pufflepark", "DefineSprite_500");
		pufflepark_500.setOrigin(0, 0);

		// pufflepark_502
		const pufflepark_502 = this.add.image(1091, 756.7, "pufflepark", "DefineSprite_502");
		pufflepark_502.setOrigin(0, 0);

		// pufflepark_504
		const pufflepark_504 = this.add.image(1465.2, 604.5, "pufflepark", "DefineSprite_504");
		pufflepark_504.setOrigin(0, 0);

		// pufflepark_puffle_roundup_post
		const pufflepark_puffle_roundup_post = this.add.sprite(1486, 613.5, "pufflepark", "DefineSprite_509/DefineSprite_509_0001");
		pufflepark_puffle_roundup_post.setOrigin(0, 0);

		// pufflepark_511
		const pufflepark_511 = this.add.image(897.7, 470.1, "pufflepark", "DefineSprite_511");
		pufflepark_511.setOrigin(0, 0);

		// pufflepark_hydrant_water_animation
		const pufflepark_hydrant_water_animation = this.add.image(601, -196.8, "pufflepark", "pufflepark_hydrant_water_animation_idle_0001");
		pufflepark_hydrant_water_animation.setOrigin(0, 0);

		// pufflepark_foreground_cache_as_bitmap
		const pufflepark_foreground_cache_as_bitmap = this.add.image(-174.8, 688.7, "pufflepark", "DefineSprite_554");
		pufflepark_foreground_cache_as_bitmap.setOrigin(0, 0);

		// pufflepark_puffle_roundup_sign
		const pufflepark_puffle_roundup_sign = this.add.sprite(1250.5, 598.1, "pufflepark", "DefineSprite_565/DefineSprite_565_0001");
		pufflepark_puffle_roundup_sign.setOrigin(0, 0);

		// pufflepark_block
		const pufflepark_block = this.add.image(0, 0, "pufflepark", "DefineSprite_569");
		pufflepark_block.setOrigin(0, 0);
		pufflepark_block.visible = false;

		// pufflepark_pet_shop_trigger
		const pufflepark_pet_shop_trigger = this.add.image(46.2, 310.4, "pufflepark", "DefineSprite_571");
		pufflepark_pet_shop_trigger.setOrigin(0, 0);
		pufflepark_pet_shop_trigger.visible = false;

		// pufflepark_slide_trigger
		const pufflepark_slide_trigger = this.add.image(27.2, 467.2, "pufflepark", "DefineSprite_573");
		pufflepark_slide_trigger.setOrigin(0, 0);
		pufflepark_slide_trigger.visible = false;

		// pufflepark_zipline_trigger
		const pufflepark_zipline_trigger = this.add.image(412.8, 403.2, "pufflepark", "DefineSprite_575");
		pufflepark_zipline_trigger.setOrigin(0, 0);
		pufflepark_zipline_trigger.visible = false;

		// pufflepark_tire_swing_trigger
		const pufflepark_tire_swing_trigger = this.add.image(1118.4, 581.1, "pufflepark", "DefineSprite_577");
		pufflepark_tire_swing_trigger.setOrigin(0, 0);
		pufflepark_tire_swing_trigger.visible = false;

		// pufflepark_puffle_roundup_trigger
		const pufflepark_puffle_roundup_trigger = this.add.image(1310.4, 755.2, "pufflepark", "DefineSprite_579");
		pufflepark_puffle_roundup_trigger.setOrigin(0, 0);
		pufflepark_puffle_roundup_trigger.visible = false;

		// pufflepark_plaza_trigger
		const pufflepark_plaza_trigger = this.add.image(571.2, 203.2, "pufflepark", "DefineSprite_581");
		pufflepark_plaza_trigger.setOrigin(0, 0);
		pufflepark_plaza_trigger.visible = false;

		// pufflepark_feed_puffle02_trigger
		const pufflepark_feed_puffle02_trigger = this.add.image(416.4, 255.9, "pufflepark", "DefineSprite_583");
		pufflepark_feed_puffle02_trigger.setOrigin(0, 0);
		pufflepark_feed_puffle02_trigger.visible = false;

		// pufflepark_feed_puffle01_trigger
		const pufflepark_feed_puffle01_trigger = this.add.image(302, 271.5, "pufflepark", "DefineSprite_583");
		pufflepark_feed_puffle01_trigger.setOrigin(0, 0);
		pufflepark_feed_puffle01_trigger.visible = false;

		// pufflepark_puffle_rest_trigger
		const pufflepark_puffle_rest_trigger = this.add.image(1035.8, 484.5, "pufflepark", "DefineSprite_584");
		pufflepark_puffle_rest_trigger.setOrigin(0, 0);
		pufflepark_puffle_rest_trigger.visible = false;

		// pufflepark_hydrant_trigger
		const pufflepark_hydrant_trigger = this.add.image(588.1, 323.7, "pufflepark", "DefineSprite_586");
		pufflepark_hydrant_trigger.setOrigin(0, 0);
		pufflepark_hydrant_trigger.visible = false;

		// pufflepark_puffle_toy_trigger
		const pufflepark_puffle_toy_trigger = this.add.image(1053.2, 273, "pufflepark", "DefineSprite_587");
		pufflepark_puffle_toy_trigger.setOrigin(0, 0);
		pufflepark_puffle_toy_trigger.visible = false;

		// pufflepark_gate_nav_btn
		const pufflepark_gate_nav_btn = this.add.image(540.6, 15.1, "pufflepark", "Shape_589");
		pufflepark_gate_nav_btn.setOrigin(0, 0);
		pufflepark_gate_nav_btn.alpha = 0.001;

		// pufflepark_puffle_ostation02_nav_btn
		const pufflepark_puffle_ostation02_nav_btn = this.add.image(414.3, 121.1, "pufflepark", "Shape_591");
		pufflepark_puffle_ostation02_nav_btn.setOrigin(0, 0);
		pufflepark_puffle_ostation02_nav_btn.alpha = 0.001;

		// pufflepark_puffle_ostation01_nav_btn
		const pufflepark_puffle_ostation01_nav_btn = this.add.image(295.9, 121.7, "pufflepark", "Shape_593");
		pufflepark_puffle_ostation01_nav_btn.setOrigin(0, 0);
		pufflepark_puffle_ostation01_nav_btn.alpha = 0.001;

		// pufflepark_slide_nav_btn
		const pufflepark_slide_nav_btn = this.add.image(26.4, 407.6, "pufflepark", "Shape_595");
		pufflepark_slide_nav_btn.setOrigin(0, 0);
		pufflepark_slide_nav_btn.alpha = 0.001;

		// pufflepark_zipline_nav_btn
		const pufflepark_zipline_nav_btn = this.add.image(412.8, 325, "pufflepark", "Shape_597");
		pufflepark_zipline_nav_btn.setOrigin(0, 0);
		pufflepark_zipline_nav_btn.alpha = 0.001;

		// pufflepark_hydrant_nav_btn
		const pufflepark_hydrant_nav_btn = this.add.image(584.6, 288, "pufflepark", "Shape_599");
		pufflepark_hydrant_nav_btn.setOrigin(0, 0);
		pufflepark_hydrant_nav_btn.alpha = 0.001;

		// pufflepark_puffle_toy_nav_btn
		const pufflepark_puffle_toy_nav_btn = this.add.image(1050.1, 153.9, "pufflepark", "Shape_601");
		pufflepark_puffle_toy_nav_btn.setOrigin(0, 0);
		pufflepark_puffle_toy_nav_btn.alpha = 0.001;

		// pufflepark_inside_tree_nav_btn
		const pufflepark_inside_tree_nav_btn = this.add.image(1035.8, 406, "pufflepark", "Shape_603");
		pufflepark_inside_tree_nav_btn.setOrigin(0, 0);
		pufflepark_inside_tree_nav_btn.alpha = 0.001;

		// pufflepark_tire_swing_nav_btn
		const pufflepark_tire_swing_nav_btn = this.add.image(1118.4, 485.5, "pufflepark", "Shape_605");
		pufflepark_tire_swing_nav_btn.setOrigin(0, 0);
		pufflepark_tire_swing_nav_btn.alpha = 0.001;

		// pufflepark_puffle_roundup_nav_btn
		const pufflepark_puffle_roundup_nav_btn = this.add.image(1296.1, 616.7, "pufflepark", "Shape_607");
		pufflepark_puffle_roundup_nav_btn.setOrigin(0, 0);
		pufflepark_puffle_roundup_nav_btn.alpha = 0.001;

		// pufflepark_interface
		const pufflepark_interface = this.add.image(239, -81, "pufflepark", "DefineSprite_610");
		pufflepark_interface.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_play_sign_comp_2_idle",
			"phaserAnimationKey": "pufflepark_play_sign_comp_2_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_play_sign_comp_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_play_sign_comp_2_tire_swing_nav_btn_over",
			"phaserAnimationKey": "pufflepark_play_sign_comp_2_tire_swing_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_play_sign_comp_2_tire_swing_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_2_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_2_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_2_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_2_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_2_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_4_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_4_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_4_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_4_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_4_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_5_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_5_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_5_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_5_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_5_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		// Creating animations ends here

		// puffle_park_walking_trigger_png
		const puffle_park_walking_trigger_png = this.physics.add.sprite(753, 486, "puffle_park_walking_trigger");
		puffle_park_walking_trigger_png.alpha = 0.001;
		puffle_park_walking_trigger_png.alphaTopLeft = 0.001;
		puffle_park_walking_trigger_png.alphaTopRight = 0.001;
		puffle_park_walking_trigger_png.alphaBottomLeft = 0.001;
		puffle_park_walking_trigger_png.alphaBottomRight = 0.001;
		puffle_park_walking_trigger_png.body.setSize(1520, 960, false);

		// puffle_park_plaza_trigger_png
		const puffle_park_plaza_trigger_png = this.physics.add.sprite(670, 260, "pufflepark", "Trigger_puffle_park_plaza_trigger");
		puffle_park_plaza_trigger_png.scaleX = 0.7933904723942838;
		puffle_park_plaza_trigger_png.alpha = 0.001;
		puffle_park_plaza_trigger_png.alphaTopLeft = 0.001;
		puffle_park_plaza_trigger_png.alphaTopRight = 0.001;
		puffle_park_plaza_trigger_png.alphaBottomLeft = 0.001;
		puffle_park_plaza_trigger_png.alphaBottomRight = 0.001;
		puffle_park_plaza_trigger_png.body.setSize(200, 80, false);

		// puffle_park_pet_shop_trigger_png
		const puffle_park_pet_shop_trigger_png = this.physics.add.sprite(146, 359, "pufflepark", "Trigger_puffle_park_pet_shop_trigger");
		puffle_park_pet_shop_trigger_png.scaleX = 0.5919007277864188;
		puffle_park_pet_shop_trigger_png.scaleY = 0.5949649117470701;
		puffle_park_pet_shop_trigger_png.alpha = 0.001;
		puffle_park_pet_shop_trigger_png.alphaTopLeft = 0.001;
		puffle_park_pet_shop_trigger_png.alphaTopRight = 0.001;
		puffle_park_pet_shop_trigger_png.alphaBottomLeft = 0.001;
		puffle_park_pet_shop_trigger_png.alphaBottomRight = 0.001;
		puffle_park_pet_shop_trigger_png.body.setSize(211, 133, false);

		this.collisionMap = this.createCollisionMap(this, 753, 486, "puffle_park_walking_trigger");

		// pufflepark_puffle_roundup_game_trigger
		const pufflepark_puffle_roundup_game_trigger = this.add.rectangle(1410.4, 848.8, 200, 187.2);
		pufflepark_puffle_roundup_game_trigger.alpha = 0.001;
		pufflepark_puffle_roundup_game_trigger.isFilled = true;
		this.physics.add.existing(pufflepark_puffle_roundup_game_trigger);

		// Setting triggers starts here
		this.triggers.push([puffle_park_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([puffle_park_plaza_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([puffle_park_pet_shop_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP);
		}]);
		this.triggers.push([pufflepark_puffle_roundup_game_trigger, () => {
			onGameTrigger(this, "pufflepark_puffle_roundup_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflepark_door_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_gate_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_puffle_ostation02_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_puffle_ostation01_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_slide_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_zipline_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_hydrant_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_puffle_toy_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_inside_tree_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_tire_swing_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflepark_puffle_roundup_nav_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, pufflepark_puffle_roundup_nav_btn, "roundup_hint", 1283.9, 724.3);

		pufflepark_door_btn.on("pointerover", () => {
			pufflepark_door_btn_up.visible = false;
			pufflepark_door_btn_down_over.visible = true;
		});

		pufflepark_door_btn.on("pointerout", () => {
			pufflepark_door_btn_up.visible = true;
			pufflepark_door_btn_down_over.visible = false;
		});

		pufflepark_puffle_ostation01_nav_btn.on("pointerover", () => {
			pufflepark_puffle_otrough.setFrame("DefineSprite_319/DefineSprite_319_0002");
		});

		pufflepark_puffle_ostation01_nav_btn.on("pointerout", () => {
			pufflepark_puffle_otrough.setFrame("DefineSprite_319/DefineSprite_319_0001");
		});

		pufflepark_puffle_ostation02_nav_btn.on("pointerover", () => {
			pufflepark_puffle_otrough.setFrame("DefineSprite_319/DefineSprite_319_0002");
		});

		pufflepark_puffle_ostation02_nav_btn.on("pointerout", () => {
			pufflepark_puffle_otrough.setFrame("DefineSprite_319/DefineSprite_319_0001");
		});

		pufflepark_tire_swing_nav_btn.on("pointerover", () => {
			pufflepark_tire_swing.setFrame("DefineSprite_433/DefineSprite_433_0002");
			pufflepark_play_sign_comp_2.play("pufflepark_play_sign_comp_2_tire_swing_nav_btn_over_play");
		});

		pufflepark_tire_swing_nav_btn.on("pointerout", () => {
			pufflepark_tire_swing.setFrame("DefineSprite_433/DefineSprite_433_0001");
			pufflepark_play_sign_comp_2.play({ key: "pufflepark_play_sign_comp_2_idle_play", startFrame: 0 });
		});

		pufflepark_inside_tree_nav_btn.on("pointerover", () => {
			pufflepark_resting_tree.setFrame("DefineSprite_405/DefineSprite_405_0002");
			pufflepark_pole.setFrame("DefineSprite_424/DefineSprite_424_0002");
			pufflepark_puffle_tree_back.setFrame("DefineSprite_377/DefineSprite_377_0002");
			pufflepark_puffle_toy_comp.setFrame("DefineSprite_398/DefineSprite_398_0003");
			pufflepark_tire_swing.setFrame("DefineSprite_433/DefineSprite_433_0003");
		});

		pufflepark_inside_tree_nav_btn.on("pointerout", () => {
			pufflepark_resting_tree.setFrame("DefineSprite_405/DefineSprite_405_0001");
			pufflepark_pole.setFrame("DefineSprite_424/DefineSprite_424_0001");
			pufflepark_puffle_tree_back.setFrame("DefineSprite_377/DefineSprite_377_0001");
			pufflepark_puffle_toy_comp.setFrame("DefineSprite_398/DefineSprite_398_0001");
			pufflepark_tire_swing.setFrame("DefineSprite_433/DefineSprite_433_0001");
		});

		pufflepark_puffle_toy_nav_btn.on("pointerover", () => {
			pufflepark_puffle_toy_comp.setFrame("DefineSprite_398/DefineSprite_398_0002");
		});

		pufflepark_puffle_toy_nav_btn.on("pointerout", () => {
			pufflepark_puffle_toy_comp.setFrame("DefineSprite_398/DefineSprite_398_0001");
		});

		pufflepark_slide_nav_btn.on("pointerover", () => {
			pufflepark_slide.setFrame("DefineSprite_491/DefineSprite_491_0002");
			pufflepark_slide_side_post.setFrame("DefineSprite_484/DefineSprite_484_0002");
		});

		pufflepark_slide_nav_btn.on("pointerout", () => {
			pufflepark_slide.setFrame("DefineSprite_491/DefineSprite_491_0001");
			pufflepark_slide_side_post.setFrame("DefineSprite_484/DefineSprite_484_0001");
		});

		pufflepark_hydrant_nav_btn.on("pointerover", () => {
			pufflepark_hydrant.setFrame("DefineSprite_447/DefineSprite_447_0002");
		});

		pufflepark_hydrant_nav_btn.on("pointerout", () => {
			pufflepark_hydrant.setFrame("DefineSprite_447/DefineSprite_447_0001");
		});

		pufflepark_gate_nav_btn.on("pointerover", () => {
			pufflepark_gate.setFrame("DefineSprite_310/DefineSprite_310_0002");
		});

		pufflepark_gate_nav_btn.on("pointerout", () => {
			pufflepark_gate.setFrame("DefineSprite_310/DefineSprite_310_0001");
		});

		pufflepark_puffle_roundup_nav_btn.on("pointerover", () => {
			pufflepark_puffle_roundup_sign.setFrame("DefineSprite_565/DefineSprite_565_0002");
			pufflepark_puffle_roundup_post.setFrame("DefineSprite_509/DefineSprite_509_0002");
		});

		pufflepark_puffle_roundup_nav_btn.on("pointerout", () => {
			pufflepark_puffle_roundup_sign.setFrame("DefineSprite_565/DefineSprite_565_0001");
			pufflepark_puffle_roundup_post.setFrame("DefineSprite_509/DefineSprite_509_0001");
		});

		pufflepark_zipline_nav_btn.on("pointerover", () => {
			pufflepark_zipline_comp.play("pufflepark_zipline_comp_zipline_nav_btn_over_play");
			pufflepark_zipline_comp_2.play("pufflepark_zipline_comp_2_zipline_nav_btn_over_play");
			pufflepark_zipline_comp_4.play("pufflepark_zipline_comp_4_zipline_nav_btn_over_play");
			pufflepark_zipline_comp_5.play("pufflepark_zipline_comp_5_zipline_nav_btn_over_play");
		});

		pufflepark_zipline_nav_btn.on("pointerout", () => {
			pufflepark_zipline_comp.play({ key: "pufflepark_zipline_comp_idle_play", startFrame: 0 });
			pufflepark_zipline_comp_2.play({ key: "pufflepark_zipline_comp_2_idle_play", startFrame: 0 });
			pufflepark_zipline_comp_4.play({ key: "pufflepark_zipline_comp_4_idle_play", startFrame: 0 });
			pufflepark_zipline_comp_5.play({ key: "pufflepark_zipline_comp_5_idle_play", startFrame: 0 });
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_PARK_ROOM_MUSIC); // Plaza is the same as puffle park

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
