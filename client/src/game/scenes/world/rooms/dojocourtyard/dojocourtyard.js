import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_MINE_SHACK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DOJO_COURTYARD_ROOM_MUSIC } from "../../../../audio/audioConstants";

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
			type: ASSET_TYPES.PACK,
			name: "dojocourtyard",
			paths: ["assets/world/rooms/dojocourtyard/dojocourtyard-pack.json"]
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

		// dojocourtyard375
		const dojocourtyard375 = this.add.image(1204.1, 660.7, "dojocourtyard", "DefineSprite_375");
		dojocourtyard375.setOrigin(0, 0);

		// dojocourtyard377
		const dojocourtyard377 = this.add.image(345.7, 702.6, "dojocourtyard", "DefineSprite_377");
		dojocourtyard377.setOrigin(0, 0);

		// dojocourtyard379
		const dojocourtyard379 = this.add.image(985.4, 694.3, "dojocourtyard", "DefineSprite_379");
		dojocourtyard379.setOrigin(0, 0);

		// dojocourtyardForeground
		const dojocourtyardForeground = this.add.image(1387.5, 717.2, "dojocourtyard", "DefineSprite_381");
		dojocourtyardForeground.setOrigin(0, 0);

		// dojocourtyardCardIconBtn
		const dojocourtyardCardIconBtn = this.add.image(1342.4, 819.5, "dojocourtyard", "Shape_408");
		dojocourtyardCardIconBtn.setOrigin(0, 0);
		dojocourtyardCardIconBtn.alpha = 0.001;

		// dojocourtyardCardIconBtnUp
		const dojocourtyardCardIconBtnUp = this.add.image(1350.9, 820.9, "dojocourtyard", "DefineSprite_405");
		dojocourtyardCardIconBtnUp.setOrigin(0, 0);
		dojocourtyardCardIconBtnUp.scaleX = 0.7;
		dojocourtyardCardIconBtnUp.scaleY = 0.7;

		// dojocourtyardCardIconBtnDownOver
		const dojocourtyardCardIconBtnDownOver = this.add.image(1344.67, 818.45, "dojocourtyard", "DefineSprite_407");
		dojocourtyardCardIconBtnDownOver.setOrigin(0, 0);
		dojocourtyardCardIconBtnDownOver.scaleX = 0.7;
		dojocourtyardCardIconBtnDownOver.scaleY = 0.7;
		dojocourtyardCardIconBtnDownOver.visible = false;

		// dojocourtyardInterface410
		const dojocourtyardInterface410 = this.add.image(239, -81, "dojocourtyard", "Shape_410");
		dojocourtyardInterface410.setOrigin(0, 0);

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
		const dojoCourtyardWalkingTriggerrPng = this.physics.add.sprite(733, 452, "dojo_courtyard_walking_triggerr");
		dojoCourtyardWalkingTriggerrPng.scaleX = 0.9301640891465893;
		dojoCourtyardWalkingTriggerrPng.alpha = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaTopLeft = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaTopRight = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaBottomLeft = 0.001;
		dojoCourtyardWalkingTriggerrPng.alphaBottomRight = 0.001;
		dojoCourtyardWalkingTriggerrPng.body.setSize(1600, 1040, false);

		// dojoCourtyardDojoTrigger
		const dojoCourtyardDojoTrigger = this.physics.add.sprite(766, 545, "dojocourtyard", "Trigger_dojo_courtyard_dojo_trigger");
		dojoCourtyardDojoTrigger.scaleX = 0.6815906689265991;
		dojoCourtyardDojoTrigger.scaleY = 0.6965954702206402;
		dojoCourtyardDojoTrigger.alpha = 0.001;
		dojoCourtyardDojoTrigger.alphaTopLeft = 0.001;
		dojoCourtyardDojoTrigger.alphaTopRight = 0.001;
		dojoCourtyardDojoTrigger.alphaBottomLeft = 0.001;
		dojoCourtyardDojoTrigger.alphaBottomRight = 0.001;
		dojoCourtyardDojoTrigger.body.setSize(296, 111, false);

		// dojoCourtyardMineShackTrigger
		const dojoCourtyardMineShackTrigger = this.physics.add.sprite(769, 879, "dojocourtyard", "Trigger_dojo_courtyard_mine_shack_trigger");
		dojoCourtyardMineShackTrigger.scaleX = 0.9730218092242524;
		dojoCourtyardMineShackTrigger.scaleY = 0.8342724400324608;
		dojoCourtyardMineShackTrigger.alpha = 0.001;
		dojoCourtyardMineShackTrigger.alphaTopLeft = 0.001;
		dojoCourtyardMineShackTrigger.alphaTopRight = 0.001;
		dojoCourtyardMineShackTrigger.alphaBottomLeft = 0.001;
		dojoCourtyardMineShackTrigger.alphaBottomRight = 0.001;
		dojoCourtyardMineShackTrigger.body.setSize(516, 168, false);

		this.collisionMap = this.createCollisionMap(this, 733, 452, "dojo_courtyard_walking_triggerr");

		// Setting triggers starts here
		this.triggers.push([dojoCourtyardWalkingTriggerrPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([dojoCourtyardDojoTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO);
		}]);

		this.triggers.push([dojoCourtyardMineShackTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK);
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
		// All interactive events end here

		this.audioManager.play(DOJO_COURTYARD_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
