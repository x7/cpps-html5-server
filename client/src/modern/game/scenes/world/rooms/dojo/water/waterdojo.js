import { createAnimation } from "../../../../../../../shared/animations/animations";
import { addHint } from "../../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../../RoomScene";
import { createCollisionMap } from "../../roomSceneHelper.js";
import { SCENE_CLOSEUP_WATER_INSTRUCTIONS, SCENE_CLOSEUP_WATER_LEGEND, SCENE_GAME_WATER_SENSEI, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_WATER_DOJO } from "../../../../sceneNames";
import { onJoinRoomTrigger } from "../../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../../triggers/walkingTrigger";
import { DOJO_WATER_ROOM_MUSIC } from "../../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../../triggers/gameTrigger";
import { sendGetNinjaPacket } from "../../../../../../network/packets/world/waddlePacket";
import { walkToPoint } from "../../../walkHelper";
import { onWaterWaddle, setupWaterMats } from "./waterdojoHelper.js";
import { WATER_BOTTOM_LEFT_MAT, WATER_BOTTOM_RIGHT_MAT, WATER_TOP_LEFT_MAT, WATER_TOP_RIGHT_MAT } from "../../../../../../../shared/game/scenes/waddle/waddleIds.js";

const WATER_BALL_STYLE = {
	texture: "waterdojo",
	shadow: "waterball/waterballShadow",
	ball: "waterball/waterball0001",
	flyAnimation: "waterdojo_waterball_play",
	flyOrigin: { x: 0.515, y: 0.576 },
	landAnimation: "waterdojo_waterball_splash_play",
	landOrigin: { x: 0.477, y: 0.447 }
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
			type: ASSET_TYPES.MULTIATLAS,
			name: "waterdojo",
			paths: ["assets/world/rooms/dojo/waterdojo/waterdojo.json"]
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
		// waterdojoBackground28
		const waterdojoBackground28 = this.add.image(-20, -20, "waterdojo", "DefineSprite_28");
		waterdojoBackground28.setOrigin(0, 0);

		// waterdojoBackground32
		const waterdojoBackground32 = this.add.sprite(218.5, 135.1, "waterdojo", "DefineSprite_32/DefineSprite_32_0001");
		waterdojoBackground32.setOrigin(0, 0);

		// waterdojoBackground36
		const waterdojoBackground36 = this.add.sprite(367.4, 422.8, "waterdojo", "DefineSprite_36/DefineSprite_36_0001");
		waterdojoBackground36.setOrigin(0, 0);

		// waterdojoBackground362
		const waterdojoBackground362 = this.add.sprite(1172.4, 422.8, "waterdojo", "DefineSprite_36/DefineSprite_36_0001");
		waterdojoBackground362.setOrigin(0, 0);
		waterdojoBackground362.scaleX = 1.0088;
		waterdojoBackground362.scaleY = -1.0029;
		waterdojoBackground362.angle = 180;

		// waterdojoBackground48
		const waterdojoBackground48 = this.add.sprite(580.2, 123.6, "waterdojo", "waterdojo_background_48_idle_0001");
		waterdojoBackground48.setOrigin(0, 0);

		// waterdojoSenseiBtnDownOver
		const waterdojoSenseiBtnDownOver = this.add.image(633.2, 54.7, "waterdojo", "Shape_55");
		waterdojoSenseiBtnDownOver.setOrigin(0, 0);
		waterdojoSenseiBtnDownOver.visible = false;

		// waterdojoSensei
		const waterdojoSensei = this.add.sprite(633.2, 51.3, "waterdojo", "DefineSprite_67/DefineSprite_67_0001");
		waterdojoSensei.setOrigin(0, 0);

		// waterdojoSenseiBtn
		const waterdojoSenseiBtn = this.add.image(633.9, 51.3, "waterdojo", "Shape_56");
		waterdojoSenseiBtn.setOrigin(0, 0);
		waterdojoSenseiBtn.alpha = 0.001;

		// waterdojoBackground78
		const waterdojoBackground78 = this.add.image(300.6, 12, "waterdojo", "DefineSprite_78");
		waterdojoBackground78.setOrigin(0, 0);

		// waterdojoBackground81
		const waterdojoBackground81 = this.add.sprite(395.9, 102.4, "waterdojo", "DefineSprite_81/DefineSprite_81_0001");
		waterdojoBackground81.setOrigin(0, 0);

		// waterdojoBackground83
		const waterdojoBackground83 = this.add.image(291.2, 50.5, "waterdojo", "DefineSprite_83");
		waterdojoBackground83.setOrigin(0, 0);

		// waterdojo86
		const waterdojo86 = this.add.image(577.8, 396.7, "waterdojo", "DefineSprite_86");
		waterdojo86.setOrigin(0, 0);

		// waterdojo88
		const waterdojo88 = this.add.image(617.5, 397, "waterdojo", "DefineSprite_88");
		waterdojo88.setOrigin(0, 0);

		// waterdojo91
		const waterdojo91 = this.add.image(760, 400, "waterdojo", "DefineSprite_91");
		waterdojo91.setOrigin(0, 0);

		// waterdojo94
		const waterdojo94 = this.add.image(563.9, 414, "waterdojo", "DefineSprite_94");
		waterdojo94.setOrigin(0, 0);

		// waterdojo97
		const waterdojo97 = this.add.image(760, 414, "waterdojo", "DefineSprite_97");
		waterdojo97.setOrigin(0, 0);

		// waterdojo99
		const waterdojo99 = this.add.image(895.8, 414, "waterdojo", "DefineSprite_99");
		waterdojo99.setOrigin(0, 0);

		// waterdojoWaterA03102
		const waterdojoWaterA03102 = this.add.image(563.8, 434, "waterdojo", "DefineSprite_102");
		waterdojoWaterA03102.setOrigin(0, 0);
		waterdojoWaterA03102.setDepth(232190);

		// waterdojoWaterA03106
		const waterdojoWaterA03106 = this.add.image(52.5, 232.2, "waterdojo", "DefineSprite_106");
		waterdojoWaterA03106.setOrigin(0, 0);
		waterdojoWaterA03106.setDepth(232190);

		// waterdojoPosterBtnDownOver
		const waterdojoPosterBtnDownOver = this.add.image(133.9, 297.9, "waterdojo", "Shape_107");
		waterdojoPosterBtnDownOver.setOrigin(0, 0);
		waterdojoPosterBtnDownOver.visible = false;
		waterdojoPosterBtnDownOver.setDepth(232190);

		// waterdojoPosterLegend
		const waterdojoPosterLegend = this.add.sprite(132.3, 294.8, "waterdojo", "DefineSprite_124/DefineSprite_124_0001");
		waterdojoPosterLegend.setOrigin(0, 0);
		waterdojoPosterLegend.setDepth(232190);

		// waterdojoPosterBtn
		const waterdojoPosterBtn = this.add.image(132.3, 294.8, "waterdojo", "Shape_108");
		waterdojoPosterBtn.setOrigin(0, 0);
		waterdojoPosterBtn.alpha = 0.001;
		waterdojoPosterBtn.setDepth(232190);

		// waterdojo127
		const waterdojo127 = this.add.image(760, 434, "waterdojo", "DefineSprite_127");
		waterdojo127.setOrigin(0, 0);
		waterdojo127.setDepth(232190);

		// waterdojo130
		const waterdojo130 = this.add.image(222.9, 454, "waterdojo", "DefineSprite_130");
		waterdojo130.setOrigin(0, 0);
		waterdojo130.setDepth(232190);

		// waterdojo132
		const waterdojo132 = this.add.image(426, 449.5, "waterdojo", "DefineSprite_132");
		waterdojo132.setOrigin(0, 0);
		waterdojo132.setDepth(232190);

		// waterdojoWaterA04135
		const waterdojoWaterA04135 = this.add.image(760, 454, "waterdojo", "DefineSprite_135");
		waterdojoWaterA04135.setOrigin(0, 0);
		waterdojoWaterA04135.setDepth(242570);

		// waterdojoWaterA04137
		const waterdojoWaterA04137 = this.add.image(1038.4, 449.5, "waterdojo", "DefineSprite_137");
		waterdojoWaterA04137.setOrigin(0, 0);
		waterdojoWaterA04137.setDepth(242570);

		// waterdojoWaterA04143
		const waterdojoWaterA04143 = this.add.image(1108.2, 269.2, "waterdojo", "DefineSprite_143");
		waterdojoWaterA04143.setOrigin(0, 0);
		waterdojoWaterA04143.setDepth(242570);

		// waterdojoPosterBtn2DownOver
		const waterdojoPosterBtn2DownOver = this.add.image(1242.4, 297.5, "waterdojo", "Shape_144");
		waterdojoPosterBtn2DownOver.setOrigin(0, 0);
		waterdojoPosterBtn2DownOver.visible = false;
		waterdojoPosterBtn2DownOver.setDepth(242570);

		// waterdojoPosterInstructions
		const waterdojoPosterInstructions = this.add.sprite(1242.4, 297.5, "waterdojo", "DefineSprite_160/DefineSprite_160_0001");
		waterdojoPosterInstructions.setOrigin(0, 0);
		waterdojoPosterInstructions.scaleX = 0.9741;
		waterdojoPosterInstructions.scaleY = 0.9691;
		waterdojoPosterInstructions.setDepth(242570);

		// waterdojoPosterBtn2
		const waterdojoPosterBtn2 = this.add.image(1242, 294.4, "waterdojo", "Shape_145");
		waterdojoPosterBtn2.setOrigin(0, 0);
		waterdojoPosterBtn2.alpha = 0.001;
		waterdojoPosterBtn2.setDepth(242570);

		// waterdojoWaterA05163
		const waterdojoWaterA05163 = this.add.image(174.8, 474, "waterdojo", "DefineSprite_163");
		waterdojoWaterA05163.setOrigin(0, 0);
		waterdojoWaterA05163.setDepth(252190);

		// waterdojoWaterA05165
		const waterdojoWaterA05165 = this.add.image(395.2, 469, "waterdojo", "DefineSprite_165");
		waterdojoWaterA05165.setOrigin(0, 0);
		waterdojoWaterA05165.scaleX = 1.0171;
		waterdojoWaterA05165.scaleY = 1.0444;
		waterdojoWaterA05165.setDepth(252190);

		// waterdojoWaterA05169
		const waterdojoWaterA05169 = this.add.image(269.1, 445, "waterdojo", "DefineSprite_169");
		waterdojoWaterA05169.setOrigin(0, 0);
		waterdojoWaterA05169.setDepth(252190);

		// waterdojoGameBtn
		const waterdojoGameBtn = this.add.image(194.9, 496, "waterdojo", "Shape_188");
		waterdojoGameBtn.setOrigin(0, 0);
		waterdojoGameBtn.alpha = 0.001;
		waterdojoGameBtn.setDepth(252190);

		// waterdojoGameBtnUp
		const waterdojoGameBtnUp = this.add.image(188.7, 497.3, "waterdojo", "DefineSprite_171");
		waterdojoGameBtnUp.setOrigin(0, 0);
		waterdojoGameBtnUp.setDepth(252190);

		// waterdojoGameBtnDownOver
		const waterdojoGameBtnDownOver = this.add.image(181.8086, 494.4301, "waterdojo", "DefineSprite_171");
		waterdojoGameBtnDownOver.setOrigin(0, 0);
		waterdojoGameBtnDownOver.scaleX = 1.045;
		waterdojoGameBtnDownOver.scaleY = 1.045;
		waterdojoGameBtnDownOver.visible = false;
		waterdojoGameBtnDownOver.setDepth(252190);

		// waterdojoGameBtnUp2
		const waterdojoGameBtnUp2 = this.add.image(310.9, 523.9, "waterdojo", "DefineSprite_173");
		waterdojoGameBtnUp2.setOrigin(0, 0);
		waterdojoGameBtnUp2.setDepth(252190);

		// waterdojoGameBtnDownOver2
		const waterdojoGameBtnDownOver2 = this.add.image(309.5055, 522.2266, "waterdojo", "DefineSprite_173");
		waterdojoGameBtnDownOver2.setOrigin(0, 0);
		waterdojoGameBtnDownOver2.scaleX = 1.045;
		waterdojoGameBtnDownOver2.scaleY = 1.045;
		waterdojoGameBtnDownOver2.visible = false;
		waterdojoGameBtnDownOver2.setDepth(252190);

		// waterdojoGameBtnDownOver3
		const waterdojoGameBtnDownOver3 = this.add.image(343.5187, 555.3196, "waterdojo", "DefineSprite_177");
		waterdojoGameBtnDownOver3.setOrigin(0, 0);
		waterdojoGameBtnDownOver3.scaleX = 0.8601;
		waterdojoGameBtnDownOver3.scaleY = 1.0085;
		waterdojoGameBtnDownOver3.angle = 60.254;
		waterdojoGameBtnDownOver3.visible = false;
		waterdojoGameBtnDownOver3.setDepth(252190);

		// waterdojoGameBtnDownOver4
		const waterdojoGameBtnDownOver4 = this.add.image(340.2321, 534.738, "waterdojo", "DefineSprite_179");
		waterdojoGameBtnDownOver4.setOrigin(0, 0);
		waterdojoGameBtnDownOver4.scaleX = 0.6449;
		waterdojoGameBtnDownOver4.scaleY = 0.9581;
		waterdojoGameBtnDownOver4.angle = -117.5484;
		waterdojoGameBtnDownOver4.visible = false;
		waterdojoGameBtnDownOver4.setDepth(252190);

		// waterdojoGameBtnDownOver5
		const waterdojoGameBtnDownOver5 = this.add.image(362.4377, 550.6055, "waterdojo", "DefineSprite_181");
		waterdojoGameBtnDownOver5.setOrigin(0, 0);
		waterdojoGameBtnDownOver5.scaleX = 0.923;
		waterdojoGameBtnDownOver5.scaleY = 0.7142;
		waterdojoGameBtnDownOver5.angle = -149.1436;
		waterdojoGameBtnDownOver5.visible = false;
		waterdojoGameBtnDownOver5.setDepth(252190);

		// waterdojoGameBtnDownOver6
		const waterdojoGameBtnDownOver6 = this.add.image(391.8194, 562.9107, "waterdojo", "DefineSprite_183");
		waterdojoGameBtnDownOver6.setOrigin(0, 0);
		waterdojoGameBtnDownOver6.scaleX = 1.038;
		waterdojoGameBtnDownOver6.scaleY = 0.6504;
		waterdojoGameBtnDownOver6.angle = -163.0765;
		waterdojoGameBtnDownOver6.visible = false;
		waterdojoGameBtnDownOver6.setDepth(252190);

		// waterdojoGameBtnDownOver7
		const waterdojoGameBtnDownOver7 = this.add.image(314.8934, 538.1342, "waterdojo", "DefineSprite_185");
		waterdojoGameBtnDownOver7.setOrigin(0, 0);
		waterdojoGameBtnDownOver7.scaleX = 0.9312;
		waterdojoGameBtnDownOver7.scaleY = 0.7978;
		waterdojoGameBtnDownOver7.angle = 35.0317;
		waterdojoGameBtnDownOver7.visible = false;
		waterdojoGameBtnDownOver7.setDepth(252190);

		// waterdojoGameBtnDownOver8
		const waterdojoGameBtnDownOver8 = this.add.image(293.8812, 529.557, "waterdojo", "DefineSprite_187");
		waterdojoGameBtnDownOver8.setOrigin(0, 0);
		waterdojoGameBtnDownOver8.scaleX = 0.8741;
		waterdojoGameBtnDownOver8.scaleY = 0.6913;
		waterdojoGameBtnDownOver8.angle = 20.4117;
		waterdojoGameBtnDownOver8.visible = false;
		waterdojoGameBtnDownOver8.setDepth(252190);

		// waterdojoWaterB05193
		const waterdojoWaterB05193 = this.add.image(760, 474, "waterdojo", "DefineSprite_193");
		waterdojoWaterB05193.setOrigin(0, 0);
		waterdojoWaterB05193.setDepth(252570);

		// waterdojoWaterB05195
		const waterdojoWaterB05195 = this.add.image(1090.1, 459.1, "waterdojo", "DefineSprite_195");
		waterdojoWaterB05195.setOrigin(0, 0);
		waterdojoWaterB05195.setDepth(252570);

		// waterdojoGameBtn2
		const waterdojoGameBtn2 = this.add.image(1035.1, 496, "waterdojo", "Shape_199");
		waterdojoGameBtn2.setOrigin(0, 0);
		waterdojoGameBtn2.alpha = 0.001;
		waterdojoGameBtn2.setDepth(252570);

		// waterdojoGameBtn2Up
		const waterdojoGameBtn2Up = this.add.image(1335.3, 497.3, "waterdojo", "DefineSprite_171");
		waterdojoGameBtn2Up.setOrigin(0, 0);
		waterdojoGameBtn2Up.scaleY = -1;
		waterdojoGameBtn2Up.angle = 180;
		waterdojoGameBtn2Up.setDepth(252570);

		// waterdojoGameBtn2DownOver
		const waterdojoGameBtn2DownOver = this.add.image(1342.1914, 494.4301, "waterdojo", "DefineSprite_171");
		waterdojoGameBtn2DownOver.setOrigin(0, 0);
		waterdojoGameBtn2DownOver.scaleX = 1.045;
		waterdojoGameBtn2DownOver.scaleY = -1.045;
		waterdojoGameBtn2DownOver.angle = 180;
		waterdojoGameBtn2DownOver.visible = false;
		waterdojoGameBtn2DownOver.setDepth(252570);

		// waterdojoGameBtn2Up2
		const waterdojoGameBtn2Up2 = this.add.image(1090.1, 521.8, "waterdojo", "DefineSprite_197");
		waterdojoGameBtn2Up2.setOrigin(0, 0);
		waterdojoGameBtn2Up2.setDepth(252570);

		// waterdojoGameBtn2DownOver2
		const waterdojoGameBtn2DownOver2 = this.add.image(1085.9616, 520.0322, "waterdojo", "DefineSprite_197");
		waterdojoGameBtn2DownOver2.setOrigin(0, 0);
		waterdojoGameBtn2DownOver2.scaleX = 1.045;
		waterdojoGameBtn2DownOver2.scaleY = 1.045;
		waterdojoGameBtn2DownOver2.visible = false;
		waterdojoGameBtn2DownOver2.setDepth(252570);

		// waterdojoGameBtn2DownOver3
		const waterdojoGameBtn2DownOver3 = this.add.image(1078.4, 506.8, "waterdojo", "Shape_198");
		waterdojoGameBtn2DownOver3.setOrigin(0, 0);
		waterdojoGameBtn2DownOver3.visible = false;
		waterdojoGameBtn2DownOver3.setDepth(252570);

		// waterdojoGameBtn2DownOver4
		const waterdojoGameBtn2DownOver4 = this.add.image(1140.4226, 531.1787, "waterdojo", "DefineSprite_177");
		waterdojoGameBtn2DownOver4.setOrigin(0, 0);
		waterdojoGameBtn2DownOver4.scaleX = 0.9565;
		waterdojoGameBtn2DownOver4.scaleY = 0.6208;
		waterdojoGameBtn2DownOver4.angle = -166.9059;
		waterdojoGameBtn2DownOver4.visible = false;
		waterdojoGameBtn2DownOver4.setDepth(252570);

		// waterdojoGameBtn2DownOver5
		const waterdojoGameBtn2DownOver5 = this.add.image(1217.9921, 547.1441, "waterdojo", "DefineSprite_185");
		waterdojoGameBtn2DownOver5.setOrigin(0, 0);
		waterdojoGameBtn2DownOver5.scaleX = 0.8282;
		waterdojoGameBtn2DownOver5.scaleY = 0.7022;
		waterdojoGameBtn2DownOver5.angle = -144.8682;
		waterdojoGameBtn2DownOver5.visible = false;
		waterdojoGameBtn2DownOver5.setDepth(252570);

		// waterdojoGameBtn2DownOver6
		const waterdojoGameBtn2DownOver6 = this.add.image(1239.3193, 560.8943, "waterdojo", "DefineSprite_181");
		waterdojoGameBtn2DownOver6.setOrigin(0, 0);
		waterdojoGameBtn2DownOver6.scaleX = 0.9397;
		waterdojoGameBtn2DownOver6.scaleY = 0.7153;
		waterdojoGameBtn2DownOver6.angle = -155.0766;
		waterdojoGameBtn2DownOver6.visible = false;
		waterdojoGameBtn2DownOver6.setDepth(252570);

		// waterdojoGameBtn2DownOver7
		const waterdojoGameBtn2DownOver7 = this.add.image(1203.8503, 559.4999, "waterdojo", "DefineSprite_183");
		waterdojoGameBtn2DownOver7.setOrigin(0, 0);
		waterdojoGameBtn2DownOver7.scaleX = 0.9882;
		waterdojoGameBtn2DownOver7.scaleY = 0.7428;
		waterdojoGameBtn2DownOver7.angle = 9.1296;
		waterdojoGameBtn2DownOver7.visible = false;
		waterdojoGameBtn2DownOver7.setDepth(252570);

		// waterdojoGameBtn2DownOver8
		const waterdojoGameBtn2DownOver8 = this.add.image(1268.8098, 566.7165, "waterdojo", "DefineSprite_187");
		waterdojoGameBtn2DownOver8.setOrigin(0, 0);
		waterdojoGameBtn2DownOver8.scaleX = 0.9727;
		waterdojoGameBtn2DownOver8.scaleY = 0.6994;
		waterdojoGameBtn2DownOver8.angle = -175.2244;
		waterdojoGameBtn2DownOver8.visible = false;
		waterdojoGameBtn2DownOver8.setDepth(252570);

		// waterdojoGameBtn2DownOver9
		const waterdojoGameBtn2DownOver9 = this.add.image(1185.5712, 525.854, "waterdojo", "DefineSprite_187");
		waterdojoGameBtn2DownOver9.setOrigin(0, 0);
		waterdojoGameBtn2DownOver9.scaleX = 0.9246;
		waterdojoGameBtn2DownOver9.scaleY = 0.6031;
		waterdojoGameBtn2DownOver9.angle = 164.2197;
		waterdojoGameBtn2DownOver9.visible = false;
		waterdojoGameBtn2DownOver9.setDepth(252570);

		// waterdojoGameBtn2DownOver10
		const waterdojoGameBtn2DownOver10 = this.add.image(1159.9996, 533.107, "waterdojo", "DefineSprite_179");
		waterdojoGameBtn2DownOver10.setOrigin(0, 0);
		waterdojoGameBtn2DownOver10.scaleX = 0.8961;
		waterdojoGameBtn2DownOver10.scaleY = 0.6361;
		waterdojoGameBtn2DownOver10.angle = -176.1395;
		waterdojoGameBtn2DownOver10.visible = false;
		waterdojoGameBtn2DownOver10.setDepth(252570);

		// waterdojoGameBtn2DownOver11
		const waterdojoGameBtn2DownOver11 = this.add.image(1158.0908, 571.1001, "waterdojo", "DefineSprite_177");
		waterdojoGameBtn2DownOver11.setOrigin(0, 0);
		waterdojoGameBtn2DownOver11.scaleX = 0.918;
		waterdojoGameBtn2DownOver11.scaleY = 0.6726;
		waterdojoGameBtn2DownOver11.angle = -28.7632;
		waterdojoGameBtn2DownOver11.visible = false;
		waterdojoGameBtn2DownOver11.setDepth(252570);

		// waterdojoGameBtn2DownOver12
		const waterdojoGameBtn2DownOver12 = this.add.image(1133.0173, 546.6752, "waterdojo", "DefineSprite_181");
		waterdojoGameBtn2DownOver12.setOrigin(0, 0);
		waterdojoGameBtn2DownOver12.scaleX = 0.9014;
		waterdojoGameBtn2DownOver12.scaleY = 0.754;
		waterdojoGameBtn2DownOver12.angle = 41.4402;
		waterdojoGameBtn2DownOver12.visible = false;
		waterdojoGameBtn2DownOver12.setDepth(252570);

		// waterdojoGameBtn2DownOver13
		const waterdojoGameBtn2DownOver13 = this.add.image(1098.9726, 529.1501, "waterdojo", "DefineSprite_185");
		waterdojoGameBtn2DownOver13.setOrigin(0, 0);
		waterdojoGameBtn2DownOver13.scaleX = 0.9376;
		waterdojoGameBtn2DownOver13.scaleY = 0.5997;
		waterdojoGameBtn2DownOver13.angle = 22.0644;
		waterdojoGameBtn2DownOver13.visible = false;
		waterdojoGameBtn2DownOver13.setDepth(252570);

		// waterdojoGameBtn2DownOver14
		const waterdojoGameBtn2DownOver14 = this.add.image(1122.5313, 536.3353, "waterdojo", "DefineSprite_183");
		waterdojoGameBtn2DownOver14.setOrigin(0, 0);
		waterdojoGameBtn2DownOver14.scaleX = 0.8469;
		waterdojoGameBtn2DownOver14.scaleY = 0.6673;
		waterdojoGameBtn2DownOver14.angle = 33.9787;
		waterdojoGameBtn2DownOver14.visible = false;
		waterdojoGameBtn2DownOver14.setDepth(252570);

		// waterdojoGameBtn2DownOver15
		const waterdojoGameBtn2DownOver15 = this.add.image(1180.5789, 560.1417, "waterdojo", "DefineSprite_179");
		waterdojoGameBtn2DownOver15.setOrigin(0, 0);
		waterdojoGameBtn2DownOver15.scaleX = 0.9389;
		waterdojoGameBtn2DownOver15.scaleY = 0.7005;
		waterdojoGameBtn2DownOver15.angle = -9.5675;
		waterdojoGameBtn2DownOver15.visible = false;
		waterdojoGameBtn2DownOver15.setDepth(252570);

		// waterdojoWaterA06
		const waterdojoWaterA06 = this.add.sprite(130.4, 494, "waterdojo", "DefineSprite_207/DefineSprite_207_0001");
		waterdojoWaterA06.setOrigin(0, 0);
		waterdojoWaterA06.setDepth(262190);

		// waterdojoWaterB06
		const waterdojoWaterB06 = this.add.sprite(760, 494, "waterdojo", "DefineSprite_212/DefineSprite_212_0001");
		waterdojoWaterB06.setOrigin(0, 0);
		waterdojoWaterB06.setDepth(262570);

		// waterdojoWaterA07
		const waterdojoWaterA07 = this.add.sprite(128, 514, "waterdojo", "DefineSprite_217/DefineSprite_217_0001");
		waterdojoWaterA07.setOrigin(0, 0);
		waterdojoWaterA07.setDepth(272190);

		// waterdojoWaterB07
		const waterdojoWaterB07 = this.add.sprite(760, 514, "waterdojo", "DefineSprite_222/DefineSprite_222_0001");
		waterdojoWaterB07.setOrigin(0, 0);
		waterdojoWaterB07.setDepth(272570);

		// waterdojoWaterA08
		const waterdojoWaterA08 = this.add.sprite(128, 534, "waterdojo", "DefineSprite_234/DefineSprite_234_0001");
		waterdojoWaterA08.setOrigin(0, 0);
		waterdojoWaterA08.setDepth(282190);

		// waterdojoGameBtn3
		const waterdojoGameBtn3 = this.add.image(385.4, 555.7, "waterdojo", "Shape_231");
		waterdojoGameBtn3.setOrigin(0, 0);
		waterdojoGameBtn3.alpha = 0.001;
		waterdojoGameBtn3.setDepth(282190);

		// waterdojoGameBtn3DownOver
		const waterdojoGameBtn3DownOver = this.add.image(372.9709, 554.0819, "waterdojo", "DefineSprite_228");
		waterdojoGameBtn3DownOver.setOrigin(0, 0);
		waterdojoGameBtn3DownOver.scaleX = 1.04;
		waterdojoGameBtn3DownOver.scaleY = 1.04;
		waterdojoGameBtn3DownOver.visible = false;
		waterdojoGameBtn3DownOver.setDepth(282190);

		// waterdojoGameBtn3DownOver2
		const waterdojoGameBtn3DownOver2 = this.add.image(464.073, 609.2008, "waterdojo", "DefineSprite_230");
		waterdojoGameBtn3DownOver2.setOrigin(0, 0);
		waterdojoGameBtn3DownOver2.scaleX = 1.04;
		waterdojoGameBtn3DownOver2.scaleY = 1.04;
		waterdojoGameBtn3DownOver2.visible = false;
		waterdojoGameBtn3DownOver2.setDepth(282190);

		// waterdojoGameBtn3DownOver3
		const waterdojoGameBtn3DownOver3 = this.add.image(446.499, 634.631, "waterdojo", "DefineSprite_177");
		waterdojoGameBtn3DownOver3.setOrigin(0, 0);
		waterdojoGameBtn3DownOver3.scaleX = 1.1237;
		waterdojoGameBtn3DownOver3.scaleY = 0.8807;
		waterdojoGameBtn3DownOver3.angle = -10.63;
		waterdojoGameBtn3DownOver3.visible = false;
		waterdojoGameBtn3DownOver3.setDepth(282190);

		// waterdojoGameBtn3DownOver4
		const waterdojoGameBtn3DownOver4 = this.add.image(517.6469, 604.9046, "waterdojo", "DefineSprite_181");
		waterdojoGameBtn3DownOver4.setOrigin(0, 0);
		waterdojoGameBtn3DownOver4.scaleX = 0.8991;
		waterdojoGameBtn3DownOver4.scaleY = 0.926;
		waterdojoGameBtn3DownOver4.angle = -134.3894;
		waterdojoGameBtn3DownOver4.visible = false;
		waterdojoGameBtn3DownOver4.setDepth(282190);

		// waterdojoGameBtn3DownOver5
		const waterdojoGameBtn3DownOver5 = this.add.image(544.8656, 617.0547, "waterdojo", "DefineSprite_187");
		waterdojoGameBtn3DownOver5.setOrigin(0, 0);
		waterdojoGameBtn3DownOver5.scaleX = 1.0536;
		waterdojoGameBtn3DownOver5.scaleY = 0.819;
		waterdojoGameBtn3DownOver5.angle = -157.2603;
		waterdojoGameBtn3DownOver5.visible = false;
		waterdojoGameBtn3DownOver5.setDepth(282190);

		// waterdojoGameBtn3DownOver6
		const waterdojoGameBtn3DownOver6 = this.add.image(472.3691, 627.293, "waterdojo", "DefineSprite_179");
		waterdojoGameBtn3DownOver6.setOrigin(0, 0);
		waterdojoGameBtn3DownOver6.scaleX = 1.0968;
		waterdojoGameBtn3DownOver6.scaleY = 0.8828;
		waterdojoGameBtn3DownOver6.angle = -3.889;
		waterdojoGameBtn3DownOver6.visible = false;
		waterdojoGameBtn3DownOver6.setDepth(282190);

		// waterdojoGameBtn3DownOver7
		const waterdojoGameBtn3DownOver7 = this.add.image(501.8771, 627.7471, "waterdojo", "DefineSprite_183");
		waterdojoGameBtn3DownOver7.setOrigin(0, 0);
		waterdojoGameBtn3DownOver7.scaleX = 1.1049;
		waterdojoGameBtn3DownOver7.scaleY = 0.8882;
		waterdojoGameBtn3DownOver7.angle = 6.5897;
		waterdojoGameBtn3DownOver7.visible = false;
		waterdojoGameBtn3DownOver7.setDepth(282190);

		// waterdojoGameBtn3DownOver8
		const waterdojoGameBtn3DownOver8 = this.add.image(582.4908, 620.101, "waterdojo", "DefineSprite_185");
		waterdojoGameBtn3DownOver8.setOrigin(0, 0);
		waterdojoGameBtn3DownOver8.scaleX = 1.0989;
		waterdojoGameBtn3DownOver8.scaleY = 0.8042;
		waterdojoGameBtn3DownOver8.angle = -178.9212;
		waterdojoGameBtn3DownOver8.visible = false;
		waterdojoGameBtn3DownOver8.setDepth(282190);

		// waterdojoWaterB08
		const waterdojoWaterB08 = this.add.sprite(760, 534, "waterdojo", "DefineSprite_244/DefineSprite_244_0001");
		waterdojoWaterB08.setOrigin(0, 0);
		waterdojoWaterB08.setDepth(282570);

		// waterdojoGameBtn4
		const waterdojoGameBtn4 = this.add.image(886.3, 555.7, "waterdojo", "Shape_241");
		waterdojoGameBtn4.setOrigin(0, 0);
		waterdojoGameBtn4.alpha = 0.001;
		waterdojoGameBtn4.setDepth(282570);

		// waterdojoGameBtn4DownOver
		const waterdojoGameBtn4DownOver = this.add.image(1151.0291, 554.0819, "waterdojo", "DefineSprite_228");
		waterdojoGameBtn4DownOver.setOrigin(0, 0);
		waterdojoGameBtn4DownOver.scaleX = 1.04;
		waterdojoGameBtn4DownOver.scaleY = -1.04;
		waterdojoGameBtn4DownOver.angle = 180;
		waterdojoGameBtn4DownOver.visible = false;
		waterdojoGameBtn4DownOver.setDepth(282570);

		// waterdojoGameBtn4DownOver2
		const waterdojoGameBtn4DownOver2 = this.add.image(923.8979, 594.2251, "waterdojo", "DefineSprite_240");
		waterdojoGameBtn4DownOver2.setOrigin(0, 0);
		waterdojoGameBtn4DownOver2.scaleX = 1.04;
		waterdojoGameBtn4DownOver2.scaleY = 1.04;
		waterdojoGameBtn4DownOver2.visible = false;
		waterdojoGameBtn4DownOver2.setDepth(282570);

		// waterdojoGameBtn4DownOver3
		const waterdojoGameBtn4DownOver3 = this.add.image(1051.8056, 633.8071, "waterdojo", "DefineSprite_179");
		waterdojoGameBtn4DownOver3.setOrigin(0, 0);
		waterdojoGameBtn4DownOver3.scaleX = 1.0159;
		waterdojoGameBtn4DownOver3.scaleY = 0.688;
		waterdojoGameBtn4DownOver3.angle = -172.722;
		waterdojoGameBtn4DownOver3.visible = false;
		waterdojoGameBtn4DownOver3.setDepth(282570);

		// waterdojoGameBtn4DownOver4
		const waterdojoGameBtn4DownOver4 = this.add.image(998.5207, 615.2148, "waterdojo", "DefineSprite_187");
		waterdojoGameBtn4DownOver4.setOrigin(0, 0);
		waterdojoGameBtn4DownOver4.scaleX = 0.9752;
		waterdojoGameBtn4DownOver4.scaleY = 0.7322;
		waterdojoGameBtn4DownOver4.angle = -19.5906;
		waterdojoGameBtn4DownOver4.visible = false;
		waterdojoGameBtn4DownOver4.setDepth(282570);

		// waterdojoGameBtn4DownOver5
		const waterdojoGameBtn4DownOver5 = this.add.image(980.9507, 627.9147, "waterdojo", "DefineSprite_177");
		waterdojoGameBtn4DownOver5.setOrigin(0, 0);
		waterdojoGameBtn4DownOver5.scaleX = 0.9655;
		waterdojoGameBtn4DownOver5.scaleY = 0.7668;
		waterdojoGameBtn4DownOver5.angle = -25.1387;
		waterdojoGameBtn4DownOver5.visible = false;
		waterdojoGameBtn4DownOver5.setDepth(282570);

		// waterdojoGameBtn4DownOver6
		const waterdojoGameBtn4DownOver6 = this.add.image(995.3128, 574.68, "waterdojo", "DefineSprite_185");
		waterdojoGameBtn4DownOver6.setOrigin(0, 0);
		waterdojoGameBtn4DownOver6.scaleX = 0.7983;
		waterdojoGameBtn4DownOver6.scaleY = 0.855;
		waterdojoGameBtn4DownOver6.angle = 121.2541;
		waterdojoGameBtn4DownOver6.visible = false;
		waterdojoGameBtn4DownOver6.setDepth(282570);

		// waterdojoGameBtn4DownOver7
		const waterdojoGameBtn4DownOver7 = this.add.image(964.991, 607.4116, "waterdojo", "DefineSprite_183");
		waterdojoGameBtn4DownOver7.setOrigin(0, 0);
		waterdojoGameBtn4DownOver7.scaleX = 1.0966;
		waterdojoGameBtn4DownOver7.scaleY = 0.7579;
		waterdojoGameBtn4DownOver7.angle = 164.3792;
		waterdojoGameBtn4DownOver7.visible = false;
		waterdojoGameBtn4DownOver7.setDepth(282570);

		// waterdojoGameBtn4DownOver8
		const waterdojoGameBtn4DownOver8 = this.add.image(985.7506, 593.0162, "waterdojo", "DefineSprite_181");
		waterdojoGameBtn4DownOver8.setOrigin(0, 0);
		waterdojoGameBtn4DownOver8.scaleX = 0.9065;
		waterdojoGameBtn4DownOver8.scaleY = 0.819;
		waterdojoGameBtn4DownOver8.angle = 142.9013;
		waterdojoGameBtn4DownOver8.visible = false;
		waterdojoGameBtn4DownOver8.setDepth(282570);

		// waterdojoGameBtn4DownOver9
		const waterdojoGameBtn4DownOver9 = this.add.image(1013.4993, 676.5685, "waterdojo", "DefineSprite_183");
		waterdojoGameBtn4DownOver9.setOrigin(0, 0);
		waterdojoGameBtn4DownOver9.scaleX = 0.9577;
		waterdojoGameBtn4DownOver9.scaleY = 1.0046;
		waterdojoGameBtn4DownOver9.angle = -48.0753;
		waterdojoGameBtn4DownOver9.visible = false;
		waterdojoGameBtn4DownOver9.setDepth(282570);

		// waterdojoGameBtn4DownOver10
		const waterdojoGameBtn4DownOver10 = this.add.image(1026.9739, 660.1615, "waterdojo", "DefineSprite_179");
		waterdojoGameBtn4DownOver10.setOrigin(0, 0);
		waterdojoGameBtn4DownOver10.scaleX = 1.0846;
		waterdojoGameBtn4DownOver10.scaleY = 0.7731;
		waterdojoGameBtn4DownOver10.angle = -24.1995;
		waterdojoGameBtn4DownOver10.visible = false;
		waterdojoGameBtn4DownOver10.setDepth(282570);

		// waterdojoGameBtn4DownOver11
		const waterdojoGameBtn4DownOver11 = this.add.image(1051.868, 647.897, "waterdojo", "DefineSprite_181");
		waterdojoGameBtn4DownOver11.setOrigin(0, 0);
		waterdojoGameBtn4DownOver11.scaleX = 1.0772;
		waterdojoGameBtn4DownOver11.scaleY = 0.722;
		waterdojoGameBtn4DownOver11.angle = -14.7756;
		waterdojoGameBtn4DownOver11.visible = false;
		waterdojoGameBtn4DownOver11.setDepth(282570);

		// waterdojoWaterA09
		const waterdojoWaterA09 = this.add.sprite(128, 554, "waterdojo", "DefineSprite_251/DefineSprite_251_0001");
		waterdojoWaterA09.setOrigin(0, 0);
		waterdojoWaterA09.setDepth(292190);

		// waterdojoWaterB09
		const waterdojoWaterB09 = this.add.sprite(760, 554, "waterdojo", "DefineSprite_258/DefineSprite_258_0001");
		waterdojoWaterB09.setOrigin(0, 0);
		waterdojoWaterB09.setDepth(292570);

		// waterdojoWaterA10
		const waterdojoWaterA10 = this.add.sprite(128, 574, "waterdojo", "DefineSprite_265/DefineSprite_265_0001");
		waterdojoWaterA10.setOrigin(0, 0);
		waterdojoWaterA10.setDepth(302190);

		// waterdojoWaterB10
		const waterdojoWaterB10 = this.add.sprite(760, 574, "waterdojo", "DefineSprite_272/DefineSprite_272_0001");
		waterdojoWaterB10.setOrigin(0, 0);
		waterdojoWaterB10.setDepth(302570);

		// waterdojoWaterA11
		const waterdojoWaterA11 = this.add.sprite(128, 594, "waterdojo", "DefineSprite_279/DefineSprite_279_0001");
		waterdojoWaterA11.setOrigin(0, 0);
		waterdojoWaterA11.setDepth(312190);

		// waterdojoWaterB11
		const waterdojoWaterB11 = this.add.sprite(760, 594, "waterdojo", "DefineSprite_286/DefineSprite_286_0001");
		waterdojoWaterB11.setOrigin(0, 0);
		waterdojoWaterB11.setDepth(312570);

		// waterdojoWaterA12
		const waterdojoWaterA12 = this.add.sprite(128, 614, "waterdojo", "DefineSprite_293/DefineSprite_293_0001");
		waterdojoWaterA12.setOrigin(0, 0);
		waterdojoWaterA12.setDepth(322190);

		// waterdojoWaterB12
		const waterdojoWaterB12 = this.add.sprite(760, 614, "waterdojo", "DefineSprite_300/DefineSprite_300_0001");
		waterdojoWaterB12.setOrigin(0, 0);
		waterdojoWaterB12.setDepth(322570);

		// waterdojoWaterA13
		const waterdojoWaterA13 = this.add.sprite(168, 634, "waterdojo", "DefineSprite_305/DefineSprite_305_0001");
		waterdojoWaterA13.setOrigin(0, 0);
		waterdojoWaterA13.setDepth(332190);

		// waterdojoWaterB13
		const waterdojoWaterB13 = this.add.sprite(760, 634, "waterdojo", "DefineSprite_310/DefineSprite_310_0001");
		waterdojoWaterB13.setOrigin(0, 0);
		waterdojoWaterB13.setDepth(332570);

		// waterdojoWaterA14
		const waterdojoWaterA14 = this.add.sprite(208, 654, "waterdojo", "DefineSprite_315/DefineSprite_315_0001");
		waterdojoWaterA14.setOrigin(0, 0);
		waterdojoWaterA14.setDepth(342190);

		// waterdojoWaterB14
		const waterdojoWaterB14 = this.add.sprite(760, 654, "waterdojo", "DefineSprite_320/DefineSprite_320_0001");
		waterdojoWaterB14.setOrigin(0, 0);
		waterdojoWaterB14.setDepth(342570);

		// waterdojoWaterA15
		const waterdojoWaterA15 = this.add.sprite(248, 674, "waterdojo", "DefineSprite_325/DefineSprite_325_0001");
		waterdojoWaterA15.setOrigin(0, 0);
		waterdojoWaterA15.setDepth(352190);

		// waterdojoWaterB15
		const waterdojoWaterB15 = this.add.sprite(760, 674, "waterdojo", "DefineSprite_330/DefineSprite_330_0001");
		waterdojoWaterB15.setOrigin(0, 0);
		waterdojoWaterB15.setDepth(352570);

		// waterdojoWaterA16
		const waterdojoWaterA16 = this.add.sprite(288, 694, "waterdojo", "DefineSprite_335/DefineSprite_335_0001");
		waterdojoWaterA16.setOrigin(0, 0);
		waterdojoWaterA16.setDepth(362190);

		// waterdojoWaterB16
		const waterdojoWaterB16 = this.add.sprite(760, 694, "waterdojo", "DefineSprite_340/DefineSprite_340_0001");
		waterdojoWaterB16.setOrigin(0, 0);
		waterdojoWaterB16.setDepth(362570);

		// waterdojoWaterB17
		const waterdojoWaterB17 = this.add.sprite(760, 714, "waterdojo", "DefineSprite_345/DefineSprite_345_0001");
		waterdojoWaterB17.setOrigin(0, 0);
		waterdojoWaterB17.setDepth(362570);

		// waterdojoWaterA17
		const waterdojoWaterA17 = this.add.sprite(328, 714, "waterdojo", "DefineSprite_350/DefineSprite_350_0001");
		waterdojoWaterA17.setOrigin(0, 0);
		waterdojoWaterA17.setDepth(362570);

		// waterdojoFront384
		const waterdojoFront384 = this.add.image(-27.7, 393.8, "waterdojo", "DefineSprite_384");
		waterdojoFront384.setOrigin(0, 0);
		waterdojoFront384.setDepth(370380);

		// waterdojoFront388
		const waterdojoFront388 = this.add.sprite(235.6, 744.1, "waterdojo", "DefineSprite_388/DefineSprite_388_0001");
		waterdojoFront388.setOrigin(0, 0);
		waterdojoFront388.setDepth(370380);

		// waterdojoFront3882
		const waterdojoFront3882 = this.add.sprite(1294.8, 744.1, "waterdojo", "DefineSprite_388/DefineSprite_388_0001");
		waterdojoFront3882.setOrigin(0, 0);
		waterdojoFront3882.scaleX = 1.0035;
		waterdojoFront3882.scaleY = -1.0021;
		waterdojoFront3882.angle = 180;
		waterdojoFront3882.setDepth(370380);

		// waterdojoDojohideBtn
		const waterdojoDojohideBtn = this.add.image(426.7, 740, "waterdojo", "Shape_389");
		waterdojoDojohideBtn.setOrigin(0, 0);
		waterdojoDojohideBtn.alpha = 0.001;
		waterdojoDojohideBtn.setDepth(370380);

		// waterdojoForeground393
		const waterdojoForeground393 = this.add.image(400, -20, "waterdojo", "DefineSprite_393");
		waterdojoForeground393.setOrigin(0, 0);
		waterdojoForeground393.setDepth(900001);

		// waterdojoCardsBtn
		const waterdojoCardsBtn = this.add.image(1343.9, 815.3, "waterdojo", "Shape_403");
		waterdojoCardsBtn.setOrigin(0, 0);
		waterdojoCardsBtn.alpha = 0.001;
		waterdojoCardsBtn.setDepth(950000);

		// waterdojoCardsBtnUp
		const waterdojoCardsBtnUp = this.add.image(1351.5, 821, "waterdojo", "Shape_395");
		waterdojoCardsBtnUp.setOrigin(0, 0);
		waterdojoCardsBtnUp.setDepth(950000);

		// waterdojoCardsBtnDownOver
		const waterdojoCardsBtnDownOver = this.add.image(1345.2, 818.6, "waterdojo", "Shape_402");
		waterdojoCardsBtnDownOver.setOrigin(0, 0);
		waterdojoCardsBtnDownOver.visible = false;
		waterdojoCardsBtnDownOver.setDepth(950000);

		// waterdojoCardsBtnUp2
		const waterdojoCardsBtnUp2 = this.add.image(1358.5, 833.8, "waterdojo", "DefineSprite_397");
		waterdojoCardsBtnUp2.setOrigin(0, 0);
		waterdojoCardsBtnUp2.setDepth(950000);

		// waterdojoCardsBtnDownOver2
		const waterdojoCardsBtnDownOver2 = this.add.image(1352.1868, 831.7356, "waterdojo", "DefineSprite_397");
		waterdojoCardsBtnDownOver2.setOrigin(0, 0);
		waterdojoCardsBtnDownOver2.scaleX = 1.05;
		waterdojoCardsBtnDownOver2.scaleY = 1.05;
		waterdojoCardsBtnDownOver2.angle = 0.0008;
		waterdojoCardsBtnDownOver2.visible = false;
		waterdojoCardsBtnDownOver2.setDepth(950000);

		// waterdojoCardsBtnUp3
		const waterdojoCardsBtnUp3 = this.add.image(1394, 828, "waterdojo", "DefineSprite_399");
		waterdojoCardsBtnUp3.setOrigin(0, 0);
		waterdojoCardsBtnUp3.setDepth(950000);

		// waterdojoCardsBtnDownOver3
		const waterdojoCardsBtnDownOver3 = this.add.image(1392.6403, 825.5904, "waterdojo", "DefineSprite_399");
		waterdojoCardsBtnDownOver3.setOrigin(0, 0);
		waterdojoCardsBtnDownOver3.scaleX = 1.05;
		waterdojoCardsBtnDownOver3.scaleY = 1.05;
		waterdojoCardsBtnDownOver3.visible = false;
		waterdojoCardsBtnDownOver3.setDepth(950000);

		// waterdojoCardsBtnUp4
		const waterdojoCardsBtnUp4 = this.add.image(1410.4, 835.9, "waterdojo", "DefineSprite_401");
		waterdojoCardsBtnUp4.setOrigin(0, 0);
		waterdojoCardsBtnUp4.setDepth(950000);

		// waterdojoCardsBtnDownOver4
		const waterdojoCardsBtnDownOver4 = this.add.image(1413.031, 833.8812, "waterdojo", "DefineSprite_401");
		waterdojoCardsBtnDownOver4.setOrigin(0, 0);
		waterdojoCardsBtnDownOver4.scaleX = 1.05;
		waterdojoCardsBtnDownOver4.scaleY = 1.05;
		waterdojoCardsBtnDownOver4.visible = false;
		waterdojoCardsBtnDownOver4.setDepth(950000);

		// waterdojoSound
		const waterdojoSound = this.add.sprite(-200, -75.7, "waterdojo", "waterdojo_sound_idle_0001");
		waterdojoSound.setOrigin(0, 0);

		// waterdojoWaddle4002
		const waterdojoWaddle4002 = this.add.image(195.2, 492.4, "waterdojo", "DefineSprite_431");
		waterdojoWaddle4002.setOrigin(0, 0);
		waterdojoWaddle4002.visible = false;

		// waterdojoWaddle401
		const waterdojoWaddle401 = this.add.image(383.9, 552.6, "waterdojo", "DefineSprite_433");
		waterdojoWaddle401.setOrigin(0, 0);
		waterdojoWaddle401.visible = false;

		// waterdojoWaddle4032
		const waterdojoWaddle4032 = this.add.image(1328.7, 492.4, "waterdojo", "DefineSprite_431");
		waterdojoWaddle4032.setOrigin(0, 0);
		waterdojoWaddle4032.scaleX = 1.0027;
		waterdojoWaddle4032.scaleY = -1;
		waterdojoWaddle4032.angle = 180;
		waterdojoWaddle4032.visible = false;

		// waterdojoWaddle402
		const waterdojoWaddle402 = this.add.image(1140.2, 552.6, "waterdojo", "DefineSprite_433");
		waterdojoWaddle402.setOrigin(0, 0);
		waterdojoWaddle402.scaleY = -1.0048;
		waterdojoWaddle402.angle = 180;
		waterdojoWaddle402.visible = false;

		// waterdojoDojohide
		const waterdojoDojohide = this.add.image(560, 740, "waterdojo", "DefineSprite_435");
		waterdojoDojohide.setOrigin(0, 0);
		waterdojoDojohide.visible = false;

		// waterdojoSensei2
		const waterdojoSensei2 = this.add.image(620, 250, "waterdojo", "DefineSprite_436");
		waterdojoSensei2.setOrigin(0, 0);
		waterdojoSensei2.visible = false;

		// waterdojoBlock
		const waterdojoBlock = this.add.image(0, 0, "waterdojo", "DefineSprite_439");
		waterdojoBlock.setOrigin(0, 0);
		waterdojoBlock.visible = false;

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

		waterdojoBackground32.play("waterdojo_background_32_animation_play");
		waterdojoBackground36.play("waterdojo_background_36_animation_play");
		waterdojoBackground362.play("waterdojo_background_36_2_animation_play");
		waterdojoBackground48.play("waterdojo_background_48_idle_play");
		waterdojoBackground81.play("waterdojo_background_81_animation_play");
		waterdojoFront388.play("waterdojo_front_388_animation_play");
		waterdojoFront3882.play("waterdojo_front_388_2_animation_play");
		waterdojoSound.play("waterdojo_sound_idle_play");

		this.snowballStyle = WATER_BALL_STYLE;
		// Creating animations ends here

		// waterDojoWalkingTriggerPng
		const waterDojoWalkingTriggerPng = this.physics.add.sprite(774, 475, "water_dojo_walking_trigger");
		waterDojoWalkingTriggerPng.alpha = 0.001;
		waterDojoWalkingTriggerPng.alphaTopLeft = 0.001;
		waterDojoWalkingTriggerPng.alphaTopRight = 0.001;
		waterDojoWalkingTriggerPng.alphaBottomLeft = 0.001;
		waterDojoWalkingTriggerPng.alphaBottomRight = 0.001;
		waterDojoWalkingTriggerPng.body.setSize(1520, 960, false);

		// waterDojoDojoTrigger
		const waterDojoDojoTrigger = this.physics.add.sprite(776, 828, "waterdojo", "Trigger_water_dojo_first_match_mat0004");
		waterDojoDojoTrigger.alpha = 0.001;
		waterDojoDojoTrigger.alphaTopLeft = 0.001;
		waterDojoDojoTrigger.alphaTopRight = 0.001;
		waterDojoDojoTrigger.alphaBottomLeft = 0.001;
		waterDojoDojoTrigger.alphaBottomRight = 0.001;
		waterDojoDojoTrigger.body.setSize(320, 140, false);

		this.collisionMap = createCollisionMap(this, 774, 475, "water_dojo_walking_trigger");

		// waterdojoWaddle400GameTrigger
		const waterdojoWaddle400GameTrigger = this.add.rectangle(342.1, 561.4, 293.8, 138);
		waterdojoWaddle400GameTrigger.alpha = 0.001;
		waterdojoWaddle400GameTrigger.isFilled = true;
		this.physics.add.existing(waterdojoWaddle400GameTrigger);

		// waterdojoWaddle401GameTrigger
		const waterdojoWaddle401GameTrigger = this.add.rectangle(511.4, 646, 255, 186.9);
		waterdojoWaddle401GameTrigger.alpha = 0.001;
		waterdojoWaddle401GameTrigger.isFilled = true;
		this.physics.add.existing(waterdojoWaddle401GameTrigger);

		// waterdojoWaddle402GameTrigger
		const waterdojoWaddle402GameTrigger = this.add.rectangle(1012.7, 646, 255, 186.9);
		waterdojoWaddle402GameTrigger.alpha = 0.001;
		waterdojoWaddle402GameTrigger.isFilled = true;
		this.physics.add.existing(waterdojoWaddle402GameTrigger);

		// waterdojoWaddle403GameTrigger
		const waterdojoWaddle403GameTrigger = this.add.rectangle(1181.8, 561.4, 293.8, 138);
		waterdojoWaddle403GameTrigger.alpha = 0.001;
		waterdojoWaddle403GameTrigger.isFilled = true;
		this.physics.add.existing(waterdojoWaddle403GameTrigger);

		// Setting triggers starts here
		this.triggers.push([waterDojoWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([waterDojoDojoTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO, 580, 420);
		}]);

		this.triggers.push([waterdojoSensei2, () => {
			onGamePromptTrigger(this, "waterdojo_sensei_trigger", "Would you like to talk\nto the Sensei?", SCENE_GAME_WATER_SENSEI);
		}]);

		this.triggers.push([waterdojoWaddle400GameTrigger, () => {
			onWaterWaddle(this, WATER_TOP_LEFT_MAT);
		}]);

		this.triggers.push([waterdojoWaddle401GameTrigger, () => {
			onWaterWaddle(this, WATER_BOTTOM_LEFT_MAT);
		}]);

		this.triggers.push([waterdojoWaddle402GameTrigger, () => {
			onWaterWaddle(this, WATER_BOTTOM_RIGHT_MAT);
		}]);

		this.triggers.push([waterdojoWaddle403GameTrigger, () => {
			onWaterWaddle(this, WATER_TOP_RIGHT_MAT);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		waterdojoSenseiBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoPosterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoPosterBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterdojoDojohideBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		waterdojoCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, waterdojoGameBtn, "w.app.hint.cjwater", 349.9, 483.1);
		addHint(this, waterdojoGameBtn3, "w.app.hint.cjwater", 529.6, 543.6);
		addHint(this, waterdojoGameBtn4, "w.app.hint.cjwater", 992.4, 543.6);
		addHint(this, waterdojoGameBtn2, "w.app.hint.cjwater", 1170.1, 483.1);

		waterdojoSenseiBtn.on("pointerover", () => {
			waterdojoSenseiBtnDownOver.visible = true;
		});

		waterdojoSenseiBtn.on("pointerout", () => {
			waterdojoSenseiBtnDownOver.visible = false;
		});

		waterdojoPosterBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_WATER_LEGEND);
		});

		waterdojoPosterBtn2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
		});

		waterdojoPosterBtn.on("pointerover", () => {
			waterdojoPosterBtnDownOver.visible = true;
		});

		waterdojoPosterBtn.on("pointerout", () => {
			waterdojoPosterBtnDownOver.visible = false;
		});

		waterdojoPosterBtn2.on("pointerover", () => {
			waterdojoPosterBtn2DownOver.visible = true;
		});

		waterdojoPosterBtn2.on("pointerout", () => {
			waterdojoPosterBtn2DownOver.visible = false;
		});

		waterdojoGameBtn.on("pointerover", () => {
			waterdojoGameBtnUp.visible = false;
			waterdojoGameBtnUp2.visible = false;
			waterdojoGameBtnDownOver.visible = true;
			waterdojoGameBtnDownOver2.visible = true;
			waterdojoGameBtnDownOver3.visible = true;
			waterdojoGameBtnDownOver4.visible = true;
			waterdojoGameBtnDownOver5.visible = true;
			waterdojoGameBtnDownOver6.visible = true;
			waterdojoGameBtnDownOver7.visible = true;
			waterdojoGameBtnDownOver8.visible = true;
		});

		waterdojoGameBtn.on("pointerout", () => {
			waterdojoGameBtnUp.visible = true;
			waterdojoGameBtnUp2.visible = true;
			waterdojoGameBtnDownOver.visible = false;
			waterdojoGameBtnDownOver2.visible = false;
			waterdojoGameBtnDownOver3.visible = false;
			waterdojoGameBtnDownOver4.visible = false;
			waterdojoGameBtnDownOver5.visible = false;
			waterdojoGameBtnDownOver6.visible = false;
			waterdojoGameBtnDownOver7.visible = false;
			waterdojoGameBtnDownOver8.visible = false;
		});

		waterdojoGameBtn2.on("pointerover", () => {
			waterdojoGameBtn2Up.visible = false;
			waterdojoGameBtn2Up2.visible = false;
			waterdojoGameBtn2DownOver.visible = true;
			waterdojoGameBtn2DownOver2.visible = true;
			waterdojoGameBtn2DownOver3.visible = true;
			waterdojoGameBtn2DownOver4.visible = true;
			waterdojoGameBtn2DownOver5.visible = true;
			waterdojoGameBtn2DownOver6.visible = true;
			waterdojoGameBtn2DownOver7.visible = true;
			waterdojoGameBtn2DownOver8.visible = true;
			waterdojoGameBtn2DownOver9.visible = true;
			waterdojoGameBtn2DownOver10.visible = true;
			waterdojoGameBtn2DownOver11.visible = true;
			waterdojoGameBtn2DownOver12.visible = true;
			waterdojoGameBtn2DownOver13.visible = true;
			waterdojoGameBtn2DownOver14.visible = true;
			waterdojoGameBtn2DownOver15.visible = true;
		});

		waterdojoGameBtn2.on("pointerout", () => {
			waterdojoGameBtn2Up.visible = true;
			waterdojoGameBtn2Up2.visible = true;
			waterdojoGameBtn2DownOver.visible = false;
			waterdojoGameBtn2DownOver2.visible = false;
			waterdojoGameBtn2DownOver3.visible = false;
			waterdojoGameBtn2DownOver4.visible = false;
			waterdojoGameBtn2DownOver5.visible = false;
			waterdojoGameBtn2DownOver6.visible = false;
			waterdojoGameBtn2DownOver7.visible = false;
			waterdojoGameBtn2DownOver8.visible = false;
			waterdojoGameBtn2DownOver9.visible = false;
			waterdojoGameBtn2DownOver10.visible = false;
			waterdojoGameBtn2DownOver11.visible = false;
			waterdojoGameBtn2DownOver12.visible = false;
			waterdojoGameBtn2DownOver13.visible = false;
			waterdojoGameBtn2DownOver14.visible = false;
			waterdojoGameBtn2DownOver15.visible = false;
		});

		waterdojoGameBtn3.on("pointerover", () => {
			waterdojoGameBtn3DownOver.visible = true;
			waterdojoGameBtn3DownOver2.visible = true;
			waterdojoGameBtn3DownOver3.visible = true;
			waterdojoGameBtn3DownOver4.visible = true;
			waterdojoGameBtn3DownOver5.visible = true;
			waterdojoGameBtn3DownOver6.visible = true;
			waterdojoGameBtn3DownOver7.visible = true;
			waterdojoGameBtn3DownOver8.visible = true;
		});

		waterdojoGameBtn3.on("pointerout", () => {
			waterdojoGameBtn3DownOver.visible = false;
			waterdojoGameBtn3DownOver2.visible = false;
			waterdojoGameBtn3DownOver3.visible = false;
			waterdojoGameBtn3DownOver4.visible = false;
			waterdojoGameBtn3DownOver5.visible = false;
			waterdojoGameBtn3DownOver6.visible = false;
			waterdojoGameBtn3DownOver7.visible = false;
			waterdojoGameBtn3DownOver8.visible = false;
		});

		waterdojoGameBtn4.on("pointerover", () => {
			waterdojoGameBtn4DownOver.visible = true;
			waterdojoGameBtn4DownOver2.visible = true;
			waterdojoGameBtn4DownOver3.visible = true;
			waterdojoGameBtn4DownOver4.visible = true;
			waterdojoGameBtn4DownOver5.visible = true;
			waterdojoGameBtn4DownOver6.visible = true;
			waterdojoGameBtn4DownOver7.visible = true;
			waterdojoGameBtn4DownOver8.visible = true;
			waterdojoGameBtn4DownOver9.visible = true;
			waterdojoGameBtn4DownOver10.visible = true;
			waterdojoGameBtn4DownOver11.visible = true;
			// TODO: waterMatRollOver()
			// TODO: waterMatRollOver()
			// TODO: waterMatRollOver()
			// TODO: waterMatRollOver()
		});

		waterdojoGameBtn4.on("pointerout", () => {
			waterdojoGameBtn4DownOver.visible = false;
			waterdojoGameBtn4DownOver2.visible = false;
			waterdojoGameBtn4DownOver3.visible = false;
			waterdojoGameBtn4DownOver4.visible = false;
			waterdojoGameBtn4DownOver5.visible = false;
			waterdojoGameBtn4DownOver6.visible = false;
			waterdojoGameBtn4DownOver7.visible = false;
			waterdojoGameBtn4DownOver8.visible = false;
			waterdojoGameBtn4DownOver9.visible = false;
			waterdojoGameBtn4DownOver10.visible = false;
			waterdojoGameBtn4DownOver11.visible = false;
			// TODO: waterMatRollOut()
			// TODO: waterMatRollOut()
			// TODO: waterMatRollOut()
			// TODO: waterMatRollOut()
		});

		waterdojoCardsBtn.on("pointerover", () => {
			waterdojoCardsBtnUp.visible = false;
			waterdojoCardsBtnUp2.visible = false;
			waterdojoCardsBtnUp3.visible = false;
			waterdojoCardsBtnUp4.visible = false;
			waterdojoCardsBtnDownOver.visible = true;
			waterdojoCardsBtnDownOver2.visible = true;
			waterdojoCardsBtnDownOver3.visible = true;
			waterdojoCardsBtnDownOver4.visible = true;
		});

		waterdojoCardsBtn.on("pointerout", () => {
			waterdojoCardsBtnUp.visible = true;
			waterdojoCardsBtnUp2.visible = true;
			waterdojoCardsBtnUp3.visible = true;
			waterdojoCardsBtnUp4.visible = true;
			waterdojoCardsBtnDownOver.visible = false;
			waterdojoCardsBtnDownOver2.visible = false;
			waterdojoCardsBtnDownOver3.visible = false;
			waterdojoCardsBtnDownOver4.visible = false;
		});
		waterdojoCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		waterdojoSenseiBtn.on("pointerup", () => {
			walkToPoint(this, 760, 320);
		});

		waterdojoDojohideBtn.on("pointerup", () => {
			walkToPoint(this, 760, 770);
		});

		waterdojoGameBtn.on("pointerup", () => {
			walkToPoint(this, 340, 550);
		});

		waterdojoGameBtn3.on("pointerup", () => {
			walkToPoint(this, 530, 630);
		});

		waterdojoGameBtn2.on("pointerup", () => {
			walkToPoint(this, 1180, 550);
		});

		waterdojoGameBtn4.on("pointerup", () => {
			walkToPoint(this, 1000, 630);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_WATER_ROOM_MUSIC);

		setupWaterMats(this);
		this.hasDeck = false;
		sendGetNinjaPacket(true);

		super.createContent(this);
	}

	onNinjaData(packet) {
		this.hasDeck = packet.hasWaterDeck;
	}

	update() {
		super.update();
	}
}
