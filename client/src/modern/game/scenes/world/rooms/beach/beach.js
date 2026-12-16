import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_LIGHT_HOUSE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { BEACH_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

export class BeachScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BEACH);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "beach",
			paths: ["assets/world/rooms/beach/beach.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "beach-hit-triggers",
			paths: ["assets/world/rooms/beach/beach-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "beach_walking_trigger",
			paths: ["assets/world/rooms/beach/beach_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": BEACH_ROOM_MUSIC,
			"paths": ["assets/world/rooms/beach/beach_music.mp3"]
		});
	}

	createContent() {
		// beachWeatherEffects
		const beachWeatherEffects = this.add.image(-4, -4, "beach", "DefineSprite_174");
		beachWeatherEffects.setOrigin(0, 0);

		// beachBackground176
		const beachBackground176 = this.add.image(-146.3, 230, "beach", "DefineSprite_176");
		beachBackground176.setOrigin(0, 0);

		// beachShip
		const beachShip = this.add.image(37.1, -8.002, "beach", "beach_ship_idle_0001");
		beachShip.setOrigin(0, 0);
		beachShip.scaleY = 1.0002;

		// beachShip3
		const beachShip3 = this.add.sprite(503.4, 144.8353, "beach", "beach_ship_3_idle_0001");
		beachShip3.setOrigin(0, 0);
		beachShip3.scaleY = 1.0002;

		// beachBackground199
		const beachBackground199 = this.add.image(16.6, -21.5, "beach", "DefineSprite_199");
		beachBackground199.setOrigin(0, 0);

		// beachLightBtn
		const beachLightBtn = this.add.image(326.8, 209.5, "beach", "Shape_202");
		beachLightBtn.setOrigin(0, 0);
		beachLightBtn.alpha = 0.001;

		// beachLightBtnUp
		const beachLightBtnUp = this.add.image(350.6, 228.6, "beach", "Shape_200");
		beachLightBtnUp.setOrigin(0, 0);

		// beachLightBtnDownOver
		const beachLightBtnDownOver = this.add.image(350.5, 228.6, "beach", "Shape_201");
		beachLightBtnDownOver.setOrigin(0, 0);
		beachLightBtnDownOver.visible = false;

		// beach206
		const beach206 = this.add.image(1167.7, 258.7, "beach", "DefineSprite_206");
		beach206.setOrigin(0, 0);
		beach206.setDepth(235686);

		// beach208
		const beach208 = this.add.image(94.3, 474.8, "beach", "DefineSprite_208");
		beach208.setOrigin(0, 0);
		beach208.setDepth(264076);

		// beach210
		const beach210 = this.add.image(337.7, 370.3, "beach", "DefineSprite_210");
		beach210.setOrigin(0, 0);
		beach210.setDepth(197187);

		// beach212
		const beach212 = this.add.image(42.4, 523.4, "beach", "DefineSprite_212");
		beach212.setOrigin(0, 0);
		beach212.setDepth(296119);

		// beach214
		const beach214 = this.add.image(677.4, 621.3, "beach", "DefineSprite_214");
		beach214.setOrigin(0, 0);
		beach214.setDepth(331384);

		// beach216
		const beach216 = this.add.image(905.7, 363.2, "beach", "DefineSprite_216");
		beach216.setOrigin(0, 0);
		beach216.setDepth(254499);

		// beach218
		const beach218 = this.add.image(896.4, 465.2, "beach", "DefineSprite_218");
		beach218.setOrigin(0, 0);
		beach218.setDepth(272466);

		// beach220
		const beach220 = this.add.image(1143.1, 514.9, "beach", "DefineSprite_220");
		beach220.setOrigin(0, 0);
		beach220.setDepth(315671);

		// beach222
		const beach222 = this.add.image(783.9, 476.2, "beach", "DefineSprite_222");
		beach222.setOrigin(0, 0);
		beach222.setDepth(267418);

		// beachBucket
		const beachBucket = this.add.sprite(964.5, 504.6065, "beach", "beach_bucket_idle_0001");
		beachBucket.setOrigin(0, 0);
		beachBucket.setDepth(314495);

		// beachBucketBtn
		const beachBucketBtn = this.add.image(975.1, 576.9, "beach", "Shape_227");
		beachBucketBtn.setOrigin(0, 0);
		beachBucketBtn.alpha = 0.001;
		beachBucketBtn.setDepth(314495);

		// beachInterface
		const beachInterface = this.add.image(239, -81, "beach", "DefineSprite_261");
		beachInterface.setOrigin(0, 0);
		beachInterface.setDepth(900002);

		// beachBlock
		const beachBlock = this.add.image(0, 0, "beach", "DefineSprite_263");
		beachBlock.setOrigin(0, 0);
		beachBlock.visible = false;

		// beachLight
		const beachLight = this.add.image(341.4, 356, "beach", "DefineSprite_265");
		beachLight.setOrigin(0, 0);
		beachLight.visible = false;

		// beachShip2
		const beachShip2 = this.add.image(506.1, 252.3, "beach", "DefineSprite_267");
		beachShip2.setOrigin(0, 0);
		beachShip2.visible = false;

		// beachDock
		const beachDock = this.add.image(1071.4, 287.9, "beach", "DefineSprite_269");
		beachDock.setOrigin(0, 0);
		beachDock.visible = false;

		// beachVillage
		const beachVillage = this.add.image(770, 252.3, "beach", "DefineSprite_271");
		beachVillage.setOrigin(0, 0);
		beachVillage.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_ship_3_idle",
			"phaserAnimationKey": "beach_ship_3_idle_play",
			"textureKey": "beach",
			"framePrefix": "beach_ship_3_idle_",
			"frames": Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_idle",
			"phaserAnimationKey": "beach_bucket_idle_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_1",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_1_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_1_",
			"frames": Array.from({ length: 59 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_2",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_2_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_2_",
			"frames": Array.from({ length: 58 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_3",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_3_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_3_",
			"frames": Array.from({ length: 58 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_4",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_4_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_4_",
			"frames": Array.from({ length: 51 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_5",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_5_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_5_",
			"frames": Array.from({ length: 78 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		this.tweens.add({ targets: beachShip, y: [-8, -8.1, -8.2, -8.2, -8.3, -8.4, -8.5, -8.5, -8.6, -8.7, -8.8, -8.8, -8.9, -9, -9.1, -9.2, -9.2, -9.3, -9.4, -9.5, -9.5, -9.6, -9.7, -9.8, -9.8, -9.9, -10, -10.1, -10.2, -10.2, -10.3, -10.4, -10.5, -10.5, -10.6, -10.7, -10.8, -10.8, -10.9, -11, -11, -11, -11, -11, -11, -11, -11, -11, -11, -11, -10.9, -10.8, -10.8, -10.7, -10.6, -10.5, -10.5, -10.4, -10.3, -10.2, -10.2, -10.1, -10, -9.9, -9.9, -9.8, -9.7, -9.6, -9.6, -9.5, -9.4, -9.3, -9.3, -9.2, -9.1, -9, -9, -8.9, -8.8, -8.7, -8.7, -8.6, -8.5, -8.4, -8.4, -8.3, -8.2, -8.1, -8.1, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8], duration: 4167, repeat: -1, interpolation: "linear" });
		beachShip3.play("beach_ship_3_idle_play");
		// Creating animations ends here

		// beachWalkingTrigger
		const beachWalkingTrigger = this.physics.add.sprite(760, 480, "beach_walking_trigger");
		beachWalkingTrigger.alpha = 0.001;
		beachWalkingTrigger.alphaTopLeft = 0.001;
		beachWalkingTrigger.alphaTopRight = 0.001;
		beachWalkingTrigger.alphaBottomLeft = 0.001;
		beachWalkingTrigger.alphaBottomRight = 0.001;

		// beachLightHouseTrigger
		const beachLightHouseTrigger = this.add.image(429, 402, "beach-hit-triggers", "beachLightHouseTrigger");
		beachLightHouseTrigger.visible = false;

		// beachPirateShipTrigger
		const beachPirateShipTrigger = this.add.image(641, 315, "beach-hit-triggers", "beachPirateShipTrigger");
		beachPirateShipTrigger.visible = false;

		// beachSkiVillageTrigger
		const beachSkiVillageTrigger = this.add.image(926, 298, "beach-hit-triggers", "beachSkiVillageTrigger");
		beachSkiVillageTrigger.visible = false;

		// beachDocksTrigger
		const beachDocksTrigger = this.add.image(1181, 374, "beach-hit-triggers", "beachDocksTrigger");
		beachDocksTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "beach_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([beachWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([beachLightHouseTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_LIGHT_HOUSE, 600, 550);
		}]);

		this.triggers.push([beachPirateShipTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP, 880, 600);
		}]);

		this.triggers.push([beachSkiVillageTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 320, 790);
		}]);

		this.triggers.push([beachDocksTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOCKS, 460, 360);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		beachLightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beachBucketBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		beachLightBtn.on("pointerover", () => {
			beachLightBtnUp.visible = false;
			beachLightBtnDownOver.visible = true;
		});

		beachLightBtn.on("pointerout", () => {
			beachLightBtnUp.visible = true;
			beachLightBtnDownOver.visible = false;
		});

		beachBucketBtn.on("pointerover", () => {
			const beachBucketNext = { "beach_bucket_idle_play": "beach_bucket_bucket_btn_over_1_play", "beach_bucket_bucket_btn_over_1_play": "beach_bucket_bucket_btn_over_2_play", "beach_bucket_bucket_btn_over_2_play": "beach_bucket_bucket_btn_over_3_play", "beach_bucket_bucket_btn_over_3_play": "beach_bucket_bucket_btn_over_4_play", "beach_bucket_bucket_btn_over_4_play": "beach_bucket_bucket_btn_over_5_play", "beach_bucket_bucket_btn_over_5_play": "beach_bucket_bucket_btn_over_1_play" };
			beachBucket.play(beachBucketNext[beachBucket.anims.currentAnim ? beachBucket.anims.currentAnim.key : "beach_bucket_idle_play"]);
		});
		beachLightBtn.on("pointerup", () => {
			walkToPoint(this, 440, 400);
		});
		// All interactive events end here

		this.audioManager.play(BEACH_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
