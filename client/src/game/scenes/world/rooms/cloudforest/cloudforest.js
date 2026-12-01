import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_MAP, SCENE_ROOM_CLOUD_FOREST } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"cloudforest_sound_119.mp3"
];

export class CloudForestScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CLOUD_FOREST);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "cloudforest",
			paths: ["assets/world/rooms/cloudforest/cloudforest-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "cloudforest_walking_trigger",
			paths: ["assets/world/rooms/cloudforest/cloudforest_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/cloudforest/" + file]
			});
		}
	}

	createContent() {
		// cloudforest_backgroundchunk1
		const cloudforest_backgroundchunk1 = this.add.image(-243, -98, "cloudforest", "cloudforest_backgroundchunk1_idle_0001");
		cloudforest_backgroundchunk1.setOrigin(0, 0);

		// cloudforest_backgroundchunk1_2
		const cloudforest_backgroundchunk1_2 = this.add.sprite(652.8, 656.1, "cloudforest", "cloudforest_backgroundchunk1_2_idle_0001");
		cloudforest_backgroundchunk1_2.setOrigin(0, 0);

		// cloudforest_backgroundchunk1_2_cover
		const cloudforest_backgroundchunk1_2_cover = this.add.image(18.9, 58.4, "cloudforest", "cloudforest_backgroundchunk1_2_cover_idle_0001");
		cloudforest_backgroundchunk1_2_cover.setOrigin(0, 0);

		// cloudforest_backgroundchunk1_3
		const cloudforest_backgroundchunk1_3 = this.add.sprite(822.6074, 637.6, "cloudforest", "cloudforest_backgroundchunk1_3_idle_0001");
		cloudforest_backgroundchunk1_3.setOrigin(0, 0);

		// cloudforest_background_64
		const cloudforest_background_64 = this.add.image(148.9, -192.1, "cloudforest", "cloudforest_background_64_idle_0001");
		cloudforest_background_64.setOrigin(0, 0);

		// cloudforest_background_64_2
		const cloudforest_background_64_2 = this.add.sprite(168.6, -67.9007, "cloudforest", "cloudforest_background_64_2_idle_0001");
		cloudforest_background_64_2.setOrigin(0, 0);

		// cloudforest_background_66
		const cloudforest_background_66 = this.add.image(215.4, -30.3, "cloudforest", "DefineSprite_66");
		cloudforest_background_66.setOrigin(0, 0);

		// cloudforest_stump_btn
		const cloudforest_stump_btn = this.add.image(709.5, 369.2, "cloudforest", "Shape_70");
		cloudforest_stump_btn.setOrigin(0, 0);
		cloudforest_stump_btn.alpha = 0.001;

		// cloudforest_stump_btn_up
		const cloudforest_stump_btn_up = this.add.image(706.7, 369.6, "cloudforest", "Shape_67");
		cloudforest_stump_btn_up.setOrigin(0, 0);

		// cloudforest_stump_btn_over
		const cloudforest_stump_btn_over = this.add.image(697.7, 363.4, "cloudforest", "Shape_68");
		cloudforest_stump_btn_over.setOrigin(0, 0);
		cloudforest_stump_btn_over.visible = false;

		// cloudforest_stump_btn_down
		const cloudforest_stump_btn_down = this.add.image(702.5, 365.5, "cloudforest", "Shape_69");
		cloudforest_stump_btn_down.setOrigin(0, 0);
		cloudforest_stump_btn_down.visible = false;

		// cloudforest_background_78
		const cloudforest_background_78 = this.add.sprite(813.817, 601.2685, "cloudforest", "DefineSprite_78/DefineSprite_78_0001");
		cloudforest_background_78.setOrigin(0, 0);
		cloudforest_background_78.scaleX = 0.9237;
		cloudforest_background_78.scaleY = 0.9988;
		cloudforest_background_78.angle = -4.3646;

		// cloudforest_background_83
		const cloudforest_background_83 = this.add.sprite(812.7, 620.2, "cloudforest", "DefineSprite_83/DefineSprite_83_0001");
		cloudforest_background_83.setOrigin(0, 0);
		cloudforest_background_83.visible = false;

		// cloudforest_background_83_82
		const cloudforest_background_83_82 = this.add.sprite(832.4, 663.8, "cloudforest", "DefineSprite_82/DefineSprite_82_0001");
		cloudforest_background_83_82.setOrigin(0, 0);

		// cloudforest_background_83_82_2
		const cloudforest_background_83_82_2 = this.add.sprite(812.7, 620.2, "cloudforest", "DefineSprite_82/DefineSprite_82_0001");
		cloudforest_background_83_82_2.setOrigin(0, 0);
		cloudforest_background_83_82_2.visible = false;

		// cloudforest_puffle_anim
		const cloudforest_puffle_anim = this.add.sprite(607.2171, 133.3545, "cloudforest", "cloudforest_puffle_anim_idle_0001");
		cloudforest_puffle_anim.setOrigin(0, 0);

		// cloudforest_puffle_anim_3
		const cloudforest_puffle_anim_3 = this.add.sprite(566.0953, 148.3545, "cloudforest", "cloudforest_puffle_anim_3_idle_0001");
		cloudforest_puffle_anim_3.setOrigin(0, 0);

		// cloudforest_puffle_anim_4
		const cloudforest_puffle_anim_4 = this.add.sprite(542.0953, 177.3545, "cloudforest", "cloudforest_puffle_anim_4_idle_0001");
		cloudforest_puffle_anim_4.setOrigin(0, 0);

		// cloudforest_puffle_anim_5
		const cloudforest_puffle_anim_5 = this.add.sprite(648.8026, 148.4, "cloudforest", "cloudforest_puffle_anim_5_idle_0001");
		cloudforest_puffle_anim_5.setOrigin(0, 0);

		// cloudforest_puffle_anim_6
		const cloudforest_puffle_anim_6 = this.add.sprite(685.8026, 165.4, "cloudforest", "cloudforest_puffle_anim_6_idle_0001");
		cloudforest_puffle_anim_6.setOrigin(0, 0);

		// cloudforest_puffle_anim_7
		const cloudforest_puffle_anim_7 = this.add.sprite(591.8026, 161.4, "cloudforest", "cloudforest_puffle_anim_7_idle_0001");
		cloudforest_puffle_anim_7.setOrigin(0, 0);

		// cloudforest_puffle_anim_8
		const cloudforest_puffle_anim_8 = this.add.sprite(629.8026, 178.4, "cloudforest", "cloudforest_puffle_anim_8_idle_0001");
		cloudforest_puffle_anim_8.setOrigin(0, 0);

		// cloudforest_puffle_anim_9
		const cloudforest_puffle_anim_9 = this.add.sprite(579.5026, 180.8, "cloudforest", "cloudforest_puffle_anim_9_idle_0001");
		cloudforest_puffle_anim_9.setOrigin(0, 0);

		// cloudforest_puffle_anim_10
		const cloudforest_puffle_anim_10 = this.add.sprite(688.4734, 200.7477, "cloudforest", "cloudforest_puffle_anim_10_idle_0001");
		cloudforest_puffle_anim_10.setOrigin(0, 0);

		// cloudforest_puffle_anim_11
		const cloudforest_puffle_anim_11 = this.add.sprite(518.5886, 158.5578, "cloudforest", "cloudforest_puffle_anim_11_idle_0001");
		cloudforest_puffle_anim_11.setOrigin(0, 0);

		// cloudforest_puffle_anim_12
		const cloudforest_puffle_anim_12 = this.add.sprite(499.8843, 188.9753, "cloudforest", "cloudforest_puffle_anim_12_idle_0001");
		cloudforest_puffle_anim_12.setOrigin(0, 0);

		// cloudforest_puffle_anim_13
		const cloudforest_puffle_anim_13 = this.add.sprite(714.0835, 307.4159, "cloudforest", "cloudforest_puffle_anim_13_idle_0001");
		cloudforest_puffle_anim_13.setOrigin(0, 0);

		// cloudforest_puffle_anim_14
		const cloudforest_puffle_anim_14 = this.add.sprite(590.0845, 198.8829, "cloudforest", "cloudforest_puffle_anim_14_idle_0001");
		cloudforest_puffle_anim_14.setOrigin(0, 0);

		// cloudforest_puffle_anim_15
		const cloudforest_puffle_anim_15 = this.add.sprite(613.5845, 216.5486, "cloudforest", "cloudforest_puffle_anim_15_idle_0001");
		cloudforest_puffle_anim_15.setOrigin(0, 0);

		// cloudforest_puffle_anim_16
		const cloudforest_puffle_anim_16 = this.add.sprite(534.9892, 201.7477, "cloudforest", "cloudforest_puffle_anim_16_idle_0001");
		cloudforest_puffle_anim_16.setOrigin(0, 0);

		// cloudforest_puffle_anim_17
		const cloudforest_puffle_anim_17 = this.add.sprite(631.3734, 200.1477, "cloudforest", "cloudforest_puffle_anim_17_idle_0001");
		cloudforest_puffle_anim_17.setOrigin(0, 0);

		// cloudforest_cave_btn
		const cloudforest_cave_btn = this.add.zone(651.1, 211.3, 257, 232);

		// cloudforest_cave_btn_down_over
		const cloudforest_cave_btn_down_over = this.add.image(540.3, 138.8, "cloudforest", "Shape_123");
		cloudforest_cave_btn_down_over.setOrigin(0, 0);
		cloudforest_cave_btn_down_over.visible = false;

		// cloudforest_exit_btn
		const cloudforest_exit_btn = this.add.image(634, 593, "cloudforest", "Shape_126");
		cloudforest_exit_btn.setOrigin(0, 0);
		cloudforest_exit_btn.alpha = 0.001;

		// cloudforest_130
		const cloudforest_130 = this.add.image(216.2, -29.7, "cloudforest", "DefineSprite_130");
		cloudforest_130.setOrigin(0, 0);

		// cloudforest_134
		const cloudforest_134 = this.add.image(780.8, 23.5, "cloudforest", "DefineSprite_134");
		cloudforest_134.setOrigin(0, 0);

		// cloudforest_136
		const cloudforest_136 = this.add.image(1403.6, 479.4, "cloudforest", "DefineSprite_136");
		cloudforest_136.setOrigin(0, 0);
		cloudforest_136.scaleX = -1.0044;
		cloudforest_136.scaleY = 1.0039;

		// cloudforest_64
		const cloudforest_64 = this.add.image(466.2, -23.5, "cloudforest", "cloudforest_64_idle_0001");
		cloudforest_64.setOrigin(0, 0);
		cloudforest_64.scaleX = -1;

		// cloudforest_64_2
		const cloudforest_64_2 = this.add.sprite(446.5, 100.6993, "cloudforest", "cloudforest_64_2_idle_0001");
		cloudforest_64_2.setOrigin(0, 0);
		cloudforest_64_2.scaleX = -1;

		// cloudforest_141
		const cloudforest_141 = this.add.image(195, 300.2, "cloudforest", "cloudforest_141_idle_0001");
		cloudforest_141.setOrigin(0, 0);

		// cloudforest_141_2
		const cloudforest_141_2 = this.add.sprite(183.8, 397.5, "cloudforest", "cloudforest_141_2_idle_0001");
		cloudforest_141_2.setOrigin(0, 0);

		// cloudforest_136_2
		const cloudforest_136_2 = this.add.image(1197.8, 144.4, "cloudforest", "DefineSprite_136");
		cloudforest_136_2.setOrigin(0, 0);

		// cloudforest_block
		const cloudforest_block = this.add.image(0, 0, "cloudforest", "DefineSprite_143");
		cloudforest_block.setOrigin(0, 0);
		cloudforest_block.visible = false;

		// cloudforest_rainbowpuffle_trigger
		const cloudforest_rainbowpuffle_trigger = this.add.image(741.9, 370.2, "cloudforest", "DefineSprite_145");
		cloudforest_rainbowpuffle_trigger.setOrigin(0, 0);
		cloudforest_rainbowpuffle_trigger.visible = false;

		// cloudforest_exit_trigger
		const cloudforest_exit_trigger = this.add.image(598, 594, "cloudforest", "DefineSprite_147");
		cloudforest_exit_trigger.setOrigin(0, 0);
		cloudforest_exit_trigger.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_backgroundchunk1_2_idle",
			"phaserAnimationKey": "cloudforest_backgroundchunk1_2_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_backgroundchunk1_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_backgroundchunk1_2_exit_btn_over",
			"phaserAnimationKey": "cloudforest_backgroundchunk1_2_exit_btn_over_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_backgroundchunk1_2_exit_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_backgroundchunk1_3_idle",
			"phaserAnimationKey": "cloudforest_backgroundchunk1_3_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_backgroundchunk1_3_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_backgroundchunk1_3_exit_btn_over",
			"phaserAnimationKey": "cloudforest_backgroundchunk1_3_exit_btn_over_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_backgroundchunk1_3_exit_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_background_64_2_idle",
			"phaserAnimationKey": "cloudforest_background_64_2_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_background_64_2_idle_",
			"frames": Array.from({ length: 155 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_background_78_animation",
			"phaserAnimationKey": "cloudforest_background_78_animation_play",
			"textureKey": "cloudforest",
			"framePrefix": "DefineSprite_78/DefineSprite_78_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_background_83_animation",
			"phaserAnimationKey": "cloudforest_background_83_animation_play",
			"textureKey": "cloudforest",
			"framePrefix": "DefineSprite_83/DefineSprite_83_",
			"frames": Array.from({ length: 123 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_3_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_3_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_3_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_3_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_3_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_3_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_3_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_3_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_3_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_4_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_4_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_4_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_4_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_4_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_4_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_4_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_4_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_4_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_5_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_5_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_5_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_5_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_5_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_5_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_5_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_5_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_5_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_6_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_6_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_6_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_6_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_6_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_6_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_6_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_6_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_6_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_7_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_7_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_7_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_7_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_7_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_7_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_7_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_7_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_7_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_8_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_8_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_8_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_8_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_8_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_8_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_8_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_8_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_8_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_9_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_9_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_9_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_9_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_9_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_9_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_9_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_9_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_9_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_10_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_10_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_10_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_10_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_10_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_10_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_10_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_10_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_10_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_11_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_11_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_11_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_11_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_11_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_11_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_11_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_11_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_11_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_12_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_12_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_12_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_12_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_12_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_12_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_12_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_12_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_12_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_13_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_13_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_13_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_13_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_13_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_13_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_13_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_13_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_13_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_14_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_14_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_14_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_14_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_14_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_14_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_14_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_14_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_14_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_15_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_15_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_15_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_15_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_15_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_15_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_15_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_15_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_15_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_16_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_16_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_16_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_16_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_16_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_16_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_16_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_16_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_16_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_17_idle",
			"phaserAnimationKey": "cloudforest_puffle_anim_17_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_17_idle_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_17_cave_btn_down_in",
			"phaserAnimationKey": "cloudforest_puffle_anim_17_cave_btn_down_in_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_17_cave_btn_down_in_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_puffle_anim_17_cave_btn_down",
			"phaserAnimationKey": "cloudforest_puffle_anim_17_cave_btn_down_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_puffle_anim_17_cave_btn_down_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_64_2_idle",
			"phaserAnimationKey": "cloudforest_64_2_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_64_2_idle_",
			"frames": Array.from({ length: 155 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cloudforest_141_2_idle",
			"phaserAnimationKey": "cloudforest_141_2_idle_play",
			"textureKey": "cloudforest",
			"framePrefix": "cloudforest_141_2_idle_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		cloudforest_background_64_2.play("cloudforest_background_64_2_idle_play");
		cloudforest_background_78.play("cloudforest_background_78_animation_play");
		cloudforest_background_83.play("cloudforest_background_83_animation_play");
		cloudforest_puffle_anim.play("cloudforest_puffle_anim_idle_play");
		cloudforest_puffle_anim_3.play("cloudforest_puffle_anim_3_idle_play");
		cloudforest_puffle_anim_4.play("cloudforest_puffle_anim_4_idle_play");
		cloudforest_puffle_anim_5.play("cloudforest_puffle_anim_5_idle_play");
		cloudforest_puffle_anim_6.play("cloudforest_puffle_anim_6_idle_play");
		cloudforest_puffle_anim_7.play("cloudforest_puffle_anim_7_idle_play");
		cloudforest_puffle_anim_8.play("cloudforest_puffle_anim_8_idle_play");
		cloudforest_puffle_anim_9.play("cloudforest_puffle_anim_9_idle_play");
		cloudforest_puffle_anim_10.play("cloudforest_puffle_anim_10_idle_play");
		cloudforest_puffle_anim_11.play("cloudforest_puffle_anim_11_idle_play");
		cloudforest_puffle_anim_12.play("cloudforest_puffle_anim_12_idle_play");
		cloudforest_puffle_anim_13.play("cloudforest_puffle_anim_13_idle_play");
		cloudforest_puffle_anim_14.play("cloudforest_puffle_anim_14_idle_play");
		cloudforest_puffle_anim_15.play("cloudforest_puffle_anim_15_idle_play");
		cloudforest_puffle_anim_16.play("cloudforest_puffle_anim_16_idle_play");
		cloudforest_puffle_anim_17.play("cloudforest_puffle_anim_17_idle_play");
		cloudforest_64_2.play("cloudforest_64_2_idle_play");
		cloudforest_141_2.play("cloudforest_141_2_idle_play");
		// Creating animations ends here

		// cloudforest_walking_trigger
		const cloudforest_walking_trigger = this.physics.add.sprite(760.5, 480, "cloudforest_walking_trigger");
		cloudforest_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760.5, 480, "cloudforest_walking_trigger");
		this.triggers.push([cloudforest_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// cloudforest_exit_trigger_trigger
		const cloudforest_exit_trigger_trigger = this.physics.add.sprite(598, 594, "cloudforest", "DefineSprite_147");
		cloudforest_exit_trigger_trigger.setOrigin(0, 0);
		cloudforest_exit_trigger_trigger.alpha = 0.001;
		this.triggers.push([cloudforest_exit_trigger_trigger, () => {
			if(this.scene.isActive(SCENE_MAP)) {
				return;
			}

			this.sceneManager.launch(SCENE_MAP);
			this.sceneManager.sendToTop(SCENE_MAP);
		}]);

		// Setting all interactives sprites starts here
		cloudforest_stump_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cloudforest_cave_btn.setInteractive({ useHandCursor: true });
		cloudforest_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		cloudforest_stump_btn.on("pointerover", () => {
			cloudforest_stump_btn_up.visible = false;
			cloudforest_stump_btn_over.visible = true;
		});

		cloudforest_stump_btn.on("pointerout", () => {
			cloudforest_stump_btn_up.visible = true;
			cloudforest_stump_btn_over.visible = false;
		});

		cloudforest_cave_btn.on("pointerover", () => {
			cloudforest_cave_btn_down_over.visible = true;
		});

		cloudforest_cave_btn.on("pointerout", () => {
			cloudforest_cave_btn_down_over.visible = false;
		});

		cloudforest_exit_btn.on("pointerover", () => {
			cloudforest_backgroundchunk1_2.play("cloudforest_backgroundchunk1_2_exit_btn_over_play");
			cloudforest_backgroundchunk1_3.play("cloudforest_backgroundchunk1_3_exit_btn_over_play");
		});

		cloudforest_exit_btn.on("pointerout", () => {
			cloudforest_backgroundchunk1_2.play({ key: "cloudforest_backgroundchunk1_2_idle_play", startFrame: 0 });
			cloudforest_backgroundchunk1_3.play({ key: "cloudforest_backgroundchunk1_3_idle_play", startFrame: 0 });
		});

		cloudforest_cave_btn.on("pointerdown", () => {
			cloudforest_puffle_anim.chain();
			cloudforest_puffle_anim.play("cloudforest_puffle_anim_cave_btn_down_in_play");
			cloudforest_puffle_anim.chain({ key: "cloudforest_puffle_anim_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_3.chain();
			cloudforest_puffle_anim_3.play("cloudforest_puffle_anim_3_cave_btn_down_in_play");
			cloudforest_puffle_anim_3.chain({ key: "cloudforest_puffle_anim_3_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_4.chain();
			cloudforest_puffle_anim_4.play("cloudforest_puffle_anim_4_cave_btn_down_in_play");
			cloudforest_puffle_anim_4.chain({ key: "cloudforest_puffle_anim_4_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_5.chain();
			cloudforest_puffle_anim_5.play("cloudforest_puffle_anim_5_cave_btn_down_in_play");
			cloudforest_puffle_anim_5.chain({ key: "cloudforest_puffle_anim_5_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_6.chain();
			cloudforest_puffle_anim_6.play("cloudforest_puffle_anim_6_cave_btn_down_in_play");
			cloudforest_puffle_anim_6.chain({ key: "cloudforest_puffle_anim_6_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_7.chain();
			cloudforest_puffle_anim_7.play("cloudforest_puffle_anim_7_cave_btn_down_in_play");
			cloudforest_puffle_anim_7.chain({ key: "cloudforest_puffle_anim_7_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_8.chain();
			cloudforest_puffle_anim_8.play("cloudforest_puffle_anim_8_cave_btn_down_in_play");
			cloudforest_puffle_anim_8.chain({ key: "cloudforest_puffle_anim_8_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_9.chain();
			cloudforest_puffle_anim_9.play("cloudforest_puffle_anim_9_cave_btn_down_in_play");
			cloudforest_puffle_anim_9.chain({ key: "cloudforest_puffle_anim_9_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_10.chain();
			cloudforest_puffle_anim_10.play("cloudforest_puffle_anim_10_cave_btn_down_in_play");
			cloudforest_puffle_anim_10.chain({ key: "cloudforest_puffle_anim_10_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_11.chain();
			cloudforest_puffle_anim_11.play("cloudforest_puffle_anim_11_cave_btn_down_in_play");
			cloudforest_puffle_anim_11.chain({ key: "cloudforest_puffle_anim_11_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_12.chain();
			cloudforest_puffle_anim_12.play("cloudforest_puffle_anim_12_cave_btn_down_in_play");
			cloudforest_puffle_anim_12.chain({ key: "cloudforest_puffle_anim_12_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_13.chain();
			cloudforest_puffle_anim_13.play("cloudforest_puffle_anim_13_cave_btn_down_in_play");
			cloudforest_puffle_anim_13.chain({ key: "cloudforest_puffle_anim_13_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_14.chain();
			cloudforest_puffle_anim_14.play("cloudforest_puffle_anim_14_cave_btn_down_in_play");
			cloudforest_puffle_anim_14.chain({ key: "cloudforest_puffle_anim_14_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_15.chain();
			cloudforest_puffle_anim_15.play("cloudforest_puffle_anim_15_cave_btn_down_in_play");
			cloudforest_puffle_anim_15.chain({ key: "cloudforest_puffle_anim_15_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_16.chain();
			cloudforest_puffle_anim_16.play("cloudforest_puffle_anim_16_cave_btn_down_in_play");
			cloudforest_puffle_anim_16.chain({ key: "cloudforest_puffle_anim_16_cave_btn_down_play", startFrame: 0 });
			cloudforest_puffle_anim_17.chain();
			cloudforest_puffle_anim_17.play("cloudforest_puffle_anim_17_cave_btn_down_in_play");
			cloudforest_puffle_anim_17.chain({ key: "cloudforest_puffle_anim_17_cave_btn_down_play", startFrame: 0 });
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
