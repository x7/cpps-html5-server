import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_PRELOAD_ASSETS, SCENE_ROOM_COVE, SCENE_ROOM_FOREST, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_PLAZA } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { FOREST_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"forest_sound_356.mp3",
	"forest_sound_357.mp3"
];

export class ForestScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_FOREST);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "forest",
			paths: ["assets/world/rooms/forest/forest-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "forest_walking_trigger",
			paths: ["assets/world/rooms/forest/forest_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/forest/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": FOREST_ROOM_MUSIC,
			"paths": [`assets/world/rooms/forest/${FOREST_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// forest_weather_effects
		const forest_weather_effects = this.add.image(-4, -4, "forest", "DefineSprite_174");
		forest_weather_effects.setOrigin(0, 0);

		// forest_background_252
		const forest_background_252 = this.add.image(-137.3, -48.7, "forest", "DefineSprite_252");
		forest_background_252.setOrigin(0, 0);

		// forest_background_273
		const forest_background_273 = this.add.sprite(785.1614, 175.3694, "forest", "forest_background_273_idle_0001");
		forest_background_273.setOrigin(0, 0);

		// forest_background_273_3
		const forest_background_273_3 = this.add.sprite(786.0262, 157.9188, "forest", "forest_background_273_3_idle_0001");
		forest_background_273_3.setOrigin(0, 0);

		// forest_background_273_4
		const forest_background_273_4 = this.add.sprite(780.7792, 148.1246, "forest", "forest_background_273_4_idle_0001");
		forest_background_273_4.setOrigin(0, 0);

		// forest_background_273_5
		const forest_background_273_5 = this.add.sprite(769.4857, 260.724, "forest", "forest_background_273_5_idle_0001");
		forest_background_273_5.setOrigin(0, 0);

		// forest_background_281
		const forest_background_281 = this.add.image(440.5, 43.3, "forest", "DefineSprite_281");
		forest_background_281.setOrigin(0, 0);

		// forest_284
		const forest_284 = this.add.image(1006, 206.3171, "forest", "Merged_284");
		forest_284.setOrigin(0, 0);

		// forest_290
		const forest_290 = this.add.image(610.5, 786.3, "forest", "DefineSprite_290");
		forest_290.setOrigin(0, 0);

		// forest_292
		const forest_292 = this.add.image(1420.2, 377, "forest", "DefineSprite_292");
		forest_292.setOrigin(0, 0);

		// forest_294
		const forest_294 = this.add.image(96, 543.3, "forest", "DefineSprite_294");
		forest_294.setOrigin(0, 0);

		// forest_296
		const forest_296 = this.add.image(142.6, 587.4, "forest", "DefineSprite_296");
		forest_296.setOrigin(0, 0);

		// forest_298
		const forest_298 = this.add.image(-4.8, 437, "forest", "DefineSprite_298");
		forest_298.setOrigin(0, 0);

		// forest_300
		const forest_300 = this.add.image(-4.9, 430.6, "forest", "DefineSprite_300");
		forest_300.setOrigin(0, 0);

		// forest_302
		const forest_302 = this.add.image(-4.2, 575, "forest", "DefineSprite_302");
		forest_302.setOrigin(0, 0);

		// forest_304
		const forest_304 = this.add.image(-4.9, 631.9, "forest", "DefineSprite_304");
		forest_304.setOrigin(0, 0);

		// forest_306
		const forest_306 = this.add.image(278.1, 233.9, "forest", "DefineSprite_306");
		forest_306.setOrigin(0, 0);

		// forest_308
		const forest_308 = this.add.image(1337.1, 601.7, "forest", "DefineSprite_308");
		forest_308.setOrigin(0, 0);

		// forest_310
		const forest_310 = this.add.image(1403.1, 75.9, "forest", "DefineSprite_310");
		forest_310.setOrigin(0, 0);

		// forest_312
		const forest_312 = this.add.image(1353.8, 374.6, "forest", "DefineSprite_312");
		forest_312.setOrigin(0, 0);

		// forest_314
		const forest_314 = this.add.image(1429.8, 470, "forest", "DefineSprite_314");
		forest_314.setOrigin(0, 0);

		// forest_316
		const forest_316 = this.add.image(1512.5, 380, "forest", "DefineSprite_316");
		forest_316.setOrigin(0, 0);

		// forest_318
		const forest_318 = this.add.image(1371.7, 635.8, "forest", "DefineSprite_318");
		forest_318.setOrigin(0, 0);

		// forest_323
		const forest_323 = this.add.image(1154.4, 580.3, "forest", "DefineSprite_323");
		forest_323.setOrigin(0, 0);

		// forest_325
		const forest_325 = this.add.image(392.7, 245.3, "forest", "DefineSprite_325");
		forest_325.setOrigin(0, 0);

		// forest_327
		const forest_327 = this.add.image(251.6, -47.6, "forest", "DefineSprite_327");
		forest_327.setOrigin(0, 0);

		// forest_329
		const forest_329 = this.add.image(380.2, 281.8, "forest", "DefineSprite_329");
		forest_329.setOrigin(0, 0);

		// forest_331
		const forest_331 = this.add.image(392.6, 275.6, "forest", "DefineSprite_331");
		forest_331.setOrigin(0, 0);

		// forest_333
		const forest_333 = this.add.image(661.9, 187.1, "forest", "DefineSprite_333");
		forest_333.setOrigin(0, 0);

		// forest_335
		const forest_335 = this.add.image(706.1, 292.7, "forest", "DefineSprite_335");
		forest_335.setOrigin(0, 0);

		// forest_337
		const forest_337 = this.add.image(543.9, 287.3, "forest", "DefineSprite_337");
		forest_337.setOrigin(0, 0);

		// forest_339
		const forest_339 = this.add.image(625.4, 416.7, "forest", "DefineSprite_339");
		forest_339.setOrigin(0, 0);

		// forest_341
		const forest_341 = this.add.image(690.9, 463.9, "forest", "DefineSprite_341");
		forest_341.setOrigin(0, 0);

		// forest_343
		const forest_343 = this.add.image(399.3, 419.4, "forest", "DefineSprite_343");
		forest_343.setOrigin(0, 0);

		// forest_345
		const forest_345 = this.add.image(922, 100.6, "forest", "DefineSprite_345");
		forest_345.setOrigin(0, 0);

		// forest_347
		const forest_347 = this.add.image(1151, 330.6, "forest", "DefineSprite_347");
		forest_347.setOrigin(0, 0);

		// forest_rock
		const forest_rock = this.add.sprite(-126.9, 537.2, "forest", "DefineSprite_358/DefineSprite_358_0001");
		forest_rock.setOrigin(0, 0);

		// forest_trash1_btn
		const forest_trash1_btn = this.add.image(82.1248, 593.0282, "forest", "Shape_354");
		forest_trash1_btn.setOrigin(0, 0);
		forest_trash1_btn.scaleX = 1.2539;
		forest_trash1_btn.scaleY = 3.6363;
		forest_trash1_btn.angle = 17.8017;
		forest_trash1_btn.alpha = 0.001;

		// forest_foreground
		const forest_foreground = this.add.image(-137.7, 378, "forest", "DefineSprite_365");
		forest_foreground.setOrigin(0, 0);

		// forest_block
		const forest_block = this.add.image(0, 0, "forest", "DefineSprite_367");
		forest_block.setOrigin(0, 0);
		forest_block.visible = false;

		// forest_cove
		const forest_cove = this.add.image(1142, 778.7, "forest", "DefineSprite_369");
		forest_cove.setOrigin(0, 0);
		forest_cove.visible = false;

		// forest_plaza
		const forest_plaza = this.add.image(-2.9, 256.1, "forest", "DefineSprite_371");
		forest_plaza.setOrigin(0, 0);
		forest_plaza.scaleX = 0.9242;
		forest_plaza.scaleY = 0.9284;
		forest_plaza.visible = false;

		// forest_shack
		const forest_shack = this.add.image(1424.3, 270.1, "forest", "DefineSprite_371");
		forest_shack.setOrigin(0, 0);
		forest_shack.scaleX = -1.0043;
		forest_shack.scaleY = 0.9284;
		forest_shack.visible = false;

		// forest_what
		const forest_what = this.add.image(102.2, 677.6, "forest", "DefineSprite_373");
		forest_what.setOrigin(0, 0);
		forest_what.visible = false;

		// forest_interface
		const forest_interface = this.add.image(239, -81, "forest", "DefineSprite_376");
		forest_interface.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forest_background_273_idle",
			"phaserAnimationKey": "forest_background_273_idle_play",
			"textureKey": "forest",
			"framePrefix": "forest_background_273_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forest_background_273_3_idle",
			"phaserAnimationKey": "forest_background_273_3_idle_play",
			"textureKey": "forest",
			"framePrefix": "forest_background_273_3_idle_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forest_background_273_4_idle",
			"phaserAnimationKey": "forest_background_273_4_idle_play",
			"textureKey": "forest",
			"framePrefix": "forest_background_273_4_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forest_background_273_5_idle",
			"phaserAnimationKey": "forest_background_273_5_idle_play",
			"textureKey": "forest",
			"framePrefix": "forest_background_273_5_idle_",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forest_rock_animation",
			"phaserAnimationKey": "forest_rock_animation_play",
			"textureKey": "forest",
			"framePrefix": "DefineSprite_358/DefineSprite_358_",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forest_rock_animation_2",
			"phaserAnimationKey": "forest_rock_animation_2_play",
			"textureKey": "forest",
			"framePrefix": "DefineSprite_358/DefineSprite_358_",
			"frames": [...Array.from({ length: 14 }, (_, i) => String(i + 15).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		forest_background_273.play("forest_background_273_idle_play");
		forest_background_273_3.play("forest_background_273_3_idle_play");
		forest_background_273_4.play("forest_background_273_4_idle_play");
		forest_background_273_5.play("forest_background_273_5_idle_play");
		// Creating animations ends here

		// forest_walking_trigger
		const forest_walking_trigger = this.physics.add.sprite(757, 472, "forest_walking_trigger");
		forest_walking_trigger.alpha = 0.001;
		forest_walking_trigger.alphaTopLeft = 0.001;
		forest_walking_trigger.alphaTopRight = 0.001;
		forest_walking_trigger.alphaBottomLeft = 0.001;
		forest_walking_trigger.alphaBottomRight = 0.001;
		forest_walking_trigger.body.setSize(1520, 960, false);

		// forest_underground_trigger
		const forest_underground_trigger = this.physics.add.sprite(176, 717, "forest", "Trigger_forest_underground_trigger");
		forest_underground_trigger.alpha = 0.001;
		forest_underground_trigger.alphaTopLeft = 0.001;
		forest_underground_trigger.alphaTopRight = 0.001;
		forest_underground_trigger.alphaBottomLeft = 0.001;
		forest_underground_trigger.alphaBottomRight = 0.001;
		forest_underground_trigger.body.setSize(138, 98, false);

		// forest_plaza_trigger
		const forest_plaza_trigger = this.physics.add.sprite(112, 290, "forest", "Trigger_forest_plaza_trigger");
		forest_plaza_trigger.alpha = 0.001;
		forest_plaza_trigger.alphaTopLeft = 0.001;
		forest_plaza_trigger.alphaTopRight = 0.001;
		forest_plaza_trigger.alphaBottomLeft = 0.001;
		forest_plaza_trigger.alphaBottomRight = 0.001;
		forest_plaza_trigger.body.setSize(165, 82, false);

		// forest_mine_shack_trigger
		const forest_mine_shack_trigger = this.physics.add.sprite(1346, 320, "forest", "Trigger_forest_mine_shack_trigger");
		forest_mine_shack_trigger.alpha = 0.001;
		forest_mine_shack_trigger.alphaTopLeft = 0.001;
		forest_mine_shack_trigger.alphaTopRight = 0.001;
		forest_mine_shack_trigger.alphaBottomLeft = 0.001;
		forest_mine_shack_trigger.alphaBottomRight = 0.001;
		forest_mine_shack_trigger.body.setSize(179, 82, false);

		// forest_cove_trigger_png
		const forest_cove_trigger_png = this.physics.add.sprite(1407, 866, "forest", "Trigger_forest_cove_trigger");
		forest_cove_trigger_png.alpha = 0.001;
		forest_cove_trigger_png.alphaTopLeft = 0.001;
		forest_cove_trigger_png.alphaTopRight = 0.001;
		forest_cove_trigger_png.alphaBottomLeft = 0.001;
		forest_cove_trigger_png.alphaBottomRight = 0.001;
		forest_cove_trigger_png.body.setSize(452, 213, false);

		this.collisionMap = this.createCollisionMap(this, 757, 472, "forest_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([forest_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([forest_underground_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_HIDDEN_LAKE);
		}]);

		this.triggers.push([forest_plaza_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([forest_mine_shack_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK);
		}]);

		this.triggers.push([forest_cove_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_COVE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		forest_trash1_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		forest_trash1_btn.on("pointerover", () => {
			forest_rock.play("forest_rock_animation_play");
			this.audioManager.play("forest_sound_356");
		});

		forest_trash1_btn.on("pointerout", () => {
			forest_rock.play("forest_rock_animation_2_play");
			this.audioManager.play("forest_sound_357");
		});
		// All interactive events end here

		this.audioManager.play(FOREST_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
