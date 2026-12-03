import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_PIZZA_PARLOR, SCENE_ROOM_PLAZA } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PIZZA_PARLOR_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"pizzaparlor_sfx_DoorFrontClose.mp3",
	"pizzaparlor_sfx_DoorFrontOpen.mp3",
	"pizzaparlor_sfx_DoorKitchenClose.mp3",
	"pizzaparlor_sfx_DoorKitchenOpen.mp3",
	"pizzaparlor_sound_102.mp3",
	"pizzaparlor_sound_107.mp3",
	"pizzaparlor_sound_109.mp3",
	"pizzaparlor_sound_110.mp3",
	"pizzaparlor_sound_111.mp3",
	"pizzaparlor_sound_114.mp3",
	"pizzaparlor_sound_197.mp3",
	"pizzaparlor_sound_205.mp3",
	"pizzaparlor_sound_96.mp3"
];

export class PizzaParlorScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PIZZA_PARLOR);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pizzaparlor",
			paths: ["assets/world/rooms/pizzaparlor/pizzaparlor-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "pizza_parlor_walking_trigger0001",
			"paths": ["assets/world/rooms/pizzaparlor/pizza_parlor_walking_trigger0001.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pizzaparlor/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PIZZA_PARLOR_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pizzaparlor/${PIZZA_PARLOR_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pizzaparlor_background_45
		const pizzaparlor_background_45 = this.add.image(-171.3, -20, "pizzaparlor", "DefineSprite_45");
		pizzaparlor_background_45.setOrigin(0, 0);

		// pizzaparlor_care_station
		const pizzaparlor_care_station = this.add.image(940.7, 39.9, "pizzaparlor", "pizzaparlor_care_station_idle_0001");
		pizzaparlor_care_station.setOrigin(0, 0);

		// pizzaparlor_care_station_2_2
		const pizzaparlor_care_station_2_2 = this.add.sprite(1092.4, 271, "pizzaparlor", "pizzaparlor_care_station_2_2_idle_0001");
		pizzaparlor_care_station_2_2.setOrigin(0, 0);

		// pizzaparlor_care_station_3
		const pizzaparlor_care_station_3 = this.add.image(925.5, -73.2, "pizzaparlor", "pizzaparlor_care_station_3_idle_0001");
		pizzaparlor_care_station_3.setOrigin(0, 0);

		// pizzaparlor_care_station_4
		const pizzaparlor_care_station_4 = this.add.sprite(1124.6106, 309.4654, "pizzaparlor", "pizzaparlor_care_station_4_idle_0001");
		pizzaparlor_care_station_4.setOrigin(0, 0);

		// pizzaparlor_care_station_5
		const pizzaparlor_care_station_5 = this.add.image(1530, 0, "pizzaparlor", "pizzaparlor_care_station_5_idle_0001");
		pizzaparlor_care_station_5.setOrigin(0, 0);

		// pizzaparlor_care_station_btn
		const pizzaparlor_care_station_btn = this.add.image(925.2, 40, "pizzaparlor", "Shape_92");
		pizzaparlor_care_station_btn.setOrigin(0, 0);
		pizzaparlor_care_station_btn.alpha = 0.001;

		// pizzaparlor_care_station_btn_up
		const pizzaparlor_care_station_btn_up = this.add.image(925.4, -420.2, "pizzaparlor", "DefineSprite_91");
		pizzaparlor_care_station_btn_up.setOrigin(0, 0);

		// pizzaparlor_care_station_btn_down_over
		const pizzaparlor_care_station_btn_down_over = this.add.image(925.4, 39.8, "pizzaparlor", "DefineSprite_91");
		pizzaparlor_care_station_btn_down_over.setOrigin(0, 0);
		pizzaparlor_care_station_btn_down_over.visible = false;

		// pizzaparlor_kitchen
		const pizzaparlor_kitchen = this.add.sprite(257, 79.3, "pizzaparlor", "DefineSprite_122/DefineSprite_122_0001");
		pizzaparlor_kitchen.setOrigin(0, 0);

		// pizzaparlor_pizzatron_btn
		const pizzaparlor_pizzatron_btn = this.add.image(251, 108.4, "pizzaparlor", "Shape_132");
		pizzaparlor_pizzatron_btn.setOrigin(0, 0);
		pizzaparlor_pizzatron_btn.alpha = 0.001;

		// pizzaparlor_pizzatron_btn_up
		const pizzaparlor_pizzatron_btn_up = this.add.image(255.9, 162.7, "pizzaparlor", "Shape_123");
		pizzaparlor_pizzatron_btn_up.setOrigin(0, 0);

		// pizzaparlor_pizzatron_btn_down_over
		const pizzaparlor_pizzatron_btn_down_over = this.add.image(256, 156.5, "pizzaparlor", "Shape_131");
		pizzaparlor_pizzatron_btn_down_over.setOrigin(0, 0);
		pizzaparlor_pizzatron_btn_down_over.visible = false;

		// pizzaparlor_pizzatron_btn_up_2
		const pizzaparlor_pizzatron_btn_up_2 = this.add.image(252.781, 207.6232, "pizzaparlor", "DefineSprite_127");
		pizzaparlor_pizzatron_btn_up_2.setOrigin(0, 0);
		pizzaparlor_pizzatron_btn_up_2.scaleX = 0.444;
		pizzaparlor_pizzatron_btn_up_2.scaleY = 0.444;
		pizzaparlor_pizzatron_btn_up_2.angle = -0.317;

		// pizzaparlor_pizzatron_btn_down_over_2
		const pizzaparlor_pizzatron_btn_down_over_2 = this.add.image(253.0243, 208.4888, "pizzaparlor", "DefineSprite_127");
		pizzaparlor_pizzatron_btn_down_over_2.setOrigin(0, 0);
		pizzaparlor_pizzatron_btn_down_over_2.scaleX = 0.4324;
		pizzaparlor_pizzatron_btn_down_over_2.scaleY = 0.44;
		pizzaparlor_pizzatron_btn_down_over_2.angle = -7.9991;
		pizzaparlor_pizzatron_btn_down_over_2.visible = false;

		// pizzaparlor_pizzatron_btn_up_3
		const pizzaparlor_pizzatron_btn_up_3 = this.add.image(354.0585, 205.7019, "pizzaparlor", "DefineSprite_130");
		pizzaparlor_pizzatron_btn_up_3.setOrigin(0, 0);
		pizzaparlor_pizzatron_btn_up_3.scaleX = 0.444;
		pizzaparlor_pizzatron_btn_up_3.scaleY = 0.444;
		pizzaparlor_pizzatron_btn_up_3.angle = 3.4954;

		// pizzaparlor_pizzatron_btn_down_over_3
		const pizzaparlor_pizzatron_btn_down_over_3 = this.add.image(356.3787, 195.91, "pizzaparlor", "DefineSprite_130");
		pizzaparlor_pizzatron_btn_down_over_3.setOrigin(0, 0);
		pizzaparlor_pizzatron_btn_down_over_3.scaleX = 0.4336;
		pizzaparlor_pizzatron_btn_down_over_3.scaleY = 0.4384;
		pizzaparlor_pizzatron_btn_down_over_3.angle = 12.4282;
		pizzaparlor_pizzatron_btn_down_over_3.visible = false;

		// pizzaparlor_plaza_btn
		const pizzaparlor_plaza_btn = this.add.image(632, 72, "pizzaparlor", "Shape_150");
		pizzaparlor_plaza_btn.setOrigin(0, 0);
		pizzaparlor_plaza_btn.alpha = 0.001;

		// pizzaparlor_plaza_btn_up
		const pizzaparlor_plaza_btn_up = this.add.image(632.6, 73.3, "pizzaparlor", "Shape_134");
		pizzaparlor_plaza_btn_up.setOrigin(0, 0);

		// pizzaparlor_plaza_btn_down_over
		const pizzaparlor_plaza_btn_down_over = this.add.image(617.5, 69, "pizzaparlor", "DefineSprite_139");
		pizzaparlor_plaza_btn_down_over.setOrigin(0, 0);
		pizzaparlor_plaza_btn_down_over.visible = false;

		// pizzaparlor_plaza_btn_up_2
		const pizzaparlor_plaza_btn_up_2 = this.add.image(666.2, 104.1, "pizzaparlor", "DefineSprite_136");
		pizzaparlor_plaza_btn_up_2.setOrigin(0, 0);

		// pizzaparlor_plaza_btn_down_over_2
		const pizzaparlor_plaza_btn_down_over_2 = this.add.image(711.4, 74.9, "pizzaparlor", "DefineSprite_141");
		pizzaparlor_plaza_btn_down_over_2.setOrigin(0, 0);
		pizzaparlor_plaza_btn_down_over_2.visible = false;

		// pizzaparlor_plaza_btn_up_3
		const pizzaparlor_plaza_btn_up_3 = this.add.image(651.2, 94.9, "pizzaparlor", "Shape_137");
		pizzaparlor_plaza_btn_up_3.setOrigin(0, 0);

		// pizzaparlor_plaza_btn_down_over_3
		const pizzaparlor_plaza_btn_down_over_3 = this.add.image(636.1, 61, "pizzaparlor", "Shape_142");
		pizzaparlor_plaza_btn_down_over_3.setOrigin(0, 0);
		pizzaparlor_plaza_btn_down_over_3.visible = false;

		// pizzaparlor_plaza_btn_down_over_4
		const pizzaparlor_plaza_btn_down_over_4 = this.add.image(782.949, 85.791, "pizzaparlor", "DefineSprite_146");
		pizzaparlor_plaza_btn_down_over_4.setOrigin(0, 0);
		pizzaparlor_plaza_btn_down_over_4.scaleX = 0.4107;
		pizzaparlor_plaza_btn_down_over_4.scaleY = 0.4424;
		pizzaparlor_plaza_btn_down_over_4.angle = 4.8552;
		pizzaparlor_plaza_btn_down_over_4.visible = false;

		// pizzaparlor_plaza_btn_down_over_5
		const pizzaparlor_plaza_btn_down_over_5 = this.add.image(730.2806, 94.6357, "pizzaparlor", "DefineSprite_148");
		pizzaparlor_plaza_btn_down_over_5.setOrigin(0, 0);
		pizzaparlor_plaza_btn_down_over_5.scaleX = 0.4106;
		pizzaparlor_plaza_btn_down_over_5.scaleY = -0.4422;
		pizzaparlor_plaza_btn_down_over_5.angle = 174.9022;
		pizzaparlor_plaza_btn_down_over_5.visible = false;

		// pizzaparlor_plaza_btn_down_over_6
		const pizzaparlor_plaza_btn_down_over_6 = this.add.image(746.121, 80.9382, "pizzaparlor", "Shape_149");
		pizzaparlor_plaza_btn_down_over_6.setOrigin(0, 0);
		pizzaparlor_plaza_btn_down_over_6.scaleX = 0.4106;
		pizzaparlor_plaza_btn_down_over_6.scaleY = -0.4422;
		pizzaparlor_plaza_btn_down_over_6.angle = 174.9022;
		pizzaparlor_plaza_btn_down_over_6.visible = false;

		// pizzaparlor_background_157
		const pizzaparlor_background_157 = this.add.image(25.4, -40.1, "pizzaparlor", "DefineSprite_157");
		pizzaparlor_background_157.setOrigin(0, 0);

		// pizzaparlor_163
		const pizzaparlor_163 = this.add.image(485.5, 189.4, "pizzaparlor", "DefineSprite_163");
		pizzaparlor_163.setOrigin(0, 0);

		// pizzaparlor_165
		const pizzaparlor_165 = this.add.image(896.9, 257.2, "pizzaparlor", "DefineSprite_165");
		pizzaparlor_165.setOrigin(0, 0);

		// pizzaparlor_167
		const pizzaparlor_167 = this.add.image(980.1, 405.3, "pizzaparlor", "DefineSprite_167");
		pizzaparlor_167.setOrigin(0, 0);

		// pizzaparlor_169
		const pizzaparlor_169 = this.add.image(848.1, 519.6, "pizzaparlor", "DefineSprite_169");
		pizzaparlor_169.setOrigin(0, 0);

		// pizzaparlor_171
		const pizzaparlor_171 = this.add.image(619.8, 383.2, "pizzaparlor", "DefineSprite_171");
		pizzaparlor_171.setOrigin(0, 0);

		// pizzaparlor_171_2
		const pizzaparlor_171_2 = this.add.image(862.7, 345, "pizzaparlor", "DefineSprite_171");
		pizzaparlor_171_2.setOrigin(0, 0);
		pizzaparlor_171_2.scaleX = 1.0092;
		pizzaparlor_171_2.scaleY = -1.0054;
		pizzaparlor_171_2.angle = 180;

		// pizzaparlor_173
		const pizzaparlor_173 = this.add.image(956.8509, 495.8314, "pizzaparlor", "DefineSprite_173");
		pizzaparlor_173.setOrigin(0, 0);
		pizzaparlor_173.scaleX = 1.0023;
		pizzaparlor_173.scaleY = 1.0006;
		pizzaparlor_173.angle = 4.0005;

		// pizzaparlor_173_2
		const pizzaparlor_173_2 = this.add.image(670.9013, 446.3782, "pizzaparlor", "DefineSprite_173");
		pizzaparlor_173_2.setOrigin(0, 0);
		pizzaparlor_173_2.scaleY = 0.9994;

		// pizzaparlor_175
		const pizzaparlor_175 = this.add.image(755.3643, 419.4188, "pizzaparlor", "DefineSprite_175");
		pizzaparlor_175.setOrigin(0, 0);
		pizzaparlor_175.scaleX = 1.0093;
		pizzaparlor_175.scaleY = 1.0078;
		pizzaparlor_175.angle = 2.4958;

		// pizzaparlor_177
		const pizzaparlor_177 = this.add.image(667.4306, 467.4309, "pizzaparlor", "DefineSprite_177");
		pizzaparlor_177.setOrigin(0, 0);

		// pizzaparlor_180
		const pizzaparlor_180 = this.add.image(1174.4, 486.7, "pizzaparlor", "DefineSprite_180");
		pizzaparlor_180.setOrigin(0, 0);

		// pizzaparlor_182
		const pizzaparlor_182 = this.add.image(1216.9, -11.3, "pizzaparlor", "DefineSprite_182");
		pizzaparlor_182.setOrigin(0, 0);

		// pizzaparlor_184
		const pizzaparlor_184 = this.add.image(1239.7, 434.8, "pizzaparlor", "DefineSprite_184");
		pizzaparlor_184.setOrigin(0, 0);

		// pizzaparlor_186
		const pizzaparlor_186 = this.add.image(1424.3, 488.5, "pizzaparlor", "DefineSprite_186");
		pizzaparlor_186.setOrigin(0, 0);

		// pizzaparlor_189
		const pizzaparlor_189 = this.add.image(1185.8, 41.6, "pizzaparlor", "DefineSprite_189");
		pizzaparlor_189.setOrigin(0, 0);

		// pizzaparlor_desk_191
		const pizzaparlor_desk_191 = this.add.image(280, 353.8, "pizzaparlor", "DefineSprite_191");
		pizzaparlor_desk_191.setOrigin(0, 0);

		// pizzaparlor_register
		const pizzaparlor_register = this.add.sprite(288.1, 265.3, "pizzaparlor", "DefineSprite_207/DefineSprite_207_0001");
		pizzaparlor_register.setOrigin(0, 0);
		pizzaparlor_register.visible = false;

		// pizzaparlor_register_196
		const pizzaparlor_register_196 = this.add.image(296.0075, 313.8286, "pizzaparlor", "DefineSprite_196");
		pizzaparlor_register_196.setOrigin(0, 0);
		pizzaparlor_register_196.scaleX = 0.444;
		pizzaparlor_register_196.scaleY = 0.444;

		// pizzaparlor_register_204
		const pizzaparlor_register_204 = this.add.sprite(288.1259, 282.3511, "pizzaparlor", "DefineSprite_204/DefineSprite_204_0001");
		pizzaparlor_register_204.setOrigin(0, 0);
		pizzaparlor_register_204.scaleX = 0.444;
		pizzaparlor_register_204.scaleY = 0.444;
		pizzaparlor_register_204.visible = false;

		// pizzaparlor_register_206
		const pizzaparlor_register_206 = this.add.sprite(288.1259, 265.2583, "pizzaparlor", "DefineSprite_206/DefineSprite_206_0001");
		pizzaparlor_register_206.setOrigin(0, 0);
		pizzaparlor_register_206.scaleX = 0.444;
		pizzaparlor_register_206.scaleY = 0.444;
		pizzaparlor_register_206.visible = false;

		// pizzaparlor_register_btn
		const pizzaparlor_register_btn = this.add.image(296, 313, "pizzaparlor", "Shape_208");
		pizzaparlor_register_btn.setOrigin(0, 0);
		pizzaparlor_register_btn.alpha = 0.001;

		// pizzaparlor_212
		const pizzaparlor_212 = this.add.image(457.2, 400.2, "pizzaparlor", "DefineSprite_212");
		pizzaparlor_212.setOrigin(0, 0);

		// pizzaparlor_212_2
		const pizzaparlor_212_2 = this.add.image(460.2, 482.6, "pizzaparlor", "DefineSprite_212");
		pizzaparlor_212_2.setOrigin(0, 0);

		// pizzaparlor_216
		const pizzaparlor_216 = this.add.image(165.1, 409.6, "pizzaparlor", "DefineSprite_216");
		pizzaparlor_216.setOrigin(0, 0);

		// pizzaparlor_220
		const pizzaparlor_220 = this.add.image(-120.3, 328.9, "pizzaparlor", "DefineSprite_220");
		pizzaparlor_220.setOrigin(0, 0);

		// pizzaparlor_foreground_242
		const pizzaparlor_foreground_242 = this.add.image(44.4, -36.3, "pizzaparlor", "DefineSprite_242");
		pizzaparlor_foreground_242.setOrigin(0, 0);

		// pizzaparlor_block
		const pizzaparlor_block = this.add.sprite(0, 0, "pizzaparlor", "DefineSprite_247/DefineSprite_247_0001");
		pizzaparlor_block.setOrigin(0, 0);
		pizzaparlor_block.visible = false;

		// pizzaparlor_pizzatron
		const pizzaparlor_pizzatron = this.add.image(250, 290, "pizzaparlor", "DefineSprite_249");
		pizzaparlor_pizzatron.setOrigin(0, 0);
		pizzaparlor_pizzatron.visible = false;

		// pizzaparlor_plaza
		const pizzaparlor_plaza = this.add.image(604, 290, "pizzaparlor", "DefineSprite_250");
		pizzaparlor_plaza.setOrigin(0, 0);
		pizzaparlor_plaza.visible = false;

		// pizzaparlor_care_station_2
		const pizzaparlor_care_station_2 = this.add.image(960, 344.1, "pizzaparlor", "DefineSprite_252");
		pizzaparlor_care_station_2.setOrigin(0, 0);
		pizzaparlor_care_station_2.visible = false;

		// pizzaparlor_stool01_btn
		const pizzaparlor_stool01_btn = this.add.image(461.0002, 401, "pizzaparlor", "Shape_254");
		pizzaparlor_stool01_btn.setOrigin(0, 0);
		pizzaparlor_stool01_btn.scaleX = 0.9;
		pizzaparlor_stool01_btn.scaleY = 0.9412;
		pizzaparlor_stool01_btn.alpha = 0.001;

		// pizzaparlor_stool02_btn
		const pizzaparlor_stool02_btn = this.add.image(463.0002, 483, "pizzaparlor", "Shape_254");
		pizzaparlor_stool02_btn.setOrigin(0, 0);
		pizzaparlor_stool02_btn.scaleX = 0.9;
		pizzaparlor_stool02_btn.scaleY = 0.9412;
		pizzaparlor_stool02_btn.alpha = 0.001;

		// pizzaparlor_stool03_btn
		const pizzaparlor_stool03_btn = this.add.image(407.0002, 559, "pizzaparlor", "Shape_254");
		pizzaparlor_stool03_btn.setOrigin(0, 0);
		pizzaparlor_stool03_btn.scaleX = 0.9;
		pizzaparlor_stool03_btn.scaleY = 0.9412;
		pizzaparlor_stool03_btn.alpha = 0.001;

		// pizzaparlor_seat01_btn
		const pizzaparlor_seat01_btn = this.add.image(633, 455, "pizzaparlor", "Shape_254");
		pizzaparlor_seat01_btn.setOrigin(0, 0);
		pizzaparlor_seat01_btn.alpha = 0.001;

		// pizzaparlor_seat02_btn
		const pizzaparlor_seat02_btn = this.add.image(769, 413, "pizzaparlor", "Shape_254");
		pizzaparlor_seat02_btn.setOrigin(0, 0);
		pizzaparlor_seat02_btn.alpha = 0.001;

		// pizzaparlor_seat04_btn
		const pizzaparlor_seat04_btn = this.add.image(987, 477, "pizzaparlor", "Shape_254");
		pizzaparlor_seat04_btn.setOrigin(0, 0);
		pizzaparlor_seat04_btn.alpha = 0.001;

		// pizzaparlor_seat03_btn
		const pizzaparlor_seat03_btn = this.add.image(869, 583, "pizzaparlor", "Shape_254");
		pizzaparlor_seat03_btn.setOrigin(0, 0);
		pizzaparlor_seat03_btn.alpha = 0.001;

		// pizzaparlor_stool04_btn
		const pizzaparlor_stool04_btn = this.add.image(1243.0002, 433, "pizzaparlor", "Shape_254");
		pizzaparlor_stool04_btn.setOrigin(0, 0);
		pizzaparlor_stool04_btn.scaleX = 0.9;
		pizzaparlor_stool04_btn.scaleY = 0.9412;
		pizzaparlor_stool04_btn.alpha = 0.001;

		// pizzaparlor_stand_btn
		const pizzaparlor_stand_btn = this.add.image(460, 290, "pizzaparlor", "Shape_257");
		pizzaparlor_stand_btn.setOrigin(0, 0);
		pizzaparlor_stand_btn.alpha = 0.001;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizzaparlor_care_station_2_2_idle",
			"phaserAnimationKey": "pizzaparlor_care_station_2_2_idle_play",
			"textureKey": "pizzaparlor",
			"framePrefix": "pizzaparlor_care_station_2_2_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizzaparlor_care_station_2_2_care_station_btn_over",
			"phaserAnimationKey": "pizzaparlor_care_station_2_2_care_station_btn_over_play",
			"textureKey": "pizzaparlor",
			"framePrefix": "pizzaparlor_care_station_2_2_care_station_btn_over_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizzaparlor_care_station_4_idle",
			"phaserAnimationKey": "pizzaparlor_care_station_4_idle_play",
			"textureKey": "pizzaparlor",
			"framePrefix": "pizzaparlor_care_station_4_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizzaparlor_care_station_4_care_station_btn_over",
			"phaserAnimationKey": "pizzaparlor_care_station_4_care_station_btn_over_play",
			"textureKey": "pizzaparlor",
			"framePrefix": "pizzaparlor_care_station_4_care_station_btn_over_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizzaparlor_register_206_animation",
			"phaserAnimationKey": "pizzaparlor_register_206_animation_play",
			"textureKey": "pizzaparlor",
			"framePrefix": "DefineSprite_206/DefineSprite_206_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizzaparlor_register_204_animation",
			"phaserAnimationKey": "pizzaparlor_register_204_animation_play",
			"textureKey": "pizzaparlor",
			"framePrefix": "DefineSprite_204/DefineSprite_204_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		pizzaparlor_care_station_2_2.play("pizzaparlor_care_station_2_2_idle_play");
		pizzaparlor_care_station_4.play("pizzaparlor_care_station_4_idle_play");
		pizzaparlor_register_196.visible = true;
		pizzaparlor_register_204.visible = false;
		pizzaparlor_register_206.visible = false;
		// Creating animations ends here

		// pizza_parlor_walking_trigger0001_png
		const pizza_parlor_walking_trigger0001_png = this.physics.add.sprite(750, 481, "pizza_parlor_walking_trigger0001");
		pizza_parlor_walking_trigger0001_png.alpha = 0.001;
		pizza_parlor_walking_trigger0001_png.alphaTopLeft = 0.001;
		pizza_parlor_walking_trigger0001_png.alphaTopRight = 0.001;
		pizza_parlor_walking_trigger0001_png.alphaBottomLeft = 0.001;
		pizza_parlor_walking_trigger0001_png.alphaBottomRight = 0.001;
		pizza_parlor_walking_trigger0001_png.body.setSize(1520, 960, false);

		// pizza_parlor_plaza_trigger
		const pizza_parlor_plaza_trigger = this.physics.add.sprite(865, 279, "pizzaparlor", "Trigger_pizza_parlor_pizza_game_trigger");
		pizza_parlor_plaza_trigger.scaleX = 1.5846601345502993;
		pizza_parlor_plaza_trigger.scaleY = 1.025547496754475;
		pizza_parlor_plaza_trigger.alpha = 0.001;
		pizza_parlor_plaza_trigger.alphaTopLeft = 0.001;
		pizza_parlor_plaza_trigger.alphaTopRight = 0.001;
		pizza_parlor_plaza_trigger.alphaBottomLeft = 0.001;
		pizza_parlor_plaza_trigger.alphaBottomRight = 0.001;
		pizza_parlor_plaza_trigger.body.setSize(170, 40, false);

		this.collisionMap = this.createCollisionMap(this, 750, 481, "pizza_parlor_walking_trigger0001");

		// pizzaparlor_pizzatron_game_trigger
		const pizzaparlor_pizzatron_game_trigger = this.add.rectangle(335, 310, 170, 40);
		pizzaparlor_pizzatron_game_trigger.alpha = 0.001;
		pizzaparlor_pizzatron_game_trigger.isFilled = true;
		this.physics.add.existing(pizzaparlor_pizzatron_game_trigger);

		// Setting triggers starts here
		this.triggers.push([pizza_parlor_walking_trigger0001_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pizza_parlor_plaza_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);
		this.triggers.push([pizzaparlor_pizzatron_game_trigger, () => {
			onGameTrigger(this, "pizzaparlor_pizzatron_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pizzaparlor_care_station_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaparlor_pizzatron_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaparlor_plaza_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaparlor_register_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_stool01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_stool02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_stool03_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_seat01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_seat02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_seat04_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_seat03_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_stool04_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlor_stand_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, pizzaparlor_pizzatron_btn, "pizzatron_hint", 330, 134);

		pizzaparlor_care_station_btn.on("pointerover", () => {
			pizzaparlor_care_station_btn_up.visible = false;
			pizzaparlor_care_station_btn_down_over.visible = true;
			pizzaparlor_care_station_2_2.play({ key: "pizzaparlor_care_station_2_2_care_station_btn_over_play", startFrame: pizzaparlor_care_station_2_2.anims.currentFrame.index - 1 });
			pizzaparlor_care_station_4.play({ key: "pizzaparlor_care_station_4_care_station_btn_over_play", startFrame: pizzaparlor_care_station_4.anims.currentFrame.index - 1 });
		});

		pizzaparlor_care_station_btn.on("pointerout", () => {
			pizzaparlor_care_station_btn_up.visible = true;
			pizzaparlor_care_station_btn_down_over.visible = false;
			pizzaparlor_care_station_2_2.play({ key: "pizzaparlor_care_station_2_2_idle_play", startFrame: pizzaparlor_care_station_2_2.anims.currentFrame.index - 1 });
			pizzaparlor_care_station_4.play({ key: "pizzaparlor_care_station_4_idle_play", startFrame: pizzaparlor_care_station_4.anims.currentFrame.index - 1 });
		});

		pizzaparlor_pizzatron_btn.on("pointerover", () => {
			pizzaparlor_pizzatron_btn_up.visible = false;
			pizzaparlor_pizzatron_btn_up_2.visible = false;
			pizzaparlor_pizzatron_btn_up_3.visible = false;
			pizzaparlor_pizzatron_btn_down_over.visible = true;
			pizzaparlor_pizzatron_btn_down_over_2.visible = true;
			pizzaparlor_pizzatron_btn_down_over_3.visible = true;
			this.audioManager.play("pizzaparlor_sfx_DoorKitchenOpen");
			// TODO: showPizzatronHint()
		});

		pizzaparlor_pizzatron_btn.on("pointerout", () => {
			pizzaparlor_pizzatron_btn_up.visible = true;
			pizzaparlor_pizzatron_btn_up_2.visible = true;
			pizzaparlor_pizzatron_btn_up_3.visible = true;
			pizzaparlor_pizzatron_btn_down_over.visible = false;
			pizzaparlor_pizzatron_btn_down_over_2.visible = false;
			pizzaparlor_pizzatron_btn_down_over_3.visible = false;
			this.audioManager.play("pizzaparlor_sfx_DoorKitchenClose");
			// TODO: hidePizzatronHint()
		});

		pizzaparlor_plaza_btn.on("pointerover", () => {
			pizzaparlor_plaza_btn_up.visible = false;
			pizzaparlor_plaza_btn_up_2.visible = false;
			pizzaparlor_plaza_btn_up_3.visible = false;
			pizzaparlor_plaza_btn_down_over.visible = true;
			pizzaparlor_plaza_btn_down_over_2.visible = true;
			pizzaparlor_plaza_btn_down_over_3.visible = true;
			pizzaparlor_plaza_btn_down_over_4.visible = true;
			pizzaparlor_plaza_btn_down_over_5.visible = true;
			pizzaparlor_plaza_btn_down_over_6.visible = true;
			this.audioManager.play("pizzaparlor_sfx_DoorFrontOpen");
		});

		pizzaparlor_plaza_btn.on("pointerout", () => {
			pizzaparlor_plaza_btn_up.visible = true;
			pizzaparlor_plaza_btn_up_2.visible = true;
			pizzaparlor_plaza_btn_up_3.visible = true;
			pizzaparlor_plaza_btn_down_over.visible = false;
			pizzaparlor_plaza_btn_down_over_2.visible = false;
			pizzaparlor_plaza_btn_down_over_3.visible = false;
			pizzaparlor_plaza_btn_down_over_4.visible = false;
			pizzaparlor_plaza_btn_down_over_5.visible = false;
			pizzaparlor_plaza_btn_down_over_6.visible = false;
			this.audioManager.play("pizzaparlor_sfx_DoorFrontClose");
		});

		pizzaparlor_register_btn.on("pointerover", () => {
			pizzaparlor_register.setFrame("DefineSprite_207/DefineSprite_207_0002");
			pizzaparlor_register_196.visible = false;
			pizzaparlor_register_204.visible = true;
			pizzaparlor_register_204.play("pizzaparlor_register_204_animation_play");
			this.audioManager.play("pizzaparlor_sound_197");
			pizzaparlor_register_206.visible = false;
			pizzaparlor_register_206.stop();
		});

		pizzaparlor_register_btn.on("pointerout", () => {
			pizzaparlor_register.setFrame("DefineSprite_207/DefineSprite_207_0003");
			pizzaparlor_register_196.visible = false;
			pizzaparlor_register_204.visible = false;
			pizzaparlor_register_204.stop();
			pizzaparlor_register_206.visible = true;
			pizzaparlor_register_206.play("pizzaparlor_register_206_animation_play");
			this.audioManager.play("pizzaparlor_sound_205");
		});

		pizzaparlor_care_station_btn.on("pointerup", () => {
			// TODO: onCareStationClick()
		});
		// All interactive events end here

		this.audioManager.play(PIZZA_PARLOR_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
