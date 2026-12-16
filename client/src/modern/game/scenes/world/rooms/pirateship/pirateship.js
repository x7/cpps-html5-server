import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_BEACH, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_NEST } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PIRATE_SHIP_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"pirateship_sfx_DoorClose.mp3",
	"pirateship_sfx_DoorOpen.mp3",
	"pirateship_sound_273.mp3"
];

export class PirateShipScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PIRATE_SHIP);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pirateship",
			paths: ["assets/world/rooms/pirateship/pirateship.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pirateship-hit-triggers",
			paths: ["assets/world/rooms/pirateship/pirateship-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "pirateship_walking_trigger",
			paths: ["assets/world/rooms/pirateship/pirateship_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "pirateship_walking_trigger",
			"paths": ["assets/world/rooms/pirateship/pirate_ship_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pirateship/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PIRATE_SHIP_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pirateship/${PIRATE_SHIP_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pirateshipWeatherEffects
		const pirateshipWeatherEffects = this.add.image(-1520, -160, "pirateship", "DefineSprite_172");
		pirateshipWeatherEffects.setOrigin(0, 0);

		// pirateshipBackground201
		const pirateshipBackground201 = this.add.image(-20, 64, "pirateship", "DefineSprite_201");
		pirateshipBackground201.setOrigin(0, 0);

		// pirateshipFlag202
		const pirateshipFlag202 = this.add.image(294, 19.8, "pirateship", "Shape_202");
		pirateshipFlag202.setOrigin(0, 0);

		// pirateshipFlagBtn
		const pirateshipFlagBtn = this.add.image(143.5, 36.2, "pirateship", "Shape_217");
		pirateshipFlagBtn.setOrigin(0, 0);
		pirateshipFlagBtn.alpha = 0.001;

		// pirateshipFlagBtnUp
		const pirateshipFlagBtnUp = this.add.image(143.5, 35.2, "pirateship", "Shape_203");
		pirateshipFlagBtnUp.setOrigin(0, 0);

		// pirateshipFlagBtnDownOver
		const pirateshipFlagBtnDownOver = this.add.sprite(140.7, 34.7, "pirateship", "DefineSprite_216/DefineSprite_216_0001");
		pirateshipFlagBtnDownOver.setOrigin(0, 0);
		pirateshipFlagBtnDownOver.visible = false;

		// pirateship232
		const pirateship232 = this.add.image(204.3, 185.5, "pirateship", "pirateship_232_idle_0001");
		pirateship232.setOrigin(0, 0);
		pirateship232.setDepth(144130);

		// pirateship2322
		const pirateship2322 = this.add.sprite(236.0748, 232.574, "pirateship", "pirateship_232_2_idle_0001");
		pirateship2322.setOrigin(0, 0);
		pirateship2322.setDepth(144130);

		// pirateship2322Cover
		const pirateship2322Cover = this.add.image(236.5, 232.7, "pirateship", "pirateship_232_2_cover_idle_0001");
		pirateship2322Cover.setOrigin(0, 0);
		pirateship2322Cover.setDepth(144130);

		// pirateship234
		const pirateship234 = this.add.image(1320.1, 326.9, "pirateship", "DefineSprite_234");
		pirateship234.setOrigin(0, 0);
		pirateship234.setDepth(191682);

		// pirateship236
		const pirateship236 = this.add.image(1329, 310.2, "pirateship", "DefineSprite_236");
		pirateship236.setOrigin(0, 0);
		pirateship236.setDepth(215665);

		// pirateship200
		const pirateship200 = this.add.image(127.6399, 312.3043, "pirateship", "DefineSprite_200");
		pirateship200.setOrigin(0, 0);
		pirateship200.setDepth(180092);

		// pirateship2002
		const pirateship2002 = this.add.image(115.6399, 245.3043, "pirateship", "DefineSprite_200");
		pirateship2002.setOrigin(0, 0);
		pirateship2002.setDepth(180092);

		// pirateship190
		const pirateship190 = this.add.image(82.1914, 374.2251, "pirateship", "DefineSprite_190");
		pirateship190.setOrigin(0, 0);
		pirateship190.scaleX = 1.0051;
		pirateship190.scaleY = 1.0076;
		pirateship190.angle = -5.7689;
		pirateship190.setDepth(180092);

		// pirateship186
		const pirateship186 = this.add.image(54.2914, 429.8251, "pirateship", "DefineSprite_186");
		pirateship186.setOrigin(0, 0);
		pirateship186.scaleX = 1.1846;
		pirateship186.scaleY = 1.1918;
		pirateship186.angle = -5.7689;
		pirateship186.setDepth(180092);

		// pirateship192
		const pirateship192 = this.add.image(98.4, 346.1, "pirateship", "DefineSprite_192");
		pirateship192.setOrigin(0, 0);
		pirateship192.setDepth(180092);

		// pirateship1922
		const pirateship1922 = this.add.image(130.4, 228.1, "pirateship", "DefineSprite_192");
		pirateship1922.setOrigin(0, 0);
		pirateship1922.setDepth(180092);

		// pirateship1923
		const pirateship1923 = this.add.image(128.4, 207.1, "pirateship", "DefineSprite_192");
		pirateship1923.setOrigin(0, 0);
		pirateship1923.setDepth(180092);

		// pirateship244
		const pirateship244 = this.add.image(-5.3, 397.6, "pirateship", "DefineSprite_244");
		pirateship244.setOrigin(0, 0);
		pirateship244.setDepth(362400);

		// pirateship246
		const pirateship246 = this.add.image(324.2, 331, "pirateship", "DefineSprite_246");
		pirateship246.setOrigin(0, 0);
		pirateship246.setDepth(214184);

		// pirateship249
		const pirateship249 = this.add.image(673.2, 84.3, "pirateship", "DefineSprite_249");
		pirateship249.setOrigin(0, 0);
		pirateship249.setDepth(238381);

		// pirateshipDoorwall
		const pirateshipDoorwall = this.add.sprite(373.5, 359.8, "pirateship", "DefineSprite_264/DefineSprite_264_0001");
		pirateshipDoorwall.setOrigin(0, 0);
		pirateshipDoorwall.setDepth(210256);

		// pirateshipShipholdBtn
		const pirateshipShipholdBtn = this.add.image(464.1, 423.7, "pirateship", "Shape_257");
		pirateshipShipholdBtn.setOrigin(0, 0);
		pirateshipShipholdBtn.alpha = 0.001;
		pirateshipShipholdBtn.setDepth(210256);

		// pirateshipShipholdBtnDownOver
		const pirateshipShipholdBtnDownOver = this.add.image(461, 423, "pirateship", "Shape_253");
		pirateshipShipholdBtnDownOver.setOrigin(0, 0);
		pirateshipShipholdBtnDownOver.visible = false;
		pirateshipShipholdBtnDownOver.setDepth(210256);

		// pirateshipShipholdBtnUp
		const pirateshipShipholdBtnUp = this.add.image(465, 418.3, "pirateship", "Shape_252");
		pirateshipShipholdBtnUp.setOrigin(0, 0);
		pirateshipShipholdBtnUp.setDepth(210256);

		// pirateshipShipholdBtnDownOver2
		const pirateshipShipholdBtnDownOver2 = this.add.image(470.1, 369.6, "pirateship", "Shape_254");
		pirateshipShipholdBtnDownOver2.setOrigin(0, 0);
		pirateshipShipholdBtnDownOver2.visible = false;
		pirateshipShipholdBtnDownOver2.setDepth(210256);

		// pirateshipShipholdBtnDownOver3
		const pirateshipShipholdBtnDownOver3 = this.add.image(428.6, 507.1, "pirateship", "Shape_255");
		pirateshipShipholdBtnDownOver3.setOrigin(0, 0);
		pirateshipShipholdBtnDownOver3.visible = false;
		pirateshipShipholdBtnDownOver3.setDepth(210256);

		// pirateshipShipholdBtnDownOver4
		const pirateshipShipholdBtnDownOver4 = this.add.image(494.4, 421.2, "pirateship", "Shape_256");
		pirateshipShipholdBtnDownOver4.setOrigin(0, 0);
		pirateshipShipholdBtnDownOver4.visible = false;
		pirateshipShipholdBtnDownOver4.setDepth(210256);

		// pirateship267
		const pirateship267 = this.add.image(1038.5, 344, "pirateship", "DefineSprite_267");
		pirateship267.setOrigin(0, 0);
		pirateship267.setDepth(187544);

		// pirateshipForeground
		const pirateshipForeground = this.add.image(446.6, -20, "pirateship", "pirateship_foreground_idle_0001");
		pirateshipForeground.setOrigin(0, 0);
		pirateshipForeground.setDepth(900001);

		// pirateshipForeground2
		const pirateshipForeground2 = this.add.sprite(418.8, 61.0796, "pirateship", "pirateship_foreground_2_idle_0001");
		pirateshipForeground2.setOrigin(0, 0);
		pirateshipForeground2.setDepth(900001);

		// pirateshipForeground3
		const pirateshipForeground3 = this.add.sprite(485.1427, 79.4498, "pirateship", "pirateship_foreground_3_idle_0001");
		pirateshipForeground3.setOrigin(0, 0);
		pirateshipForeground3.setDepth(900001);

		// pirateshipLadderBtn
		const pirateshipLadderBtn = this.add.image(699.9, -6.0146, "pirateship", "Shape_290");
		pirateshipLadderBtn.setOrigin(0, 0);
		pirateshipLadderBtn.scaleY = 1.0001;
		pirateshipLadderBtn.alpha = 0.001;
		pirateshipLadderBtn.setDepth(900001);

		// pirateshipLadderBtnDownOverUp
		const pirateshipLadderBtnDownOverUp = this.add.image(760.9, 130.4, "pirateship", "Shape_271");
		pirateshipLadderBtnDownOverUp.setOrigin(0, 0);
		pirateshipLadderBtnDownOverUp.scaleY = 1.0001;
		pirateshipLadderBtnDownOverUp.setDepth(900001);

		// pirateshipLadderBtnDownOver
		const pirateshipLadderBtnDownOver = this.add.sprite(771.1, -80.2225, "pirateship", "DefineSprite_289/DefineSprite_289_0001");
		pirateshipLadderBtnDownOver.setOrigin(0, 0);
		pirateshipLadderBtnDownOver.scaleY = 1.0001;
		pirateshipLadderBtnDownOver.visible = false;
		pirateshipLadderBtnDownOver.setDepth(900001);

		// pirateshipBlock
		const pirateshipBlock = this.add.image(0, 0, "pirateship", "DefineSprite_320");
		pirateshipBlock.setOrigin(0, 0);
		pirateshipBlock.visible = false;

		// pirateshipBeach
		const pirateshipBeach = this.add.image(831.1998, 677.9, "pirateship", "DefineSprite_322");
		pirateshipBeach.setOrigin(0, 0);
		pirateshipBeach.scaleX = 1.6667;
		pirateshipBeach.scaleY = 0.6;
		pirateshipBeach.visible = false;

		// pirateshipShiphold
		const pirateshipShiphold = this.add.image(454, 426, "pirateship", "DefineSprite_324");
		pirateshipShiphold.setOrigin(0, 0);
		pirateshipShiphold.visible = false;

		// pirateshipInterface
		const pirateshipInterface = this.add.image(239, -81, "pirateship", "DefineSprite_327");
		pirateshipInterface.setOrigin(0, 0);
		pirateshipInterface.setDepth(900002);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_flag_btn_down_over_animation",
			"phaserAnimationKey": "pirateship_flag_btn_down_over_animation_play",
			"textureKey": "pirateship",
			"framePrefix": "DefineSprite_216/DefineSprite_216_",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_232_2_idle",
			"phaserAnimationKey": "pirateship_232_2_idle_play",
			"textureKey": "pirateship",
			"framePrefix": "pirateship_232_2_idle_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_foreground_2_idle",
			"phaserAnimationKey": "pirateship_foreground_2_idle_play",
			"textureKey": "pirateship",
			"framePrefix": "pirateship_foreground_2_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_foreground_3_idle",
			"phaserAnimationKey": "pirateship_foreground_3_idle_play",
			"textureKey": "pirateship",
			"framePrefix": "pirateship_foreground_3_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_ladder_btn_down_over_animation",
			"phaserAnimationKey": "pirateship_ladder_btn_down_over_animation_play",
			"textureKey": "pirateship",
			"framePrefix": "DefineSprite_289/DefineSprite_289_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		pirateship2322.play("pirateship_232_2_idle_play");
		pirateshipForeground2.play("pirateship_foreground_2_idle_play");
		pirateshipForeground3.play("pirateship_foreground_3_idle_play");
		// Creating animations ends here

		// pirateShipWalkingTriggerPng
		const pirateShipWalkingTriggerPng = this.physics.add.sprite(760, 480, "pirateship_walking_trigger");
		pirateShipWalkingTriggerPng.alpha = 0.001;
		pirateShipWalkingTriggerPng.alphaTopLeft = 0.001;
		pirateShipWalkingTriggerPng.alphaTopRight = 0.001;
		pirateShipWalkingTriggerPng.alphaBottomLeft = 0.001;
		pirateShipWalkingTriggerPng.alphaBottomRight = 0.001;

		// pirateShipBeachTriggerPng
		const pirateShipBeachTriggerPng = this.add.image(930, 743, "pirateship-hit-triggers", "pirateShipBeachTriggerPng");
		pirateShipBeachTriggerPng.visible = false;

		// pirateShipShipHoldTrigger
		const pirateShipShipHoldTrigger = this.add.image(548, 496, "pirateship-hit-triggers", "pirateShipShipHoldTrigger");
		pirateShipShipHoldTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "pirateship_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([pirateShipWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pirateShipBeachTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH, 712, 444);
		}]);

		this.triggers.push([pirateShipShipHoldTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_HOLD, 1220, 780);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pirateshipFlagBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pirateshipShipholdBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pirateshipLadderBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pirateshipFlagBtn.on("pointerover", () => {
			pirateshipFlagBtnUp.visible = false;
			pirateshipFlagBtnDownOver.visible = true;
			pirateshipFlagBtnDownOver.play("pirateship_flag_btn_down_over_animation_play");
		});

		pirateshipFlagBtn.on("pointerout", () => {
			pirateshipFlagBtnUp.visible = true;
			pirateshipFlagBtnDownOver.visible = false;
			pirateshipFlagBtnDownOver.stop();
		});

		pirateshipShipholdBtn.on("pointerover", () => {
			pirateshipShipholdBtnUp.visible = false;
			pirateshipShipholdBtnDownOver.visible = true;
			pirateshipShipholdBtnDownOver2.visible = true;
			pirateshipShipholdBtnDownOver3.visible = true;
			pirateshipShipholdBtnDownOver4.visible = true;
			this.audioManager.play("pirateship_sfx_DoorOpen");
		});

		pirateshipShipholdBtn.on("pointerout", () => {
			pirateshipShipholdBtnUp.visible = true;
			pirateshipShipholdBtnDownOver.visible = false;
			pirateshipShipholdBtnDownOver2.visible = false;
			pirateshipShipholdBtnDownOver3.visible = false;
			pirateshipShipholdBtnDownOver4.visible = false;
			this.audioManager.play("pirateship_sfx_DoorClose");
		});

		pirateshipLadderBtn.on("pointerover", () => {
			pirateshipLadderBtnDownOver.visible = true;
			pirateshipLadderBtnDownOver.play("pirateship_ladder_btn_down_over_animation_play");
			this.audioManager.play("pirateship_sound_273");
		});

		pirateshipLadderBtn.on("pointerout", () => {
			pirateshipLadderBtnDownOver.visible = false;
			pirateshipLadderBtnDownOver.stop();
		});

		pirateshipLadderBtn.on("pointerup", () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_NEST, 712, 444);
		});
		pirateshipShipholdBtn.on("pointerup", () => {
			walkToPoint(this, 600, 484);
		});
		// All interactive events end here

		this.audioManager.play(PIRATE_SHIP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
