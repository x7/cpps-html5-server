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
		// dojocourtyard_dojo_trigger
		const dojocourtyard_dojo_trigger = this.add.image(628.5, 533.8, "dojocourtyard", "DefineSprite_87");
		dojocourtyard_dojo_trigger.setOrigin(0, 0);
		dojocourtyard_dojo_trigger.visible = false;

		// dojocourtyard_exit_trigger
		const dojocourtyard_exit_trigger = this.add.image(523.9, 804.5, "dojocourtyard", "DefineSprite_89");
		dojocourtyard_exit_trigger.setOrigin(0, 0);
		dojocourtyard_exit_trigger.visible = false;

		// dojocourtyard_block
		const dojocourtyard_block = this.add.image(-40, -40, "dojocourtyard", "DefineSprite_92");
		dojocourtyard_block.setOrigin(0, 0);
		dojocourtyard_block.visible = false;

		// dojocourtyard_weather_effects
		const dojocourtyard_weather_effects = this.add.image(-1520, -160, "dojocourtyard", "DefineSprite_182");
		dojocourtyard_weather_effects.setOrigin(0, 0);

		// dojocourtyard_cache_bitmap_background
		const dojocourtyard_cache_bitmap_background = this.add.image(-116, -19, "dojocourtyard", "dojocourtyard_cache_bitmap_background_idle_0001");
		dojocourtyard_cache_bitmap_background.setOrigin(0, 0);

		// dojocourtyard_cache_bitmap_background_animated
		const dojocourtyard_cache_bitmap_background_animated = this.add.sprite(237, 73, "dojocourtyard", "dojocourtyard_cache_bitmap_background_anim_0001");
		dojocourtyard_cache_bitmap_background_animated.setOrigin(0, 0);

		// dojocourtyard_background_333
		const dojocourtyard_background_333 = this.add.image(-89.0328, -81.0748, "dojocourtyard", "DefineSprite_333");
		dojocourtyard_background_333.setOrigin(0, 0);
		dojocourtyard_background_333.scaleX = 0.4444;
		dojocourtyard_background_333.scaleY = 0.996;
		dojocourtyard_background_333.visible = false;

		// dojocourtyard_background_333_332
		const dojocourtyard_background_333_332 = this.add.sprite(-89.0328, -81.0747, "dojocourtyard", "DefineSprite_332/DefineSprite_332_0001");
		dojocourtyard_background_333_332.setOrigin(0, 0);
		dojocourtyard_background_333_332.scaleX = 0.4444;
		dojocourtyard_background_333_332.scaleY = 0.4427;

		// dojocourtyard_dojo_btn
		const dojocourtyard_dojo_btn = this.add.zone(776.0444, 497.6222, 189.6437, 167.2438);

		// dojocourtyard_dojo_btn_up
		const dojocourtyard_dojo_btn_up = this.add.image(694.5559, 421.9559, "dojocourtyard", "Shape_334");
		dojocourtyard_dojo_btn_up.setOrigin(0, 0);
		dojocourtyard_dojo_btn_up.scaleX = 0.4444;
		dojocourtyard_dojo_btn_up.scaleY = 0.4444;

		// dojocourtyard_dojo_btn_down_over
		const dojocourtyard_dojo_btn_down_over = this.add.image(699.3114, 425.2892, "dojocourtyard", "Shape_336");
		dojocourtyard_dojo_btn_down_over.setOrigin(0, 0);
		dojocourtyard_dojo_btn_down_over.scaleX = 0.4444;
		dojocourtyard_dojo_btn_down_over.scaleY = 0.4444;
		dojocourtyard_dojo_btn_down_over.visible = false;

		// dojocourtyard_dojo_btn_down_over_2
		const dojocourtyard_dojo_btn_down_over_2 = this.add.image(694.5633, 438.3744, "dojocourtyard", "DefineSprite_338");
		dojocourtyard_dojo_btn_down_over_2.setOrigin(0, 0);
		dojocourtyard_dojo_btn_down_over_2.scaleX = 0.9955;
		dojocourtyard_dojo_btn_down_over_2.scaleY = 0.9955;
		dojocourtyard_dojo_btn_down_over_2.visible = false;

		// dojocourtyard_dojo_btn_down_over_3
		const dojocourtyard_dojo_btn_down_over_3 = this.add.image(857.6145, 438.3744, "dojocourtyard", "DefineSprite_338");
		dojocourtyard_dojo_btn_down_over_3.setOrigin(0, 0);
		dojocourtyard_dojo_btn_down_over_3.scaleX = 0.9955;
		dojocourtyard_dojo_btn_down_over_3.scaleY = -0.9955;
		dojocourtyard_dojo_btn_down_over_3.angle = 180;
		dojocourtyard_dojo_btn_down_over_3.visible = false;

		// dojocourtyard_dojo_btn_down_over_up
		const dojocourtyard_dojo_btn_down_over_up = this.add.image(698.2447, 478.3112, "dojocourtyard", "Shape_335");
		dojocourtyard_dojo_btn_down_over_up.setOrigin(0, 0);
		dojocourtyard_dojo_btn_down_over_up.scaleX = 0.4444;
		dojocourtyard_dojo_btn_down_over_up.scaleY = 0.4444;

		// dojocourtyard_cache_bitmap_background01
		const dojocourtyard_cache_bitmap_background01 = this.add.image(28.4, -12.2, "dojocourtyard", "DefineSprite_370");
		dojocourtyard_cache_bitmap_background01.setOrigin(0, 0);

		// dojocourtyard_373
		const dojocourtyard_373 = this.add.image(1284.9, 591.8, "dojocourtyard", "DefineSprite_373");
		dojocourtyard_373.setOrigin(0, 0);

		// dojocourtyard_375
		const dojocourtyard_375 = this.add.image(1204.1, 660.7, "dojocourtyard", "DefineSprite_375");
		dojocourtyard_375.setOrigin(0, 0);

		// dojocourtyard_377
		const dojocourtyard_377 = this.add.image(345.7, 702.6, "dojocourtyard", "DefineSprite_377");
		dojocourtyard_377.setOrigin(0, 0);

		// dojocourtyard_379
		const dojocourtyard_379 = this.add.image(985.4, 694.3, "dojocourtyard", "DefineSprite_379");
		dojocourtyard_379.setOrigin(0, 0);

		// dojocourtyard_foreground
		const dojocourtyard_foreground = this.add.image(1387.5, 717.2, "dojocourtyard", "DefineSprite_381");
		dojocourtyard_foreground.setOrigin(0, 0);

		// dojocourtyard_card_icon_btn
		const dojocourtyard_card_icon_btn = this.add.image(1342.4, 819.5, "dojocourtyard", "Shape_408");
		dojocourtyard_card_icon_btn.setOrigin(0, 0);
		dojocourtyard_card_icon_btn.alpha = 0.001;

		// dojocourtyard_card_icon_btn_up
		const dojocourtyard_card_icon_btn_up = this.add.image(1350.9, 820.9, "dojocourtyard", "DefineSprite_405");
		dojocourtyard_card_icon_btn_up.setOrigin(0, 0);
		dojocourtyard_card_icon_btn_up.scaleX = 0.7;
		dojocourtyard_card_icon_btn_up.scaleY = 0.7;

		// dojocourtyard_card_icon_btn_down_over
		const dojocourtyard_card_icon_btn_down_over = this.add.image(1344.67, 818.45, "dojocourtyard", "DefineSprite_407");
		dojocourtyard_card_icon_btn_down_over.setOrigin(0, 0);
		dojocourtyard_card_icon_btn_down_over.scaleX = 0.7;
		dojocourtyard_card_icon_btn_down_over.scaleY = 0.7;
		dojocourtyard_card_icon_btn_down_over.visible = false;

		// dojocourtyard_interface_410
		const dojocourtyard_interface_410 = this.add.image(239, -81, "dojocourtyard", "Shape_410");
		dojocourtyard_interface_410.setOrigin(0, 0);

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

		dojocourtyard_cache_bitmap_background_animated.play("dojocourtyard_cache_bitmap_background_idle_play");
		dojocourtyard_background_333_332.visible = true;
		dojocourtyard_background_333_332.play("dojocourtyard_background_333_332_animation_play");
		// Creating animations ends here

		// dojo_courtyard_walking_triggerr_png
		const dojo_courtyard_walking_triggerr_png = this.physics.add.sprite(733, 452, "dojo_courtyard_walking_triggerr");
		dojo_courtyard_walking_triggerr_png.scaleX = 0.9301640891465893;
		dojo_courtyard_walking_triggerr_png.alpha = 0.001;
		dojo_courtyard_walking_triggerr_png.alphaTopLeft = 0.001;
		dojo_courtyard_walking_triggerr_png.alphaTopRight = 0.001;
		dojo_courtyard_walking_triggerr_png.alphaBottomLeft = 0.001;
		dojo_courtyard_walking_triggerr_png.alphaBottomRight = 0.001;
		dojo_courtyard_walking_triggerr_png.body.setSize(1600, 1040, false);

		// dojo_courtyard_dojo_trigger
		const dojo_courtyard_dojo_trigger = this.physics.add.sprite(766, 545, "dojocourtyard", "Trigger_dojo_courtyard_dojo_trigger");
		dojo_courtyard_dojo_trigger.scaleX = 0.6815906689265991;
		dojo_courtyard_dojo_trigger.scaleY = 0.6965954702206402;
		dojo_courtyard_dojo_trigger.alpha = 0.001;
		dojo_courtyard_dojo_trigger.alphaTopLeft = 0.001;
		dojo_courtyard_dojo_trigger.alphaTopRight = 0.001;
		dojo_courtyard_dojo_trigger.alphaBottomLeft = 0.001;
		dojo_courtyard_dojo_trigger.alphaBottomRight = 0.001;
		dojo_courtyard_dojo_trigger.body.setSize(296, 111, false);

		// dojo_courtyard_mine_shack_trigger
		const dojo_courtyard_mine_shack_trigger = this.physics.add.sprite(769, 879, "dojocourtyard", "Trigger_dojo_courtyard_mine_shack_trigger");
		dojo_courtyard_mine_shack_trigger.scaleX = 0.9730218092242524;
		dojo_courtyard_mine_shack_trigger.scaleY = 0.8342724400324608;
		dojo_courtyard_mine_shack_trigger.alpha = 0.001;
		dojo_courtyard_mine_shack_trigger.alphaTopLeft = 0.001;
		dojo_courtyard_mine_shack_trigger.alphaTopRight = 0.001;
		dojo_courtyard_mine_shack_trigger.alphaBottomLeft = 0.001;
		dojo_courtyard_mine_shack_trigger.alphaBottomRight = 0.001;
		dojo_courtyard_mine_shack_trigger.body.setSize(516, 168, false);

		this.collisionMap = this.createCollisionMap(this, 733, 452, "dojo_courtyard_walking_triggerr");

		// Setting triggers starts here
		this.triggers.push([dojo_courtyard_walking_triggerr_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([dojo_courtyard_dojo_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO);
		}]);

		this.triggers.push([dojo_courtyard_mine_shack_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		dojocourtyard_dojo_btn.setInteractive({ useHandCursor: true });
		dojocourtyard_card_icon_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		dojocourtyard_dojo_btn.on("pointerover", () => {
			dojocourtyard_dojo_btn_up.visible = false;
			dojocourtyard_dojo_btn_down_over.visible = true;
			dojocourtyard_dojo_btn_down_over_2.visible = true;
			dojocourtyard_dojo_btn_down_over_3.visible = true;
		});

		dojocourtyard_dojo_btn.on("pointerout", () => {
			dojocourtyard_dojo_btn_up.visible = true;
			dojocourtyard_dojo_btn_down_over.visible = false;
			dojocourtyard_dojo_btn_down_over_2.visible = false;
			dojocourtyard_dojo_btn_down_over_3.visible = false;
		});

		dojocourtyard_card_icon_btn.on("pointerover", () => {
			dojocourtyard_card_icon_btn_up.visible = false;
			dojocourtyard_card_icon_btn_down_over.visible = true;
		});

		dojocourtyard_card_icon_btn.on("pointerout", () => {
			dojocourtyard_card_icon_btn_up.visible = true;
			dojocourtyard_card_icon_btn_down_over.visible = false;
		});
		dojocourtyard_card_icon_btn.on("pointerup", () => {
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
