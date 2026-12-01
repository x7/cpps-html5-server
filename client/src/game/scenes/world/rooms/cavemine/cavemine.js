import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_CAVE_MINE, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_MINE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { CAVE_MINE_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"cavemine_sfx_LightOff.mp3",
	"cavemine_sfx_LightOn.mp3",
	"cavemine_sound_125.mp3",
	"cavemine_sound_126.mp3",
	"cavemine_sound_127.mp3",
	"cavemine_sound_156.mp3",
	"cavemine_sound_239.mp3",
	"cavemine_sound_402.mp3",
	"cavemine_sound_405.mp3",
	"cavemine_sound_495.mp3"
];

export class CaveMineScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CAVE_MINE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "cavemine",
			paths: ["assets/world/rooms/cavemine/cavemine-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "cave_mine_walking_trigger",
			"paths": ["assets/world/rooms/cavemine/cave_mine_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/cavemine/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": CAVE_MINE_ROOM_MUSIC,
			"paths": ["assets/world/rooms/cavemine/cave_mine_room_music.mp3"]
		});
	}

	createContent() {
		// cavemine_background_26
		const cavemine_background_26 = this.add.image(-141.5, -50, "cavemine", "DefineSprite_26");
		cavemine_background_26.setOrigin(0, 0);

		// cavemine_dig_sign_btn_down_over
		const cavemine_dig_sign_btn_down_over = this.add.image(609, 204.9, "cavemine", "Shape_27");
		cavemine_dig_sign_btn_down_over.setOrigin(0, 0);
		cavemine_dig_sign_btn_down_over.visible = false;

		// cavemine_dig_sign
		const cavemine_dig_sign = this.add.image(612.5, 208.4, "cavemine", "cavemine_dig_sign_idle_0001");
		cavemine_dig_sign.setOrigin(0, 0);

		// cavemine_dig_sign_btn
		const cavemine_dig_sign_btn = this.add.image(612.1, 207.9, "cavemine", "Shape_28");
		cavemine_dig_sign_btn.setOrigin(0, 0);
		cavemine_dig_sign_btn.alpha = 0.001;

		// cavemine_background_63
		const cavemine_background_63 = this.add.image(736.1, 286.2, "cavemine", "DefineSprite_63");
		cavemine_background_63.setOrigin(0, 0);

		// cavemine_enter_lake_btn
		const cavemine_enter_lake_btn = this.add.image(854, 222, "cavemine", "Shape_67");
		cavemine_enter_lake_btn.setOrigin(0, 0);
		cavemine_enter_lake_btn.alpha = 0.001;

		// cavemine_enter_lake_btn_up
		const cavemine_enter_lake_btn_up = this.add.image(818, -316.9, "cavemine", "DefineSprite_66");
		cavemine_enter_lake_btn_up.setOrigin(0, 0);

		// cavemine_enter_lake_btn_down_over
		const cavemine_enter_lake_btn_down_over = this.add.image(818, 223.1, "cavemine", "DefineSprite_66");
		cavemine_enter_lake_btn_down_over.setOrigin(0, 0);
		cavemine_enter_lake_btn_down_over.visible = false;

		// cavemine_item_box_btn
		const cavemine_item_box_btn = this.add.image(589, 369.9, "cavemine", "Shape_77");
		cavemine_item_box_btn.setOrigin(0, 0);
		cavemine_item_box_btn.alpha = 0.001;

		// cavemine_item_box_btn_up
		const cavemine_item_box_btn_up = this.add.image(589.9, 365.7488, "cavemine", "DefineSprite_71");
		cavemine_item_box_btn_up.setOrigin(0, 0);

		// cavemine_item_box_btn_down_over
		const cavemine_item_box_btn_down_over = this.add.image(582.701, 363.4423, "cavemine", "DefineSprite_71");
		cavemine_item_box_btn_down_over.setOrigin(0, 0);
		cavemine_item_box_btn_down_over.scaleX = 1.05;
		cavemine_item_box_btn_down_over.scaleY = 1.05;
		cavemine_item_box_btn_down_over.angle = -0.5004;
		cavemine_item_box_btn_down_over.visible = false;

		// cavemine_item_box_btn_up_2
		const cavemine_item_box_btn_up_2 = this.add.image(746.8, 395.2, "cavemine", "Shape_72");
		cavemine_item_box_btn_up_2.setOrigin(0, 0);

		// cavemine_item_box_btn_down_over_2
		const cavemine_item_box_btn_down_over_2 = this.add.image(748.5, 393.2, "cavemine", "Shape_75");
		cavemine_item_box_btn_down_over_2.setOrigin(0, 0);
		cavemine_item_box_btn_down_over_2.visible = false;

		// cavemine_item_box_btn_down_over_up
		const cavemine_item_box_btn_down_over_up = this.add.image(792.8, 396.7, "cavemine", "Shape_73");
		cavemine_item_box_btn_down_over_up.setOrigin(0, 0);

		// cavemine_item_box_btn_up_3
		const cavemine_item_box_btn_up_3 = this.add.image(822.9, 413.9, "cavemine", "Shape_74");
		cavemine_item_box_btn_up_3.setOrigin(0, 0);

		// cavemine_item_box_btn_down_over_3
		const cavemine_item_box_btn_down_over_3 = this.add.image(828.2, 413.3, "cavemine", "Shape_76");
		cavemine_item_box_btn_down_over_3.setOrigin(0, 0);
		cavemine_item_box_btn_down_over_3.visible = false;

		// cavemine_background_84
		const cavemine_background_84 = this.add.image(228.6328, -21.9808, "cavemine", "cavemine_background_84_idle_0001");
		cavemine_background_84.setOrigin(0, 0);
		cavemine_background_84.angle = -5.0001;

		// cavemine_background_84_2
		const cavemine_background_84_2 = this.add.sprite(240.8511, 14.0619, "cavemine", "cavemine_background_84_2_idle_0001");
		cavemine_background_84_2.setOrigin(0, 0);
		cavemine_background_84_2.angle = -5.0001;

		// cavemine_background_84_3
		const cavemine_background_84_3 = this.add.sprite(264.7599, 11.9701, "cavemine", "cavemine_background_84_3_idle_0001");
		cavemine_background_84_3.setOrigin(0, 0);
		cavemine_background_84_3.angle = -5.0001;

		// cavemine_background_84_4
		const cavemine_background_84_4 = this.add.sprite(288.6687, 9.8783, "cavemine", "cavemine_background_84_4_idle_0001");
		cavemine_background_84_4.setOrigin(0, 0);
		cavemine_background_84_4.angle = -5.0001;

		// cavemine_background_84_5
		const cavemine_background_84_5 = this.add.sprite(313.5737, 7.6994, "cavemine", "cavemine_background_84_5_idle_0001");
		cavemine_background_84_5.setOrigin(0, 0);
		cavemine_background_84_5.angle = -5.0001;

		// cavemine_background_84_6
		const cavemine_background_84_6 = this.add.sprite(336.4863, 5.6948, "cavemine", "cavemine_background_84_6_idle_0001");
		cavemine_background_84_6.setOrigin(0, 0);
		cavemine_background_84_6.angle = -5.0001;

		// cavemine_background_84_7
		const cavemine_background_84_7 = this.add.sprite(145.2158, 22.4291, "cavemine", "cavemine_background_84_7_idle_0001");
		cavemine_background_84_7.setOrigin(0, 0);
		cavemine_background_84_7.angle = -5.0001;

		// cavemine_background_84_8
		const cavemine_background_84_8 = this.add.sprite(169.1246, 20.3373, "cavemine", "cavemine_background_84_8_idle_0001");
		cavemine_background_84_8.setOrigin(0, 0);
		cavemine_background_84_8.angle = -5.0001;

		// cavemine_background_84_9
		const cavemine_background_84_9 = this.add.sprite(194.0296, 18.1584, "cavemine", "cavemine_background_84_9_idle_0001");
		cavemine_background_84_9.setOrigin(0, 0);
		cavemine_background_84_9.angle = -5.0001;

		// cavemine_background_84_10
		const cavemine_background_84_10 = this.add.sprite(216.9423, 16.1537, "cavemine", "cavemine_background_84_10_idle_0001");
		cavemine_background_84_10.setOrigin(0, 0);
		cavemine_background_84_10.angle = -5.0001;

		// cavemine_background_84_11
		const cavemine_background_84_11 = this.add.sprite(255.1131, 2.0156, "cavemine", "cavemine_background_84_11_idle_0001");
		cavemine_background_84_11.setOrigin(0, 0);
		cavemine_background_84_11.angle = -5.0001;

		// cavemine_background_84_12
		const cavemine_background_84_12 = this.add.sprite(279.0219, -0.0762, "cavemine", "cavemine_background_84_12_idle_0001");
		cavemine_background_84_12.setOrigin(0, 0);
		cavemine_background_84_12.angle = -5.0001;

		// cavemine_background_84_13
		const cavemine_background_84_13 = this.add.sprite(303.9269, -2.2552, "cavemine", "cavemine_background_84_13_idle_0001");
		cavemine_background_84_13.setOrigin(0, 0);
		cavemine_background_84_13.angle = -5.0001;

		// cavemine_background_84_14
		const cavemine_background_84_14 = this.add.sprite(326.8395, -4.2598, "cavemine", "cavemine_background_84_14_idle_0001");
		cavemine_background_84_14.setOrigin(0, 0);
		cavemine_background_84_14.angle = -5.0001;

		// cavemine_background_84_15
		const cavemine_background_84_15 = this.add.sprite(350.7483, -6.3516, "cavemine", "cavemine_background_84_15_idle_0001");
		cavemine_background_84_15.setOrigin(0, 0);
		cavemine_background_84_15.angle = -5.0001;

		// cavemine_background_84_16
		const cavemine_background_84_16 = this.add.sprite(159.4778, 10.3828, "cavemine", "cavemine_background_84_16_idle_0001");
		cavemine_background_84_16.setOrigin(0, 0);
		cavemine_background_84_16.angle = -5.0001;

		// cavemine_background_84_17
		const cavemine_background_84_17 = this.add.sprite(184.3828, 8.2038, "cavemine", "cavemine_background_84_17_idle_0001");
		cavemine_background_84_17.setOrigin(0, 0);
		cavemine_background_84_17.angle = -5.0001;

		// cavemine_background_84_18
		const cavemine_background_84_18 = this.add.sprite(207.2954, 6.1992, "cavemine", "cavemine_background_84_18_idle_0001");
		cavemine_background_84_18.setOrigin(0, 0);
		cavemine_background_84_18.angle = -5.0001;

		// cavemine_background_84_19
		const cavemine_background_84_19 = this.add.sprite(231.2043, 4.1074, "cavemine", "cavemine_background_84_19_idle_0001");
		cavemine_background_84_19.setOrigin(0, 0);
		cavemine_background_84_19.angle = -5.0001;

		// cavemine_background_84_20
		const cavemine_background_84_20 = this.add.sprite(135.569, 12.4746, "cavemine", "cavemine_background_84_20_idle_0001");
		cavemine_background_84_20.setOrigin(0, 0);
		cavemine_background_84_20.angle = -5.0001;

		// cavemine_background_84_21
		const cavemine_background_84_21 = this.add.sprite(274.2456, 21.7868, "cavemine", "cavemine_background_84_21_idle_0001");
		cavemine_background_84_21.setOrigin(0, 0);
		cavemine_background_84_21.angle = -5.0001;

		// cavemine_background_84_22
		const cavemine_background_84_22 = this.add.sprite(298.1544, 19.695, "cavemine", "cavemine_background_84_22_idle_0001");
		cavemine_background_84_22.setOrigin(0, 0);
		cavemine_background_84_22.angle = -5.0001;

		// cavemine_background_84_23
		const cavemine_background_84_23 = this.add.sprite(323.0594, 17.516, "cavemine", "cavemine_background_84_23_idle_0001");
		cavemine_background_84_23.setOrigin(0, 0);
		cavemine_background_84_23.angle = -5.0001;

		// cavemine_background_84_24
		const cavemine_background_84_24 = this.add.sprite(345.972, 15.5114, "cavemine", "cavemine_background_84_24_idle_0001");
		cavemine_background_84_24.setOrigin(0, 0);
		cavemine_background_84_24.angle = -5.0001;

		// cavemine_background_84_25
		const cavemine_background_84_25 = this.add.sprite(369.8809, 13.4196, "cavemine", "cavemine_background_84_25_idle_0001");
		cavemine_background_84_25.setOrigin(0, 0);
		cavemine_background_84_25.angle = -5.0001;

		// cavemine_background_84_26
		const cavemine_background_84_26 = this.add.sprite(178.6104, 30.154, "cavemine", "cavemine_background_84_26_idle_0001");
		cavemine_background_84_26.setOrigin(0, 0);
		cavemine_background_84_26.angle = -5.0001;

		// cavemine_background_84_27
		const cavemine_background_84_27 = this.add.sprite(203.5154, 27.975, "cavemine", "cavemine_background_84_27_idle_0001");
		cavemine_background_84_27.setOrigin(0, 0);
		cavemine_background_84_27.angle = -5.0001;

		// cavemine_background_84_28
		const cavemine_background_84_28 = this.add.sprite(226.428, 25.9704, "cavemine", "cavemine_background_84_28_idle_0001");
		cavemine_background_84_28.setOrigin(0, 0);
		cavemine_background_84_28.angle = -5.0001;

		// cavemine_background_84_29
		const cavemine_background_84_29 = this.add.sprite(250.3368, 23.8786, "cavemine", "cavemine_background_84_29_idle_0001");
		cavemine_background_84_29.setOrigin(0, 0);
		cavemine_background_84_29.angle = -5.0001;

		// cavemine_background_84_30
		const cavemine_background_84_30 = this.add.sprite(154.7015, 32.2458, "cavemine", "cavemine_background_84_30_idle_0001");
		cavemine_background_84_30.setOrigin(0, 0);
		cavemine_background_84_30.angle = -5.0001;

		// cavemine_background_84_31
		const cavemine_background_84_31 = this.add.sprite(360.3951, 3.603, "cavemine", "cavemine_background_84_31_idle_0001");
		cavemine_background_84_31.setOrigin(0, 0);
		cavemine_background_84_31.angle = -5.0001;

		// cavemine_gold_reveal_bg
		const cavemine_gold_reveal_bg = this.add.image(-1, -81, "cavemine", "cavemine_gold_reveal_bg_idle_0001");
		cavemine_gold_reveal_bg.setOrigin(0, 0);

		// cavemine_gold_reveal_bg_btn
		const cavemine_gold_reveal_bg_btn = this.add.image(87.5, -40, "cavemine", "Shape_94");
		cavemine_gold_reveal_bg_btn.setOrigin(0, 0);
		cavemine_gold_reveal_bg_btn.alpha = 0.001;

		// cavemine_gold_reveal_bg_btn_up
		const cavemine_gold_reveal_bg_btn_up = this.add.image(88, -440, "cavemine", "DefineSprite_93");
		cavemine_gold_reveal_bg_btn_up.setOrigin(0, 0);

		// cavemine_gold_reveal_bg_btn_down_over
		const cavemine_gold_reveal_bg_btn_down_over = this.add.image(88, -40, "cavemine", "DefineSprite_93");
		cavemine_gold_reveal_bg_btn_down_over.setOrigin(0, 0);
		cavemine_gold_reveal_bg_btn_down_over.visible = false;

		// cavemine_499
		const cavemine_499 = this.add.image(282.3, 284.2, "cavemine", "DefineSprite_499");
		cavemine_499.setOrigin(0, 0);

		// cavemine_501
		const cavemine_501 = this.add.image(231.4, 292.9, "cavemine", "DefineSprite_501");
		cavemine_501.setOrigin(0, 0);

		// cavemine_503
		const cavemine_503 = this.add.image(485.8, 294, "cavemine", "DefineSprite_503");
		cavemine_503.setOrigin(0, 0);

		// cavemine_505
		const cavemine_505 = this.add.image(266.8, 303.6, "cavemine", "DefineSprite_505");
		cavemine_505.setOrigin(0, 0);

		// cavemine_507
		const cavemine_507 = this.add.image(208, 398.5, "cavemine", "DefineSprite_507");
		cavemine_507.setOrigin(0, 0);

		// cavemine_enter_mine_509
		const cavemine_enter_mine_509 = this.add.image(-72.3, 360, "cavemine", "DefineSprite_509");
		cavemine_enter_mine_509.setOrigin(0, 0);

		// cavemine_enter_mine_btn
		const cavemine_enter_mine_btn = this.add.image(-49, 319, "cavemine", "Shape_513");
		cavemine_enter_mine_btn.setOrigin(0, 0);
		cavemine_enter_mine_btn.alpha = 0.001;

		// cavemine_enter_mine_btn_up
		const cavemine_enter_mine_btn_up = this.add.image(-321.2, 384.4, "cavemine", "DefineSprite_512");
		cavemine_enter_mine_btn_up.setOrigin(0, 0);

		// cavemine_enter_mine_btn_down_over
		const cavemine_enter_mine_btn_down_over = this.add.image(38.8, 384.4, "cavemine", "DefineSprite_512");
		cavemine_enter_mine_btn_down_over.setOrigin(0, 0);
		cavemine_enter_mine_btn_down_over.visible = false;

		// cavemine_517
		const cavemine_517 = this.add.image(-141.5, -41.5, "cavemine", "DefineSprite_517");
		cavemine_517.setOrigin(0, 0);

		// cavemine_519
		const cavemine_519 = this.add.image(220.5, 715.9, "cavemine", "DefineSprite_519");
		cavemine_519.setOrigin(0, 0);

		// cavemine_521
		const cavemine_521 = this.add.image(341.5, 763.8, "cavemine", "DefineSprite_521");
		cavemine_521.setOrigin(0, 0);

		// cavemine_523
		const cavemine_523 = this.add.image(44.7, 709.4, "cavemine", "DefineSprite_523");
		cavemine_523.setOrigin(0, 0);

		// cavemine_525
		const cavemine_525 = this.add.image(343.2, 510.2, "cavemine", "DefineSprite_525");
		cavemine_525.setOrigin(0, 0);

		// cavemine_537
		const cavemine_537 = this.add.image(249.1, -42, "cavemine", "DefineSprite_537");
		cavemine_537.setOrigin(0, 0);

		// cavemine_gold_reveal_obj
		const cavemine_gold_reveal_obj = this.add.image(59, -81, "cavemine", "cavemine_gold_reveal_obj_idle_0001");
		cavemine_gold_reveal_obj.setOrigin(0, 0);

		// cavemine_foreground_590
		const cavemine_foreground_590 = this.add.image(-142.5, -42.5, "cavemine", "DefineSprite_590");
		cavemine_foreground_590.setOrigin(0, 0);

		// cavemine_stool02_btn
		const cavemine_stool02_btn = this.add.image(340, 760, "cavemine", "Shape_592");
		cavemine_stool02_btn.setOrigin(0, 0);
		cavemine_stool02_btn.alpha = 0.001;

		// cavemine_stool01_btn
		const cavemine_stool01_btn = this.add.image(218, 714.0003, "cavemine", "Shape_592");
		cavemine_stool01_btn.setOrigin(0, 0);
		cavemine_stool01_btn.scaleY = 0.9;
		cavemine_stool01_btn.alpha = 0.001;

		// cavemine_dig_area
		const cavemine_dig_area = this.add.image(199.5, 478, "cavemine", "DefineSprite_595");
		cavemine_dig_area.setOrigin(0, 0);
		cavemine_dig_area.visible = false;

		// cavemine_block
		const cavemine_block = this.add.image(0, 0, "cavemine", "DefineSprite_597");
		cavemine_block.setOrigin(0, 0);
		cavemine_block.visible = false;

		// cavemine_mine
		const cavemine_mine = this.add.image(0, 542, "cavemine", "DefineSprite_599");
		cavemine_mine.setOrigin(0, 0);
		cavemine_mine.visible = false;

		// cavemine_lake
		const cavemine_lake = this.add.image(855.6, 366, "cavemine", "DefineSprite_601");
		cavemine_lake.setOrigin(0, 0);
		cavemine_lake.visible = false;

		// cavemine_free_item
		const cavemine_free_item = this.add.image(576.7, 415, "cavemine", "DefineSprite_603");
		cavemine_free_item.setOrigin(0, 0);
		cavemine_free_item.visible = false;

		// cavemine_gold_puffle
		const cavemine_gold_puffle = this.add.image(288, 334, "cavemine", "DefineSprite_605");
		cavemine_gold_puffle.setOrigin(0, 0);
		cavemine_gold_puffle.visible = false;

		// cavemine_super_coin_reward_anim_clip
		const cavemine_super_coin_reward_anim_clip = this.add.sprite(-18.9844, -89.638, "cavemine", "DefineSprite_614/DefineSprite_614_0001");
		cavemine_super_coin_reward_anim_clip.setOrigin(0, 0);

		// cavemine_coin_reward_anim_clip
		const cavemine_coin_reward_anim_clip = this.add.sprite(-46.717, -159.3504, "cavemine", "DefineSprite_631/DefineSprite_631_0001");
		cavemine_coin_reward_anim_clip.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_2_idle",
			"phaserAnimationKey": "cavemine_background_84_2_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_2_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_3_idle",
			"phaserAnimationKey": "cavemine_background_84_3_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_3_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_4_idle",
			"phaserAnimationKey": "cavemine_background_84_4_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_4_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_5_idle",
			"phaserAnimationKey": "cavemine_background_84_5_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_5_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_6_idle",
			"phaserAnimationKey": "cavemine_background_84_6_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_6_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_7_idle",
			"phaserAnimationKey": "cavemine_background_84_7_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_7_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_8_idle",
			"phaserAnimationKey": "cavemine_background_84_8_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_8_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_9_idle",
			"phaserAnimationKey": "cavemine_background_84_9_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_9_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_10_idle",
			"phaserAnimationKey": "cavemine_background_84_10_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_10_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_11_idle",
			"phaserAnimationKey": "cavemine_background_84_11_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_11_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_12_idle",
			"phaserAnimationKey": "cavemine_background_84_12_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_12_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_13_idle",
			"phaserAnimationKey": "cavemine_background_84_13_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_13_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_14_idle",
			"phaserAnimationKey": "cavemine_background_84_14_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_14_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_15_idle",
			"phaserAnimationKey": "cavemine_background_84_15_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_15_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_16_idle",
			"phaserAnimationKey": "cavemine_background_84_16_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_16_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_17_idle",
			"phaserAnimationKey": "cavemine_background_84_17_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_17_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_18_idle",
			"phaserAnimationKey": "cavemine_background_84_18_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_18_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_19_idle",
			"phaserAnimationKey": "cavemine_background_84_19_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_19_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_20_idle",
			"phaserAnimationKey": "cavemine_background_84_20_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_20_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_21_idle",
			"phaserAnimationKey": "cavemine_background_84_21_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_21_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_22_idle",
			"phaserAnimationKey": "cavemine_background_84_22_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_22_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_23_idle",
			"phaserAnimationKey": "cavemine_background_84_23_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_23_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_24_idle",
			"phaserAnimationKey": "cavemine_background_84_24_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_24_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_25_idle",
			"phaserAnimationKey": "cavemine_background_84_25_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_25_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_26_idle",
			"phaserAnimationKey": "cavemine_background_84_26_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_26_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_27_idle",
			"phaserAnimationKey": "cavemine_background_84_27_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_27_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_28_idle",
			"phaserAnimationKey": "cavemine_background_84_28_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_28_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_29_idle",
			"phaserAnimationKey": "cavemine_background_84_29_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_29_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_30_idle",
			"phaserAnimationKey": "cavemine_background_84_30_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_30_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_31_idle",
			"phaserAnimationKey": "cavemine_background_84_31_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_31_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_super_coin_reward_anim_clip_animation",
			"phaserAnimationKey": "cavemine_super_coin_reward_anim_clip_animation_play",
			"textureKey": "cavemine",
			"framePrefix": "DefineSprite_614/DefineSprite_614_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		cavemine_background_84_2.play("cavemine_background_84_2_idle_play");
		cavemine_background_84_3.play("cavemine_background_84_3_idle_play");
		cavemine_background_84_4.play("cavemine_background_84_4_idle_play");
		cavemine_background_84_5.play("cavemine_background_84_5_idle_play");
		cavemine_background_84_6.play("cavemine_background_84_6_idle_play");
		cavemine_background_84_7.play("cavemine_background_84_7_idle_play");
		cavemine_background_84_8.play("cavemine_background_84_8_idle_play");
		cavemine_background_84_9.play("cavemine_background_84_9_idle_play");
		cavemine_background_84_10.play("cavemine_background_84_10_idle_play");
		cavemine_background_84_11.play("cavemine_background_84_11_idle_play");
		cavemine_background_84_12.play("cavemine_background_84_12_idle_play");
		cavemine_background_84_13.play("cavemine_background_84_13_idle_play");
		cavemine_background_84_14.play("cavemine_background_84_14_idle_play");
		cavemine_background_84_15.play("cavemine_background_84_15_idle_play");
		cavemine_background_84_16.play("cavemine_background_84_16_idle_play");
		cavemine_background_84_17.play("cavemine_background_84_17_idle_play");
		cavemine_background_84_18.play("cavemine_background_84_18_idle_play");
		cavemine_background_84_19.play("cavemine_background_84_19_idle_play");
		cavemine_background_84_20.play("cavemine_background_84_20_idle_play");
		cavemine_background_84_21.play("cavemine_background_84_21_idle_play");
		cavemine_background_84_22.play("cavemine_background_84_22_idle_play");
		cavemine_background_84_23.play("cavemine_background_84_23_idle_play");
		cavemine_background_84_24.play("cavemine_background_84_24_idle_play");
		cavemine_background_84_25.play("cavemine_background_84_25_idle_play");
		cavemine_background_84_26.play("cavemine_background_84_26_idle_play");
		cavemine_background_84_27.play("cavemine_background_84_27_idle_play");
		cavemine_background_84_28.play("cavemine_background_84_28_idle_play");
		cavemine_background_84_29.play("cavemine_background_84_29_idle_play");
		cavemine_background_84_30.play("cavemine_background_84_30_idle_play");
		cavemine_background_84_31.play("cavemine_background_84_31_idle_play");
		cavemine_super_coin_reward_anim_clip.play("cavemine_super_coin_reward_anim_clip_animation_play");
		// Creating animations ends here

		// cave_mine_walking_trigger_png
		const cave_mine_walking_trigger_png = this.physics.add.sprite(894, 485, "cave_mine_walking_trigger");
		cave_mine_walking_trigger_png.scaleX = 1.0181200530604542;
		cave_mine_walking_trigger_png.alpha = 0.001;
		cave_mine_walking_trigger_png.alphaTopLeft = 0.001;
		cave_mine_walking_trigger_png.alphaTopRight = 0.001;
		cave_mine_walking_trigger_png.alphaBottomLeft = 0.001;
		cave_mine_walking_trigger_png.alphaBottomRight = 0.001;
		cave_mine_walking_trigger_png.body.setSize(1520, 960, false);

		// cave_mine_mine_trigger
		const cave_mine_mine_trigger = this.physics.add.sprite(195, 558, "cavemine", "Trigger_cave_mine_left_exit_trigger");
		cave_mine_mine_trigger.alpha = 0.001;
		cave_mine_mine_trigger.alphaTopLeft = 0.001;
		cave_mine_mine_trigger.alphaTopRight = 0.001;
		cave_mine_mine_trigger.alphaBottomLeft = 0.001;
		cave_mine_mine_trigger.alphaBottomRight = 0.001;
		cave_mine_mine_trigger.body.setSize(220, 152, false);

		// cave_mine_hiddenroom_trigger
		const cave_mine_hiddenroom_trigger = this.physics.add.sprite(1138, 408, "cavemine", "Trigger_cave_mine_right_exit_trigger");
		cave_mine_hiddenroom_trigger.scaleX = 0.7274113698215946;
		cave_mine_hiddenroom_trigger.scaleY = 0.8533975564124291;
		cave_mine_hiddenroom_trigger.alpha = 0.001;
		cave_mine_hiddenroom_trigger.alphaTopLeft = 0.001;
		cave_mine_hiddenroom_trigger.alphaTopRight = 0.001;
		cave_mine_hiddenroom_trigger.alphaBottomLeft = 0.001;
		cave_mine_hiddenroom_trigger.alphaBottomRight = 0.001;
		cave_mine_hiddenroom_trigger.body.setSize(215, 100, false);

		this.collisionMap = this.createCollisionMap(this, 894, 485, "cave_mine_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([cave_mine_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([cave_mine_mine_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE);
		}]);

		this.triggers.push([cave_mine_hiddenroom_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_HIDDEN_LAKE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		cavemine_dig_sign_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemine_enter_lake_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemine_item_box_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemine_gold_reveal_bg_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemine_enter_mine_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemine_stool02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		cavemine_stool01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		cavemine_dig_sign_btn.on("pointerover", () => {
			cavemine_dig_sign_btn_down_over.visible = true;
		});

		cavemine_dig_sign_btn.on("pointerout", () => {
			cavemine_dig_sign_btn_down_over.visible = false;
		});

		cavemine_enter_lake_btn.on("pointerover", () => {
			cavemine_enter_lake_btn_up.visible = false;
			cavemine_enter_lake_btn_down_over.visible = true;
			this.audioManager.play("cavemine_sfx_LightOn");
		});

		cavemine_enter_lake_btn.on("pointerout", () => {
			cavemine_enter_lake_btn_up.visible = true;
			cavemine_enter_lake_btn_down_over.visible = false;
			this.audioManager.play("cavemine_sfx_LightOff");
		});

		cavemine_item_box_btn.on("pointerover", () => {
			cavemine_item_box_btn_up.visible = false;
			cavemine_item_box_btn_up_2.visible = false;
			cavemine_item_box_btn_up_3.visible = false;
			cavemine_item_box_btn_down_over.visible = true;
			cavemine_item_box_btn_down_over_2.visible = true;
			cavemine_item_box_btn_down_over_3.visible = true;
		});

		cavemine_item_box_btn.on("pointerout", () => {
			cavemine_item_box_btn_up.visible = true;
			cavemine_item_box_btn_up_2.visible = true;
			cavemine_item_box_btn_up_3.visible = true;
			cavemine_item_box_btn_down_over.visible = false;
			cavemine_item_box_btn_down_over_2.visible = false;
			cavemine_item_box_btn_down_over_3.visible = false;
		});

		cavemine_gold_reveal_bg_btn.on("pointerover", () => {
			cavemine_gold_reveal_bg_btn_up.visible = false;
			cavemine_gold_reveal_bg_btn_down_over.visible = true;
		});

		cavemine_gold_reveal_bg_btn.on("pointerout", () => {
			cavemine_gold_reveal_bg_btn_up.visible = true;
			cavemine_gold_reveal_bg_btn_down_over.visible = false;
		});

		cavemine_enter_mine_btn.on("pointerover", () => {
			cavemine_enter_mine_btn_up.visible = false;
			cavemine_enter_mine_btn_down_over.visible = true;
			this.audioManager.play("cavemine_sfx_LightOn");
		});

		cavemine_enter_mine_btn.on("pointerout", () => {
			cavemine_enter_mine_btn_up.visible = true;
			cavemine_enter_mine_btn_down_over.visible = false;
			this.audioManager.play("cavemine_sfx_LightOff");
		});

		cavemine_dig_sign_btn.on("pointerup", () => {
			// TODO: showContent("splunkposter2")
		});
		// All interactive events end here

		this.audioManager.play(CAVE_MINE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
