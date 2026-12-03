import { createAnimation } from "../../../../../../animations/animations";
import { addHint } from "../../../../hintHelper";
import { ASSET_TYPES } from "../../../../../assets/assetTypes";
import { RoomScene } from "../../RoomScene";
import { SCENE_CLOSEUP_FIRE_INSTRUCTIONS, SCENE_CLOSEUP_FIRE_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_FIRE_DOJO } from "../../../../sceneNames";
import { onJoinRoomTrigger } from "../../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../../triggers/walkingTrigger";
import { DOJO_FIRE_ROOM_MUSIC } from "../../../../../audio/audioConstants";
import { onGameTrigger } from "../../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "firedojo",
			paths: ["assets/world/rooms/dojo/firedojo/firedojo-pack.json"]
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
		// firedojo_weather_effects
		const firedojo_weather_effects = this.add.image(-1520, -160, "firedojo", "DefineSprite_117");
		firedojo_weather_effects.setOrigin(0, 0);

		// firedojo_distant
		const firedojo_distant = this.add.sprite(-21.5, 13, "firedojo", "DefineSprite_129/DefineSprite_129_0001");
		firedojo_distant.setOrigin(0, 0);

		// firedojo_background_144
		const firedojo_background_144 = this.add.sprite(1291.4, 63.4, "firedojo", "DefineSprite_144/DefineSprite_144_0001");
		firedojo_background_144.setOrigin(0, 0);

		// firedojo_background_145
		const firedojo_background_145 = this.add.sprite(235.8, 67.4, "firedojo", "DefineSprite_145/DefineSprite_145_0001");
		firedojo_background_145.setOrigin(0, 0);
		firedojo_background_145.scaleX = 1.0015;
		firedojo_background_145.scaleY = -1.0013;
		firedojo_background_145.angle = 180;

		// firedojo_background_163
		const firedojo_background_163 = this.add.image(-20, 35.7, "firedojo", "DefineSprite_163");
		firedojo_background_163.setOrigin(0, 0);

		// firedojo_poster_btn_down_over
		const firedojo_poster_btn_down_over = this.add.image(276.6, 276.6, "firedojo", "Shape_165");
		firedojo_poster_btn_down_over.setOrigin(0, 0);
		firedojo_poster_btn_down_over.visible = false;

		// firedojo_poster01
		const firedojo_poster01 = this.add.sprite(276.6, 275.8, "firedojo", "DefineSprite_175/DefineSprite_175_0001");
		firedojo_poster01.setOrigin(0, 0);

		// firedojo_poster_btn
		const firedojo_poster_btn = this.add.image(278, 275.8, "firedojo", "Shape_166");
		firedojo_poster_btn.setOrigin(0, 0);
		firedojo_poster_btn.alpha = 0.001;

		// firedojo_poster_btn_2_down_over
		const firedojo_poster_btn_2_down_over = this.add.image(1064.3, 286, "firedojo", "Shape_177");
		firedojo_poster_btn_2_down_over.setOrigin(0, 0);
		firedojo_poster_btn_2_down_over.visible = false;

		// firedojo_poster02
		const firedojo_poster02 = this.add.sprite(1064.3, 284.9, "firedojo", "DefineSprite_186/DefineSprite_186_0001");
		firedojo_poster02.setOrigin(0, 0);

		// firedojo_poster_btn_2
		const firedojo_poster_btn_2 = this.add.image(1065.5, 284.9, "firedojo", "Shape_178");
		firedojo_poster_btn_2.setOrigin(0, 0);
		firedojo_poster_btn_2.alpha = 0.001;

		// firedojo_background_188
		const firedojo_background_188 = this.add.image(1008, 236, "firedojo", "DefineSprite_188");
		firedojo_background_188.setOrigin(0, 0);

		// firedojo_game_btn
		const firedojo_game_btn = this.add.image(301.8, 465.5, "firedojo", "Shape_206");
		firedojo_game_btn.setOrigin(0, 0);
		firedojo_game_btn.alpha = 0.001;

		// firedojo_game_btn_up
		const firedojo_game_btn_up = this.add.image(308.6, 466.8, "firedojo", "DefineSprite_191");
		firedojo_game_btn_up.setOrigin(0, 0);

		// firedojo_game_btn_down_over
		const firedojo_game_btn_down_over = this.add.image(300.267, 463.8807, "firedojo", "DefineSprite_191");
		firedojo_game_btn_down_over.setOrigin(0, 0);
		firedojo_game_btn_down_over.scaleX = 1.05;
		firedojo_game_btn_down_over.scaleY = 1.05;
		firedojo_game_btn_down_over.visible = false;

		// firedojo_game_btn_down_over_2
		const firedojo_game_btn_down_over_2 = this.add.image(463.5438, 532.4073, "firedojo", "DefineSprite_195");
		firedojo_game_btn_down_over_2.setOrigin(0, 0);
		firedojo_game_btn_down_over_2.scaleX = 0.8133;
		firedojo_game_btn_down_over_2.scaleY = 0.9908;
		firedojo_game_btn_down_over_2.angle = 40.5444;
		firedojo_game_btn_down_over_2.visible = false;

		// firedojo_game_btn_down_over_3
		const firedojo_game_btn_down_over_3 = this.add.image(413.6404, 509.7409, "firedojo", "DefineSprite_197");
		firedojo_game_btn_down_over_3.setOrigin(0, 0);
		firedojo_game_btn_down_over_3.scaleX = 1.0508;
		firedojo_game_btn_down_over_3.scaleY = 0.7663;
		firedojo_game_btn_down_over_3.angle = 16.7122;
		firedojo_game_btn_down_over_3.visible = false;

		// firedojo_game_btn_down_over_4
		const firedojo_game_btn_down_over_4 = this.add.image(440.9464, 516.4701, "firedojo", "DefineSprite_199");
		firedojo_game_btn_down_over_4.setOrigin(0, 0);
		firedojo_game_btn_down_over_4.scaleX = 0.8981;
		firedojo_game_btn_down_over_4.scaleY = 0.8982;
		firedojo_game_btn_down_over_4.angle = 30.8133;
		firedojo_game_btn_down_over_4.visible = false;

		// firedojo_game_btn_down_over_5
		const firedojo_game_btn_down_over_5 = this.add.image(512.6081, 518.5322, "firedojo", "DefineSprite_201");
		firedojo_game_btn_down_over_5.setOrigin(0, 0);
		firedojo_game_btn_down_over_5.scaleX = 0.8486;
		firedojo_game_btn_down_over_5.scaleY = 0.8486;
		firedojo_game_btn_down_over_5.angle = -143.876;
		firedojo_game_btn_down_over_5.visible = false;

		// firedojo_game_btn_down_over_6
		const firedojo_game_btn_down_over_6 = this.add.image(534.5435, 530.3369, "firedojo", "DefineSprite_203");
		firedojo_game_btn_down_over_6.setOrigin(0, 0);
		firedojo_game_btn_down_over_6.scaleX = 0.9572;
		firedojo_game_btn_down_over_6.scaleY = 0.7514;
		firedojo_game_btn_down_over_6.angle = -154.768;
		firedojo_game_btn_down_over_6.visible = false;

		// firedojo_game_btn_down_over_7
		const firedojo_game_btn_down_over_7 = this.add.image(475.64, 501.6042, "firedojo", "DefineSprite_205");
		firedojo_game_btn_down_over_7.setOrigin(0, 0);
		firedojo_game_btn_down_over_7.scaleX = 0.6485;
		firedojo_game_btn_down_over_7.scaleY = 1.1077;
		firedojo_game_btn_down_over_7.angle = -108.4985;
		firedojo_game_btn_down_over_7.visible = false;

		// firedojo_game_btn_2
		const firedojo_game_btn_2 = this.add.image(1214.9, 465.7, "firedojo", "Shape_206");
		firedojo_game_btn_2.setOrigin(0, 0);
		firedojo_game_btn_2.scaleY = -1;
		firedojo_game_btn_2.angle = 180;
		firedojo_game_btn_2.alpha = 0.001;

		// firedojo_game_btn_2_up
		const firedojo_game_btn_2_up = this.add.image(1208.1, 467, "firedojo", "DefineSprite_191");
		firedojo_game_btn_2_up.setOrigin(0, 0);
		firedojo_game_btn_2_up.scaleY = -1;
		firedojo_game_btn_2_up.angle = 180;

		// firedojo_game_btn_2_down_over
		const firedojo_game_btn_2_down_over = this.add.image(1216.433, 464.0807, "firedojo", "DefineSprite_191");
		firedojo_game_btn_2_down_over.setOrigin(0, 0);
		firedojo_game_btn_2_down_over.scaleX = 1.05;
		firedojo_game_btn_2_down_over.scaleY = -1.05;
		firedojo_game_btn_2_down_over.angle = 180;
		firedojo_game_btn_2_down_over.visible = false;

		// firedojo_game_btn_2_down_over_2
		const firedojo_game_btn_2_down_over_2 = this.add.image(1053.1562, 532.6073, "firedojo", "DefineSprite_195");
		firedojo_game_btn_2_down_over_2.setOrigin(0, 0);
		firedojo_game_btn_2_down_over_2.scaleX = 0.8133;
		firedojo_game_btn_2_down_over_2.scaleY = -0.9908;
		firedojo_game_btn_2_down_over_2.angle = 139.4556;
		firedojo_game_btn_2_down_over_2.visible = false;

		// firedojo_game_btn_2_down_over_3
		const firedojo_game_btn_2_down_over_3 = this.add.image(1103.0596, 509.9409, "firedojo", "DefineSprite_197");
		firedojo_game_btn_2_down_over_3.setOrigin(0, 0);
		firedojo_game_btn_2_down_over_3.scaleX = 1.0508;
		firedojo_game_btn_2_down_over_3.scaleY = -0.7663;
		firedojo_game_btn_2_down_over_3.angle = 163.2878;
		firedojo_game_btn_2_down_over_3.visible = false;

		// firedojo_game_btn_2_down_over_4
		const firedojo_game_btn_2_down_over_4 = this.add.image(1075.7536, 516.6701, "firedojo", "DefineSprite_199");
		firedojo_game_btn_2_down_over_4.setOrigin(0, 0);
		firedojo_game_btn_2_down_over_4.scaleX = 0.8981;
		firedojo_game_btn_2_down_over_4.scaleY = -0.8982;
		firedojo_game_btn_2_down_over_4.angle = 149.1867;
		firedojo_game_btn_2_down_over_4.visible = false;

		// firedojo_game_btn_2_down_over_5
		const firedojo_game_btn_2_down_over_5 = this.add.image(1004.0919, 518.7322, "firedojo", "DefineSprite_201");
		firedojo_game_btn_2_down_over_5.setOrigin(0, 0);
		firedojo_game_btn_2_down_over_5.scaleX = 0.8486;
		firedojo_game_btn_2_down_over_5.scaleY = -0.8486;
		firedojo_game_btn_2_down_over_5.angle = -36.124;
		firedojo_game_btn_2_down_over_5.visible = false;

		// firedojo_game_btn_2_down_over_6
		const firedojo_game_btn_2_down_over_6 = this.add.image(982.1565, 530.5369, "firedojo", "DefineSprite_203");
		firedojo_game_btn_2_down_over_6.setOrigin(0, 0);
		firedojo_game_btn_2_down_over_6.scaleX = 0.9572;
		firedojo_game_btn_2_down_over_6.scaleY = -0.7514;
		firedojo_game_btn_2_down_over_6.angle = -25.232;
		firedojo_game_btn_2_down_over_6.visible = false;

		// firedojo_game_btn_2_down_over_7
		const firedojo_game_btn_2_down_over_7 = this.add.image(1041.06, 501.8042, "firedojo", "DefineSprite_205");
		firedojo_game_btn_2_down_over_7.setOrigin(0, 0);
		firedojo_game_btn_2_down_over_7.scaleX = 0.6485;
		firedojo_game_btn_2_down_over_7.scaleY = -1.1077;
		firedojo_game_btn_2_down_over_7.angle = -71.5015;
		firedojo_game_btn_2_down_over_7.visible = false;

		// firedojo_game_btn_3
		const firedojo_game_btn_3 = this.add.image(281.2, 677.5, "firedojo", "Shape_216");
		firedojo_game_btn_3.setOrigin(0, 0);
		firedojo_game_btn_3.alpha = 0.001;

		// firedojo_game_btn_3_up
		const firedojo_game_btn_3_up = this.add.image(286.7, 679.2, "firedojo", "DefineSprite_213");
		firedojo_game_btn_3_up.setOrigin(0, 0);

		// firedojo_game_btn_3_down_over
		const firedojo_game_btn_3_down_over = this.add.image(279.6239, 675.9618, "firedojo", "DefineSprite_213");
		firedojo_game_btn_3_down_over.setOrigin(0, 0);
		firedojo_game_btn_3_down_over.scaleX = 1.04;
		firedojo_game_btn_3_down_over.scaleY = 1.04;
		firedojo_game_btn_3_down_over.visible = false;

		// firedojo_game_btn_3_up_2
		const firedojo_game_btn_3_up_2 = this.add.image(373.5, 709.4, "firedojo", "DefineSprite_215");
		firedojo_game_btn_3_up_2.setOrigin(0, 0);

		// firedojo_game_btn_3_down_over_2
		const firedojo_game_btn_3_down_over_2 = this.add.image(369.8701, 707.417, "firedojo", "DefineSprite_215");
		firedojo_game_btn_3_down_over_2.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_2.scaleX = 1.04;
		firedojo_game_btn_3_down_over_2.scaleY = 1.04;
		firedojo_game_btn_3_down_over_2.visible = false;

		// firedojo_game_btn_3_down_over_3
		const firedojo_game_btn_3_down_over_3 = this.add.image(510.1946, 794.8424, "firedojo", "DefineSprite_203");
		firedojo_game_btn_3_down_over_3.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_3.scaleX = 0.9083;
		firedojo_game_btn_3_down_over_3.scaleY = 1.0947;
		firedojo_game_btn_3_down_over_3.angle = -50.7879;
		firedojo_game_btn_3_down_over_3.visible = false;

		// firedojo_game_btn_3_down_over_4
		const firedojo_game_btn_3_down_over_4 = this.add.image(523.101, 778.8609, "firedojo", "DefineSprite_205");
		firedojo_game_btn_3_down_over_4.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_4.scaleX = 0.9978;
		firedojo_game_btn_3_down_over_4.scaleY = 0.9978;
		firedojo_game_btn_3_down_over_4.angle = -38.3536;
		firedojo_game_btn_3_down_over_4.visible = false;

		// firedojo_game_btn_3_down_over_5
		const firedojo_game_btn_3_down_over_5 = this.add.image(542.629, 762.3299, "firedojo", "DefineSprite_201");
		firedojo_game_btn_3_down_over_5.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_5.scaleX = 1.1204;
		firedojo_game_btn_3_down_over_5.scaleY = 0.8871;
		firedojo_game_btn_3_down_over_5.angle = -24.1222;
		firedojo_game_btn_3_down_over_5.visible = false;

		// firedojo_game_btn_3_down_over_6
		const firedojo_game_btn_3_down_over_6 = this.add.image(398.6991, 739.8066, "firedojo", "DefineSprite_203");
		firedojo_game_btn_3_down_over_6.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_6.scaleX = 1.1097;
		firedojo_game_btn_3_down_over_6.scaleY = 0.8958;
		firedojo_game_btn_3_down_over_6.angle = 146.8571;
		firedojo_game_btn_3_down_over_6.visible = false;

		// firedojo_game_btn_3_down_over_7
		const firedojo_game_btn_3_down_over_7 = this.add.image(425.8729, 702.7295, "firedojo", "DefineSprite_199");
		firedojo_game_btn_3_down_over_7.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_7.scaleX = 0.7905;
		firedojo_game_btn_3_down_over_7.scaleY = 1.2559;
		firedojo_game_btn_3_down_over_7.angle = 99.6849;
		firedojo_game_btn_3_down_over_7.visible = false;

		// firedojo_game_btn_3_down_over_8
		const firedojo_game_btn_3_down_over_8 = this.add.image(419.1126, 724.0729, "firedojo", "DefineSprite_201");
		firedojo_game_btn_3_down_over_8.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_8.scaleX = 0.9977;
		firedojo_game_btn_3_down_over_8.scaleY = 0.9977;
		firedojo_game_btn_3_down_over_8.angle = 135.4034;
		firedojo_game_btn_3_down_over_8.visible = false;

		// firedojo_game_btn_3_down_over_9
		const firedojo_game_btn_3_down_over_9 = this.add.image(432.5288, 761.2472, "firedojo", "DefineSprite_195");
		firedojo_game_btn_3_down_over_9.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_9.scaleX = 0.9121;
		firedojo_game_btn_3_down_over_9.scaleY = 1.0895;
		firedojo_game_btn_3_down_over_9.angle = -47.6179;
		firedojo_game_btn_3_down_over_9.visible = false;

		// firedojo_game_btn_3_down_over_10
		const firedojo_game_btn_3_down_over_10 = this.add.image(463.9866, 729.72, "firedojo", "DefineSprite_205");
		firedojo_game_btn_3_down_over_10.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_10.scaleX = 1.1083;
		firedojo_game_btn_3_down_over_10.scaleY = 0.8961;
		firedojo_game_btn_3_down_over_10.angle = -17.5564;
		firedojo_game_btn_3_down_over_10.visible = false;

		// firedojo_game_btn_3_down_over_11
		const firedojo_game_btn_3_down_over_11 = this.add.image(500.535, 755.1035, "firedojo", "DefineSprite_197");
		firedojo_game_btn_3_down_over_11.setOrigin(0, 0);
		firedojo_game_btn_3_down_over_11.scaleX = 0.9935;
		firedojo_game_btn_3_down_over_11.scaleY = 0.9977;
		firedojo_game_btn_3_down_over_11.angle = 146.6814;
		firedojo_game_btn_3_down_over_11.visible = false;

		// firedojo_game_btn_4
		const firedojo_game_btn_4 = this.add.image(871.2, 677.5, "firedojo", "Shape_221");
		firedojo_game_btn_4.setOrigin(0, 0);
		firedojo_game_btn_4.alpha = 0.001;

		// firedojo_game_btn_4_up
		const firedojo_game_btn_4_up = this.add.image(1230.7, 679.2, "firedojo", "DefineSprite_213");
		firedojo_game_btn_4_up.setOrigin(0, 0);
		firedojo_game_btn_4_up.scaleY = -1;
		firedojo_game_btn_4_up.angle = 180;

		// firedojo_game_btn_4_down_over
		const firedojo_game_btn_4_down_over = this.add.image(1237.7761, 675.9618, "firedojo", "DefineSprite_213");
		firedojo_game_btn_4_down_over.setOrigin(0, 0);
		firedojo_game_btn_4_down_over.scaleX = 1.04;
		firedojo_game_btn_4_down_over.scaleY = -1.04;
		firedojo_game_btn_4_down_over.angle = 180;
		firedojo_game_btn_4_down_over.visible = false;

		// firedojo_game_btn_4_up_2
		const firedojo_game_btn_4_up_2 = this.add.image(941, 714.6, "firedojo", "DefineSprite_220");
		firedojo_game_btn_4_up_2.setOrigin(0, 0);

		// firedojo_game_btn_4_down_over_2
		const firedojo_game_btn_4_down_over_2 = this.add.image(936.5303, 712.7369, "firedojo", "DefineSprite_220");
		firedojo_game_btn_4_down_over_2.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_2.scaleX = 1.04;
		firedojo_game_btn_4_down_over_2.scaleY = 1.04;
		firedojo_game_btn_4_down_over_2.visible = false;

		// firedojo_game_btn_4_down_over_3
		const firedojo_game_btn_4_down_over_3 = this.add.image(1095.6623, 768.5806, "firedojo", "DefineSprite_197");
		firedojo_game_btn_4_down_over_3.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_3.scaleX = 0.8455;
		firedojo_game_btn_4_down_over_3.scaleY = 1.1735;
		firedojo_game_btn_4_down_over_3.angle = -62.2196;
		firedojo_game_btn_4_down_over_3.visible = false;

		// firedojo_game_btn_4_down_over_4
		const firedojo_game_btn_4_down_over_4 = this.add.image(1104.5334, 750.3825, "firedojo", "DefineSprite_201");
		firedojo_game_btn_4_down_over_4.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_4.scaleX = 1.0365;
		firedojo_game_btn_4_down_over_4.scaleY = 0.9591;
		firedojo_game_btn_4_down_over_4.angle = -41.9179;
		firedojo_game_btn_4_down_over_4.visible = false;

		// firedojo_game_btn_4_down_over_5
		const firedojo_game_btn_4_down_over_5 = this.add.image(1124.8967, 735.0559, "firedojo", "DefineSprite_199");
		firedojo_game_btn_4_down_over_5.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_5.scaleX = 1.201;
		firedojo_game_btn_4_down_over_5.scaleY = 0.8262;
		firedojo_game_btn_4_down_over_5.angle = -28.9917;
		firedojo_game_btn_4_down_over_5.visible = false;

		// firedojo_game_btn_4_down_over_6
		const firedojo_game_btn_4_down_over_6 = this.add.image(1007.0527, 740.3761, "firedojo", "DefineSprite_197");
		firedojo_game_btn_4_down_over_6.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_6.scaleX = 0.8293;
		firedojo_game_btn_4_down_over_6.scaleY = 1.0836;
		firedojo_game_btn_4_down_over_6.angle = 133.0943;
		firedojo_game_btn_4_down_over_6.visible = false;

		// firedojo_game_btn_4_down_over_7
		const firedojo_game_btn_4_down_over_7 = this.add.image(974.1615, 766.2182, "firedojo", "DefineSprite_195");
		firedojo_game_btn_4_down_over_7.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_7.scaleX = 1.1223;
		firedojo_game_btn_4_down_over_7.scaleY = 0.8002;
		firedojo_game_btn_4_down_over_7.angle = 158.4338;
		firedojo_game_btn_4_down_over_7.visible = false;

		// firedojo_game_btn_4_down_over_8
		const firedojo_game_btn_4_down_over_8 = this.add.image(993.4293, 754.1078, "firedojo", "DefineSprite_205");
		firedojo_game_btn_4_down_over_8.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_8.scaleX = 0.9832;
		firedojo_game_btn_4_down_over_8.scaleY = 0.9147;
		firedojo_game_btn_4_down_over_8.angle = 148.0538;
		firedojo_game_btn_4_down_over_8.visible = false;

		// firedojo_game_btn_4_down_over_9
		const firedojo_game_btn_4_down_over_9 = this.add.image(1073.4923, 727.0303, "firedojo", "DefineSprite_203");
		firedojo_game_btn_4_down_over_9.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_9.scaleX = 1.1786;
		firedojo_game_btn_4_down_over_9.scaleY = 0.7608;
		firedojo_game_btn_4_down_over_9.angle = 174.56;
		firedojo_game_btn_4_down_over_9.visible = false;

		// firedojo_game_btn_4_down_over_10
		const firedojo_game_btn_4_down_over_10 = this.add.image(1114.9085, 708.7775, "firedojo", "DefineSprite_195");
		firedojo_game_btn_4_down_over_10.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_10.scaleX = 0.9094;
		firedojo_game_btn_4_down_over_10.scaleY = 0.9855;
		firedojo_game_btn_4_down_over_10.angle = 147.7979;
		firedojo_game_btn_4_down_over_10.visible = false;

		// firedojo_game_btn_4_down_over_11
		const firedojo_game_btn_4_down_over_11 = this.add.image(1098.0951, 720.5421, "firedojo", "DefineSprite_205");
		firedojo_game_btn_4_down_over_11.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_11.scaleX = 1.089;
		firedojo_game_btn_4_down_over_11.scaleY = 0.8246;
		firedojo_game_btn_4_down_over_11.angle = 165.6715;
		firedojo_game_btn_4_down_over_11.visible = false;

		// firedojo_game_btn_4_down_over_12
		const firedojo_game_btn_4_down_over_12 = this.add.image(1015.1113, 772.6334, "firedojo", "DefineSprite_201");
		firedojo_game_btn_4_down_over_12.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_12.scaleX = 1.0867;
		firedojo_game_btn_4_down_over_12.scaleY = 0.9146;
		firedojo_game_btn_4_down_over_12.angle = -20.7783;
		firedojo_game_btn_4_down_over_12.visible = false;

		// firedojo_game_btn_4_down_over_13
		const firedojo_game_btn_4_down_over_13 = this.add.image(997.8108, 781.1803, "firedojo", "DefineSprite_203");
		firedojo_game_btn_4_down_over_13.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_13.scaleX = 0.9974;
		firedojo_game_btn_4_down_over_13.scaleY = 0.9975;
		firedojo_game_btn_4_down_over_13.angle = -28.8556;
		firedojo_game_btn_4_down_over_13.visible = false;

		// firedojo_game_btn_4_down_over_14
		const firedojo_game_btn_4_down_over_14 = this.add.image(982.5382, 793.7748, "firedojo", "DefineSprite_199");
		firedojo_game_btn_4_down_over_14.setOrigin(0, 0);
		firedojo_game_btn_4_down_over_14.scaleX = 0.9203;
		firedojo_game_btn_4_down_over_14.scaleY = 1.0801;
		firedojo_game_btn_4_down_over_14.angle = -36.9961;
		firedojo_game_btn_4_down_over_14.visible = false;

		// firedojo_225
		const firedojo_225 = this.add.image(580.2, 225.1, "firedojo", "DefineSprite_225");
		firedojo_225.setOrigin(0, 0);

		// firedojo_228
		const firedojo_228 = this.add.sprite(596.8, 231.9, "firedojo", "DefineSprite_228/DefineSprite_228_0001");
		firedojo_228.setOrigin(0, 0);
		firedojo_228.scaleX = 1.0162;
		firedojo_228.scaleY = 1.06;
		firedojo_228.setTint(0xffa500);

		// firedojo_230
		const firedojo_230 = this.add.image(598.8, 123.6, "firedojo", "DefineSprite_230");
		firedojo_230.setOrigin(0, 0);

		// firedojo_233
		const firedojo_233 = this.add.sprite(599.5, 206.3, "firedojo", "DefineSprite_233/DefineSprite_233_0001");
		firedojo_233.setOrigin(0, 0);
		firedojo_233.setTint(0xffb200);

		// firedojo_235
		const firedojo_235 = this.add.image(588.6, 236, "firedojo", "DefineSprite_235");
		firedojo_235.setOrigin(0, 0);

		// firedojo_241
		const firedojo_241 = this.add.image(867.3, 176.4, "firedojo", "DefineSprite_241");
		firedojo_241.setOrigin(0, 0);

		// firedojo_243
		const firedojo_243 = this.add.image(256.2, 499.6, "firedojo", "DefineSprite_243");
		firedojo_243.setOrigin(0, 0);

		// firedojo_243_2
		const firedojo_243_2 = this.add.image(1262.2, 500.5, "firedojo", "DefineSprite_243");
		firedojo_243_2.setOrigin(0, 0);
		firedojo_243_2.scaleX = 1.0109;
		firedojo_243_2.scaleY = -1.0016;
		firedojo_243_2.angle = 180;

		// firedojo_246
		const firedojo_246 = this.add.image(467.7, 302.5, "firedojo", "DefineSprite_246");
		firedojo_246.setOrigin(0, 0);

		// firedojo_243_3
		const firedojo_243_3 = this.add.image(541.1, 415.6, "firedojo", "DefineSprite_243");
		firedojo_243_3.setOrigin(0, 0);

		// firedojo_243_4
		const firedojo_243_4 = this.add.image(978.8, 416.2, "firedojo", "DefineSprite_243");
		firedojo_243_4.setOrigin(0, 0);
		firedojo_243_4.scaleX = 1.0109;
		firedojo_243_4.scaleY = -1.0016;
		firedojo_243_4.angle = 180;

		// firedojo_243_5
		const firedojo_243_5 = this.add.image(1294.5, 717.6, "firedojo", "DefineSprite_243");
		firedojo_243_5.setOrigin(0, 0);
		firedojo_243_5.scaleX = 1.0109;
		firedojo_243_5.scaleY = -1.0016;
		firedojo_243_5.angle = 180;

		// firedojo_243_6
		const firedojo_243_6 = this.add.image(986.2, 818.5, "firedojo", "DefineSprite_243");
		firedojo_243_6.setOrigin(0, 0);
		firedojo_243_6.scaleX = 1.0109;
		firedojo_243_6.scaleY = -1.0016;
		firedojo_243_6.angle = 180;

		// firedojo_243_7
		const firedojo_243_7 = this.add.image(231.2, 721.6, "firedojo", "DefineSprite_243");
		firedojo_243_7.setOrigin(0, 0);

		// firedojo_243_8
		const firedojo_243_8 = this.add.image(516.5, 814.2, "firedojo", "DefineSprite_243");
		firedojo_243_8.setOrigin(0, 0);

		// firedojo_249
		const firedojo_249 = this.add.image(196.4, 540.5, "firedojo", "DefineSprite_249");
		firedojo_249.setOrigin(0, 0);

		// firedojo_sensei_btn_down_over
		const firedojo_sensei_btn_down_over = this.add.image(633.2, 54.7, "firedojo", "Shape_259");
		firedojo_sensei_btn_down_over.setOrigin(0, 0);
		firedojo_sensei_btn_down_over.visible = false;

		// firedojo_sensei
		const firedojo_sensei = this.add.sprite(633.2, 51.3, "firedojo", "DefineSprite_275/DefineSprite_275_0001");
		firedojo_sensei.setOrigin(0, 0);

		// firedojo_sensei_btn
		const firedojo_sensei_btn = this.add.image(633.9, 51.3, "firedojo", "Shape_260");
		firedojo_sensei_btn.setOrigin(0, 0);
		firedojo_sensei_btn.alpha = 0.001;

		// firedojo_foreground_296
		const firedojo_foreground_296 = this.add.image(-20, 483.5, "firedojo", "DefineSprite_296");
		firedojo_foreground_296.setOrigin(0, 0);

		// firedojo_cards_btn
		const firedojo_cards_btn = this.add.image(1343.9, 815.3, "firedojo", "Shape_306");
		firedojo_cards_btn.setOrigin(0, 0);
		firedojo_cards_btn.alpha = 0.001;

		// firedojo_cards_btn_up
		const firedojo_cards_btn_up = this.add.image(1351.5, 821, "firedojo", "Shape_298");
		firedojo_cards_btn_up.setOrigin(0, 0);

		// firedojo_cards_btn_down_over
		const firedojo_cards_btn_down_over = this.add.image(1345.2, 818.6, "firedojo", "Shape_305");
		firedojo_cards_btn_down_over.setOrigin(0, 0);
		firedojo_cards_btn_down_over.visible = false;

		// firedojo_cards_btn_up_2
		const firedojo_cards_btn_up_2 = this.add.image(1358.5, 833.8, "firedojo", "DefineSprite_300");
		firedojo_cards_btn_up_2.setOrigin(0, 0);

		// firedojo_cards_btn_down_over_2
		const firedojo_cards_btn_down_over_2 = this.add.image(1352.1868, 831.7356, "firedojo", "DefineSprite_300");
		firedojo_cards_btn_down_over_2.setOrigin(0, 0);
		firedojo_cards_btn_down_over_2.scaleX = 1.05;
		firedojo_cards_btn_down_over_2.scaleY = 1.05;
		firedojo_cards_btn_down_over_2.angle = 0.0008;
		firedojo_cards_btn_down_over_2.visible = false;

		// firedojo_cards_btn_up_3
		const firedojo_cards_btn_up_3 = this.add.image(1394, 828, "firedojo", "DefineSprite_302");
		firedojo_cards_btn_up_3.setOrigin(0, 0);

		// firedojo_cards_btn_down_over_3
		const firedojo_cards_btn_down_over_3 = this.add.image(1392.6403, 825.5904, "firedojo", "DefineSprite_302");
		firedojo_cards_btn_down_over_3.setOrigin(0, 0);
		firedojo_cards_btn_down_over_3.scaleX = 1.05;
		firedojo_cards_btn_down_over_3.scaleY = 1.05;
		firedojo_cards_btn_down_over_3.visible = false;

		// firedojo_cards_btn_up_4
		const firedojo_cards_btn_up_4 = this.add.image(1410.4, 835.9, "firedojo", "DefineSprite_304");
		firedojo_cards_btn_up_4.setOrigin(0, 0);

		// firedojo_cards_btn_down_over_4
		const firedojo_cards_btn_down_over_4 = this.add.image(1413.031, 833.8812, "firedojo", "DefineSprite_304");
		firedojo_cards_btn_down_over_4.setOrigin(0, 0);
		firedojo_cards_btn_down_over_4.scaleX = 1.05;
		firedojo_cards_btn_down_over_4.scaleY = 1.05;
		firedojo_cards_btn_down_over_4.visible = false;

		// firedojo_sensei_2
		const firedojo_sensei_2 = this.add.image(651.9, 238, "firedojo", "DefineSprite_310");
		firedojo_sensei_2.setOrigin(0, 0);
		firedojo_sensei_2.visible = false;

		// firedojo_dojohide
		const firedojo_dojohide = this.add.image(1259.1, 526.6, "firedojo", "DefineSprite_312");
		firedojo_dojohide.setOrigin(0, 0);
		firedojo_dojohide.visible = false;

		// firedojo_waddle300
		const firedojo_waddle300 = this.add.image(305, 465, "firedojo", "DefineSprite_314");
		firedojo_waddle300.setOrigin(0, 0);
		firedojo_waddle300.visible = false;

		// firedojo_waddle301
		const firedojo_waddle301 = this.add.image(852.4, 465.4, "firedojo", "DefineSprite_316");
		firedojo_waddle301.setOrigin(0, 0);
		firedojo_waddle301.visible = false;

		// firedojo_waddle303
		const firedojo_waddle303 = this.add.image(853, 671, "firedojo", "DefineSprite_318");
		firedojo_waddle303.setOrigin(0, 0);
		firedojo_waddle303.visible = false;

		// firedojo_waddle302
		const firedojo_waddle302 = this.add.image(271.4, 663, "firedojo", "DefineSprite_320");
		firedojo_waddle302.setOrigin(0, 0);
		firedojo_waddle302.visible = false;

		// firedojo_block
		const firedojo_block = this.add.image(0, 0, "firedojo", "DefineSprite_323");
		firedojo_block.setOrigin(0, 0);
		firedojo_block.visible = false;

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

		firedojo_background_144.play("firedojo_background_144_animation_play");
		firedojo_background_145.play("firedojo_background_145_animation_play");
		firedojo_228.play("firedojo_228_animation_play");
		firedojo_233.play("firedojo_233_animation_play");
		// Creating animations ends here

		// fire_dojo_walking_trigger
		const fire_dojo_walking_trigger = this.physics.add.sprite(756, 471, "fire_dojo_walking_trigger");
		fire_dojo_walking_trigger.alpha = 0.001;
		fire_dojo_walking_trigger.alphaTopLeft = 0.001;
		fire_dojo_walking_trigger.alphaTopRight = 0.001;
		fire_dojo_walking_trigger.alphaBottomLeft = 0.001;
		fire_dojo_walking_trigger.alphaBottomRight = 0.001;
		fire_dojo_walking_trigger.body.setSize(1520, 960, false);

		// fire_dojo_dojo_trigger
		const fire_dojo_dojo_trigger = this.add.rectangle(1451, 579, 128, 128);
		fire_dojo_dojo_trigger.scaleX = 0.7611245540060891;
		fire_dojo_dojo_trigger.scaleY = 1.3917970487386522;
		fire_dojo_dojo_trigger.alpha = 0.001;
		fire_dojo_dojo_trigger.isFilled = true;
		this.physics.add.existing(fire_dojo_dojo_trigger);

		this.collisionMap = this.createCollisionMap(this, 756, 471, "fire_dojo_walking_trigger");

		// firedojo_waddle300_game_trigger
		const firedojo_waddle300_game_trigger = this.add.rectangle(483.5, 531, 357, 132);
		firedojo_waddle300_game_trigger.alpha = 0.001;
		firedojo_waddle300_game_trigger.isFilled = true;
		this.physics.add.existing(firedojo_waddle300_game_trigger);

		// firedojo_waddle301_game_trigger
		const firedojo_waddle301_game_trigger = this.add.rectangle(1030.9, 531.4, 357, 132);
		firedojo_waddle301_game_trigger.alpha = 0.001;
		firedojo_waddle301_game_trigger.isFilled = true;
		this.physics.add.existing(firedojo_waddle301_game_trigger);

		// firedojo_waddle302_game_trigger
		const firedojo_waddle302_game_trigger = this.add.rectangle(464.8, 762.4, 386.9, 198.7);
		firedojo_waddle302_game_trigger.alpha = 0.001;
		firedojo_waddle302_game_trigger.isFilled = true;
		this.physics.add.existing(firedojo_waddle302_game_trigger);

		// firedojo_waddle303_game_trigger
		const firedojo_waddle303_game_trigger = this.add.rectangle(1046.5, 764.5, 386.9, 186.9);
		firedojo_waddle303_game_trigger.alpha = 0.001;
		firedojo_waddle303_game_trigger.isFilled = true;
		this.physics.add.existing(firedojo_waddle303_game_trigger);

		// Setting triggers starts here
		this.triggers.push([fire_dojo_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([fire_dojo_dojo_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO);
		}]);
		this.triggers.push([firedojo_waddle300_game_trigger, () => {
			onGameTrigger(this, "firedojo_waddle300_game_trigger");
		}]);

		this.triggers.push([firedojo_waddle301_game_trigger, () => {
			onGameTrigger(this, "firedojo_waddle301_game_trigger");
		}]);

		this.triggers.push([firedojo_waddle302_game_trigger, () => {
			onGameTrigger(this, "firedojo_waddle302_game_trigger");
		}]);

		this.triggers.push([firedojo_waddle303_game_trigger, () => {
			onGameTrigger(this, "firedojo_waddle303_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		firedojo_poster_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_poster_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_sensei_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firedojo_cards_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, firedojo_game_btn, "w.app.hint.cjfire", 475.3, 469.2);
		addHint(this, firedojo_game_btn_2, "w.app.hint.cjfire", 1041.4, 469.4);
		addHint(this, firedojo_game_btn_3, "w.app.hint.cjfire", 463.7, 704.2);
		addHint(this, firedojo_game_btn_4, "w.app.hint.cjfire", 1053.7, 704.2);

		firedojo_poster_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FIRE_LEGEND);
		});

		firedojo_poster_btn_2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
		});

		firedojo_poster_btn.on("pointerover", () => {
			firedojo_poster_btn_down_over.visible = true;
		});

		firedojo_poster_btn.on("pointerout", () => {
			firedojo_poster_btn_down_over.visible = false;
		});

		firedojo_poster_btn_2.on("pointerover", () => {
			firedojo_poster_btn_2_down_over.visible = true;
		});

		firedojo_poster_btn_2.on("pointerout", () => {
			firedojo_poster_btn_2_down_over.visible = false;
		});

		firedojo_game_btn.on("pointerover", () => {
			firedojo_game_btn_up.visible = false;
			firedojo_game_btn_down_over.visible = true;
			firedojo_game_btn_down_over_2.visible = true;
			firedojo_game_btn_down_over_3.visible = true;
			firedojo_game_btn_down_over_4.visible = true;
			firedojo_game_btn_down_over_5.visible = true;
			firedojo_game_btn_down_over_6.visible = true;
			firedojo_game_btn_down_over_7.visible = true;
		});

		firedojo_game_btn.on("pointerout", () => {
			firedojo_game_btn_up.visible = true;
			firedojo_game_btn_down_over.visible = false;
			firedojo_game_btn_down_over_2.visible = false;
			firedojo_game_btn_down_over_3.visible = false;
			firedojo_game_btn_down_over_4.visible = false;
			firedojo_game_btn_down_over_5.visible = false;
			firedojo_game_btn_down_over_6.visible = false;
			firedojo_game_btn_down_over_7.visible = false;
		});

		firedojo_game_btn_2.on("pointerover", () => {
			firedojo_game_btn_2_up.visible = false;
			firedojo_game_btn_2_down_over.visible = true;
			firedojo_game_btn_2_down_over_2.visible = true;
			firedojo_game_btn_2_down_over_3.visible = true;
			firedojo_game_btn_2_down_over_4.visible = true;
			firedojo_game_btn_2_down_over_5.visible = true;
			firedojo_game_btn_2_down_over_6.visible = true;
			firedojo_game_btn_2_down_over_7.visible = true;
		});

		firedojo_game_btn_2.on("pointerout", () => {
			firedojo_game_btn_2_up.visible = true;
			firedojo_game_btn_2_down_over.visible = false;
			firedojo_game_btn_2_down_over_2.visible = false;
			firedojo_game_btn_2_down_over_3.visible = false;
			firedojo_game_btn_2_down_over_4.visible = false;
			firedojo_game_btn_2_down_over_5.visible = false;
			firedojo_game_btn_2_down_over_6.visible = false;
			firedojo_game_btn_2_down_over_7.visible = false;
		});

		firedojo_game_btn_3.on("pointerover", () => {
			firedojo_game_btn_3_up.visible = false;
			firedojo_game_btn_3_up_2.visible = false;
			firedojo_game_btn_3_down_over.visible = true;
			firedojo_game_btn_3_down_over_2.visible = true;
			firedojo_game_btn_3_down_over_3.visible = true;
			firedojo_game_btn_3_down_over_4.visible = true;
			firedojo_game_btn_3_down_over_5.visible = true;
			firedojo_game_btn_3_down_over_6.visible = true;
			firedojo_game_btn_3_down_over_7.visible = true;
			firedojo_game_btn_3_down_over_8.visible = true;
			firedojo_game_btn_3_down_over_9.visible = true;
			firedojo_game_btn_3_down_over_10.visible = true;
			firedojo_game_btn_3_down_over_11.visible = true;
		});

		firedojo_game_btn_3.on("pointerout", () => {
			firedojo_game_btn_3_up.visible = true;
			firedojo_game_btn_3_up_2.visible = true;
			firedojo_game_btn_3_down_over.visible = false;
			firedojo_game_btn_3_down_over_2.visible = false;
			firedojo_game_btn_3_down_over_3.visible = false;
			firedojo_game_btn_3_down_over_4.visible = false;
			firedojo_game_btn_3_down_over_5.visible = false;
			firedojo_game_btn_3_down_over_6.visible = false;
			firedojo_game_btn_3_down_over_7.visible = false;
			firedojo_game_btn_3_down_over_8.visible = false;
			firedojo_game_btn_3_down_over_9.visible = false;
			firedojo_game_btn_3_down_over_10.visible = false;
			firedojo_game_btn_3_down_over_11.visible = false;
		});

		firedojo_game_btn_4.on("pointerover", () => {
			firedojo_game_btn_4_up.visible = false;
			firedojo_game_btn_4_up_2.visible = false;
			firedojo_game_btn_4_down_over.visible = true;
			firedojo_game_btn_4_down_over_2.visible = true;
			firedojo_game_btn_4_down_over_3.visible = true;
			firedojo_game_btn_4_down_over_4.visible = true;
			firedojo_game_btn_4_down_over_5.visible = true;
			firedojo_game_btn_4_down_over_6.visible = true;
			firedojo_game_btn_4_down_over_7.visible = true;
			firedojo_game_btn_4_down_over_8.visible = true;
			firedojo_game_btn_4_down_over_9.visible = true;
			firedojo_game_btn_4_down_over_10.visible = true;
			firedojo_game_btn_4_down_over_11.visible = true;
			firedojo_game_btn_4_down_over_12.visible = true;
			firedojo_game_btn_4_down_over_13.visible = true;
			firedojo_game_btn_4_down_over_14.visible = true;
		});

		firedojo_game_btn_4.on("pointerout", () => {
			firedojo_game_btn_4_up.visible = true;
			firedojo_game_btn_4_up_2.visible = true;
			firedojo_game_btn_4_down_over.visible = false;
			firedojo_game_btn_4_down_over_2.visible = false;
			firedojo_game_btn_4_down_over_3.visible = false;
			firedojo_game_btn_4_down_over_4.visible = false;
			firedojo_game_btn_4_down_over_5.visible = false;
			firedojo_game_btn_4_down_over_6.visible = false;
			firedojo_game_btn_4_down_over_7.visible = false;
			firedojo_game_btn_4_down_over_8.visible = false;
			firedojo_game_btn_4_down_over_9.visible = false;
			firedojo_game_btn_4_down_over_10.visible = false;
			firedojo_game_btn_4_down_over_11.visible = false;
			firedojo_game_btn_4_down_over_12.visible = false;
			firedojo_game_btn_4_down_over_13.visible = false;
			firedojo_game_btn_4_down_over_14.visible = false;
		});

		firedojo_sensei_btn.on("pointerover", () => {
			firedojo_sensei_btn_down_over.visible = true;
		});

		firedojo_sensei_btn.on("pointerout", () => {
			firedojo_sensei_btn_down_over.visible = false;
		});

		firedojo_cards_btn.on("pointerover", () => {
			firedojo_cards_btn_up.visible = false;
			firedojo_cards_btn_up_2.visible = false;
			firedojo_cards_btn_up_3.visible = false;
			firedojo_cards_btn_up_4.visible = false;
			firedojo_cards_btn_down_over.visible = true;
			firedojo_cards_btn_down_over_2.visible = true;
			firedojo_cards_btn_down_over_3.visible = true;
			firedojo_cards_btn_down_over_4.visible = true;
		});

		firedojo_cards_btn.on("pointerout", () => {
			firedojo_cards_btn_up.visible = true;
			firedojo_cards_btn_up_2.visible = true;
			firedojo_cards_btn_up_3.visible = true;
			firedojo_cards_btn_up_4.visible = true;
			firedojo_cards_btn_down_over.visible = false;
			firedojo_cards_btn_down_over_2.visible = false;
			firedojo_cards_btn_down_over_3.visible = false;
			firedojo_cards_btn_down_over_4.visible = false;
		});
		firedojo_cards_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_FIRE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
