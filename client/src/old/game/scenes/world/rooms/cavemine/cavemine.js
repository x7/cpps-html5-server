import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_ROOM_CAVE_MINE, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_MINE, SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { buyItem } from '../../../prompt/buyItemHelper.js';
import { loadDigCoins, setupCoinDigging, updateCoinDigging } from '../../../../../../shared/game/scenes/world/rooms/coinDigging.js';
import { sendDigCoinsPacket } from '../../../../../network/packets/world/digCoinsPacket.js';
import specialMoves from '../../../../gamedata/penguin/specialMoves.json';

const MINERS_HELMET = 429;

export class CaveMineScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CAVE_MINE, "Cave Mine");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cavemine",
			paths: ["assets/world/rooms/cavemine/cavemine.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "cavemine_walking_trigger",
			paths: ["assets/world/rooms/cavemine/cavemine_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "cavemine_sound_256",
			paths: ["assets/world/rooms/cavemine/cavemine_sound_256.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "cavemine_music",
			paths: ["assets/world/rooms/cavemine/cavemine_music.mp3"]
		});

		loadDigCoins(this);
	}

	createContent() {
		// cavemineBackground
		const cavemineBackground = this.add.image(-43.5, -128.6, "cavemine", "cavemineBackgroundIdle0001");
		cavemineBackground.setOrigin(0, 0);

		// cavemineBackground2
		const cavemineBackground2 = this.add.sprite(1297.4548, 82.0722, "cavemine", "cavemineBackground2Idle0001");
		cavemineBackground2.setOrigin(0, 0);

		// cavemineBackground3
		const cavemineBackground3 = this.add.sprite(1149.762, 85.8773, "cavemine", "cavemineBackground3Idle0001");
		cavemineBackground3.setOrigin(0, 0);

		// cavemineBackground4
		const cavemineBackground4 = this.add.sprite(1297.4548, 230.1023, "cavemine", "cavemineBackground4Idle0001");
		cavemineBackground4.setOrigin(0, 0);

		// cavemineBackground4Cover
		const cavemineBackground4Cover = this.add.image(1150.6639, 80.5722, "cavemine", "cavemineBackground4CoverIdle0001");
		cavemineBackground4Cover.setOrigin(0, 0);

		// cavemineBackground5
		const cavemineBackground5 = this.add.sprite(1167.3004, 98.263, "cavemine", "cavemineBackground5Idle0001");
		cavemineBackground5.setOrigin(0, 0);

		// cavemineBackground6
		const cavemineBackground6 = this.add.sprite(1244.9643, 211.2, "cavemine", "cavemineBackground6Idle0001");
		cavemineBackground6.setOrigin(0, 0);

		// cavemineBackground7
		const cavemineBackground7 = this.add.sprite(1177.2643, 212, "cavemine", "cavemineBackground7Idle0001");
		cavemineBackground7.setOrigin(0, 0);

		// cavemineBackground8
		const cavemineBackground8 = this.add.sprite(1252.9902, 87.6, "cavemine", "cavemineBackground8Idle0001");
		cavemineBackground8.setOrigin(0, 0);

		// cavemineBackground9
		const cavemineBackground9 = this.add.sprite(1180.3902, 88.9, "cavemine", "cavemineBackground9Idle0001");
		cavemineBackground9.setOrigin(0, 0);

		// cavemineBackground10
		const cavemineBackground10 = this.add.sprite(1188.9696, 230.7906, "cavemine", "cavemineBackground10Idle0001");
		cavemineBackground10.setOrigin(0, 0);

		// cavemineBackground10Cover
		const cavemineBackground10Cover = this.add.image(1322.6, 222.5, "cavemine", "cavemineBackground10CoverIdle0001");
		cavemineBackground10Cover.setOrigin(0, 0);

		// cavemineBackground11
		const cavemineBackground11 = this.add.sprite(1134.9825, 204.2649, "cavemine", "cavemineBackground11Idle0001");
		cavemineBackground11.setOrigin(0, 0);

		// cavemineBackground11Cover
		const cavemineBackground11Cover = this.add.image(1126.5, 74, "cavemine", "cavemineBackground11CoverIdle0001");
		cavemineBackground11Cover.setOrigin(0, 0);

		// cavemineBackground12
		const cavemineBackground12 = this.add.sprite(1306.0983, 480.6927, "cavemine", "cavemineBackground12Idle0001");
		cavemineBackground12.setOrigin(0, 0);

		// cavemineBackground13
		const cavemineBackground13 = this.add.sprite(1412.6132, 539.9854, "cavemine", "cavemineBackground13Idle0001");
		cavemineBackground13.setOrigin(0, 0);

		// cavemineBackground13Cover
		const cavemineBackground13Cover = this.add.image(1311.2, 472, "cavemine", "cavemineBackground13CoverIdle0001");
		cavemineBackground13Cover.setOrigin(0, 0);

		// cavemineBackground14
		const cavemineBackground14 = this.add.sprite(822.3007, 46.5, "cavemine", "cavemineBackground14Idle0001");
		cavemineBackground14.setOrigin(0, 0);

		// cavemineWhistle5Btn
		const cavemineWhistle5Btn = this.add.image(358.3073, 50.5155, "cavemine", "Shape_57");
		cavemineWhistle5Btn.setOrigin(0, 0);
		cavemineWhistle5Btn.scaleX = 0.391;
		cavemineWhistle5Btn.scaleY = 0.3908;
		cavemineWhistle5Btn.angle = 1.145;
		cavemineWhistle5Btn.alpha = 0.001;

		// cavemine122
		const cavemine122 = this.add.image(1232.6775, 704.0599, "cavemine", "DefineSprite_122");
		cavemine122.setOrigin(0, 0);
		cavemine122.setDepth(413621);

		// cavemine132
		const cavemine132 = this.add.image(90.6, 248.2, "cavemine", "DefineSprite_132");
		cavemine132.setOrigin(0, 0);
		cavemine132.setDepth(174372);

		// cavemine134
		const cavemine134 = this.add.image(863.4, 440.5, "cavemine", "DefineSprite_134");
		cavemine134.setOrigin(0, 0);
		cavemine134.setDepth(306457);

		// cavemineAllbulbs
		const cavemineAllbulbs = this.add.image(-4.2, -4.6, "cavemine", "DefineSprite_139");
		cavemineAllbulbs.setOrigin(0, 0);
		cavemineAllbulbs.setDepth(63384);

		// cavemineLightmachine
		const cavemineLightmachine = this.add.image(983, 179.3, "cavemine", "DefineSprite_141");
		cavemineLightmachine.setOrigin(0, 0);
		cavemineLightmachine.setDepth(151541);

		// cavemineDig2signBtn
		const cavemineDig2signBtn = this.add.zone(392.25, 551.4252, 163.1, 214.8504);
		cavemineDig2signBtn.setDepth(309195);

		// cavemineDig2signBtnStates
		const cavemineDig2signBtnStates = this.add.sprite(310, 444, "cavemine", "cavemineDig2signBtnStates0001");
		cavemineDig2signBtnStates.setOrigin(0, 0);
		cavemineDig2signBtnStates.setDepth(309195);

		// cavemine160
		const cavemine160 = this.add.image(-48.5, 88.9, "cavemine", "DefineSprite_160");
		cavemine160.setOrigin(0, 0);
		cavemine160.setDepth(217068);

		// cavemine162
		const cavemine162 = this.add.image(-4, -17.9, "cavemine", "DefineSprite_162");
		cavemine162.setOrigin(0, 0);
		cavemine162.setDepth(292033);

		// cavemine169
		const cavemine169 = this.add.image(156, 93.9, "cavemine", "DefineSprite_169");
		cavemine169.setOrigin(0, 0);
		cavemine169.setDepth(48207);

		// cavemine171
		const cavemine171 = this.add.image(166.4, 167.4, "cavemine", "DefineSprite_171");
		cavemine171.setOrigin(0, 0);
		cavemine171.setDepth(130144);

		// cavemine173
		const cavemine173 = this.add.image(300.5, 175.5, "cavemine", "DefineSprite_173");
		cavemine173.setOrigin(0, 0);
		cavemine173.setDepth(132162);

		// cavemineForeground175
		const cavemineForeground175 = this.add.image(-5.1, 744.2, "cavemine", "DefineSprite_175");
		cavemineForeground175.setOrigin(0, 0);
		cavemineForeground175.setDepth(FOREGROUND_DEPTH);

		// cavemineDarkeffect
		const cavemineDarkeffect = this.add.image(12.1, -78.9, "cavemine", "cavemineDarkeffectIdle0001");
		cavemineDarkeffect.setOrigin(0, 0);
		cavemineDarkeffect.setDepth(FOREGROUND_DEPTH);

		// cavemineDarkeffect2
		const cavemineDarkeffect2 = this.add.sprite(0, 960, "cavemine", "cavemineDarkeffect2Idle0001");
		cavemineDarkeffect2.setOrigin(0, 0);
		cavemineDarkeffect2.setDepth(FOREGROUND_DEPTH);

		// cavemineDarkeffect3
		const cavemineDarkeffect3 = this.add.sprite(0, -3040, "cavemine", "cavemineDarkeffect3Idle0001");
		cavemineDarkeffect3.setOrigin(0, 0);
		cavemineDarkeffect3.setDepth(FOREGROUND_DEPTH);

		// cavemineDarkeffect3Cover
		const cavemineDarkeffect3Cover = this.add.image(12.1, -78.9, "cavemine", "cavemineDarkeffect3CoverIdle0001");
		cavemineDarkeffect3Cover.setOrigin(0, 0);
		cavemineDarkeffect3Cover.setDepth(FOREGROUND_DEPTH);

		// cavemineLightmachine2
		const cavemineLightmachine2 = this.add.image(983, 78.1, "cavemine", "cavemineLightmachine2Idle0001");
		cavemineLightmachine2.setOrigin(0, 0);
		cavemineLightmachine2.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs2
		const cavemineAllbulbs2 = this.add.sprite(437.7553, 19.4668, "cavemine", "cavemineAllbulbs2Idle0001");
		cavemineAllbulbs2.setOrigin(0, 0);
		cavemineAllbulbs2.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs23
		const cavemineAllbulbs23 = this.add.sprite(561.1057, 30.7593, "cavemine", "cavemineAllbulbs23Idle0001");
		cavemineAllbulbs23.setOrigin(0, 0);
		cavemineAllbulbs23.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs24
		const cavemineAllbulbs24 = this.add.sprite(256.7064, 30.7381, "cavemine", "cavemineAllbulbs24Idle0001");
		cavemineAllbulbs24.setOrigin(0, 0);
		cavemineAllbulbs24.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs25
		const cavemineAllbulbs25 = this.add.sprite(151.8553, 12.3668, "cavemine", "cavemineAllbulbs25Idle0001");
		cavemineAllbulbs25.setOrigin(0, 0);
		cavemineAllbulbs25.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs26
		const cavemineAllbulbs26 = this.add.sprite(692.8553, 8.4668, "cavemine", "cavemineAllbulbs26Idle0001");
		cavemineAllbulbs26.setOrigin(0, 0);
		cavemineAllbulbs26.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs27
		const cavemineAllbulbs27 = this.add.sprite(823.2544, 37.264, "cavemine", "cavemineAllbulbs27Idle0001");
		cavemineAllbulbs27.setOrigin(0, 0);
		cavemineAllbulbs27.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs28
		const cavemineAllbulbs28 = this.add.sprite(1002.9064, 16.8381, "cavemine", "cavemineAllbulbs28Idle0001");
		cavemineAllbulbs28.setOrigin(0, 0);
		cavemineAllbulbs28.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs29
		const cavemineAllbulbs29 = this.add.sprite(1191.2267, 40.1257, "cavemine", "cavemineAllbulbs29Idle0001");
		cavemineAllbulbs29.setOrigin(0, 0);
		cavemineAllbulbs29.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs210
		const cavemineAllbulbs210 = this.add.sprite(1300.3064, 11.0381, "cavemine", "cavemineAllbulbs210Idle0001");
		cavemineAllbulbs210.setOrigin(0, 0);
		cavemineAllbulbs210.setDepth(FOREGROUND_DEPTH);

		// cavemineAllbulbs211
		const cavemineAllbulbs211 = this.add.sprite(1460.2553, 29.1668, "cavemine", "cavemineAllbulbs211Idle0001");
		cavemineAllbulbs211.setOrigin(0, 0);
		cavemineAllbulbs211.setDepth(FOREGROUND_DEPTH);

		// cavemineDigArea
		const cavemineDigArea = this.add.image(253.1, 548.8, "cavemine", "DefineSprite_219");
		cavemineDigArea.setOrigin(0, 0);
		cavemineDigArea.visible = false;
		cavemineDigArea.visible = false;
		cavemineDigArea.setDepth(274126);

		// cavemine235
		const cavemine235 = this.add.image(209.9017, 81.2598, "cavemine", "DefineSprite_235");
		cavemine235.setOrigin(0, 0);
		cavemine235.setDepth(91149);

		// caveminePizzaBtn
		const caveminePizzaBtn = this.add.image(243.1323, 124.2135, "cavemine", "Shape_225");
		caveminePizzaBtn.setOrigin(0, 0);
		caveminePizzaBtn.scaleX = 0.918;
		caveminePizzaBtn.scaleY = 0.9041;
		caveminePizzaBtn.alpha = 0.001;
		caveminePizzaBtn.setDepth(91149);

		// cavemine240
		const cavemine240 = this.add.image(418.1329, 67.009, "cavemine", "DefineSprite_240");
		cavemine240.setOrigin(0, 0);
		cavemine240.scaleX = 0.77;
		cavemine240.scaleY = 0.7711;
		cavemine240.angle = 7.7991;
		cavemine240.setDepth(61225);

		// cavemine2402
		const cavemine2402 = this.add.image(576.8, 69.1058, "cavemine", "DefineSprite_240");
		cavemine2402.setOrigin(0, 0);
		cavemine2402.scaleX = -0.7704;
		cavemine2402.scaleY = 0.7715;
		cavemine2402.setDepth(57267);

		// cavemine242
		const cavemine242 = this.add.image(545.5425, 73.9323, "cavemine", "DefineSprite_242");
		cavemine242.setOrigin(0, 0);
		cavemine242.setDepth(57267);

		// cavemineLightsound
		const cavemineLightsound = this.add.sprite(209.5, -204.5, "cavemine", "DefineSprite_258/DefineSprite_258_0001");
		cavemineLightsound.setOrigin(0, 0);

		// cavemineSuperCoinRewardAnimClip
		const cavemineSuperCoinRewardAnimClip = this.add.sprite(0, 0, "cavemine-coins", "coin100/0001");
		cavemineSuperCoinRewardAnimClip.setOrigin(0.4646, 0.6964);
		cavemineSuperCoinRewardAnimClip.visible = false;

		// cavemineCoinRewardAnimClip
		const cavemineCoinRewardAnimClip = this.add.sprite(0, 0, "cavemine-coins", "coin1/0001");
		cavemineCoinRewardAnimClip.setOrigin(0.5695, 1.011);
		cavemineCoinRewardAnimClip.visible = false;

		// cavemineWalkingTrigger
		const cavemineWalkingTrigger = this.add.image(760, 480, "cavemine_walking_trigger");
		cavemineWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "cavemine_walking_trigger");

		// cavemineMineExit
		const cavemineMineExit = this.add.image(-4.4631, 309.5466, "cavemine", "DefineSprite_245");
		cavemineMineExit.setOrigin(0, 0);
		cavemineMineExit.alpha = 0.001;
		this.triggers.push([cavemineMineExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_MINE, 800, 400);
		}]);

		// caveminePoolExit
		const caveminePoolExit = this.add.image(1314.0923, 332.2399, "cavemine", "DefineSprite_247");
		caveminePoolExit.setOrigin(0, 0);
		caveminePoolExit.scaleX = 1.0007;
		caveminePoolExit.scaleY = 0.4294;
		caveminePoolExit.alpha = 0.001;
		this.triggers.push([caveminePoolExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_HIDDEN_LAKE, 200, 550);
		}]);

		// cavemineFreeitemTrigger
		const cavemineFreeitemTrigger = this.add.image(250.777, 262.8244, "cavemine", "DefineSprite_249");
		cavemineFreeitemTrigger.setOrigin(0, 0);
		cavemineFreeitemTrigger.scaleX = 0.2376;
		cavemineFreeitemTrigger.alpha = 0.001;
		this.triggers.push([cavemineFreeitemTrigger, () => {
			buyItem(MINERS_HELMET);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground2Idle",
			"phaserAnimationKey": "cavemineBackground2IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground2Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground3Idle",
			"phaserAnimationKey": "cavemineBackground3IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground3Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground4Idle",
			"phaserAnimationKey": "cavemineBackground4IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground4Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground5Idle",
			"phaserAnimationKey": "cavemineBackground5IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground5Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground6Idle",
			"phaserAnimationKey": "cavemineBackground6IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground6Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground7Idle",
			"phaserAnimationKey": "cavemineBackground7IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground7Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground8Idle",
			"phaserAnimationKey": "cavemineBackground8IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground8Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground9Idle",
			"phaserAnimationKey": "cavemineBackground9IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground9Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground10Idle",
			"phaserAnimationKey": "cavemineBackground10IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground10Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground11Idle",
			"phaserAnimationKey": "cavemineBackground11IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground11Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground12Idle",
			"phaserAnimationKey": "cavemineBackground12IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground12Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground13Idle",
			"phaserAnimationKey": "cavemineBackground13IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground13Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemineBackground14Idle",
			"phaserAnimationKey": "cavemineBackground14IdlePlay",
			"textureKey": "cavemine",
			"framePrefix": "cavemineBackground14Idle",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		cavemineBackground2.play("cavemineBackground2IdlePlay");
		cavemineBackground3.play("cavemineBackground3IdlePlay");
		cavemineBackground4.play("cavemineBackground4IdlePlay");
		cavemineBackground5.play("cavemineBackground5IdlePlay");
		cavemineBackground6.play("cavemineBackground6IdlePlay");
		cavemineBackground7.play("cavemineBackground7IdlePlay");
		cavemineBackground8.play("cavemineBackground8IdlePlay");
		cavemineBackground9.play("cavemineBackground9IdlePlay");
		cavemineBackground10.play("cavemineBackground10IdlePlay");
		cavemineBackground11.play("cavemineBackground11IdlePlay");
		cavemineBackground12.play("cavemineBackground12IdlePlay");
		cavemineBackground13.play("cavemineBackground13IdlePlay");
		cavemineBackground14.play("cavemineBackground14IdlePlay");
		playSound(this, "cavemine_sound_256");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		cavemineWhistle5Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemineDig2signBtn.setInteractive({ useHandCursor: true });
		caveminePizzaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here


		cavemineDig2signBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
		});
		cavemineDig2signBtn.on("pointerover", () => {
			cavemineDig2signBtnStates.setFrame("cavemineDig2signBtnStates0002");
		});

		cavemineDig2signBtn.on("pointerout", () => {
			cavemineDig2signBtnStates.setFrame("cavemineDig2signBtnStates0001");
		});
		// All interactive events end here

		setupCoinDigging(this, {
			area: cavemineDigArea,
			coin: cavemineCoinRewardAnimClip,
			jackpot: cavemineSuperCoinRewardAnimClip,
			moves: specialMoves.dance,
			isDancing: (client) => client.isPlayingAction() && client.actionName === "dance",
			sendDig: sendDigCoinsPacket
		});

		playMusic(this, "cavemine_music");

		super.createContent(190, 520);
	}

	update(time, delta) {
		super.update();
		updateCoinDigging(this, delta);
	}
}
