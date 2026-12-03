import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_BOOK_ROOM, SCENE_GAME_BEAN_COUNTERS, SCENE_ROOM_COFFEE_SHOP, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGameTrigger, onGamePromptTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"coffeeshop_sfx_DoorClose.mp3",
	"coffeeshop_sfx_DoorOpen.mp3",
	"coffeeshop_sfx_LightOff.mp3",
	"coffeeshop_sfx_LightOn.mp3",
	"coffeeshop_sound_102.mp3",
	"coffeeshop_sound_107.mp3",
	"coffeeshop_sound_204.mp3",
	"coffeeshop_sound_281.mp3"
];

export class CoffeeShopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_COFFEE_SHOP);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "coffeeshop",
			paths: ["assets/world/rooms/coffeeshop/coffeeshop-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "coffeeshop_walking_trigger",
			paths: ["assets/world/rooms/coffeeshop/coffeeshop_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/coffeeshop/" + file]
			});
		}
	}

	createContent() {
		// coffeeshop_background_25
		const coffeeshop_background_25 = this.add.image(-141.4, -40.3, "coffeeshop", "DefineSprite_25");
		coffeeshop_background_25.setOrigin(0, 0);

		// coffeeshop_stair
		const coffeeshop_stair = this.add.image(1195.665, 41.6047, "coffeeshop", "coffeeshop_stair_idle_0001");
		coffeeshop_stair.setOrigin(0, 0);
		coffeeshop_stair.scaleX = 0.445;
		coffeeshop_stair.scaleY = 0.445;

		// coffeeshop_stair_btn
		const coffeeshop_stair_btn = this.add.image(1222.0976, 215.5521, "coffeeshop", "Shape_28");
		coffeeshop_stair_btn.setOrigin(0, 0);
		coffeeshop_stair_btn.alpha = 0.001;

		// coffeeshop_stair_btn_down_over
		const coffeeshop_stair_btn_down_over = this.add.image(1223.7885, 263.2553, "coffeeshop", "Shape_27");
		coffeeshop_stair_btn_down_over.setOrigin(0, 0);
		coffeeshop_stair_btn_down_over.visible = false;

		// coffeeshop_door_btn
		const coffeeshop_door_btn = this.add.image(642.4365, 99.7985, "coffeeshop", "Shape_42");
		coffeeshop_door_btn.setOrigin(0, 0);
		coffeeshop_door_btn.alpha = 0.001;

		// coffeeshop_door_btn_up
		const coffeeshop_door_btn_up = this.add.image(642.2585, 99.7985, "coffeeshop", "Shape_39");
		coffeeshop_door_btn_up.setOrigin(0, 0);

		// coffeeshop_door_btn_up_2
		const coffeeshop_door_btn_up_2 = this.add.image(635.2276, 190.7549, "coffeeshop", "DefineSprite_41");
		coffeeshop_door_btn_up_2.setOrigin(0, 0);

		// coffeeshop_door_btn_down_over
		const coffeeshop_door_btn_down_over = this.add.image(642.4365, 99.7985, "coffeeshop", "Shape_42");
		coffeeshop_door_btn_down_over.setOrigin(0, 0);
		coffeeshop_door_btn_down_over.visible = false;

		// coffeeshop_background_45
		const coffeeshop_background_45 = this.add.image(291.8875, 45.9875, "coffeeshop", "DefineSprite_45");
		coffeeshop_background_45.setOrigin(0, 0);

		// coffeeshop_background_47
		const coffeeshop_background_47 = this.add.image(332.7985, -1.9015, "coffeeshop", "DefineSprite_47");
		coffeeshop_background_47.setOrigin(0, 0);

		// coffeeshop_background_47_2
		const coffeeshop_background_47_2 = this.add.image(475.0985, -2.1015, "coffeeshop", "DefineSprite_47");
		coffeeshop_background_47_2.setOrigin(0, 0);

		// coffeeshop_background_49
		const coffeeshop_background_49 = this.add.image(774.51, -34.7084, "coffeeshop", "DefineSprite_49");
		coffeeshop_background_49.setOrigin(0, 0);

		// coffeeshop_background_51
		const coffeeshop_background_51 = this.add.image(818.2195, 19.6195, "coffeeshop", "DefineSprite_51");
		coffeeshop_background_51.setOrigin(0, 0);

		// coffeeshop_background_53
		const coffeeshop_background_53 = this.add.image(836.5258, -3.8742, "coffeeshop", "DefineSprite_53");
		coffeeshop_background_53.setOrigin(0, 0);

		// coffeeshop_background_55
		const coffeeshop_background_55 = this.add.image(857.9875, -31.5125, "coffeeshop", "DefineSprite_55");
		coffeeshop_background_55.setOrigin(0, 0);

		// coffeeshop_background_57
		const coffeeshop_background_57 = this.add.image(84.0985, 49.7985, "coffeeshop", "DefineSprite_57");
		coffeeshop_background_57.setOrigin(0, 0);

		// coffeeshop_background_59
		const coffeeshop_background_59 = this.add.image(939.9048, 265.8737, "coffeeshop", "DefineSprite_59");
		coffeeshop_background_59.setOrigin(0, 0);

		// coffeeshop_background_61
		const coffeeshop_background_61 = this.add.image(853.3, 254.1985, "coffeeshop", "DefineSprite_61");
		coffeeshop_background_61.setOrigin(0, 0);

		// coffeeshop_background_63
		const coffeeshop_background_63 = this.add.image(937.7985, 174.0985, "coffeeshop", "DefineSprite_63");
		coffeeshop_background_63.setOrigin(0, 0);

		// coffeeshop_background_65
		const coffeeshop_background_65 = this.add.image(987.265, 167.921, "coffeeshop", "DefineSprite_65");
		coffeeshop_background_65.setOrigin(0, 0);

		// coffeeshop_background_67
		const coffeeshop_background_67 = this.add.image(245.9985, 132.7985, "coffeeshop", "DefineSprite_67");
		coffeeshop_background_67.setOrigin(0, 0);

		// coffeeshop_background_69
		const coffeeshop_background_69 = this.add.image(339.9875, 344.2875, "coffeeshop", "DefineSprite_69");
		coffeeshop_background_69.setOrigin(0, 0);

		// coffeeshop_background_71
		const coffeeshop_background_71 = this.add.image(459.165, 620.865, "coffeeshop", "DefineSprite_71");
		coffeeshop_background_71.setOrigin(0, 0);

		// coffeeshop_background_73
		const coffeeshop_background_73 = this.add.image(1407.4535, 327.2535, "coffeeshop", "DefineSprite_73");
		coffeeshop_background_73.setOrigin(0, 0);

		// coffeeshop_background_75
		const coffeeshop_background_75 = this.add.image(356.335, 559.3394, "coffeeshop", "DefineSprite_75");
		coffeeshop_background_75.setOrigin(0, 0);
		coffeeshop_background_75.scaleX = 0.4546;
		coffeeshop_background_75.scaleY = 0.4537;

		// coffeeshop_background_77
		const coffeeshop_background_77 = this.add.image(1045.0985, 267.965, "coffeeshop", "DefineSprite_77");
		coffeeshop_background_77.setOrigin(0, 0);

		// coffeeshop_background_79
		const coffeeshop_background_79 = this.add.image(1069.2985, 294.365, "coffeeshop", "DefineSprite_79");
		coffeeshop_background_79.setOrigin(0, 0);

		// coffeeshop_background_81
		const coffeeshop_background_81 = this.add.image(1096.4985, 320.665, "coffeeshop", "DefineSprite_81");
		coffeeshop_background_81.setOrigin(0, 0);

		// coffeeshop_background_83
		const coffeeshop_background_83 = this.add.image(119.3894, 244.9098, "coffeeshop", "DefineSprite_83");
		coffeeshop_background_83.setOrigin(0, 0);

		// coffeeshop_88
		const coffeeshop_88 = this.add.image(783.465, 261.6479, "coffeeshop", "DefineSprite_88");
		coffeeshop_88.setOrigin(0, 0);

		// coffeeshop_90
		const coffeeshop_90 = this.add.image(806.973, 228.9871, "coffeeshop", "DefineSprite_90");
		coffeeshop_90.setOrigin(0, 0);

		// coffeeshop_92
		const coffeeshop_92 = this.add.image(792.647, 268.1079, "coffeeshop", "DefineSprite_92");
		coffeeshop_92.setOrigin(0, 0);

		// coffeeshop_92_2
		const coffeeshop_92_2 = this.add.image(812.6717, 279.1437, "coffeeshop", "DefineSprite_92");
		coffeeshop_92_2.setOrigin(0, 0);

		// coffeeshop_92_3
		const coffeeshop_92_3 = this.add.image(812.6717, 304.1522, "coffeeshop", "DefineSprite_92");
		coffeeshop_92_3.setOrigin(0, 0);

		// coffeeshop_94
		const coffeeshop_94 = this.add.image(849.4133, 325.4634, "coffeeshop", "DefineSprite_94");
		coffeeshop_94.setOrigin(0, 0);

		// coffeeshop_96
		const coffeeshop_96 = this.add.image(834.3071, 332.2317, "coffeeshop", "DefineSprite_96");
		coffeeshop_96.setOrigin(0, 0);

		// coffeeshop_108
		const coffeeshop_108 = this.add.sprite(844.5841, 365.8824, "coffeeshop", "DefineSprite_108/DefineSprite_108_0001");
		coffeeshop_108.setOrigin(0, 0);

		// coffeeshop_cash_btn
		const coffeeshop_cash_btn = this.add.image(855.5452, 417.8656, "coffeeshop", "Shape_100");
		coffeeshop_cash_btn.setOrigin(0, 0);
		coffeeshop_cash_btn.alpha = 0.001;

		// coffeeshop_110
		const coffeeshop_110 = this.add.image(319.1985, 199.1985, "coffeeshop", "DefineSprite_110");
		coffeeshop_110.setOrigin(0, 0);

		// coffeeshop_112
		const coffeeshop_112 = this.add.image(168.3555, 363.0271, "coffeeshop", "DefineSprite_112");
		coffeeshop_112.setOrigin(0, 0);

		// coffeeshop_114
		const coffeeshop_114 = this.add.image(184.6985, 409.132, "coffeeshop", "DefineSprite_114");
		coffeeshop_114.setOrigin(0, 0);

		// coffeeshop_122
		const coffeeshop_122 = this.add.image(373.2, 326.7602, "coffeeshop", "DefineSprite_122");
		coffeeshop_122.setOrigin(0, 0);

		// coffeeshop_124
		const coffeeshop_124 = this.add.image(99.6474, 486.8873, "coffeeshop", "DefineSprite_124");
		coffeeshop_124.setOrigin(0, 0);

		// coffeeshop_126
		const coffeeshop_126 = this.add.image(636.6425, 716.2015, "coffeeshop", "DefineSprite_126");
		coffeeshop_126.setOrigin(0, 0);

		// coffeeshop_128
		const coffeeshop_128 = this.add.image(625.1425, 655.6816, "coffeeshop", "DefineSprite_128");
		coffeeshop_128.setOrigin(0, 0);

		// coffeeshop_130
		const coffeeshop_130 = this.add.image(639.165, 739.1203, "coffeeshop", "DefineSprite_130");
		coffeeshop_130.setOrigin(0, 0);

		// coffeeshop_132
		const coffeeshop_132 = this.add.image(828.1425, 721.8013, "coffeeshop", "DefineSprite_132");
		coffeeshop_132.setOrigin(0, 0);

		// coffeeshop_134
		const coffeeshop_134 = this.add.image(849.8581, 698.7507, "coffeeshop", "DefineSprite_134");
		coffeeshop_134.setOrigin(0, 0);

		// coffeeshop_136
		const coffeeshop_136 = this.add.image(869.1708, 662.4393, "coffeeshop", "DefineSprite_136");
		coffeeshop_136.setOrigin(0, 0);

		// coffeeshop_138
		const coffeeshop_138 = this.add.image(863.7254, 754.376, "coffeeshop", "DefineSprite_138");
		coffeeshop_138.setOrigin(0, 0);
		coffeeshop_138.scaleX = 0.6447;
		coffeeshop_138.scaleY = 0.6462;
		coffeeshop_138.angle = -120.0009;

		// coffeeshop_138_2
		const coffeeshop_138_2 = this.add.image(926.9624, 790.4447, "coffeeshop", "DefineSprite_138");
		coffeeshop_138_2.setOrigin(0, 0);
		coffeeshop_138_2.scaleX = 0.6447;
		coffeeshop_138_2.scaleY = -0.6461;
		coffeeshop_138_2.angle = -89.9973;

		// coffeeshop_138_3
		const coffeeshop_138_3 = this.add.image(930.2847, 803.7701, "coffeeshop", "DefineSprite_138");
		coffeeshop_138_3.setOrigin(0, 0);
		coffeeshop_138_3.scaleX = 0.6447;
		coffeeshop_138_3.scaleY = -0.6462;
		coffeeshop_138_3.angle = -59.9991;

		// coffeeshop_141
		const coffeeshop_141 = this.add.image(368.8356, 752.6648, "coffeeshop", "DefineSprite_141");
		coffeeshop_141.setOrigin(0, 0);

		// coffeeshop_141_2
		const coffeeshop_141_2 = this.add.image(390.1356, 640.5648, "coffeeshop", "DefineSprite_141");
		coffeeshop_141_2.setOrigin(0, 0);

		// coffeeshop_143
		const coffeeshop_143 = this.add.image(1004.62, 646.4622, "coffeeshop", "DefineSprite_143");
		coffeeshop_143.setOrigin(0, 0);

		// coffeeshop_145
		const coffeeshop_145 = this.add.image(1168.7481, 670.3814, "coffeeshop", "DefineSprite_145");
		coffeeshop_145.setOrigin(0, 0);

		// coffeeshop_147
		const coffeeshop_147 = this.add.image(161.883, 512.896, "coffeeshop", "DefineSprite_147");
		coffeeshop_147.setOrigin(0, 0);

		// coffeeshop_149
		const coffeeshop_149 = this.add.image(-74.3071, 539.1456, "coffeeshop", "DefineSprite_149");
		coffeeshop_149.setOrigin(0, 0);
		coffeeshop_149.scaleX = 0.4468;
		coffeeshop_149.scaleY = 0.4477;
		coffeeshop_149.angle = -4.7274;

		// coffeeshop_151
		const coffeeshop_151 = this.add.image(-1.1251, 546.8741, "coffeeshop", "DefineSprite_151");
		coffeeshop_151.setOrigin(0, 0);
		coffeeshop_151.scaleX = 0.5683;
		coffeeshop_151.scaleY = 0.5656;
		coffeeshop_151.angle = -37.9653;

		// coffeeshop_153
		const coffeeshop_153 = this.add.image(-28.2176, 436.3129, "coffeeshop", "DefineSprite_153");
		coffeeshop_153.setOrigin(0, 0);

		// coffeeshop_155
		const coffeeshop_155 = this.add.image(64.8861, 422.7188, "coffeeshop", "DefineSprite_155");
		coffeeshop_155.setOrigin(0, 0);

		// coffeeshop_157
		const coffeeshop_157 = this.add.image(97.3209, 448.2817, "coffeeshop", "DefineSprite_157");
		coffeeshop_157.setOrigin(0, 0);

		// coffeeshop_159
		const coffeeshop_159 = this.add.image(28.1629, 464.7924, "coffeeshop", "DefineSprite_159");
		coffeeshop_159.setOrigin(0, 0);

		// coffeeshop_161
		const coffeeshop_161 = this.add.image(81.6954, 428.659, "coffeeshop", "DefineSprite_161");
		coffeeshop_161.setOrigin(0, 0);

		// coffeeshop_163
		const coffeeshop_163 = this.add.image(86.9463, 483.1261, "coffeeshop", "DefineSprite_163");
		coffeeshop_163.setOrigin(0, 0);

		// coffeeshop_165
		const coffeeshop_165 = this.add.image(74.798, 488.0655, "coffeeshop", "DefineSprite_165");
		coffeeshop_165.setOrigin(0, 0);

		// coffeeshop_75_2
		const coffeeshop_75_2 = this.add.image(165.5721, 523.1424, "coffeeshop", "DefineSprite_75");
		coffeeshop_75_2.setOrigin(0, 0);
		coffeeshop_75_2.scaleX = 0.4466;
		coffeeshop_75_2.scaleY = 0.4457;

		// coffeeshop_169
		const coffeeshop_169 = this.add.image(186.2241, 512.896, "coffeeshop", "DefineSprite_169");
		coffeeshop_169.setOrigin(0, 0);

		// coffeeshop_171
		const coffeeshop_171 = this.add.image(177.5467, 510.1371, "coffeeshop", "DefineSprite_171");
		coffeeshop_171.setOrigin(0, 0);

		// coffeeshop_173
		const coffeeshop_173 = this.add.image(150.1352, 506.3992, "coffeeshop", "DefineSprite_173");
		coffeeshop_173.setOrigin(0, 0);

		// coffeeshop_175
		const coffeeshop_175 = this.add.image(278.0558, 534.9227, "coffeeshop", "DefineSprite_175");
		coffeeshop_175.setOrigin(0, 0);
		coffeeshop_175.scaleX = 0.5032;
		coffeeshop_175.scaleY = 0.5026;
		coffeeshop_175.angle = 59.9991;

		// coffeeshop_177
		const coffeeshop_177 = this.add.image(238.1552, 542.5864, "coffeeshop", "DefineSprite_177");
		coffeeshop_177.setOrigin(0, 0);

		// coffeeshop_175_2
		const coffeeshop_175_2 = this.add.image(239.0542, 559.7013, "coffeeshop", "DefineSprite_175");
		coffeeshop_175_2.setOrigin(0, 0);
		coffeeshop_175_2.scaleX = 0.5143;
		coffeeshop_175_2.scaleY = 0.5137;
		coffeeshop_175_2.angle = 15.0021;

		// coffeeshop_175_3
		const coffeeshop_175_3 = this.add.image(151.3897, 616.8316, "coffeeshop", "DefineSprite_175");
		coffeeshop_175_3.setOrigin(0, 0);
		coffeeshop_175_3.scaleX = 0.5176;
		coffeeshop_175_3.scaleY = 0.517;
		coffeeshop_175_3.angle = -30.0002;

		// coffeeshop_179
		const coffeeshop_179 = this.add.image(-5.7455, 444.9458, "coffeeshop", "DefineSprite_179");
		coffeeshop_179.setOrigin(0, 0);

		// coffeeshop_smoothie_btn
		const coffeeshop_smoothie_btn = this.add.image(-4.4473, 251.7223, "coffeeshop", "Shape_182");
		coffeeshop_smoothie_btn.setOrigin(0, 0);
		coffeeshop_smoothie_btn.alpha = 0.001;

		// coffeeshop_smoothie_btn_down_over
		const coffeeshop_smoothie_btn_down_over = this.add.image(-56.728, 383.7959, "coffeeshop", "Shape_181");
		coffeeshop_smoothie_btn_down_over.setOrigin(0, 0);
		coffeeshop_smoothie_btn_down_over.visible = false;

		// coffeeshop_smoothiestand_184
		const coffeeshop_smoothiestand_184 = this.add.image(-4.5597, 124.2766, "coffeeshop", "Shape_184");
		coffeeshop_smoothiestand_184.setOrigin(0, 0);

		// coffeeshop_smoothie_sign
		const coffeeshop_smoothie_sign = this.add.image(-38.0013, 240.4292, "coffeeshop", "coffeeshop_smoothie_sign_idle_0001");
		coffeeshop_smoothie_sign.setOrigin(0, 0);
		coffeeshop_smoothie_sign.scaleX = 0.445;
		coffeeshop_smoothie_sign.scaleY = 0.445;

		// coffeeshop_bean_btn
		const coffeeshop_bean_btn = this.add.image(1316.9, 612.9, "coffeeshop", "Shape_215");
		coffeeshop_bean_btn.setOrigin(0, 0);
		coffeeshop_bean_btn.alpha = 0.001;

		// coffeeshop_bean_btn_up
		const coffeeshop_bean_btn_up = this.add.image(1276.076, 638.776, "coffeeshop", "DefineSprite_203");
		coffeeshop_bean_btn_up.setOrigin(0, 0);

		// coffeeshop_bean_btn_down_over
		const coffeeshop_bean_btn_down_over = this.add.sprite(1267.1241, 597.9761, "coffeeshop", "DefineSprite_214/DefineSprite_214_0001");
		coffeeshop_bean_btn_down_over.setOrigin(0, 0);
		coffeeshop_bean_btn_down_over.visible = false;

		// coffeeshop_smoothie_counter_239
		const coffeeshop_smoothie_counter_239 = this.add.image(-39.4774, 609.7798, "coffeeshop", "DefineSprite_239");
		coffeeshop_smoothie_counter_239.setOrigin(0, 0);

		// coffeeshop_smoothie_counter_250
		const coffeeshop_smoothie_counter_250 = this.add.sprite(217.6432, 517.7155, "coffeeshop", "DefineSprite_250/DefineSprite_250_0001");
		coffeeshop_smoothie_counter_250.setOrigin(0, 0);

		// coffeeshop_cash2_btn
		const coffeeshop_cash2_btn = this.add.image(251.1511, 585.1763, "coffeeshop", "Shape_242");
		coffeeshop_cash2_btn.setOrigin(0, 0);
		coffeeshop_cash2_btn.alpha = 0.001;

		// coffeeshop_fruit_dance
		const coffeeshop_fruit_dance = this.add.sprite(-65.9, 605.1, "coffeeshop", "DefineSprite_284/DefineSprite_284_0001");
		coffeeshop_fruit_dance.setOrigin(0, 0);
		coffeeshop_fruit_dance.visible = false;

		// coffeeshop_fruit_dance_275
		const coffeeshop_fruit_dance_275 = this.add.image(-64.4465, 606.5535, "coffeeshop", "DefineSprite_275");
		coffeeshop_fruit_dance_275.setOrigin(0, 0);

		// coffeeshop_fruit_dance_283
		const coffeeshop_fruit_dance_283 = this.add.sprite(-65.8704, 605.1296, "coffeeshop", "DefineSprite_283/DefineSprite_283_0001");
		coffeeshop_fruit_dance_283.setOrigin(0, 0);
		coffeeshop_fruit_dance_283.visible = false;

		// coffeeshop_286
		const coffeeshop_286 = this.add.image(1083.7, 616.8, "coffeeshop", "DefineSprite_286");
		coffeeshop_286.setOrigin(0, 0);

		// coffeeshop_288
		const coffeeshop_288 = this.add.image(-125.3919, 23.0287, "coffeeshop", "DefineSprite_288");
		coffeeshop_288.setOrigin(0, 0);
		coffeeshop_288.scaleX = 0.4459;
		coffeeshop_288.scaleY = 0.4451;

		// coffeeshop_288_2
		const coffeeshop_288_2 = this.add.image(1564.332, 21.3822, "coffeeshop", "DefineSprite_288");
		coffeeshop_288_2.setOrigin(0, 0);
		coffeeshop_288_2.scaleX = -0.4459;
		coffeeshop_288_2.scaleY = 0.4451;

		// coffeeshop_290
		const coffeeshop_290 = this.add.image(1369.114, 663.8173, "coffeeshop", "DefineSprite_290");
		coffeeshop_290.setOrigin(0, 0);

		// coffeeshop_292
		const coffeeshop_292 = this.add.image(-151.0235, -7.9428, "coffeeshop", "DefineSprite_292");
		coffeeshop_292.setOrigin(0, 0);

		// coffeeshop_town
		const coffeeshop_town = this.add.image(626.2999, 256.9001, "coffeeshop", "DefineSprite_295");
		coffeeshop_town.setOrigin(0, 0);
		coffeeshop_town.scaleX = 0.3591;
		coffeeshop_town.scaleY = 0.3009;
		coffeeshop_town.visible = false;

		// coffeeshop_book
		const coffeeshop_book = this.add.image(1232.0991, 182.8998, "coffeeshop", "DefineSprite_297");
		coffeeshop_book.setOrigin(0, 0);
		coffeeshop_book.scaleX = 0.3021;
		coffeeshop_book.visible = false;

		// coffeeshop_beans
		const coffeeshop_beans = this.add.image(1296.3482, 614.8999, "coffeeshop", "DefineSprite_295");
		coffeeshop_beans.setOrigin(0, 0);
		coffeeshop_beans.scaleX = 0.4929;
		coffeeshop_beans.scaleY = 1.0025;
		coffeeshop_beans.visible = false;

		// coffeeshop_smoothie_game
		const coffeeshop_smoothie_game = this.add.image(124, 636.5, "coffeeshop", "DefineSprite_298");
		coffeeshop_smoothie_game.setOrigin(0, 0);
		coffeeshop_smoothie_game.visible = false;

		// coffeeshop_block
		const coffeeshop_block = this.add.image(-88, -64, "coffeeshop", "DefineSprite_301");
		coffeeshop_block.setOrigin(0, 0);
		coffeeshop_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "coffeeshop_bean_btn_down_over_animation",
			"phaserAnimationKey": "coffeeshop_bean_btn_down_over_animation_play",
			"textureKey": "coffeeshop",
			"framePrefix": "DefineSprite_214/DefineSprite_214_",
			"frames": Array.from({ length: 35 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "coffeeshop_fruit_dance_283_animation",
			"phaserAnimationKey": "coffeeshop_fruit_dance_283_animation_play",
			"textureKey": "coffeeshop",
			"framePrefix": "DefineSprite_283/DefineSprite_283_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "coffeeshop_fruit_dance_283_animation_2",
			"phaserAnimationKey": "coffeeshop_fruit_dance_283_animation_2_play",
			"textureKey": "coffeeshop",
			"framePrefix": "DefineSprite_283/DefineSprite_283_",
			"frames": Array.from({ length: 59 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		coffeeshop_fruit_dance_275.visible = true;
		coffeeshop_fruit_dance_283.visible = false;
		// Creating animations ends here

		// coffee_shop_walking_trigger_png_1
		const coffee_shop_walking_trigger_png_1 = this.physics.add.sprite(678, 415, "coffeeshop_walking_trigger");
		coffee_shop_walking_trigger_png_1.alpha = 0.001;
		coffee_shop_walking_trigger_png_1.alphaTopLeft = 0.001;
		coffee_shop_walking_trigger_png_1.alphaTopRight = 0.001;
		coffee_shop_walking_trigger_png_1.alphaBottomLeft = 0.001;
		coffee_shop_walking_trigger_png_1.alphaBottomRight = 0.001;
		coffee_shop_walking_trigger_png_1.body.setSize(1612, 973, false);

		// coffee_shop_cpt_trigger_png
		const coffee_shop_cpt_trigger_png = this.physics.add.sprite(1302, 425, "coffeeshop", "Trigger_coffee_shop_cpt_trigger");
		coffee_shop_cpt_trigger_png.scaleX = 1.0564886487082594;
		coffee_shop_cpt_trigger_png.scaleY = 0.8470186735817627;
		coffee_shop_cpt_trigger_png.alpha = 0;
		coffee_shop_cpt_trigger_png.alphaTopLeft = 0;
		coffee_shop_cpt_trigger_png.alphaTopRight = 0;
		coffee_shop_cpt_trigger_png.alphaBottomLeft = 0;
		coffee_shop_cpt_trigger_png.alphaBottomRight = 0;
		coffee_shop_cpt_trigger_png.body.setSize(186, 384, false);

		// coffee_shop_town_trigger_png
		const coffee_shop_town_trigger_png = this.physics.add.sprite(709, 223, "coffeeshop", "Trigger_coffee_shop_town_trigger");
		coffee_shop_town_trigger_png.scaleX = 1.272657333207253;
		coffee_shop_town_trigger_png.scaleY = 1.5652063556919114;
		coffee_shop_town_trigger_png.angle = 90;
		coffee_shop_town_trigger_png.alpha = 0.001;
		coffee_shop_town_trigger_png.alphaTopLeft = 0.001;
		coffee_shop_town_trigger_png.alphaTopRight = 0.001;
		coffee_shop_town_trigger_png.alphaBottomLeft = 0.001;
		coffee_shop_town_trigger_png.alphaBottomRight = 0.001;
		coffee_shop_town_trigger_png.body.setSize(172, 96, false);

		this.collisionMap = this.createCollisionMap(this, 678, 415, "coffeeshop_walking_trigger", null);

		// coffeeshop_beans_game_trigger
		const coffeeshop_beans_game_trigger = this.add.rectangle(1414.4, 774.8, 236.1, 319.8);
		coffeeshop_beans_game_trigger.alpha = 0.001;
		coffeeshop_beans_game_trigger.isFilled = true;
		this.physics.add.existing(coffeeshop_beans_game_trigger);

		// coffeeshop_smoothie_game_trigger
		const coffeeshop_smoothie_game_trigger = this.add.rectangle(136, 650, 24, 27);
		coffeeshop_smoothie_game_trigger.alpha = 0.001;
		coffeeshop_smoothie_game_trigger.isFilled = true;
		this.physics.add.existing(coffeeshop_smoothie_game_trigger);

		// Setting triggers starts here
		this.triggers.push([coffee_shop_walking_trigger_png_1, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([coffee_shop_cpt_trigger_png, () => {
			onJoinRoomTrigger(SCENE_BOOK_ROOM);
		}]);

		this.triggers.push([coffee_shop_town_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN);
		}]);
		this.triggers.push([coffeeshop_beans_game_trigger, () => {
			onGamePromptTrigger(this, "coffeeshop_beans_game_trigger", "Would you like to play Bean Counters?", SCENE_GAME_BEAN_COUNTERS);
		}]);

		this.triggers.push([coffeeshop_smoothie_game_trigger, () => {
			onGameTrigger(this, "coffeeshop_smoothie_game_trigger");
		}]);
		// Setting triggers ends here

		// TODO: book_mc doesn't go anywhere yet

		// Setting all interactives sprites starts here
		coffeeshop_stair_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshop_door_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshop_cash_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshop_smoothie_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshop_bean_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshop_cash2_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, coffeeshop_smoothie_btn, "smoothie_hint", 261.8, 652.6);
		addHint(this, coffeeshop_bean_btn, "beans_hint", 1360.2, 584.2);

		coffeeshop_stair_btn.on("pointerover", () => {
			coffeeshop_stair_btn_down_over.visible = true;
			this.audioManager.play("coffeeshop_sfx_LightOn");
		});

		coffeeshop_stair_btn.on("pointerout", () => {
			coffeeshop_stair_btn_down_over.visible = false;
			this.audioManager.play("coffeeshop_sfx_LightOff");
		});

		coffeeshop_door_btn.on("pointerover", () => {
			coffeeshop_door_btn_up.visible = false;
			coffeeshop_door_btn_up_2.visible = false;
			coffeeshop_door_btn_down_over.visible = true;
			this.audioManager.play("coffeeshop_sfx_DoorOpen");
		});

		coffeeshop_door_btn.on("pointerout", () => {
			coffeeshop_door_btn_up.visible = true;
			coffeeshop_door_btn_up_2.visible = true;
			coffeeshop_door_btn_down_over.visible = false;
			this.audioManager.play("coffeeshop_sfx_DoorClose");
		});

		coffeeshop_smoothie_btn.on("pointerover", () => {
			coffeeshop_smoothie_btn_down_over.visible = true;
			coffeeshop_fruit_dance.setFrame("DefineSprite_284/DefineSprite_284_0002");
			coffeeshop_fruit_dance_275.visible = false;
			coffeeshop_fruit_dance_283.visible = true;
			coffeeshop_fruit_dance_283.chain();
			coffeeshop_fruit_dance_283.play("coffeeshop_fruit_dance_283_animation_play");
			coffeeshop_fruit_dance_283.chain("coffeeshop_fruit_dance_283_animation_2_play");
			this.audioManager.play("coffeeshop_sound_281");
		});

		coffeeshop_smoothie_btn.on("pointerout", () => {
			coffeeshop_smoothie_btn_down_over.visible = false;
			coffeeshop_fruit_dance.setFrame("DefineSprite_284/DefineSprite_284_0001");
			coffeeshop_fruit_dance_275.visible = true;
			coffeeshop_fruit_dance_283.visible = false;
			coffeeshop_fruit_dance_283.chain();
			coffeeshop_fruit_dance_283.stop();
			this.audioManager.stop("coffeeshop_sound_281");
		});

		coffeeshop_bean_btn.on("pointerover", () => {
			coffeeshop_bean_btn_up.visible = false;
			coffeeshop_bean_btn_down_over.visible = true;
			coffeeshop_bean_btn_down_over.play("coffeeshop_bean_btn_down_over_animation_play");
			this.audioManager.play("coffeeshop_sound_204");
			// TODO: showBeansHint()
		});

		coffeeshop_bean_btn.on("pointerout", () => {
			coffeeshop_bean_btn_up.visible = true;
			coffeeshop_bean_btn_down_over.visible = false;
			coffeeshop_bean_btn_down_over.stop();
			this.audioManager.stop("coffeeshop_sound_204");
			// TODO: hideBeansHint()
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
