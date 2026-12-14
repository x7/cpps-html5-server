import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_SKATE_PARK, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_SKATE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKATE_PARK_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "skatepark",
			paths: ["assets/world/rooms/skatepark/skatepark.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skatepark-hit-triggers",
			paths: ["assets/world/rooms/skatepark/skatepark-hit-triggers.json"]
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
		// skateparkWeatherEffects
		const skateparkWeatherEffects = this.add.image(-1520, -160, "skatepark", "DefineSprite_256");
		skateparkWeatherEffects.setOrigin(0, 0);

		// skateparkBlock
		const skateparkBlock = this.add.image(-145.2, 24.7, "skatepark", "DefineSprite_309");
		skateparkBlock.setOrigin(0, 0);

		// skateparkBench
		const skateparkBench = this.add.image(1098.5, 125, "skatepark", "DefineSprite_317");
		skateparkBench.setOrigin(0, 0);
		skateparkBench.setDepth(90573);

		// skatepark320
		const skatepark320 = this.add.image(-102.8, 168.4, "skatepark", "DefineSprite_320");
		skatepark320.setOrigin(0, 0);
		skatepark320.setDepth(164038);

		// skateparkBenchRail
		const skateparkBenchRail = this.add.image(1229.1, 210, "skatepark", "DefineSprite_322");
		skateparkBenchRail.setOrigin(0, 0);
		skateparkBenchRail.setDepth(121620);

		// skateparkRailA
		const skateparkRailA = this.add.image(1210.8, 343, "skatepark", "DefineSprite_327");
		skateparkRailA.setOrigin(0, 0);
		skateparkRailA.scaleX = 0.9681;
		skateparkRailA.scaleY = 0.9554;
		skateparkRailA.setDepth(178608);

		// skateparkRailC
		const skateparkRailC = this.add.image(1105.7, 621.5, "skatepark", "DefineSprite_330");
		skateparkRailC.setOrigin(0, 0);
		skateparkRailC.setDepth(318620);

		// skateparkRamp
		const skateparkRamp = this.add.image(374.4, 636.9, "skatepark", "DefineSprite_332");
		skateparkRamp.setOrigin(0, 0);
		skateparkRamp.setDepth(325319);

		// skateparkRailB
		const skateparkRailB = this.add.image(1246.4451, 457.8252, "skatepark", "DefineSprite_327");
		skateparkRailB.setOrigin(0, 0);
		skateparkRailB.setDepth(236626);

		// skateparkCatalog
		const skateparkCatalog = this.add.sprite(237.1, 80.8, "skatepark", "DefineSprite_352/DefineSprite_352_0001");
		skateparkCatalog.setOrigin(0, 0);
		skateparkCatalog.setDepth(85162);

		// skateparkForeground358
		const skateparkForeground358 = this.add.image(-201.9, 566.9, "skatepark", "DefineSprite_358");
		skateparkForeground358.setOrigin(0, 0);
		skateparkForeground358.setDepth(900001);

		// skateparkForeground367
		const skateparkForeground367 = this.add.image(830.2, 577.7, "skatepark", "DefineSprite_367");
		skateparkForeground367.setOrigin(0, 0);
		skateparkForeground367.setDepth(900001);

		// skateparkBlockSkyButton
		const skateparkBlockSkyButton = this.add.image(182, -2, "skatepark", "Shape_378");
		skateparkBlockSkyButton.setOrigin(0, 0);
		skateparkBlockSkyButton.alpha = 0.001;

		// skatepark381
		const skatepark381 = this.add.image(-414, 426, "skatepark", "DefineShape_381");
		skatepark381.setOrigin(0, 0);

		// skateparkBlock2
		const skateparkBlock2 = this.add.sprite(0, 0, "skatepark", "DefineSprite_384/DefineSprite_384_0001");
		skateparkBlock2.setOrigin(0, 0);
		skateparkBlock2.visible = false;

		// skateparkTouchTriggers386
		const skateparkTouchTriggers386 = this.add.image(-131.3, -38, "skatepark", "DefineSprite_386");
		skateparkTouchTriggers386.setOrigin(0, 0);
		skateparkTouchTriggers386.visible = false;

		// skateparkTouchTriggers388
		const skateparkTouchTriggers388 = this.add.image(226.7, 389.1, "skatepark", "DefineSprite_388");
		skateparkTouchTriggers388.setOrigin(0, 0);
		skateparkTouchTriggers388.visible = false;

		// skateparkTouchTriggers390
		const skateparkTouchTriggers390 = this.add.image(-104.1, 500, "skatepark", "DefineSprite_390");
		skateparkTouchTriggers390.setOrigin(0, 0);
		skateparkTouchTriggers390.visible = false;

		// skateparkTouchTriggers392
		const skateparkTouchTriggers392 = this.add.image(985.1, 389.1, "skatepark", "DefineSprite_392");
		skateparkTouchTriggers392.setOrigin(0, 0);
		skateparkTouchTriggers392.visible = false;

		// skateparkTouchTriggers394
		const skateparkTouchTriggers394 = this.add.image(1099.8, 97.3, "skatepark", "DefineSprite_394");
		skateparkTouchTriggers394.setOrigin(0, 0);
		skateparkTouchTriggers394.visible = false;

		// skateparkTouchTriggers396
		const skateparkTouchTriggers396 = this.add.image(975.5, 682.6, "skatepark", "DefineSprite_396");
		skateparkTouchTriggers396.setOrigin(0, 0);
		skateparkTouchTriggers396.visible = false;

		// skateparkTouchTriggers398
		const skateparkTouchTriggers398 = this.add.image(1094.5, 305.7, "skatepark", "DefineSprite_398");
		skateparkTouchTriggers398.setOrigin(0, 0);
		skateparkTouchTriggers398.visible = false;

		// skateparkTouchTriggers400
		const skateparkTouchTriggers400 = this.add.image(501, 634.6, "skatepark", "DefineSprite_400");
		skateparkTouchTriggers400.setOrigin(0, 0);
		skateparkTouchTriggers400.visible = false;

		// skateparkTouchTriggers402
		const skateparkTouchTriggers402 = this.add.image(237.4, -38, "skatepark", "DefineSprite_402");
		skateparkTouchTriggers402.setOrigin(0, 0);
		skateparkTouchTriggers402.visible = false;

		// skateparkTouchTriggers404
		const skateparkTouchTriggers404 = this.add.image(285.2, 320.1, "skatepark", "DefineSprite_404");
		skateparkTouchTriggers404.setOrigin(0, 0);
		skateparkTouchTriggers404.visible = false;

		// skateparkTouchTriggers406
		const skateparkTouchTriggers406 = this.add.image(957.5, 320.1, "skatepark", "DefineSprite_406");
		skateparkTouchTriggers406.setOrigin(0, 0);
		skateparkTouchTriggers406.visible = false;

		// skateparkTouchTriggers408
		const skateparkTouchTriggers408 = this.add.image(322.2, 267.1, "skatepark", "DefineSprite_408");
		skateparkTouchTriggers408.setOrigin(0, 0);
		skateparkTouchTriggers408.visible = false;

		// skateparkTouchTriggers410
		const skateparkTouchTriggers410 = this.add.image(936.4, 267, "skatepark", "DefineSprite_410");
		skateparkTouchTriggers410.setOrigin(0, 0);
		skateparkTouchTriggers410.visible = false;

		// skateparkTouchTriggers412
		const skateparkTouchTriggers412 = this.add.image(350.6, 211.5, "skatepark", "DefineSprite_412");
		skateparkTouchTriggers412.setOrigin(0, 0);
		skateparkTouchTriggers412.visible = false;

		// skateparkTouchTriggers414
		const skateparkTouchTriggers414 = this.add.image(912.8, 208, "skatepark", "DefineSprite_414");
		skateparkTouchTriggers414.setOrigin(0, 0);
		skateparkTouchTriggers414.visible = false;

		// skateparkShack
		const skateparkShack = this.add.image(-131.3, 210, "skatepark", "DefineSprite_417");
		skateparkShack.setOrigin(0, 0);
		skateparkShack.visible = false;

		// skateparkTriggerHalfpipe4l
		const skateparkTriggerHalfpipe4l = this.add.image(244.7, 388, "skatepark", "DefineSprite_419");
		skateparkTriggerHalfpipe4l.setOrigin(0, 0);
		skateparkTriggerHalfpipe4l.visible = false;

		// skateparkTriggerHalfpipe3l
		const skateparkTriggerHalfpipe3l = this.add.image(296.5, 320, "skatepark", "DefineSprite_421");
		skateparkTriggerHalfpipe3l.setOrigin(0, 0);
		skateparkTriggerHalfpipe3l.visible = false;

		// skateparkTriggerHalfpipe2l
		const skateparkTriggerHalfpipe2l = this.add.image(331, 266, "skatepark", "DefineSprite_423");
		skateparkTriggerHalfpipe2l.setOrigin(0, 0);
		skateparkTriggerHalfpipe2l.visible = false;

		// skateparkTriggerHalfpipe1l
		const skateparkTriggerHalfpipe1l = this.add.image(358.4, 214, "skatepark", "DefineSprite_425");
		skateparkTriggerHalfpipe1l.setOrigin(0, 0);
		skateparkTriggerHalfpipe1l.visible = false;

		// skateparkLowerSkateTrigger
		const skateparkLowerSkateTrigger = this.add.image(-83.3, 492, "skatepark", "DefineSprite_427");
		skateparkLowerSkateTrigger.setOrigin(0, 0);
		skateparkLowerSkateTrigger.visible = false;

		// skateparkTriggerHalfpipe4r
		const skateparkTriggerHalfpipe4r = this.add.image(990.2, 388, "skatepark", "DefineSprite_429");
		skateparkTriggerHalfpipe4r.setOrigin(0, 0);
		skateparkTriggerHalfpipe4r.visible = false;

		// skateparkTriggerHalfpipe3r
		const skateparkTriggerHalfpipe3r = this.add.image(963, 318, "skatepark", "DefineSprite_431");
		skateparkTriggerHalfpipe3r.setOrigin(0, 0);
		skateparkTriggerHalfpipe3r.visible = false;

		// skateparkTriggerHalfpipe2r
		const skateparkTriggerHalfpipe2r = this.add.image(942.8, 266, "skatepark", "DefineSprite_433");
		skateparkTriggerHalfpipe2r.setOrigin(0, 0);
		skateparkTriggerHalfpipe2r.visible = false;

		// skateparkTriggerHalfpipe1r
		const skateparkTriggerHalfpipe1r = this.add.image(922.6, 214.1, "skatepark", "DefineSprite_435");
		skateparkTriggerHalfpipe1r.setOrigin(0, 0);
		skateparkTriggerHalfpipe1r.visible = false;

		// skateparkRailBenchTrigger
		const skateparkRailBenchTrigger = this.add.image(1066.6, 180.1, "skatepark", "DefineSprite_437");
		skateparkRailBenchTrigger.setOrigin(0, 0);
		skateparkRailBenchTrigger.visible = false;

		// skateparkRailLowTrigger
		const skateparkRailLowTrigger = this.add.image(1000.6, 722, "skatepark", "DefineSprite_439");
		skateparkRailLowTrigger.setOrigin(0, 0);
		skateparkRailLowTrigger.visible = false;

		// skateparkRailSkateTrigger
		const skateparkRailSkateTrigger = this.add.image(1118.6, 336.1, "skatepark", "DefineSprite_441");
		skateparkRailSkateTrigger.setOrigin(0, 0);
		skateparkRailSkateTrigger.scaleX = 1.4224;
		skateparkRailSkateTrigger.scaleY = 1.4468;
		skateparkRailSkateTrigger.visible = false;

		// skateparkSample
		const skateparkSample = this.add.image(526.6, 638, "skatepark", "DefineSprite_443");
		skateparkSample.setOrigin(0, 0);
		skateparkSample.visible = false;

		// skateparkCatalogueTrigger
		const skateparkCatalogueTrigger = this.add.image(293, 256, "skatepark-hit-triggers", "skateparkCatalogueTrigger");
		skateparkCatalogueTrigger.visible = false;

		// skateparkCatalogBtn
		const skateparkCatalogBtn = this.add.image(240.1, 6.1, "skatepark", "Shape_445");
		skateparkCatalogBtn.setOrigin(0, 0);
		skateparkCatalogBtn.alpha = 0.001;

		// skateparkShackExitBtn
		const skateparkShackExitBtn = this.add.image(-128.1, -8, "skatepark", "Shape_447");
		skateparkShackExitBtn.setOrigin(0, 0);
		skateparkShackExitBtn.alpha = 0.001;

		// Creating animations starts here
		skateparkBlock2.setFrame("DefineSprite_384/DefineSprite_384_0002");
		// Creating animations ends here

		// skateParkWalkingTrigger0002Png
		const skateParkWalkingTrigger0002Png = this.physics.add.sprite(760, 480, "skate_park_walking_trigger0002");
		skateParkWalkingTrigger0002Png.alpha = 0.001;
		skateParkWalkingTrigger0002Png.alphaTopLeft = 0.001;
		skateParkWalkingTrigger0002Png.alphaTopRight = 0.001;
		skateParkWalkingTrigger0002Png.alphaBottomLeft = 0.001;
		skateParkWalkingTrigger0002Png.alphaBottomRight = 0.001;

		// skateParkExitTriggerPng
		const skateParkExitTriggerPng = this.add.image(58, 363, "skatepark-hit-triggers", "skateParkExitTriggerPng");
		skateParkExitTriggerPng.visible = false;

		this.collisionMap = this.createCollisionMap(this, 760, 480, "skate_park_walking_trigger0002");

		// Setting triggers starts here
		this.triggers.push([skateParkWalkingTrigger0002Png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([skateParkExitTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK, 1100, 550);
		}]);

		this.triggers.push([skateparkCatalogueTrigger, () => {
			onCatalogTrigger(this, SCENE_CATALOG_SKATE_PARK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		skateparkBlockSkyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skateparkCatalogBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skateparkShackExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skateparkCatalogBtn.on("pointerover", () => {
			skateparkCatalog.setFrame("DefineSprite_352/DefineSprite_352_0002");
		});

		skateparkCatalogBtn.on("pointerout", () => {
			skateparkCatalog.setFrame("DefineSprite_352/DefineSprite_352_0001");
		});
		skateparkShackExitBtn.on("pointerup", () => {
			walkToPoint(this, 160, 300);
		});

		skateparkCatalogBtn.on("pointerup", () => {
			walkToPoint(this, 310, 260);
		});
		// All interactive events end here

		this.audioManager.play(SKATE_PARK_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
