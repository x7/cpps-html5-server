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
		// forestWeatherEffects
		const forestWeatherEffects = this.add.image(-4, -4, "forest", "DefineSprite_174");
		forestWeatherEffects.setOrigin(0, 0);

		// forestBackground252
		const forestBackground252 = this.add.image(-137.3, -48.7, "forest", "DefineSprite_252");
		forestBackground252.setOrigin(0, 0);

		// forestBackground273
		const forestBackground273 = this.add.sprite(785.1614, 175.3694, "forest", "forest_background_273_idle_0001");
		forestBackground273.setOrigin(0, 0);

		// forestBackground2733
		const forestBackground2733 = this.add.sprite(786.0262, 157.9188, "forest", "forest_background_273_3_idle_0001");
		forestBackground2733.setOrigin(0, 0);

		// forestBackground2734
		const forestBackground2734 = this.add.sprite(780.7792, 148.1246, "forest", "forest_background_273_4_idle_0001");
		forestBackground2734.setOrigin(0, 0);

		// forestBackground2735
		const forestBackground2735 = this.add.sprite(769.4857, 260.724, "forest", "forest_background_273_5_idle_0001");
		forestBackground2735.setOrigin(0, 0);

		// forestBackground281
		const forestBackground281 = this.add.image(440.5, 43.3, "forest", "DefineSprite_281");
		forestBackground281.setOrigin(0, 0);

		// forest284
		const forest284 = this.add.image(1006, 206.3171, "forest", "Merged_284");
		forest284.setOrigin(0, 0);

		// forest290
		const forest290 = this.add.image(610.5, 786.3, "forest", "DefineSprite_290");
		forest290.setOrigin(0, 0);

		// forest292
		const forest292 = this.add.image(1420.2, 377, "forest", "DefineSprite_292");
		forest292.setOrigin(0, 0);

		// forest294
		const forest294 = this.add.image(96, 543.3, "forest", "DefineSprite_294");
		forest294.setOrigin(0, 0);

		// forest296
		const forest296 = this.add.image(142.6, 587.4, "forest", "DefineSprite_296");
		forest296.setOrigin(0, 0);

		// forest298
		const forest298 = this.add.image(-4.8, 437, "forest", "DefineSprite_298");
		forest298.setOrigin(0, 0);

		// forest300
		const forest300 = this.add.image(-4.9, 430.6, "forest", "DefineSprite_300");
		forest300.setOrigin(0, 0);

		// forest302
		const forest302 = this.add.image(-4.2, 575, "forest", "DefineSprite_302");
		forest302.setOrigin(0, 0);

		// forest304
		const forest304 = this.add.image(-4.9, 631.9, "forest", "DefineSprite_304");
		forest304.setOrigin(0, 0);

		// forest306
		const forest306 = this.add.image(278.1, 233.9, "forest", "DefineSprite_306");
		forest306.setOrigin(0, 0);

		// forest308
		const forest308 = this.add.image(1337.1, 601.7, "forest", "DefineSprite_308");
		forest308.setOrigin(0, 0);

		// forest310
		const forest310 = this.add.image(1403.1, 75.9, "forest", "DefineSprite_310");
		forest310.setOrigin(0, 0);

		// forest312
		const forest312 = this.add.image(1353.8, 374.6, "forest", "DefineSprite_312");
		forest312.setOrigin(0, 0);

		// forest314
		const forest314 = this.add.image(1429.8, 470, "forest", "DefineSprite_314");
		forest314.setOrigin(0, 0);

		// forest316
		const forest316 = this.add.image(1512.5, 380, "forest", "DefineSprite_316");
		forest316.setOrigin(0, 0);

		// forest318
		const forest318 = this.add.image(1371.7, 635.8, "forest", "DefineSprite_318");
		forest318.setOrigin(0, 0);

		// forest323
		const forest323 = this.add.image(1154.4, 580.3, "forest", "DefineSprite_323");
		forest323.setOrigin(0, 0);

		// forest325
		const forest325 = this.add.image(392.7, 245.3, "forest", "DefineSprite_325");
		forest325.setOrigin(0, 0);

		// forest327
		const forest327 = this.add.image(251.6, -47.6, "forest", "DefineSprite_327");
		forest327.setOrigin(0, 0);

		// forest329
		const forest329 = this.add.image(380.2, 281.8, "forest", "DefineSprite_329");
		forest329.setOrigin(0, 0);

		// forest331
		const forest331 = this.add.image(392.6, 275.6, "forest", "DefineSprite_331");
		forest331.setOrigin(0, 0);

		// forest333
		const forest333 = this.add.image(661.9, 187.1, "forest", "DefineSprite_333");
		forest333.setOrigin(0, 0);

		// forest335
		const forest335 = this.add.image(706.1, 292.7, "forest", "DefineSprite_335");
		forest335.setOrigin(0, 0);

		// forest337
		const forest337 = this.add.image(543.9, 287.3, "forest", "DefineSprite_337");
		forest337.setOrigin(0, 0);

		// forest339
		const forest339 = this.add.image(625.4, 416.7, "forest", "DefineSprite_339");
		forest339.setOrigin(0, 0);

		// forest341
		const forest341 = this.add.image(690.9, 463.9, "forest", "DefineSprite_341");
		forest341.setOrigin(0, 0);

		// forest343
		const forest343 = this.add.image(399.3, 419.4, "forest", "DefineSprite_343");
		forest343.setOrigin(0, 0);

		// forest345
		const forest345 = this.add.image(922, 100.6, "forest", "DefineSprite_345");
		forest345.setOrigin(0, 0);

		// forest347
		const forest347 = this.add.image(1151, 330.6, "forest", "DefineSprite_347");
		forest347.setOrigin(0, 0);

		// forestRock
		const forestRock = this.add.sprite(-126.9, 537.2, "forest", "DefineSprite_358/DefineSprite_358_0001");
		forestRock.setOrigin(0, 0);

		// forestTrash1Btn
		const forestTrash1Btn = this.add.image(82.1248, 593.0282, "forest", "Shape_354");
		forestTrash1Btn.setOrigin(0, 0);
		forestTrash1Btn.scaleX = 1.2539;
		forestTrash1Btn.scaleY = 3.6363;
		forestTrash1Btn.angle = 17.8017;
		forestTrash1Btn.alpha = 0.001;

		// forestForeground
		const forestForeground = this.add.image(-137.7, 378, "forest", "DefineSprite_365");
		forestForeground.setOrigin(0, 0);

		// forestBlock
		const forestBlock = this.add.image(0, 0, "forest", "DefineSprite_367");
		forestBlock.setOrigin(0, 0);
		forestBlock.visible = false;

		// forestCove
		const forestCove = this.add.image(1142, 778.7, "forest", "DefineSprite_369");
		forestCove.setOrigin(0, 0);
		forestCove.visible = false;

		// forestPlaza
		const forestPlaza = this.add.image(-2.9, 256.1, "forest", "DefineSprite_371");
		forestPlaza.setOrigin(0, 0);
		forestPlaza.scaleX = 0.9242;
		forestPlaza.scaleY = 0.9284;
		forestPlaza.visible = false;

		// forestShack
		const forestShack = this.add.image(1424.3, 270.1, "forest", "DefineSprite_371");
		forestShack.setOrigin(0, 0);
		forestShack.scaleX = -1.0043;
		forestShack.scaleY = 0.9284;
		forestShack.visible = false;

		// forestWhat
		const forestWhat = this.add.image(102.2, 677.6, "forest", "DefineSprite_373");
		forestWhat.setOrigin(0, 0);
		forestWhat.visible = false;

		// forestInterface
		const forestInterface = this.add.image(239, -81, "forest", "DefineSprite_376");
		forestInterface.setOrigin(0, 0);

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

		forestBackground273.play("forest_background_273_idle_play");
		forestBackground2733.play("forest_background_273_3_idle_play");
		forestBackground2734.play("forest_background_273_4_idle_play");
		forestBackground2735.play("forest_background_273_5_idle_play");
		// Creating animations ends here

		// forestWalkingTrigger
		const forestWalkingTrigger = this.physics.add.sprite(760, 480, "forest_walking_trigger");
		forestWalkingTrigger.alpha = 0.001;
		forestWalkingTrigger.alphaTopLeft = 0.001;
		forestWalkingTrigger.alphaTopRight = 0.001;
		forestWalkingTrigger.alphaBottomLeft = 0.001;
		forestWalkingTrigger.alphaBottomRight = 0.001;

		// forestUndergroundTrigger
		const forestUndergroundTrigger = this.createTriggerArea([[240.3, 726.6, 239.5, 733.2, 237, 739.5, 232.8, 745.5, 227, 751.1, 210.3, 761.3, 193.1, 768, 174.1, 772.7, 153.3, 775.2, 132.6, 774.8, 128.8, 772.4, 102.2, 680.6, 116.5, 678.6, 151.9, 678, 177.3, 681.2, 200, 687.5, 219.5, 696.9, 232.8, 707.8, 237, 713.7, 239.5, 720]]);

		// forestPlazaTrigger
		const forestPlazaTrigger = this.createTriggerArea([[-2.9, 337.5, -2.9, 256.1, 157.3, 256.1, 158.6, 258.7, 161.6, 272.3, 160.4, 281.1, 156.7, 289.5, 150.7, 297.4, 142.2, 304.9, 131.3, 312, 117.9, 318.6, 86.8, 329.3, 69.7, 333, 32.5, 337.3]]);

		// forestMineShackTrigger
		const forestMineShackTrigger = this.createTriggerArea([[1424.3, 351.5, 1424.3, 270.1, 1250.2, 270.1, 1247.6, 275.3, 1245.5, 286.3, 1246.9, 295.1, 1250.8, 303.5, 1257.4, 311.4, 1266.6, 318.9, 1278.5, 326, 1293, 332.6, 1326.8, 343.3, 1345.4, 347, 1385.8, 351.3]]);

		// forestCoveTriggerPng
		const forestCoveTriggerPng = this.createTriggerArea([[1594.2, 991.3, 1234.9, 991.3, 1149.5, 911.8, 1142.1, 893.9, 1153.3, 874.3, 1182.9, 853, 1231.1, 829.9, 1297.8, 805.2, 1383, 778.7]]);

		this.collisionMap = this.createCollisionMap(this, 760, 480, "forest_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([forestWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([forestUndergroundTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_HIDDEN_LAKE, 440, 320);
		}]);

		this.triggers.push([forestPlazaTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 1240, 660);
		}]);

		this.triggers.push([forestMineShackTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK, 400, 660);
		}]);

		this.triggers.push([forestCoveTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_COVE, 520, 416);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		forestTrash1Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		forestTrash1Btn.on("pointerover", () => {
			forestRock.play("forest_rock_animation_play");
			this.audioManager.play("forest_sound_356");
		});

		forestTrash1Btn.on("pointerout", () => {
			forestRock.play("forest_rock_animation_2_play");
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
