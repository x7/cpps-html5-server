import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_GAME_PIZZATRON, SCENE_ROOM_PIZZA_PARLOR, SCENE_ROOM_PLAZA } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PIZZA_PARLOR_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "pizzaparlor",
			paths: ["assets/world/rooms/pizzaparlor/pizzaparlor.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pizzaparlor-hit-triggers",
			paths: ["assets/world/rooms/pizzaparlor/pizzaparlor-hit-triggers.json"]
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
		// pizzaparlorBackground45
		const pizzaparlorBackground45 = this.add.image(-171.3, -20, "pizzaparlor", "DefineSprite_45");
		pizzaparlorBackground45.setOrigin(0, 0);

		// pizzaparlorCareStation
		const pizzaparlorCareStation = this.add.image(940.7, 39.9, "pizzaparlor", "pizzaparlor_care_station_idle_0001");
		pizzaparlorCareStation.setOrigin(0, 0);

		// pizzaparlorCareStation22
		const pizzaparlorCareStation22 = this.add.sprite(1092.4, 271, "pizzaparlor", "pizzaparlor_care_station_2_2_idle_0001");
		pizzaparlorCareStation22.setOrigin(0, 0);

		// pizzaparlorCareStation3
		const pizzaparlorCareStation3 = this.add.image(925.5, -73.2, "pizzaparlor", "pizzaparlor_care_station_3_idle_0001");
		pizzaparlorCareStation3.setOrigin(0, 0);

		// pizzaparlorCareStation4
		const pizzaparlorCareStation4 = this.add.sprite(1124.6106, 309.4654, "pizzaparlor", "pizzaparlor_care_station_4_idle_0001");
		pizzaparlorCareStation4.setOrigin(0, 0);

		// pizzaparlorCareStation5
		const pizzaparlorCareStation5 = this.add.image(1530, 0, "pizzaparlor", "pizzaparlor_care_station_5_idle_0001");
		pizzaparlorCareStation5.setOrigin(0, 0);

		// pizzaparlorCareStationBtn
		const pizzaparlorCareStationBtn = this.add.image(925.2, 40, "pizzaparlor", "Shape_92");
		pizzaparlorCareStationBtn.setOrigin(0, 0);
		pizzaparlorCareStationBtn.alpha = 0.001;

		// pizzaparlorCareStationBtnUp
		const pizzaparlorCareStationBtnUp = this.add.image(925.4, -420.2, "pizzaparlor", "DefineSprite_91");
		pizzaparlorCareStationBtnUp.setOrigin(0, 0);

		// pizzaparlorCareStationBtnDownOver
		const pizzaparlorCareStationBtnDownOver = this.add.image(925.4, 39.8, "pizzaparlor", "DefineSprite_91");
		pizzaparlorCareStationBtnDownOver.setOrigin(0, 0);
		pizzaparlorCareStationBtnDownOver.visible = false;

		// pizzaparlorKitchen
		const pizzaparlorKitchen = this.add.sprite(257, 79.3, "pizzaparlor", "DefineSprite_122/DefineSprite_122_0001");
		pizzaparlorKitchen.setOrigin(0, 0);

		// pizzaparlorPizzatronBtn
		const pizzaparlorPizzatronBtn = this.add.image(251, 108.4, "pizzaparlor", "Shape_132");
		pizzaparlorPizzatronBtn.setOrigin(0, 0);
		pizzaparlorPizzatronBtn.alpha = 0.001;

		// pizzaparlorPizzatronBtnUp
		const pizzaparlorPizzatronBtnUp = this.add.image(255.9, 162.7, "pizzaparlor", "Shape_123");
		pizzaparlorPizzatronBtnUp.setOrigin(0, 0);

		// pizzaparlorPizzatronBtnDownOver
		const pizzaparlorPizzatronBtnDownOver = this.add.image(256, 156.5, "pizzaparlor", "Shape_131");
		pizzaparlorPizzatronBtnDownOver.setOrigin(0, 0);
		pizzaparlorPizzatronBtnDownOver.visible = false;

		// pizzaparlorPizzatronBtnUp2
		const pizzaparlorPizzatronBtnUp2 = this.add.image(252.781, 207.6232, "pizzaparlor", "DefineSprite_127");
		pizzaparlorPizzatronBtnUp2.setOrigin(0, 0);
		pizzaparlorPizzatronBtnUp2.scaleX = 0.444;
		pizzaparlorPizzatronBtnUp2.scaleY = 0.444;
		pizzaparlorPizzatronBtnUp2.angle = -0.317;

		// pizzaparlorPizzatronBtnDownOver2
		const pizzaparlorPizzatronBtnDownOver2 = this.add.image(253.0243, 208.4888, "pizzaparlor", "DefineSprite_127");
		pizzaparlorPizzatronBtnDownOver2.setOrigin(0, 0);
		pizzaparlorPizzatronBtnDownOver2.scaleX = 0.4324;
		pizzaparlorPizzatronBtnDownOver2.scaleY = 0.44;
		pizzaparlorPizzatronBtnDownOver2.angle = -7.9991;
		pizzaparlorPizzatronBtnDownOver2.visible = false;

		// pizzaparlorPizzatronBtnUp3
		const pizzaparlorPizzatronBtnUp3 = this.add.image(354.0585, 205.7019, "pizzaparlor", "DefineSprite_130");
		pizzaparlorPizzatronBtnUp3.setOrigin(0, 0);
		pizzaparlorPizzatronBtnUp3.scaleX = 0.444;
		pizzaparlorPizzatronBtnUp3.scaleY = 0.444;
		pizzaparlorPizzatronBtnUp3.angle = 3.4954;

		// pizzaparlorPizzatronBtnDownOver3
		const pizzaparlorPizzatronBtnDownOver3 = this.add.image(356.3787, 195.91, "pizzaparlor", "DefineSprite_130");
		pizzaparlorPizzatronBtnDownOver3.setOrigin(0, 0);
		pizzaparlorPizzatronBtnDownOver3.scaleX = 0.4336;
		pizzaparlorPizzatronBtnDownOver3.scaleY = 0.4384;
		pizzaparlorPizzatronBtnDownOver3.angle = 12.4282;
		pizzaparlorPizzatronBtnDownOver3.visible = false;

		// pizzaparlorPlazaBtn
		const pizzaparlorPlazaBtn = this.add.image(632, 72, "pizzaparlor", "Shape_150");
		pizzaparlorPlazaBtn.setOrigin(0, 0);
		pizzaparlorPlazaBtn.alpha = 0.001;

		// pizzaparlorPlazaBtnUp
		const pizzaparlorPlazaBtnUp = this.add.image(632.6, 73.3, "pizzaparlor", "Shape_134");
		pizzaparlorPlazaBtnUp.setOrigin(0, 0);

		// pizzaparlorPlazaBtnDownOver
		const pizzaparlorPlazaBtnDownOver = this.add.image(617.5, 69, "pizzaparlor", "DefineSprite_139");
		pizzaparlorPlazaBtnDownOver.setOrigin(0, 0);
		pizzaparlorPlazaBtnDownOver.visible = false;

		// pizzaparlorPlazaBtnUp2
		const pizzaparlorPlazaBtnUp2 = this.add.image(666.2, 104.1, "pizzaparlor", "DefineSprite_136");
		pizzaparlorPlazaBtnUp2.setOrigin(0, 0);

		// pizzaparlorPlazaBtnDownOver2
		const pizzaparlorPlazaBtnDownOver2 = this.add.image(711.4, 74.9, "pizzaparlor", "DefineSprite_141");
		pizzaparlorPlazaBtnDownOver2.setOrigin(0, 0);
		pizzaparlorPlazaBtnDownOver2.visible = false;

		// pizzaparlorPlazaBtnUp3
		const pizzaparlorPlazaBtnUp3 = this.add.image(651.2, 94.9, "pizzaparlor", "Shape_137");
		pizzaparlorPlazaBtnUp3.setOrigin(0, 0);

		// pizzaparlorPlazaBtnDownOver3
		const pizzaparlorPlazaBtnDownOver3 = this.add.image(636.1, 61, "pizzaparlor", "Shape_142");
		pizzaparlorPlazaBtnDownOver3.setOrigin(0, 0);
		pizzaparlorPlazaBtnDownOver3.visible = false;

		// pizzaparlorPlazaBtnDownOver4
		const pizzaparlorPlazaBtnDownOver4 = this.add.image(782.949, 85.791, "pizzaparlor", "DefineSprite_146");
		pizzaparlorPlazaBtnDownOver4.setOrigin(0, 0);
		pizzaparlorPlazaBtnDownOver4.scaleX = 0.4107;
		pizzaparlorPlazaBtnDownOver4.scaleY = 0.4424;
		pizzaparlorPlazaBtnDownOver4.angle = 4.8552;
		pizzaparlorPlazaBtnDownOver4.visible = false;

		// pizzaparlorPlazaBtnDownOver5
		const pizzaparlorPlazaBtnDownOver5 = this.add.image(730.2806, 94.6357, "pizzaparlor", "DefineSprite_148");
		pizzaparlorPlazaBtnDownOver5.setOrigin(0, 0);
		pizzaparlorPlazaBtnDownOver5.scaleX = 0.4106;
		pizzaparlorPlazaBtnDownOver5.scaleY = -0.4422;
		pizzaparlorPlazaBtnDownOver5.angle = 174.9022;
		pizzaparlorPlazaBtnDownOver5.visible = false;

		// pizzaparlorPlazaBtnDownOver6
		const pizzaparlorPlazaBtnDownOver6 = this.add.image(746.121, 80.9382, "pizzaparlor", "Shape_149");
		pizzaparlorPlazaBtnDownOver6.setOrigin(0, 0);
		pizzaparlorPlazaBtnDownOver6.scaleX = 0.4106;
		pizzaparlorPlazaBtnDownOver6.scaleY = -0.4422;
		pizzaparlorPlazaBtnDownOver6.angle = 174.9022;
		pizzaparlorPlazaBtnDownOver6.visible = false;

		// pizzaparlorBackground157
		const pizzaparlorBackground157 = this.add.image(25.4, -40.1, "pizzaparlor", "DefineSprite_157");
		pizzaparlorBackground157.setOrigin(0, 0);

		// pizzaparlor163
		const pizzaparlor163 = this.add.image(485.5, 189.4, "pizzaparlor", "DefineSprite_163");
		pizzaparlor163.setOrigin(0, 0);
		pizzaparlor163.setDepth(170268);

		// pizzaparlor165
		const pizzaparlor165 = this.add.image(896.9, 257.2, "pizzaparlor", "DefineSprite_165");
		pizzaparlor165.setOrigin(0, 0);
		pizzaparlor165.setDepth(171468);

		// pizzaparlor167
		const pizzaparlor167 = this.add.image(980.1, 405.3, "pizzaparlor", "DefineSprite_167");
		pizzaparlor167.setOrigin(0, 0);
		pizzaparlor167.setDepth(239512);

		// pizzaparlor169
		const pizzaparlor169 = this.add.image(848.1, 519.6, "pizzaparlor", "DefineSprite_169");
		pizzaparlor169.setOrigin(0, 0);
		pizzaparlor169.setDepth(295450);

		// pizzaparlor171
		const pizzaparlor171 = this.add.image(619.8, 383.2, "pizzaparlor", "DefineSprite_171");
		pizzaparlor171.setOrigin(0, 0);
		pizzaparlor171.setDepth(228334);

		// pizzaparlor1712
		const pizzaparlor1712 = this.add.image(862.7, 345, "pizzaparlor", "DefineSprite_171");
		pizzaparlor1712.setOrigin(0, 0);
		pizzaparlor1712.scaleX = 1.0092;
		pizzaparlor1712.scaleY = -1.0054;
		pizzaparlor1712.angle = 180;
		pizzaparlor1712.setDepth(209406);

		// pizzaparlor173
		const pizzaparlor173 = this.add.image(956.8509, 495.8314, "pizzaparlor", "DefineSprite_173");
		pizzaparlor173.setOrigin(0, 0);
		pizzaparlor173.scaleX = 1.0023;
		pizzaparlor173.scaleY = 1.0006;
		pizzaparlor173.angle = 4.0005;
		pizzaparlor173.setDepth(314517);

		// pizzaparlor1732
		const pizzaparlor1732 = this.add.image(670.9013, 446.3782, "pizzaparlor", "DefineSprite_173");
		pizzaparlor1732.setOrigin(0, 0);
		pizzaparlor1732.scaleY = 0.9994;
		pizzaparlor1732.setDepth(286378);

		// pizzaparlor175
		const pizzaparlor175 = this.add.image(755.3643, 419.4188, "pizzaparlor", "DefineSprite_175");
		pizzaparlor175.setOrigin(0, 0);
		pizzaparlor175.scaleX = 1.0093;
		pizzaparlor175.scaleY = 1.0078;
		pizzaparlor175.angle = 2.4958;
		pizzaparlor175.setDepth(286378);

		// pizzaparlor177
		const pizzaparlor177 = this.add.image(667.4306, 467.4309, "pizzaparlor", "DefineSprite_177");
		pizzaparlor177.setOrigin(0, 0);
		pizzaparlor177.setDepth(286378);

		// pizzaparlor180
		const pizzaparlor180 = this.add.image(1174.4, 486.7, "pizzaparlor", "DefineSprite_180");
		pizzaparlor180.setOrigin(0, 0);
		pizzaparlor180.setDepth(271656);

		// pizzaparlor182
		const pizzaparlor182 = this.add.image(1216.9, -11.3, "pizzaparlor", "DefineSprite_182");
		pizzaparlor182.setOrigin(0, 0);
		pizzaparlor182.setDepth(213686);

		// pizzaparlor184
		const pizzaparlor184 = this.add.image(1239.7, 434.8, "pizzaparlor", "DefineSprite_184");
		pizzaparlor184.setOrigin(0, 0);
		pizzaparlor184.setDepth(220638);

		// pizzaparlor186
		const pizzaparlor186 = this.add.image(1424.3, 488.5, "pizzaparlor", "DefineSprite_186");
		pizzaparlor186.setOrigin(0, 0);
		pizzaparlor186.setDepth(282729);

		// pizzaparlor189
		const pizzaparlor189 = this.add.image(1185.8, 41.6, "pizzaparlor", "DefineSprite_189");
		pizzaparlor189.setOrigin(0, 0);
		pizzaparlor189.setDepth(293677);

		// pizzaparlorDesk191
		const pizzaparlorDesk191 = this.add.image(280, 353.8, "pizzaparlor", "DefineSprite_191");
		pizzaparlorDesk191.setOrigin(0, 0);
		pizzaparlorDesk191.setDepth(221182);

		// pizzaparlorRegister
		const pizzaparlorRegister = this.add.sprite(288.1, 265.3, "pizzaparlor", "DefineSprite_207/DefineSprite_207_0001");
		pizzaparlorRegister.setOrigin(0, 0);
		pizzaparlorRegister.visible = false;
		pizzaparlorRegister.setDepth(221183);

		// pizzaparlorRegister196
		const pizzaparlorRegister196 = this.add.image(296.0075, 313.8286, "pizzaparlor", "DefineSprite_196");
		pizzaparlorRegister196.setOrigin(0, 0);
		pizzaparlorRegister196.scaleX = 0.444;
		pizzaparlorRegister196.scaleY = 0.444;
		pizzaparlorRegister196.setDepth(221183);

		// pizzaparlorRegister204
		const pizzaparlorRegister204 = this.add.sprite(288.1259, 282.3511, "pizzaparlor", "DefineSprite_204/DefineSprite_204_0001");
		pizzaparlorRegister204.setOrigin(0, 0);
		pizzaparlorRegister204.scaleX = 0.444;
		pizzaparlorRegister204.scaleY = 0.444;
		pizzaparlorRegister204.setDepth(221183);
		pizzaparlorRegister204.visible = false;

		// pizzaparlorRegister206
		const pizzaparlorRegister206 = this.add.sprite(288.1259, 265.2583, "pizzaparlor", "DefineSprite_206/DefineSprite_206_0001");
		pizzaparlorRegister206.setOrigin(0, 0);
		pizzaparlorRegister206.scaleX = 0.444;
		pizzaparlorRegister206.scaleY = 0.444;
		pizzaparlorRegister206.setDepth(221183);
		pizzaparlorRegister206.visible = false;

		// pizzaparlorRegisterBtn
		const pizzaparlorRegisterBtn = this.add.image(296, 313, "pizzaparlor", "Shape_208");
		pizzaparlorRegisterBtn.setOrigin(0, 0);
		pizzaparlorRegisterBtn.alpha = 0.001;
		pizzaparlorRegisterBtn.setDepth(221183);

		// pizzaparlor212
		const pizzaparlor212 = this.add.image(457.2, 400.2, "pizzaparlor", "DefineSprite_212");
		pizzaparlor212.setOrigin(0, 0);
		pizzaparlor212.setDepth(205248);

		// pizzaparlor2122
		const pizzaparlor2122 = this.add.image(460.2, 482.6, "pizzaparlor", "DefineSprite_212");
		pizzaparlor2122.setOrigin(0, 0);
		pizzaparlor2122.setDepth(246250);

		// pizzaparlor216
		const pizzaparlor216 = this.add.image(165.1, 409.6, "pizzaparlor", "DefineSprite_216");
		pizzaparlor216.setOrigin(0, 0);
		pizzaparlor216.setDepth(285161);

		// pizzaparlor220
		const pizzaparlor220 = this.add.image(-120.3, 328.9, "pizzaparlor", "DefineSprite_220");
		pizzaparlor220.setOrigin(0, 0);
		pizzaparlor220.setDepth(396352);

		// pizzaparlorForeground242
		const pizzaparlorForeground242 = this.add.image(44.4, -36.3, "pizzaparlor", "DefineSprite_242");
		pizzaparlorForeground242.setOrigin(0, 0);
		pizzaparlorForeground242.setDepth(900001);

		// pizzaparlorBlock
		const pizzaparlorBlock = this.add.sprite(0, 0, "pizzaparlor", "DefineSprite_247/DefineSprite_247_0001");
		pizzaparlorBlock.setOrigin(0, 0);
		pizzaparlorBlock.visible = false;

		// pizzaparlorPizzatron
		const pizzaparlorPizzatron = this.add.image(250, 290, "pizzaparlor", "DefineSprite_249");
		pizzaparlorPizzatron.setOrigin(0, 0);
		pizzaparlorPizzatron.visible = false;

		// pizzaparlorPlaza
		const pizzaparlorPlaza = this.add.image(604, 290, "pizzaparlor", "DefineSprite_250");
		pizzaparlorPlaza.setOrigin(0, 0);
		pizzaparlorPlaza.visible = false;

		// pizzaparlorCareStation2
		const pizzaparlorCareStation2 = this.add.image(960, 344.1, "pizzaparlor", "DefineSprite_252");
		pizzaparlorCareStation2.setOrigin(0, 0);
		pizzaparlorCareStation2.visible = false;

		// pizzaparlorStool01Btn
		const pizzaparlorStool01Btn = this.add.image(461.0002, 401, "pizzaparlor", "Shape_254");
		pizzaparlorStool01Btn.setOrigin(0, 0);
		pizzaparlorStool01Btn.scaleX = 0.9;
		pizzaparlorStool01Btn.scaleY = 0.9412;
		pizzaparlorStool01Btn.alpha = 0.001;

		// pizzaparlorStool02Btn
		const pizzaparlorStool02Btn = this.add.image(463.0002, 483, "pizzaparlor", "Shape_254");
		pizzaparlorStool02Btn.setOrigin(0, 0);
		pizzaparlorStool02Btn.scaleX = 0.9;
		pizzaparlorStool02Btn.scaleY = 0.9412;
		pizzaparlorStool02Btn.alpha = 0.001;

		// pizzaparlorStool03Btn
		const pizzaparlorStool03Btn = this.add.image(407.0002, 559, "pizzaparlor", "Shape_254");
		pizzaparlorStool03Btn.setOrigin(0, 0);
		pizzaparlorStool03Btn.scaleX = 0.9;
		pizzaparlorStool03Btn.scaleY = 0.9412;
		pizzaparlorStool03Btn.alpha = 0.001;

		// pizzaparlorSeat01Btn
		const pizzaparlorSeat01Btn = this.add.image(633, 455, "pizzaparlor", "Shape_254");
		pizzaparlorSeat01Btn.setOrigin(0, 0);
		pizzaparlorSeat01Btn.alpha = 0.001;

		// pizzaparlorSeat02Btn
		const pizzaparlorSeat02Btn = this.add.image(769, 413, "pizzaparlor", "Shape_254");
		pizzaparlorSeat02Btn.setOrigin(0, 0);
		pizzaparlorSeat02Btn.alpha = 0.001;

		// pizzaparlorSeat04Btn
		const pizzaparlorSeat04Btn = this.add.image(987, 477, "pizzaparlor", "Shape_254");
		pizzaparlorSeat04Btn.setOrigin(0, 0);
		pizzaparlorSeat04Btn.alpha = 0.001;

		// pizzaparlorSeat03Btn
		const pizzaparlorSeat03Btn = this.add.image(869, 583, "pizzaparlor", "Shape_254");
		pizzaparlorSeat03Btn.setOrigin(0, 0);
		pizzaparlorSeat03Btn.alpha = 0.001;

		// pizzaparlorStool04Btn
		const pizzaparlorStool04Btn = this.add.image(1243.0002, 433, "pizzaparlor", "Shape_254");
		pizzaparlorStool04Btn.setOrigin(0, 0);
		pizzaparlorStool04Btn.scaleX = 0.9;
		pizzaparlorStool04Btn.scaleY = 0.9412;
		pizzaparlorStool04Btn.alpha = 0.001;

		// pizzaparlorStandBtn
		const pizzaparlorStandBtn = this.add.image(460, 290, "pizzaparlor", "Shape_257");
		pizzaparlorStandBtn.setOrigin(0, 0);
		pizzaparlorStandBtn.alpha = 0.001;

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

		pizzaparlorCareStation22.play("pizzaparlor_care_station_2_2_idle_play");
		pizzaparlorCareStation4.play("pizzaparlor_care_station_4_idle_play");
		pizzaparlorRegister196.visible = true;
		pizzaparlorRegister204.visible = false;
		pizzaparlorRegister206.visible = false;
		// Creating animations ends here

		// pizzaParlorWalkingTrigger0001Png
		const pizzaParlorWalkingTrigger0001Png = this.physics.add.sprite(760, 480, "pizza_parlor_walking_trigger0001");
		pizzaParlorWalkingTrigger0001Png.alpha = 0.001;
		pizzaParlorWalkingTrigger0001Png.alphaTopLeft = 0.001;
		pizzaParlorWalkingTrigger0001Png.alphaTopRight = 0.001;
		pizzaParlorWalkingTrigger0001Png.alphaBottomLeft = 0.001;
		pizzaParlorWalkingTrigger0001Png.alphaBottomRight = 0.001;

		// pizzaParlorPlazaTrigger
		const pizzaParlorPlazaTrigger = this.add.image(764, 310, "pizzaparlor-hit-triggers", "pizzaParlorPlazaTrigger");
		pizzaParlorPlazaTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "pizza_parlor_walking_trigger0001");

		// pizzaparlorPizzatronGameTrigger
		const pizzaparlorPizzatronGameTrigger = this.add.image(335, 310, "pizzaparlor-hit-triggers", "pizzaparlorPizzatronGameTrigger");
		pizzaparlorPizzatronGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([pizzaParlorWalkingTrigger0001Png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pizzaParlorPlazaTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 1270, 600);
		}]);
		this.triggers.push([pizzaparlorPizzatronGameTrigger, () => {
			onGamePromptTrigger(this, "pizzaparlor_pizzatron_game_trigger", "Would you like to play\nPizzatron 3000?", SCENE_GAME_PIZZATRON);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pizzaparlorCareStationBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaparlorPizzatronBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaparlorPlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaparlorRegisterBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorStool01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorStool02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorStool03Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorSeat01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorSeat02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorSeat04Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorSeat03Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorStool04Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pizzaparlorStandBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, pizzaparlorPizzatronBtn, "pizzatron_hint", 330, 134);

		pizzaparlorCareStationBtn.on("pointerover", () => {
			pizzaparlorCareStationBtnUp.visible = false;
			pizzaparlorCareStationBtnDownOver.visible = true;
			pizzaparlorCareStation22.play({ key: "pizzaparlor_care_station_2_2_care_station_btn_over_play", startFrame: pizzaparlorCareStation22.anims.currentFrame.index - 1 });
			pizzaparlorCareStation4.play({ key: "pizzaparlor_care_station_4_care_station_btn_over_play", startFrame: pizzaparlorCareStation4.anims.currentFrame.index - 1 });
		});

		pizzaparlorCareStationBtn.on("pointerout", () => {
			pizzaparlorCareStationBtnUp.visible = true;
			pizzaparlorCareStationBtnDownOver.visible = false;
			pizzaparlorCareStation22.play({ key: "pizzaparlor_care_station_2_2_idle_play", startFrame: pizzaparlorCareStation22.anims.currentFrame.index - 1 });
			pizzaparlorCareStation4.play({ key: "pizzaparlor_care_station_4_idle_play", startFrame: pizzaparlorCareStation4.anims.currentFrame.index - 1 });
		});

		pizzaparlorPizzatronBtn.on("pointerover", () => {
			pizzaparlorPizzatronBtnUp.visible = false;
			pizzaparlorPizzatronBtnUp2.visible = false;
			pizzaparlorPizzatronBtnUp3.visible = false;
			pizzaparlorPizzatronBtnDownOver.visible = true;
			pizzaparlorPizzatronBtnDownOver2.visible = true;
			pizzaparlorPizzatronBtnDownOver3.visible = true;
			this.audioManager.play("pizzaparlor_sfx_DoorKitchenOpen");
			// TODO: showPizzatronHint()
		});

		pizzaparlorPizzatronBtn.on("pointerout", () => {
			pizzaparlorPizzatronBtnUp.visible = true;
			pizzaparlorPizzatronBtnUp2.visible = true;
			pizzaparlorPizzatronBtnUp3.visible = true;
			pizzaparlorPizzatronBtnDownOver.visible = false;
			pizzaparlorPizzatronBtnDownOver2.visible = false;
			pizzaparlorPizzatronBtnDownOver3.visible = false;
			this.audioManager.play("pizzaparlor_sfx_DoorKitchenClose");
			// TODO: hidePizzatronHint()
		});

		pizzaparlorPlazaBtn.on("pointerover", () => {
			pizzaparlorPlazaBtnUp.visible = false;
			pizzaparlorPlazaBtnUp2.visible = false;
			pizzaparlorPlazaBtnUp3.visible = false;
			pizzaparlorPlazaBtnDownOver.visible = true;
			pizzaparlorPlazaBtnDownOver2.visible = true;
			pizzaparlorPlazaBtnDownOver3.visible = true;
			pizzaparlorPlazaBtnDownOver4.visible = true;
			pizzaparlorPlazaBtnDownOver5.visible = true;
			pizzaparlorPlazaBtnDownOver6.visible = true;
			this.audioManager.play("pizzaparlor_sfx_DoorFrontOpen");
		});

		pizzaparlorPlazaBtn.on("pointerout", () => {
			pizzaparlorPlazaBtnUp.visible = true;
			pizzaparlorPlazaBtnUp2.visible = true;
			pizzaparlorPlazaBtnUp3.visible = true;
			pizzaparlorPlazaBtnDownOver.visible = false;
			pizzaparlorPlazaBtnDownOver2.visible = false;
			pizzaparlorPlazaBtnDownOver3.visible = false;
			pizzaparlorPlazaBtnDownOver4.visible = false;
			pizzaparlorPlazaBtnDownOver5.visible = false;
			pizzaparlorPlazaBtnDownOver6.visible = false;
			this.audioManager.play("pizzaparlor_sfx_DoorFrontClose");
		});

		pizzaparlorRegisterBtn.on("pointerover", () => {
			pizzaparlorRegister.setFrame("DefineSprite_207/DefineSprite_207_0002");
			pizzaparlorRegister196.visible = false;
			pizzaparlorRegister204.visible = true;
			pizzaparlorRegister204.play("pizzaparlor_register_204_animation_play");
			this.audioManager.play("pizzaparlor_sound_197");
			pizzaparlorRegister206.visible = false;
			pizzaparlorRegister206.stop();
		});

		pizzaparlorRegisterBtn.on("pointerout", () => {
			pizzaparlorRegister.setFrame("DefineSprite_207/DefineSprite_207_0003");
			pizzaparlorRegister196.visible = false;
			pizzaparlorRegister204.visible = false;
			pizzaparlorRegister204.stop();
			pizzaparlorRegister206.visible = true;
			pizzaparlorRegister206.play("pizzaparlor_register_206_animation_play");
			this.audioManager.play("pizzaparlor_sound_205");
		});

		pizzaparlorCareStationBtn.on("pointerup", () => {
			// TODO: onCareStationClick()
		});
		pizzaparlorPlazaBtn.on("pointerup", () => {
			walkToPoint(this, 760, 310);
		});

		pizzaparlorPizzatronBtn.on("pointerup", () => {
			walkToPoint(this, 330, 310);
		});

		pizzaparlorStandBtn.on("pointerup", () => {
			walkToPoint(this, 492, 312);
		});

		pizzaparlorStool01Btn.on("pointerup", () => {
			walkToPoint(this, 494, 426);
		});

		pizzaparlorStool02Btn.on("pointerup", () => {
			walkToPoint(this, 498, 510);
		});

		pizzaparlorStool03Btn.on("pointerup", () => {
			walkToPoint(this, 438, 586);
		});

		pizzaparlorStool04Btn.on("pointerup", () => {
			walkToPoint(this, 1280, 456);
		});

		pizzaparlorSeat01Btn.on("pointerup", () => {
			walkToPoint(this, 670, 480);
		});

		pizzaparlorSeat02Btn.on("pointerup", () => {
			walkToPoint(this, 810, 444);
		});

		pizzaparlorSeat03Btn.on("pointerup", () => {
			walkToPoint(this, 912, 612);
		});

		pizzaparlorSeat04Btn.on("pointerup", () => {
			walkToPoint(this, 1028, 506);
		});
		// All interactive events end here

		this.audioManager.play(PIZZA_PARLOR_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
