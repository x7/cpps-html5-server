import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_SCHOOL } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SCHOOL_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"school_sfx_DoorClose.mp3",
	"school_sfx_DoorOpen.mp3",
	"school_sfx_LockerClose.mp3",
	"school_sfx_LockerOpen.mp3"
];

export class SchoolScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SCHOOL);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "school",
			paths: ["assets/world/rooms/school/school-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "school_walking_trigger",
			paths: ["assets/world/rooms/school/school_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/school/" + file]
			});
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: SCHOOL_ROOM_MUSIC,
			paths: ["assets/world/rooms/school/school_music.mp3"]
		});
	}

	createContent() {
		// school_background
		const school_background = this.add.image(-47.8, -69.3594, "school", "school_background_idle_0001");
		school_background.setOrigin(0, 0);

		// school_96
		const school_96 = this.add.image(901.5, 331.6, "school", "DefineShape_96");
		school_96.setOrigin(0, 0);
		school_96.scaleX = 0.8333;
		school_96.scaleY = 0.98;

		// school_98
		const school_98 = this.add.image(273.4, 320.1, "school", "DefineSprite_98");
		school_98.setOrigin(0, 0);

		// school_100
		const school_100 = this.add.image(368.1, 416.4, "school", "DefineSprite_100");
		school_100.setOrigin(0, 0);

		// school_102
		const school_102 = this.add.image(359.7, 375, "school", "DefineSprite_102");
		school_102.setOrigin(0, 0);

		// school_100_2
		const school_100_2 = this.add.image(250.1, 416.4, "school", "DefineSprite_100");
		school_100_2.setOrigin(0, 0);

		// school_102_2
		const school_102_2 = this.add.image(241.7, 375, "school", "DefineSprite_102");
		school_102_2.setOrigin(0, 0);

		// school_104
		const school_104 = this.add.image(651.7, 218, "school", "DefineSprite_104");
		school_104.setOrigin(0, 0);

		// school_108
		const school_108 = this.add.image(577.9, 246.3, "school", "DefineSprite_108");
		school_108.setOrigin(0, 0);

		// school_112
		const school_112 = this.add.image(578.7, 334.4, "school", "DefineSprite_112");
		school_112.setOrigin(0, 0);

		// school_114
		const school_114 = this.add.image(676.3, 407.2, "school", "DefineSprite_114");
		school_114.setOrigin(0, 0);

		// school_116
		const school_116 = this.add.image(571, 414.3, "school", "DefineSprite_116");
		school_116.setOrigin(0, 0);
		school_116.scaleX = 0.9427;
		school_116.scaleY = 0.9483;

		// school_118
		const school_118 = this.add.image(567.8, 382.7, "school", "DefineSprite_118");
		school_118.setOrigin(0, 0);
		school_118.scaleX = 0.9404;
		school_118.scaleY = 0.941;

		// school_120
		const school_120 = this.add.image(695.7, 376.9, "school", "DefineSprite_120");
		school_120.setOrigin(0, 0);

		// school_125
		const school_125 = this.add.image(552.3, 437, "school", "DefineSprite_125");
		school_125.setOrigin(0, 0);

		// school_116_2
		const school_116_2 = this.add.image(566.9, 528.8, "school", "DefineSprite_116");
		school_116_2.setOrigin(0, 0);
		school_116_2.scaleX = 0.9427;
		school_116_2.scaleY = 0.9483;

		// school_118_2
		const school_118_2 = this.add.image(564.4, 496.1, "school", "DefineSprite_118");
		school_118_2.setOrigin(0, 0);
		school_118_2.scaleX = 0.9404;
		school_118_2.scaleY = 0.941;

		// school_116_3
		const school_116_3 = this.add.image(769.554, 528.9842, "school", "DefineSprite_116");
		school_116_3.setOrigin(0, 0);
		school_116_3.scaleX = 1.0069;
		school_116_3.scaleY = -0.9673;
		school_116_3.angle = 180;

		// school_118_3
		const school_118_3 = this.add.image(771.5472, 495.5834, "school", "DefineSprite_118");
		school_118_3.setOrigin(0, 0);
		school_118_3.scaleX = 1.0045;
		school_118_3.scaleY = -0.9598;
		school_118_3.angle = 180;

		// school_128
		const school_128 = this.add.image(183.5, 455.4, "school", "DefineSprite_128");
		school_128.setOrigin(0, 0);

		// school_130
		const school_130 = this.add.image(181.7, 539.2, "school", "DefineSprite_130");
		school_130.setOrigin(0, 0);

		// school_132
		const school_132 = this.add.image(1014.6803, 535.5001, "school", "DefineSprite_132");
		school_132.setOrigin(0, 0);

		// school_134
		const school_134 = this.add.image(1254.5704, 426.9805, "school", "DefineSprite_134");
		school_134.setOrigin(0, 0);

		// school_136
		const school_136 = this.add.image(1016.8402, 498.2507, "school", "DefineSprite_136");
		school_136.setOrigin(0, 0);

		// school_138
		const school_138 = this.add.image(1197.4, 221, "school", "DefineSprite_138");
		school_138.setOrigin(0, 0);

		// school_cafeteria_counter
		const school_cafeteria_counter = this.add.image(1204.7, 226.1, "school", "DefineSprite_143");
		school_cafeteria_counter.setOrigin(0, 0);

		// school_134_2
		const school_134_2 = this.add.image(1141.3704, 297.8805, "school", "DefineSprite_134");
		school_134_2.setOrigin(0, 0);

		// school_145
		const school_145 = this.add.image(1041.9, 219.2, "school", "DefineSprite_145");
		school_145.setOrigin(0, 0);

		// school_100_3
		const school_100_3 = this.add.image(320.2, 533.7, "school", "DefineSprite_100");
		school_100_3.setOrigin(0, 0);

		// school_102_3
		const school_102_3 = this.add.image(311.6, 492.1, "school", "DefineSprite_102");
		school_102_3.setOrigin(0, 0);

		// school_cafeteria_light_147
		const school_cafeteria_light_147 = this.add.sprite(1200.2, 130.9, "school", "DefineSprite_147/DefineSprite_147_0001");
		school_cafeteria_light_147.setOrigin(0, 0);

		// school_overhead_light
		const school_overhead_light = this.add.sprite(1236.4, 49.3, "school", "DefineSprite_156/DefineSprite_156_0001");
		school_overhead_light.setOrigin(0, 0);

		// school_bob_165
		const school_bob_165 = this.add.image(-89.8, -23.2, "school", "DefineSprite_165");
		school_bob_165.setOrigin(0, 0);

		// school_doorright_btn
		const school_doorright_btn = this.add.zone(1479.7, 560.4, 172.2, 512.6);

		// school_doorright_btn_down_over_up
		const school_doorright_btn_down_over_up = this.add.image(1393.6, 304.1, "school", "Shape_166");
		school_doorright_btn_down_over_up.setOrigin(0, 0);

		// school_doorright_btn_up
		const school_doorright_btn_up = this.add.image(1426.6, 438.5, "school", "DefineSprite_168");
		school_doorright_btn_up.setOrigin(0, 0);

		// school_doorright_btn_down_over
		const school_doorright_btn_down_over = this.add.image(1441.9, 452.4, "school", "DefineSprite_171");
		school_doorright_btn_down_over.setOrigin(0, 0);
		school_doorright_btn_down_over.visible = false;

		// school_doorright_btn_down_over_up_2
		const school_doorright_btn_down_over_up_2 = this.add.image(1477.5, 497.7, "school", "Shape_169");
		school_doorright_btn_down_over_up_2.setOrigin(0, 0);

		// school_doorleft_btn
		const school_doorleft_btn = this.add.zone(48, 560.3, 172.2, 512.6);

		// school_doorleft_btn_down_over_up
		const school_doorleft_btn_down_over_up = this.add.image(134.1, 304, "school", "Shape_166");
		school_doorleft_btn_down_over_up.setOrigin(0, 0);
		school_doorleft_btn_down_over_up.scaleY = -1;
		school_doorleft_btn_down_over_up.angle = 180;

		// school_doorleft_btn_up
		const school_doorleft_btn_up = this.add.image(101.1, 438.4, "school", "DefineSprite_168");
		school_doorleft_btn_up.setOrigin(0, 0);
		school_doorleft_btn_up.scaleY = -1;
		school_doorleft_btn_up.angle = 180;

		// school_doorleft_btn_down_over
		const school_doorleft_btn_down_over = this.add.image(85.8, 452.3, "school", "DefineSprite_171");
		school_doorleft_btn_down_over.setOrigin(0, 0);
		school_doorleft_btn_down_over.scaleY = -1;
		school_doorleft_btn_down_over.angle = 180;
		school_doorleft_btn_down_over.visible = false;

		// school_doorleft_btn_down_over_up_2
		const school_doorleft_btn_down_over_up_2 = this.add.image(50.2, 497.6, "school", "Shape_169");
		school_doorleft_btn_down_over_up_2.setOrigin(0, 0);
		school_doorleft_btn_down_over_up_2.scaleY = -1;
		school_doorleft_btn_down_over_up_2.angle = 180;

		// school_175
		const school_175 = this.add.image(866.5, 250.5, "school", "DefineSprite_175");
		school_175.setOrigin(0, 0);

		// school_134_3
		const school_134_3 = this.add.image(1058.7296, 293.4805, "school", "DefineSprite_134");
		school_134_3.setOrigin(0, 0);
		school_134_3.scaleX = 1.0066;
		school_134_3.scaleY = -1.0034;
		school_134_3.angle = 180;

		// school_186
		const school_186 = this.add.image(1005.2, 324.9, "school", "DefineSprite_186");
		school_186.setOrigin(0, 0);

		// school_188
		const school_188 = this.add.image(1110.7, 467.1, "school", "DefineSprite_188");
		school_188.setOrigin(0, 0);

		// school_wall_divider_190
		const school_wall_divider_190 = this.add.image(538.9, -15.5, "school", "DefineSprite_190");
		school_wall_divider_190.setOrigin(0, 0);

		// school_teamribbon
		const school_teamribbon = this.add.sprite(814, 273.9, "school", "DefineSprite_195/DefineSprite_195_0001");
		school_teamribbon.setOrigin(0, 0);

		// school_teamframe
		const school_teamframe = this.add.sprite(815.7, 387, "school", "DefineSprite_200/DefineSprite_200_0001");
		school_teamframe.setOrigin(0, 0);

		// school_lockermc_1
		const school_lockermc_1 = this.add.sprite(114.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_1.setOrigin(0, 0);

		// school_lockermc_2
		const school_lockermc_2 = this.add.sprite(234.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_2.setOrigin(0, 0);

		// school_lockermc_3
		const school_lockermc_3 = this.add.sprite(354.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_3.setOrigin(0, 0);

		// school_lockermc_4
		const school_lockermc_4 = this.add.sprite(474.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_4.setOrigin(0, 0);

		// school_lockermc_5
		const school_lockermc_5 = this.add.sprite(594.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_5.setOrigin(0, 0);

		// school_lockermc_10
		const school_lockermc_10 = this.add.sprite(1401.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_10.setOrigin(0, 0);
		school_lockermc_10.scaleY = -1;
		school_lockermc_10.angle = 180;

		// school_lockermc_9
		const school_lockermc_9 = this.add.sprite(1281.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_9.setOrigin(0, 0);
		school_lockermc_9.scaleY = -1;
		school_lockermc_9.angle = 180;

		// school_lockermc_8
		const school_lockermc_8 = this.add.sprite(1161.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_8.setOrigin(0, 0);
		school_lockermc_8.scaleY = -1;
		school_lockermc_8.angle = 180;

		// school_lockermc_7
		const school_lockermc_7 = this.add.sprite(1041.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_7.setOrigin(0, 0);
		school_lockermc_7.scaleY = -1;
		school_lockermc_7.angle = 180;

		// school_lockermc_6
		const school_lockermc_6 = this.add.sprite(921.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		school_lockermc_6.setOrigin(0, 0);
		school_lockermc_6.scaleY = -1;
		school_lockermc_6.angle = 180;

		// school_foreground_226
		const school_foreground_226 = this.add.image(-89.1, -26.4, "school", "DefineSprite_226");
		school_foreground_226.setOrigin(0, 0);

		// school_locker1_btn
		const school_locker1_btn = this.add.image(63.5, 814, "school", "Shape_227");
		school_locker1_btn.setOrigin(0, 0);
		school_locker1_btn.alpha = 0.001;

		// school_locker2_btn
		const school_locker2_btn = this.add.image(177.5, 814, "school", "Shape_227");
		school_locker2_btn.setOrigin(0, 0);
		school_locker2_btn.alpha = 0.001;

		// school_locker3_btn
		const school_locker3_btn = this.add.image(299.4, 814, "school", "Shape_227");
		school_locker3_btn.setOrigin(0, 0);
		school_locker3_btn.alpha = 0.001;

		// school_locker4_btn
		const school_locker4_btn = this.add.image(419.4, 814, "school", "Shape_227");
		school_locker4_btn.setOrigin(0, 0);
		school_locker4_btn.alpha = 0.001;

		// school_locker5_btn
		const school_locker5_btn = this.add.image(535.4, 814, "school", "Shape_227");
		school_locker5_btn.setOrigin(0, 0);
		school_locker5_btn.alpha = 0.001;

		// school_locker10_btn
		const school_locker10_btn = this.add.image(1447.9, 814, "school", "Shape_227");
		school_locker10_btn.setOrigin(0, 0);
		school_locker10_btn.scaleY = -1;
		school_locker10_btn.angle = 180;
		school_locker10_btn.alpha = 0.001;

		// school_locker9_btn
		const school_locker9_btn = this.add.image(1333.9, 814, "school", "Shape_227");
		school_locker9_btn.setOrigin(0, 0);
		school_locker9_btn.scaleY = -1;
		school_locker9_btn.angle = 180;
		school_locker9_btn.alpha = 0.001;

		// school_locker8_btn
		const school_locker8_btn = this.add.image(1212, 814, "school", "Shape_227");
		school_locker8_btn.setOrigin(0, 0);
		school_locker8_btn.scaleY = -1;
		school_locker8_btn.angle = 180;
		school_locker8_btn.alpha = 0.001;

		// school_locker7_btn
		const school_locker7_btn = this.add.image(1092, 814, "school", "Shape_227");
		school_locker7_btn.setOrigin(0, 0);
		school_locker7_btn.scaleY = -1;
		school_locker7_btn.angle = 180;
		school_locker7_btn.alpha = 0.001;

		// school_locker6_btn
		const school_locker6_btn = this.add.image(976, 814, "school", "Shape_227");
		school_locker6_btn.setOrigin(0, 0);
		school_locker6_btn.scaleY = -1;
		school_locker6_btn.angle = 180;
		school_locker6_btn.alpha = 0.001;

		// school_block
		const school_block = this.add.image(0, 0, "school", "DefineSprite_231");
		school_block.setOrigin(0, 0);
		school_block.visible = false;

		// school_shack
		const school_shack = this.add.image(1371.9, 610, "school", "DefineSprite_233");
		school_shack.setOrigin(0, 0);
		school_shack.visible = false;

		// school_rink
		const school_rink = this.add.image(144, 614, "school", "DefineSprite_233");
		school_rink.setOrigin(0, 0);
		school_rink.scaleY = -1.0043;
		school_rink.angle = 180;
		school_rink.visible = false;

		// school_light
		const school_light = this.add.image(1205.9, 262, "school", "DefineSprite_235");
		school_light.setOrigin(0, 0);
		school_light.visible = false;

		// school_locker1
		const school_locker1 = this.add.image(85.2, 765, "school", "DefineSprite_237");
		school_locker1.setOrigin(0, 0);
		school_locker1.visible = false;

		// school_locker2
		const school_locker2 = this.add.image(204.2, 765, "school", "DefineSprite_237");
		school_locker2.setOrigin(0, 0);
		school_locker2.visible = false;

		// school_locker3
		const school_locker3 = this.add.image(320.1, 765, "school", "DefineSprite_237");
		school_locker3.setOrigin(0, 0);
		school_locker3.visible = false;

		// school_locker4
		const school_locker4 = this.add.image(440.1, 765, "school", "DefineSprite_237");
		school_locker4.setOrigin(0, 0);
		school_locker4.visible = false;

		// school_locker5
		const school_locker5 = this.add.image(561.1, 765, "school", "DefineSprite_237");
		school_locker5.setOrigin(0, 0);
		school_locker5.visible = false;

		// school_locker9
		const school_locker9 = this.add.image(1312.6, 770, "school", "DefineSprite_237");
		school_locker9.setOrigin(0, 0);
		school_locker9.scaleX = 1.0066;
		school_locker9.scaleY = -1.0057;
		school_locker9.angle = 180;
		school_locker9.visible = false;

		// school_locker8
		const school_locker8 = this.add.image(1190.7, 765, "school", "DefineSprite_237");
		school_locker8.setOrigin(0, 0);
		school_locker8.scaleX = 1.0066;
		school_locker8.scaleY = -1.0057;
		school_locker8.angle = 180;
		school_locker8.visible = false;

		// school_locker7
		const school_locker7 = this.add.image(1070.7, 765, "school", "DefineSprite_237");
		school_locker7.setOrigin(0, 0);
		school_locker7.scaleX = 1.0066;
		school_locker7.scaleY = -1.0057;
		school_locker7.angle = 180;
		school_locker7.visible = false;

		// school_locker6
		const school_locker6 = this.add.image(949.7, 765, "school", "DefineSprite_237");
		school_locker6.setOrigin(0, 0);
		school_locker6.scaleX = 1.0066;
		school_locker6.scaleY = -1.0057;
		school_locker6.angle = 180;
		school_locker6.visible = false;

		// school_locker6_2
		const school_locker6_2 = this.add.image(949.7, 765, "school", "DefineSprite_237");
		school_locker6_2.setOrigin(0, 0);
		school_locker6_2.scaleX = 1.0066;
		school_locker6_2.scaleY = -1.0057;
		school_locker6_2.angle = 180;
		school_locker6_2.visible = false;


		// school_walking_trigger_png
		const school_walking_trigger_png = this.physics.add.sprite(753, 470, "school_walking_trigger");
		school_walking_trigger_png.alpha = 0.001;
		school_walking_trigger_png.alphaTopLeft = 0.001;
		school_walking_trigger_png.alphaTopRight = 0.001;
		school_walking_trigger_png.alphaBottomLeft = 0.001;
		school_walking_trigger_png.alphaBottomRight = 0.001;
		school_walking_trigger_png.body.setSize(1520, 960, false);

		// school_left_side_door_trigger_png
		const school_left_side_door_trigger_png = this.physics.add.sprite(56, 691, "school", "Trigger_school_left_side_door_trigger");
		school_left_side_door_trigger_png.scaleX = 0.5817405332020855;
		school_left_side_door_trigger_png.scaleY = 0.6709287160474938;
		school_left_side_door_trigger_png.alpha = 0.001;
		school_left_side_door_trigger_png.alphaTopLeft = 0.001;
		school_left_side_door_trigger_png.alphaTopRight = 0.001;
		school_left_side_door_trigger_png.alphaBottomLeft = 0.001;
		school_left_side_door_trigger_png.alphaBottomRight = 0.001;
		school_left_side_door_trigger_png.body.setSize(198, 212, false);

		// school_right_side_door_trigger_png
		const school_right_side_door_trigger_png = this.physics.add.sprite(1467, 685, "school", "Trigger_school_right_side_door_trigger");
		school_right_side_door_trigger_png.scaleX = 0.6758384426962973;
		school_right_side_door_trigger_png.scaleY = 0.8171243218763948;
		school_right_side_door_trigger_png.alpha = 0.001;
		school_right_side_door_trigger_png.alphaTopLeft = 0.001;
		school_right_side_door_trigger_png.alphaTopRight = 0.001;
		school_right_side_door_trigger_png.alphaBottomLeft = 0.001;
		school_right_side_door_trigger_png.alphaBottomRight = 0.001;
		school_right_side_door_trigger_png.body.setSize(198, 212, false);

		this.collisionMap = this.createCollisionMap(this, 753, 470, "school_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([school_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([school_left_side_door_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_ICE_RINK);
		}]);

		this.triggers.push([school_right_side_door_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		school_doorright_btn.setInteractive({ useHandCursor: true });
		school_doorleft_btn.setInteractive({ useHandCursor: true });
		school_locker1_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker2_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker3_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker4_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker5_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker10_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker9_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker8_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker7_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		school_locker6_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		school_doorright_btn.on("pointerover", () => {
			school_doorright_btn_up.visible = false;
			school_doorright_btn_down_over.visible = true;
			this.audioManager.play("school_sfx_DoorOpen");
		});

		school_doorright_btn.on("pointerout", () => {
			school_doorright_btn_up.visible = true;
			school_doorright_btn_down_over.visible = false;
			this.audioManager.play("school_sfx_DoorClose");
		});

		school_doorleft_btn.on("pointerover", () => {
			school_doorleft_btn_up.visible = false;
			school_doorleft_btn_down_over.visible = true;
			this.audioManager.play("school_sfx_DoorOpen");
		});

		school_doorleft_btn.on("pointerout", () => {
			school_doorleft_btn_up.visible = true;
			school_doorleft_btn_down_over.visible = false;
			this.audioManager.play("school_sfx_DoorClose");
		});
		// All interactive events end here

		this.audioManager.play(SCHOOL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
