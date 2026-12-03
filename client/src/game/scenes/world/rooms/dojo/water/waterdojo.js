import { createAnimation } from "../../../../../../animations/animations";
import { addHint } from "../../../../hintHelper";
import { ASSET_TYPES } from "../../../../../assets/assetTypes";
import { RoomScene } from "../../RoomScene";
import { SCENE_CLOSEUP_WATER_INSTRUCTIONS, SCENE_CLOSEUP_WATER_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_WATER_DOJO } from "../../../../sceneNames";
import { onJoinRoomTrigger } from "../../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../../triggers/walkingTrigger";
import { DOJO_WATER_ROOM_MUSIC } from "../../../../../audio/audioConstants";
import { onGameTrigger } from "../../../triggers/gameTrigger";

const WATER_BALL_STYLE = {
	texture: "waterdojo",
	shadow: "waterball/waterballShadow",
	ball: "waterball/waterball0001",
	flyAnimation: "waterdojo_waterball_play",
	flyOrigin: [0.515, 0.576],
	landAnimation: "waterdojo_waterball_splash_play",
	landOrigin: [0.477, 0.447]
};

export class WaterDojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_WATER_DOJO);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "waterdojo",
			paths: ["assets/world/rooms/dojo/waterdojo/waterdojo-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "water_dojo_walking_trigger",
			"paths": ["assets/world/rooms/dojo/waterdojo/water_dojo_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DOJO_WATER_ROOM_MUSIC,
			"paths": [`assets/world/rooms/dojo/waterdojo/${DOJO_WATER_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// waterdojo_background_28
		const waterdojo_background_28 = this.add.image(-20, -20, "waterdojo", "DefineSprite_28");
		waterdojo_background_28.setOrigin(0, 0);

		// waterdojo_background_32
		const waterdojo_background_32 = this.add.sprite(218.5, 135.1, "waterdojo", "DefineSprite_32/DefineSprite_32_0001");
		waterdojo_background_32.setOrigin(0, 0);

		// waterdojo_background_36
		const waterdojo_background_36 = this.add.sprite(367.4, 422.8, "waterdojo", "DefineSprite_36/DefineSprite_36_0001");
		waterdojo_background_36.setOrigin(0, 0);

		// waterdojo_background_36_2
		const waterdojo_background_36_2 = this.add.sprite(1172.4, 422.8, "waterdojo", "DefineSprite_36/DefineSprite_36_0001");
		waterdojo_background_36_2.setOrigin(0, 0);
		waterdojo_background_36_2.scaleX = 1.0088;
		waterdojo_background_36_2.scaleY = -1.0029;
		waterdojo_background_36_2.angle = 180;

		// waterdojo_background_48
		const waterdojo_background_48 = this.add.sprite(580.2, 123.6, "waterdojo", "waterdojo_background_48_idle_0001");
		waterdojo_background_48.setOrigin(0, 0);

		// waterdojo_sensei_btn_down_over
		const waterdojo_sensei_btn_down_over = this.add.image(633.2, 54.7, "waterdojo", "Shape_55");
		waterdojo_sensei_btn_down_over.setOrigin(0, 0);
		waterdojo_sensei_btn_down_over.visible = false;

		// waterdojo_sensei
		const waterdojo_sensei = this.add.sprite(633.2, 51.3, "waterdojo", "DefineSprite_67/DefineSprite_67_0001");
		waterdojo_sensei.setOrigin(0, 0);

		// waterdojo_sensei_btn
		const waterdojo_sensei_btn = this.add.image(633.9, 51.3, "waterdojo", "Shape_56");
		waterdojo_sensei_btn.setOrigin(0, 0);
		waterdojo_sensei_btn.alpha = 0.001;

		// waterdojo_background_78
		const waterdojo_background_78 = this.add.image(300.6, 12, "waterdojo", "DefineSprite_78");
		waterdojo_background_78.setOrigin(0, 0);

		// waterdojo_background_81
		const waterdojo_background_81 = this.add.sprite(395.9, 102.4, "waterdojo", "DefineSprite_81/DefineSprite_81_0001");
		waterdojo_background_81.setOrigin(0, 0);

		// waterdojo_background_83
		const waterdojo_background_83 = this.add.image(291.2, 50.5, "waterdojo", "DefineSprite_83");
		waterdojo_background_83.setOrigin(0, 0);

		// waterdojo_86
		const waterdojo_86 = this.add.image(577.8, 396.7, "waterdojo", "DefineSprite_86");
		waterdojo_86.setOrigin(0, 0);

		// waterdojo_88
		const waterdojo_88 = this.add.image(617.5, 397, "waterdojo", "DefineSprite_88");
		waterdojo_88.setOrigin(0, 0);

		// waterdojo_91
		const waterdojo_91 = this.add.image(760, 400, "waterdojo", "DefineSprite_91");
		waterdojo_91.setOrigin(0, 0);

		// waterdojo_94
		const waterdojo_94 = this.add.image(563.9, 414, "waterdojo", "DefineSprite_94");
		waterdojo_94.setOrigin(0, 0);

		// waterdojo_97
		const waterdojo_97 = this.add.image(760, 414, "waterdojo", "DefineSprite_97");
		waterdojo_97.setOrigin(0, 0);

		// waterdojo_99
		const waterdojo_99 = this.add.image(895.8, 414, "waterdojo", "DefineSprite_99");
		waterdojo_99.setOrigin(0, 0);

		// waterdojo_water_a03_102
		const waterdojo_water_a03_102 = this.add.image(563.8, 434, "waterdojo", "DefineSprite_102");
		waterdojo_water_a03_102.setOrigin(0, 0);

		// waterdojo_water_a03_106
		const waterdojo_water_a03_106 = this.add.image(52.5, 232.2, "waterdojo", "DefineSprite_106");
		waterdojo_water_a03_106.setOrigin(0, 0);

		// waterdojo_poster_btn_down_over
		const waterdojo_poster_btn_down_over = this.add.image(133.9, 297.9, "waterdojo", "Shape_107");
		waterdojo_poster_btn_down_over.setOrigin(0, 0);
		waterdojo_poster_btn_down_over.visible = false;

		// waterdojo_poster_legend
		const waterdojo_poster_legend = this.add.sprite(132.3, 294.8, "waterdojo", "DefineSprite_124/DefineSprite_124_0001");
		waterdojo_poster_legend.setOrigin(0, 0);

		// waterdojo_poster_btn
		const waterdojo_poster_btn = this.add.image(132.3, 294.8, "waterdojo", "Shape_108");
		waterdojo_poster_btn.setOrigin(0, 0);
		waterdojo_poster_btn.alpha = 0.001;

		// waterdojo_127
		const waterdojo_127 = this.add.image(760, 434, "waterdojo", "DefineSprite_127");
		waterdojo_127.setOrigin(0, 0);

		// waterdojo_130
		const waterdojo_130 = this.add.image(222.9, 454, "waterdojo", "DefineSprite_130");
		waterdojo_130.setOrigin(0, 0);

		// waterdojo_132
		const waterdojo_132 = this.add.image(426, 449.5, "waterdojo", "DefineSprite_132");
		waterdojo_132.setOrigin(0, 0);

		// waterdojo_water_a04_135
		const waterdojo_water_a04_135 = this.add.image(760, 454, "waterdojo", "DefineSprite_135");
		waterdojo_water_a04_135.setOrigin(0, 0);

		// waterdojo_water_a04_137
		const waterdojo_water_a04_137 = this.add.image(1038.4, 449.5, "waterdojo", "DefineSprite_137");
		waterdojo_water_a04_137.setOrigin(0, 0);

		// waterdojo_water_a04_143
		const waterdojo_water_a04_143 = this.add.image(1108.2, 269.2, "waterdojo", "DefineSprite_143");
		waterdojo_water_a04_143.setOrigin(0, 0);

		// waterdojo_poster_btn_2_down_over
		const waterdojo_poster_btn_2_down_over = this.add.image(1242.4, 297.5, "waterdojo", "Shape_144");
		waterdojo_poster_btn_2_down_over.setOrigin(0, 0);
		waterdojo_poster_btn_2_down_over.visible = false;

		// waterdojo_poster_instructions
		const waterdojo_poster_instructions = this.add.sprite(1242.4, 297.5, "waterdojo", "DefineSprite_160/DefineSprite_160_0001");
		waterdojo_poster_instructions.setOrigin(0, 0);
		waterdojo_poster_instructions.scaleX = 0.9741;
		waterdojo_poster_instructions.scaleY = 0.9691;

		// waterdojo_poster_btn_2
		const waterdojo_poster_btn_2 = this.add.image(1242, 294.4, "waterdojo", "Shape_145");
		waterdojo_poster_btn_2.setOrigin(0, 0);
		waterdojo_poster_btn_2.alpha = 0.001;

		// waterdojo_water_a05_163
		const waterdojo_water_a05_163 = this.add.image(174.8, 474, "waterdojo", "DefineSprite_163");
		waterdojo_water_a05_163.setOrigin(0, 0);

		// waterdojo_water_a05_165
		const waterdojo_water_a05_165 = this.add.image(395.2, 469, "waterdojo", "DefineSprite_165");
		waterdojo_water_a05_165.setOrigin(0, 0);
		waterdojo_water_a05_165.scaleX = 1.0171;
		waterdojo_water_a05_165.scaleY = 1.0444;

		// waterdojo_water_a05_169
		const waterdojo_water_a05_169 = this.add.image(269.1, 445, "waterdojo", "DefineSprite_169");
		waterdojo_water_a05_169.setOrigin(0, 0);

		// waterdojo_game_btn
		const waterdojo_game_btn = this.add.image(194.9, 496, "waterdojo", "Shape_188");
		waterdojo_game_btn.setOrigin(0, 0);
		waterdojo_game_btn.alpha = 0.001;

		// waterdojo_game_btn_up
		const waterdojo_game_btn_up = this.add.image(188.7, 497.3, "waterdojo", "DefineSprite_171");
		waterdojo_game_btn_up.setOrigin(0, 0);

		// waterdojo_game_btn_down_over
		const waterdojo_game_btn_down_over = this.add.image(181.8086, 494.4301, "waterdojo", "DefineSprite_171");
		waterdojo_game_btn_down_over.setOrigin(0, 0);
		waterdojo_game_btn_down_over.scaleX = 1.045;
		waterdojo_game_btn_down_over.scaleY = 1.045;
		waterdojo_game_btn_down_over.visible = false;

		// waterdojo_game_btn_up_2
		const waterdojo_game_btn_up_2 = this.add.image(310.9, 523.9, "waterdojo", "DefineSprite_173");
		waterdojo_game_btn_up_2.setOrigin(0, 0);

		// waterdojo_game_btn_down_over_2
		const waterdojo_game_btn_down_over_2 = this.add.image(309.5055, 522.2266, "waterdojo", "DefineSprite_173");
		waterdojo_game_btn_down_over_2.setOrigin(0, 0);
		waterdojo_game_btn_down_over_2.scaleX = 1.045;
		waterdojo_game_btn_down_over_2.scaleY = 1.045;
		waterdojo_game_btn_down_over_2.visible = false;

		// waterdojo_game_btn_down_over_3
		const waterdojo_game_btn_down_over_3 = this.add.image(343.5187, 555.3196, "waterdojo", "DefineSprite_177");
		waterdojo_game_btn_down_over_3.setOrigin(0, 0);
		waterdojo_game_btn_down_over_3.scaleX = 0.8601;
		waterdojo_game_btn_down_over_3.scaleY = 1.0085;
		waterdojo_game_btn_down_over_3.angle = 60.254;
		waterdojo_game_btn_down_over_3.visible = false;

		// waterdojo_game_btn_down_over_4
		const waterdojo_game_btn_down_over_4 = this.add.image(340.2321, 534.738, "waterdojo", "DefineSprite_179");
		waterdojo_game_btn_down_over_4.setOrigin(0, 0);
		waterdojo_game_btn_down_over_4.scaleX = 0.6449;
		waterdojo_game_btn_down_over_4.scaleY = 0.9581;
		waterdojo_game_btn_down_over_4.angle = -117.5484;
		waterdojo_game_btn_down_over_4.visible = false;

		// waterdojo_game_btn_down_over_5
		const waterdojo_game_btn_down_over_5 = this.add.image(362.4377, 550.6055, "waterdojo", "DefineSprite_181");
		waterdojo_game_btn_down_over_5.setOrigin(0, 0);
		waterdojo_game_btn_down_over_5.scaleX = 0.923;
		waterdojo_game_btn_down_over_5.scaleY = 0.7142;
		waterdojo_game_btn_down_over_5.angle = -149.1436;
		waterdojo_game_btn_down_over_5.visible = false;

		// waterdojo_game_btn_down_over_6
		const waterdojo_game_btn_down_over_6 = this.add.image(391.8194, 562.9107, "waterdojo", "DefineSprite_183");
		waterdojo_game_btn_down_over_6.setOrigin(0, 0);
		waterdojo_game_btn_down_over_6.scaleX = 1.038;
		waterdojo_game_btn_down_over_6.scaleY = 0.6504;
		waterdojo_game_btn_down_over_6.angle = -163.0765;
		waterdojo_game_btn_down_over_6.visible = false;

		// waterdojo_game_btn_down_over_7
		const waterdojo_game_btn_down_over_7 = this.add.image(314.8934, 538.1342, "waterdojo", "DefineSprite_185");
		waterdojo_game_btn_down_over_7.setOrigin(0, 0);
		waterdojo_game_btn_down_over_7.scaleX = 0.9312;
		waterdojo_game_btn_down_over_7.scaleY = 0.7978;
		waterdojo_game_btn_down_over_7.angle = 35.0317;
		waterdojo_game_btn_down_over_7.visible = false;

		// waterdojo_game_btn_down_over_8
		const waterdojo_game_btn_down_over_8 = this.add.image(293.8812, 529.557, "waterdojo", "DefineSprite_187");
		waterdojo_game_btn_down_over_8.setOrigin(0, 0);
		waterdojo_game_btn_down_over_8.scaleX = 0.8741;
		waterdojo_game_btn_down_over_8.scaleY = 0.6913;
		waterdojo_game_btn_down_over_8.angle = 20.4117;
		waterdojo_game_btn_down_over_8.visible = false;

		// waterdojo_water_b05_193
		const waterdojo_water_b05_193 = this.add.image(760, 474, "waterdojo", "DefineSprite_193");
		waterdojo_water_b05_193.setOrigin(0, 0);

		// waterdojo_water_b05_195
		const waterdojo_water_b05_195 = this.add.image(1090.1, 459.1, "waterdojo", "DefineSprite_195");
		waterdojo_water_b05_195.setOrigin(0, 0);

		// waterdojo_game_btn_2
		const waterdojo_game_btn_2 = this.add.image(1035.1, 496, "waterdojo", "Shape_199");
		waterdojo_game_btn_2.setOrigin(0, 0);
		waterdojo_game_btn_2.alpha = 0.001;

		// waterdojo_game_btn_2_up
		const waterdojo_game_btn_2_up = this.add.image(1335.3, 497.3, "waterdojo", "DefineSprite_171");
		waterdojo_game_btn_2_up.setOrigin(0, 0);
		waterdojo_game_btn_2_up.scaleY = -1;
		waterdojo_game_btn_2_up.angle = 180;

		// waterdojo_game_btn_2_down_over
		const waterdojo_game_btn_2_down_over = this.add.image(1342.1914, 494.4301, "waterdojo", "DefineSprite_171");
		waterdojo_game_btn_2_down_over.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over.scaleX = 1.045;
		waterdojo_game_btn_2_down_over.scaleY = -1.045;
		waterdojo_game_btn_2_down_over.angle = 180;
		waterdojo_game_btn_2_down_over.visible = false;

		// waterdojo_game_btn_2_up_2
		const waterdojo_game_btn_2_up_2 = this.add.image(1090.1, 521.8, "waterdojo", "DefineSprite_197");
		waterdojo_game_btn_2_up_2.setOrigin(0, 0);

		// waterdojo_game_btn_2_down_over_2
		const waterdojo_game_btn_2_down_over_2 = this.add.image(1085.9616, 520.0322, "waterdojo", "DefineSprite_197");
		waterdojo_game_btn_2_down_over_2.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_2.scaleX = 1.045;
		waterdojo_game_btn_2_down_over_2.scaleY = 1.045;
		waterdojo_game_btn_2_down_over_2.visible = false;

		// waterdojo_game_btn_2_down_over_3
		const waterdojo_game_btn_2_down_over_3 = this.add.image(1078.4, 506.8, "waterdojo", "Shape_198");
		waterdojo_game_btn_2_down_over_3.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_3.visible = false;

		// waterdojo_game_btn_2_down_over_4
		const waterdojo_game_btn_2_down_over_4 = this.add.image(1140.4226, 531.1787, "waterdojo", "DefineSprite_177");
		waterdojo_game_btn_2_down_over_4.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_4.scaleX = 0.9565;
		waterdojo_game_btn_2_down_over_4.scaleY = 0.6208;
		waterdojo_game_btn_2_down_over_4.angle = -166.9059;
		waterdojo_game_btn_2_down_over_4.visible = false;

		// waterdojo_game_btn_2_down_over_5
		const waterdojo_game_btn_2_down_over_5 = this.add.image(1217.9921, 547.1441, "waterdojo", "DefineSprite_185");
		waterdojo_game_btn_2_down_over_5.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_5.scaleX = 0.8282;
		waterdojo_game_btn_2_down_over_5.scaleY = 0.7022;
		waterdojo_game_btn_2_down_over_5.angle = -144.8682;
		waterdojo_game_btn_2_down_over_5.visible = false;

		// waterdojo_game_btn_2_down_over_6
		const waterdojo_game_btn_2_down_over_6 = this.add.image(1239.3193, 560.8943, "waterdojo", "DefineSprite_181");
		waterdojo_game_btn_2_down_over_6.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_6.scaleX = 0.9397;
		waterdojo_game_btn_2_down_over_6.scaleY = 0.7153;
		waterdojo_game_btn_2_down_over_6.angle = -155.0766;
		waterdojo_game_btn_2_down_over_6.visible = false;

		// waterdojo_game_btn_2_down_over_7
		const waterdojo_game_btn_2_down_over_7 = this.add.image(1203.8503, 559.4999, "waterdojo", "DefineSprite_183");
		waterdojo_game_btn_2_down_over_7.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_7.scaleX = 0.9882;
		waterdojo_game_btn_2_down_over_7.scaleY = 0.7428;
		waterdojo_game_btn_2_down_over_7.angle = 9.1296;
		waterdojo_game_btn_2_down_over_7.visible = false;

		// waterdojo_game_btn_2_down_over_8
		const waterdojo_game_btn_2_down_over_8 = this.add.image(1268.8098, 566.7165, "waterdojo", "DefineSprite_187");
		waterdojo_game_btn_2_down_over_8.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_8.scaleX = 0.9727;
		waterdojo_game_btn_2_down_over_8.scaleY = 0.6994;
		waterdojo_game_btn_2_down_over_8.angle = -175.2244;
		waterdojo_game_btn_2_down_over_8.visible = false;

		// waterdojo_game_btn_2_down_over_9
		const waterdojo_game_btn_2_down_over_9 = this.add.image(1185.5712, 525.854, "waterdojo", "DefineSprite_187");
		waterdojo_game_btn_2_down_over_9.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_9.scaleX = 0.9246;
		waterdojo_game_btn_2_down_over_9.scaleY = 0.6031;
		waterdojo_game_btn_2_down_over_9.angle = 164.2197;
		waterdojo_game_btn_2_down_over_9.visible = false;

		// waterdojo_game_btn_2_down_over_10
		const waterdojo_game_btn_2_down_over_10 = this.add.image(1159.9996, 533.107, "waterdojo", "DefineSprite_179");
		waterdojo_game_btn_2_down_over_10.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_10.scaleX = 0.8961;
		waterdojo_game_btn_2_down_over_10.scaleY = 0.6361;
		waterdojo_game_btn_2_down_over_10.angle = -176.1395;
		waterdojo_game_btn_2_down_over_10.visible = false;

		// waterdojo_game_btn_2_down_over_11
		const waterdojo_game_btn_2_down_over_11 = this.add.image(1158.0908, 571.1001, "waterdojo", "DefineSprite_177");
		waterdojo_game_btn_2_down_over_11.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_11.scaleX = 0.918;
		waterdojo_game_btn_2_down_over_11.scaleY = 0.6726;
		waterdojo_game_btn_2_down_over_11.angle = -28.7632;
		waterdojo_game_btn_2_down_over_11.visible = false;

		// waterdojo_game_btn_2_down_over_12
		const waterdojo_game_btn_2_down_over_12 = this.add.image(1133.0173, 546.6752, "waterdojo", "DefineSprite_181");
		waterdojo_game_btn_2_down_over_12.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_12.scaleX = 0.9014;
		waterdojo_game_btn_2_down_over_12.scaleY = 0.754;
		waterdojo_game_btn_2_down_over_12.angle = 41.4402;
		waterdojo_game_btn_2_down_over_12.visible = false;

		// waterdojo_game_btn_2_down_over_13
		const waterdojo_game_btn_2_down_over_13 = this.add.image(1098.9726, 529.1501, "waterdojo", "DefineSprite_185");
		waterdojo_game_btn_2_down_over_13.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_13.scaleX = 0.9376;
		waterdojo_game_btn_2_down_over_13.scaleY = 0.5997;
		waterdojo_game_btn_2_down_over_13.angle = 22.0644;
		waterdojo_game_btn_2_down_over_13.visible = false;

		// waterdojo_game_btn_2_down_over_14
		const waterdojo_game_btn_2_down_over_14 = this.add.image(1122.5313, 536.3353, "waterdojo", "DefineSprite_183");
		waterdojo_game_btn_2_down_over_14.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_14.scaleX = 0.8469;
		waterdojo_game_btn_2_down_over_14.scaleY = 0.6673;
		waterdojo_game_btn_2_down_over_14.angle = 33.9787;
		waterdojo_game_btn_2_down_over_14.visible = false;

		// waterdojo_game_btn_2_down_over_15
		const waterdojo_game_btn_2_down_over_15 = this.add.image(1180.5789, 560.1417, "waterdojo", "DefineSprite_179");
		waterdojo_game_btn_2_down_over_15.setOrigin(0, 0);
		waterdojo_game_btn_2_down_over_15.scaleX = 0.9389;
		waterdojo_game_btn_2_down_over_15.scaleY = 0.7005;
		waterdojo_game_btn_2_down_over_15.angle = -9.5675;
		waterdojo_game_btn_2_down_over_15.visible = false;

		// waterdojo_water_a06
		const waterdojo_water_a06 = this.add.sprite(130.4, 494, "waterdojo", "DefineSprite_207/DefineSprite_207_0001");
		waterdojo_water_a06.setOrigin(0, 0);

		// waterdojo_water_b06
		const waterdojo_water_b06 = this.add.sprite(760, 494, "waterdojo", "DefineSprite_212/DefineSprite_212_0001");
		waterdojo_water_b06.setOrigin(0, 0);

		// waterdojo_water_a07
		const waterdojo_water_a07 = this.add.sprite(128, 514, "waterdojo", "DefineSprite_217/DefineSprite_217_0001");
		waterdojo_water_a07.setOrigin(0, 0);

		// waterdojo_water_b07
		const waterdojo_water_b07 = this.add.sprite(760, 514, "waterdojo", "DefineSprite_222/DefineSprite_222_0001");
		waterdojo_water_b07.setOrigin(0, 0);

		// waterdojo_water_a08
		const waterdojo_water_a08 = this.add.sprite(128, 534, "waterdojo", "DefineSprite_234/DefineSprite_234_0001");
		waterdojo_water_a08.setOrigin(0, 0);

		// waterdojo_game_btn_3
		const waterdojo_game_btn_3 = this.add.image(385.4, 555.7, "waterdojo", "Shape_231");
		waterdojo_game_btn_3.setOrigin(0, 0);
		waterdojo_game_btn_3.alpha = 0.001;

		// waterdojo_game_btn_3_down_over
		const waterdojo_game_btn_3_down_over = this.add.image(372.9709, 554.0819, "waterdojo", "DefineSprite_228");
		waterdojo_game_btn_3_down_over.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over.scaleX = 1.04;
		waterdojo_game_btn_3_down_over.scaleY = 1.04;
		waterdojo_game_btn_3_down_over.visible = false;

		// waterdojo_game_btn_3_down_over_2
		const waterdojo_game_btn_3_down_over_2 = this.add.image(464.073, 609.2008, "waterdojo", "DefineSprite_230");
		waterdojo_game_btn_3_down_over_2.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_2.scaleX = 1.04;
		waterdojo_game_btn_3_down_over_2.scaleY = 1.04;
		waterdojo_game_btn_3_down_over_2.visible = false;

		// waterdojo_game_btn_3_down_over_3
		const waterdojo_game_btn_3_down_over_3 = this.add.image(446.499, 634.631, "waterdojo", "DefineSprite_177");
		waterdojo_game_btn_3_down_over_3.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_3.scaleX = 1.1237;
		waterdojo_game_btn_3_down_over_3.scaleY = 0.8807;
		waterdojo_game_btn_3_down_over_3.angle = -10.63;
		waterdojo_game_btn_3_down_over_3.visible = false;

		// waterdojo_game_btn_3_down_over_4
		const waterdojo_game_btn_3_down_over_4 = this.add.image(517.6469, 604.9046, "waterdojo", "DefineSprite_181");
		waterdojo_game_btn_3_down_over_4.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_4.scaleX = 0.8991;
		waterdojo_game_btn_3_down_over_4.scaleY = 0.926;
		waterdojo_game_btn_3_down_over_4.angle = -134.3894;
		waterdojo_game_btn_3_down_over_4.visible = false;

		// waterdojo_game_btn_3_down_over_5
		const waterdojo_game_btn_3_down_over_5 = this.add.image(544.8656, 617.0547, "waterdojo", "DefineSprite_187");
		waterdojo_game_btn_3_down_over_5.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_5.scaleX = 1.0536;
		waterdojo_game_btn_3_down_over_5.scaleY = 0.819;
		waterdojo_game_btn_3_down_over_5.angle = -157.2603;
		waterdojo_game_btn_3_down_over_5.visible = false;

		// waterdojo_game_btn_3_down_over_6
		const waterdojo_game_btn_3_down_over_6 = this.add.image(472.3691, 627.293, "waterdojo", "DefineSprite_179");
		waterdojo_game_btn_3_down_over_6.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_6.scaleX = 1.0968;
		waterdojo_game_btn_3_down_over_6.scaleY = 0.8828;
		waterdojo_game_btn_3_down_over_6.angle = -3.889;
		waterdojo_game_btn_3_down_over_6.visible = false;

		// waterdojo_game_btn_3_down_over_7
		const waterdojo_game_btn_3_down_over_7 = this.add.image(501.8771, 627.7471, "waterdojo", "DefineSprite_183");
		waterdojo_game_btn_3_down_over_7.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_7.scaleX = 1.1049;
		waterdojo_game_btn_3_down_over_7.scaleY = 0.8882;
		waterdojo_game_btn_3_down_over_7.angle = 6.5897;
		waterdojo_game_btn_3_down_over_7.visible = false;

		// waterdojo_game_btn_3_down_over_8
		const waterdojo_game_btn_3_down_over_8 = this.add.image(582.4908, 620.101, "waterdojo", "DefineSprite_185");
		waterdojo_game_btn_3_down_over_8.setOrigin(0, 0);
		waterdojo_game_btn_3_down_over_8.scaleX = 1.0989;
		waterdojo_game_btn_3_down_over_8.scaleY = 0.8042;
		waterdojo_game_btn_3_down_over_8.angle = -178.9212;
		waterdojo_game_btn_3_down_over_8.visible = false;

		// waterdojo_water_b08
		const waterdojo_water_b08 = this.add.sprite(760, 534, "waterdojo", "DefineSprite_244/DefineSprite_244_0001");
		waterdojo_water_b08.setOrigin(0, 0);

		// waterdojo_game_btn_4
		const waterdojo_game_btn_4 = this.add.image(886.3, 555.7, "waterdojo", "Shape_241");
		waterdojo_game_btn_4.setOrigin(0, 0);
		waterdojo_game_btn_4.alpha = 0.001;

		// waterdojo_game_btn_4_down_over
		const waterdojo_game_btn_4_down_over = this.add.image(1151.0291, 554.0819, "waterdojo", "DefineSprite_228");
		waterdojo_game_btn_4_down_over.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over.scaleX = 1.04;
		waterdojo_game_btn_4_down_over.scaleY = -1.04;
		waterdojo_game_btn_4_down_over.angle = 180;
		waterdojo_game_btn_4_down_over.visible = false;

		// waterdojo_game_btn_4_down_over_2
		const waterdojo_game_btn_4_down_over_2 = this.add.image(923.8979, 594.2251, "waterdojo", "DefineSprite_240");
		waterdojo_game_btn_4_down_over_2.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_2.scaleX = 1.04;
		waterdojo_game_btn_4_down_over_2.scaleY = 1.04;
		waterdojo_game_btn_4_down_over_2.visible = false;

		// waterdojo_game_btn_4_down_over_3
		const waterdojo_game_btn_4_down_over_3 = this.add.image(1051.8056, 633.8071, "waterdojo", "DefineSprite_179");
		waterdojo_game_btn_4_down_over_3.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_3.scaleX = 1.0159;
		waterdojo_game_btn_4_down_over_3.scaleY = 0.688;
		waterdojo_game_btn_4_down_over_3.angle = -172.722;
		waterdojo_game_btn_4_down_over_3.visible = false;

		// waterdojo_game_btn_4_down_over_4
		const waterdojo_game_btn_4_down_over_4 = this.add.image(998.5207, 615.2148, "waterdojo", "DefineSprite_187");
		waterdojo_game_btn_4_down_over_4.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_4.scaleX = 0.9752;
		waterdojo_game_btn_4_down_over_4.scaleY = 0.7322;
		waterdojo_game_btn_4_down_over_4.angle = -19.5906;
		waterdojo_game_btn_4_down_over_4.visible = false;

		// waterdojo_game_btn_4_down_over_5
		const waterdojo_game_btn_4_down_over_5 = this.add.image(980.9507, 627.9147, "waterdojo", "DefineSprite_177");
		waterdojo_game_btn_4_down_over_5.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_5.scaleX = 0.9655;
		waterdojo_game_btn_4_down_over_5.scaleY = 0.7668;
		waterdojo_game_btn_4_down_over_5.angle = -25.1387;
		waterdojo_game_btn_4_down_over_5.visible = false;

		// waterdojo_game_btn_4_down_over_6
		const waterdojo_game_btn_4_down_over_6 = this.add.image(995.3128, 574.68, "waterdojo", "DefineSprite_185");
		waterdojo_game_btn_4_down_over_6.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_6.scaleX = 0.7983;
		waterdojo_game_btn_4_down_over_6.scaleY = 0.855;
		waterdojo_game_btn_4_down_over_6.angle = 121.2541;
		waterdojo_game_btn_4_down_over_6.visible = false;

		// waterdojo_game_btn_4_down_over_7
		const waterdojo_game_btn_4_down_over_7 = this.add.image(964.991, 607.4116, "waterdojo", "DefineSprite_183");
		waterdojo_game_btn_4_down_over_7.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_7.scaleX = 1.0966;
		waterdojo_game_btn_4_down_over_7.scaleY = 0.7579;
		waterdojo_game_btn_4_down_over_7.angle = 164.3792;
		waterdojo_game_btn_4_down_over_7.visible = false;

		// waterdojo_game_btn_4_down_over_8
		const waterdojo_game_btn_4_down_over_8 = this.add.image(985.7506, 593.0162, "waterdojo", "DefineSprite_181");
		waterdojo_game_btn_4_down_over_8.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_8.scaleX = 0.9065;
		waterdojo_game_btn_4_down_over_8.scaleY = 0.819;
		waterdojo_game_btn_4_down_over_8.angle = 142.9013;
		waterdojo_game_btn_4_down_over_8.visible = false;

		// waterdojo_game_btn_4_down_over_9
		const waterdojo_game_btn_4_down_over_9 = this.add.image(1013.4993, 676.5685, "waterdojo", "DefineSprite_183");
		waterdojo_game_btn_4_down_over_9.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_9.scaleX = 0.9577;
		waterdojo_game_btn_4_down_over_9.scaleY = 1.0046;
		waterdojo_game_btn_4_down_over_9.angle = -48.0753;
		waterdojo_game_btn_4_down_over_9.visible = false;

		// waterdojo_game_btn_4_down_over_10
		const waterdojo_game_btn_4_down_over_10 = this.add.image(1026.9739, 660.1615, "waterdojo", "DefineSprite_179");
		waterdojo_game_btn_4_down_over_10.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_10.scaleX = 1.0846;
		waterdojo_game_btn_4_down_over_10.scaleY = 0.7731;
		waterdojo_game_btn_4_down_over_10.angle = -24.1995;
		waterdojo_game_btn_4_down_over_10.visible = false;

		// waterdojo_game_btn_4_down_over_11
		const waterdojo_game_btn_4_down_over_11 = this.add.image(1051.868, 647.897, "waterdojo", "DefineSprite_181");
		waterdojo_game_btn_4_down_over_11.setOrigin(0, 0);
		waterdojo_game_btn_4_down_over_11.scaleX = 1.0772;
		waterdojo_game_btn_4_down_over_11.scaleY = 0.722;
		waterdojo_game_btn_4_down_over_11.angle = -14.7756;
		waterdojo_game_btn_4_down_over_11.visible = false;

		// waterdojo_water_a09
		const waterdojo_water_a09 = this.add.sprite(128, 554, "waterdojo", "DefineSprite_251/DefineSprite_251_0001");
		waterdojo_water_a09.setOrigin(0, 0);

		// waterdojo_water_b09
		const waterdojo_water_b09 = this.add.sprite(760, 554, "waterdojo", "DefineSprite_258/DefineSprite_258_0001");
		waterdojo_water_b09.setOrigin(0, 0);

		// waterdojo_water_a10
		const waterdojo_water_a10 = this.add.sprite(128, 574, "waterdojo", "DefineSprite_265/DefineSprite_265_0001");
		waterdojo_water_a10.setOrigin(0, 0);

		// waterdojo_water_b10
		const waterdojo_water_b10 = this.add.sprite(760, 574, "waterdojo", "DefineSprite_272/DefineSprite_272_0001");
		waterdojo_water_b10.setOrigin(0, 0);

		// waterdojo_water_a11
		const waterdojo_water_a11 = this.add.sprite(128, 594, "waterdojo", "DefineSprite_279/DefineSprite_279_0001");
		waterdojo_water_a11.setOrigin(0, 0);

		// waterdojo_water_b11
		const waterdojo_water_b11 = this.add.sprite(760, 594, "waterdojo", "DefineSprite_286/DefineSprite_286_0001");
		waterdojo_water_b11.setOrigin(0, 0);

		// waterdojo_water_a12
		const waterdojo_water_a12 = this.add.sprite(128, 614, "waterdojo", "DefineSprite_293/DefineSprite_293_0001");
		waterdojo_water_a12.setOrigin(0, 0);

		// waterdojo_water_b12
		const waterdojo_water_b12 = this.add.sprite(760, 614, "waterdojo", "DefineSprite_300/DefineSprite_300_0001");
		waterdojo_water_b12.setOrigin(0, 0);

		// waterdojo_water_a13
		const waterdojo_water_a13 = this.add.sprite(168, 634, "waterdojo", "DefineSprite_305/DefineSprite_305_0001");
		waterdojo_water_a13.setOrigin(0, 0);

		// waterdojo_water_b13
		const waterdojo_water_b13 = this.add.sprite(760, 634, "waterdojo", "DefineSprite_310/DefineSprite_310_0001");
		waterdojo_water_b13.setOrigin(0, 0);

		// waterdojo_water_a14
		const waterdojo_water_a14 = this.add.sprite(208, 654, "waterdojo", "DefineSprite_315/DefineSprite_315_0001");
		waterdojo_water_a14.setOrigin(0, 0);

		// waterdojo_water_b14
		const waterdojo_water_b14 = this.add.sprite(760, 654, "waterdojo", "DefineSprite_320/DefineSprite_320_0001");
		waterdojo_water_b14.setOrigin(0, 0);

		// waterdojo_water_a15
		const waterdojo_water_a15 = this.add.sprite(248, 674, "waterdojo", "DefineSprite_325/DefineSprite_325_0001");
		waterdojo_water_a15.setOrigin(0, 0);

		// waterdojo_water_b15
		const waterdojo_water_b15 = this.add.sprite(760, 674, "waterdojo", "DefineSprite_330/DefineSprite_330_0001");
		waterdojo_water_b15.setOrigin(0, 0);

		// waterdojo_water_a16
		const waterdojo_water_a16 = this.add.sprite(288, 694, "waterdojo", "DefineSprite_335/DefineSprite_335_0001");
		waterdojo_water_a16.setOrigin(0, 0);

		// waterdojo_water_b16
		const waterdojo_water_b16 = this.add.sprite(760, 694, "waterdojo", "DefineSprite_340/DefineSprite_340_0001");
		waterdojo_water_b16.setOrigin(0, 0);

		// waterdojo_water_b17
		const waterdojo_water_b17 = this.add.sprite(760, 714, "waterdojo", "DefineSprite_345/DefineSprite_345_0001");
		waterdojo_water_b17.setOrigin(0, 0);

		// waterdojo_water_a17
		const waterdojo_water_a17 = this.add.sprite(328, 714, "waterdojo", "DefineSprite_350/DefineSprite_350_0001");
		waterdojo_water_a17.setOrigin(0, 0);

		// waterdojo_front_384
		const waterdojo_front_384 = this.add.image(-27.7, 393.8, "waterdojo", "DefineSprite_384");
		waterdojo_front_384.setOrigin(0, 0);

		// waterdojo_front_388
		const waterdojo_front_388 = this.add.sprite(235.6, 744.1, "waterdojo", "DefineSprite_388/DefineSprite_388_0001");
		waterdojo_front_388.setOrigin(0, 0);

		// waterdojo_front_388_2
		const waterdojo_front_388_2 = this.add.sprite(1294.8, 744.1, "waterdojo", "DefineSprite_388/DefineSprite_388_0001");
		waterdojo_front_388_2.setOrigin(0, 0);
		waterdojo_front_388_2.scaleX = 1.0035;
		waterdojo_front_388_2.scaleY = -1.0021;
		waterdojo_front_388_2.angle = 180;

		// waterdojo_dojohide_btn
		const waterdojo_dojohide_btn = this.add.image(426.7, 740, "waterdojo", "Shape_389");
		waterdojo_dojohide_btn.setOrigin(0, 0);
		waterdojo_dojohide_btn.alpha = 0.001;

		// waterdojo_foreground_393
		const waterdojo_foreground_393 = this.add.image(400, -20, "waterdojo", "DefineSprite_393");
		waterdojo_foreground_393.setOrigin(0, 0);

		// waterdojo_cards_btn
		const waterdojo_cards_btn = this.add.image(1343.9, 815.3, "waterdojo", "Shape_403");
		waterdojo_cards_btn.setOrigin(0, 0);
		waterdojo_cards_btn.alpha = 0.001;

		// waterdojo_cards_btn_up
		const waterdojo_cards_btn_up = this.add.image(1351.5, 821, "waterdojo", "Shape_395");
		waterdojo_cards_btn_up.setOrigin(0, 0);

		// waterdojo_cards_btn_down_over
		const waterdojo_cards_btn_down_over = this.add.image(1345.2, 818.6, "waterdojo", "Shape_402");
		waterdojo_cards_btn_down_over.setOrigin(0, 0);
		waterdojo_cards_btn_down_over.visible = false;

		// waterdojo_cards_btn_up_2
		const waterdojo_cards_btn_up_2 = this.add.image(1358.5, 833.8, "waterdojo", "DefineSprite_397");
		waterdojo_cards_btn_up_2.setOrigin(0, 0);

		// waterdojo_cards_btn_down_over_2
		const waterdojo_cards_btn_down_over_2 = this.add.image(1352.1868, 831.7356, "waterdojo", "DefineSprite_397");
		waterdojo_cards_btn_down_over_2.setOrigin(0, 0);
		waterdojo_cards_btn_down_over_2.scaleX = 1.05;
		waterdojo_cards_btn_down_over_2.scaleY = 1.05;
		waterdojo_cards_btn_down_over_2.angle = 0.0008;
		waterdojo_cards_btn_down_over_2.visible = false;

		// waterdojo_cards_btn_up_3
		const waterdojo_cards_btn_up_3 = this.add.image(1394, 828, "waterdojo", "DefineSprite_399");
		waterdojo_cards_btn_up_3.setOrigin(0, 0);

		// waterdojo_cards_btn_down_over_3
		const waterdojo_cards_btn_down_over_3 = this.add.image(1392.6403, 825.5904, "waterdojo", "DefineSprite_399");
		waterdojo_cards_btn_down_over_3.setOrigin(0, 0);
		waterdojo_cards_btn_down_over_3.scaleX = 1.05;
		waterdojo_cards_btn_down_over_3.scaleY = 1.05;
		waterdojo_cards_btn_down_over_3.visible = false;

		// waterdojo_cards_btn_up_4
		const waterdojo_cards_btn_up_4 = this.add.image(1410.4, 835.9, "waterdojo", "DefineSprite_401");
		waterdojo_cards_btn_up_4.setOrigin(0, 0);

		// waterdojo_cards_btn_down_over_4
		const waterdojo_cards_btn_down_over_4 = this.add.image(1413.031, 833.8812, "waterdojo", "DefineSprite_401");
		waterdojo_cards_btn_down_over_4.setOrigin(0, 0);
		waterdojo_cards_btn_down_over_4.scaleX = 1.05;
		waterdojo_cards_btn_down_over_4.scaleY = 1.05;
		waterdojo_cards_btn_down_over_4.visible = false;

		// waterdojo_sound
		const waterdojo_sound = this.add.sprite(-200, -75.7, "waterdojo", "waterdojo_sound_idle_0001");
		waterdojo_sound.setOrigin(0, 0);

		// waterdojo_waddle400_2
		const waterdojo_waddle400_2 = this.add.image(195.2, 492.4, "waterdojo", "DefineSprite_431");
		waterdojo_waddle400_2.setOrigin(0, 0);
		waterdojo_waddle400_2.visible = false;

		// waterdojo_waddle401
		const waterdojo_waddle401 = this.add.image(383.9, 552.6, "waterdojo", "DefineSprite_433");
		waterdojo_waddle401.setOrigin(0, 0);
		waterdojo_waddle401.visible = false;

		// waterdojo_waddle403_2
		const waterdojo_waddle403_2 = this.add.image(1328.7, 492.4, "waterdojo", "DefineSprite_431");
		waterdojo_waddle403_2.setOrigin(0, 0);
		waterdojo_waddle403_2.scaleX = 1.0027;
		waterdojo_waddle403_2.scaleY = -1;
		waterdojo_waddle403_2.angle = 180;
		waterdojo_waddle403_2.visible = false;

		// waterdojo_waddle402
		const waterdojo_waddle402 = this.add.image(1140.2, 552.6, "waterdojo", "DefineSprite_433");
		waterdojo_waddle402.setOrigin(0, 0);
		waterdojo_waddle402.scaleY = -1.0048;
		waterdojo_waddle402.angle = 180;
		waterdojo_waddle402.visible = false;

		// waterdojo_dojohide
		const waterdojo_dojohide = this.add.image(560, 740, "waterdojo", "DefineSprite_435");
		waterdojo_dojohide.setOrigin(0, 0);
		waterdojo_dojohide.visible = false;

		// waterdojo_sensei_2
		const waterdojo_sensei_2 = this.add.image(620, 250, "waterdojo", "DefineSprite_436");
		waterdojo_sensei_2.setOrigin(0, 0);
		waterdojo_sensei_2.visible = false;

		// waterdojo_block
		const waterdojo_block = this.add.image(0, 0, "waterdojo", "DefineSprite_439");
		waterdojo_block.setOrigin(0, 0);
		waterdojo_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_waterball",
			"phaserAnimationKey": "waterdojo_waterball_play",
			"textureKey": "waterdojo",
			"framePrefix": "waterball/waterball",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_waterball_splash",
			"phaserAnimationKey": "waterdojo_waterball_splash_play",
			"textureKey": "waterdojo",
			"framePrefix": "waterball/waterballSplash",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_background_32_animation",
			"phaserAnimationKey": "waterdojo_background_32_animation_play",
			"textureKey": "waterdojo",
			"framePrefix": "DefineSprite_32/DefineSprite_32_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_background_36_animation",
			"phaserAnimationKey": "waterdojo_background_36_animation_play",
			"textureKey": "waterdojo",
			"framePrefix": "DefineSprite_36/DefineSprite_36_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_background_36_2_animation",
			"phaserAnimationKey": "waterdojo_background_36_2_animation_play",
			"textureKey": "waterdojo",
			"framePrefix": "DefineSprite_36/DefineSprite_36_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_background_48_idle",
			"phaserAnimationKey": "waterdojo_background_48_idle_play",
			"textureKey": "waterdojo",
			"framePrefix": "waterdojo_background_48_idle_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_background_81_animation",
			"phaserAnimationKey": "waterdojo_background_81_animation_play",
			"textureKey": "waterdojo",
			"framePrefix": "DefineSprite_81/DefineSprite_81_",
			"frames": Array.from({ length: 160 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_front_388_animation",
			"phaserAnimationKey": "waterdojo_front_388_animation_play",
			"textureKey": "waterdojo",
			"framePrefix": "DefineSprite_388/DefineSprite_388_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_front_388_2_animation",
			"phaserAnimationKey": "waterdojo_front_388_2_animation_play",
			"textureKey": "waterdojo",
			"framePrefix": "DefineSprite_388/DefineSprite_388_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "waterdojo_sound_idle",
			"phaserAnimationKey": "waterdojo_sound_idle_play",
			"textureKey": "waterdojo",
			"framePrefix": "waterdojo_sound_idle_",
			"frames": Array.from({ length: 240 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		waterdojo_background_32.play("waterdojo_background_32_animation_play");
		waterdojo_background_36.play("waterdojo_background_36_animation_play");
		waterdojo_background_36_2.play("waterdojo_background_36_2_animation_play");
		waterdojo_background_48.play("waterdojo_background_48_idle_play");
		waterdojo_background_81.play("waterdojo_background_81_animation_play");
		waterdojo_front_388.play("waterdojo_front_388_animation_play");
		waterdojo_front_388_2.play("waterdojo_front_388_2_animation_play");
		waterdojo_sound.play("waterdojo_sound_idle_play");

		this.snowballStyle = WATER_BALL_STYLE;
		// Creating animations ends here

		// water_dojo_walking_trigger_png
		const water_dojo_walking_trigger_png = this.physics.add.sprite(774, 475, "water_dojo_walking_trigger");
		water_dojo_walking_trigger_png.alpha = 0.001;
		water_dojo_walking_trigger_png.alphaTopLeft = 0.001;
		water_dojo_walking_trigger_png.alphaTopRight = 0.001;
		water_dojo_walking_trigger_png.alphaBottomLeft = 0.001;
		water_dojo_walking_trigger_png.alphaBottomRight = 0.001;
		water_dojo_walking_trigger_png.body.setSize(1520, 960, false);

		// water_dojo_dojo_trigger
		const water_dojo_dojo_trigger = this.physics.add.sprite(776, 828, "waterdojo", "Trigger_water_dojo_first_match_mat0004");
		water_dojo_dojo_trigger.alpha = 0.001;
		water_dojo_dojo_trigger.alphaTopLeft = 0.001;
		water_dojo_dojo_trigger.alphaTopRight = 0.001;
		water_dojo_dojo_trigger.alphaBottomLeft = 0.001;
		water_dojo_dojo_trigger.alphaBottomRight = 0.001;
		water_dojo_dojo_trigger.body.setSize(320, 140, false);

		this.collisionMap = this.createCollisionMap(this, 774, 475, "water_dojo_walking_trigger");

		// waterdojo_waddle400_game_trigger
		const waterdojo_waddle400_game_trigger = this.add.rectangle(342.1, 561.4, 293.8, 138);
		waterdojo_waddle400_game_trigger.alpha = 0.001;
		waterdojo_waddle400_game_trigger.isFilled = true;
		this.physics.add.existing(waterdojo_waddle400_game_trigger);

		// waterdojo_waddle401_game_trigger
		const waterdojo_waddle401_game_trigger = this.add.rectangle(511.4, 646, 255, 186.9);
		waterdojo_waddle401_game_trigger.alpha = 0.001;
		waterdojo_waddle401_game_trigger.isFilled = true;
		this.physics.add.existing(waterdojo_waddle401_game_trigger);

		// waterdojo_waddle402_game_trigger
		const waterdojo_waddle402_game_trigger = this.add.rectangle(1012.7, 646, 255, 186.9);
		waterdojo_waddle402_game_trigger.alpha = 0.001;
		waterdojo_waddle402_game_trigger.isFilled = true;
		this.physics.add.existing(waterdojo_waddle402_game_trigger);

		// waterdojo_waddle403_game_trigger
		const waterdojo_waddle403_game_trigger = this.add.rectangle(1181.8, 561.4, 293.8, 138);
		waterdojo_waddle403_game_trigger.alpha = 0.001;
		waterdojo_waddle403_game_trigger.isFilled = true;
		this.physics.add.existing(waterdojo_waddle403_game_trigger);

		// Setting triggers starts here
		this.triggers.push([water_dojo_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([water_dojo_dojo_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO);
		}]);
		this.triggers.push([waterdojo_waddle400_game_trigger, () => {
			onGameTrigger(this, "waterdojo_waddle400_game_trigger");
		}]);

		this.triggers.push([waterdojo_waddle401_game_trigger, () => {
			onGameTrigger(this, "waterdojo_waddle401_game_trigger");
		}]);

		this.triggers.push([waterdojo_waddle402_game_trigger, () => {
			onGameTrigger(this, "waterdojo_waddle402_game_trigger");
		}]);

		this.triggers.push([waterdojo_waddle403_game_trigger, () => {
			onGameTrigger(this, "waterdojo_waddle403_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		waterdojo_sensei_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_poster_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_poster_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojo_dojohide_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		waterdojo_cards_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, waterdojo_game_btn, "w.app.hint.cjwater", 349.9, 483.1);
		addHint(this, waterdojo_game_btn_3, "w.app.hint.cjwater", 529.6, 543.6);
		addHint(this, waterdojo_game_btn_4, "w.app.hint.cjwater", 992.4, 543.6);
		addHint(this, waterdojo_game_btn_2, "w.app.hint.cjwater", 1170.1, 483.1);

		waterdojo_sensei_btn.on("pointerover", () => {
			waterdojo_sensei_btn_down_over.visible = true;
		});

		waterdojo_sensei_btn.on("pointerout", () => {
			waterdojo_sensei_btn_down_over.visible = false;
		});

		waterdojo_poster_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_WATER_LEGEND);
		});

		waterdojo_poster_btn_2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
		});

		waterdojo_poster_btn.on("pointerover", () => {
			waterdojo_poster_btn_down_over.visible = true;
		});

		waterdojo_poster_btn.on("pointerout", () => {
			waterdojo_poster_btn_down_over.visible = false;
		});

		waterdojo_poster_btn_2.on("pointerover", () => {
			waterdojo_poster_btn_2_down_over.visible = true;
		});

		waterdojo_poster_btn_2.on("pointerout", () => {
			waterdojo_poster_btn_2_down_over.visible = false;
		});

		waterdojo_game_btn.on("pointerover", () => {
			waterdojo_game_btn_up.visible = false;
			waterdojo_game_btn_up_2.visible = false;
			waterdojo_game_btn_down_over.visible = true;
			waterdojo_game_btn_down_over_2.visible = true;
			waterdojo_game_btn_down_over_3.visible = true;
			waterdojo_game_btn_down_over_4.visible = true;
			waterdojo_game_btn_down_over_5.visible = true;
			waterdojo_game_btn_down_over_6.visible = true;
			waterdojo_game_btn_down_over_7.visible = true;
			waterdojo_game_btn_down_over_8.visible = true;
		});

		waterdojo_game_btn.on("pointerout", () => {
			waterdojo_game_btn_up.visible = true;
			waterdojo_game_btn_up_2.visible = true;
			waterdojo_game_btn_down_over.visible = false;
			waterdojo_game_btn_down_over_2.visible = false;
			waterdojo_game_btn_down_over_3.visible = false;
			waterdojo_game_btn_down_over_4.visible = false;
			waterdojo_game_btn_down_over_5.visible = false;
			waterdojo_game_btn_down_over_6.visible = false;
			waterdojo_game_btn_down_over_7.visible = false;
			waterdojo_game_btn_down_over_8.visible = false;
		});

		waterdojo_game_btn_2.on("pointerover", () => {
			waterdojo_game_btn_2_up.visible = false;
			waterdojo_game_btn_2_up_2.visible = false;
			waterdojo_game_btn_2_down_over.visible = true;
			waterdojo_game_btn_2_down_over_2.visible = true;
			waterdojo_game_btn_2_down_over_3.visible = true;
			waterdojo_game_btn_2_down_over_4.visible = true;
			waterdojo_game_btn_2_down_over_5.visible = true;
			waterdojo_game_btn_2_down_over_6.visible = true;
			waterdojo_game_btn_2_down_over_7.visible = true;
			waterdojo_game_btn_2_down_over_8.visible = true;
			waterdojo_game_btn_2_down_over_9.visible = true;
			waterdojo_game_btn_2_down_over_10.visible = true;
			waterdojo_game_btn_2_down_over_11.visible = true;
			waterdojo_game_btn_2_down_over_12.visible = true;
			waterdojo_game_btn_2_down_over_13.visible = true;
			waterdojo_game_btn_2_down_over_14.visible = true;
			waterdojo_game_btn_2_down_over_15.visible = true;
		});

		waterdojo_game_btn_2.on("pointerout", () => {
			waterdojo_game_btn_2_up.visible = true;
			waterdojo_game_btn_2_up_2.visible = true;
			waterdojo_game_btn_2_down_over.visible = false;
			waterdojo_game_btn_2_down_over_2.visible = false;
			waterdojo_game_btn_2_down_over_3.visible = false;
			waterdojo_game_btn_2_down_over_4.visible = false;
			waterdojo_game_btn_2_down_over_5.visible = false;
			waterdojo_game_btn_2_down_over_6.visible = false;
			waterdojo_game_btn_2_down_over_7.visible = false;
			waterdojo_game_btn_2_down_over_8.visible = false;
			waterdojo_game_btn_2_down_over_9.visible = false;
			waterdojo_game_btn_2_down_over_10.visible = false;
			waterdojo_game_btn_2_down_over_11.visible = false;
			waterdojo_game_btn_2_down_over_12.visible = false;
			waterdojo_game_btn_2_down_over_13.visible = false;
			waterdojo_game_btn_2_down_over_14.visible = false;
			waterdojo_game_btn_2_down_over_15.visible = false;
		});

		waterdojo_game_btn_3.on("pointerover", () => {
			waterdojo_game_btn_3_down_over.visible = true;
			waterdojo_game_btn_3_down_over_2.visible = true;
			waterdojo_game_btn_3_down_over_3.visible = true;
			waterdojo_game_btn_3_down_over_4.visible = true;
			waterdojo_game_btn_3_down_over_5.visible = true;
			waterdojo_game_btn_3_down_over_6.visible = true;
			waterdojo_game_btn_3_down_over_7.visible = true;
			waterdojo_game_btn_3_down_over_8.visible = true;
		});

		waterdojo_game_btn_3.on("pointerout", () => {
			waterdojo_game_btn_3_down_over.visible = false;
			waterdojo_game_btn_3_down_over_2.visible = false;
			waterdojo_game_btn_3_down_over_3.visible = false;
			waterdojo_game_btn_3_down_over_4.visible = false;
			waterdojo_game_btn_3_down_over_5.visible = false;
			waterdojo_game_btn_3_down_over_6.visible = false;
			waterdojo_game_btn_3_down_over_7.visible = false;
			waterdojo_game_btn_3_down_over_8.visible = false;
		});

		waterdojo_game_btn_4.on("pointerover", () => {
			waterdojo_game_btn_4_down_over.visible = true;
			waterdojo_game_btn_4_down_over_2.visible = true;
			waterdojo_game_btn_4_down_over_3.visible = true;
			waterdojo_game_btn_4_down_over_4.visible = true;
			waterdojo_game_btn_4_down_over_5.visible = true;
			waterdojo_game_btn_4_down_over_6.visible = true;
			waterdojo_game_btn_4_down_over_7.visible = true;
			waterdojo_game_btn_4_down_over_8.visible = true;
			waterdojo_game_btn_4_down_over_9.visible = true;
			waterdojo_game_btn_4_down_over_10.visible = true;
			waterdojo_game_btn_4_down_over_11.visible = true;
			// TODO: waterMatRollOver()
			// TODO: waterMatRollOver()
			// TODO: waterMatRollOver()
			// TODO: waterMatRollOver()
		});

		waterdojo_game_btn_4.on("pointerout", () => {
			waterdojo_game_btn_4_down_over.visible = false;
			waterdojo_game_btn_4_down_over_2.visible = false;
			waterdojo_game_btn_4_down_over_3.visible = false;
			waterdojo_game_btn_4_down_over_4.visible = false;
			waterdojo_game_btn_4_down_over_5.visible = false;
			waterdojo_game_btn_4_down_over_6.visible = false;
			waterdojo_game_btn_4_down_over_7.visible = false;
			waterdojo_game_btn_4_down_over_8.visible = false;
			waterdojo_game_btn_4_down_over_9.visible = false;
			waterdojo_game_btn_4_down_over_10.visible = false;
			waterdojo_game_btn_4_down_over_11.visible = false;
			// TODO: waterMatRollOut()
			// TODO: waterMatRollOut()
			// TODO: waterMatRollOut()
			// TODO: waterMatRollOut()
		});

		waterdojo_cards_btn.on("pointerover", () => {
			waterdojo_cards_btn_up.visible = false;
			waterdojo_cards_btn_up_2.visible = false;
			waterdojo_cards_btn_up_3.visible = false;
			waterdojo_cards_btn_up_4.visible = false;
			waterdojo_cards_btn_down_over.visible = true;
			waterdojo_cards_btn_down_over_2.visible = true;
			waterdojo_cards_btn_down_over_3.visible = true;
			waterdojo_cards_btn_down_over_4.visible = true;
		});

		waterdojo_cards_btn.on("pointerout", () => {
			waterdojo_cards_btn_up.visible = true;
			waterdojo_cards_btn_up_2.visible = true;
			waterdojo_cards_btn_up_3.visible = true;
			waterdojo_cards_btn_up_4.visible = true;
			waterdojo_cards_btn_down_over.visible = false;
			waterdojo_cards_btn_down_over_2.visible = false;
			waterdojo_cards_btn_down_over_3.visible = false;
			waterdojo_cards_btn_down_over_4.visible = false;
		});
		waterdojo_cards_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_WATER_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
