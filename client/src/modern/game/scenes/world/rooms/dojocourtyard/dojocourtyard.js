import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_MINE_SHACK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DOJO_COURTYARD_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

export class DojoCourtYardScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOJO_COURTYARD);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojocourtyard",
			paths: ["assets/world/rooms/dojocourtyard/dojocourtyard.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojocourtyard-hit-triggers",
			paths: ["assets/world/rooms/dojocourtyard/dojocourtyard-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "dojo_courtyard_walking_triggerr",
			"paths": ["assets/world/rooms/dojocourtyard/dojo_courtyard_walking_triggerr.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DOJO_COURTYARD_ROOM_MUSIC,
			"paths": [`assets/world/rooms/dojocourtyard/${DOJO_COURTYARD_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// dojocourtyardDojoTrigger
		const dojocourtyardDojoTrigger = this.add.image(628.5, 533.8, "dojocourtyard", "DefineSprite_87");
		dojocourtyardDojoTrigger.setOrigin(0, 0);
		dojocourtyardDojoTrigger.visible = false;

		// dojocourtyardExitTrigger
		const dojocourtyardExitTrigger = this.add.image(523.9, 804.5, "dojocourtyard", "DefineSprite_89");
		dojocourtyardExitTrigger.setOrigin(0, 0);
		dojocourtyardExitTrigger.visible = false;

		// dojocourtyardBlock
		const dojocourtyardBlock = this.add.image(-40, -40, "dojocourtyard", "DefineSprite_92");
		dojocourtyardBlock.setOrigin(0, 0);
		dojocourtyardBlock.visible = false;

		// dojocourtyardWeatherEffects
		const dojocourtyardWeatherEffects = this.add.image(-1520, -160, "dojocourtyard", "DefineSprite_182");
		dojocourtyardWeatherEffects.setOrigin(0, 0);

		// dojocourtyardCacheBitmapBackground
		const dojocourtyardCacheBitmapBackground = this.add.image(-116, -19, "dojocourtyard", "dojocourtyard_cache_bitmap_background_idle_0001");
		dojocourtyardCacheBitmapBackground.setOrigin(0, 0);

		// dojocourtyardCacheBitmapBackgroundAnimated
		const dojocourtyardCacheBitmapBackgroundAnimated = this.add.sprite(237, 73, "dojocourtyard", "dojocourtyard_cache_bitmap_background_anim_0001");
		dojocourtyardCacheBitmapBackgroundAnimated.setOrigin(0, 0);

		// dojocourtyardBackground333
		const dojocourtyardBackground333 = this.add.image(-89.0328, -81.0748, "dojocourtyard", "DefineSprite_333");
		dojocourtyardBackground333.setOrigin(0, 0);
		dojocourtyardBackground333.scaleX = 0.4444;
		dojocourtyardBackground333.scaleY = 0.996;
		dojocourtyardBackground333.visible = false;

		// dojocourtyardBackground333332
		const dojocourtyardBackground333332 = this.add.sprite(-89.0328, -81.0747, "dojocourtyard", "DefineSprite_332/DefineSprite_332_0001");
		dojocourtyardBackground333332.setOrigin(0, 0);
		dojocourtyardBackground333332.scaleX = 0.4444;
		dojocourtyardBackground333332.scaleY = 0.4427;

		// dojocourtyardDojoBtn
		const dojocourtyardDojoBtn = this.add.zone(776.0444, 497.6222, 189.6437, 167.2438);

		// dojocourtyardDojoBtnUp
		const dojocourtyardDojoBtnUp = this.add.image(694.5559, 421.9559, "dojocourtyard", "Shape_334");
		dojocourtyardDojoBtnUp.setOrigin(0, 0);
		dojocourtyardDojoBtnUp.scaleX = 0.4444;
		dojocourtyardDojoBtnUp.scaleY = 0.4444;

		// dojocourtyardDojoBtnDownOver
		const dojocourtyardDojoBtnDownOver = this.add.image(699.3114, 425.2892, "dojocourtyard", "Shape_336");
		dojocourtyardDojoBtnDownOver.setOrigin(0, 0);
		dojocourtyardDojoBtnDownOver.scaleX = 0.4444;
		dojocourtyardDojoBtnDownOver.scaleY = 0.4444;
		dojocourtyardDojoBtnDownOver.visible = false;

		// dojocourtyardDojoBtnDownOver2
		const dojocourtyardDojoBtnDownOver2 = this.add.image(694.5633, 438.3744, "dojocourtyard", "DefineSprite_338");
		dojocourtyardDojoBtnDownOver2.setOrigin(0, 0);
		dojocourtyardDojoBtnDownOver2.scaleX = 0.9955;
		dojocourtyardDojoBtnDownOver2.scaleY = 0.9955;
		dojocourtyardDojoBtnDownOver2.visible = false;

		// dojocourtyardDojoBtnDownOver3
		const dojocourtyardDojoBtnDownOver3 = this.add.image(857.6145, 438.3744, "dojocourtyard", "DefineSprite_338");
		dojocourtyardDojoBtnDownOver3.setOrigin(0, 0);
		dojocourtyardDojoBtnDownOver3.scaleX = 0.9955;
		dojocourtyardDojoBtnDownOver3.scaleY = -0.9955;
		dojocourtyardDojoBtnDownOver3.angle = 180;
		dojocourtyardDojoBtnDownOver3.visible = false;

		// dojocourtyardDojoBtnDownOverUp
		const dojocourtyardDojoBtnDownOverUp = this.add.image(698.2447, 478.3112, "dojocourtyard", "Shape_335");
		dojocourtyardDojoBtnDownOverUp.setOrigin(0, 0);
		dojocourtyardDojoBtnDownOverUp.scaleX = 0.4444;
		dojocourtyardDojoBtnDownOverUp.scaleY = 0.4444;

		// dojocourtyardCacheBitmapBackground01
		const dojocourtyardCacheBitmapBackground01 = this.add.image(28.4, -12.2, "dojocourtyard", "DefineSprite_370");
		dojocourtyardCacheBitmapBackground01.setOrigin(0, 0);

		// dojocourtyard373
		const dojocourtyard373 = this.add.image(1284.9, 591.8, "dojocourtyard", "DefineSprite_373");
		dojocourtyard373.setOrigin(0, 0);
		dojocourtyard373.setDepth(363685);

		// dojocourtyard375
		const dojocourtyard375 = this.add.image(1204.1, 660.7, "dojocourtyard", "DefineSprite_375");
		dojocourtyard375.setOrigin(0, 0);
		dojocourtyard375.setDepth(402649);

		// dojocourtyard377
		const dojocourtyard377 = this.add.image(345.7, 702.6, "dojocourtyard", "DefineSprite_377");
		dojocourtyard377.setOrigin(0, 0);
		dojocourtyard377.setDepth(404231);

		// dojocourtyard379
		const dojocourtyard379 = this.add.image(985.4, 694.3, "dojocourtyard", "DefineSprite_379");
		dojocourtyard379.setOrigin(0, 0);
		dojocourtyard379.setDepth(400551);

		// dojocourtyardForeground
		const dojocourtyardForeground = this.add.image(1387.5, 717.2, "dojocourtyard", "DefineSprite_381");
		dojocourtyardForeground.setOrigin(0, 0);
		dojocourtyardForeground.setDepth(900001);

		// dojocourtyardCardIconBtn
		const dojocourtyardCardIconBtn = this.add.image(1342.4, 819.5, "dojocourtyard", "Shape_408");
		dojocourtyardCardIconBtn.setOrigin(0, 0);
		dojocourtyardCardIconBtn.alpha = 0.001;
		dojocourtyardCardIconBtn.setDepth(950000);

		// dojocourtyardCardIconBtnUp
		const dojocourtyardCardIconBtnUp = this.add.image(1350.9, 820.9, "dojocourtyard", "DefineSprite_405");
		dojocourtyardCardIconBtnUp.setOrigin(0, 0);
		dojocourtyardCardIconBtnUp.scaleX = 0.7;
		dojocourtyardCardIconBtnUp.scaleY = 0.7;
		dojocourtyardCardIconBtnUp.setDepth(950000);

		// dojocourtyardCardIconBtnDownOver
		const dojocourtyardCardIconBtnDownOver = this.add.image(1344.67, 818.45, "dojocourtyard", "DefineSprite_407");
		dojocourtyardCardIconBtnDownOver.setOrigin(0, 0);
		dojocourtyardCardIconBtnDownOver.scaleX = 0.7;
		dojocourtyardCardIconBtnDownOver.scaleY = 0.7;
		dojocourtyardCardIconBtnDownOver.visible = false;
		dojocourtyardCardIconBtnDownOver.setDepth(950000);

		// dojocourtyardInterface410
		const dojocourtyardInterface410 = this.add.image(239, -81, "dojocourtyard", "Shape_410");
		dojocourtyardInterface410.setOrigin(0, 0);
		dojocourtyardInterface410.setDepth(900002);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojocourtyard_cache_bitmap_background_idle",
			"phaserAnimationKey": "dojocourtyard_cache_bitmap_background_idle_play",
			"textureKey": "dojocourtyard",
			"framePrefix": "dojocourtyard_cache_bitmap_background_anim_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojocourtyard_background_333_332_animation",
			"phaserAnimationKey": "dojocourtyard_background_333_332_animation_play",
			"textureKey": "dojocourtyard",
			"framePrefix": "DefineSprite_332/DefineSprite_332_",
			"frames": Array.from({ length: 96 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		dojocourtyardCacheBitmapBackgroundAnimated.play("dojocourtyard_cache_bitmap_background_idle_play");
		dojocourtyardBackground333332.visible = true;
		dojocourtyardBackground333332.play("dojocourtyard_background_333_332_animation_play");
		// Creating animations ends here

		// dojoCourtyardWalkingTriggerrPng
		const dojoCourtyardWalkingTriggerrPng = this.physics.add.sprite(760, 480, "dojo_courtyard_walking_triggerr");
		dojoCourtyardWalkingTriggerrPng.alpha = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaTopLeft = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaTopRight = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaBottomLeft = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaBottomRight = 0.001;

		// dojoCourtyardDojoTrigger
		const dojoCourtyardDojoTrigger = this.add.image(777, 589, "dojocourtyard-hit-triggers", "dojoCourtyardDojoTrigger");
		dojoCourtyardDojoTrigger.visible = false;

		// dojoCourtyardMineShackTrigger
		const dojoCourtyardMineShackTrigger = this.add.image(782, 889, "dojocourtyard-hit-triggers", "dojoCourtyardMineShackTrigger");
		dojoCourtyardMineShackTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "dojo_courtyard_walking_triggerr");

		// Setting triggers starts here
		this.triggers.push([dojoCourtyardWalkingTriggerrPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([dojoCourtyardDojoTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO, 760, 710);
		}]);

		this.triggers.push([dojoCourtyardMineShackTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK, 800, 430);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		dojocourtyardDojoBtn.setInteractive({ useHandCursor: true });
		dojocourtyardCardIconBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		dojocourtyardDojoBtn.on("pointerover", () => {
			dojocourtyardDojoBtnUp.visible = false;
			dojocourtyardDojoBtnDownOver.visible = true;
			dojocourtyardDojoBtnDownOver2.visible = true;
			dojocourtyardDojoBtnDownOver3.visible = true;
		});

		dojocourtyardDojoBtn.on("pointerout", () => {
			dojocourtyardDojoBtnUp.visible = true;
			dojocourtyardDojoBtnDownOver.visible = false;
			dojocourtyardDojoBtnDownOver2.visible = false;
			dojocourtyardDojoBtnDownOver3.visible = false;
		});

		dojocourtyardCardIconBtn.on("pointerover", () => {
			dojocourtyardCardIconBtnUp.visible = false;
			dojocourtyardCardIconBtnDownOver.visible = true;
		});

		dojocourtyardCardIconBtn.on("pointerout", () => {
			dojocourtyardCardIconBtnUp.visible = true;
			dojocourtyardCardIconBtnDownOver.visible = false;
		});
		dojocourtyardCardIconBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});
		dojocourtyardDojoBtn.on("pointerup", () => {
			walkToPoint(this, 776, 580);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_COURTYARD_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
