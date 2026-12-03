import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_ROOM_PUFFLE_HOTEL_ROOF } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { PUFFLE_HOTEL_ROOF_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"pufflehotelroof_clickPlateSFX.mp3",
	"pufflehotelroof_snoringLoopSFX.mp3",
	"pufflehotelroof_sound_344.mp3",
	"pufflehotelroof_sound_359.mp3",
	"pufflehotelroof_sound_360.mp3",
	"pufflehotelroof_sound_363.mp3",
	"pufflehotelroof_sound_375.mp3",
	"pufflehotelroof_sound_376.mp3",
	"pufflehotelroof_sound_401.mp3",
	"pufflehotelroof_sound_452.mp3",
	"pufflehotelroof_sound_469.mp3",
	"pufflehotelroof_sound_489.mp3",
	"pufflehotelroof_sound_504.mp3",
	"pufflehotelroof_sound_505.mp3"
];

export class PuffleHotelRoof extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_HOTEL_ROOF);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pufflehotelroof",
			paths: ["assets/world/rooms/pufflehotelroof/pufflehotelroof-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "puffle_hotel_roof_walking_trigger",
			"paths": ["assets/world/rooms/pufflehotelroof/puffle_hotel_roof_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflehotelroof/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_HOTEL_ROOF_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pufflehotelroof/${PUFFLE_HOTEL_ROOF_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pufflehotelroof_weather_effects
		const pufflehotelroof_weather_effects = this.add.image(-1654, -200, "pufflehotelroof", "DefineSprite_215");
		pufflehotelroof_weather_effects.setOrigin(0, 0);

		// pufflehotelroof_cache_bitmap01
		const pufflehotelroof_cache_bitmap01 = this.add.image(-136.2, -42, "pufflehotelroof", "DefineSprite_282");
		pufflehotelroof_cache_bitmap01.setOrigin(0, 0);

		// pufflehotelroof_cannon_status
		const pufflehotelroof_cannon_status = this.add.sprite(1262.4, 452.5, "pufflehotelroof", "DefineSprite_289/DefineSprite_289_0001");
		pufflehotelroof_cannon_status.setOrigin(0, 0);

		// pufflehotelroof_sleep_chair02_btn
		const pufflehotelroof_sleep_chair02_btn = this.add.image(995.4, 186.8, "pufflehotelroof", "Shape_295");
		pufflehotelroof_sleep_chair02_btn.setOrigin(0, 0);
		pufflehotelroof_sleep_chair02_btn.alpha = 0.001;

		// pufflehotelroof_sleep_chair02_btn_up
		const pufflehotelroof_sleep_chair02_btn_up = this.add.image(993.6, 185, "pufflehotelroof", "DefineSprite_294");
		pufflehotelroof_sleep_chair02_btn_up.setOrigin(0, 0);

		// pufflehotelroof_sleep_chair02_btn_down_over
		const pufflehotelroof_sleep_chair02_btn_down_over = this.add.image(988.8862, 176.5511, "pufflehotelroof", "DefineSprite_294");
		pufflehotelroof_sleep_chair02_btn_down_over.setOrigin(0, 0);
		pufflehotelroof_sleep_chair02_btn_down_over.scaleX = 1.05;
		pufflehotelroof_sleep_chair02_btn_down_over.scaleY = 1.05;
		pufflehotelroof_sleep_chair02_btn_down_over.visible = false;

		// pufflehotelroof_background_301
		const pufflehotelroof_background_301 = this.add.image(945.9, 266.6, "pufflehotelroof", "DefineSprite_301");
		pufflehotelroof_background_301.setOrigin(0, 0);

		// pufflehotelroof_background_303
		const pufflehotelroof_background_303 = this.add.image(706.7, 267.1, "pufflehotelroof", "DefineSprite_303");
		pufflehotelroof_background_303.setOrigin(0, 0);

		// pufflehotelroof_sleep_chair01_btn
		const pufflehotelroof_sleep_chair01_btn = this.add.image(765.7, 186.8, "pufflehotelroof", "Shape_309");
		pufflehotelroof_sleep_chair01_btn.setOrigin(0, 0);
		pufflehotelroof_sleep_chair01_btn.alpha = 0.001;

		// pufflehotelroof_sleep_chair01_btn_up
		const pufflehotelroof_sleep_chair01_btn_up = this.add.image(763.9, 185, "pufflehotelroof", "DefineSprite_308");
		pufflehotelroof_sleep_chair01_btn_up.setOrigin(0, 0);

		// pufflehotelroof_sleep_chair01_btn_down_over
		const pufflehotelroof_sleep_chair01_btn_down_over = this.add.image(758.9062, 176.5511, "pufflehotelroof", "DefineSprite_308");
		pufflehotelroof_sleep_chair01_btn_down_over.setOrigin(0, 0);
		pufflehotelroof_sleep_chair01_btn_down_over.scaleX = 1.05;
		pufflehotelroof_sleep_chair01_btn_down_over.scaleY = 1.05;
		pufflehotelroof_sleep_chair01_btn_down_over.visible = false;

		// pufflehotelroof_background_313
		const pufflehotelroof_background_313 = this.add.image(630.2, 302.4, "pufflehotelroof", "DefineSprite_313");
		pufflehotelroof_background_313.setOrigin(0, 0);

		// pufflehotelroof_dj_speaker_back_state
		const pufflehotelroof_dj_speaker_back_state = this.add.sprite(1142.4, 527.5, "pufflehotelroof", "DefineSprite_322/DefineSprite_322_0001");
		pufflehotelroof_dj_speaker_back_state.setOrigin(0, 0);

		// pufflehotelroof_dj_center_state
		const pufflehotelroof_dj_center_state = this.add.sprite(1150.7, 628.3, "pufflehotelroof", "DefineSprite_346/DefineSprite_346_0001");
		pufflehotelroof_dj_center_state.setOrigin(0, 0);

		// pufflehotelroof_dj_speaker_front_state
		const pufflehotelroof_dj_speaker_front_state = this.add.sprite(1315.2, 708.1, "pufflehotelroof", "DefineSprite_354/DefineSprite_354_0001");
		pufflehotelroof_dj_speaker_front_state.setOrigin(0, 0);

		// pufflehotelroof_diving_board_state
		const pufflehotelroof_diving_board_state = this.add.sprite(678.5, 402.4, "pufflehotelroof", "DefineSprite_365/DefineSprite_365_0001");
		pufflehotelroof_diving_board_state.setOrigin(0, 0);

		// pufflehotelroof_interior
		const pufflehotelroof_interior = this.add.sprite(-11.6, 295.1, "pufflehotelroof", "DefineSprite_370/DefineSprite_370_0001");
		pufflehotelroof_interior.setOrigin(0, 0);

		// pufflehotelroof_door
		const pufflehotelroof_door = this.add.sprite(-5.3, 285.7, "pufflehotelroof", "DefineSprite_377/DefineSprite_377_0001");
		pufflehotelroof_door.setOrigin(0, 0);

		// pufflehotelroof_elevator_379
		const pufflehotelroof_elevator_379 = this.add.image(-47.7, 268, "pufflehotelroof", "DefineSprite_379");
		pufflehotelroof_elevator_379.setOrigin(0, 0);

		// pufflehotelroof_elevator_381
		const pufflehotelroof_elevator_381 = this.add.image(-77.7, 182.6, "pufflehotelroof", "DefineSprite_381");
		pufflehotelroof_elevator_381.setOrigin(0, 0);

		// pufflehotelroof_elevator_btn
		const pufflehotelroof_elevator_btn = this.add.image(-75.6219, 180.6449, "pufflehotelroof", "Shape_382");
		pufflehotelroof_elevator_btn.setOrigin(0, 0);
		pufflehotelroof_elevator_btn.scaleX = 1.0104;
		pufflehotelroof_elevator_btn.scaleY = 1.0104;
		pufflehotelroof_elevator_btn.alpha = 0.001;

		// pufflehotelroof_388
		const pufflehotelroof_388 = this.add.image(1172.8, 317.8, "pufflehotelroof", "DefineSprite_388");
		pufflehotelroof_388.setOrigin(0, 0);

		// pufflehotelroof_cannon_animation
		const pufflehotelroof_cannon_animation = this.add.image(1333.6, 353.693, "pufflehotelroof", "pufflehotelroof_cannon_animation_idle_0001");
		pufflehotelroof_cannon_animation.setOrigin(0, 0);

		// pufflehotelroof_cannon_btn
		const pufflehotelroof_cannon_btn = this.add.image(1325.1, 341.3, "pufflehotelroof", "Shape_473");
		pufflehotelroof_cannon_btn.setOrigin(0, 0);
		pufflehotelroof_cannon_btn.alpha = 0.001;

		// pufflehotelroof_480
		const pufflehotelroof_480 = this.add.image(1442.5, 410.2, "pufflehotelroof", "DefineSprite_480");
		pufflehotelroof_480.setOrigin(0, 0);

		// pufflehotelroof_feed_chair01_btn
		const pufflehotelroof_feed_chair01_btn = this.add.image(172.2, 289.3, "pufflehotelroof", "Shape_483");
		pufflehotelroof_feed_chair01_btn.setOrigin(0, 0);
		pufflehotelroof_feed_chair01_btn.alpha = 0.001;

		// pufflehotelroof_feed_chair01_btn_up
		const pufflehotelroof_feed_chair01_btn_up = this.add.image(170.5, 286, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroof_feed_chair01_btn_up.setOrigin(0, 0);

		// pufflehotelroof_feed_chair01_btn_down_over
		const pufflehotelroof_feed_chair01_btn_down_over = this.add.image(165.7262, 281.7257, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroof_feed_chair01_btn_down_over.setOrigin(0, 0);
		pufflehotelroof_feed_chair01_btn_down_over.scaleX = 1.05;
		pufflehotelroof_feed_chair01_btn_down_over.scaleY = 1.05;
		pufflehotelroof_feed_chair01_btn_down_over.visible = false;

		// pufflehotelroof_feed_chair02_btn
		const pufflehotelroof_feed_chair02_btn = this.add.image(343, 289.1, "pufflehotelroof", "Shape_483");
		pufflehotelroof_feed_chair02_btn.setOrigin(0, 0);
		pufflehotelroof_feed_chair02_btn.alpha = 0.001;

		// pufflehotelroof_feed_chair02_btn_up
		const pufflehotelroof_feed_chair02_btn_up = this.add.image(341.3, 285.8, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroof_feed_chair02_btn_up.setOrigin(0, 0);

		// pufflehotelroof_feed_chair02_btn_down_over
		const pufflehotelroof_feed_chair02_btn_down_over = this.add.image(336.5262, 281.5257, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroof_feed_chair02_btn_down_over.setOrigin(0, 0);
		pufflehotelroof_feed_chair02_btn_down_over.scaleX = 1.05;
		pufflehotelroof_feed_chair02_btn_down_over.scaleY = 1.05;
		pufflehotelroof_feed_chair02_btn_down_over.visible = false;

		// pufflehotelroof_food_bowl02
		const pufflehotelroof_food_bowl02 = this.add.image(38.2, -213.7, "pufflehotelroof", "pufflehotelroof_food_bowl02_idle_0001");
		pufflehotelroof_food_bowl02.setOrigin(0, 0);

		// pufflehotelroof_food_bowl01
		const pufflehotelroof_food_bowl01 = this.add.image(-134.8, -212.9, "pufflehotelroof", "pufflehotelroof_food_bowl01_idle_0001");
		pufflehotelroof_food_bowl01.setOrigin(0, 0);

		// pufflehotelroof_508
		const pufflehotelroof_508 = this.add.image(-27.8, 564.8, "pufflehotelroof", "DefineSprite_508");
		pufflehotelroof_508.setOrigin(0, 0);

		// pufflehotelroof_512
		const pufflehotelroof_512 = this.add.image(218.5, 723.5, "pufflehotelroof", "DefineSprite_512");
		pufflehotelroof_512.setOrigin(0, 0);

		// pufflehotelroof_514
		const pufflehotelroof_514 = this.add.image(173, 694.3, "pufflehotelroof", "DefineSprite_514");
		pufflehotelroof_514.setOrigin(0, 0);

		// pufflehotelroof_table01_515
		const pufflehotelroof_table01_515 = this.add.image(426.7, 724.1, "pufflehotelroof", "Shape_515");
		pufflehotelroof_table01_515.setOrigin(0, 0);

		// pufflehotelroof_table01_517
		const pufflehotelroof_table01_517 = this.add.image(531.4, 710.5, "pufflehotelroof", "DefineSprite_517");
		pufflehotelroof_table01_517.setOrigin(0, 0);

		// pufflehotelroof_table01_539
		const pufflehotelroof_table01_539 = this.add.sprite(434.5661, 739.1979, "pufflehotelroof", "DefineSprite_539/DefineSprite_539_0001");
		pufflehotelroof_table01_539.setOrigin(0, 0);

		// pufflehotelroof_table01_542
		const pufflehotelroof_table01_542 = this.add.sprite(549.4891, 747.6979, "pufflehotelroof", "DefineSprite_542/DefineSprite_542_0001");
		pufflehotelroof_table01_542.setOrigin(0, 0);

		// pufflehotelroof_plate01_btn
		const pufflehotelroof_plate01_btn = this.add.image(438.7, 760.9, "pufflehotelroof", "Shape_543");
		pufflehotelroof_plate01_btn.setOrigin(0, 0);
		pufflehotelroof_plate01_btn.alpha = 0.001;

		// pufflehotelroof_plate02_btn
		const pufflehotelroof_plate02_btn = this.add.image(550.5, 768.7, "pufflehotelroof", "Shape_543");
		pufflehotelroof_plate02_btn.setOrigin(0, 0);
		pufflehotelroof_plate02_btn.alpha = 0.001;

		// pufflehotelroof_table01_546
		const pufflehotelroof_table01_546 = this.add.image(419.6, 600.8, "pufflehotelroof", "DefineSprite_546");
		pufflehotelroof_table01_546.setOrigin(0, 0);

		// pufflehotelroof_table02_515
		const pufflehotelroof_table02_515 = this.add.image(889.9, 724, "pufflehotelroof", "Shape_515");
		pufflehotelroof_table02_515.setOrigin(0, 0);

		// pufflehotelroof_table02_549
		const pufflehotelroof_table02_549 = this.add.image(926.7, 705.8, "pufflehotelroof", "DefineSprite_549");
		pufflehotelroof_table02_549.setOrigin(0, 0);

		// pufflehotelroof_table02_542
		const pufflehotelroof_table02_542 = this.add.sprite(1011.0891, 733.9979, "pufflehotelroof", "DefineSprite_542/DefineSprite_542_0001");
		pufflehotelroof_table02_542.setOrigin(0, 0);

		// pufflehotelroof_table02_539
		const pufflehotelroof_table02_539 = this.add.sprite(896.4661, 758.6979, "pufflehotelroof", "DefineSprite_539/DefineSprite_539_0001");
		pufflehotelroof_table02_539.setOrigin(0, 0);

		// pufflehotelroof_plate01_btn_2
		const pufflehotelroof_plate01_btn_2 = this.add.image(901.5, 780.4, "pufflehotelroof", "Shape_543");
		pufflehotelroof_plate01_btn_2.setOrigin(0, 0);
		pufflehotelroof_plate01_btn_2.alpha = 0.001;

		// pufflehotelroof_plate02_btn_2
		const pufflehotelroof_plate02_btn_2 = this.add.image(1012, 754.4, "pufflehotelroof", "Shape_543");
		pufflehotelroof_plate02_btn_2.setOrigin(0, 0);
		pufflehotelroof_plate02_btn_2.alpha = 0.001;

		// pufflehotelroof_table02_546
		const pufflehotelroof_table02_546 = this.add.image(882.9, 600.8, "pufflehotelroof", "DefineSprite_546");
		pufflehotelroof_table02_546.setOrigin(0, 0);

		// pufflehotelroof_552
		const pufflehotelroof_552 = this.add.image(484.1, 771.3, "pufflehotelroof", "DefineSprite_552");
		pufflehotelroof_552.setOrigin(0, 0);

		// pufflehotelroof_554
		const pufflehotelroof_554 = this.add.image(747, 521.9, "pufflehotelroof", "DefineSprite_554");
		pufflehotelroof_554.setOrigin(0, 0);

		// pufflehotelroof_556
		const pufflehotelroof_556 = this.add.image(787.2, 535.5, "pufflehotelroof", "DefineSprite_556");
		pufflehotelroof_556.setOrigin(0, 0);

		// pufflehotelroof_558
		const pufflehotelroof_558 = this.add.image(557.5, 496.5, "pufflehotelroof", "DefineSprite_558");
		pufflehotelroof_558.setOrigin(0, 0);

		// pufflehotelroof_560
		const pufflehotelroof_560 = this.add.image(-136, 664.4, "pufflehotelroof", "DefineSprite_560");
		pufflehotelroof_560.setOrigin(0, 0);

		// pufflehotelroof_562
		const pufflehotelroof_562 = this.add.image(991.7, 777.9, "pufflehotelroof", "DefineSprite_562");
		pufflehotelroof_562.setOrigin(0, 0);

		// pufflehotelroof_564
		const pufflehotelroof_564 = this.add.image(144.2, 387.1, "pufflehotelroof", "DefineSprite_564");
		pufflehotelroof_564.setOrigin(0, 0);

		// pufflehotelroof_waiting_seat_565
		const pufflehotelroof_waiting_seat_565 = this.add.image(129.1, 467.3, "pufflehotelroof", "Shape_565");
		pufflehotelroof_waiting_seat_565.setOrigin(0, 0);

		// pufflehotelroof_waiting_seat01_btn
		const pufflehotelroof_waiting_seat01_btn = this.add.image(133.7, 470.1, "pufflehotelroof", "Shape_566");
		pufflehotelroof_waiting_seat01_btn.setOrigin(0, 0);
		pufflehotelroof_waiting_seat01_btn.alpha = 0.001;

		// pufflehotelroof_waiting_seat02_btn
		const pufflehotelroof_waiting_seat02_btn = this.add.image(203.8, 470.4, "pufflehotelroof", "Shape_568");
		pufflehotelroof_waiting_seat02_btn.setOrigin(0, 0);
		pufflehotelroof_waiting_seat02_btn.alpha = 0.001;

		// pufflehotelroof_waiting_seat03_btn
		const pufflehotelroof_waiting_seat03_btn = this.add.image(280.7, 470.9, "pufflehotelroof", "Shape_570");
		pufflehotelroof_waiting_seat03_btn.setOrigin(0, 0);
		pufflehotelroof_waiting_seat03_btn.alpha = 0.001;

		// pufflehotelroof_waiting_seat04_btn
		const pufflehotelroof_waiting_seat04_btn = this.add.image(361.1, 471.9, "pufflehotelroof", "Shape_572");
		pufflehotelroof_waiting_seat04_btn.setOrigin(0, 0);
		pufflehotelroof_waiting_seat04_btn.alpha = 0.001;

		// pufflehotelroof_576
		const pufflehotelroof_576 = this.add.image(144.4, 387.9, "pufflehotelroof", "DefineSprite_576");
		pufflehotelroof_576.setOrigin(0, 0);

		// pufflehotelroof_diving_board_btn
		const pufflehotelroof_diving_board_btn = this.add.image(600, 404.7, "pufflehotelroof", "Shape_577");
		pufflehotelroof_diving_board_btn.setOrigin(0, 0);
		pufflehotelroof_diving_board_btn.alpha = 0.001;

		// pufflehotelroof_dj_btn
		const pufflehotelroof_dj_btn = this.add.image(1152.4, 535.5, "pufflehotelroof", "Shape_579");
		pufflehotelroof_dj_btn.setOrigin(0, 0);
		pufflehotelroof_dj_btn.alpha = 0.001;

		// pufflehotelroof_582
		const pufflehotelroof_582 = this.add.image(966.9, 392.4, "pufflehotelroof", "DefineSprite_582");
		pufflehotelroof_582.setOrigin(0, 0);
		pufflehotelroof_582.scaleX = 1.0092;
		pufflehotelroof_582.scaleY = 1.0857;

		// pufflehotelroof_584
		const pufflehotelroof_584 = this.add.image(893.9, 400, "pufflehotelroof", "DefineSprite_584");
		pufflehotelroof_584.setOrigin(0, 0);

		// pufflehotelroof_586
		const pufflehotelroof_586 = this.add.image(903.2, 410, "pufflehotelroof", "DefineSprite_586");
		pufflehotelroof_586.setOrigin(0, 0);

		// pufflehotelroof_588
		const pufflehotelroof_588 = this.add.image(811.8, 420, "pufflehotelroof", "DefineSprite_588");
		pufflehotelroof_588.setOrigin(0, 0);

		// pufflehotelroof_590
		const pufflehotelroof_590 = this.add.image(807.1, 430, "pufflehotelroof", "DefineSprite_590");
		pufflehotelroof_590.setOrigin(0, 0);

		// pufflehotelroof_592
		const pufflehotelroof_592 = this.add.image(824.4, 440, "pufflehotelroof", "DefineSprite_592");
		pufflehotelroof_592.setOrigin(0, 0);

		// pufflehotelroof_594
		const pufflehotelroof_594 = this.add.image(841.8, 450, "pufflehotelroof", "DefineSprite_594");
		pufflehotelroof_594.setOrigin(0, 0);

		// pufflehotelroof_596
		const pufflehotelroof_596 = this.add.image(841.9, 460, "pufflehotelroof", "DefineSprite_596");
		pufflehotelroof_596.setOrigin(0, 0);

		// pufflehotelroof_598
		const pufflehotelroof_598 = this.add.image(729.5, 470, "pufflehotelroof", "DefineSprite_598");
		pufflehotelroof_598.setOrigin(0, 0);

		// pufflehotelroof_600
		const pufflehotelroof_600 = this.add.image(720.9, 480, "pufflehotelroof", "DefineSprite_600");
		pufflehotelroof_600.setOrigin(0, 0);

		// pufflehotelroof_602
		const pufflehotelroof_602 = this.add.image(701.6, 490, "pufflehotelroof", "DefineSprite_602");
		pufflehotelroof_602.setOrigin(0, 0);

		// pufflehotelroof_604
		const pufflehotelroof_604 = this.add.image(701.5, 500, "pufflehotelroof", "DefineSprite_604");
		pufflehotelroof_604.setOrigin(0, 0);

		// pufflehotelroof_606
		const pufflehotelroof_606 = this.add.image(702, 510, "pufflehotelroof", "DefineSprite_606");
		pufflehotelroof_606.setOrigin(0, 0);

		// pufflehotelroof_608
		const pufflehotelroof_608 = this.add.image(705, 520, "pufflehotelroof", "DefineSprite_608");
		pufflehotelroof_608.setOrigin(0, 0);

		// pufflehotelroof_610
		const pufflehotelroof_610 = this.add.image(712.7, 530, "pufflehotelroof", "DefineSprite_610");
		pufflehotelroof_610.setOrigin(0, 0);

		// pufflehotelroof_612
		const pufflehotelroof_612 = this.add.image(724, 540, "pufflehotelroof", "DefineSprite_612");
		pufflehotelroof_612.setOrigin(0, 0);

		// pufflehotelroof_614
		const pufflehotelroof_614 = this.add.image(742.5, 550, "pufflehotelroof", "DefineSprite_614");
		pufflehotelroof_614.setOrigin(0, 0);

		// pufflehotelroof_616
		const pufflehotelroof_616 = this.add.image(835.9, 560, "pufflehotelroof", "DefineSprite_616");
		pufflehotelroof_616.setOrigin(0, 0);

		// pufflehotelroof_618
		const pufflehotelroof_618 = this.add.image(836.8, 570, "pufflehotelroof", "DefineSprite_618");
		pufflehotelroof_618.setOrigin(0, 0);
		pufflehotelroof_618.scaleX = 1.0017;
		pufflehotelroof_618.scaleY = 1.0333;

		// pufflehotelroof_foreground_622
		const pufflehotelroof_foreground_622 = this.add.image(-173.6, 730.4, "pufflehotelroof", "DefineSprite_622");
		pufflehotelroof_foreground_622.setOrigin(0, 0);

		// pufflehotelroof_quest_button
		const pufflehotelroof_quest_button = this.add.image(1366.8101, 801.02, "pufflehotelroof", "Shape_628");
		pufflehotelroof_quest_button.setOrigin(0, 0);
		pufflehotelroof_quest_button.scaleX = 0.9;
		pufflehotelroof_quest_button.scaleY = 0.9;
		pufflehotelroof_quest_button.alpha = 0.001;

		// pufflehotelroof_quest_button_up
		const pufflehotelroof_quest_button_up = this.add.image(1371.4, 813.1699, "pufflehotelroof", "Shape_624");
		pufflehotelroof_quest_button_up.setOrigin(0, 0);
		pufflehotelroof_quest_button_up.scaleX = 0.9;
		pufflehotelroof_quest_button_up.scaleY = 0.9;

		// pufflehotelroof_quest_button_down_over
		const pufflehotelroof_quest_button_down_over = this.add.image(1391.7057, 808.2818, "pufflehotelroof", "Shape_624");
		pufflehotelroof_quest_button_down_over.setOrigin(0, 0);
		pufflehotelroof_quest_button_down_over.scaleX = 0.9444;
		pufflehotelroof_quest_button_down_over.scaleY = 0.9444;
		pufflehotelroof_quest_button_down_over.angle = 10.5537;
		pufflehotelroof_quest_button_down_over.visible = false;

		// pufflehotelroof_quest_button_up_2
		const pufflehotelroof_quest_button_up_2 = this.add.image(1389.5799, 816.4999, "pufflehotelroof", "DefineSprite_627");
		pufflehotelroof_quest_button_up_2.setOrigin(0, 0);
		pufflehotelroof_quest_button_up_2.scaleX = 0.9;
		pufflehotelroof_quest_button_up_2.scaleY = 0.9;
		pufflehotelroof_quest_button_up_2.angle = -9.7195;

		// pufflehotelroof_quest_button_down_over_2
		const pufflehotelroof_quest_button_down_over_2 = this.add.image(1409.8298, 815.1499, "pufflehotelroof", "DefineSprite_627");
		pufflehotelroof_quest_button_down_over_2.setOrigin(0, 0);
		pufflehotelroof_quest_button_down_over_2.scaleX = 0.9444;
		pufflehotelroof_quest_button_down_over_2.scaleY = 0.9444;
		pufflehotelroof_quest_button_down_over_2.angle = 0.834;
		pufflehotelroof_quest_button_down_over_2.visible = false;

		// pufflehotelroof_block
		const pufflehotelroof_block = this.add.image(-40, -40, "pufflehotelroof", "DefineSprite_632");
		pufflehotelroof_block.setOrigin(0, 0);
		pufflehotelroof_block.visible = false;

		// pufflehotelroof_cannon
		const pufflehotelroof_cannon = this.add.image(1344.6866, 483.2001, "pufflehotelroof", "DefineSprite_634");
		pufflehotelroof_cannon.setOrigin(0, 0);
		pufflehotelroof_cannon.scaleX = 0.3934;
		pufflehotelroof_cannon.scaleY = 1.008;
		pufflehotelroof_cannon.visible = false;

		// pufflehotelroof_feed01
		const pufflehotelroof_feed01 = this.add.image(171.5, 361.9, "pufflehotelroof", "DefineSprite_636");
		pufflehotelroof_feed01.setOrigin(0, 0);
		pufflehotelroof_feed01.visible = false;

		// pufflehotelroof_elevator
		const pufflehotelroof_elevator = this.add.image(-134, 519.7, "pufflehotelroof", "DefineSprite_638");
		pufflehotelroof_elevator.setOrigin(0, 0);
		pufflehotelroof_elevator.visible = false;

		// pufflehotelroof_sleep01
		const pufflehotelroof_sleep01 = this.add.image(786.9, 295, "pufflehotelroof", "DefineSprite_640");
		pufflehotelroof_sleep01.setOrigin(0, 0);
		pufflehotelroof_sleep01.visible = false;

		// pufflehotelroof_feed02
		const pufflehotelroof_feed02 = this.add.image(342.3, 362.8, "pufflehotelroof", "DefineSprite_636");
		pufflehotelroof_feed02.setOrigin(0, 0);
		pufflehotelroof_feed02.visible = false;

		// pufflehotelroof_sleep02
		const pufflehotelroof_sleep02 = this.add.image(1036, 296, "pufflehotelroof", "DefineSprite_642");
		pufflehotelroof_sleep02.setOrigin(0, 0);
		pufflehotelroof_sleep02.visible = false;

		// pufflehotelroof_diving_board
		const pufflehotelroof_diving_board = this.add.image(648, 412, "pufflehotelroof", "DefineSprite_644");
		pufflehotelroof_diving_board.setOrigin(0, 0);
		pufflehotelroof_diving_board.visible = false;

		// pufflehotelroof_dj
		const pufflehotelroof_dj = this.add.image(1286, 672, "pufflehotelroof", "DefineSprite_644");
		pufflehotelroof_dj.setOrigin(0, 0);
		pufflehotelroof_dj.visible = false;

		// pufflehotelroof_pool_area
		const pufflehotelroof_pool_area = this.add.image(699.3, 390.1, "pufflehotelroof", "DefineSprite_647");
		pufflehotelroof_pool_area.setOrigin(0, 0);
		pufflehotelroof_pool_area.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_door_animation",
			"phaserAnimationKey": "pufflehotelroof_door_animation_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_377/DefineSprite_377_",
			"frames": Array.from({ length: 9 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_interior_animation",
			"phaserAnimationKey": "pufflehotelroof_interior_animation_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_370/DefineSprite_370_",
			"frames": Array.from({ length: 19 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_door_animation_2",
			"phaserAnimationKey": "pufflehotelroof_door_animation_2_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_377/DefineSprite_377_",
			"frames": [...Array.from({ length: 10 }, (_, i) => String(i + 11).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_interior_animation_2",
			"phaserAnimationKey": "pufflehotelroof_interior_animation_2_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_370/DefineSprite_370_",
			"frames": [...Array.from({ length: 18 }, (_, i) => String(i + 21).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// puffle_hotel_roof_walking_trigger_png
		const puffle_hotel_roof_walking_trigger_png = this.physics.add.sprite(806, 463, "puffle_hotel_roof_walking_trigger");
		puffle_hotel_roof_walking_trigger_png.alpha = 0.001;
		puffle_hotel_roof_walking_trigger_png.alphaTopLeft = 0.001;
		puffle_hotel_roof_walking_trigger_png.alphaTopRight = 0.001;
		puffle_hotel_roof_walking_trigger_png.alphaBottomLeft = 0.001;
		puffle_hotel_roof_walking_trigger_png.alphaBottomRight = 0.001;
		puffle_hotel_roof_walking_trigger_png.body.setSize(1600, 1040, false);

		// pufflehotelroof_elevator_trigger
		const pufflehotelroof_elevator_trigger = this.add.rectangle(85.5, 567, 171, 96);
		pufflehotelroof_elevator_trigger.alpha = 0.001;
		pufflehotelroof_elevator_trigger.isFilled = true;
		this.physics.add.existing(pufflehotelroof_elevator_trigger);

		this.collisionMap = this.createCollisionMap(this, 806, 463, "puffle_hotel_roof_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([puffle_hotel_roof_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pufflehotelroof_elevator_trigger, () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_HOTEL_ELEVATOR);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflehotelroof_sleep_chair02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_sleep_chair01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_elevator_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_cannon_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_feed_chair01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_feed_chair02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_plate01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_plate02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_plate01_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_plate02_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_waiting_seat01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroof_waiting_seat02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroof_waiting_seat03_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroof_waiting_seat04_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroof_diving_board_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_dj_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroof_quest_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflehotelroof_sleep_chair02_btn.on("pointerover", () => {
			pufflehotelroof_sleep_chair02_btn_up.visible = false;
			pufflehotelroof_sleep_chair02_btn_down_over.visible = true;
		});

		pufflehotelroof_sleep_chair02_btn.on("pointerout", () => {
			pufflehotelroof_sleep_chair02_btn_up.visible = true;
			pufflehotelroof_sleep_chair02_btn_down_over.visible = false;
		});

		pufflehotelroof_sleep_chair01_btn.on("pointerover", () => {
			pufflehotelroof_sleep_chair01_btn_up.visible = false;
			pufflehotelroof_sleep_chair01_btn_down_over.visible = true;
		});

		pufflehotelroof_sleep_chair01_btn.on("pointerout", () => {
			pufflehotelroof_sleep_chair01_btn_up.visible = true;
			pufflehotelroof_sleep_chair01_btn_down_over.visible = false;
		});

		pufflehotelroof_feed_chair01_btn.on("pointerover", () => {
			pufflehotelroof_feed_chair01_btn_up.visible = false;
			pufflehotelroof_feed_chair01_btn_down_over.visible = true;
		});

		pufflehotelroof_feed_chair01_btn.on("pointerout", () => {
			pufflehotelroof_feed_chair01_btn_up.visible = true;
			pufflehotelroof_feed_chair01_btn_down_over.visible = false;
		});

		pufflehotelroof_feed_chair02_btn.on("pointerover", () => {
			pufflehotelroof_feed_chair02_btn_up.visible = false;
			pufflehotelroof_feed_chair02_btn_down_over.visible = true;
		});

		pufflehotelroof_feed_chair02_btn.on("pointerout", () => {
			pufflehotelroof_feed_chair02_btn_up.visible = true;
			pufflehotelroof_feed_chair02_btn_down_over.visible = false;
		});

		pufflehotelroof_quest_button.on("pointerover", () => {
			pufflehotelroof_quest_button_up.visible = false;
			pufflehotelroof_quest_button_up_2.visible = false;
			pufflehotelroof_quest_button_down_over.visible = true;
			pufflehotelroof_quest_button_down_over_2.visible = true;
		});

		pufflehotelroof_quest_button.on("pointerout", () => {
			pufflehotelroof_quest_button_up.visible = true;
			pufflehotelroof_quest_button_up_2.visible = true;
			pufflehotelroof_quest_button_down_over.visible = false;
			pufflehotelroof_quest_button_down_over_2.visible = false;
		});

		pufflehotelroof_diving_board_btn.on("pointerover", () => {
			pufflehotelroof_diving_board_state.setFrame("DefineSprite_365/DefineSprite_365_0011");
		});

		pufflehotelroof_diving_board_btn.on("pointerout", () => {
			pufflehotelroof_diving_board_state.setFrame("DefineSprite_365/DefineSprite_365_0001");
		});

		pufflehotelroof_dj_btn.on("pointerover", () => {
			pufflehotelroof_dj_speaker_back_state.setFrame("DefineSprite_322/DefineSprite_322_0011");
			pufflehotelroof_dj_center_state.setFrame("DefineSprite_346/DefineSprite_346_0011");
			pufflehotelroof_dj_speaker_front_state.setFrame("DefineSprite_354/DefineSprite_354_0011");
		});

		pufflehotelroof_dj_btn.on("pointerout", () => {
			pufflehotelroof_dj_speaker_back_state.setFrame("DefineSprite_322/DefineSprite_322_0001");
			pufflehotelroof_dj_center_state.setFrame("DefineSprite_346/DefineSprite_346_0001");
			pufflehotelroof_dj_speaker_front_state.setFrame("DefineSprite_354/DefineSprite_354_0001");
		});

		pufflehotelroof_plate01_btn_2.on("pointerdown", () => {
			// TODO: orderFood(this._stage.table01_mc.plate01_mc)
			// TODO: orderFood(this._stage.table02_mc.plate01_mc)
		});

		pufflehotelroof_plate02_btn_2.on("pointerdown", () => {
			// TODO: orderFood(this._stage.table01_mc.plate02_mc)
			// TODO: orderFood(this._stage.table02_mc.plate02_mc)
		});

		pufflehotelroof_elevator_btn.on("pointerover", () => {
			pufflehotelroof_door.play("pufflehotelroof_door_animation_play");
			this.audioManager.play("pufflehotelroof_sound_375");
			pufflehotelroof_interior.play("pufflehotelroof_interior_animation_play");
		});

		pufflehotelroof_elevator_btn.on("pointerout", () => {
			pufflehotelroof_door.play("pufflehotelroof_door_animation_2_play");
			this.audioManager.play("pufflehotelroof_sound_376");
			pufflehotelroof_interior.play("pufflehotelroof_interior_animation_2_play");
		});

		pufflehotelroof_quest_button.on("pointerup", () => {
			// TODO: showContent()
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_HOTEL_ROOF_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
