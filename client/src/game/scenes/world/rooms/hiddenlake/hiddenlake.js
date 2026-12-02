import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_UNDERWATER_NOTE, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_FOREST, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_UNDERWATER } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"hiddenlake_sound_31.mp3"
];

export class HiddenLakeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_HIDDEN_LAKE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "hiddenlake",
			paths: ["assets/world/rooms/hiddenlake/hiddenlake-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "hidden_lake_walking_trigger",
			"paths": ["assets/world/rooms/hiddenlake/hidden_lake_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/hiddenlake/" + file]
			});
		}
	}

	createContent() {
		// hiddenlake_background_21
		const hiddenlake_background_21 = this.add.image(-20, -21.5, "hiddenlake", "DefineSprite_21");
		hiddenlake_background_21.setOrigin(0, 0);

		// hiddenlake_squiddoor
		const hiddenlake_squiddoor = this.add.sprite(1322.6, 309.5, "hiddenlake", "DefineSprite_32/DefineSprite_32_0001");
		hiddenlake_squiddoor.setOrigin(0, 0);

		// hiddenlake_keyclue_btn
		const hiddenlake_keyclue_btn = this.add.zone(1362.9, 507.2, 44.6, 71.4);

		// hiddenlake_keyclue_btn_down_over
		const hiddenlake_keyclue_btn_down_over = this.add.image(1340.6, 471.5, "hiddenlake", "Shape_27");
		hiddenlake_keyclue_btn_down_over.setOrigin(0, 0);
		hiddenlake_keyclue_btn_down_over.visible = false;

		// hiddenlake_keyclue_btn_down_over_up
		const hiddenlake_keyclue_btn_down_over_up = this.add.image(1344.6, 475.5, "hiddenlake", "DefineSprite_26");
		hiddenlake_keyclue_btn_down_over_up.setOrigin(0, 0);
		hiddenlake_keyclue_btn_down_over_up.scaleX = 0.5666;
		hiddenlake_keyclue_btn_down_over_up.scaleY = 0.5666;

		// hiddenlake_pizza_btn
		const hiddenlake_pizza_btn = this.add.image(1383.7303, 481.8918, "hiddenlake", "Shape_29");
		hiddenlake_pizza_btn.setOrigin(0, 0);
		hiddenlake_pizza_btn.scaleX = 0.7437;
		hiddenlake_pizza_btn.scaleY = 1.7637;
		hiddenlake_pizza_btn.alpha = 0.001;

		// hiddenlake_background_43
		const hiddenlake_background_43 = this.add.sprite(730.2529, 429.3876, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43.setOrigin(0, 0);
		hiddenlake_background_43.scaleX = 0.8109;
		hiddenlake_background_43.scaleY = -0.7043;
		hiddenlake_background_43.angle = 179.0878;
		hiddenlake_background_43.setTint(0x4d4d4d);

		// hiddenlake_background_43_2
		const hiddenlake_background_43_2 = this.add.sprite(757.2021, 430.7355, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_2.setOrigin(0, 0);
		hiddenlake_background_43_2.scaleX = 0.7981;
		hiddenlake_background_43_2.scaleY = -0.7335;
		hiddenlake_background_43_2.angle = 178.8564;
		hiddenlake_background_43_2.setTint(0x4d4d4d);

		// hiddenlake_background_43_3
		const hiddenlake_background_43_3 = this.add.sprite(1088.2992, 434.8114, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_3.setOrigin(0, 0);
		hiddenlake_background_43_3.scaleX = 0.9023;
		hiddenlake_background_43_3.scaleY = -0.7838;
		hiddenlake_background_43_3.angle = 179.0862;
		hiddenlake_background_43_3.setTint(0x4d4d4d);

		// hiddenlake_background_43_4
		const hiddenlake_background_43_4 = this.add.sprite(1124.0659, 434.6057, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_4.setOrigin(0, 0);
		hiddenlake_background_43_4.scaleX = 0.7975;
		hiddenlake_background_43_4.scaleY = -0.7341;
		hiddenlake_background_43_4.angle = 177.6082;
		hiddenlake_background_43_4.setTint(0x4d4d4d);

		// hiddenlake_background_48
		const hiddenlake_background_48 = this.add.sprite(1011.2382, 145.3294, "hiddenlake", "DefineSprite_48/DefineSprite_48_0001");
		hiddenlake_background_48.setOrigin(0, 0);
		hiddenlake_background_48.scaleX = 1.0088;
		hiddenlake_background_48.scaleY = 0.9466;
		hiddenlake_background_48.angle = 1.7224;
		hiddenlake_background_48.visible = false;

		// hiddenlake_background_48_47
		const hiddenlake_background_48_47 = this.add.sprite(1011.2382, 145.3294, "hiddenlake", "DefineSprite_47/DefineSprite_47_0001");
		hiddenlake_background_48_47.setOrigin(0, 0);
		hiddenlake_background_48_47.scaleX = 1.6905;
		hiddenlake_background_48_47.scaleY = 1.5844;
		hiddenlake_background_48_47.angle = 1.7224;

		// hiddenlake_background_55
		const hiddenlake_background_55 = this.add.sprite(985.3309, 366.3303, "hiddenlake", "DefineSprite_55/DefineSprite_55_0001");
		hiddenlake_background_55.setOrigin(0, 0);
		hiddenlake_background_55.scaleX = 0.6296;
		hiddenlake_background_55.scaleY = 1.0162;
		hiddenlake_background_55.angle = 7.0592;

		// hiddenlake_background_48_2
		const hiddenlake_background_48_2 = this.add.sprite(777.0674, 139.6366, "hiddenlake", "DefineSprite_48/DefineSprite_48_0001");
		hiddenlake_background_48_2.setOrigin(0, 0);
		hiddenlake_background_48_2.scaleX = 0.9082;
		hiddenlake_background_48_2.scaleY = -1.0091;
		hiddenlake_background_48_2.angle = 179.9983;
		hiddenlake_background_48_2.visible = false;

		// hiddenlake_background_48_2_47
		const hiddenlake_background_48_2_47 = this.add.sprite(777.0674, 139.6366, "hiddenlake", "DefineSprite_47/DefineSprite_47_0001");
		hiddenlake_background_48_2_47.setOrigin(0, 0);
		hiddenlake_background_48_2_47.scaleX = 1.522;
		hiddenlake_background_48_2_47.scaleY = -1.689;
		hiddenlake_background_48_2_47.angle = 179.9983;

		// hiddenlake_background_55_2
		const hiddenlake_background_55_2 = this.add.sprite(638.4309, 360.0303, "hiddenlake", "DefineSprite_55/DefineSprite_55_0001");
		hiddenlake_background_55_2.setOrigin(0, 0);
		hiddenlake_background_55_2.scaleX = 0.6296;
		hiddenlake_background_55_2.scaleY = 1.0162;
		hiddenlake_background_55_2.angle = 7.0592;

		// hiddenlake_background_43_5
		const hiddenlake_background_43_5 = this.add.sprite(707.0926, 116.15, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_5.setOrigin(0, 0);
		hiddenlake_background_43_5.scaleX = 0.5005;
		hiddenlake_background_43_5.scaleY = -0.7751;
		hiddenlake_background_43_5.angle = 173.0684;
		hiddenlake_background_43_5.setTint(0x707070);

		// hiddenlake_background_43_6
		const hiddenlake_background_43_6 = this.add.sprite(766.2013, 109.3972, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_6.setOrigin(0, 0);
		hiddenlake_background_43_6.scaleX = 0.6621;
		hiddenlake_background_43_6.scaleY = -1.0254;
		hiddenlake_background_43_6.angle = 173.0701;
		hiddenlake_background_43_6.setTint(0x707070);

		// hiddenlake_background_43_7
		const hiddenlake_background_43_7 = this.add.sprite(1103.2074, 129.45, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_7.setOrigin(0, 0);
		hiddenlake_background_43_7.scaleX = 0.5005;
		hiddenlake_background_43_7.scaleY = 0.7751;
		hiddenlake_background_43_7.angle = 6.9316;
		hiddenlake_background_43_7.setTint(0x707070);

		// hiddenlake_background_43_8
		const hiddenlake_background_43_8 = this.add.sprite(1043.9987, 118.1972, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlake_background_43_8.setOrigin(0, 0);
		hiddenlake_background_43_8.scaleX = 0.6621;
		hiddenlake_background_43_8.scaleY = 1.0254;
		hiddenlake_background_43_8.angle = 6.9299;
		hiddenlake_background_43_8.setTint(0x707070);

		// hiddenlake_background_87
		const hiddenlake_background_87 = this.add.image(-20, -21.5, "hiddenlake", "DefineSprite_87");
		hiddenlake_background_87.setOrigin(0, 0);

		// hiddenlake_91
		const hiddenlake_91 = this.add.image(365.9699, 196.5522, "hiddenlake", "DefineSprite_91");
		hiddenlake_91.setOrigin(0, 0);
		hiddenlake_91.scaleX = 1.0037;
		hiddenlake_91.scaleY = -1.0047;
		hiddenlake_91.angle = 180;

		// hiddenlake_93
		const hiddenlake_93 = this.add.image(251.6, 288.7, "hiddenlake", "DefineSprite_93");
		hiddenlake_93.setOrigin(0, 0);

		// hiddenlake_95
		const hiddenlake_95 = this.add.image(561.5, 254.9, "hiddenlake", "DefineSprite_95");
		hiddenlake_95.setOrigin(0, 0);

		// hiddenlake_97
		const hiddenlake_97 = this.add.image(284, 334.5, "hiddenlake", "DefineSprite_97");
		hiddenlake_97.setOrigin(0, 0);

		// hiddenlake_99
		const hiddenlake_99 = this.add.image(192, 250.5, "hiddenlake", "DefineSprite_99");
		hiddenlake_99.setOrigin(0, 0);

		// hiddenlake_101
		const hiddenlake_101 = this.add.image(523.1, 301.5, "hiddenlake", "DefineSprite_101");
		hiddenlake_101.setOrigin(0, 0);

		// hiddenlake_103
		const hiddenlake_103 = this.add.image(433, 413.4, "hiddenlake", "DefineSprite_103");
		hiddenlake_103.setOrigin(0, 0);

		// hiddenlake_105
		const hiddenlake_105 = this.add.image(-21.5, 276.5, "hiddenlake", "DefineSprite_105");
		hiddenlake_105.setOrigin(0, 0);

		// hiddenlake_65
		const hiddenlake_65 = this.add.image(15.5, 588, "hiddenlake", "DefineSprite_65");
		hiddenlake_65.setOrigin(0, 0);

		// hiddenlake_65_2
		const hiddenlake_65_2 = this.add.image(9.4, 622.9, "hiddenlake", "DefineSprite_65");
		hiddenlake_65_2.setOrigin(0, 0);

		// hiddenlake_108
		const hiddenlake_108 = this.add.image(-21.5, 549.9, "hiddenlake", "DefineSprite_108");
		hiddenlake_108.setOrigin(0, 0);

		// hiddenlake_111
		const hiddenlake_111 = this.add.image(68.1, 669.8, "hiddenlake", "DefineSprite_111");
		hiddenlake_111.setOrigin(0, 0);

		// hiddenlake_115
		const hiddenlake_115 = this.add.image(0, 652.1, "hiddenlake", "DefineSprite_115");
		hiddenlake_115.setOrigin(0, 0);

		// hiddenlake_117
		const hiddenlake_117 = this.add.image(544.8, 467.7, "hiddenlake", "DefineSprite_117");
		hiddenlake_117.setOrigin(0, 0);

		// hiddenlake_119
		const hiddenlake_119 = this.add.image(453.9, 480.2, "hiddenlake", "DefineSprite_119");
		hiddenlake_119.setOrigin(0, 0);

		// hiddenlake_121
		const hiddenlake_121 = this.add.image(377.6, 510.6, "hiddenlake", "DefineSprite_121");
		hiddenlake_121.setOrigin(0, 0);

		// hiddenlake_123
		const hiddenlake_123 = this.add.image(413.4, 525.6, "hiddenlake", "DefineSprite_123");
		hiddenlake_123.setOrigin(0, 0);

		// hiddenlake_125
		const hiddenlake_125 = this.add.image(543.3, 575.6, "hiddenlake", "DefineSprite_125");
		hiddenlake_125.setOrigin(0, 0);

		// hiddenlake_127
		const hiddenlake_127 = this.add.image(575.5, 590.9, "hiddenlake", "DefineSprite_127");
		hiddenlake_127.setOrigin(0, 0);

		// hiddenlake_129
		const hiddenlake_129 = this.add.image(608.1, 605.6, "hiddenlake", "DefineSprite_129");
		hiddenlake_129.setOrigin(0, 0);

		// hiddenlake_131
		const hiddenlake_131 = this.add.image(606.5, 625.5, "hiddenlake", "DefineSprite_131");
		hiddenlake_131.setOrigin(0, 0);

		// hiddenlake_133
		const hiddenlake_133 = this.add.image(542, 665.6, "hiddenlake", "DefineSprite_133");
		hiddenlake_133.setOrigin(0, 0);

		// hiddenlake_135
		const hiddenlake_135 = this.add.image(480.3, 559.3, "hiddenlake", "DefineSprite_135");
		hiddenlake_135.setOrigin(0, 0);

		// hiddenlake_137
		const hiddenlake_137 = this.add.image(518.4, 685.6, "hiddenlake", "DefineSprite_137");
		hiddenlake_137.setOrigin(0, 0);

		// hiddenlake_139
		const hiddenlake_139 = this.add.image(545.7, 705.6, "hiddenlake", "DefineSprite_139");
		hiddenlake_139.setOrigin(0, 0);

		// hiddenlake_141
		const hiddenlake_141 = this.add.image(626.8, 725.6, "hiddenlake", "DefineSprite_141");
		hiddenlake_141.setOrigin(0, 0);

		// hiddenlake_143
		const hiddenlake_143 = this.add.image(662.1, 745.6, "hiddenlake", "DefineSprite_143");
		hiddenlake_143.setOrigin(0, 0);

		// hiddenlake_145
		const hiddenlake_145 = this.add.image(684.2, 766, "hiddenlake", "DefineSprite_145");
		hiddenlake_145.setOrigin(0, 0);

		// hiddenlake_147
		const hiddenlake_147 = this.add.image(979.6, 805.2, "hiddenlake", "DefineSprite_147");
		hiddenlake_147.setOrigin(0, 0);

		// hiddenlake_149
		const hiddenlake_149 = this.add.image(624.2, 479.1, "hiddenlake", "DefineSprite_149");
		hiddenlake_149.setOrigin(0, 0);

		// hiddenlake_151
		const hiddenlake_151 = this.add.image(378.6, 496.9, "hiddenlake", "DefineSprite_151");
		hiddenlake_151.setOrigin(0, 0);

		// hiddenlake_153
		const hiddenlake_153 = this.add.image(441.6, 542.6, "hiddenlake", "DefineSprite_153");
		hiddenlake_153.setOrigin(0, 0);

		// hiddenlake_155
		const hiddenlake_155 = this.add.image(591.9, 645.5, "hiddenlake", "DefineSprite_155");
		hiddenlake_155.setOrigin(0, 0);

		// hiddenlake_157
		const hiddenlake_157 = this.add.image(762.3, 785.5, "hiddenlake", "DefineSprite_157");
		hiddenlake_157.setOrigin(0, 0);

		// hiddenlake_foreground
		const hiddenlake_foreground = this.add.image(-21.5, -21.5, "hiddenlake", "DefineSprite_159");
		hiddenlake_foreground.setOrigin(0, 0);

		// hiddenlake_puffle_water
		const hiddenlake_puffle_water = this.add.image(381.8, 468.9, "hiddenlake", "DefineSprite_161");
		hiddenlake_puffle_water.setOrigin(0, 0);
		hiddenlake_puffle_water.visible = false;

		// hiddenlake_cavedig
		const hiddenlake_cavedig = this.add.image(-43.8254, 302.9923, "hiddenlake", "DefineSprite_163");
		hiddenlake_cavedig.setOrigin(0, 0);
		hiddenlake_cavedig.scaleX = 0.8964;
		hiddenlake_cavedig.scaleY = 0.8982;
		hiddenlake_cavedig.visible = false;

		// hiddenlake_door
		const hiddenlake_door = this.add.image(1295.1, 478.5, "hiddenlake", "DefineSprite_165");
		hiddenlake_door.setOrigin(0, 0);
		hiddenlake_door.visible = false;

		// hiddenlake_forest
		const hiddenlake_forest = this.add.image(343.0692, -1.2015, "hiddenlake", "DefineSprite_163");
		hiddenlake_forest.setOrigin(0, 0);
		hiddenlake_forest.scaleX = 0.8964;
		hiddenlake_forest.scaleY = 1.0389;
		hiddenlake_forest.angle = 15;
		hiddenlake_forest.visible = false;

		// hiddenlake_block
		const hiddenlake_block = this.add.image(-1, 0, "hiddenlake", "DefineSprite_168");
		hiddenlake_block.setOrigin(0, 0);
		hiddenlake_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_animation",
			"phaserAnimationKey": "hiddenlake_background_43_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_2_animation",
			"phaserAnimationKey": "hiddenlake_background_43_2_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_3_animation",
			"phaserAnimationKey": "hiddenlake_background_43_3_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_4_animation",
			"phaserAnimationKey": "hiddenlake_background_43_4_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_48_47_animation",
			"phaserAnimationKey": "hiddenlake_background_48_47_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_55_animation",
			"phaserAnimationKey": "hiddenlake_background_55_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_55/DefineSprite_55_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_48_2_47_animation",
			"phaserAnimationKey": "hiddenlake_background_48_2_47_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_55_2_animation",
			"phaserAnimationKey": "hiddenlake_background_55_2_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_55/DefineSprite_55_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_5_animation",
			"phaserAnimationKey": "hiddenlake_background_43_5_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_6_animation",
			"phaserAnimationKey": "hiddenlake_background_43_6_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_7_animation",
			"phaserAnimationKey": "hiddenlake_background_43_7_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "hiddenlake_background_43_8_animation",
			"phaserAnimationKey": "hiddenlake_background_43_8_animation_play",
			"textureKey": "hiddenlake",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		hiddenlake_background_43.play("hiddenlake_background_43_animation_play");
		hiddenlake_background_43_2.play("hiddenlake_background_43_2_animation_play");
		hiddenlake_background_43_3.play("hiddenlake_background_43_3_animation_play");
		hiddenlake_background_43_4.play("hiddenlake_background_43_4_animation_play");
		hiddenlake_background_48_47.visible = true;
		hiddenlake_background_48_47.play("hiddenlake_background_48_47_animation_play");
		hiddenlake_background_55.play("hiddenlake_background_55_animation_play");
		hiddenlake_background_48_2_47.visible = true;
		hiddenlake_background_48_2_47.play("hiddenlake_background_48_2_47_animation_play");
		hiddenlake_background_55_2.play("hiddenlake_background_55_2_animation_play");
		hiddenlake_background_43_5.play("hiddenlake_background_43_5_animation_play");
		hiddenlake_background_43_6.play("hiddenlake_background_43_6_animation_play");
		hiddenlake_background_43_7.play("hiddenlake_background_43_7_animation_play");
		hiddenlake_background_43_8.play("hiddenlake_background_43_8_animation_play");
		hiddenlake_squiddoor.setFrame("DefineSprite_32/DefineSprite_32_0001");
		// Creating animations ends here

		// hidden_lake_walking_trigger_png
		const hidden_lake_walking_trigger_png = this.physics.add.sprite(757, 478, "hidden_lake_walking_trigger");
		hidden_lake_walking_trigger_png.alpha = 0.001;
		hidden_lake_walking_trigger_png.alphaTopLeft = 0.001;
		hidden_lake_walking_trigger_png.alphaTopRight = 0.001;
		hidden_lake_walking_trigger_png.alphaBottomLeft = 0.001;
		hidden_lake_walking_trigger_png.alphaBottomRight = 0.001;
		hidden_lake_walking_trigger_png.body.setSize(1521, 960, false);

		// hidden_lake_underwater_room_trigger
		const hidden_lake_underwater_room_trigger = this.physics.add.sprite(1440, 535, "hiddenlake", "Trigger_hidden_lake_underwater_room_trigger");
		hidden_lake_underwater_room_trigger.alpha = 0.001;
		hidden_lake_underwater_room_trigger.alphaTopLeft = 0.001;
		hidden_lake_underwater_room_trigger.alphaTopRight = 0.001;
		hidden_lake_underwater_room_trigger.alphaBottomLeft = 0.001;
		hidden_lake_underwater_room_trigger.alphaBottomRight = 0.001;
		hidden_lake_underwater_room_trigger.body.setSize(208, 253, false);

		// hidden_lake_forest_trigger
		const hidden_lake_forest_trigger = this.physics.add.sprite(473, 141, "hiddenlake", "Trigger_hidden_lake_forest_trigger");
		hidden_lake_forest_trigger.scaleX = 0.34342974502261314;
		hidden_lake_forest_trigger.scaleY = 0.9238735500749449;
		hidden_lake_forest_trigger.alpha = 0.001;
		hidden_lake_forest_trigger.alphaTopLeft = 0.001;
		hidden_lake_forest_trigger.alphaTopRight = 0.001;
		hidden_lake_forest_trigger.alphaBottomLeft = 0.001;
		hidden_lake_forest_trigger.alphaBottomRight = 0.001;
		hidden_lake_forest_trigger.body.setSize(278, 247, false);

		// hidden_lake_cave_mine_trigger
		const hidden_lake_cave_mine_trigger = this.physics.add.sprite(111, 420, "hiddenlake", "Trigger_hidden_lake_left_room_trigger");
		hidden_lake_cave_mine_trigger.scaleX = 0.47895764362429427;
		hidden_lake_cave_mine_trigger.scaleY = 0.5523838835131725;
		hidden_lake_cave_mine_trigger.alpha = 0.001;
		hidden_lake_cave_mine_trigger.alphaTopLeft = 0.001;
		hidden_lake_cave_mine_trigger.alphaTopRight = 0.001;
		hidden_lake_cave_mine_trigger.alphaBottomLeft = 0.001;
		hidden_lake_cave_mine_trigger.alphaBottomRight = 0.001;
		hidden_lake_cave_mine_trigger.body.setSize(266, 253, false);

		this.collisionMap = this.createCollisionMap(this, 757, 478, "hidden_lake_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([hidden_lake_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([hidden_lake_underwater_room_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_UNDERWATER);
		}]);

		this.triggers.push([hidden_lake_forest_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST);
		}]);

		this.triggers.push([hidden_lake_cave_mine_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE_MINE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		hiddenlake_keyclue_btn.setInteractive({ useHandCursor: true });
		hiddenlake_pizza_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		hiddenlake_keyclue_btn.on("pointerover", () => {
			hiddenlake_keyclue_btn_down_over.visible = true;
		});

		hiddenlake_keyclue_btn.on("pointerout", () => {
			hiddenlake_keyclue_btn_down_over.visible = false;
		});

		hiddenlake_keyclue_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_UNDERWATER_NOTE);
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
