import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_SKI_HILL, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKI_HILL_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

export class SkihillScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_HILL);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "skihill",
			paths: ["assets/world/rooms/skihill/skihill-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "skihill_walking_trigger",
			paths: ["assets/world/rooms/skihill/skihill_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: SKI_HILL_ROOM_MUSIC,
			paths: ["assets/world/rooms/skihill/skihill_music.mp3"]
		});
	}

	createContent() {
		// skihill_block
		const skihill_block = this.add.image(0, 0, "skihill", "DefineSprite_101");
		skihill_block.setOrigin(0, 0);
		skihill_block.visible = false;

		// skihill_weather_effects
		const skihill_weather_effects = this.add.image(-1520, -160, "skihill", "DefineSprite_186");
		skihill_weather_effects.setOrigin(0, 0);

		// skihill_background_194
		const skihill_background_194 = this.add.image(-172.9, 146, "skihill", "DefineSprite_194");
		skihill_background_194.setOrigin(0, 0);

		// skihill_background_202
		const skihill_background_202 = this.add.image(943.8, 87.4, "skihill", "skihill_background_202_idle_0001");
		skihill_background_202.setOrigin(0, 0);

		// skihill_background_202_2_static
		const skihill_background_202_2_static = this.add.image(1065.8, 156.4, "skihill", "skihill_background_202_2_static");
		skihill_background_202_2_static.setOrigin(0, 0);

		// skihill_background_202_2
		const skihill_background_202_2 = this.add.sprite(1065.8, 156.4, "skihill", "skihill_background_202_2_idle_0001");
		skihill_background_202_2.setOrigin(0, 0);

		// skihill_background_259
		const skihill_background_259 = this.add.image(-120, -80, "skihill", "skihill_background_259_idle_0001");
		skihill_background_259.setOrigin(0, 0);

		// skihill_background_259_2_static
		const skihill_background_259_2_static = this.add.image(655.7, 10, "skihill", "skihill_background_259_2_static");
		skihill_background_259_2_static.setOrigin(0, 0);

		// skihill_background_259_2
		const skihill_background_259_2 = this.add.sprite(655.7, 10, "skihill", "skihill_background_259_2_idle_0001");
		skihill_background_259_2.setOrigin(0, 0);

		// skihill_catalogue_btn
		const skihill_catalogue_btn = this.add.image(449.2997, 160.3684, "skihill", "Shape_268");
		skihill_catalogue_btn.setOrigin(0, 0);
		skihill_catalogue_btn.scaleX = 0.9989;
		skihill_catalogue_btn.scaleY = 0.9989;
		skihill_catalogue_btn.angle = -8.7492;
		skihill_catalogue_btn.alpha = 0.001;

		// skihill_catalogue_btn_up
		const skihill_catalogue_btn_up = this.add.image(455.0261, 159.4872, "skihill", "Shape_260");
		skihill_catalogue_btn_up.setOrigin(0, 0);
		skihill_catalogue_btn_up.scaleX = 0.9989;
		skihill_catalogue_btn_up.scaleY = 0.9989;
		skihill_catalogue_btn_up.angle = -8.7492;

		// skihill_catalogue_btn_down_over
		const skihill_catalogue_btn_down_over = this.add.sprite(454.6462, 157.0189, "skihill", "DefineSprite_267/DefineSprite_267_0001");
		skihill_catalogue_btn_down_over.setOrigin(0, 0);
		skihill_catalogue_btn_down_over.scaleX = 0.9989;
		skihill_catalogue_btn_down_over.scaleY = 0.9989;
		skihill_catalogue_btn_down_over.angle = -8.7492;
		skihill_catalogue_btn_down_over.visible = false;

		// skihill_catalogue_btn_down_over_up
		const skihill_catalogue_btn_down_over_up = this.add.image(471.7796, 152.7649, "skihill", "Shape_261");
		skihill_catalogue_btn_down_over_up.setOrigin(0, 0);
		skihill_catalogue_btn_down_over_up.scaleX = 0.9989;
		skihill_catalogue_btn_down_over_up.scaleY = 0.9989;
		skihill_catalogue_btn_down_over_up.angle = -8.7492;

		// skihill_hut_btn
		const skihill_hut_btn = this.add.image(980.5, 259.6, "skihill", "Shape_271");
		skihill_hut_btn.setOrigin(0, 0);
		skihill_hut_btn.alpha = 0.001;

		// skihill_exit_btn
		const skihill_exit_btn = this.add.image(1147.8, 417.5, "skihill", "Shape_273");
		skihill_exit_btn.setOrigin(0, 0);
		skihill_exit_btn.alpha = 0.001;

		// skihill_seat0
		const skihill_seat0 = this.add.image(155.7, 456, "skihill", "DefineSprite_277");
		skihill_seat0.setOrigin(0, 0);
		skihill_seat0.visible = false;

		// skihill_waddle100_279
		const skihill_waddle100_279 = this.add.image(181.2, 499.4, "skihill", "DefineSprite_279");
		skihill_waddle100_279.setOrigin(0, 0);

		// skihill_seat1
		const skihill_seat1 = this.add.image(213.7, 505, "skihill", "DefineSprite_277");
		skihill_seat1.setOrigin(0, 0);
		skihill_seat1.visible = false;

		// skihill_waddle100_281
		const skihill_waddle100_281 = this.add.image(250, 539.2, "skihill", "DefineSprite_281");
		skihill_waddle100_281.setOrigin(0, 0);

		// skihill_seat2
		const skihill_seat2 = this.add.image(280.3, 547.5, "skihill", "DefineSprite_277");
		skihill_seat2.setOrigin(0, 0);
		skihill_seat2.visible = false;

		// skihill_waddle100_283
		const skihill_waddle100_283 = this.add.image(308.8, 578.8, "skihill", "DefineSprite_283");
		skihill_waddle100_283.setOrigin(0, 0);

		// skihill_seat3
		const skihill_seat3 = this.add.image(355.6, 578, "skihill", "DefineSprite_277");
		skihill_seat3.setOrigin(0, 0);
		skihill_seat3.visible = false;

		// skihill_game_btn
		const skihill_game_btn = this.add.image(157, 459.9, "skihill", "Shape_285");
		skihill_game_btn.setOrigin(0, 0);
		skihill_game_btn.alpha = 0.001;

		// skihill_waddle101_277
		const skihill_waddle101_277 = this.add.image(488.5, 598.9, "skihill", "DefineSprite_277");
		skihill_waddle101_277.setOrigin(0, 0);
		skihill_waddle101_277.visible = false;

		// skihill_waddle101_289
		const skihill_waddle101_289 = this.add.image(561.1, 608, "skihill", "DefineSprite_289");
		skihill_waddle101_289.setOrigin(0, 0);

		// skihill_waddle101_291
		const skihill_waddle101_291 = this.add.image(675.5, 614.7, "skihill", "DefineSprite_291");
		skihill_waddle101_291.setOrigin(0, 0);
		skihill_waddle101_291.visible = false;

		// skihill_waddle101_291_2
		const skihill_waddle101_291_2 = this.add.image(582, 612.6, "skihill", "DefineSprite_291");
		skihill_waddle101_291_2.setOrigin(0, 0);
		skihill_waddle101_291_2.visible = false;

		// skihill_waddle101_292
		const skihill_waddle101_292 = this.add.image(671.7, 612, "skihill", "Shape_292");
		skihill_waddle101_292.setOrigin(0, 0);

		// skihill_game_btn_2
		const skihill_game_btn_2 = this.add.image(478.7, 584.5, "skihill", "Shape_293");
		skihill_game_btn_2.setOrigin(0, 0);
		skihill_game_btn_2.alpha = 0.001;

		// skihill_waddle102_291
		const skihill_waddle102_291 = this.add.image(885.6, 608.7, "skihill", "DefineSprite_291");
		skihill_waddle102_291.setOrigin(0, 0);
		skihill_waddle102_291.visible = false;

		// skihill_waddle102_296
		const skihill_waddle102_296 = this.add.image(875, 610, "skihill", "Shape_296");
		skihill_waddle102_296.setOrigin(0, 0);

		// skihill_waddle102_291_2
		const skihill_waddle102_291_2 = this.add.image(785.6, 614.7, "skihill", "DefineSprite_291");
		skihill_waddle102_291_2.setOrigin(0, 0);
		skihill_waddle102_291_2.visible = false;

		// skihill_game_btn_3
		const skihill_game_btn_3 = this.add.image(782.5, 583.8, "skihill", "Shape_297");
		skihill_game_btn_3.setOrigin(0, 0);
		skihill_game_btn_3.alpha = 0.001;

		// skihill_seat1_4
		const skihill_seat1_4 = this.add.image(1093.6, 561.2, "skihill", "DefineSprite_301");
		skihill_seat1_4.setOrigin(0, 0);
		skihill_seat1_4.visible = false;

		// skihill_waddle103_303
		const skihill_waddle103_303 = this.add.image(1062.2, 585.6, "skihill", "DefineSprite_303");
		skihill_waddle103_303.setOrigin(0, 0);

		// skihill_seat0_3
		const skihill_seat0_3 = this.add.image(1013.3, 588.6, "skihill", "DefineSprite_301");
		skihill_seat0_3.setOrigin(0, 0);
		skihill_seat0_3.visible = false;

		// skihill_game_btn_4
		const skihill_game_btn_4 = this.add.image(997.8, 551.8, "skihill", "Shape_304");
		skihill_game_btn_4.setOrigin(0, 0);
		skihill_game_btn_4.alpha = 0.001;

		// skihill_308
		const skihill_308 = this.add.image(950.7, 55.5, "skihill", "DefineSprite_308");
		skihill_308.setOrigin(0, 0);

		// skihill_310
		const skihill_310 = this.add.image(1158.1, 509, "skihill", "DefineSprite_310");
		skihill_310.setOrigin(0, 0);

		// skihill_312
		const skihill_312 = this.add.image(966.5, 607.9, "skihill", "DefineSprite_312");
		skihill_312.setOrigin(0, 0);

		// skihill_314
		const skihill_314 = this.add.image(431, 537.1, "skihill", "DefineSprite_314");
		skihill_314.setOrigin(0, 0);

		// skihill_foreground
		const skihill_foreground = this.add.image(80.5, 745.9, "skihill", "DefineSprite_316");
		skihill_foreground.setOrigin(0, 0);

		// skihill_mtn_cat_btn
		const skihill_mtn_cat_btn = this.add.zone(1438.25, 893.3, 125.3, 107.8);

		// skihill_mtn_cat_btn_up
		const skihill_mtn_cat_btn_up = this.add.image(1380.9, 845, "skihill", "Shape_317");
		skihill_mtn_cat_btn_up.setOrigin(0, 0);

		// skihill_mtn_cat_btn_down_over
		const skihill_mtn_cat_btn_down_over = this.add.image(1375.6, 840.5, "skihill", "Shape_318");
		skihill_mtn_cat_btn_down_over.setOrigin(0, 0);
		skihill_mtn_cat_btn_down_over.visible = false;

		// skihill_interface_321
		const skihill_interface_321 = this.add.image(239, -81, "skihill", "Shape_321");
		skihill_interface_321.setOrigin(0, 0);

		// skihill_plaza
		const skihill_plaza = this.add.image(1168.5, 416, "skihill", "DefineSprite_324");
		skihill_plaza.setOrigin(0, 0);
		skihill_plaza.scaleX = 2.7482;
		skihill_plaza.scaleY = 2.7185;
		skihill_plaza.visible = false;

		// skihill_waddle100
		const skihill_waddle100 = this.add.image(143.0166, 438.5578, "skihill", "DefineSprite_326");
		skihill_waddle100.setOrigin(0, 0);
		skihill_waddle100.scaleX = 1.0029;
		skihill_waddle100.scaleY = 0.4289;
		skihill_waddle100.visible = false;

		// skihill_waddle101_2
		const skihill_waddle101_2 = this.add.image(471.2, 585.9, "skihill", "DefineSprite_328");
		skihill_waddle101_2.setOrigin(0, 0);
		skihill_waddle101_2.visible = false;

		// skihill_waddle102_2
		const skihill_waddle102_2 = this.add.image(775.3, 588.9, "skihill", "DefineSprite_330");
		skihill_waddle102_2.setOrigin(0, 0);
		skihill_waddle102_2.visible = false;

		// skihill_waddle103
		const skihill_waddle103 = this.add.image(991.3, 550.8, "skihill", "DefineSprite_332");
		skihill_waddle103.setOrigin(0, 0);
		skihill_waddle103.visible = false;

		// skihill_village
		const skihill_village = this.add.image(841.8291, 308.9712, "skihill", "DefineSprite_324");
		skihill_village.setOrigin(0, 0);
		skihill_village.scaleX = 2.0692;
		skihill_village.scaleY = 2.3959;
		skihill_village.angle = -119.2778;
		skihill_village.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skihill_background_202_2_idle",
			"phaserAnimationKey": "skihill_background_202_2_idle_play",
			"textureKey": "skihill",
			"framePrefix": "skihill_background_202_2_idle_",
			"frames": Array.from({ length: 235 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skihill_background_259_2_idle",
			"phaserAnimationKey": "skihill_background_259_2_idle_play",
			"textureKey": "skihill",
			"framePrefix": "skihill_background_259_2_idle_",
			"frames": Array.from({ length: 235 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skihill_catalogue_btn_down_over_animation",
			"phaserAnimationKey": "skihill_catalogue_btn_down_over_animation_play",
			"textureKey": "skihill",
			"framePrefix": "DefineSprite_267/DefineSprite_267_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		skihill_background_202_2.play("skihill_background_202_2_idle_play");
		skihill_background_259_2.play("skihill_background_259_2_idle_play");
		// Creating animations ends here

		// skihill_walking_trigger
		const skihill_walking_trigger = this.physics.add.sprite(760, 480, "skihill_walking_trigger");
		skihill_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "skihill_walking_trigger");
		// skihill_waddle100_game_trigger
		const skihill_waddle100_game_trigger = this.add.rectangle(313, 558.4, 340, 239.8);
		skihill_waddle100_game_trigger.alpha = 0.001;
		skihill_waddle100_game_trigger.isFilled = true;
		this.physics.add.existing(skihill_waddle100_game_trigger);

		// skihill_waddle101_game_trigger
		const skihill_waddle101_game_trigger = this.add.rectangle(621.2, 652.3, 300.1, 132.8);
		skihill_waddle101_game_trigger.alpha = 0.001;
		skihill_waddle101_game_trigger.isFilled = true;
		this.physics.add.existing(skihill_waddle101_game_trigger);

		// skihill_waddle102_game_trigger
		const skihill_waddle102_game_trigger = this.add.rectangle(891.3, 654.2, 232, 130.7);
		skihill_waddle102_game_trigger.alpha = 0.001;
		skihill_waddle102_game_trigger.isFilled = true;
		this.physics.add.existing(skihill_waddle102_game_trigger);

		// skihill_waddle103_game_trigger
		const skihill_waddle103_game_trigger = this.add.rectangle(1110.3, 619.8, 238, 138);
		skihill_waddle103_game_trigger.alpha = 0.001;
		skihill_waddle103_game_trigger.isFilled = true;
		this.physics.add.existing(skihill_waddle103_game_trigger);

		this.triggers.push([skihill_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// skihill_plaza_exit
		const skihill_plaza_exit = this.physics.add.sprite(1168.5, 416, "skihill", "DefineSprite_324");
		skihill_plaza_exit.setOrigin(0, 0);
		skihill_plaza_exit.alpha = 0.001;
		this.triggers.push([skihill_plaza_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);

		// skihill_village_exit
		const skihill_village_exit = this.physics.add.sprite(841.8291, 308.9712, "skihill", "DefineSprite_324");
		skihill_village_exit.setOrigin(0, 0);
		skihill_village_exit.alpha = 0.001;
		this.triggers.push([skihill_village_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);

		this.triggers.push([skihill_waddle100_game_trigger, () => {
			onGameTrigger(this, "skihill_waddle100_game_trigger");
		}]);

		this.triggers.push([skihill_waddle101_game_trigger, () => {
			onGameTrigger(this, "skihill_waddle101_game_trigger");
		}]);

		this.triggers.push([skihill_waddle102_game_trigger, () => {
			onGameTrigger(this, "skihill_waddle102_game_trigger");
		}]);

		this.triggers.push([skihill_waddle103_game_trigger, () => {
			onGameTrigger(this, "skihill_waddle103_game_trigger");
		}]);

		// TODO: waddle100_mc doesn't go anywhere yet
		// TODO: waddle101_mc doesn't go anywhere yet
		// TODO: waddle102_mc doesn't go anywhere yet
		// TODO: waddle103_mc doesn't go anywhere yet

		// Setting all interactives sprites starts here
		skihill_catalogue_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihill_hut_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		skihill_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		skihill_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihill_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihill_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihill_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihill_mtn_cat_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, skihill_game_btn, "sled_hint", 297.0, 499.8);
		addHint(this, skihill_game_btn_2, "sled_hint", 612.0, 555.2);
		addHint(this, skihill_game_btn_3, "sled_hint", 885.7, 575.4);
		addHint(this, skihill_game_btn_4, "sled_hint", 1096.3, 555.0);

		skihill_catalogue_btn.on("pointerover", () => {
			skihill_catalogue_btn_up.visible = false;
			skihill_catalogue_btn_down_over.visible = true;
			skihill_catalogue_btn_down_over.play("skihill_catalogue_btn_down_over_animation_play");
		});

		skihill_catalogue_btn.on("pointerout", () => {
			skihill_catalogue_btn_up.visible = true;
			skihill_catalogue_btn_down_over.visible = false;
			skihill_catalogue_btn_down_over.stop();
		});

		skihill_mtn_cat_btn.on("pointerover", () => {
			skihill_mtn_cat_btn_up.visible = false;
			skihill_mtn_cat_btn_down_over.visible = true;
		});

		skihill_mtn_cat_btn.on("pointerout", () => {
			skihill_mtn_cat_btn_up.visible = true;
			skihill_mtn_cat_btn_down_over.visible = false;
		});

		skihill_mtn_cat_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKI_HILL);
		});

		skihill_catalogue_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKI_HILL);
		});
		// All interactive events end here

		this.audioManager.play(SKI_HILL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
