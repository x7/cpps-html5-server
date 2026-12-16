import { createAnimation } from "../../../../../../../shared/animations/animations";
import { addHint } from "../../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../../RoomScene";
import { createCollisionMap } from "../../roomSceneHelper.js";
import { SCENE_CLOSEUP_FIRE_INSTRUCTIONS, SCENE_CLOSEUP_FIRE_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_FIRE_DOJO } from "../../../../sceneNames";
import { onJoinRoomTrigger } from "../../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../../triggers/walkingTrigger";
import { DOJO_FIRE_ROOM_MUSIC } from "../../../../../audio/audioConstants";
import { onGameTrigger } from "../../../triggers/gameTrigger";
import { walkToPoint } from "../../../walkHelper";

export class FireDojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_FIRE_DOJO);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "firedojo",
			paths: ["assets/world/rooms/dojo/firedojo/firedojo.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "fire_dojo_walking_trigger",
			"paths": ["assets/world/rooms/dojo/firedojo/fire_dojo_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DOJO_FIRE_ROOM_MUSIC,
			"paths": ["assets/world/rooms/dojo/firedojo/firedojo_music.mp3"]
		});
	}

	createContent() {
		// firedojoWeatherEffects
		const firedojoWeatherEffects = this.add.image(-1520, -160, "firedojo", "DefineSprite_117");
		firedojoWeatherEffects.setOrigin(0, 0);

		// firedojoDistant
		const firedojoDistant = this.add.sprite(-21.5, 13, "firedojo", "DefineSprite_129/DefineSprite_129_0001");
		firedojoDistant.setOrigin(0, 0);

		// firedojoBackground144
		const firedojoBackground144 = this.add.sprite(1291.4, 63.4, "firedojo", "DefineSprite_144/DefineSprite_144_0001");
		firedojoBackground144.setOrigin(0, 0);

		// firedojoBackground145
		const firedojoBackground145 = this.add.sprite(235.8, 67.4, "firedojo", "DefineSprite_145/DefineSprite_145_0001");
		firedojoBackground145.setOrigin(0, 0);
		firedojoBackground145.scaleX = 1.0015;
		firedojoBackground145.scaleY = -1.0013;
		firedojoBackground145.angle = 180;

		// firedojoBackground163
		const firedojoBackground163 = this.add.image(-20, 35.7, "firedojo", "DefineSprite_163");
		firedojoBackground163.setOrigin(0, 0);

		// firedojoPosterBtnDownOver
		const firedojoPosterBtnDownOver = this.add.image(276.6, 276.6, "firedojo", "Shape_165");
		firedojoPosterBtnDownOver.setOrigin(0, 0);
		firedojoPosterBtnDownOver.visible = false;

		// firedojoPoster01
		const firedojoPoster01 = this.add.sprite(276.6, 275.8, "firedojo", "DefineSprite_175/DefineSprite_175_0001");
		firedojoPoster01.setOrigin(0, 0);

		// firedojoPosterBtn
		const firedojoPosterBtn = this.add.image(278, 275.8, "firedojo", "Shape_166");
		firedojoPosterBtn.setOrigin(0, 0);
		firedojoPosterBtn.alpha = 0.001;

		// firedojoPosterBtn2DownOver
		const firedojoPosterBtn2DownOver = this.add.image(1064.3, 286, "firedojo", "Shape_177");
		firedojoPosterBtn2DownOver.setOrigin(0, 0);
		firedojoPosterBtn2DownOver.visible = false;

		// firedojoPoster02
		const firedojoPoster02 = this.add.sprite(1064.3, 284.9, "firedojo", "DefineSprite_186/DefineSprite_186_0001");
		firedojoPoster02.setOrigin(0, 0);

		// firedojoPosterBtn2
		const firedojoPosterBtn2 = this.add.image(1065.5, 284.9, "firedojo", "Shape_178");
		firedojoPosterBtn2.setOrigin(0, 0);
		firedojoPosterBtn2.alpha = 0.001;

		// firedojoBackground188
		const firedojoBackground188 = this.add.image(1008, 236, "firedojo", "DefineSprite_188");
		firedojoBackground188.setOrigin(0, 0);

		// firedojoGameBtn
		const firedojoGameBtn = this.add.image(301.8, 465.5, "firedojo", "Shape_206");
		firedojoGameBtn.setOrigin(0, 0);
		firedojoGameBtn.alpha = 0.001;

		// firedojoGameBtnUp
		const firedojoGameBtnUp = this.add.image(308.6, 466.8, "firedojo", "DefineSprite_191");
		firedojoGameBtnUp.setOrigin(0, 0);

		// firedojoGameBtnDownOver
		const firedojoGameBtnDownOver = this.add.image(300.267, 463.8807, "firedojo", "DefineSprite_191");
		firedojoGameBtnDownOver.setOrigin(0, 0);
		firedojoGameBtnDownOver.scaleX = 1.05;
		firedojoGameBtnDownOver.scaleY = 1.05;
		firedojoGameBtnDownOver.visible = false;

		// firedojoGameBtnDownOver2
		const firedojoGameBtnDownOver2 = this.add.image(463.5438, 532.4073, "firedojo", "DefineSprite_195");
		firedojoGameBtnDownOver2.setOrigin(0, 0);
		firedojoGameBtnDownOver2.scaleX = 0.8133;
		firedojoGameBtnDownOver2.scaleY = 0.9908;
		firedojoGameBtnDownOver2.angle = 40.5444;
		firedojoGameBtnDownOver2.visible = false;

		// firedojoGameBtnDownOver3
		const firedojoGameBtnDownOver3 = this.add.image(413.6404, 509.7409, "firedojo", "DefineSprite_197");
		firedojoGameBtnDownOver3.setOrigin(0, 0);
		firedojoGameBtnDownOver3.scaleX = 1.0508;
		firedojoGameBtnDownOver3.scaleY = 0.7663;
		firedojoGameBtnDownOver3.angle = 16.7122;
		firedojoGameBtnDownOver3.visible = false;

		// firedojoGameBtnDownOver4
		const firedojoGameBtnDownOver4 = this.add.image(440.9464, 516.4701, "firedojo", "DefineSprite_199");
		firedojoGameBtnDownOver4.setOrigin(0, 0);
		firedojoGameBtnDownOver4.scaleX = 0.8981;
		firedojoGameBtnDownOver4.scaleY = 0.8982;
		firedojoGameBtnDownOver4.angle = 30.8133;
		firedojoGameBtnDownOver4.visible = false;

		// firedojoGameBtnDownOver5
		const firedojoGameBtnDownOver5 = this.add.image(512.6081, 518.5322, "firedojo", "DefineSprite_201");
		firedojoGameBtnDownOver5.setOrigin(0, 0);
		firedojoGameBtnDownOver5.scaleX = 0.8486;
		firedojoGameBtnDownOver5.scaleY = 0.8486;
		firedojoGameBtnDownOver5.angle = -143.876;
		firedojoGameBtnDownOver5.visible = false;

		// firedojoGameBtnDownOver6
		const firedojoGameBtnDownOver6 = this.add.image(534.5435, 530.3369, "firedojo", "DefineSprite_203");
		firedojoGameBtnDownOver6.setOrigin(0, 0);
		firedojoGameBtnDownOver6.scaleX = 0.9572;
		firedojoGameBtnDownOver6.scaleY = 0.7514;
		firedojoGameBtnDownOver6.angle = -154.768;
		firedojoGameBtnDownOver6.visible = false;

		// firedojoGameBtnDownOver7
		const firedojoGameBtnDownOver7 = this.add.image(475.64, 501.6042, "firedojo", "DefineSprite_205");
		firedojoGameBtnDownOver7.setOrigin(0, 0);
		firedojoGameBtnDownOver7.scaleX = 0.6485;
		firedojoGameBtnDownOver7.scaleY = 1.1077;
		firedojoGameBtnDownOver7.angle = -108.4985;
		firedojoGameBtnDownOver7.visible = false;

		// firedojoGameBtn2
		const firedojoGameBtn2 = this.add.image(1214.9, 465.7, "firedojo", "Shape_206");
		firedojoGameBtn2.setOrigin(0, 0);
		firedojoGameBtn2.scaleY = -1;
		firedojoGameBtn2.angle = 180;
		firedojoGameBtn2.alpha = 0.001;

		// firedojoGameBtn2Up
		const firedojoGameBtn2Up = this.add.image(1208.1, 467, "firedojo", "DefineSprite_191");
		firedojoGameBtn2Up.setOrigin(0, 0);
		firedojoGameBtn2Up.scaleY = -1;
		firedojoGameBtn2Up.angle = 180;

		// firedojoGameBtn2DownOver
		const firedojoGameBtn2DownOver = this.add.image(1216.433, 464.0807, "firedojo", "DefineSprite_191");
		firedojoGameBtn2DownOver.setOrigin(0, 0);
		firedojoGameBtn2DownOver.scaleX = 1.05;
		firedojoGameBtn2DownOver.scaleY = -1.05;
		firedojoGameBtn2DownOver.angle = 180;
		firedojoGameBtn2DownOver.visible = false;

		// firedojoGameBtn2DownOver2
		const firedojoGameBtn2DownOver2 = this.add.image(1053.1562, 532.6073, "firedojo", "DefineSprite_195");
		firedojoGameBtn2DownOver2.setOrigin(0, 0);
		firedojoGameBtn2DownOver2.scaleX = 0.8133;
		firedojoGameBtn2DownOver2.scaleY = -0.9908;
		firedojoGameBtn2DownOver2.angle = 139.4556;
		firedojoGameBtn2DownOver2.visible = false;

		// firedojoGameBtn2DownOver3
		const firedojoGameBtn2DownOver3 = this.add.image(1103.0596, 509.9409, "firedojo", "DefineSprite_197");
		firedojoGameBtn2DownOver3.setOrigin(0, 0);
		firedojoGameBtn2DownOver3.scaleX = 1.0508;
		firedojoGameBtn2DownOver3.scaleY = -0.7663;
		firedojoGameBtn2DownOver3.angle = 163.2878;
		firedojoGameBtn2DownOver3.visible = false;

		// firedojoGameBtn2DownOver4
		const firedojoGameBtn2DownOver4 = this.add.image(1075.7536, 516.6701, "firedojo", "DefineSprite_199");
		firedojoGameBtn2DownOver4.setOrigin(0, 0);
		firedojoGameBtn2DownOver4.scaleX = 0.8981;
		firedojoGameBtn2DownOver4.scaleY = -0.8982;
		firedojoGameBtn2DownOver4.angle = 149.1867;
		firedojoGameBtn2DownOver4.visible = false;

		// firedojoGameBtn2DownOver5
		const firedojoGameBtn2DownOver5 = this.add.image(1004.0919, 518.7322, "firedojo", "DefineSprite_201");
		firedojoGameBtn2DownOver5.setOrigin(0, 0);
		firedojoGameBtn2DownOver5.scaleX = 0.8486;
		firedojoGameBtn2DownOver5.scaleY = -0.8486;
		firedojoGameBtn2DownOver5.angle = -36.124;
		firedojoGameBtn2DownOver5.visible = false;

		// firedojoGameBtn2DownOver6
		const firedojoGameBtn2DownOver6 = this.add.image(982.1565, 530.5369, "firedojo", "DefineSprite_203");
		firedojoGameBtn2DownOver6.setOrigin(0, 0);
		firedojoGameBtn2DownOver6.scaleX = 0.9572;
		firedojoGameBtn2DownOver6.scaleY = -0.7514;
		firedojoGameBtn2DownOver6.angle = -25.232;
		firedojoGameBtn2DownOver6.visible = false;

		// firedojoGameBtn2DownOver7
		const firedojoGameBtn2DownOver7 = this.add.image(1041.06, 501.8042, "firedojo", "DefineSprite_205");
		firedojoGameBtn2DownOver7.setOrigin(0, 0);
		firedojoGameBtn2DownOver7.scaleX = 0.6485;
		firedojoGameBtn2DownOver7.scaleY = -1.1077;
		firedojoGameBtn2DownOver7.angle = -71.5015;
		firedojoGameBtn2DownOver7.visible = false;

		// firedojoGameBtn3
		const firedojoGameBtn3 = this.add.image(281.2, 677.5, "firedojo", "Shape_216");
		firedojoGameBtn3.setOrigin(0, 0);
		firedojoGameBtn3.alpha = 0.001;

		// firedojoGameBtn3Up
		const firedojoGameBtn3Up = this.add.image(286.7, 679.2, "firedojo", "DefineSprite_213");
		firedojoGameBtn3Up.setOrigin(0, 0);

		// firedojoGameBtn3DownOver
		const firedojoGameBtn3DownOver = this.add.image(279.6239, 675.9618, "firedojo", "DefineSprite_213");
		firedojoGameBtn3DownOver.setOrigin(0, 0);
		firedojoGameBtn3DownOver.scaleX = 1.04;
		firedojoGameBtn3DownOver.scaleY = 1.04;
		firedojoGameBtn3DownOver.visible = false;

		// firedojoGameBtn3Up2
		const firedojoGameBtn3Up2 = this.add.image(373.5, 709.4, "firedojo", "DefineSprite_215");
		firedojoGameBtn3Up2.setOrigin(0, 0);

		// firedojoGameBtn3DownOver2
		const firedojoGameBtn3DownOver2 = this.add.image(369.8701, 707.417, "firedojo", "DefineSprite_215");
		firedojoGameBtn3DownOver2.setOrigin(0, 0);
		firedojoGameBtn3DownOver2.scaleX = 1.04;
		firedojoGameBtn3DownOver2.scaleY = 1.04;
		firedojoGameBtn3DownOver2.visible = false;

		// firedojoGameBtn3DownOver3
		const firedojoGameBtn3DownOver3 = this.add.image(510.1946, 794.8424, "firedojo", "DefineSprite_203");
		firedojoGameBtn3DownOver3.setOrigin(0, 0);
		firedojoGameBtn3DownOver3.scaleX = 0.9083;
		firedojoGameBtn3DownOver3.scaleY = 1.0947;
		firedojoGameBtn3DownOver3.angle = -50.7879;
		firedojoGameBtn3DownOver3.visible = false;

		// firedojoGameBtn3DownOver4
		const firedojoGameBtn3DownOver4 = this.add.image(523.101, 778.8609, "firedojo", "DefineSprite_205");
		firedojoGameBtn3DownOver4.setOrigin(0, 0);
		firedojoGameBtn3DownOver4.scaleX = 0.9978;
		firedojoGameBtn3DownOver4.scaleY = 0.9978;
		firedojoGameBtn3DownOver4.angle = -38.3536;
		firedojoGameBtn3DownOver4.visible = false;

		// firedojoGameBtn3DownOver5
		const firedojoGameBtn3DownOver5 = this.add.image(542.629, 762.3299, "firedojo", "DefineSprite_201");
		firedojoGameBtn3DownOver5.setOrigin(0, 0);
		firedojoGameBtn3DownOver5.scaleX = 1.1204;
		firedojoGameBtn3DownOver5.scaleY = 0.8871;
		firedojoGameBtn3DownOver5.angle = -24.1222;
		firedojoGameBtn3DownOver5.visible = false;

		// firedojoGameBtn3DownOver6
		const firedojoGameBtn3DownOver6 = this.add.image(398.6991, 739.8066, "firedojo", "DefineSprite_203");
		firedojoGameBtn3DownOver6.setOrigin(0, 0);
		firedojoGameBtn3DownOver6.scaleX = 1.1097;
		firedojoGameBtn3DownOver6.scaleY = 0.8958;
		firedojoGameBtn3DownOver6.angle = 146.8571;
		firedojoGameBtn3DownOver6.visible = false;

		// firedojoGameBtn3DownOver7
		const firedojoGameBtn3DownOver7 = this.add.image(425.8729, 702.7295, "firedojo", "DefineSprite_199");
		firedojoGameBtn3DownOver7.setOrigin(0, 0);
		firedojoGameBtn3DownOver7.scaleX = 0.7905;
		firedojoGameBtn3DownOver7.scaleY = 1.2559;
		firedojoGameBtn3DownOver7.angle = 99.6849;
		firedojoGameBtn3DownOver7.visible = false;

		// firedojoGameBtn3DownOver8
		const firedojoGameBtn3DownOver8 = this.add.image(419.1126, 724.0729, "firedojo", "DefineSprite_201");
		firedojoGameBtn3DownOver8.setOrigin(0, 0);
		firedojoGameBtn3DownOver8.scaleX = 0.9977;
		firedojoGameBtn3DownOver8.scaleY = 0.9977;
		firedojoGameBtn3DownOver8.angle = 135.4034;
		firedojoGameBtn3DownOver8.visible = false;

		// firedojoGameBtn3DownOver9
		const firedojoGameBtn3DownOver9 = this.add.image(432.5288, 761.2472, "firedojo", "DefineSprite_195");
		firedojoGameBtn3DownOver9.setOrigin(0, 0);
		firedojoGameBtn3DownOver9.scaleX = 0.9121;
		firedojoGameBtn3DownOver9.scaleY = 1.0895;
		firedojoGameBtn3DownOver9.angle = -47.6179;
		firedojoGameBtn3DownOver9.visible = false;

		// firedojoGameBtn3DownOver10
		const firedojoGameBtn3DownOver10 = this.add.image(463.9866, 729.72, "firedojo", "DefineSprite_205");
		firedojoGameBtn3DownOver10.setOrigin(0, 0);
		firedojoGameBtn3DownOver10.scaleX = 1.1083;
		firedojoGameBtn3DownOver10.scaleY = 0.8961;
		firedojoGameBtn3DownOver10.angle = -17.5564;
		firedojoGameBtn3DownOver10.visible = false;

		// firedojoGameBtn3DownOver11
		const firedojoGameBtn3DownOver11 = this.add.image(500.535, 755.1035, "firedojo", "DefineSprite_197");
		firedojoGameBtn3DownOver11.setOrigin(0, 0);
		firedojoGameBtn3DownOver11.scaleX = 0.9935;
		firedojoGameBtn3DownOver11.scaleY = 0.9977;
		firedojoGameBtn3DownOver11.angle = 146.6814;
		firedojoGameBtn3DownOver11.visible = false;

		// firedojoGameBtn4
		const firedojoGameBtn4 = this.add.image(871.2, 677.5, "firedojo", "Shape_221");
		firedojoGameBtn4.setOrigin(0, 0);
		firedojoGameBtn4.alpha = 0.001;

		// firedojoGameBtn4Up
		const firedojoGameBtn4Up = this.add.image(1230.7, 679.2, "firedojo", "DefineSprite_213");
		firedojoGameBtn4Up.setOrigin(0, 0);
		firedojoGameBtn4Up.scaleY = -1;
		firedojoGameBtn4Up.angle = 180;

		// firedojoGameBtn4DownOver
		const firedojoGameBtn4DownOver = this.add.image(1237.7761, 675.9618, "firedojo", "DefineSprite_213");
		firedojoGameBtn4DownOver.setOrigin(0, 0);
		firedojoGameBtn4DownOver.scaleX = 1.04;
		firedojoGameBtn4DownOver.scaleY = -1.04;
		firedojoGameBtn4DownOver.angle = 180;
		firedojoGameBtn4DownOver.visible = false;

		// firedojoGameBtn4Up2
		const firedojoGameBtn4Up2 = this.add.image(941, 714.6, "firedojo", "DefineSprite_220");
		firedojoGameBtn4Up2.setOrigin(0, 0);

		// firedojoGameBtn4DownOver2
		const firedojoGameBtn4DownOver2 = this.add.image(936.5303, 712.7369, "firedojo", "DefineSprite_220");
		firedojoGameBtn4DownOver2.setOrigin(0, 0);
		firedojoGameBtn4DownOver2.scaleX = 1.04;
		firedojoGameBtn4DownOver2.scaleY = 1.04;
		firedojoGameBtn4DownOver2.visible = false;

		// firedojoGameBtn4DownOver3
		const firedojoGameBtn4DownOver3 = this.add.image(1095.6623, 768.5806, "firedojo", "DefineSprite_197");
		firedojoGameBtn4DownOver3.setOrigin(0, 0);
		firedojoGameBtn4DownOver3.scaleX = 0.8455;
		firedojoGameBtn4DownOver3.scaleY = 1.1735;
		firedojoGameBtn4DownOver3.angle = -62.2196;
		firedojoGameBtn4DownOver3.visible = false;

		// firedojoGameBtn4DownOver4
		const firedojoGameBtn4DownOver4 = this.add.image(1104.5334, 750.3825, "firedojo", "DefineSprite_201");
		firedojoGameBtn4DownOver4.setOrigin(0, 0);
		firedojoGameBtn4DownOver4.scaleX = 1.0365;
		firedojoGameBtn4DownOver4.scaleY = 0.9591;
		firedojoGameBtn4DownOver4.angle = -41.9179;
		firedojoGameBtn4DownOver4.visible = false;

		// firedojoGameBtn4DownOver5
		const firedojoGameBtn4DownOver5 = this.add.image(1124.8967, 735.0559, "firedojo", "DefineSprite_199");
		firedojoGameBtn4DownOver5.setOrigin(0, 0);
		firedojoGameBtn4DownOver5.scaleX = 1.201;
		firedojoGameBtn4DownOver5.scaleY = 0.8262;
		firedojoGameBtn4DownOver5.angle = -28.9917;
		firedojoGameBtn4DownOver5.visible = false;

		// firedojoGameBtn4DownOver6
		const firedojoGameBtn4DownOver6 = this.add.image(1007.0527, 740.3761, "firedojo", "DefineSprite_197");
		firedojoGameBtn4DownOver6.setOrigin(0, 0);
		firedojoGameBtn4DownOver6.scaleX = 0.8293;
		firedojoGameBtn4DownOver6.scaleY = 1.0836;
		firedojoGameBtn4DownOver6.angle = 133.0943;
		firedojoGameBtn4DownOver6.visible = false;

		// firedojoGameBtn4DownOver7
		const firedojoGameBtn4DownOver7 = this.add.image(974.1615, 766.2182, "firedojo", "DefineSprite_195");
		firedojoGameBtn4DownOver7.setOrigin(0, 0);
		firedojoGameBtn4DownOver7.scaleX = 1.1223;
		firedojoGameBtn4DownOver7.scaleY = 0.8002;
		firedojoGameBtn4DownOver7.angle = 158.4338;
		firedojoGameBtn4DownOver7.visible = false;

		// firedojoGameBtn4DownOver8
		const firedojoGameBtn4DownOver8 = this.add.image(993.4293, 754.1078, "firedojo", "DefineSprite_205");
		firedojoGameBtn4DownOver8.setOrigin(0, 0);
		firedojoGameBtn4DownOver8.scaleX = 0.9832;
		firedojoGameBtn4DownOver8.scaleY = 0.9147;
		firedojoGameBtn4DownOver8.angle = 148.0538;
		firedojoGameBtn4DownOver8.visible = false;

		// firedojoGameBtn4DownOver9
		const firedojoGameBtn4DownOver9 = this.add.image(1073.4923, 727.0303, "firedojo", "DefineSprite_203");
		firedojoGameBtn4DownOver9.setOrigin(0, 0);
		firedojoGameBtn4DownOver9.scaleX = 1.1786;
		firedojoGameBtn4DownOver9.scaleY = 0.7608;
		firedojoGameBtn4DownOver9.angle = 174.56;
		firedojoGameBtn4DownOver9.visible = false;

		// firedojoGameBtn4DownOver10
		const firedojoGameBtn4DownOver10 = this.add.image(1114.9085, 708.7775, "firedojo", "DefineSprite_195");
		firedojoGameBtn4DownOver10.setOrigin(0, 0);
		firedojoGameBtn4DownOver10.scaleX = 0.9094;
		firedojoGameBtn4DownOver10.scaleY = 0.9855;
		firedojoGameBtn4DownOver10.angle = 147.7979;
		firedojoGameBtn4DownOver10.visible = false;

		// firedojoGameBtn4DownOver11
		const firedojoGameBtn4DownOver11 = this.add.image(1098.0951, 720.5421, "firedojo", "DefineSprite_205");
		firedojoGameBtn4DownOver11.setOrigin(0, 0);
		firedojoGameBtn4DownOver11.scaleX = 1.089;
		firedojoGameBtn4DownOver11.scaleY = 0.8246;
		firedojoGameBtn4DownOver11.angle = 165.6715;
		firedojoGameBtn4DownOver11.visible = false;

		// firedojoGameBtn4DownOver12
		const firedojoGameBtn4DownOver12 = this.add.image(1015.1113, 772.6334, "firedojo", "DefineSprite_201");
		firedojoGameBtn4DownOver12.setOrigin(0, 0);
		firedojoGameBtn4DownOver12.scaleX = 1.0867;
		firedojoGameBtn4DownOver12.scaleY = 0.9146;
		firedojoGameBtn4DownOver12.angle = -20.7783;
		firedojoGameBtn4DownOver12.visible = false;

		// firedojoGameBtn4DownOver13
		const firedojoGameBtn4DownOver13 = this.add.image(997.8108, 781.1803, "firedojo", "DefineSprite_203");
		firedojoGameBtn4DownOver13.setOrigin(0, 0);
		firedojoGameBtn4DownOver13.scaleX = 0.9974;
		firedojoGameBtn4DownOver13.scaleY = 0.9975;
		firedojoGameBtn4DownOver13.angle = -28.8556;
		firedojoGameBtn4DownOver13.visible = false;

		// firedojoGameBtn4DownOver14
		const firedojoGameBtn4DownOver14 = this.add.image(982.5382, 793.7748, "firedojo", "DefineSprite_199");
		firedojoGameBtn4DownOver14.setOrigin(0, 0);
		firedojoGameBtn4DownOver14.scaleX = 0.9203;
		firedojoGameBtn4DownOver14.scaleY = 1.0801;
		firedojoGameBtn4DownOver14.angle = -36.9961;
		firedojoGameBtn4DownOver14.visible = false;

		// firedojo225
		const firedojo225 = this.add.image(580.2, 225.1, "firedojo", "DefineSprite_225");
		firedojo225.setOrigin(0, 0);

		// firedojo228
		const firedojo228 = this.add.sprite(596.8, 231.9, "firedojo", "DefineSprite_228/DefineSprite_228_0001");
		firedojo228.setOrigin(0, 0);
		firedojo228.scaleX = 1.0162;
		firedojo228.scaleY = 1.06;
		firedojo228.setTint(0xffa500);

		// firedojo230
		const firedojo230 = this.add.image(598.8, 123.6, "firedojo", "DefineSprite_230");
		firedojo230.setOrigin(0, 0);

		// firedojo233
		const firedojo233 = this.add.sprite(599.5, 206.3, "firedojo", "DefineSprite_233/DefineSprite_233_0001");
		firedojo233.setOrigin(0, 0);
		firedojo233.setTint(0xffb200);

		// firedojo235
		const firedojo235 = this.add.image(588.6, 236, "firedojo", "DefineSprite_235");
		firedojo235.setOrigin(0, 0);

		// firedojo241
		const firedojo241 = this.add.image(867.3, 176.4, "firedojo", "DefineSprite_241");
		firedojo241.setOrigin(0, 0);
		firedojo241.setDepth(121453);

		// firedojo243
		const firedojo243 = this.add.image(256.2, 499.6, "firedojo", "DefineSprite_243");
		firedojo243.setOrigin(0, 0);
		firedojo243.setDepth(121453);

		// firedojo2432
		const firedojo2432 = this.add.image(1262.2, 500.5, "firedojo", "DefineSprite_243");
		firedojo2432.setOrigin(0, 0);
		firedojo2432.scaleX = 1.0109;
		firedojo2432.scaleY = -1.0016;
		firedojo2432.angle = 180;
		firedojo2432.setDepth(121453);

		// firedojo246
		const firedojo246 = this.add.image(467.7, 302.5, "firedojo", "DefineSprite_246");
		firedojo246.setOrigin(0, 0);
		firedojo246.setDepth(167370);

		// firedojo2433
		const firedojo2433 = this.add.image(541.1, 415.6, "firedojo", "DefineSprite_243");
		firedojo2433.setOrigin(0, 0);
		firedojo2433.setDepth(167370);

		// firedojo2434
		const firedojo2434 = this.add.image(978.8, 416.2, "firedojo", "DefineSprite_243");
		firedojo2434.setOrigin(0, 0);
		firedojo2434.scaleX = 1.0109;
		firedojo2434.scaleY = -1.0016;
		firedojo2434.angle = 180;
		firedojo2434.setDepth(167370);

		// firedojo2435
		const firedojo2435 = this.add.image(1294.5, 717.6, "firedojo", "DefineSprite_243");
		firedojo2435.setOrigin(0, 0);
		firedojo2435.scaleX = 1.0109;
		firedojo2435.scaleY = -1.0016;
		firedojo2435.angle = 180;
		firedojo2435.setDepth(167370);

		// firedojo2436
		const firedojo2436 = this.add.image(986.2, 818.5, "firedojo", "DefineSprite_243");
		firedojo2436.setOrigin(0, 0);
		firedojo2436.scaleX = 1.0109;
		firedojo2436.scaleY = -1.0016;
		firedojo2436.angle = 180;
		firedojo2436.setDepth(167370);

		// firedojo2437
		const firedojo2437 = this.add.image(231.2, 721.6, "firedojo", "DefineSprite_243");
		firedojo2437.setOrigin(0, 0);
		firedojo2437.setDepth(167370);

		// firedojo2438
		const firedojo2438 = this.add.image(516.5, 814.2, "firedojo", "DefineSprite_243");
		firedojo2438.setOrigin(0, 0);
		firedojo2438.setDepth(167370);

		// firedojo249
		const firedojo249 = this.add.image(196.4, 540.5, "firedojo", "DefineSprite_249");
		firedojo249.setOrigin(0, 0);
		firedojo249.setDepth(271112);

		// firedojoSenseiBtnDownOver
		const firedojoSenseiBtnDownOver = this.add.image(633.2, 54.7, "firedojo", "Shape_259");
		firedojoSenseiBtnDownOver.setOrigin(0, 0);
		firedojoSenseiBtnDownOver.visible = false;
		firedojoSenseiBtnDownOver.setDepth(88378);

		// firedojoSensei
		const firedojoSensei = this.add.sprite(633.2, 51.3, "firedojo", "DefineSprite_275/DefineSprite_275_0001");
		firedojoSensei.setOrigin(0, 0);
		firedojoSensei.setDepth(88378);

		// firedojoSenseiBtn
		const firedojoSenseiBtn = this.add.image(633.9, 51.3, "firedojo", "Shape_260");
		firedojoSenseiBtn.setOrigin(0, 0);
		firedojoSenseiBtn.alpha = 0.001;
		firedojoSenseiBtn.setDepth(88378);

		// firedojoForeground296
		const firedojoForeground296 = this.add.image(-20, 483.5, "firedojo", "DefineSprite_296");
		firedojoForeground296.setOrigin(0, 0);
		firedojoForeground296.setDepth(900001);

		// firedojoCardsBtn
		const firedojoCardsBtn = this.add.image(1343.9, 815.3, "firedojo", "Shape_306");
		firedojoCardsBtn.setOrigin(0, 0);
		firedojoCardsBtn.alpha = 0.001;
		firedojoCardsBtn.setDepth(950000);

		// firedojoCardsBtnUp
		const firedojoCardsBtnUp = this.add.image(1351.5, 821, "firedojo", "Shape_298");
		firedojoCardsBtnUp.setOrigin(0, 0);
		firedojoCardsBtnUp.setDepth(950000);

		// firedojoCardsBtnDownOver
		const firedojoCardsBtnDownOver = this.add.image(1345.2, 818.6, "firedojo", "Shape_305");
		firedojoCardsBtnDownOver.setOrigin(0, 0);
		firedojoCardsBtnDownOver.visible = false;
		firedojoCardsBtnDownOver.setDepth(950000);

		// firedojoCardsBtnUp2
		const firedojoCardsBtnUp2 = this.add.image(1358.5, 833.8, "firedojo", "DefineSprite_300");
		firedojoCardsBtnUp2.setOrigin(0, 0);
		firedojoCardsBtnUp2.setDepth(950000);

		// firedojoCardsBtnDownOver2
		const firedojoCardsBtnDownOver2 = this.add.image(1352.1868, 831.7356, "firedojo", "DefineSprite_300");
		firedojoCardsBtnDownOver2.setOrigin(0, 0);
		firedojoCardsBtnDownOver2.scaleX = 1.05;
		firedojoCardsBtnDownOver2.scaleY = 1.05;
		firedojoCardsBtnDownOver2.angle = 0.0008;
		firedojoCardsBtnDownOver2.visible = false;
		firedojoCardsBtnDownOver2.setDepth(950000);

		// firedojoCardsBtnUp3
		const firedojoCardsBtnUp3 = this.add.image(1394, 828, "firedojo", "DefineSprite_302");
		firedojoCardsBtnUp3.setOrigin(0, 0);
		firedojoCardsBtnUp3.setDepth(950000);

		// firedojoCardsBtnDownOver3
		const firedojoCardsBtnDownOver3 = this.add.image(1392.6403, 825.5904, "firedojo", "DefineSprite_302");
		firedojoCardsBtnDownOver3.setOrigin(0, 0);
		firedojoCardsBtnDownOver3.scaleX = 1.05;
		firedojoCardsBtnDownOver3.scaleY = 1.05;
		firedojoCardsBtnDownOver3.visible = false;
		firedojoCardsBtnDownOver3.setDepth(950000);

		// firedojoCardsBtnUp4
		const firedojoCardsBtnUp4 = this.add.image(1410.4, 835.9, "firedojo", "DefineSprite_304");
		firedojoCardsBtnUp4.setOrigin(0, 0);
		firedojoCardsBtnUp4.setDepth(950000);

		// firedojoCardsBtnDownOver4
		const firedojoCardsBtnDownOver4 = this.add.image(1413.031, 833.8812, "firedojo", "DefineSprite_304");
		firedojoCardsBtnDownOver4.setOrigin(0, 0);
		firedojoCardsBtnDownOver4.scaleX = 1.05;
		firedojoCardsBtnDownOver4.scaleY = 1.05;
		firedojoCardsBtnDownOver4.visible = false;
		firedojoCardsBtnDownOver4.setDepth(950000);

		// firedojoSensei2
		const firedojoSensei2 = this.add.image(651.9, 238, "firedojo", "DefineSprite_310");
		firedojoSensei2.setOrigin(0, 0);
		firedojoSensei2.visible = false;
		firedojoSensei2.setDepth(88378);

		// firedojoDojohide
		const firedojoDojohide = this.add.image(1259.1, 526.6, "firedojo", "DefineSprite_312");
		firedojoDojohide.setOrigin(0, 0);
		firedojoDojohide.visible = false;
		firedojoDojohide.setDepth(88378);

		// firedojoWaddle300
		const firedojoWaddle300 = this.add.image(305, 465, "firedojo", "DefineSprite_314");
		firedojoWaddle300.setOrigin(0, 0);
		firedojoWaddle300.visible = false;
		firedojoWaddle300.setDepth(217237);

		// firedojoWaddle301
		const firedojoWaddle301 = this.add.image(852.4, 465.4, "firedojo", "DefineSprite_316");
		firedojoWaddle301.setOrigin(0, 0);
		firedojoWaddle301.visible = false;
		firedojoWaddle301.setDepth(217520);

		// firedojoWaddle303
		const firedojoWaddle303 = this.add.image(853, 671, "firedojo", "DefineSprite_318");
		firedojoWaddle303.setOrigin(0, 0);
		firedojoWaddle303.visible = false;
		firedojoWaddle303.setDepth(325526);

		// firedojoWaddle302
		const firedojoWaddle302 = this.add.image(271.4, 663, "firedojo", "DefineSprite_320");
		firedojoWaddle302.setOrigin(0, 0);
		firedojoWaddle302.visible = false;
		firedojoWaddle302.setDepth(325231);

		// firedojoBlock
		const firedojoBlock = this.add.image(0, 0, "firedojo", "DefineSprite_323");
		firedojoBlock.setOrigin(0, 0);
		firedojoBlock.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "firedojo_background_144_animation",
			"phaserAnimationKey": "firedojo_background_144_animation_play",
			"textureKey": "firedojo",
			"framePrefix": "DefineSprite_144/DefineSprite_144_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "firedojo_background_145_animation",
			"phaserAnimationKey": "firedojo_background_145_animation_play",
			"textureKey": "firedojo",
			"framePrefix": "DefineSprite_145/DefineSprite_145_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "firedojo_228_animation",
			"phaserAnimationKey": "firedojo_228_animation_play",
			"textureKey": "firedojo",
			"framePrefix": "DefineSprite_228/DefineSprite_228_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "firedojo_233_animation",
			"phaserAnimationKey": "firedojo_233_animation_play",
			"textureKey": "firedojo",
			"framePrefix": "DefineSprite_233/DefineSprite_233_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		firedojoBackground144.play("firedojo_background_144_animation_play");
		firedojoBackground145.play("firedojo_background_145_animation_play");
		firedojo228.play("firedojo_228_animation_play");
		firedojo233.play("firedojo_233_animation_play");
		// Creating animations ends here

		// fireDojoWalkingTrigger
		const fireDojoWalkingTrigger = this.physics.add.sprite(756, 471, "fire_dojo_walking_trigger");
		fireDojoWalkingTrigger.alpha = 0.001;
		fireDojoWalkingTrigger.alphaTopLeft = 0.001;
		fireDojoWalkingTrigger.alphaTopRight = 0.001;
		fireDojoWalkingTrigger.alphaBottomLeft = 0.001;
		fireDojoWalkingTrigger.alphaBottomRight = 0.001;
		fireDojoWalkingTrigger.body.setSize(1520, 960, false);

		// fireDojoDojoTrigger
		const fireDojoDojoTrigger = this.add.rectangle(1451, 579, 128, 128);
		fireDojoDojoTrigger.scaleX = 0.7611245540060891;
		fireDojoDojoTrigger.scaleY = 1.3917970487386522;
		fireDojoDojoTrigger.alpha = 0.001;
		fireDojoDojoTrigger.isFilled = true;
		this.physics.add.existing(fireDojoDojoTrigger);

		this.collisionMap = createCollisionMap(this, 756, 471, "fire_dojo_walking_trigger");

		// firedojoWaddle300GameTrigger
		const firedojoWaddle300GameTrigger = this.add.rectangle(483.5, 531, 357, 132);
		firedojoWaddle300GameTrigger.alpha = 0.001;
		firedojoWaddle300GameTrigger.isFilled = true;
		this.physics.add.existing(firedojoWaddle300GameTrigger);

		// firedojoWaddle301GameTrigger
		const firedojoWaddle301GameTrigger = this.add.rectangle(1030.9, 531.4, 357, 132);
		firedojoWaddle301GameTrigger.alpha = 0.001;
		firedojoWaddle301GameTrigger.isFilled = true;
		this.physics.add.existing(firedojoWaddle301GameTrigger);

		// firedojoWaddle302GameTrigger
		const firedojoWaddle302GameTrigger = this.add.rectangle(464.8, 762.4, 386.9, 198.7);
		firedojoWaddle302GameTrigger.alpha = 0.001;
		firedojoWaddle302GameTrigger.isFilled = true;
		this.physics.add.existing(firedojoWaddle302GameTrigger);

		// firedojoWaddle303GameTrigger
		const firedojoWaddle303GameTrigger = this.add.rectangle(1046.5, 764.5, 386.9, 186.9);
		firedojoWaddle303GameTrigger.alpha = 0.001;
		firedojoWaddle303GameTrigger.isFilled = true;
		this.physics.add.existing(firedojoWaddle303GameTrigger);

		// Setting triggers starts here
		this.triggers.push([fireDojoWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([fireDojoDojoTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO, 360, 540);
		}]);
		this.triggers.push([firedojoWaddle300GameTrigger, () => {
			onGameTrigger(this, "firedojo_waddle300_game_trigger");
		}]);

		this.triggers.push([firedojoWaddle301GameTrigger, () => {
			onGameTrigger(this, "firedojo_waddle301_game_trigger");
		}]);

		this.triggers.push([firedojoWaddle302GameTrigger, () => {
			onGameTrigger(this, "firedojo_waddle302_game_trigger");
		}]);

		this.triggers.push([firedojoWaddle303GameTrigger, () => {
			onGameTrigger(this, "firedojo_waddle303_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		firedojoPosterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoPosterBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoSenseiBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojoCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, firedojoGameBtn, "w.app.hint.cjfire", 475.3, 469.2);
		addHint(this, firedojoGameBtn2, "w.app.hint.cjfire", 1041.4, 469.4);
		addHint(this, firedojoGameBtn3, "w.app.hint.cjfire", 463.7, 704.2);
		addHint(this, firedojoGameBtn4, "w.app.hint.cjfire", 1053.7, 704.2);

		firedojoPosterBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FIRE_LEGEND);
		});

		firedojoPosterBtn2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
		});

		firedojoPosterBtn.on("pointerover", () => {
			firedojoPosterBtnDownOver.visible = true;
		});

		firedojoPosterBtn.on("pointerout", () => {
			firedojoPosterBtnDownOver.visible = false;
		});

		firedojoPosterBtn2.on("pointerover", () => {
			firedojoPosterBtn2DownOver.visible = true;
		});

		firedojoPosterBtn2.on("pointerout", () => {
			firedojoPosterBtn2DownOver.visible = false;
		});

		firedojoGameBtn.on("pointerover", () => {
			firedojoGameBtnUp.visible = false;
			firedojoGameBtnDownOver.visible = true;
			firedojoGameBtnDownOver2.visible = true;
			firedojoGameBtnDownOver3.visible = true;
			firedojoGameBtnDownOver4.visible = true;
			firedojoGameBtnDownOver5.visible = true;
			firedojoGameBtnDownOver6.visible = true;
			firedojoGameBtnDownOver7.visible = true;
		});

		firedojoGameBtn.on("pointerout", () => {
			firedojoGameBtnUp.visible = true;
			firedojoGameBtnDownOver.visible = false;
			firedojoGameBtnDownOver2.visible = false;
			firedojoGameBtnDownOver3.visible = false;
			firedojoGameBtnDownOver4.visible = false;
			firedojoGameBtnDownOver5.visible = false;
			firedojoGameBtnDownOver6.visible = false;
			firedojoGameBtnDownOver7.visible = false;
		});

		firedojoGameBtn2.on("pointerover", () => {
			firedojoGameBtn2Up.visible = false;
			firedojoGameBtn2DownOver.visible = true;
			firedojoGameBtn2DownOver2.visible = true;
			firedojoGameBtn2DownOver3.visible = true;
			firedojoGameBtn2DownOver4.visible = true;
			firedojoGameBtn2DownOver5.visible = true;
			firedojoGameBtn2DownOver6.visible = true;
			firedojoGameBtn2DownOver7.visible = true;
		});

		firedojoGameBtn2.on("pointerout", () => {
			firedojoGameBtn2Up.visible = true;
			firedojoGameBtn2DownOver.visible = false;
			firedojoGameBtn2DownOver2.visible = false;
			firedojoGameBtn2DownOver3.visible = false;
			firedojoGameBtn2DownOver4.visible = false;
			firedojoGameBtn2DownOver5.visible = false;
			firedojoGameBtn2DownOver6.visible = false;
			firedojoGameBtn2DownOver7.visible = false;
		});

		firedojoGameBtn3.on("pointerover", () => {
			firedojoGameBtn3Up.visible = false;
			firedojoGameBtn3Up2.visible = false;
			firedojoGameBtn3DownOver.visible = true;
			firedojoGameBtn3DownOver2.visible = true;
			firedojoGameBtn3DownOver3.visible = true;
			firedojoGameBtn3DownOver4.visible = true;
			firedojoGameBtn3DownOver5.visible = true;
			firedojoGameBtn3DownOver6.visible = true;
			firedojoGameBtn3DownOver7.visible = true;
			firedojoGameBtn3DownOver8.visible = true;
			firedojoGameBtn3DownOver9.visible = true;
			firedojoGameBtn3DownOver10.visible = true;
			firedojoGameBtn3DownOver11.visible = true;
		});

		firedojoGameBtn3.on("pointerout", () => {
			firedojoGameBtn3Up.visible = true;
			firedojoGameBtn3Up2.visible = true;
			firedojoGameBtn3DownOver.visible = false;
			firedojoGameBtn3DownOver2.visible = false;
			firedojoGameBtn3DownOver3.visible = false;
			firedojoGameBtn3DownOver4.visible = false;
			firedojoGameBtn3DownOver5.visible = false;
			firedojoGameBtn3DownOver6.visible = false;
			firedojoGameBtn3DownOver7.visible = false;
			firedojoGameBtn3DownOver8.visible = false;
			firedojoGameBtn3DownOver9.visible = false;
			firedojoGameBtn3DownOver10.visible = false;
			firedojoGameBtn3DownOver11.visible = false;
		});

		firedojoGameBtn4.on("pointerover", () => {
			firedojoGameBtn4Up.visible = false;
			firedojoGameBtn4Up2.visible = false;
			firedojoGameBtn4DownOver.visible = true;
			firedojoGameBtn4DownOver2.visible = true;
			firedojoGameBtn4DownOver3.visible = true;
			firedojoGameBtn4DownOver4.visible = true;
			firedojoGameBtn4DownOver5.visible = true;
			firedojoGameBtn4DownOver6.visible = true;
			firedojoGameBtn4DownOver7.visible = true;
			firedojoGameBtn4DownOver8.visible = true;
			firedojoGameBtn4DownOver9.visible = true;
			firedojoGameBtn4DownOver10.visible = true;
			firedojoGameBtn4DownOver11.visible = true;
			firedojoGameBtn4DownOver12.visible = true;
			firedojoGameBtn4DownOver13.visible = true;
			firedojoGameBtn4DownOver14.visible = true;
		});

		firedojoGameBtn4.on("pointerout", () => {
			firedojoGameBtn4Up.visible = true;
			firedojoGameBtn4Up2.visible = true;
			firedojoGameBtn4DownOver.visible = false;
			firedojoGameBtn4DownOver2.visible = false;
			firedojoGameBtn4DownOver3.visible = false;
			firedojoGameBtn4DownOver4.visible = false;
			firedojoGameBtn4DownOver5.visible = false;
			firedojoGameBtn4DownOver6.visible = false;
			firedojoGameBtn4DownOver7.visible = false;
			firedojoGameBtn4DownOver8.visible = false;
			firedojoGameBtn4DownOver9.visible = false;
			firedojoGameBtn4DownOver10.visible = false;
			firedojoGameBtn4DownOver11.visible = false;
			firedojoGameBtn4DownOver12.visible = false;
			firedojoGameBtn4DownOver13.visible = false;
			firedojoGameBtn4DownOver14.visible = false;
		});

		firedojoSenseiBtn.on("pointerover", () => {
			firedojoSenseiBtnDownOver.visible = true;
		});

		firedojoSenseiBtn.on("pointerout", () => {
			firedojoSenseiBtnDownOver.visible = false;
		});

		firedojoCardsBtn.on("pointerover", () => {
			firedojoCardsBtnUp.visible = false;
			firedojoCardsBtnUp2.visible = false;
			firedojoCardsBtnUp3.visible = false;
			firedojoCardsBtnUp4.visible = false;
			firedojoCardsBtnDownOver.visible = true;
			firedojoCardsBtnDownOver2.visible = true;
			firedojoCardsBtnDownOver3.visible = true;
			firedojoCardsBtnDownOver4.visible = true;
		});

		firedojoCardsBtn.on("pointerout", () => {
			firedojoCardsBtnUp.visible = true;
			firedojoCardsBtnUp2.visible = true;
			firedojoCardsBtnUp3.visible = true;
			firedojoCardsBtnUp4.visible = true;
			firedojoCardsBtnDownOver.visible = false;
			firedojoCardsBtnDownOver2.visible = false;
			firedojoCardsBtnDownOver3.visible = false;
			firedojoCardsBtnDownOver4.visible = false;
		});
		firedojoCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		firedojoSenseiBtn.on("pointerup", () => {
			walkToPoint(this, 760, 320);
		});

		firedojoGameBtn.on("pointerup", () => {
			walkToPoint(this, 470, 520);
		});

		firedojoGameBtn2.on("pointerup", () => {
			walkToPoint(this, 1040, 520);
		});

		firedojoGameBtn3.on("pointerup", () => {
			walkToPoint(this, 460, 760);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_FIRE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
