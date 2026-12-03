import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_SKATE_PARK, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_SKATE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKATE_PARK_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";

const ROOM_SOUNDS = [
	"skatepark_sfx_bench.mp3",
	"skatepark_sfx_collect.mp3",
	"skatepark_sfx_halfpipe_in_1.mp3",
	"skatepark_sfx_halfpipe_in_2.mp3",
	"skatepark_sfx_halfpipe_jump_1.mp3",
	"skatepark_sfx_halfpipe_jump_2.mp3",
	"skatepark_sfx_halfpipe_jump_3.mp3",
	"skatepark_sfx_halfpipe_jump_4.mp3",
	"skatepark_sfx_halfpipe_out_1.mp3",
	"skatepark_sfx_halfpipe_out_2.mp3",
	"skatepark_sfx_halfpipe_roll_1.mp3",
	"skatepark_sfx_halfpipe_roll_2.mp3",
	"skatepark_sfx_halfpipe_roll_3.mp3",
	"skatepark_sfx_lowerskate.mp3",
	"skatepark_sfx_rail_1.mp3",
	"skatepark_sfx_rail_2.mp3"
];

export class SkateParkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKATE_PARK);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "skatepark",
			paths: ["assets/world/rooms/skatepark/skatepark-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "skate_park_walking_trigger0002",
			"paths": ["assets/world/rooms/skatepark/skate_park_walking_trigger0002.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/skatepark/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": SKATE_PARK_ROOM_MUSIC,
			"paths": [`assets/world/rooms/skatepark/${SKATE_PARK_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// skatepark_weather_effects
		const skatepark_weather_effects = this.add.image(-1520, -160, "skatepark", "DefineSprite_256");
		skatepark_weather_effects.setOrigin(0, 0);

		// skatepark_block
		const skatepark_block = this.add.image(-145.2, 24.7, "skatepark", "DefineSprite_309");
		skatepark_block.setOrigin(0, 0);

		// skatepark_bench
		const skatepark_bench = this.add.image(1098.5, 125, "skatepark", "DefineSprite_317");
		skatepark_bench.setOrigin(0, 0);

		// skatepark_320
		const skatepark_320 = this.add.image(-102.8, 168.4, "skatepark", "DefineSprite_320");
		skatepark_320.setOrigin(0, 0);

		// skatepark_bench_rail
		const skatepark_bench_rail = this.add.image(1229.1, 210, "skatepark", "DefineSprite_322");
		skatepark_bench_rail.setOrigin(0, 0);

		// skatepark_rail_a
		const skatepark_rail_a = this.add.image(1210.8, 343, "skatepark", "DefineSprite_327");
		skatepark_rail_a.setOrigin(0, 0);
		skatepark_rail_a.scaleX = 0.9681;
		skatepark_rail_a.scaleY = 0.9554;

		// skatepark_rail_c
		const skatepark_rail_c = this.add.image(1105.7, 621.5, "skatepark", "DefineSprite_330");
		skatepark_rail_c.setOrigin(0, 0);

		// skatepark_ramp
		const skatepark_ramp = this.add.image(374.4, 636.9, "skatepark", "DefineSprite_332");
		skatepark_ramp.setOrigin(0, 0);

		// skatepark_rail_b
		const skatepark_rail_b = this.add.image(1246.4451, 457.8252, "skatepark", "DefineSprite_327");
		skatepark_rail_b.setOrigin(0, 0);

		// skatepark_catalog
		const skatepark_catalog = this.add.sprite(237.1, 80.8, "skatepark", "DefineSprite_352/DefineSprite_352_0001");
		skatepark_catalog.setOrigin(0, 0);

		// skatepark_foreground_358
		const skatepark_foreground_358 = this.add.image(-201.9, 566.9, "skatepark", "DefineSprite_358");
		skatepark_foreground_358.setOrigin(0, 0);

		// skatepark_foreground_367
		const skatepark_foreground_367 = this.add.image(830.2, 577.7, "skatepark", "DefineSprite_367");
		skatepark_foreground_367.setOrigin(0, 0);

		// skatepark_block_sky_button
		const skatepark_block_sky_button = this.add.image(182, -2, "skatepark", "Shape_378");
		skatepark_block_sky_button.setOrigin(0, 0);
		skatepark_block_sky_button.alpha = 0.001;

		// skatepark_381
		const skatepark_381 = this.add.image(-414, 426, "skatepark", "DefineShape_381");
		skatepark_381.setOrigin(0, 0);

		// skatepark_block_2
		const skatepark_block_2 = this.add.sprite(0, 0, "skatepark", "DefineSprite_384/DefineSprite_384_0001");
		skatepark_block_2.setOrigin(0, 0);
		skatepark_block_2.visible = false;

		// skatepark_touch_triggers_386
		const skatepark_touch_triggers_386 = this.add.image(-131.3, -38, "skatepark", "DefineSprite_386");
		skatepark_touch_triggers_386.setOrigin(0, 0);
		skatepark_touch_triggers_386.visible = false;

		// skatepark_touch_triggers_388
		const skatepark_touch_triggers_388 = this.add.image(226.7, 389.1, "skatepark", "DefineSprite_388");
		skatepark_touch_triggers_388.setOrigin(0, 0);
		skatepark_touch_triggers_388.visible = false;

		// skatepark_touch_triggers_390
		const skatepark_touch_triggers_390 = this.add.image(-104.1, 500, "skatepark", "DefineSprite_390");
		skatepark_touch_triggers_390.setOrigin(0, 0);
		skatepark_touch_triggers_390.visible = false;

		// skatepark_touch_triggers_392
		const skatepark_touch_triggers_392 = this.add.image(985.1, 389.1, "skatepark", "DefineSprite_392");
		skatepark_touch_triggers_392.setOrigin(0, 0);
		skatepark_touch_triggers_392.visible = false;

		// skatepark_touch_triggers_394
		const skatepark_touch_triggers_394 = this.add.image(1099.8, 97.3, "skatepark", "DefineSprite_394");
		skatepark_touch_triggers_394.setOrigin(0, 0);
		skatepark_touch_triggers_394.visible = false;

		// skatepark_touch_triggers_396
		const skatepark_touch_triggers_396 = this.add.image(975.5, 682.6, "skatepark", "DefineSprite_396");
		skatepark_touch_triggers_396.setOrigin(0, 0);
		skatepark_touch_triggers_396.visible = false;

		// skatepark_touch_triggers_398
		const skatepark_touch_triggers_398 = this.add.image(1094.5, 305.7, "skatepark", "DefineSprite_398");
		skatepark_touch_triggers_398.setOrigin(0, 0);
		skatepark_touch_triggers_398.visible = false;

		// skatepark_touch_triggers_400
		const skatepark_touch_triggers_400 = this.add.image(501, 634.6, "skatepark", "DefineSprite_400");
		skatepark_touch_triggers_400.setOrigin(0, 0);
		skatepark_touch_triggers_400.visible = false;

		// skatepark_touch_triggers_402
		const skatepark_touch_triggers_402 = this.add.image(237.4, -38, "skatepark", "DefineSprite_402");
		skatepark_touch_triggers_402.setOrigin(0, 0);
		skatepark_touch_triggers_402.visible = false;

		// skatepark_touch_triggers_404
		const skatepark_touch_triggers_404 = this.add.image(285.2, 320.1, "skatepark", "DefineSprite_404");
		skatepark_touch_triggers_404.setOrigin(0, 0);
		skatepark_touch_triggers_404.visible = false;

		// skatepark_touch_triggers_406
		const skatepark_touch_triggers_406 = this.add.image(957.5, 320.1, "skatepark", "DefineSprite_406");
		skatepark_touch_triggers_406.setOrigin(0, 0);
		skatepark_touch_triggers_406.visible = false;

		// skatepark_touch_triggers_408
		const skatepark_touch_triggers_408 = this.add.image(322.2, 267.1, "skatepark", "DefineSprite_408");
		skatepark_touch_triggers_408.setOrigin(0, 0);
		skatepark_touch_triggers_408.visible = false;

		// skatepark_touch_triggers_410
		const skatepark_touch_triggers_410 = this.add.image(936.4, 267, "skatepark", "DefineSprite_410");
		skatepark_touch_triggers_410.setOrigin(0, 0);
		skatepark_touch_triggers_410.visible = false;

		// skatepark_touch_triggers_412
		const skatepark_touch_triggers_412 = this.add.image(350.6, 211.5, "skatepark", "DefineSprite_412");
		skatepark_touch_triggers_412.setOrigin(0, 0);
		skatepark_touch_triggers_412.visible = false;

		// skatepark_touch_triggers_414
		const skatepark_touch_triggers_414 = this.add.image(912.8, 208, "skatepark", "DefineSprite_414");
		skatepark_touch_triggers_414.setOrigin(0, 0);
		skatepark_touch_triggers_414.visible = false;

		// skatepark_shack
		const skatepark_shack = this.add.image(-131.3, 210, "skatepark", "DefineSprite_417");
		skatepark_shack.setOrigin(0, 0);
		skatepark_shack.visible = false;

		// skatepark_trigger_halfpipe_4l
		const skatepark_trigger_halfpipe_4l = this.add.image(244.7, 388, "skatepark", "DefineSprite_419");
		skatepark_trigger_halfpipe_4l.setOrigin(0, 0);
		skatepark_trigger_halfpipe_4l.visible = false;

		// skatepark_trigger_halfpipe_3l
		const skatepark_trigger_halfpipe_3l = this.add.image(296.5, 320, "skatepark", "DefineSprite_421");
		skatepark_trigger_halfpipe_3l.setOrigin(0, 0);
		skatepark_trigger_halfpipe_3l.visible = false;

		// skatepark_trigger_halfpipe_2l
		const skatepark_trigger_halfpipe_2l = this.add.image(331, 266, "skatepark", "DefineSprite_423");
		skatepark_trigger_halfpipe_2l.setOrigin(0, 0);
		skatepark_trigger_halfpipe_2l.visible = false;

		// skatepark_trigger_halfpipe_1l
		const skatepark_trigger_halfpipe_1l = this.add.image(358.4, 214, "skatepark", "DefineSprite_425");
		skatepark_trigger_halfpipe_1l.setOrigin(0, 0);
		skatepark_trigger_halfpipe_1l.visible = false;

		// skatepark__lower_skate_trigger
		const skatepark__lower_skate_trigger = this.add.image(-83.3, 492, "skatepark", "DefineSprite_427");
		skatepark__lower_skate_trigger.setOrigin(0, 0);
		skatepark__lower_skate_trigger.visible = false;

		// skatepark_trigger_halfpipe_4r
		const skatepark_trigger_halfpipe_4r = this.add.image(990.2, 388, "skatepark", "DefineSprite_429");
		skatepark_trigger_halfpipe_4r.setOrigin(0, 0);
		skatepark_trigger_halfpipe_4r.visible = false;

		// skatepark_trigger_halfpipe_3r
		const skatepark_trigger_halfpipe_3r = this.add.image(963, 318, "skatepark", "DefineSprite_431");
		skatepark_trigger_halfpipe_3r.setOrigin(0, 0);
		skatepark_trigger_halfpipe_3r.visible = false;

		// skatepark_trigger_halfpipe_2r
		const skatepark_trigger_halfpipe_2r = this.add.image(942.8, 266, "skatepark", "DefineSprite_433");
		skatepark_trigger_halfpipe_2r.setOrigin(0, 0);
		skatepark_trigger_halfpipe_2r.visible = false;

		// skatepark_trigger_halfpipe_1r
		const skatepark_trigger_halfpipe_1r = this.add.image(922.6, 214.1, "skatepark", "DefineSprite_435");
		skatepark_trigger_halfpipe_1r.setOrigin(0, 0);
		skatepark_trigger_halfpipe_1r.visible = false;

		// skatepark__rail_bench_trigger
		const skatepark__rail_bench_trigger = this.add.image(1066.6, 180.1, "skatepark", "DefineSprite_437");
		skatepark__rail_bench_trigger.setOrigin(0, 0);
		skatepark__rail_bench_trigger.visible = false;

		// skatepark__rail_low_trigger
		const skatepark__rail_low_trigger = this.add.image(1000.6, 722, "skatepark", "DefineSprite_439");
		skatepark__rail_low_trigger.setOrigin(0, 0);
		skatepark__rail_low_trigger.visible = false;

		// skatepark__rail_skate_trigger
		const skatepark__rail_skate_trigger = this.add.image(1118.6, 336.1, "skatepark", "DefineSprite_441");
		skatepark__rail_skate_trigger.setOrigin(0, 0);
		skatepark__rail_skate_trigger.scaleX = 1.4224;
		skatepark__rail_skate_trigger.scaleY = 1.4468;
		skatepark__rail_skate_trigger.visible = false;

		// skatepark_sample
		const skatepark_sample = this.add.image(526.6, 638, "skatepark", "DefineSprite_443");
		skatepark_sample.setOrigin(0, 0);
		skatepark_sample.visible = false;

		// skatepark_catalogue_trigger
		const skatepark_catalogue_trigger = this.add.image(247.2323, 231.9673, "skatepark", "DefineSprite_441");
		skatepark_catalogue_trigger.setOrigin(0, 0);
		skatepark_catalogue_trigger.scaleX = 1.0012;
		skatepark_catalogue_trigger.scaleY = 1.0184;
		skatepark_catalogue_trigger.visible = false;
		this.physics.add.existing(skatepark_catalogue_trigger);

		// skatepark_catalog_btn
		const skatepark_catalog_btn = this.add.image(240.1, 6.1, "skatepark", "Shape_445");
		skatepark_catalog_btn.setOrigin(0, 0);
		skatepark_catalog_btn.alpha = 0.001;

		// skatepark_shack_exit_btn
		const skatepark_shack_exit_btn = this.add.image(-128.1, -8, "skatepark", "Shape_447");
		skatepark_shack_exit_btn.setOrigin(0, 0);
		skatepark_shack_exit_btn.alpha = 0.001;

		// Creating animations starts here
		skatepark_block_2.setFrame("DefineSprite_384/DefineSprite_384_0002");
		// Creating animations ends here

		// skate_park_walking_trigger0002_png
		const skate_park_walking_trigger0002_png = this.physics.add.sprite(760, 478, "skate_park_walking_trigger0002");
		skate_park_walking_trigger0002_png.alpha = 0.001;
		skate_park_walking_trigger0002_png.alphaTopLeft = 0.001;
		skate_park_walking_trigger0002_png.alphaTopRight = 0.001;
		skate_park_walking_trigger0002_png.alphaBottomLeft = 0.001;
		skate_park_walking_trigger0002_png.alphaBottomRight = 0.001;
		skate_park_walking_trigger0002_png.body.setSize(1520, 960, false);

		// skate_park_exit_trigger_png
		const skate_park_exit_trigger_png = this.physics.add.sprite(-2, 170, "skatepark", "Trigger_skate_park_exit_trigger");
		skate_park_exit_trigger_png.alpha = 0.001;
		skate_park_exit_trigger_png.alphaTopLeft = 0.001;
		skate_park_exit_trigger_png.alphaTopRight = 0.001;
		skate_park_exit_trigger_png.alphaBottomLeft = 0.001;
		skate_park_exit_trigger_png.alphaBottomRight = 0.001;
		skate_park_exit_trigger_png.body.setSize(383, 305, false);

		this.collisionMap = this.createCollisionMap(this, 760, 478, "skate_park_walking_trigger0002");

		// Setting triggers starts here
		this.triggers.push([skate_park_walking_trigger0002_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([skate_park_exit_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK);
		}]);

		this.triggers.push([skatepark_catalogue_trigger, () => {
			onCatalogTrigger(this, SCENE_CATALOG_SKATE_PARK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		skatepark_block_sky_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skatepark_catalog_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skatepark_shack_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skatepark_catalog_btn.on("pointerover", () => {
			skatepark_catalog.setFrame("DefineSprite_352/DefineSprite_352_0002");
		});

		skatepark_catalog_btn.on("pointerout", () => {
			skatepark_catalog.setFrame("DefineSprite_352/DefineSprite_352_0001");
		});
		// All interactive events end here

		this.audioManager.play(SKATE_PARK_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
