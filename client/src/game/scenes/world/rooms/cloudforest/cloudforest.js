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
		// cloudforestBackgroundchunk1
		const cloudforestBackgroundchunk1 = this.add.image(-243, -98, "cloudforest", "cloudforest_backgroundchunk1_idle_0001");
		cloudforestBackgroundchunk1.setOrigin(0, 0);

		// cloudforestBackgroundchunk12
		const cloudforestBackgroundchunk12 = this.add.sprite(652.8, 656.1, "cloudforest", "cloudforest_backgroundchunk1_2_idle_0001");
		cloudforestBackgroundchunk12.setOrigin(0, 0);

		// cloudforestBackgroundchunk12Cover
		const cloudforestBackgroundchunk12Cover = this.add.image(18.9, 58.4, "cloudforest", "cloudforest_backgroundchunk1_2_cover_idle_0001");
		cloudforestBackgroundchunk12Cover.setOrigin(0, 0);

		// cloudforestBackgroundchunk13
		const cloudforestBackgroundchunk13 = this.add.sprite(822.6074, 637.6, "cloudforest", "cloudforest_backgroundchunk1_3_idle_0001");
		cloudforestBackgroundchunk13.setOrigin(0, 0);

		// cloudforestBackground64
		const cloudforestBackground64 = this.add.image(148.9, -192.1, "cloudforest", "cloudforest_background_64_idle_0001");
		cloudforestBackground64.setOrigin(0, 0);

		// cloudforestBackground642
		const cloudforestBackground642 = this.add.sprite(168.6, -67.9007, "cloudforest", "cloudforest_background_64_2_idle_0001");
		cloudforestBackground642.setOrigin(0, 0);

		// cloudforestBackground66
		const cloudforestBackground66 = this.add.image(215.4, -30.3, "cloudforest", "DefineSprite_66");
		cloudforestBackground66.setOrigin(0, 0);

		// cloudforestStumpBtn
		const cloudforestStumpBtn = this.add.image(709.5, 369.2, "cloudforest", "Shape_70");
		cloudforestStumpBtn.setOrigin(0, 0);
		cloudforestStumpBtn.alpha = 0.001;

		// cloudforestStumpBtnUp
		const cloudforestStumpBtnUp = this.add.image(706.7, 369.6, "cloudforest", "Shape_67");
		cloudforestStumpBtnUp.setOrigin(0, 0);

		// cloudforestStumpBtnOver
		const cloudforestStumpBtnOver = this.add.image(697.7, 363.4, "cloudforest", "Shape_68");
		cloudforestStumpBtnOver.setOrigin(0, 0);
		cloudforestStumpBtnOver.visible = false;

		// cloudforestStumpBtnDown
		const cloudforestStumpBtnDown = this.add.image(702.5, 365.5, "cloudforest", "Shape_69");
		cloudforestStumpBtnDown.setOrigin(0, 0);
		cloudforestStumpBtnDown.visible = false;

		// cloudforestBackground78
		const cloudforestBackground78 = this.add.sprite(813.817, 601.2685, "cloudforest", "DefineSprite_78/DefineSprite_78_0001");
		cloudforestBackground78.setOrigin(0, 0);
		cloudforestBackground78.scaleX = 0.9237;
		cloudforestBackground78.scaleY = 0.9988;
		cloudforestBackground78.angle = -4.3646;

		// cloudforestBackground83
		const cloudforestBackground83 = this.add.sprite(812.7, 620.2, "cloudforest", "DefineSprite_83/DefineSprite_83_0001");
		cloudforestBackground83.setOrigin(0, 0);
		cloudforestBackground83.visible = false;

		// cloudforestBackground8382
		const cloudforestBackground8382 = this.add.sprite(832.4, 663.8, "cloudforest", "DefineSprite_82/DefineSprite_82_0001");
		cloudforestBackground8382.setOrigin(0, 0);

		// cloudforestBackground83822
		const cloudforestBackground83822 = this.add.sprite(812.7, 620.2, "cloudforest", "DefineSprite_82/DefineSprite_82_0001");
		cloudforestBackground83822.setOrigin(0, 0);
		cloudforestBackground83822.visible = false;

		// cloudforestPuffleAnim
		const cloudforestPuffleAnim = this.add.sprite(607.2171, 133.3545, "cloudforest", "cloudforest_puffle_anim_idle_0001");
		cloudforestPuffleAnim.setOrigin(0, 0);

		// cloudforestPuffleAnim3
		const cloudforestPuffleAnim3 = this.add.sprite(566.0953, 148.3545, "cloudforest", "cloudforest_puffle_anim_3_idle_0001");
		cloudforestPuffleAnim3.setOrigin(0, 0);

		// cloudforestPuffleAnim4
		const cloudforestPuffleAnim4 = this.add.sprite(542.0953, 177.3545, "cloudforest", "cloudforest_puffle_anim_4_idle_0001");
		cloudforestPuffleAnim4.setOrigin(0, 0);

		// cloudforestPuffleAnim5
		const cloudforestPuffleAnim5 = this.add.sprite(648.8026, 148.4, "cloudforest", "cloudforest_puffle_anim_5_idle_0001");
		cloudforestPuffleAnim5.setOrigin(0, 0);

		// cloudforestPuffleAnim6
		const cloudforestPuffleAnim6 = this.add.sprite(685.8026, 165.4, "cloudforest", "cloudforest_puffle_anim_6_idle_0001");
		cloudforestPuffleAnim6.setOrigin(0, 0);

		// cloudforestPuffleAnim7
		const cloudforestPuffleAnim7 = this.add.sprite(591.8026, 161.4, "cloudforest", "cloudforest_puffle_anim_7_idle_0001");
		cloudforestPuffleAnim7.setOrigin(0, 0);

		// cloudforestPuffleAnim8
		const cloudforestPuffleAnim8 = this.add.sprite(629.8026, 178.4, "cloudforest", "cloudforest_puffle_anim_8_idle_0001");
		cloudforestPuffleAnim8.setOrigin(0, 0);

		// cloudforestPuffleAnim9
		const cloudforestPuffleAnim9 = this.add.sprite(579.5026, 180.8, "cloudforest", "cloudforest_puffle_anim_9_idle_0001");
		cloudforestPuffleAnim9.setOrigin(0, 0);

		// cloudforestPuffleAnim10
		const cloudforestPuffleAnim10 = this.add.sprite(688.4734, 200.7477, "cloudforest", "cloudforest_puffle_anim_10_idle_0001");
		cloudforestPuffleAnim10.setOrigin(0, 0);

		// cloudforestPuffleAnim11
		const cloudforestPuffleAnim11 = this.add.sprite(518.5886, 158.5578, "cloudforest", "cloudforest_puffle_anim_11_idle_0001");
		cloudforestPuffleAnim11.setOrigin(0, 0);

		// cloudforestPuffleAnim12
		const cloudforestPuffleAnim12 = this.add.sprite(499.8843, 188.9753, "cloudforest", "cloudforest_puffle_anim_12_idle_0001");
		cloudforestPuffleAnim12.setOrigin(0, 0);

		// cloudforestPuffleAnim13
		const cloudforestPuffleAnim13 = this.add.sprite(714.0835, 307.4159, "cloudforest", "cloudforest_puffle_anim_13_idle_0001");
		cloudforestPuffleAnim13.setOrigin(0, 0);

		// cloudforestPuffleAnim14
		const cloudforestPuffleAnim14 = this.add.sprite(590.0845, 198.8829, "cloudforest", "cloudforest_puffle_anim_14_idle_0001");
		cloudforestPuffleAnim14.setOrigin(0, 0);

		// cloudforestPuffleAnim15
		const cloudforestPuffleAnim15 = this.add.sprite(613.5845, 216.5486, "cloudforest", "cloudforest_puffle_anim_15_idle_0001");
		cloudforestPuffleAnim15.setOrigin(0, 0);

		// cloudforestPuffleAnim16
		const cloudforestPuffleAnim16 = this.add.sprite(534.9892, 201.7477, "cloudforest", "cloudforest_puffle_anim_16_idle_0001");
		cloudforestPuffleAnim16.setOrigin(0, 0);

		// cloudforestPuffleAnim17
		const cloudforestPuffleAnim17 = this.add.sprite(631.3734, 200.1477, "cloudforest", "cloudforest_puffle_anim_17_idle_0001");
		cloudforestPuffleAnim17.setOrigin(0, 0);

		// cloudforestCaveBtn
		const cloudforestCaveBtn = this.add.zone(651.1, 211.3, 257, 232);

		// cloudforestCaveBtnDownOver
		const cloudforestCaveBtnDownOver = this.add.image(540.3, 138.8, "cloudforest", "Shape_123");
		cloudforestCaveBtnDownOver.setOrigin(0, 0);
		cloudforestCaveBtnDownOver.visible = false;

		// cloudforestExitBtn
		const cloudforestExitBtn = this.add.image(634, 593, "cloudforest", "Shape_126");
		cloudforestExitBtn.setOrigin(0, 0);
		cloudforestExitBtn.alpha = 0.001;

		// cloudforest130
		const cloudforest130 = this.add.image(216.2, -29.7, "cloudforest", "DefineSprite_130");
		cloudforest130.setOrigin(0, 0);

		// cloudforest134
		const cloudforest134 = this.add.image(780.8, 23.5, "cloudforest", "DefineSprite_134");
		cloudforest134.setOrigin(0, 0);

		// cloudforest136
		const cloudforest136 = this.add.image(1403.6, 479.4, "cloudforest", "DefineSprite_136");
		cloudforest136.setOrigin(0, 0);
		cloudforest136.scaleX = -1.0044;
		cloudforest136.scaleY = 1.0039;

		// cloudforest64
		const cloudforest64 = this.add.image(466.2, -23.5, "cloudforest", "cloudforest_64_idle_0001");
		cloudforest64.setOrigin(0, 0);
		cloudforest64.scaleX = -1;

		// cloudforest642
		const cloudforest642 = this.add.sprite(446.5, 100.6993, "cloudforest", "cloudforest_64_2_idle_0001");
		cloudforest642.setOrigin(0, 0);
		cloudforest642.scaleX = -1;

		// cloudforest141
		const cloudforest141 = this.add.image(195, 300.2, "cloudforest", "cloudforest_141_idle_0001");
		cloudforest141.setOrigin(0, 0);

		// cloudforest1412
		const cloudforest1412 = this.add.sprite(183.8, 397.5, "cloudforest", "cloudforest_141_2_idle_0001");
		cloudforest1412.setOrigin(0, 0);

		// cloudforest1362
		const cloudforest1362 = this.add.image(1197.8, 144.4, "cloudforest", "DefineSprite_136");
		cloudforest1362.setOrigin(0, 0);

		// cloudforestBlock
		const cloudforestBlock = this.add.image(0, 0, "cloudforest", "DefineSprite_143");
		cloudforestBlock.setOrigin(0, 0);
		cloudforestBlock.visible = false;

		// cloudforestRainbowpuffleTrigger
		const cloudforestRainbowpuffleTrigger = this.add.image(741.9, 370.2, "cloudforest", "DefineSprite_145");
		cloudforestRainbowpuffleTrigger.setOrigin(0, 0);
		cloudforestRainbowpuffleTrigger.visible = false;

		// cloudforestExitTrigger
		const cloudforestExitTrigger = this.add.image(598, 594, "cloudforest", "DefineSprite_147");
		cloudforestExitTrigger.setOrigin(0, 0);
		cloudforestExitTrigger.visible = false;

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

		cloudforestBackground642.play("cloudforest_background_64_2_idle_play");
		cloudforestBackground78.play("cloudforest_background_78_animation_play");
		cloudforestBackground83.play("cloudforest_background_83_animation_play");
		cloudforestPuffleAnim.play("cloudforest_puffle_anim_idle_play");
		cloudforestPuffleAnim3.play("cloudforest_puffle_anim_3_idle_play");
		cloudforestPuffleAnim4.play("cloudforest_puffle_anim_4_idle_play");
		cloudforestPuffleAnim5.play("cloudforest_puffle_anim_5_idle_play");
		cloudforestPuffleAnim6.play("cloudforest_puffle_anim_6_idle_play");
		cloudforestPuffleAnim7.play("cloudforest_puffle_anim_7_idle_play");
		cloudforestPuffleAnim8.play("cloudforest_puffle_anim_8_idle_play");
		cloudforestPuffleAnim9.play("cloudforest_puffle_anim_9_idle_play");
		cloudforestPuffleAnim10.play("cloudforest_puffle_anim_10_idle_play");
		cloudforestPuffleAnim11.play("cloudforest_puffle_anim_11_idle_play");
		cloudforestPuffleAnim12.play("cloudforest_puffle_anim_12_idle_play");
		cloudforestPuffleAnim13.play("cloudforest_puffle_anim_13_idle_play");
		cloudforestPuffleAnim14.play("cloudforest_puffle_anim_14_idle_play");
		cloudforestPuffleAnim15.play("cloudforest_puffle_anim_15_idle_play");
		cloudforestPuffleAnim16.play("cloudforest_puffle_anim_16_idle_play");
		cloudforestPuffleAnim17.play("cloudforest_puffle_anim_17_idle_play");
		cloudforest642.play("cloudforest_64_2_idle_play");
		cloudforest1412.play("cloudforest_141_2_idle_play");
		// Creating animations ends here

		// cloudforestWalkingTrigger
		const cloudforestWalkingTrigger = this.physics.add.sprite(760, 480, "cloudforest_walking_trigger");
		cloudforestWalkingTrigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "cloudforest_walking_trigger");
		this.triggers.push([cloudforestWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// cloudforestExitTriggerTrigger
		const cloudforestExitTriggerTrigger = this.createTriggerArea([[956.2, 628.1, 970.9, 640.3, 982.9, 653.8, 992.2, 668.6, 998.9, 684.8, 1002.9, 702.2, 1004.2, 721, 1002.6, 740.5, 998, 757.5, 994.5, 765.1, 984.6, 778.7, 978.4, 784.2, 963.7, 791.6, 946.2, 794, 925.4, 790.9, 906.9, 783.8, 855.1, 758.6, 837.9, 753.1, 819.2, 750.2, 799.2, 750.5, 776.5, 753.4, 679.9, 775.9, 662.4, 777.7, 646.3, 776.9, 632, 771.6, 618, 762.1, 606.9, 750.3, 600.2, 737.6, 598.6, 730.9, 598.6, 717.7, 603.5, 704.4, 613.3, 690, 635.6, 667.9, 654.3, 653.8, 688.1, 633.4, 712.8, 621.5, 751.4, 607.2, 779.2, 599.9, 805.8, 595.5, 831, 594, 856.1, 594.9, 879.6, 597.8, 901.3, 602.5, 921.3, 609.2, 939.6, 617.7]]);
		this.triggers.push([cloudforestExitTriggerTrigger, () => {
			if(this.scene.isActive(SCENE_MAP)) {
				return;
			}

			this.sceneManager.launch(SCENE_MAP);
			this.sceneManager.sendToTop(SCENE_MAP);
		}]);

		// Setting all interactives sprites starts here
		cloudforestStumpBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cloudforestCaveBtn.setInteractive({ useHandCursor: true });
		cloudforestExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		cloudforestStumpBtn.on("pointerover", () => {
			cloudforestStumpBtnUp.visible = false;
			cloudforestStumpBtnOver.visible = true;
		});

		cloudforestStumpBtn.on("pointerout", () => {
			cloudforestStumpBtnUp.visible = true;
			cloudforestStumpBtnOver.visible = false;
		});

		cloudforestCaveBtn.on("pointerover", () => {
			cloudforestCaveBtnDownOver.visible = true;
		});

		cloudforestCaveBtn.on("pointerout", () => {
			cloudforestCaveBtnDownOver.visible = false;
		});

		cloudforestExitBtn.on("pointerover", () => {
			cloudforestBackgroundchunk12.play("cloudforest_backgroundchunk1_2_exit_btn_over_play");
			cloudforestBackgroundchunk13.play("cloudforest_backgroundchunk1_3_exit_btn_over_play");
		});

		cloudforestExitBtn.on("pointerout", () => {
			cloudforestBackgroundchunk12.play({ key: "cloudforest_backgroundchunk1_2_idle_play", startFrame: 0 });
			cloudforestBackgroundchunk13.play({ key: "cloudforest_backgroundchunk1_3_idle_play", startFrame: 0 });
		});

		cloudforestCaveBtn.on("pointerdown", () => {
			cloudforestPuffleAnim.chain();
			cloudforestPuffleAnim.play("cloudforest_puffle_anim_cave_btn_down_in_play");
			cloudforestPuffleAnim.chain({ key: "cloudforest_puffle_anim_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim3.chain();
			cloudforestPuffleAnim3.play("cloudforest_puffle_anim_3_cave_btn_down_in_play");
			cloudforestPuffleAnim3.chain({ key: "cloudforest_puffle_anim_3_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim4.chain();
			cloudforestPuffleAnim4.play("cloudforest_puffle_anim_4_cave_btn_down_in_play");
			cloudforestPuffleAnim4.chain({ key: "cloudforest_puffle_anim_4_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim5.chain();
			cloudforestPuffleAnim5.play("cloudforest_puffle_anim_5_cave_btn_down_in_play");
			cloudforestPuffleAnim5.chain({ key: "cloudforest_puffle_anim_5_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim6.chain();
			cloudforestPuffleAnim6.play("cloudforest_puffle_anim_6_cave_btn_down_in_play");
			cloudforestPuffleAnim6.chain({ key: "cloudforest_puffle_anim_6_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim7.chain();
			cloudforestPuffleAnim7.play("cloudforest_puffle_anim_7_cave_btn_down_in_play");
			cloudforestPuffleAnim7.chain({ key: "cloudforest_puffle_anim_7_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim8.chain();
			cloudforestPuffleAnim8.play("cloudforest_puffle_anim_8_cave_btn_down_in_play");
			cloudforestPuffleAnim8.chain({ key: "cloudforest_puffle_anim_8_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim9.chain();
			cloudforestPuffleAnim9.play("cloudforest_puffle_anim_9_cave_btn_down_in_play");
			cloudforestPuffleAnim9.chain({ key: "cloudforest_puffle_anim_9_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim10.chain();
			cloudforestPuffleAnim10.play("cloudforest_puffle_anim_10_cave_btn_down_in_play");
			cloudforestPuffleAnim10.chain({ key: "cloudforest_puffle_anim_10_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim11.chain();
			cloudforestPuffleAnim11.play("cloudforest_puffle_anim_11_cave_btn_down_in_play");
			cloudforestPuffleAnim11.chain({ key: "cloudforest_puffle_anim_11_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim12.chain();
			cloudforestPuffleAnim12.play("cloudforest_puffle_anim_12_cave_btn_down_in_play");
			cloudforestPuffleAnim12.chain({ key: "cloudforest_puffle_anim_12_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim13.chain();
			cloudforestPuffleAnim13.play("cloudforest_puffle_anim_13_cave_btn_down_in_play");
			cloudforestPuffleAnim13.chain({ key: "cloudforest_puffle_anim_13_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim14.chain();
			cloudforestPuffleAnim14.play("cloudforest_puffle_anim_14_cave_btn_down_in_play");
			cloudforestPuffleAnim14.chain({ key: "cloudforest_puffle_anim_14_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim15.chain();
			cloudforestPuffleAnim15.play("cloudforest_puffle_anim_15_cave_btn_down_in_play");
			cloudforestPuffleAnim15.chain({ key: "cloudforest_puffle_anim_15_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim16.chain();
			cloudforestPuffleAnim16.play("cloudforest_puffle_anim_16_cave_btn_down_in_play");
			cloudforestPuffleAnim16.chain({ key: "cloudforest_puffle_anim_16_cave_btn_down_play", startFrame: 0 });
			cloudforestPuffleAnim17.chain();
			cloudforestPuffleAnim17.play("cloudforest_puffle_anim_17_cave_btn_down_in_play");
			cloudforestPuffleAnim17.chain({ key: "cloudforest_puffle_anim_17_cave_btn_down_play", startFrame: 0 });
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
