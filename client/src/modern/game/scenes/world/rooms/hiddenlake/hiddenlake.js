import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CLOSEUP_UNDERWATER_NOTE, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_FOREST, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_UNDERWATER } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "hiddenlake",
			paths: ["assets/world/rooms/hiddenlake/hiddenlake.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "hiddenlake-hit-triggers",
			paths: ["assets/world/rooms/hiddenlake/hiddenlake-hit-triggers.json"]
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
		// hiddenlakeBackground21
		const hiddenlakeBackground21 = this.add.image(-20, -21.5, "hiddenlake", "DefineSprite_21");
		hiddenlakeBackground21.setOrigin(0, 0);

		// hiddenlakeSquiddoor
		const hiddenlakeSquiddoor = this.add.sprite(1322.6, 309.5, "hiddenlake", "DefineSprite_32/DefineSprite_32_0001");
		hiddenlakeSquiddoor.setOrigin(0, 0);

		// hiddenlakeKeyclueBtn
		const hiddenlakeKeyclueBtn = this.add.zone(1362.9, 507.2, 44.6, 71.4);

		// hiddenlakeKeyclueBtnDownOver
		const hiddenlakeKeyclueBtnDownOver = this.add.image(1340.6, 471.5, "hiddenlake", "Shape_27");
		hiddenlakeKeyclueBtnDownOver.setOrigin(0, 0);
		hiddenlakeKeyclueBtnDownOver.visible = false;

		// hiddenlakeKeyclueBtnDownOverUp
		const hiddenlakeKeyclueBtnDownOverUp = this.add.image(1344.6, 475.5, "hiddenlake", "DefineSprite_26");
		hiddenlakeKeyclueBtnDownOverUp.setOrigin(0, 0);
		hiddenlakeKeyclueBtnDownOverUp.scaleX = 0.5666;
		hiddenlakeKeyclueBtnDownOverUp.scaleY = 0.5666;

		// hiddenlakePizzaBtn
		const hiddenlakePizzaBtn = this.add.image(1383.7303, 481.8918, "hiddenlake", "Shape_29");
		hiddenlakePizzaBtn.setOrigin(0, 0);
		hiddenlakePizzaBtn.scaleX = 0.7437;
		hiddenlakePizzaBtn.scaleY = 1.7637;
		hiddenlakePizzaBtn.alpha = 0.001;

		// hiddenlakeBackground43
		const hiddenlakeBackground43 = this.add.sprite(730.2529, 429.3876, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground43.setOrigin(0, 0);
		hiddenlakeBackground43.scaleX = 0.8109;
		hiddenlakeBackground43.scaleY = -0.7043;
		hiddenlakeBackground43.angle = 179.0878;
		hiddenlakeBackground43.setTint(0x4d4d4d);

		// hiddenlakeBackground432
		const hiddenlakeBackground432 = this.add.sprite(757.2021, 430.7355, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground432.setOrigin(0, 0);
		hiddenlakeBackground432.scaleX = 0.7981;
		hiddenlakeBackground432.scaleY = -0.7335;
		hiddenlakeBackground432.angle = 178.8564;
		hiddenlakeBackground432.setTint(0x4d4d4d);

		// hiddenlakeBackground433
		const hiddenlakeBackground433 = this.add.sprite(1088.2992, 434.8114, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground433.setOrigin(0, 0);
		hiddenlakeBackground433.scaleX = 0.9023;
		hiddenlakeBackground433.scaleY = -0.7838;
		hiddenlakeBackground433.angle = 179.0862;
		hiddenlakeBackground433.setTint(0x4d4d4d);

		// hiddenlakeBackground434
		const hiddenlakeBackground434 = this.add.sprite(1124.0659, 434.6057, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground434.setOrigin(0, 0);
		hiddenlakeBackground434.scaleX = 0.7975;
		hiddenlakeBackground434.scaleY = -0.7341;
		hiddenlakeBackground434.angle = 177.6082;
		hiddenlakeBackground434.setTint(0x4d4d4d);

		// hiddenlakeBackground48
		const hiddenlakeBackground48 = this.add.sprite(1011.2382, 145.3294, "hiddenlake", "DefineSprite_48/DefineSprite_48_0001");
		hiddenlakeBackground48.setOrigin(0, 0);
		hiddenlakeBackground48.scaleX = 1.0088;
		hiddenlakeBackground48.scaleY = 0.9466;
		hiddenlakeBackground48.angle = 1.7224;
		hiddenlakeBackground48.visible = false;

		// hiddenlakeBackground4847
		const hiddenlakeBackground4847 = this.add.sprite(1011.2382, 145.3294, "hiddenlake", "DefineSprite_47/DefineSprite_47_0001");
		hiddenlakeBackground4847.setOrigin(0, 0);
		hiddenlakeBackground4847.scaleX = 1.6905;
		hiddenlakeBackground4847.scaleY = 1.5844;
		hiddenlakeBackground4847.angle = 1.7224;

		// hiddenlakeBackground55
		const hiddenlakeBackground55 = this.add.sprite(985.3309, 366.3303, "hiddenlake", "DefineSprite_55/DefineSprite_55_0001");
		hiddenlakeBackground55.setOrigin(0, 0);
		hiddenlakeBackground55.scaleX = 0.6296;
		hiddenlakeBackground55.scaleY = 1.0162;
		hiddenlakeBackground55.angle = 7.0592;

		// hiddenlakeBackground482
		const hiddenlakeBackground482 = this.add.sprite(777.0674, 139.6366, "hiddenlake", "DefineSprite_48/DefineSprite_48_0001");
		hiddenlakeBackground482.setOrigin(0, 0);
		hiddenlakeBackground482.scaleX = 0.9082;
		hiddenlakeBackground482.scaleY = -1.0091;
		hiddenlakeBackground482.angle = 179.9983;
		hiddenlakeBackground482.visible = false;

		// hiddenlakeBackground48247
		const hiddenlakeBackground48247 = this.add.sprite(777.0674, 139.6366, "hiddenlake", "DefineSprite_47/DefineSprite_47_0001");
		hiddenlakeBackground48247.setOrigin(0, 0);
		hiddenlakeBackground48247.scaleX = 1.522;
		hiddenlakeBackground48247.scaleY = -1.689;
		hiddenlakeBackground48247.angle = 179.9983;

		// hiddenlakeBackground552
		const hiddenlakeBackground552 = this.add.sprite(638.4309, 360.0303, "hiddenlake", "DefineSprite_55/DefineSprite_55_0001");
		hiddenlakeBackground552.setOrigin(0, 0);
		hiddenlakeBackground552.scaleX = 0.6296;
		hiddenlakeBackground552.scaleY = 1.0162;
		hiddenlakeBackground552.angle = 7.0592;

		// hiddenlakeBackground435
		const hiddenlakeBackground435 = this.add.sprite(707.0926, 116.15, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground435.setOrigin(0, 0);
		hiddenlakeBackground435.scaleX = 0.5005;
		hiddenlakeBackground435.scaleY = -0.7751;
		hiddenlakeBackground435.angle = 173.0684;
		hiddenlakeBackground435.setTint(0x707070);

		// hiddenlakeBackground436
		const hiddenlakeBackground436 = this.add.sprite(766.2013, 109.3972, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground436.setOrigin(0, 0);
		hiddenlakeBackground436.scaleX = 0.6621;
		hiddenlakeBackground436.scaleY = -1.0254;
		hiddenlakeBackground436.angle = 173.0701;
		hiddenlakeBackground436.setTint(0x707070);

		// hiddenlakeBackground437
		const hiddenlakeBackground437 = this.add.sprite(1103.2074, 129.45, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground437.setOrigin(0, 0);
		hiddenlakeBackground437.scaleX = 0.5005;
		hiddenlakeBackground437.scaleY = 0.7751;
		hiddenlakeBackground437.angle = 6.9316;
		hiddenlakeBackground437.setTint(0x707070);

		// hiddenlakeBackground438
		const hiddenlakeBackground438 = this.add.sprite(1043.9987, 118.1972, "hiddenlake", "DefineSprite_43/DefineSprite_43_0001");
		hiddenlakeBackground438.setOrigin(0, 0);
		hiddenlakeBackground438.scaleX = 0.6621;
		hiddenlakeBackground438.scaleY = 1.0254;
		hiddenlakeBackground438.angle = 6.9299;
		hiddenlakeBackground438.setTint(0x707070);

		// hiddenlakeBackground87
		const hiddenlakeBackground87 = this.add.image(-20, -21.5, "hiddenlake", "DefineSprite_87");
		hiddenlakeBackground87.setOrigin(0, 0);

		// hiddenlake91
		const hiddenlake91 = this.add.image(365.9699, 196.5522, "hiddenlake", "DefineSprite_91");
		hiddenlake91.setOrigin(0, 0);
		hiddenlake91.scaleX = 1.0037;
		hiddenlake91.scaleY = -1.0047;
		hiddenlake91.angle = 180;
		hiddenlake91.setDepth(145144);

		// hiddenlake93
		const hiddenlake93 = this.add.image(251.6, 288.7, "hiddenlake", "DefineSprite_93");
		hiddenlake93.setOrigin(0, 0);
		hiddenlake93.setDepth(151163);

		// hiddenlake95
		const hiddenlake95 = this.add.image(561.5, 254.9, "hiddenlake", "DefineSprite_95");
		hiddenlake95.setOrigin(0, 0);
		hiddenlake95.setDepth(153305);

		// hiddenlake97
		const hiddenlake97 = this.add.image(284, 334.5, "hiddenlake", "DefineSprite_97");
		hiddenlake97.setOrigin(0, 0);
		hiddenlake97.setDepth(174164);

		// hiddenlake99
		const hiddenlake99 = this.add.image(192, 250.5, "hiddenlake", "DefineSprite_99");
		hiddenlake99.setOrigin(0, 0);
		hiddenlake99.setDepth(164115);

		// hiddenlake101
		const hiddenlake101 = this.add.image(523.1, 301.5, "hiddenlake", "DefineSprite_101");
		hiddenlake101.setOrigin(0, 0);
		hiddenlake101.setDepth(213288);

		// hiddenlake103
		const hiddenlake103 = this.add.image(433, 413.4, "hiddenlake", "DefineSprite_103");
		hiddenlake103.setOrigin(0, 0);
		hiddenlake103.setDepth(224263);

		// hiddenlake105
		const hiddenlake105 = this.add.image(-21.5, 276.5, "hiddenlake", "DefineSprite_105");
		hiddenlake105.setOrigin(0, 0);
		hiddenlake105.setDepth(285023);

		// hiddenlake65
		const hiddenlake65 = this.add.image(15.5, 588, "hiddenlake", "DefineSprite_65");
		hiddenlake65.setOrigin(0, 0);
		hiddenlake65.setDepth(301044);

		// hiddenlake652
		const hiddenlake652 = this.add.image(9.4, 622.9, "hiddenlake", "DefineSprite_65");
		hiddenlake652.setOrigin(0, 0);
		hiddenlake652.setDepth(301044);

		// hiddenlake108
		const hiddenlake108 = this.add.image(-21.5, 549.9, "hiddenlake", "DefineSprite_108");
		hiddenlake108.setOrigin(0, 0);
		hiddenlake108.setDepth(329031);

		// hiddenlake111
		const hiddenlake111 = this.add.image(68.1, 669.8, "hiddenlake", "DefineSprite_111");
		hiddenlake111.setOrigin(0, 0);
		hiddenlake111.setDepth(367110);

		// hiddenlake115
		const hiddenlake115 = this.add.image(0, 652.1, "hiddenlake", "DefineSprite_115");
		hiddenlake115.setOrigin(0, 0);
		hiddenlake115.setDepth(419088);

		// hiddenlake117
		const hiddenlake117 = this.add.image(544.8, 467.7, "hiddenlake", "DefineSprite_117");
		hiddenlake117.setOrigin(0, 0);
		hiddenlake117.setDepth(275165);

		// hiddenlake119
		const hiddenlake119 = this.add.image(453.9, 480.2, "hiddenlake", "DefineSprite_119");
		hiddenlake119.setOrigin(0, 0);
		hiddenlake119.setDepth(285165);

		// hiddenlake121
		const hiddenlake121 = this.add.image(377.6, 510.6, "hiddenlake", "DefineSprite_121");
		hiddenlake121.setOrigin(0, 0);
		hiddenlake121.setDepth(305165);

		// hiddenlake123
		const hiddenlake123 = this.add.image(413.4, 525.6, "hiddenlake", "DefineSprite_123");
		hiddenlake123.setOrigin(0, 0);
		hiddenlake123.setDepth(315165);

		// hiddenlake125
		const hiddenlake125 = this.add.image(543.3, 575.6, "hiddenlake", "DefineSprite_125");
		hiddenlake125.setOrigin(0, 0);
		hiddenlake125.setDepth(345165);

		// hiddenlake127
		const hiddenlake127 = this.add.image(575.5, 590.9, "hiddenlake", "DefineSprite_127");
		hiddenlake127.setOrigin(0, 0);
		hiddenlake127.setDepth(355165);

		// hiddenlake129
		const hiddenlake129 = this.add.image(608.1, 605.6, "hiddenlake", "DefineSprite_129");
		hiddenlake129.setOrigin(0, 0);
		hiddenlake129.setDepth(365165);

		// hiddenlake131
		const hiddenlake131 = this.add.image(606.5, 625.5, "hiddenlake", "DefineSprite_131");
		hiddenlake131.setOrigin(0, 0);
		hiddenlake131.setDepth(375165);

		// hiddenlake133
		const hiddenlake133 = this.add.image(542, 665.6, "hiddenlake", "DefineSprite_133");
		hiddenlake133.setOrigin(0, 0);
		hiddenlake133.setDepth(395165);

		// hiddenlake135
		const hiddenlake135 = this.add.image(480.3, 559.3, "hiddenlake", "DefineSprite_135");
		hiddenlake135.setOrigin(0, 0);
		hiddenlake135.setDepth(335165);

		// hiddenlake137
		const hiddenlake137 = this.add.image(518.4, 685.6, "hiddenlake", "DefineSprite_137");
		hiddenlake137.setOrigin(0, 0);
		hiddenlake137.setDepth(405165);

		// hiddenlake139
		const hiddenlake139 = this.add.image(545.7, 705.6, "hiddenlake", "DefineSprite_139");
		hiddenlake139.setOrigin(0, 0);
		hiddenlake139.setDepth(415165);

		// hiddenlake141
		const hiddenlake141 = this.add.image(626.8, 725.6, "hiddenlake", "DefineSprite_141");
		hiddenlake141.setOrigin(0, 0);
		hiddenlake141.setDepth(425165);

		// hiddenlake143
		const hiddenlake143 = this.add.image(662.1, 745.6, "hiddenlake", "DefineSprite_143");
		hiddenlake143.setOrigin(0, 0);
		hiddenlake143.setDepth(435165);

		// hiddenlake145
		const hiddenlake145 = this.add.image(684.2, 766, "hiddenlake", "DefineSprite_145");
		hiddenlake145.setOrigin(0, 0);
		hiddenlake145.setDepth(445165);

		// hiddenlake147
		const hiddenlake147 = this.add.image(979.6, 805.2, "hiddenlake", "DefineSprite_147");
		hiddenlake147.setOrigin(0, 0);
		hiddenlake147.setDepth(465165);

		// hiddenlake149
		const hiddenlake149 = this.add.image(624.2, 479.1, "hiddenlake", "DefineSprite_149");
		hiddenlake149.setOrigin(0, 0);
		hiddenlake149.setDepth(265165);

		// hiddenlake151
		const hiddenlake151 = this.add.image(378.6, 496.9, "hiddenlake", "DefineSprite_151");
		hiddenlake151.setOrigin(0, 0);
		hiddenlake151.setDepth(295165);

		// hiddenlake153
		const hiddenlake153 = this.add.image(441.6, 542.6, "hiddenlake", "DefineSprite_153");
		hiddenlake153.setOrigin(0, 0);
		hiddenlake153.setDepth(325165);

		// hiddenlake155
		const hiddenlake155 = this.add.image(591.9, 645.5, "hiddenlake", "DefineSprite_155");
		hiddenlake155.setOrigin(0, 0);
		hiddenlake155.setDepth(385165);

		// hiddenlake157
		const hiddenlake157 = this.add.image(762.3, 785.5, "hiddenlake", "DefineSprite_157");
		hiddenlake157.setOrigin(0, 0);
		hiddenlake157.setDepth(455165);

		// hiddenlakeForeground
		const hiddenlakeForeground = this.add.image(-21.5, -21.5, "hiddenlake", "DefineSprite_159");
		hiddenlakeForeground.setOrigin(0, 0);
		hiddenlakeForeground.setDepth(900001);

		// hiddenlakePuffleWater
		const hiddenlakePuffleWater = this.add.image(381.8, 468.9, "hiddenlake", "DefineSprite_161");
		hiddenlakePuffleWater.setOrigin(0, 0);
		hiddenlakePuffleWater.visible = false;
		hiddenlakePuffleWater.setDepth(330476);

		// hiddenlakeCavedig
		const hiddenlakeCavedig = this.add.image(-43.8254, 302.9923, "hiddenlake", "DefineSprite_163");
		hiddenlakeCavedig.setOrigin(0, 0);
		hiddenlakeCavedig.scaleX = 0.8964;
		hiddenlakeCavedig.scaleY = 0.8982;
		hiddenlakeCavedig.visible = false;

		// hiddenlakeDoor
		const hiddenlakeDoor = this.add.image(1295.1, 478.5, "hiddenlake", "DefineSprite_165");
		hiddenlakeDoor.setOrigin(0, 0);
		hiddenlakeDoor.visible = false;

		// hiddenlakeForest
		const hiddenlakeForest = this.add.image(343.0692, -1.2015, "hiddenlake", "DefineSprite_163");
		hiddenlakeForest.setOrigin(0, 0);
		hiddenlakeForest.scaleX = 0.8964;
		hiddenlakeForest.scaleY = 1.0389;
		hiddenlakeForest.angle = 15;
		hiddenlakeForest.visible = false;

		// hiddenlakeBlock
		const hiddenlakeBlock = this.add.image(-1, 0, "hiddenlake", "DefineSprite_168");
		hiddenlakeBlock.setOrigin(0, 0);
		hiddenlakeBlock.visible = false;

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

		hiddenlakeBackground43.play("hiddenlake_background_43_animation_play");
		hiddenlakeBackground432.play("hiddenlake_background_43_2_animation_play");
		hiddenlakeBackground433.play("hiddenlake_background_43_3_animation_play");
		hiddenlakeBackground434.play("hiddenlake_background_43_4_animation_play");
		hiddenlakeBackground4847.visible = true;
		hiddenlakeBackground4847.play("hiddenlake_background_48_47_animation_play");
		hiddenlakeBackground55.play("hiddenlake_background_55_animation_play");
		hiddenlakeBackground48247.visible = true;
		hiddenlakeBackground48247.play("hiddenlake_background_48_2_47_animation_play");
		hiddenlakeBackground552.play("hiddenlake_background_55_2_animation_play");
		hiddenlakeBackground435.play("hiddenlake_background_43_5_animation_play");
		hiddenlakeBackground436.play("hiddenlake_background_43_6_animation_play");
		hiddenlakeBackground437.play("hiddenlake_background_43_7_animation_play");
		hiddenlakeBackground438.play("hiddenlake_background_43_8_animation_play");
		hiddenlakeSquiddoor.setFrame("DefineSprite_32/DefineSprite_32_0001");
		// Creating animations ends here

		// hiddenLakeWalkingTriggerPng
		const hiddenLakeWalkingTriggerPng = this.physics.add.sprite(760, 480, "hidden_lake_walking_trigger");
		hiddenLakeWalkingTriggerPng.alpha = 0.001;
		hiddenLakeWalkingTriggerPng.alphaTopLeft = 0.001;
		hiddenLakeWalkingTriggerPng.alphaTopRight = 0.001;
		hiddenLakeWalkingTriggerPng.alphaBottomLeft = 0.001;
		hiddenLakeWalkingTriggerPng.alphaBottomRight = 0.001;

		// hiddenLakeUnderwaterRoomTrigger
		const hiddenLakeUnderwaterRoomTrigger = this.add.image(1400, 605, "hiddenlake-hit-triggers", "hiddenLakeUnderwaterRoomTrigger");
		hiddenLakeUnderwaterRoomTrigger.visible = false;

		// hiddenLakeForestTrigger
		const hiddenLakeForestTrigger = this.add.image(406, 158, "hiddenlake-hit-triggers", "hiddenLakeForestTrigger");
		hiddenLakeForestTrigger.visible = false;

		// hiddenLakeCaveMineTrigger
		const hiddenLakeCaveMineTrigger = this.add.image(90, 430, "hiddenlake-hit-triggers", "hiddenLakeCaveMineTrigger");
		hiddenLakeCaveMineTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "hidden_lake_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([hiddenLakeWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([hiddenLakeUnderwaterRoomTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_UNDERWATER, 540, 474);
		}]);

		this.triggers.push([hiddenLakeForestTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST, 470, 690);
		}]);

		this.triggers.push([hiddenLakeCaveMineTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE_MINE, 1318, 560);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		hiddenlakeKeyclueBtn.setInteractive({ useHandCursor: true });
		hiddenlakePizzaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		hiddenlakeKeyclueBtn.on("pointerover", () => {
			hiddenlakeKeyclueBtnDownOver.visible = true;
		});

		hiddenlakeKeyclueBtn.on("pointerout", () => {
			hiddenlakeKeyclueBtnDownOver.visible = false;
		});

		hiddenlakeKeyclueBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_UNDERWATER_NOTE);
		});
		hiddenlakePizzaBtn.on("pointerup", () => {
			walkToPoint(this, 1400, 630);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
