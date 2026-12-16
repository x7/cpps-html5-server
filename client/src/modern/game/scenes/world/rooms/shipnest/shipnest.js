import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_NEST } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"shipnest_sound_227.mp3",
	"shipnest_sound_240.mp3"
];

export class ShipNestScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_NEST);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shipnest",
			paths: ["assets/world/rooms/shipnest/shipnest.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shipnest-hit-triggers",
			paths: ["assets/world/rooms/shipnest/shipnest-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ship_nest_walking_trigger",
			"paths": ["assets/world/rooms/shipnest/ship_nest_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/shipnest/" + file]
			});
		}
	}

	createContent() {
		// shipnestBackground
		const shipnestBackground = this.add.image(-79.6, -80, "shipnest", "shipnest_background_idle_0001");
		shipnestBackground.setOrigin(0, 0);

		// shipnestBackground2
		const shipnestBackground2 = this.add.sprite(200.1, 765.3826, "shipnest", "shipnest_background_2_idle_0001");
		shipnestBackground2.setOrigin(0, 0);

		// shipnestBackground3
		const shipnestBackground3 = this.add.sprite(266.4427, 783.7509, "shipnest", "shipnest_background_3_idle_0001");
		shipnestBackground3.setOrigin(0, 0);

		// shipnestPowderbarrel
		const shipnestPowderbarrel = this.add.sprite(903.3, 312.1, "shipnest", "DefineSprite_209/DefineSprite_209_0001");
		shipnestPowderbarrel.setOrigin(0, 0);
		shipnestPowderbarrel.setDepth(222451);

		// shipnest211
		const shipnest211 = this.add.image(984.8, 381.7, "shipnest", "DefineSprite_211");
		shipnest211.setOrigin(0, 0);
		shipnest211.setDepth(190492);

		// shipnest213
		const shipnest213 = this.add.image(333.1, 587.5, "shipnest", "DefineSprite_213");
		shipnest213.setOrigin(0, 0);
		shipnest213.setDepth(316166);

		// shipnest255
		const shipnest255 = this.add.sprite(-30.8, 33.2, "shipnest", "shipnest_255_idle_0001");
		shipnest255.setOrigin(0, 0);
		shipnest255.setDepth(242273);

		// shipnest2553
		const shipnest2553 = this.add.sprite(280.8, 389.9, "shipnest", "shipnest_255_3_idle_0001");
		shipnest2553.setOrigin(0, 0);
		shipnest2553.setDepth(242273);

		// shipnest2554
		const shipnest2554 = this.add.sprite(208.6618, 258.182, "shipnest", "shipnest_255_4_idle_0001");
		shipnest2554.setOrigin(0, 0);
		shipnest2554.setDepth(242273);

		// shipnest2555
		const shipnest2555 = this.add.sprite(458.3198, 316.9163, "shipnest", "shipnest_255_5_idle_0001");
		shipnest2555.setOrigin(0, 0);
		shipnest2555.setDepth(242273);

		// shipnest243
		const shipnest243 = this.add.image(268.9, 295.4, "shipnest", "Shape_242");
		shipnest243.setOrigin(0, 0);
		shipnest243.alpha = 0.001;
		shipnest243.setDepth(242273);

		// shipnestFlagBtn
		const shipnestFlagBtn = this.add.image(441.7, 51.7, "shipnest", "Shape_271");
		shipnestFlagBtn.setOrigin(0, 0);
		shipnestFlagBtn.alpha = 0.001;
		shipnestFlagBtn.setDepth(261370);

		// shipnestFlagBtnDownOver
		const shipnestFlagBtnDownOver = this.add.sprite(432.9024, 49.9043, "shipnest", "DefineSprite_270/DefineSprite_270_0001");
		shipnestFlagBtnDownOver.setOrigin(0, 0);
		shipnestFlagBtnDownOver.scaleX = 0.8;
		shipnestFlagBtnDownOver.scaleY = 0.8;
		shipnestFlagBtnDownOver.visible = false;
		shipnestFlagBtnDownOver.setDepth(261370);

		// shipnestFlagBtnUp
		const shipnestFlagBtnUp = this.add.image(440.1023, 50.0643, "shipnest", "Shape_256");
		shipnestFlagBtnUp.setOrigin(0, 0);
		shipnestFlagBtnUp.scaleX = 0.8;
		shipnestFlagBtnUp.scaleY = 0.8;
		shipnestFlagBtnUp.setDepth(261370);

		// shipnestFlag273
		const shipnestFlag273 = this.add.image(736, 13.1, "shipnest", "Shape_273");
		shipnestFlag273.setOrigin(0, 0);
		shipnestFlag273.setDepth(261370);

		// shipnestForeground
		const shipnestForeground = this.add.image(234.1, 493, "shipnest", "DefineSprite_277");
		shipnestForeground.setOrigin(0, 0);
		shipnestForeground.setDepth(900001);

		// shipnestShip
		const shipnestShip = this.add.image(890.7, 651.5822, "shipnest", "DefineSprite_279");
		shipnestShip.setOrigin(0, 0);
		shipnestShip.scaleX = 0.9997;
		shipnestShip.scaleY = 1.0003;
		shipnestShip.visible = false;
		shipnestShip.setDepth(900001);

		// shipnestBlock
		const shipnestBlock = this.add.image(0, 0, "shipnest", "DefineSprite_282");
		shipnestBlock.setOrigin(0, 0);
		shipnestBlock.visible = false;

		// shipnestInterface
		const shipnestInterface = this.add.image(239, -81, "shipnest", "DefineSprite_284");
		shipnestInterface.setOrigin(0, 0);
		shipnestInterface.setDepth(900002);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_background_2_idle",
			"phaserAnimationKey": "shipnest_background_2_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_background_2_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_background_3_idle",
			"phaserAnimationKey": "shipnest_background_3_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_background_3_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_idle",
			"phaserAnimationKey": "shipnest_255_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_3_idle",
			"phaserAnimationKey": "shipnest_255_3_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_3_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_3_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_3_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_3_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_4_idle",
			"phaserAnimationKey": "shipnest_255_4_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_4_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_4_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_4_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_5_idle",
			"phaserAnimationKey": "shipnest_255_5_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_5_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_5_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_5_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_flag_btn_down_over_animation",
			"phaserAnimationKey": "shipnest_flag_btn_down_over_animation_play",
			"textureKey": "shipnest",
			"framePrefix": "DefineSprite_270/DefineSprite_270_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		shipnestBackground2.play("shipnest_background_2_idle_play");
		shipnestBackground3.play("shipnest_background_3_idle_play");
		// Creating animations ends here

		// shipNestWalkingTriggerPng
		const shipNestWalkingTriggerPng = this.physics.add.sprite(760, 480, "ship_nest_walking_trigger");
		shipNestWalkingTriggerPng.alpha = 0.001;
		shipNestWalkingTriggerPng.alphaTopLeft = 0.001;
		shipNestWalkingTriggerPng.alphaTopRight = 0.001;
		shipNestWalkingTriggerPng.alphaBottomLeft = 0.001;
		shipNestWalkingTriggerPng.alphaBottomRight = 0.001;

		// shipNestPirateShipTrigger
		const shipNestPirateShipTrigger = this.add.image(1027, 705, "shipnest-hit-triggers", "shipNestPirateShipTrigger");
		shipNestPirateShipTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "ship_nest_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([shipNestWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([shipNestPirateShipTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP, 830, 496);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		shipnest243.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipnestFlagBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shipnestFlagBtn.on("pointerover", () => {
			shipnestFlagBtnUp.visible = false;
			shipnestFlagBtnDownOver.visible = true;
			shipnestFlagBtnDownOver.play("shipnest_flag_btn_down_over_animation_play");
		});

		shipnestFlagBtn.on("pointerout", () => {
			shipnestFlagBtnUp.visible = true;
			shipnestFlagBtnDownOver.visible = false;
			shipnestFlagBtnDownOver.stop();
		});

		shipnest243.on("pointerover", () => {
			shipnest255.chain();
			shipnest255.play("shipnest_255_shipnest_243_over_play");
			shipnest255.chain({ key: "shipnest_255_idle_play", startFrame: 0 });
			shipnest2553.chain();
			shipnest2553.play("shipnest_255_3_shipnest_243_over_play");
			shipnest2553.chain({ key: "shipnest_255_3_idle_play", startFrame: 0 });
			shipnest2554.chain();
			shipnest2554.play("shipnest_255_4_shipnest_243_over_play");
			shipnest2554.chain({ key: "shipnest_255_4_idle_play", startFrame: 0 });
			shipnest2555.chain();
			shipnest2555.play("shipnest_255_5_shipnest_243_over_play");
			shipnest2555.chain({ key: "shipnest_255_5_idle_play", startFrame: 0 });
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
