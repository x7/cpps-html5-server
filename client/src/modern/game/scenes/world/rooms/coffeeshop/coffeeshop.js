import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_BOOK_ROOM, SCENE_GAME_BEAN_COUNTERS, SCENE_GAME_SMOOTHIE_SMASH, SCENE_ROOM_COFFEE_SHOP, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { COFFEE_SHOP_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "coffeeshop",
			paths: ["assets/world/rooms/coffeeshop/coffeeshop.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "coffeeshop-hit-triggers",
			paths: ["assets/world/rooms/coffeeshop/coffeeshop-hit-triggers.json"]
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

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": COFFEE_SHOP_ROOM_MUSIC,
			"paths": ["assets/world/rooms/coffeeshop/coffeeshop_music.mp3"]
		});
	}

	createContent() {
		// coffeeshopBackground25
		const coffeeshopBackground25 = this.add.image(-141.4, -40.3, "coffeeshop", "DefineSprite_25");
		coffeeshopBackground25.setOrigin(0, 0);

		// coffeeshopStair
		const coffeeshopStair = this.add.image(1195.665, 41.6047, "coffeeshop", "coffeeshop_stair_idle_0001");
		coffeeshopStair.setOrigin(0, 0);
		coffeeshopStair.scaleX = 0.445;
		coffeeshopStair.scaleY = 0.445;

		// coffeeshopStairBtn
		const coffeeshopStairBtn = this.add.image(1222.0976, 215.5521, "coffeeshop", "Shape_28");
		coffeeshopStairBtn.setOrigin(0, 0);
		coffeeshopStairBtn.alpha = 0.001;

		// coffeeshopStairBtnDownOver
		const coffeeshopStairBtnDownOver = this.add.image(1223.7885, 263.2553, "coffeeshop", "Shape_27");
		coffeeshopStairBtnDownOver.setOrigin(0, 0);
		coffeeshopStairBtnDownOver.visible = false;

		// coffeeshopDoorBtn
		const coffeeshopDoorBtn = this.add.image(642.4365, 99.7985, "coffeeshop", "Shape_42");
		coffeeshopDoorBtn.setOrigin(0, 0);
		coffeeshopDoorBtn.alpha = 0.001;

		// coffeeshopDoorBtnUp
		const coffeeshopDoorBtnUp = this.add.image(642.2585, 99.7985, "coffeeshop", "Shape_39");
		coffeeshopDoorBtnUp.setOrigin(0, 0);

		// coffeeshopDoorBtnUp2
		const coffeeshopDoorBtnUp2 = this.add.image(635.2276, 190.7549, "coffeeshop", "DefineSprite_41");
		coffeeshopDoorBtnUp2.setOrigin(0, 0);

		// coffeeshopDoorBtnDownOver
		const coffeeshopDoorBtnDownOver = this.add.image(642.4365, 99.7985, "coffeeshop", "Shape_42");
		coffeeshopDoorBtnDownOver.setOrigin(0, 0);
		coffeeshopDoorBtnDownOver.visible = false;

		// coffeeshopBackground45
		const coffeeshopBackground45 = this.add.image(291.8875, 45.9875, "coffeeshop", "DefineSprite_45");
		coffeeshopBackground45.setOrigin(0, 0);

		// coffeeshopBackground47
		const coffeeshopBackground47 = this.add.image(332.7985, -1.9015, "coffeeshop", "DefineSprite_47");
		coffeeshopBackground47.setOrigin(0, 0);

		// coffeeshopBackground472
		const coffeeshopBackground472 = this.add.image(475.0985, -2.1015, "coffeeshop", "DefineSprite_47");
		coffeeshopBackground472.setOrigin(0, 0);

		// coffeeshopBackground49
		const coffeeshopBackground49 = this.add.image(774.51, -34.7084, "coffeeshop", "DefineSprite_49");
		coffeeshopBackground49.setOrigin(0, 0);

		// coffeeshopBackground51
		const coffeeshopBackground51 = this.add.image(818.2195, 19.6195, "coffeeshop", "DefineSprite_51");
		coffeeshopBackground51.setOrigin(0, 0);

		// coffeeshopBackground53
		const coffeeshopBackground53 = this.add.image(836.5258, -3.8742, "coffeeshop", "DefineSprite_53");
		coffeeshopBackground53.setOrigin(0, 0);

		// coffeeshopBackground55
		const coffeeshopBackground55 = this.add.image(857.9875, -31.5125, "coffeeshop", "DefineSprite_55");
		coffeeshopBackground55.setOrigin(0, 0);

		// coffeeshopBackground57
		const coffeeshopBackground57 = this.add.image(84.0985, 49.7985, "coffeeshop", "DefineSprite_57");
		coffeeshopBackground57.setOrigin(0, 0);

		// coffeeshopBackground59
		const coffeeshopBackground59 = this.add.image(939.9048, 265.8737, "coffeeshop", "DefineSprite_59");
		coffeeshopBackground59.setOrigin(0, 0);

		// coffeeshopBackground61
		const coffeeshopBackground61 = this.add.image(853.3, 254.1985, "coffeeshop", "DefineSprite_61");
		coffeeshopBackground61.setOrigin(0, 0);

		// coffeeshopBackground63
		const coffeeshopBackground63 = this.add.image(937.7985, 174.0985, "coffeeshop", "DefineSprite_63");
		coffeeshopBackground63.setOrigin(0, 0);

		// coffeeshopBackground65
		const coffeeshopBackground65 = this.add.image(987.265, 167.921, "coffeeshop", "DefineSprite_65");
		coffeeshopBackground65.setOrigin(0, 0);

		// coffeeshopBackground67
		const coffeeshopBackground67 = this.add.image(245.9985, 132.7985, "coffeeshop", "DefineSprite_67");
		coffeeshopBackground67.setOrigin(0, 0);

		// coffeeshopBackground69
		const coffeeshopBackground69 = this.add.image(339.9875, 344.2875, "coffeeshop", "DefineSprite_69");
		coffeeshopBackground69.setOrigin(0, 0);

		// coffeeshopBackground71
		const coffeeshopBackground71 = this.add.image(459.165, 620.865, "coffeeshop", "DefineSprite_71");
		coffeeshopBackground71.setOrigin(0, 0);

		// coffeeshopBackground73
		const coffeeshopBackground73 = this.add.image(1407.4535, 327.2535, "coffeeshop", "DefineSprite_73");
		coffeeshopBackground73.setOrigin(0, 0);

		// coffeeshopBackground75
		const coffeeshopBackground75 = this.add.image(356.335, 559.3394, "coffeeshop", "DefineSprite_75");
		coffeeshopBackground75.setOrigin(0, 0);
		coffeeshopBackground75.scaleX = 0.4546;
		coffeeshopBackground75.scaleY = 0.4537;

		// coffeeshopBackground77
		const coffeeshopBackground77 = this.add.image(1045.0985, 267.965, "coffeeshop", "DefineSprite_77");
		coffeeshopBackground77.setOrigin(0, 0);

		// coffeeshopBackground79
		const coffeeshopBackground79 = this.add.image(1069.2985, 294.365, "coffeeshop", "DefineSprite_79");
		coffeeshopBackground79.setOrigin(0, 0);

		// coffeeshopBackground81
		const coffeeshopBackground81 = this.add.image(1096.4985, 320.665, "coffeeshop", "DefineSprite_81");
		coffeeshopBackground81.setOrigin(0, 0);

		// coffeeshopBackground83
		const coffeeshopBackground83 = this.add.image(119.3894, 244.9098, "coffeeshop", "DefineSprite_83");
		coffeeshopBackground83.setOrigin(0, 0);

		// coffeeshop88
		const coffeeshop88 = this.add.image(783.465, 261.6479, "coffeeshop", "DefineSprite_88");
		coffeeshop88.setOrigin(0, 0);
		coffeeshop88.setDepth(183392);

		// coffeeshop90
		const coffeeshop90 = this.add.image(806.973, 228.9871, "coffeeshop", "DefineSprite_90");
		coffeeshop90.setOrigin(0, 0);
		coffeeshop90.setDepth(183392);

		// coffeeshop92
		const coffeeshop92 = this.add.image(792.647, 268.1079, "coffeeshop", "DefineSprite_92");
		coffeeshop92.setOrigin(0, 0);
		coffeeshop92.setDepth(183392);

		// coffeeshop922
		const coffeeshop922 = this.add.image(812.6717, 279.1437, "coffeeshop", "DefineSprite_92");
		coffeeshop922.setOrigin(0, 0);
		coffeeshop922.setDepth(183392);

		// coffeeshop923
		const coffeeshop923 = this.add.image(812.6717, 304.1522, "coffeeshop", "DefineSprite_92");
		coffeeshop923.setOrigin(0, 0);
		coffeeshop923.setDepth(183392);

		// coffeeshop94
		const coffeeshop94 = this.add.image(849.4133, 325.4634, "coffeeshop", "DefineSprite_94");
		coffeeshop94.setOrigin(0, 0);
		coffeeshop94.setDepth(183392);

		// coffeeshop96
		const coffeeshop96 = this.add.image(834.3071, 332.2317, "coffeeshop", "DefineSprite_96");
		coffeeshop96.setOrigin(0, 0);
		coffeeshop96.setDepth(183392);

		// coffeeshop108
		const coffeeshop108 = this.add.sprite(844.5841, 365.8824, "coffeeshop", "DefineSprite_108/DefineSprite_108_0001");
		coffeeshop108.setOrigin(0, 0);
		coffeeshop108.setDepth(221424);

		// coffeeshopCashBtn
		const coffeeshopCashBtn = this.add.image(855.5452, 417.8656, "coffeeshop", "Shape_100");
		coffeeshopCashBtn.setOrigin(0, 0);
		coffeeshopCashBtn.alpha = 0.001;
		coffeeshopCashBtn.setDepth(221424);

		// coffeeshop110
		const coffeeshop110 = this.add.image(319.1985, 199.1985, "coffeeshop", "DefineSprite_110");
		coffeeshop110.setOrigin(0, 0);
		coffeeshop110.setDepth(100160);

		// coffeeshop112
		const coffeeshop112 = this.add.image(168.3555, 363.0271, "coffeeshop", "DefineSprite_112");
		coffeeshop112.setOrigin(0, 0);
		coffeeshop112.setDepth(197084);

		// coffeeshop114
		const coffeeshop114 = this.add.image(184.6985, 409.132, "coffeeshop", "DefineSprite_114");
		coffeeshop114.setOrigin(0, 0);
		coffeeshop114.setDepth(218092);

		// coffeeshop122
		const coffeeshop122 = this.add.image(373.2, 326.7602, "coffeeshop", "DefineSprite_122");
		coffeeshop122.setOrigin(0, 0);
		coffeeshop122.setDepth(197186);

		// coffeeshop124
		const coffeeshop124 = this.add.image(99.6474, 486.8873, "coffeeshop", "DefineSprite_124");
		coffeeshop124.setOrigin(0, 0);
		coffeeshop124.setDepth(253089);

		// coffeeshop126
		const coffeeshop126 = this.add.image(636.6425, 716.2015, "coffeeshop", "DefineSprite_126");
		coffeeshop126.setOrigin(0, 0);
		coffeeshop126.setDepth(343319);

		// coffeeshop128
		const coffeeshop128 = this.add.image(625.1425, 655.6816, "coffeeshop", "DefineSprite_128");
		coffeeshop128.setOrigin(0, 0);
		coffeeshop128.setDepth(344313);

		// coffeeshop130
		const coffeeshop130 = this.add.image(639.165, 739.1203, "coffeeshop", "DefineSprite_130");
		coffeeshop130.setOrigin(0, 0);
		coffeeshop130.setDepth(379320);

		// coffeeshop132
		const coffeeshop132 = this.add.image(828.1425, 721.8013, "coffeeshop", "DefineSprite_132");
		coffeeshop132.setOrigin(0, 0);
		coffeeshop132.setDepth(382414);

		// coffeeshop134
		const coffeeshop134 = this.add.image(849.8581, 698.7507, "coffeeshop", "DefineSprite_134");
		coffeeshop134.setOrigin(0, 0);
		coffeeshop134.setDepth(382414);

		// coffeeshop136
		const coffeeshop136 = this.add.image(869.1708, 662.4393, "coffeeshop", "DefineSprite_136");
		coffeeshop136.setOrigin(0, 0);
		coffeeshop136.setDepth(382414);

		// coffeeshop138
		const coffeeshop138 = this.add.image(863.7254, 754.376, "coffeeshop", "DefineSprite_138");
		coffeeshop138.setOrigin(0, 0);
		coffeeshop138.scaleX = 0.6447;
		coffeeshop138.scaleY = 0.6462;
		coffeeshop138.angle = -120.0009;
		coffeeshop138.setDepth(382414);

		// coffeeshop1382
		const coffeeshop1382 = this.add.image(926.9624, 790.4447, "coffeeshop", "DefineSprite_138");
		coffeeshop1382.setOrigin(0, 0);
		coffeeshop1382.scaleX = 0.6447;
		coffeeshop1382.scaleY = -0.6461;
		coffeeshop1382.angle = -89.9973;
		coffeeshop1382.setDepth(382414);

		// coffeeshop1383
		const coffeeshop1383 = this.add.image(930.2847, 803.7701, "coffeeshop", "DefineSprite_138");
		coffeeshop1383.setOrigin(0, 0);
		coffeeshop1383.scaleX = 0.6447;
		coffeeshop1383.scaleY = -0.6462;
		coffeeshop1383.angle = -59.9991;
		coffeeshop1383.setDepth(382414);

		// coffeeshop141
		const coffeeshop141 = this.add.image(368.8356, 752.6648, "coffeeshop", "DefineSprite_141");
		coffeeshop141.setOrigin(0, 0);
		coffeeshop141.setDepth(386188);

		// coffeeshop1412
		const coffeeshop1412 = this.add.image(390.1356, 640.5648, "coffeeshop", "DefineSprite_141");
		coffeeshop1412.setOrigin(0, 0);
		coffeeshop1412.setDepth(330198);

		// coffeeshop143
		const coffeeshop143 = this.add.image(1004.62, 646.4622, "coffeeshop", "DefineSprite_143");
		coffeeshop143.setOrigin(0, 0);
		coffeeshop143.setDepth(329503);

		// coffeeshop145
		const coffeeshop145 = this.add.image(1168.7481, 670.3814, "coffeeshop", "DefineSprite_145");
		coffeeshop145.setOrigin(0, 0);
		coffeeshop145.setDepth(347600);

		// coffeeshop147
		const coffeeshop147 = this.add.image(161.883, 512.896, "coffeeshop", "DefineSprite_147");
		coffeeshop147.setOrigin(0, 0);
		coffeeshop147.setDepth(271024);

		// coffeeshop149
		const coffeeshop149 = this.add.image(-74.3071, 539.1456, "coffeeshop", "DefineSprite_149");
		coffeeshop149.setOrigin(0, 0);
		coffeeshop149.scaleX = 0.4468;
		coffeeshop149.scaleY = 0.4477;
		coffeeshop149.angle = -4.7274;
		coffeeshop149.setDepth(271024);

		// coffeeshop151
		const coffeeshop151 = this.add.image(-1.1251, 546.8741, "coffeeshop", "DefineSprite_151");
		coffeeshop151.setOrigin(0, 0);
		coffeeshop151.scaleX = 0.5683;
		coffeeshop151.scaleY = 0.5656;
		coffeeshop151.angle = -37.9653;
		coffeeshop151.setDepth(271024);

		// coffeeshop153
		const coffeeshop153 = this.add.image(-28.2176, 436.3129, "coffeeshop", "DefineSprite_153");
		coffeeshop153.setOrigin(0, 0);
		coffeeshop153.setDepth(271024);

		// coffeeshop155
		const coffeeshop155 = this.add.image(64.8861, 422.7188, "coffeeshop", "DefineSprite_155");
		coffeeshop155.setOrigin(0, 0);
		coffeeshop155.setDepth(271024);

		// coffeeshop157
		const coffeeshop157 = this.add.image(97.3209, 448.2817, "coffeeshop", "DefineSprite_157");
		coffeeshop157.setOrigin(0, 0);
		coffeeshop157.setDepth(271024);

		// coffeeshop159
		const coffeeshop159 = this.add.image(28.1629, 464.7924, "coffeeshop", "DefineSprite_159");
		coffeeshop159.setOrigin(0, 0);
		coffeeshop159.setDepth(271024);

		// coffeeshop161
		const coffeeshop161 = this.add.image(81.6954, 428.659, "coffeeshop", "DefineSprite_161");
		coffeeshop161.setOrigin(0, 0);
		coffeeshop161.setDepth(271024);

		// coffeeshop163
		const coffeeshop163 = this.add.image(86.9463, 483.1261, "coffeeshop", "DefineSprite_163");
		coffeeshop163.setOrigin(0, 0);
		coffeeshop163.setDepth(271024);

		// coffeeshop165
		const coffeeshop165 = this.add.image(74.798, 488.0655, "coffeeshop", "DefineSprite_165");
		coffeeshop165.setOrigin(0, 0);
		coffeeshop165.setDepth(271024);

		// coffeeshop752
		const coffeeshop752 = this.add.image(165.5721, 523.1424, "coffeeshop", "DefineSprite_75");
		coffeeshop752.setOrigin(0, 0);
		coffeeshop752.scaleX = 0.4466;
		coffeeshop752.scaleY = 0.4457;
		coffeeshop752.setDepth(271024);

		// coffeeshop169
		const coffeeshop169 = this.add.image(186.2241, 512.896, "coffeeshop", "DefineSprite_169");
		coffeeshop169.setOrigin(0, 0);
		coffeeshop169.setDepth(271024);

		// coffeeshop171
		const coffeeshop171 = this.add.image(177.5467, 510.1371, "coffeeshop", "DefineSprite_171");
		coffeeshop171.setOrigin(0, 0);
		coffeeshop171.setDepth(271024);

		// coffeeshop173
		const coffeeshop173 = this.add.image(150.1352, 506.3992, "coffeeshop", "DefineSprite_173");
		coffeeshop173.setOrigin(0, 0);
		coffeeshop173.setDepth(271024);

		// coffeeshop175
		const coffeeshop175 = this.add.image(278.0558, 534.9227, "coffeeshop", "DefineSprite_175");
		coffeeshop175.setOrigin(0, 0);
		coffeeshop175.scaleX = 0.5032;
		coffeeshop175.scaleY = 0.5026;
		coffeeshop175.angle = 59.9991;
		coffeeshop175.setDepth(271024);

		// coffeeshop177
		const coffeeshop177 = this.add.image(238.1552, 542.5864, "coffeeshop", "DefineSprite_177");
		coffeeshop177.setOrigin(0, 0);
		coffeeshop177.setDepth(271024);

		// coffeeshop1752
		const coffeeshop1752 = this.add.image(239.0542, 559.7013, "coffeeshop", "DefineSprite_175");
		coffeeshop1752.setOrigin(0, 0);
		coffeeshop1752.scaleX = 0.5143;
		coffeeshop1752.scaleY = 0.5137;
		coffeeshop1752.angle = 15.0021;
		coffeeshop1752.setDepth(271024);

		// coffeeshop1753
		const coffeeshop1753 = this.add.image(151.3897, 616.8316, "coffeeshop", "DefineSprite_175");
		coffeeshop1753.setOrigin(0, 0);
		coffeeshop1753.scaleX = 0.5176;
		coffeeshop1753.scaleY = 0.517;
		coffeeshop1753.angle = -30.0002;
		coffeeshop1753.setDepth(271024);

		// coffeeshop179
		const coffeeshop179 = this.add.image(-5.7455, 444.9458, "coffeeshop", "DefineSprite_179");
		coffeeshop179.setOrigin(0, 0);
		coffeeshop179.setDepth(271024);

		// coffeeshopSmoothieBtn
		const coffeeshopSmoothieBtn = this.add.image(-4.4473, 251.7223, "coffeeshop", "Shape_182");
		coffeeshopSmoothieBtn.setOrigin(0, 0);
		coffeeshopSmoothieBtn.alpha = 0.001;

		// coffeeshopSmoothieBtnDownOver
		const coffeeshopSmoothieBtnDownOver = this.add.image(-56.728, 383.7959, "coffeeshop", "Shape_181");
		coffeeshopSmoothieBtnDownOver.setOrigin(0, 0);
		coffeeshopSmoothieBtnDownOver.visible = false;

		// coffeeshopSmoothiestand184
		const coffeeshopSmoothiestand184 = this.add.image(-4.5597, 124.2766, "coffeeshop", "Shape_184");
		coffeeshopSmoothiestand184.setOrigin(0, 0);
		coffeeshopSmoothiestand184.setDepth(414055);

		// coffeeshopSmoothieSign
		const coffeeshopSmoothieSign = this.add.image(-38.0013, 240.4292, "coffeeshop", "coffeeshop_smoothie_sign_idle_0001");
		coffeeshopSmoothieSign.setOrigin(0, 0);
		coffeeshopSmoothieSign.scaleX = 0.445;
		coffeeshopSmoothieSign.scaleY = 0.445;
		coffeeshopSmoothieSign.setDepth(433071);

		// coffeeshopBeanBtn
		const coffeeshopBeanBtn = this.add.image(1316.9, 612.9, "coffeeshop", "Shape_215");
		coffeeshopBeanBtn.setOrigin(0, 0);
		coffeeshopBeanBtn.alpha = 0.001;
		coffeeshopBeanBtn.setDepth(383676);

		// coffeeshopBeanBtnUp
		const coffeeshopBeanBtnUp = this.add.image(1276.076, 638.776, "coffeeshop", "DefineSprite_203");
		coffeeshopBeanBtnUp.setOrigin(0, 0);
		coffeeshopBeanBtnUp.setDepth(383676);

		// coffeeshopBeanBtnDownOver
		const coffeeshopBeanBtnDownOver = this.add.sprite(1267.1241, 597.9761, "coffeeshop", "DefineSprite_214/DefineSprite_214_0001");
		coffeeshopBeanBtnDownOver.setOrigin(0, 0);
		coffeeshopBeanBtnDownOver.visible = false;
		coffeeshopBeanBtnDownOver.setDepth(383676);

		// coffeeshopSmoothieCounter239
		const coffeeshopSmoothieCounter239 = this.add.image(-39.4774, 609.7798, "coffeeshop", "DefineSprite_239");
		coffeeshopSmoothieCounter239.setOrigin(0, 0);
		coffeeshopSmoothieCounter239.setDepth(354130);

		// coffeeshopSmoothieCounter250
		const coffeeshopSmoothieCounter250 = this.add.sprite(217.6432, 517.7155, "coffeeshop", "DefineSprite_250/DefineSprite_250_0001");
		coffeeshopSmoothieCounter250.setOrigin(0, 0);
		coffeeshopSmoothieCounter250.setDepth(354130);

		// coffeeshopCash2Btn
		const coffeeshopCash2Btn = this.add.image(251.1511, 585.1763, "coffeeshop", "Shape_242");
		coffeeshopCash2Btn.setOrigin(0, 0);
		coffeeshopCash2Btn.alpha = 0.001;
		coffeeshopCash2Btn.setDepth(354130);

		// coffeeshopFruitDance
		const coffeeshopFruitDance = this.add.sprite(-65.9, 605.1, "coffeeshop", "DefineSprite_284/DefineSprite_284_0001");
		coffeeshopFruitDance.setOrigin(0, 0);
		coffeeshopFruitDance.visible = false;
		coffeeshopFruitDance.setDepth(392054);

		// coffeeshopFruitDance275
		const coffeeshopFruitDance275 = this.add.image(-64.4465, 606.5535, "coffeeshop", "DefineSprite_275");
		coffeeshopFruitDance275.setOrigin(0, 0);
		coffeeshopFruitDance275.setDepth(392054);

		// coffeeshopFruitDance283
		const coffeeshopFruitDance283 = this.add.sprite(-65.8704, 605.1296, "coffeeshop", "DefineSprite_283/DefineSprite_283_0001");
		coffeeshopFruitDance283.setOrigin(0, 0);
		coffeeshopFruitDance283.visible = false;
		coffeeshopFruitDance283.setDepth(392054);

		// coffeeshop286
		const coffeeshop286 = this.add.image(1083.7, 616.8, "coffeeshop", "DefineSprite_286");
		coffeeshop286.setOrigin(0, 0);
		coffeeshop286.setDepth(344603);

		// coffeeshop288
		const coffeeshop288 = this.add.image(-125.3919, 23.0287, "coffeeshop", "DefineSprite_288");
		coffeeshop288.setOrigin(0, 0);
		coffeeshop288.scaleX = 0.4459;
		coffeeshop288.scaleY = 0.4451;
		coffeeshop288.setDepth(451037);

		// coffeeshop2882
		const coffeeshop2882 = this.add.image(1564.332, 21.3822, "coffeeshop", "DefineSprite_288");
		coffeeshop2882.setOrigin(0, 0);
		coffeeshop2882.scaleX = -0.4459;
		coffeeshop2882.scaleY = 0.4451;
		coffeeshop2882.setDepth(451037);

		// coffeeshop290
		const coffeeshop290 = this.add.image(1369.114, 663.8173, "coffeeshop", "DefineSprite_290");
		coffeeshop290.setOrigin(0, 0);
		coffeeshop290.setDepth(451037);

		// coffeeshop292
		const coffeeshop292 = this.add.image(-151.0235, -7.9428, "coffeeshop", "DefineSprite_292");
		coffeeshop292.setOrigin(0, 0);
		coffeeshop292.setDepth(451037);

		// coffeeshopTown
		const coffeeshopTown = this.add.image(626.2999, 256.9001, "coffeeshop", "DefineSprite_295");
		coffeeshopTown.setOrigin(0, 0);
		coffeeshopTown.scaleX = 0.3591;
		coffeeshopTown.scaleY = 0.3009;
		coffeeshopTown.visible = false;
		coffeeshopTown.setDepth(451037);

		// coffeeshopBook
		const coffeeshopBook = this.add.image(1232.0991, 182.8998, "coffeeshop", "DefineSprite_297");
		coffeeshopBook.setOrigin(0, 0);
		coffeeshopBook.scaleX = 0.3021;
		coffeeshopBook.visible = false;
		coffeeshopBook.setDepth(451037);

		// coffeeshopBeans
		const coffeeshopBeans = this.add.image(1296.3482, 614.8999, "coffeeshop", "DefineSprite_295");
		coffeeshopBeans.setOrigin(0, 0);
		coffeeshopBeans.scaleX = 0.4929;
		coffeeshopBeans.scaleY = 1.0025;
		coffeeshopBeans.visible = false;
		coffeeshopBeans.setDepth(451037);

		// coffeeshopSmoothieGame
		const coffeeshopSmoothieGame = this.add.image(124, 636.5, "coffeeshop", "DefineSprite_298");
		coffeeshopSmoothieGame.setOrigin(0, 0);
		coffeeshopSmoothieGame.visible = false;
		coffeeshopSmoothieGame.setDepth(451037);

		// coffeeshopBlock
		const coffeeshopBlock = this.add.image(-88, -64, "coffeeshop", "DefineSprite_301");
		coffeeshopBlock.setOrigin(0, 0);
		coffeeshopBlock.visible = false;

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

		coffeeshopFruitDance275.visible = true;
		coffeeshopFruitDance283.visible = false;
		// Creating animations ends here

		// coffeeShopWalkingTriggerPng1
		const coffeeShopWalkingTriggerPng1 = this.physics.add.sprite(760, 480, "coffeeshop_walking_trigger");
		coffeeShopWalkingTriggerPng1.alpha = 0.001;
		coffeeShopWalkingTriggerPng1.alphaTopLeft = 0.001;
		coffeeShopWalkingTriggerPng1.alphaTopRight = 0.001;
		coffeeShopWalkingTriggerPng1.alphaBottomLeft = 0.001;
		coffeeShopWalkingTriggerPng1.alphaBottomRight = 0.001;

		// coffeeShopCptTriggerPng
		const coffeeShopCptTriggerPng = this.add.image(1295, 375, "coffeeshop-hit-triggers", "coffeeShopCptTriggerPng");
		coffeeShopCptTriggerPng.visible = false;

		// coffeeShopTownTriggerPng
		const coffeeShopTownTriggerPng = this.add.image(713, 305, "coffeeshop-hit-triggers", "coffeeShopTownTriggerPng");
		coffeeShopTownTriggerPng.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "coffeeshop_walking_trigger", null);

		// coffeeshopBeansGameTrigger
		const coffeeshopBeansGameTrigger = this.add.image(1415, 775, "coffeeshop-hit-triggers", "coffeeshopBeansGameTrigger");
		coffeeshopBeansGameTrigger.visible = false;

		// coffeeshopSmoothieGameTrigger
		const coffeeshopSmoothieGameTrigger = this.add.image(136, 650, "coffeeshop-hit-triggers", "coffeeshopSmoothieGameTrigger");
		coffeeshopSmoothieGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([coffeeShopWalkingTriggerPng1, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([coffeeShopCptTriggerPng, () => {
			onJoinRoomTrigger(SCENE_BOOK_ROOM, 1250, 490);
		}]);

		this.triggers.push([coffeeShopTownTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN, 580, 520);
		}]);
		this.triggers.push([coffeeshopBeansGameTrigger, () => {
			onGamePromptTrigger(this, "coffeeshop_beans_game_trigger", "Would you like to play Bean Counters?", SCENE_GAME_BEAN_COUNTERS);
		}]);

		this.triggers.push([coffeeshopSmoothieGameTrigger, () => {
			onGamePromptTrigger(this, "coffeeshop_smoothie_game_trigger", "Would you like to play Smoothie Smash?", SCENE_GAME_SMOOTHIE_SMASH);
		}]);
		// Setting triggers ends here

		// TODO: book_mc doesn't go anywhere yet

		// Setting all interactives sprites starts here
		coffeeshopStairBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshopDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshopCashBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshopSmoothieBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshopBeanBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeshopCash2Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, coffeeshopSmoothieBtn, "smoothie_hint", 261.8, 652.6);
		addHint(this, coffeeshopBeanBtn, "beans_hint", 1360.2, 584.2);

		coffeeshopStairBtn.on("pointerover", () => {
			coffeeshopStairBtnDownOver.visible = true;
			this.audioManager.play("coffeeshop_sfx_LightOn");
		});

		coffeeshopStairBtn.on("pointerout", () => {
			coffeeshopStairBtnDownOver.visible = false;
			this.audioManager.play("coffeeshop_sfx_LightOff");
		});

		coffeeshopDoorBtn.on("pointerover", () => {
			coffeeshopDoorBtnUp.visible = false;
			coffeeshopDoorBtnUp2.visible = false;
			coffeeshopDoorBtnDownOver.visible = true;
			this.audioManager.play("coffeeshop_sfx_DoorOpen");
		});

		coffeeshopDoorBtn.on("pointerout", () => {
			coffeeshopDoorBtnUp.visible = true;
			coffeeshopDoorBtnUp2.visible = true;
			coffeeshopDoorBtnDownOver.visible = false;
			this.audioManager.play("coffeeshop_sfx_DoorClose");
		});

		coffeeshopSmoothieBtn.on("pointerover", () => {
			coffeeshopSmoothieBtnDownOver.visible = true;
			coffeeshopFruitDance.setFrame("DefineSprite_284/DefineSprite_284_0002");
			coffeeshopFruitDance275.visible = false;
			coffeeshopFruitDance283.visible = true;
			coffeeshopFruitDance283.chain();
			coffeeshopFruitDance283.play("coffeeshop_fruit_dance_283_animation_play");
			coffeeshopFruitDance283.chain("coffeeshop_fruit_dance_283_animation_2_play");
			this.audioManager.play("coffeeshop_sound_281");
		});

		coffeeshopSmoothieBtn.on("pointerout", () => {
			coffeeshopSmoothieBtnDownOver.visible = false;
			coffeeshopFruitDance.setFrame("DefineSprite_284/DefineSprite_284_0001");
			coffeeshopFruitDance275.visible = true;
			coffeeshopFruitDance283.visible = false;
			coffeeshopFruitDance283.chain();
			coffeeshopFruitDance283.stop();
			this.audioManager.stop("coffeeshop_sound_281");
		});

		coffeeshopBeanBtn.on("pointerover", () => {
			coffeeshopBeanBtnUp.visible = false;
			coffeeshopBeanBtnDownOver.visible = true;
			coffeeshopBeanBtnDownOver.play("coffeeshop_bean_btn_down_over_animation_play");
			this.audioManager.play("coffeeshop_sound_204");
			// TODO: showBeansHint()
		});

		coffeeshopBeanBtn.on("pointerout", () => {
			coffeeshopBeanBtnUp.visible = true;
			coffeeshopBeanBtnDownOver.visible = false;
			coffeeshopBeanBtnDownOver.stop();
			this.audioManager.stop("coffeeshop_sound_204");
			// TODO: hideBeansHint()
		});
		coffeeshopStairBtn.on("pointerup", () => {
			walkToPoint(this, 1310, 510);
		});

		coffeeshopSmoothieBtn.on("pointerup", () => {
			walkToPoint(this, 136, 650);
		});

		coffeeshopDoorBtn.on("pointerup", () => {
			walkToPoint(this, 710, 300);
		});

		coffeeshopBeanBtn.on("pointerup", () => {
			walkToPoint(this, 1380, 650);
		});
		// All interactive events end here

		this.audioManager.play(COFFEE_SHOP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
