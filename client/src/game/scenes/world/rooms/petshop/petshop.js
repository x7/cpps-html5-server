import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_PET_SHOP, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { startPuffleBounce, stopPuffleBounce } from "./petshopHelper";
import { PET_SHOP_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"petshop_sfx_DoorMiddleClose.mp3",
	"petshop_sfx_DoorMiddleOpen.mp3",
	"petshop_sfx_DoorPetClose.mp3",
	"petshop_sfx_DoorPetOpen.mp3",
	"petshop_sfx_DoorRightClose.mp3",
	"petshop_sfx_DoorRightOpen.mp3",
	"petshop_sfx_cannonend.mp3",
	"petshop_sfx_puffle_bounce.mp3",
	"petshop_sound_311.mp3",
	"petshop_sound_313.mp3",
	"petshop_sound_315.mp3",
	"petshop_sound_411.mp3",
	"petshop_sound_481.mp3",
	"petshop_sound_482.mp3",
	"petshop_sound_487.mp3",
	"petshop_sound_511.mp3",
	"petshop_sound_681.mp3"
];

export class PetShopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PET_SHOP);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "petshop",
			paths: ["assets/world/rooms/petshop/petshop-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "petshoppuffles",
			paths: ["assets/world/rooms/petshop/petshoppuffles-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "pet_shop_walking_trigger0002",
			"paths": ["assets/world/rooms/petshop/pet_shop_walking_trigger0002.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/petshop/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PET_SHOP_ROOM_MUSIC,
			"paths": ["assets/world/rooms/petshop/pet_shop_room_music.mp3"]
		});
	}

	createContent() {
		// petshop_background_286
		const petshop_background_286 = this.add.image(326.2, 100, "petshop", "DefineSprite_286");
		petshop_background_286.setOrigin(0, 0);

		// petshop_rollerscape_button
		const petshop_rollerscape_button = this.add.image(916, 83.9, "petshop", "Shape_317");
		petshop_rollerscape_button.setOrigin(0, 0);
		petshop_rollerscape_button.alpha = 0.001;

		// petshop_rollerscape_button_down_over_up
		const petshop_rollerscape_button_down_over_up = this.add.image(872, 20, "petshop", "DefineSprite_289");
		petshop_rollerscape_button_down_over_up.setOrigin(0, 0);

		// petshop_rollerscape_button_up
		const petshop_rollerscape_button_up = this.add.image(934.5, 145.8667, "petshop", "DefineSprite_299");
		petshop_rollerscape_button_up.setOrigin(0, 0);

		// petshop_rollerscape_button_down_over
		const petshop_rollerscape_button_down_over = this.add.sprite(924.494, 48.9521, "petshop", "DefineSprite_316/DefineSprite_316_0001");
		petshop_rollerscape_button_down_over.setOrigin(0, 0);
		petshop_rollerscape_button_down_over.visible = false;

		// petshop_rollerscape_button_down_over_up_2
		const petshop_rollerscape_button_down_over_up_2 = this.add.image(962.7, 74.5, "petshop", "DefineSprite_302");
		petshop_rollerscape_button_down_over_up_2.setOrigin(0, 0);

		// petshop_puffle_cannon_button
		const petshop_puffle_cannon_button = this.add.image(1092.6, 105.6, "petshop", "Shape_413");
		petshop_puffle_cannon_button.setOrigin(0, 0);
		petshop_puffle_cannon_button.alpha = 0.001;

		// petshop_puffle_cannon_button_down_over_up
		const petshop_puffle_cannon_button_down_over_up = this.add.image(1123.5, 132.4, "petshop", "DefineSprite_321");
		petshop_puffle_cannon_button_down_over_up.setOrigin(0, 0);

		// petshop_puffle_cannon_button_up
		const petshop_puffle_cannon_button_up = this.add.image(1123.3, 133.5, "petshop", "DefineSprite_324");
		petshop_puffle_cannon_button_up.setOrigin(0, 0);

		// petshop_puffle_cannon_button_down_over
		const petshop_puffle_cannon_button_down_over = this.add.sprite(1117.6, 9.5, "petshop", "DefineSprite_354/DefineSprite_354_0001");
		petshop_puffle_cannon_button_down_over.setOrigin(0, 0);
		petshop_puffle_cannon_button_down_over.visible = false;

		// petshop_puffle_cannon_button_down_over_up_2
		const petshop_puffle_cannon_button_down_over_up_2 = this.add.image(1096, 69.5, "petshop", "DefineSprite_327");
		petshop_puffle_cannon_button_down_over_up_2.setOrigin(0, 0);

		// petshop_puffle_cannon_button_up_2
		const petshop_puffle_cannon_button_up_2 = this.add.image(1157.1, 201, "petshop", "DefineSprite_342");
		petshop_puffle_cannon_button_up_2.setOrigin(0, 0);

		// petshop_puffle_cannon_button_down_over_2
		const petshop_puffle_cannon_button_down_over_2 = this.add.sprite(1090.3483, 42.0133, "petshop", "DefineSprite_412/DefineSprite_412_0001");
		petshop_puffle_cannon_button_down_over_2.setOrigin(0, 0);
		petshop_puffle_cannon_button_down_over_2.visible = false;

		// petshop_puffle_cannon_button_down_over_up_3
		const petshop_puffle_cannon_button_down_over_up_3 = this.add.image(1112, 69.5, "petshop", "DefineSprite_345");
		petshop_puffle_cannon_button_down_over_up_3.setOrigin(0, 0);

		// petshop_plaza_button
		const petshop_plaza_button = this.add.image(641.5003, 99.8218, "petshop", "Shape_417");
		petshop_plaza_button.setOrigin(0, 0);
		petshop_plaza_button.scaleX = 1.9672;
		petshop_plaza_button.scaleY = 1.6943;
		petshop_plaza_button.alpha = 0.001;

		// petshop_plaza_button_up
		const petshop_plaza_button_up = this.add.image(648.9, 105.7, "petshop", "Shape_415");
		petshop_plaza_button_up.setOrigin(0, 0);

		// petshop_plaza_button_down_over
		const petshop_plaza_button_down_over = this.add.image(648.9, 106.6, "petshop", "Shape_416");
		petshop_plaza_button_down_over.setOrigin(0, 0);
		petshop_plaza_button_down_over.visible = false;

		// petshop_background_420
		const petshop_background_420 = this.add.image(-21.5, -21.5, "petshop", "DefineSprite_420");
		petshop_background_420.setOrigin(0, 0);

		// petshop_door_park_button
		const petshop_door_park_button = this.add.image(1387.8, 174, "petshop", "Shape_432");
		petshop_door_park_button.setOrigin(0, 0);
		petshop_door_park_button.alpha = 0.001;

		// petshop_door_park_button_up
		const petshop_door_park_button_up = this.add.image(1391.5, 174.9, "petshop", "DefineSprite_422");
		petshop_door_park_button_up.setOrigin(0, 0);

		// petshop_door_park_button_down_over
		const petshop_door_park_button_down_over = this.add.image(1392.2, 175.7, "petshop", "DefineSprite_425");
		petshop_door_park_button_down_over.setOrigin(0, 0);
		petshop_door_park_button_down_over.visible = false;

		// petshop_door_park_button_down_over_2
		const petshop_door_park_button_down_over_2 = this.add.image(1450, 419, "petshop", "DefineSprite_430");
		petshop_door_park_button_down_over_2.setOrigin(0, 0);
		petshop_door_park_button_down_over_2.visible = false;

		// petshop_door_park_button_up_2
		const petshop_door_park_button_up_2 = this.add.image(1419.7, 307.7, "petshop", "Shape_423");
		petshop_door_park_button_up_2.setOrigin(0, 0);

		// petshop_door_park_button_down_over_3
		const petshop_door_park_button_down_over_3 = this.add.image(1424, 294, "petshop", "Shape_431");
		petshop_door_park_button_down_over_3.setOrigin(0, 0);
		petshop_door_park_button_down_over_3.visible = false;

		// petshop_background_453
		const petshop_background_453 = this.add.image(-20, -21.5, "petshop", "DefineSprite_453");
		petshop_background_453.setOrigin(0, 0);

		// petshop_sign_exit
		const petshop_sign_exit = this.add.sprite(1429, 126.8, "petshop", "DefineSprite_460/DefineSprite_460_0001");
		petshop_sign_exit.setOrigin(0, 0);

		// petshop_goldberrymachine
		const petshop_goldberrymachine = this.add.image(477.9, 17.9, "petshop", "petshop_goldberrymachine_idle_0001");
		petshop_goldberrymachine.setOrigin(0, 0);

		// petshop_goldberrymachine_2
		const petshop_goldberrymachine_2 = this.add.sprite(571.1, 30.1, "petshop", "petshop_goldberrymachine_2_idle_0001");
		petshop_goldberrymachine_2.setOrigin(0, 0);

		// petshop_goldberrymachine_3
		const petshop_goldberrymachine_3 = this.add.sprite(579.3, 30.9, "petshop", "petshop_goldberrymachine_3_idle_0001");
		petshop_goldberrymachine_3.setOrigin(0, 0);

		// petshop_goldberrymachine_4
		const petshop_goldberrymachine_4 = this.add.sprite(587.3, 32.9, "petshop", "petshop_goldberrymachine_4_idle_0001");
		petshop_goldberrymachine_4.setOrigin(0, 0);

		// petshop_goldberrymachine_5
		const petshop_goldberrymachine_5 = this.add.sprite(594.9, 35.5, "petshop", "petshop_goldberrymachine_5_idle_0001");
		petshop_goldberrymachine_5.setOrigin(0, 0);

		// petshop_goldberrymachine_6
		const petshop_goldberrymachine_6 = this.add.sprite(601.7, 39.3, "petshop", "petshop_goldberrymachine_6_idle_0001");
		petshop_goldberrymachine_6.setOrigin(0, 0);

		// petshop_goldberrymachine_7
		const petshop_goldberrymachine_7 = this.add.sprite(608.3, 44.1, "petshop", "petshop_goldberrymachine_7_idle_0001");
		petshop_goldberrymachine_7.setOrigin(0, 0);

		// petshop_goldberrymachine_8
		const petshop_goldberrymachine_8 = this.add.sprite(614.1, 49.9, "petshop", "petshop_goldberrymachine_8_idle_0001");
		petshop_goldberrymachine_8.setOrigin(0, 0);

		// petshop_goldberrymachine_9
		const petshop_goldberrymachine_9 = this.add.sprite(618.9, 56.3, "petshop", "petshop_goldberrymachine_9_idle_0001");
		petshop_goldberrymachine_9.setOrigin(0, 0);

		// petshop_goldberrymachine_10
		const petshop_goldberrymachine_10 = this.add.sprite(622.5, 63.5, "petshop", "petshop_goldberrymachine_10_idle_0001");
		petshop_goldberrymachine_10.setOrigin(0, 0);

		// petshop_goldberrymachine_11
		const petshop_goldberrymachine_11 = this.add.sprite(625.3, 71.1, "petshop", "petshop_goldberrymachine_11_idle_0001");
		petshop_goldberrymachine_11.setOrigin(0, 0);

		// petshop_goldberrymachine_12
		const petshop_goldberrymachine_12 = this.add.sprite(627.1, 79.1, "petshop", "petshop_goldberrymachine_12_idle_0001");
		petshop_goldberrymachine_12.setOrigin(0, 0);

		// petshop_goldberrymachine_13
		const petshop_goldberrymachine_13 = this.add.sprite(627.7, 87.1, "petshop", "petshop_goldberrymachine_13_idle_0001");
		petshop_goldberrymachine_13.setOrigin(0, 0);

		// petshop_goldberrymachine_14
		const petshop_goldberrymachine_14 = this.add.sprite(627.1, 95.1, "petshop", "petshop_goldberrymachine_14_idle_0001");
		petshop_goldberrymachine_14.setOrigin(0, 0);

		// petshop_goldberrymachine_15
		const petshop_goldberrymachine_15 = this.add.sprite(625.3, 102.9, "petshop", "petshop_goldberrymachine_15_idle_0001");
		petshop_goldberrymachine_15.setOrigin(0, 0);

		// petshop_goldberrymachine_16
		const petshop_goldberrymachine_16 = this.add.sprite(622.3, 110.5, "petshop", "petshop_goldberrymachine_16_idle_0001");
		petshop_goldberrymachine_16.setOrigin(0, 0);

		// petshop_goldberrymachine_17
		const petshop_goldberrymachine_17 = this.add.sprite(618.3, 117.7, "petshop", "petshop_goldberrymachine_17_idle_0001");
		petshop_goldberrymachine_17.setOrigin(0, 0);

		// petshop_goldberrymachine_18
		const petshop_goldberrymachine_18 = this.add.sprite(613.5, 124.1, "petshop", "petshop_goldberrymachine_18_idle_0001");
		petshop_goldberrymachine_18.setOrigin(0, 0);

		// petshop_goldberrymachine_19
		const petshop_goldberrymachine_19 = this.add.sprite(607.7, 129.7, "petshop", "petshop_goldberrymachine_19_idle_0001");
		petshop_goldberrymachine_19.setOrigin(0, 0);

		// petshop_goldberrymachine_20
		const petshop_goldberrymachine_20 = this.add.sprite(601.1, 134.3, "petshop", "petshop_goldberrymachine_20_idle_0001");
		petshop_goldberrymachine_20.setOrigin(0, 0);

		// petshop_goldberrymachine_21
		const petshop_goldberrymachine_21 = this.add.sprite(594.1, 138.3, "petshop", "petshop_goldberrymachine_21_idle_0001");
		petshop_goldberrymachine_21.setOrigin(0, 0);

		// petshop_goldberrymachine_22
		const petshop_goldberrymachine_22 = this.add.sprite(586.7, 141.5, "petshop", "petshop_goldberrymachine_22_idle_0001");
		petshop_goldberrymachine_22.setOrigin(0, 0);

		// petshop_goldberrymachine_23
		const petshop_goldberrymachine_23 = this.add.sprite(578.9, 143.3, "petshop", "petshop_goldberrymachine_23_idle_0001");
		petshop_goldberrymachine_23.setOrigin(0, 0);

		// petshop_goldberrymachine_24
		const petshop_goldberrymachine_24 = this.add.sprite(570.9, 144.1, "petshop", "petshop_goldberrymachine_24_idle_0001");
		petshop_goldberrymachine_24.setOrigin(0, 0);

		// petshop_goldberrymachine_25
		const petshop_goldberrymachine_25 = this.add.sprite(562.9, 144.1, "petshop", "petshop_goldberrymachine_25_idle_0001");
		petshop_goldberrymachine_25.setOrigin(0, 0);

		// petshop_goldberrymachine_26
		const petshop_goldberrymachine_26 = this.add.sprite(554.9, 142.5, "petshop", "petshop_goldberrymachine_26_idle_0001");
		petshop_goldberrymachine_26.setOrigin(0, 0);

		// petshop_goldberrymachine_27
		const petshop_goldberrymachine_27 = this.add.sprite(547.3, 139.9, "petshop", "petshop_goldberrymachine_27_idle_0001");
		petshop_goldberrymachine_27.setOrigin(0, 0);

		// petshop_goldberrymachine_28
		const petshop_goldberrymachine_28 = this.add.sprite(540.1, 136.1, "petshop", "petshop_goldberrymachine_28_idle_0001");
		petshop_goldberrymachine_28.setOrigin(0, 0);

		// petshop_goldberrymachine_29
		const petshop_goldberrymachine_29 = this.add.sprite(533.5, 131.5, "petshop", "petshop_goldberrymachine_29_idle_0001");
		petshop_goldberrymachine_29.setOrigin(0, 0);

		// petshop_goldberrymachine_30
		const petshop_goldberrymachine_30 = this.add.sprite(527.7, 125.7, "petshop", "petshop_goldberrymachine_30_idle_0001");
		petshop_goldberrymachine_30.setOrigin(0, 0);

		// petshop_goldberrymachine_31
		const petshop_goldberrymachine_31 = this.add.sprite(522.9, 119.3, "petshop", "petshop_goldberrymachine_31_idle_0001");
		petshop_goldberrymachine_31.setOrigin(0, 0);

		// petshop_goldberrymachine_32
		const petshop_goldberrymachine_32 = this.add.sprite(519.1, 112.1, "petshop", "petshop_goldberrymachine_32_idle_0001");
		petshop_goldberrymachine_32.setOrigin(0, 0);

		// petshop_goldberrymachine_33
		const petshop_goldberrymachine_33 = this.add.sprite(516.1, 104.3, "petshop", "petshop_goldberrymachine_33_idle_0001");
		petshop_goldberrymachine_33.setOrigin(0, 0);

		// petshop_goldberrymachine_34
		const petshop_goldberrymachine_34 = this.add.sprite(514.3, 96.3, "petshop", "petshop_goldberrymachine_34_idle_0001");
		petshop_goldberrymachine_34.setOrigin(0, 0);

		// petshop_goldberrymachine_35
		const petshop_goldberrymachine_35 = this.add.sprite(513.7, 88.3, "petshop", "petshop_goldberrymachine_35_idle_0001");
		petshop_goldberrymachine_35.setOrigin(0, 0);

		// petshop_goldberrymachine_36
		const petshop_goldberrymachine_36 = this.add.sprite(514.1, 80.5, "petshop", "petshop_goldberrymachine_36_idle_0001");
		petshop_goldberrymachine_36.setOrigin(0, 0);

		// petshop_goldberrymachine_37
		const petshop_goldberrymachine_37 = this.add.sprite(515.7, 72.7, "petshop", "petshop_goldberrymachine_37_idle_0001");
		petshop_goldberrymachine_37.setOrigin(0, 0);

		// petshop_goldberrymachine_38
		const petshop_goldberrymachine_38 = this.add.sprite(518.3, 64.9, "petshop", "petshop_goldberrymachine_38_idle_0001");
		petshop_goldberrymachine_38.setOrigin(0, 0);

		// petshop_goldberrymachine_39
		const petshop_goldberrymachine_39 = this.add.sprite(522.3, 57.7, "petshop", "petshop_goldberrymachine_39_idle_0001");
		petshop_goldberrymachine_39.setOrigin(0, 0);

		// petshop_goldberrymachine_40
		const petshop_goldberrymachine_40 = this.add.sprite(527.1, 51.1, "petshop", "petshop_goldberrymachine_40_idle_0001");
		petshop_goldberrymachine_40.setOrigin(0, 0);

		// petshop_goldberrymachine_41
		const petshop_goldberrymachine_41 = this.add.sprite(532.7, 45.3, "petshop", "petshop_goldberrymachine_41_idle_0001");
		petshop_goldberrymachine_41.setOrigin(0, 0);

		// petshop_goldberrymachine_42
		const petshop_goldberrymachine_42 = this.add.sprite(539.3, 40.3, "petshop", "petshop_goldberrymachine_42_idle_0001");
		petshop_goldberrymachine_42.setOrigin(0, 0);

		// petshop_goldberrymachine_43
		const petshop_goldberrymachine_43 = this.add.sprite(546.5, 36.1, "petshop", "petshop_goldberrymachine_43_idle_0001");
		petshop_goldberrymachine_43.setOrigin(0, 0);

		// petshop_goldberrymachine_44
		const petshop_goldberrymachine_44 = this.add.sprite(554.5, 32.9, "petshop", "petshop_goldberrymachine_44_idle_0001");
		petshop_goldberrymachine_44.setOrigin(0, 0);

		// petshop_goldberrymachine_45
		const petshop_goldberrymachine_45 = this.add.sprite(562.7, 30.9, "petshop", "petshop_goldberrymachine_45_idle_0001");
		petshop_goldberrymachine_45.setOrigin(0, 0);

		// petshop_goldberrymachine_46
		const petshop_goldberrymachine_46 = this.add.image(508.7, 38.2, "petshop", "petshop_goldberrymachine_46_idle_0001");
		petshop_goldberrymachine_46.setOrigin(0, 0);

		// petshop_goldberrymachine_47
		const petshop_goldberrymachine_47 = this.add.sprite(518.1012, 32.6012, "petshop", "petshop_goldberrymachine_47_idle_0001");
		petshop_goldberrymachine_47.setOrigin(0, 0);

		// petshop_goldberrymachine_48
		const petshop_goldberrymachine_48 = this.add.sprite(518.5012, 37.6012, "petshop", "petshop_goldberrymachine_48_idle_0001");
		petshop_goldberrymachine_48.setOrigin(0, 0);

		// petshop_goldberrymachine_49
		const petshop_goldberrymachine_49 = this.add.sprite(555.0509, 37.3509, "petshop", "petshop_goldberrymachine_49_idle_0001");
		petshop_goldberrymachine_49.setOrigin(0, 0);

		// petshop_background_490
		const petshop_background_490 = this.add.image(140.7, -21.5, "petshop", "DefineSprite_490");
		petshop_background_490.setOrigin(0, 0);

		// petshop_background_496
		const petshop_background_496 = this.add.image(407, 270.8, "petshop", "DefineSprite_496");
		petshop_background_496.setOrigin(0, 0);

		// petshop_background_503
		const petshop_background_503 = this.add.sprite(-161.5, 391, "petshop", "DefineSprite_503/DefineSprite_503_0001");
		petshop_background_503.setOrigin(0, 0);

		// petshop_gold_berry_btn
		const petshop_gold_berry_btn = this.add.image(440.9, 18, "petshop", "Shape_507");
		petshop_gold_berry_btn.setOrigin(0, 0);
		petshop_gold_berry_btn.alpha = 0.001;

		// petshop_gold_berry_btn_up
		const petshop_gold_berry_btn_up = this.add.image(407, -662.1, "petshop", "DefineSprite_506");
		petshop_gold_berry_btn_up.setOrigin(0, 0);

		// petshop_gold_berry_btn_down_over
		const petshop_gold_berry_btn_down_over = this.add.image(407, 17.9, "petshop", "DefineSprite_506");
		petshop_gold_berry_btn_down_over.setOrigin(0, 0);
		petshop_gold_berry_btn_down_over.visible = false;

		// petshop_spout
		const petshop_spout = this.add.sprite(411.8, 219, "petshop", "DefineSprite_513/DefineSprite_513_0001");
		petshop_spout.setOrigin(0, 0);

		// petshop_house_puffles
		const petshop_house_puffles = this.add.image(185.28, 179.4, "petshop", "petshop_house_puffles_idle_0001");
		petshop_house_puffles.setOrigin(0, 0);

		// petshop_background_619
		const petshop_background_619 = this.add.image(-21.5, -21.5, "petshop", "DefineSprite_619");
		petshop_background_619.setOrigin(0, 0);

		// petshop_background_621
		const petshop_background_621 = this.add.image(174.7, 396.8, "petshop", "DefineSprite_621");
		petshop_background_621.setOrigin(0, 0);

		// petshop_puffle_white
		const petshop_puffle_white = this.add.sprite(351.5, 253.5, "petshoppuffles", "petshoppuffles/white/white0001");
		petshop_puffle_white.setOrigin(0, 0);

		// petshop_puffle_white_eyes
		const petshop_puffle_white_eyes = this.add.sprite(356.5, 267.5, "petshoppuffles", "petshoppuffles/white_eyes/white_eyes0001");
		petshop_puffle_white_eyes.setOrigin(0, 0);

		// petshop_house_window
		const petshop_house_window = this.add.image(393.5, 183.5, "petshoppuffles", "petshoppuffles/static_116/static_1160001");
		petshop_house_window.setOrigin(0, 0);

		// petshop_puffle_purple
		const petshop_puffle_purple = this.add.sprite(248.5, 203.5, "petshoppuffles", "petshoppuffles/purple/purple0001");
		petshop_puffle_purple.setOrigin(0, 0);

		// petshop_puffle_purple_eyes
		const petshop_puffle_purple_eyes = this.add.sprite(267.5, 269.5, "petshoppuffles", "petshoppuffles/purple_eyes/purple_eyes0001");
		petshop_puffle_purple_eyes.setOrigin(0, 0);

		// petshop_puffle_yellow
		const petshop_puffle_yellow = this.add.sprite(313.5, 262.0, "petshoppuffles", "petshoppuffles/yellow/yellow0001");
		petshop_puffle_yellow.setOrigin(0, 0);

		// petshop_puffle_yellow_eyes
		const petshop_puffle_yellow_eyes = this.add.sprite(334.5, 328.0, "petshoppuffles", "petshoppuffles/yellow_eyes/yellow_eyes0001");
		petshop_puffle_yellow_eyes.setOrigin(0, 0);

		// petshop_puffle_brown
		const petshop_puffle_brown = this.add.sprite(257.5, 264.0, "petshoppuffles", "petshoppuffles/brown/brown0001");
		petshop_puffle_brown.setOrigin(0, 0);

		// petshop_puffle_brown_eyes
		const petshop_puffle_brown_eyes = this.add.sprite(278.5, 330.0, "petshoppuffles", "petshoppuffles/brown_eyes/brown_eyes0001");
		petshop_puffle_brown_eyes.setOrigin(0, 0);

		// petshop_puffle_green
		const petshop_puffle_green = this.add.sprite(193.5, 276.5, "petshoppuffles", "petshoppuffles/green/green0001");
		petshop_puffle_green.setOrigin(0, 0);

		// petshop_puffle_green_eyes
		const petshop_puffle_green_eyes = this.add.sprite(212.5, 342.5, "petshoppuffles", "petshoppuffles/green_eyes/green_eyes0001");
		petshop_puffle_green_eyes.setOrigin(0, 0);

		// petshop_puffle_bluedog
		const petshop_puffle_bluedog = this.add.sprite(235.0, 292.0, "petshoppuffles", "petshoppuffles/bluedog/bluedog0001");
		petshop_puffle_bluedog.setOrigin(0, 0);

		// petshop_puffle_bluedog_eyes
		const petshop_puffle_bluedog_eyes = this.add.sprite(242.0, 357.0, "petshoppuffles", "petshoppuffles/bluedog_eyes/bluedog_eyes0001");
		petshop_puffle_bluedog_eyes.setOrigin(0, 0);

		// petshop_puffle_blue
		const petshop_puffle_blue = this.add.sprite(194.5, 332.5, "petshoppuffles", "petshoppuffles/blue/blue0001");
		petshop_puffle_blue.setOrigin(0, 0);

		// petshop_puffle_blue_eyes
		const petshop_puffle_blue_eyes = this.add.sprite(215.5, 398.5, "petshoppuffles", "petshoppuffles/blue_eyes/blue_eyes0001");
		petshop_puffle_blue_eyes.setOrigin(0, 0);

		// petshop_puffle_orangecat
		const petshop_puffle_orangecat = this.add.sprite(298.5, 301.0, "petshoppuffles", "petshoppuffles/orangecat/orangecat0001");
		petshop_puffle_orangecat.setOrigin(0, 0);

		// petshop_puffle_orangecat_eyes
		const petshop_puffle_orangecat_eyes = this.add.sprite(303.5, 367.0, "petshoppuffles", "petshoppuffles/orangecat_eyes/orangecat_eyes0001");
		petshop_puffle_orangecat_eyes.setOrigin(0, 0);

		// petshop_puffle_red
		const petshop_puffle_red = this.add.sprite(345.0, 297.5, "petshoppuffles", "petshoppuffles/red/red0001");
		petshop_puffle_red.setOrigin(0, 0);

		// petshop_puffle_red_eyes
		const petshop_puffle_red_eyes = this.add.sprite(364.0, 363.5, "petshoppuffles", "petshoppuffles/red_eyes/red_eyes0001");
		petshop_puffle_red_eyes.setOrigin(0, 0);

		// petshop_house_light
		const petshop_house_light = this.add.sprite(-270.0, 189.5, "petshoppuffles", "petshoppuffles/houseLight/houseLight0001");
		petshop_house_light.setOrigin(0, 0);

		// petshop_sign_adopt
		const petshop_sign_adopt = this.add.sprite(225.6, 81.9, "petshop", "DefineSprite_629/DefineSprite_629_0001");
		petshop_sign_adopt.setOrigin(0, 0);

		// petshop_puffle_orange
		const petshop_puffle_orange = this.add.sprite(302.5, 93.0, "petshoppuffles", "petshoppuffles/orange/orange0001");
		petshop_puffle_orange.setOrigin(0, 0);

		// petshop_puffle_pink
		const petshop_puffle_pink = this.add.sprite(219.5, 109.5, "petshoppuffles", "petshoppuffles/pink/pink0001");
		petshop_puffle_pink.setOrigin(0, 0);

		// petshop_puffle_pink_eyes
		const petshop_puffle_pink_eyes = this.add.sprite(247.5, 175.5, "petshoppuffles", "petshoppuffles/pink_eyes/pink_eyes0001");
		petshop_puffle_pink_eyes.setOrigin(0, 0);

		// petshop_black
		const petshop_black = this.add.image(386.4, 132.7, "petshop", "petshop_black_idle_0001");
		petshop_black.setOrigin(0, 0);

		// petshop_black_2
		const petshop_black_2 = this.add.sprite(396.7, 153.5, "petshop", "petshop_black_2_idle_0001");
		petshop_black_2.setOrigin(0, 0);

		// petshop_background_650
		const petshop_background_650 = this.add.image(404, 503.5, "petshop", "DefineSprite_650");
		petshop_background_650.setOrigin(0, 0);

		// petshop_rug_puffles
		const petshop_rug_puffles = this.add.sprite(539.4, 570.1, "petshop", "DefineSprite_675/DefineSprite_675_0001");
		petshop_rug_puffles.setOrigin(0, 0);

		// petshop_flying_berry
		const petshop_flying_berry = this.add.sprite(-49.8, 208.7, "petshop", "DefineSprite_682/DefineSprite_682_0001");
		petshop_flying_berry.setOrigin(0, 0);

		// petshop_685
		const petshop_685 = this.add.image(1389.4095, 549.2152, "petshop", "DefineSprite_685");
		petshop_685.setOrigin(0, 0);
		petshop_685.scaleX = 1.0577;
		petshop_685.scaleY = 1.019;
		petshop_685.angle = -2.4275;

		// petshop_687
		const petshop_687 = this.add.image(1479.6292, 505.2696, "petshop", "DefineSprite_687");
		petshop_687.setOrigin(0, 0);
		petshop_687.scaleX = 1.0827;
		petshop_687.scaleY = 1.0316;
		petshop_687.angle = 3.0221;

		// petshop_687_2
		const petshop_687_2 = this.add.image(1369.8506, 577.7812, "petshop", "DefineSprite_687");
		petshop_687_2.setOrigin(0, 0);
		petshop_687_2.scaleX = 1.0815;
		petshop_687_2.scaleY = 1.0305;
		petshop_687_2.angle = -5.6745;

		// petshop_689
		const petshop_689 = this.add.image(1118.2, 384.2, "petshop", "DefineSprite_689");
		petshop_689.setOrigin(0, 0);

		// petshop_693
		const petshop_693 = this.add.image(1114, 456.7, "petshop", "DefineSprite_693");
		petshop_693.setOrigin(0, 0);

		// petshop_692
		const petshop_692 = this.add.image(1308.1099, 443.5459, "petshop", "DefineSprite_692");
		petshop_692.setOrigin(0, 0);
		petshop_692.scaleX = 1.0493;
		petshop_692.scaleY = 1.0226;
		petshop_692.angle = -2.0021;

		// petshop_692_2
		const petshop_692_2 = this.add.image(1331.1, 438.2, "petshop", "DefineSprite_692");
		petshop_692_2.setOrigin(0, 0);
		petshop_692_2.scaleX = 1.05;
		petshop_692_2.scaleY = 1.0233;

		// petshop_692_3
		const petshop_692_3 = this.add.image(1352.9823, 431.9466, "petshop", "DefineSprite_692");
		petshop_692_3.setOrigin(0, 0);
		petshop_692_3.scaleX = 1.0498;
		petshop_692_3.scaleY = 1.0231;
		petshop_692_3.angle = 2.5086;

		// petshop_692_4
		const petshop_692_4 = this.add.image(1373.0403, 424.1684, "petshop", "DefineSprite_692");
		petshop_692_4.setOrigin(0, 0);
		petshop_692_4.scaleX = 1.0499;
		petshop_692_4.scaleY = 1.0232;
		petshop_692_4.angle = 1.2556;

		// petshop_692_5
		const petshop_692_5 = this.add.image(1409.8844, 523.7614, "petshop", "DefineSprite_692");
		petshop_692_5.setOrigin(0, 0);
		petshop_692_5.scaleX = 1.0491;
		petshop_692_5.scaleY = 1.0224;
		petshop_692_5.angle = 0.5128;

		// petshop_692_6
		const petshop_692_6 = this.add.image(1433.6982, 515.2275, "petshop", "DefineSprite_692");
		petshop_692_6.setOrigin(0, 0);
		petshop_692_6.scaleX = 1.0491;
		petshop_692_6.scaleY = 1.0224;
		petshop_692_6.angle = 0.8374;

		// petshop_692_7
		const petshop_692_7 = this.add.image(1458.1507, 506.5547, "petshop", "DefineSprite_692");
		petshop_692_7.setOrigin(0, 0);
		petshop_692_7.scaleX = 1.049;
		petshop_692_7.scaleY = 1.0223;
		petshop_692_7.angle = 1.5561;

		// petshop_695
		const petshop_695 = this.add.image(1349.1, 491.5, "petshop", "DefineSprite_695");
		petshop_695.setOrigin(0, 0);

		// petshop_700
		const petshop_700 = this.add.image(1218.5, 472.1, "petshop", "DefineSprite_700");
		petshop_700.setOrigin(0, 0);

		// petshop_702
		const petshop_702 = this.add.image(1245.5, 420.5, "petshop", "DefineSprite_702");
		petshop_702.setOrigin(0, 0);

		// petshop_704
		const petshop_704 = this.add.image(1181.5, 690.5, "petshop", "DefineSprite_704");
		petshop_704.setOrigin(0, 0);

		// petshop_book
		const petshop_book = this.add.image(195.8, 424, "petshop", "Shape_721");
		petshop_book.setOrigin(0, 0);
		petshop_book.alpha = 0.001;

		// petshop_book_up
		const petshop_book_up = this.add.image(166, 427.3, "petshop", "DefineSprite_712");
		petshop_book_up.setOrigin(0, 0);

		// petshop_book_down_over
		const petshop_book_down_over = this.add.sprite(157.8211, 427.0649, "petshop", "DefineSprite_720/DefineSprite_720_0001");
		petshop_book_down_over.setOrigin(0, 0);
		petshop_book_down_over.visible = false;

		// petshop_725
		const petshop_725 = this.add.image(941.8, 812.7, "petshop", "DefineSprite_725");
		petshop_725.setOrigin(0, 0);

		// petshop_727
		const petshop_727 = this.add.image(913, 740.4, "petshop", "DefineSprite_727");
		petshop_727.setOrigin(0, 0);

		// petshop_729
		const petshop_729 = this.add.image(427.7, 368.7, "petshop", "DefineSprite_729");
		petshop_729.setOrigin(0, 0);

		// petshop_731
		const petshop_731 = this.add.image(856, 367.7, "petshop", "DefineSprite_731");
		petshop_731.setOrigin(0, 0);

		// petshop_733
		const petshop_733 = this.add.image(890.8, 409.2, "petshop", "DefineSprite_733");
		petshop_733.setOrigin(0, 0);

		// petshop_hotel_btn
		const petshop_hotel_btn = this.add.image(-184, 198, "petshop", "Shape_738");
		petshop_hotel_btn.setOrigin(0, 0);
		petshop_hotel_btn.alpha = 0.001;

		// petshop_hotel_btn_up
		const petshop_hotel_btn_up = this.add.image(5.4, 374.4, "petshop", "DefineSprite_735");
		petshop_hotel_btn_up.setOrigin(0, 0);

		// petshop_hotel_btn_down_over
		const petshop_hotel_btn_down_over = this.add.image(5.6, 358.6, "petshop", "DefineSprite_737");
		petshop_hotel_btn_down_over.setOrigin(0, 0);
		petshop_hotel_btn_down_over.visible = false;

		// petshop_hotel_entrance_743
		const petshop_hotel_entrance_743 = this.add.image(-196.7, 193.8, "petshop", "DefineSprite_743");
		petshop_hotel_entrance_743.setOrigin(0, 0);

		// petshop_746
		const petshop_746 = this.add.image(181, 482.6, "petshop", "DefineSprite_746");
		petshop_746.setOrigin(0, 0);

		// petshop_748
		const petshop_748 = this.add.image(180.1, 625.5, "petshop", "DefineSprite_748");
		petshop_748.setOrigin(0, 0);

		// petshop_750
		const petshop_750 = this.add.image(194.5, 768.7, "petshop", "DefineSprite_750");
		petshop_750.setOrigin(0, 0);

		// petshop_752
		const petshop_752 = this.add.image(472.3, 743.4, "petshop", "DefineSprite_752");
		petshop_752.setOrigin(0, 0);

		// petshop_754
		const petshop_754 = this.add.image(518.5, 753.4, "petshop", "DefineSprite_754");
		petshop_754.setOrigin(0, 0);

		// petshop_foreground
		const petshop_foreground = this.add.image(-136.6, -41.6, "petshop", "DefineSprite_760");
		petshop_foreground.setOrigin(0, 0);

		// petshop_puffle_director
		const petshop_puffle_director = this.add.image(-101, -1, "petshop", "petshop_puffle_director_idle_0001");
		petshop_puffle_director.setOrigin(0, 0);

		// petshop_adopt_button
		const petshop_adopt_button = this.add.image(185.2, 66.8, "petshop", "Shape_763");
		petshop_adopt_button.setOrigin(0, 0);
		petshop_adopt_button.alpha = 0.001;

		// petshop_clip_board_button
		const petshop_clip_board_button = this.add.image(1365.8, 818.3, "petshop", "Shape_417");
		petshop_clip_board_button.setOrigin(0, 0);
		petshop_clip_board_button.alpha = 0.001;

		// petshop_clip_board_button_up
		const petshop_clip_board_button_up = this.add.image(1372.5, 830.4, "petshop", "Shape_765");
		petshop_clip_board_button_up.setOrigin(0, 0);

		// petshop_clip_board_button_down_over
		const petshop_clip_board_button_down_over = this.add.image(1367.4, 826.2, "petshop", "Shape_768");
		petshop_clip_board_button_down_over.setOrigin(0, 0);
		petshop_clip_board_button_down_over.visible = false;

		// petshop_clip_board_button_up_2
		const petshop_clip_board_button_up_2 = this.add.image(1375.9995, 834.0008, "petshop", "DefineSprite_767");
		petshop_clip_board_button_up_2.setOrigin(0, 0);
		petshop_clip_board_button_up_2.angle = -0.0009;

		// petshop_clip_board_button_down_over_2
		const petshop_clip_board_button_down_over_2 = this.add.image(1369.5925, 832.425, "petshop", "DefineSprite_767");
		petshop_clip_board_button_down_over_2.setOrigin(0, 0);
		petshop_clip_board_button_down_over_2.scaleX = 1.1;
		petshop_clip_board_button_down_over_2.scaleY = 1.1;
		petshop_clip_board_button_down_over_2.angle = -2.0001;
		petshop_clip_board_button_down_over_2.visible = false;

		// petshop_catalogue_button
		const petshop_catalogue_button = this.add.image(1329.1, 682, "petshop", "Shape_771");
		petshop_catalogue_button.setOrigin(0, 0);
		petshop_catalogue_button.alpha = 0.001;

		// petshop_catalogue_button_down_over
		const petshop_catalogue_button_down_over = this.add.image(1329.1, 682, "petshop", "Shape_771");
		petshop_catalogue_button_down_over.setOrigin(0, 0);
		petshop_catalogue_button_down_over.visible = false;

		// petshop_catalogue_button_up
		const petshop_catalogue_button_up = this.add.image(1370, 682, "petshop", "Shape_770");
		petshop_catalogue_button_up.setOrigin(0, 0);

		// petshop_block
		const petshop_block = this.add.sprite(0, 0, "petshop", "DefineSprite_790/DefineSprite_790_0001");
		petshop_block.setOrigin(0, 0);
		petshop_block.visible = false;

		// petshop_plaza_trigger
		const petshop_plaza_trigger = this.add.image(590, 260, "petshop", "DefineSprite_792");
		petshop_plaza_trigger.setOrigin(0, 0);
		petshop_plaza_trigger.visible = false;

		// petshop_park_trigger
		const petshop_park_trigger = this.add.image(1298, 456, "petshop", "DefineSprite_794");
		petshop_park_trigger.setOrigin(0, 0);
		petshop_park_trigger.visible = false;

		// petshop_cannon_trigger
		const petshop_cannon_trigger = this.add.image(1068, 372, "petshop", "DefineSprite_796");
		petshop_cannon_trigger.setOrigin(0, 0);
		petshop_cannon_trigger.visible = false;

		// petshop_adopt_trigger
		const petshop_adopt_trigger = this.add.image(225, 371, "petshop", "DefineSprite_798");
		petshop_adopt_trigger.setOrigin(0, 0);
		petshop_adopt_trigger.visible = false;
		this.physics.add.existing(petshop_adopt_trigger);

		// petshop_hotel
		const petshop_hotel = this.add.image(-20, 599.4, "petshop", "DefineSprite_800");
		petshop_hotel.setOrigin(0, 0);
		petshop_hotel.visible = false;

		// petshop_pufflescape_trigger
		const petshop_pufflescape_trigger = this.add.image(900, 313.1, "petshop", "DefineSprite_802");
		petshop_pufflescape_trigger.setOrigin(0, 0);
		petshop_pufflescape_trigger.visible = false;

		// petshop_gold_berry
		const petshop_gold_berry = this.add.image(562, 418, "petshop", "DefineSprite_804");
		petshop_gold_berry.setOrigin(0, 0);
		petshop_gold_berry.visible = false;

		// petshop_definesprite_272_az_01_puffles
		const petshop_definesprite_272_az_01_puffles = this.add.image(-60, -88.1, "petshop", "DefineSprite_272_AZ_01_Puffles/DefineSprite_272_AZ_01_Puffles_0001");
		petshop_definesprite_272_az_01_puffles.setOrigin(0, 0);

		// petshop_definesprite_239_az_02_puffles
		const petshop_definesprite_239_az_02_puffles = this.add.image(-90.7, -86.6, "petshop", "DefineSprite_239_AZ_02_Puffles/DefineSprite_239_AZ_02_Puffles_0001");
		petshop_definesprite_239_az_02_puffles.setOrigin(0, 0);

		// petshop_definesprite_191_az_03_puffles
		const petshop_definesprite_191_az_03_puffles = this.add.image(-60, -60, "petshop", "DefineSprite_191_AZ_03_Puffles/DefineSprite_191_AZ_03_Puffles_0001");
		petshop_definesprite_191_az_03_puffles.setOrigin(0, 0);

		// petshop_definesprite_125_az_04_puffles
		const petshop_definesprite_125_az_04_puffles = this.add.image(-60, -122.3, "petshop", "DefineSprite_125_AZ_04_Puffles/DefineSprite_125_AZ_04_Puffles_0001");
		petshop_definesprite_125_az_04_puffles.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_rollerscape_button_down_over_animation",
			"phaserAnimationKey": "petshop_rollerscape_button_down_over_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_316/DefineSprite_316_",
			"frames": Array.from({ length: 70 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_cannon_button_down_over_animation",
			"phaserAnimationKey": "petshop_puffle_cannon_button_down_over_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_354/DefineSprite_354_",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_cannon_button_down_over_2_animation",
			"phaserAnimationKey": "petshop_puffle_cannon_button_down_over_2_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_412/DefineSprite_412_",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_2_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_2_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_2_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_3_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_3_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_3_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_4_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_4_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_4_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_5_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_5_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_5_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_6_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_6_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_6_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_7_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_7_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_7_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_8_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_8_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_8_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_9_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_9_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_9_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_10_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_10_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_10_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_11_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_11_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_11_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_12_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_12_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_12_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_13_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_13_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_13_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_14_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_14_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_14_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_15_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_15_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_15_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_16_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_16_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_16_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_17_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_17_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_17_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_18_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_18_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_18_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_19_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_19_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_19_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_20_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_20_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_20_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_21_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_21_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_21_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_22_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_22_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_22_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_23_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_23_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_23_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_24_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_24_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_24_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_25_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_25_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_25_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_26_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_26_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_26_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_27_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_27_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_27_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_28_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_28_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_28_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_29_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_29_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_29_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_30_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_30_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_30_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_31_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_31_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_31_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_32_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_32_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_32_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_33_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_33_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_33_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_34_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_34_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_34_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_35_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_35_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_35_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_36_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_36_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_36_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_37_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_37_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_37_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_38_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_38_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_38_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_39_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_39_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_39_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_40_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_40_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_40_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_41_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_41_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_41_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_42_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_42_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_42_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_43_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_43_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_43_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_44_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_44_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_44_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_45_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_45_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_45_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_47_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_47_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_47_idle_",
			"frames": Array.from({ length: 350 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_48_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_48_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_48_idle_",
			"frames": Array.from({ length: 350 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_49_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_49_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_49_idle_",
			"frames": Array.from({ length: 350 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_black_2_idle",
			"phaserAnimationKey": "petshop_black_2_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_black_2_idle_",
			"frames": Array.from({ length: 67 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_book_down_over_animation",
			"phaserAnimationKey": "petshop_book_down_over_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_720/DefineSprite_720_",
			"frames": Array.from({ length: 9 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		petshop_goldberrymachine_2.play("petshop_goldberrymachine_2_idle_play");
		petshop_goldberrymachine_3.play("petshop_goldberrymachine_3_idle_play");
		petshop_goldberrymachine_4.play("petshop_goldberrymachine_4_idle_play");
		petshop_goldberrymachine_5.play("petshop_goldberrymachine_5_idle_play");
		petshop_goldberrymachine_6.play("petshop_goldberrymachine_6_idle_play");
		petshop_goldberrymachine_7.play("petshop_goldberrymachine_7_idle_play");
		petshop_goldberrymachine_8.play("petshop_goldberrymachine_8_idle_play");
		petshop_goldberrymachine_9.play("petshop_goldberrymachine_9_idle_play");
		petshop_goldberrymachine_10.play("petshop_goldberrymachine_10_idle_play");
		petshop_goldberrymachine_11.play("petshop_goldberrymachine_11_idle_play");
		petshop_goldberrymachine_12.play("petshop_goldberrymachine_12_idle_play");
		petshop_goldberrymachine_13.play("petshop_goldberrymachine_13_idle_play");
		petshop_goldberrymachine_14.play("petshop_goldberrymachine_14_idle_play");
		petshop_goldberrymachine_15.play("petshop_goldberrymachine_15_idle_play");
		petshop_goldberrymachine_16.play("petshop_goldberrymachine_16_idle_play");
		petshop_goldberrymachine_17.play("petshop_goldberrymachine_17_idle_play");
		petshop_goldberrymachine_18.play("petshop_goldberrymachine_18_idle_play");
		petshop_goldberrymachine_19.play("petshop_goldberrymachine_19_idle_play");
		petshop_goldberrymachine_20.play("petshop_goldberrymachine_20_idle_play");
		petshop_goldberrymachine_21.play("petshop_goldberrymachine_21_idle_play");
		petshop_goldberrymachine_22.play("petshop_goldberrymachine_22_idle_play");
		petshop_goldberrymachine_23.play("petshop_goldberrymachine_23_idle_play");
		petshop_goldberrymachine_24.play("petshop_goldberrymachine_24_idle_play");
		petshop_goldberrymachine_25.play("petshop_goldberrymachine_25_idle_play");
		petshop_goldberrymachine_26.play("petshop_goldberrymachine_26_idle_play");
		petshop_goldberrymachine_27.play("petshop_goldberrymachine_27_idle_play");
		petshop_goldberrymachine_28.play("petshop_goldberrymachine_28_idle_play");
		petshop_goldberrymachine_29.play("petshop_goldberrymachine_29_idle_play");
		petshop_goldberrymachine_30.play("petshop_goldberrymachine_30_idle_play");
		petshop_goldberrymachine_31.play("petshop_goldberrymachine_31_idle_play");
		petshop_goldberrymachine_32.play("petshop_goldberrymachine_32_idle_play");
		petshop_goldberrymachine_33.play("petshop_goldberrymachine_33_idle_play");
		petshop_goldberrymachine_34.play("petshop_goldberrymachine_34_idle_play");
		petshop_goldberrymachine_35.play("petshop_goldberrymachine_35_idle_play");
		petshop_goldberrymachine_36.play("petshop_goldberrymachine_36_idle_play");
		petshop_goldberrymachine_37.play("petshop_goldberrymachine_37_idle_play");
		petshop_goldberrymachine_38.play("petshop_goldberrymachine_38_idle_play");
		petshop_goldberrymachine_39.play("petshop_goldberrymachine_39_idle_play");
		petshop_goldberrymachine_40.play("petshop_goldberrymachine_40_idle_play");
		petshop_goldberrymachine_41.play("petshop_goldberrymachine_41_idle_play");
		petshop_goldberrymachine_42.play("petshop_goldberrymachine_42_idle_play");
		petshop_goldberrymachine_43.play("petshop_goldberrymachine_43_idle_play");
		petshop_goldberrymachine_44.play("petshop_goldberrymachine_44_idle_play");
		petshop_goldberrymachine_45.play("petshop_goldberrymachine_45_idle_play");
		petshop_goldberrymachine_47.play("petshop_goldberrymachine_47_idle_play");
		petshop_goldberrymachine_48.play("petshop_goldberrymachine_48_idle_play");
		petshop_goldberrymachine_49.play("petshop_goldberrymachine_49_idle_play");
		petshop_black_2.play("petshop_black_2_idle_play");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_bounce",
			"phaserAnimationKey": "petshop_puffle_white_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white/white",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_white_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white/white",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 59).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_bounce_end",
			"phaserAnimationKey": "petshop_puffle_white_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white/white",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 62).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_white_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white_eyes/white_eyes",
			"frames": Array.from({ length: 55 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_bounce",
			"phaserAnimationKey": "petshop_puffle_purple_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple/purple",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_purple_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple/purple",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_bounce_end",
			"phaserAnimationKey": "petshop_puffle_purple_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple/purple",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_purple_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple_eyes/purple_eyes",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_bounce",
			"phaserAnimationKey": "petshop_puffle_yellow_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow/yellow",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_yellow_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow/yellow",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_bounce_end",
			"phaserAnimationKey": "petshop_puffle_yellow_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow/yellow",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_yellow_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow_eyes/yellow_eyes",
			"frames": Array.from({ length: 59 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_bounce",
			"phaserAnimationKey": "petshop_puffle_brown_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown/brown",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_brown_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown/brown",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_bounce_end",
			"phaserAnimationKey": "petshop_puffle_brown_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown/brown",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_brown_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown_eyes/brown_eyes",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_bounce",
			"phaserAnimationKey": "petshop_puffle_green_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green/green",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_green_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green/green",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_bounce_end",
			"phaserAnimationKey": "petshop_puffle_green_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green/green",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_green_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green_eyes/green_eyes",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_bounce",
			"phaserAnimationKey": "petshop_puffle_bluedog_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog/bluedog",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_bluedog_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog/bluedog",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_bounce_end",
			"phaserAnimationKey": "petshop_puffle_bluedog_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog/bluedog",
			"frames": Array.from({ length: 26 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_bluedog_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog_eyes/bluedog_eyes",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_bounce",
			"phaserAnimationKey": "petshop_puffle_blue_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue/blue",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_blue_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue/blue",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_bounce_end",
			"phaserAnimationKey": "petshop_puffle_blue_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue/blue",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_blue_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue_eyes/blue_eyes",
			"frames": Array.from({ length: 57 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_bounce",
			"phaserAnimationKey": "petshop_puffle_orangecat_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat/orangecat",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_orangecat_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat/orangecat",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_bounce_end",
			"phaserAnimationKey": "petshop_puffle_orangecat_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat/orangecat",
			"frames": Array.from({ length: 26 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_orangecat_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat_eyes/orangecat_eyes",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_bounce",
			"phaserAnimationKey": "petshop_puffle_red_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red/red",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_red_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red/red",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_bounce_end",
			"phaserAnimationKey": "petshop_puffle_red_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red/red",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_red_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red_eyes/red_eyes",
			"frames": Array.from({ length: 64 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orange_bounce",
			"phaserAnimationKey": "petshop_puffle_orange_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orange/orange",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orange_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_orange_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orange/orange",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orange_bounce_end",
			"phaserAnimationKey": "petshop_puffle_orange_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orange/orange",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_bounce",
			"phaserAnimationKey": "petshop_puffle_pink_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink/pink",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_pink_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink/pink",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_bounce_end",
			"phaserAnimationKey": "petshop_puffle_pink_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink/pink",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_pink_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink_eyes/pink_eyes",
			"frames": Array.from({ length: 62 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		petshop_puffle_white_eyes.play("petshop_puffle_white_eyes_idle_play");
		petshop_puffle_purple_eyes.play("petshop_puffle_purple_eyes_idle_play");
		petshop_puffle_yellow_eyes.play("petshop_puffle_yellow_eyes_idle_play");
		petshop_puffle_brown_eyes.play("petshop_puffle_brown_eyes_idle_play");
		petshop_puffle_green_eyes.play("petshop_puffle_green_eyes_idle_play");
		petshop_puffle_bluedog_eyes.play("petshop_puffle_bluedog_eyes_idle_play");
		petshop_puffle_blue_eyes.play("petshop_puffle_blue_eyes_idle_play");
		petshop_puffle_orangecat_eyes.play("petshop_puffle_orangecat_eyes_idle_play");
		petshop_puffle_red_eyes.play("petshop_puffle_red_eyes_idle_play");
		petshop_puffle_pink_eyes.play("petshop_puffle_pink_eyes_idle_play");
		// Creating animations ends here

		// pet_shop_walking_trigger
		const pet_shop_walking_trigger = this.physics.add.sprite(754, 472, "pet_shop_walking_trigger0002");
		pet_shop_walking_trigger.alpha = 0.001;
		pet_shop_walking_trigger.alphaTopLeft = 0.001;
		pet_shop_walking_trigger.alphaTopRight = 0.001;
		pet_shop_walking_trigger.alphaBottomLeft = 0.001;
		pet_shop_walking_trigger.alphaBottomRight = 0.001;
		pet_shop_walking_trigger.body.setSize(1520, 960, false);

		// pet_shop_plaza_trigger
		const pet_shop_plaza_trigger = this.physics.add.sprite(738, 245, "petshop", "Trigger_pet_shop_plaza_trigger");
		pet_shop_plaza_trigger.scaleX = 0.654237325370535;
		pet_shop_plaza_trigger.scaleY = 0.7811142450600612;
		pet_shop_plaza_trigger.alpha = 0.001;
		pet_shop_plaza_trigger.alphaTopLeft = 0.001;
		pet_shop_plaza_trigger.alphaTopRight = 0.001;
		pet_shop_plaza_trigger.alphaBottomLeft = 0.001;
		pet_shop_plaza_trigger.alphaBottomRight = 0.001;
		pet_shop_plaza_trigger.body.setSize(360, 80, false);

		// pet_shop_puffle_hotel_trigger
		const pet_shop_puffle_hotel_trigger = this.physics.add.sprite(26, 644, "petshop", "Trigger_pet_shop_puffle_hotel_trigger");
		pet_shop_puffle_hotel_trigger.scaleX = 0.5549829961000735;
		pet_shop_puffle_hotel_trigger.scaleY = 0.2430630579274894;
		pet_shop_puffle_hotel_trigger.alpha = 0.001;
		pet_shop_puffle_hotel_trigger.alphaTopLeft = 0.001;
		pet_shop_puffle_hotel_trigger.alphaTopRight = 0.001;
		pet_shop_puffle_hotel_trigger.alphaBottomLeft = 0.001;
		pet_shop_puffle_hotel_trigger.alphaBottomRight = 0.001;
		pet_shop_puffle_hotel_trigger.body.setSize(260, 411, false);

		// pet_shop_puffle_park_trigger_png
		const pet_shop_puffle_park_trigger_png = this.physics.add.sprite(1468, 433, "petshop", "Trigger_pet_shop_puffle_park_trigger");
		pet_shop_puffle_park_trigger_png.alpha = 0.001;
		pet_shop_puffle_park_trigger_png.alphaTopLeft = 0.001;
		pet_shop_puffle_park_trigger_png.alphaTopRight = 0.001;
		pet_shop_puffle_park_trigger_png.alphaBottomLeft = 0.001;
		pet_shop_puffle_park_trigger_png.alphaBottomRight = 0.001;
		pet_shop_puffle_park_trigger_png.body.setSize(220, 119, false);

		this.collisionMap = this.createCollisionMap(this, 754, 472, "pet_shop_walking_trigger0002");

		this.houseLight = petshop_house_light;
		this.puffles = {
			white: { sprite: petshop_puffle_white, eyes: petshop_puffle_white_eyes },
			purple: { sprite: petshop_puffle_purple, eyes: petshop_puffle_purple_eyes },
			yellow: { sprite: petshop_puffle_yellow, eyes: petshop_puffle_yellow_eyes },
			brown: { sprite: petshop_puffle_brown, eyes: petshop_puffle_brown_eyes },
			green: { sprite: petshop_puffle_green, eyes: petshop_puffle_green_eyes },
			bluedog: { sprite: petshop_puffle_bluedog, eyes: petshop_puffle_bluedog_eyes },
			blue: { sprite: petshop_puffle_blue, eyes: petshop_puffle_blue_eyes },
			orangecat: { sprite: petshop_puffle_orangecat, eyes: petshop_puffle_orangecat_eyes },
			red: { sprite: petshop_puffle_red, eyes: petshop_puffle_red_eyes },
			orange: { sprite: petshop_puffle_orange, eyes: null },
			pink: { sprite: petshop_puffle_pink, eyes: petshop_puffle_pink_eyes }
		};

		// petshop_cannon_game_trigger
		const petshop_cannon_game_trigger = this.add.rectangle(1231.1, 436, 326.2, 128);
		petshop_cannon_game_trigger.alpha = 0.001;
		petshop_cannon_game_trigger.isFilled = true;
		this.physics.add.existing(petshop_cannon_game_trigger);

		// petshop_pufflescape_game_trigger
		const petshop_pufflescape_game_trigger = this.add.rectangle(1012.5, 379.2, 225.1, 132.3);
		petshop_pufflescape_game_trigger.alpha = 0.001;
		petshop_pufflescape_game_trigger.isFilled = true;
		this.physics.add.existing(petshop_pufflescape_game_trigger);

		// Setting triggers starts here
		this.triggers.push([pet_shop_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pet_shop_plaza_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([pet_shop_puffle_hotel_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY);
		}]);

		this.triggers.push([pet_shop_puffle_park_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_PARK);
		}]);

		this.triggers.push([petshop_adopt_trigger, () => {
			onCatalogTrigger(this, SCENE_CATALOG_ADOPT);
		}]);
		this.triggers.push([petshop_cannon_game_trigger, () => {
			onGameTrigger(this, "petshop_cannon_game_trigger");
		}]);

		this.triggers.push([petshop_pufflescape_game_trigger, () => {
			onGameTrigger(this, "petshop_pufflescape_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		petshop_rollerscape_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_puffle_cannon_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_plaza_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_door_park_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_gold_berry_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_book.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_hotel_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_adopt_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_clip_board_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshop_catalogue_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, petshop_puffle_cannon_button, "cannon_hint", 1220, 104);
		addHint(this, petshop_rollerscape_button, "pufflescape_hint", 1002, 84);

		petshop_adopt_button.on("pointerover", () => {
			startPuffleBounce(this);
		});

		petshop_adopt_button.on("pointerout", () => {
			stopPuffleBounce(this);
		});

		petshop_rollerscape_button.on("pointerover", () => {
			petshop_rollerscape_button_up.visible = false;
			petshop_rollerscape_button_down_over.visible = true;
			petshop_rollerscape_button_down_over.play("petshop_rollerscape_button_down_over_animation_play");
			this.audioManager.play("petshop_sound_311");
			this.audioManager.play("petshop_sound_313");
			this.audioManager.play("petshop_sound_315");
		});

		petshop_rollerscape_button.on("pointerout", () => {
			petshop_rollerscape_button_up.visible = true;
			petshop_rollerscape_button_down_over.visible = false;
			petshop_rollerscape_button_down_over.stop();
		});

		petshop_puffle_cannon_button.on("pointerover", () => {
			petshop_puffle_cannon_button_up.visible = false;
			petshop_puffle_cannon_button_up_2.visible = false;
			petshop_puffle_cannon_button_down_over.visible = true;
			petshop_puffle_cannon_button_down_over.play("petshop_puffle_cannon_button_down_over_animation_play");
			petshop_puffle_cannon_button_down_over_2.visible = true;
			petshop_puffle_cannon_button_down_over_2.play("petshop_puffle_cannon_button_down_over_2_animation_play");
			this.audioManager.play("petshop_sound_411");
		});

		petshop_puffle_cannon_button.on("pointerout", () => {
			petshop_puffle_cannon_button_up.visible = true;
			petshop_puffle_cannon_button_up_2.visible = true;
			petshop_puffle_cannon_button_down_over.visible = false;
			petshop_puffle_cannon_button_down_over.stop();
			petshop_puffle_cannon_button_down_over_2.visible = false;
			petshop_puffle_cannon_button_down_over_2.stop();
			this.audioManager.play("petshop_sfx_cannonend");
		});

		petshop_plaza_button.on("pointerover", () => {
			petshop_plaza_button_up.visible = false;
			petshop_plaza_button_down_over.visible = true;
			this.audioManager.play("petshop_sfx_DoorMiddleOpen");
		});

		petshop_plaza_button.on("pointerout", () => {
			petshop_plaza_button_up.visible = true;
			petshop_plaza_button_down_over.visible = false;
			this.audioManager.play("petshop_sfx_DoorMiddleClose");
		});

		petshop_door_park_button.on("pointerover", () => {
			petshop_door_park_button_up.visible = false;
			petshop_door_park_button_up_2.visible = false;
			petshop_door_park_button_down_over.visible = true;
			petshop_door_park_button_down_over_2.visible = true;
			petshop_door_park_button_down_over_3.visible = true;
			this.audioManager.play("petshop_sfx_DoorRightOpen");
		});

		petshop_door_park_button.on("pointerout", () => {
			petshop_door_park_button_up.visible = true;
			petshop_door_park_button_up_2.visible = true;
			petshop_door_park_button_down_over.visible = false;
			petshop_door_park_button_down_over_2.visible = false;
			petshop_door_park_button_down_over_3.visible = false;
			this.audioManager.play("petshop_sfx_DoorRightClose");
		});

		petshop_gold_berry_btn.on("pointerover", () => {
			petshop_gold_berry_btn_up.visible = false;
			petshop_gold_berry_btn_down_over.visible = true;
			petshop_spout.setFrame("DefineSprite_513/DefineSprite_513_0011");
		});

		petshop_gold_berry_btn.on("pointerout", () => {
			petshop_gold_berry_btn_up.visible = true;
			petshop_gold_berry_btn_down_over.visible = false;
			petshop_spout.setFrame("DefineSprite_513/DefineSprite_513_0001");
		});

		petshop_book.on("pointerover", () => {
			petshop_book_up.visible = false;
			petshop_book_down_over.visible = true;
			petshop_book_down_over.play("petshop_book_down_over_animation_play");
		});

		petshop_book.on("pointerout", () => {
			petshop_book_up.visible = true;
			petshop_book_down_over.visible = false;
			petshop_book_down_over.stop();
		});

		petshop_hotel_btn.on("pointerover", () => {
			petshop_hotel_btn_up.visible = false;
			petshop_hotel_btn_down_over.visible = true;
			this.audioManager.play("petshop_sfx_DoorPetOpen");
		});

		petshop_hotel_btn.on("pointerout", () => {
			petshop_hotel_btn_up.visible = true;
			petshop_hotel_btn_down_over.visible = false;
			this.audioManager.play("petshop_sfx_DoorPetClose");
		});

		petshop_clip_board_button.on("pointerover", () => {
			petshop_clip_board_button_up.visible = false;
			petshop_clip_board_button_up_2.visible = false;
			petshop_clip_board_button_down_over.visible = true;
			petshop_clip_board_button_down_over_2.visible = true;
		});

		petshop_clip_board_button.on("pointerout", () => {
			petshop_clip_board_button_up.visible = true;
			petshop_clip_board_button_up_2.visible = true;
			petshop_clip_board_button_down_over.visible = false;
			petshop_clip_board_button_down_over_2.visible = false;
		});

		petshop_catalogue_button.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_PET_SHOP);
		});

		petshop_catalogue_button.on("pointerover", () => {
			petshop_catalogue_button_up.visible = false;
			petshop_catalogue_button_down_over.visible = true;
		});

		petshop_catalogue_button.on("pointerout", () => {
			petshop_catalogue_button_up.visible = true;
			petshop_catalogue_button_down_over.visible = false;
		});

		petshop_book.on("pointerdown", () => {
			// TODO: showPuffleManual()
		});

		petshop_clip_board_button.on("pointerdown", () => {
			// TODO: showAdoptCatalogue()
		});
		// All interactive events end here

		this.audioManager.play(PET_SHOP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
