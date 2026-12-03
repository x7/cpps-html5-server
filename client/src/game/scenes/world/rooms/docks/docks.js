import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_DOCKS, SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_SKI_VILLAGE, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DOCKS_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

export class DocksScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOCKS);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "docks",
			paths: ["assets/world/rooms/docks/docks-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "docks_walking_trigger",
			paths: ["assets/world/rooms/docks/docks_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DOCKS_ROOM_MUSIC,
			"paths": ["assets/world/rooms/docks/docks_music.mp3"]
		});
	}

	createContent() {
		// docks_weather_effects
		const docks_weather_effects = this.add.image(-1520, -160, "docks", "DefineSprite_174");
		docks_weather_effects.setOrigin(0, 0);

		// docks_background_178
		const docks_background_178 = this.add.image(-71.6, 29.8, "docks", "DefineSprite_178");
		docks_background_178.setOrigin(0, 0);

		// docks_beach_btn
		const docks_beach_btn = this.add.image(84, 70, "docks", "Shape_179");
		docks_beach_btn.setOrigin(0, 0);
		docks_beach_btn.alpha = 0.001;

		// docks_village_btn
		const docks_village_btn = this.add.image(320, -20, "docks", "Shape_181");
		docks_village_btn.setOrigin(0, 0);
		docks_village_btn.alpha = 0.001;

		// docks_town_btn
		const docks_town_btn = this.add.image(1170, 70, "docks", "Shape_183");
		docks_town_btn.setOrigin(0, 0);
		docks_town_btn.alpha = 0.001;

		// docks_187
		const docks_187 = this.add.image(220.9, 351.1, "docks", "DefineSprite_187");
		docks_187.setOrigin(0, 0);

		// docks_boat
		const docks_boat = this.add.sprite(24.2, 528.9, "docks", "docks_boat_idle_0001");
		docks_boat.setOrigin(0, 0);

		// docks_boat_btn
		const docks_boat_btn = this.add.image(22.4, 530.1, "docks", "Shape_194");
		docks_boat_btn.setOrigin(0, 0);
		docks_boat_btn.alpha = 0.001;

		// docks_dock_197
		const docks_dock_197 = this.add.image(-54.7, 366.2, "docks", "DefineSprite_197");
		docks_dock_197.setOrigin(0, 0);

		// docks_200
		const docks_200 = this.add.image(436.1, 436.8, "docks", "DefineSprite_200");
		docks_200.setOrigin(0, 0);

		// docks_202
		const docks_202 = this.add.image(501.8, 565.6, "docks", "DefineSprite_202");
		docks_202.setOrigin(0, 0);

		// docks_tubes
		const docks_tubes = this.add.sprite(389.3, 553.5, "docks", "DefineSprite_208/DefineSprite_208_0001");
		docks_tubes.setOrigin(0, 0);

		// docks_tubes_btn
		const docks_tubes_btn = this.add.image(435.1, 628.4, "docks", "Shape_206");
		docks_tubes_btn.setOrigin(0, 0);
		docks_tubes_btn.alpha = 0.001;

		// docks_210
		const docks_210 = this.add.image(249.6, 744.6, "docks", "DefineSprite_210");
		docks_210.setOrigin(0, 0);

		// docks_212
		const docks_212 = this.add.image(1272.9, 384.3, "docks", "DefineSprite_212");
		docks_212.setOrigin(0, 0);

		// docks_214
		const docks_214 = this.add.image(771.5, 530.5, "docks", "DefineSprite_214");
		docks_214.setOrigin(0, 0);

		// docks_216
		const docks_216 = this.add.image(812.8, 272.4, "docks", "DefineSprite_216");
		docks_216.setOrigin(0, 0);

		// docks_218
		const docks_218 = this.add.image(83.7, 253.8, "docks", "DefineSprite_218");
		docks_218.setOrigin(0, 0);

		// docks_220
		const docks_220 = this.add.image(74.4, 295.4, "docks", "DefineSprite_220");
		docks_220.setOrigin(0, 0);

		// docks_hydrocatalog_222
		const docks_hydrocatalog_222 = this.add.image(682.1, 535.9, "docks", "DefineSprite_222");
		docks_hydrocatalog_222.setOrigin(0, 0);

		// docks_hydrocatalog_btn
		const docks_hydrocatalog_btn = this.add.image(691.6, 573.9, "docks", "Shape_229");
		docks_hydrocatalog_btn.setOrigin(0, 0);
		docks_hydrocatalog_btn.alpha = 0.001;

		// docks_hydrocatalog_btn_up
		const docks_hydrocatalog_btn_up = this.add.image(706.4, 597.3, "docks", "DefineSprite_224");
		docks_hydrocatalog_btn_up.setOrigin(0, 0);

		// docks_hydrocatalog_btn_down_over
		const docks_hydrocatalog_btn_down_over = this.add.sprite(700.7, 593.8, "docks", "DefineSprite_228/DefineSprite_228_0001");
		docks_hydrocatalog_btn_down_over.setOrigin(0, 0);
		docks_hydrocatalog_btn_down_over.visible = false;

		// docks_dock_cat_btn
		const docks_dock_cat_btn = this.add.zone(1440.25, 889.3, 125.3, 107.8);

		// docks_dock_cat_btn_up
		const docks_dock_cat_btn_up = this.add.image(1382.9, 841, "docks", "Shape_232");
		docks_dock_cat_btn_up.setOrigin(0, 0);

		// docks_dock_cat_btn_down_over
		const docks_dock_cat_btn_down_over = this.add.image(1377.6, 836.5, "docks", "Shape_233");
		docks_dock_cat_btn_down_over.setOrigin(0, 0);
		docks_dock_cat_btn_down_over.visible = false;

		// docks_interface_236
		const docks_interface_236 = this.add.image(239, -81, "docks", "Shape_236");
		docks_interface_236.setOrigin(0, 0);

		// docks_block
		const docks_block = this.add.image(0, 0, "docks", "DefineSprite_239");
		docks_block.setOrigin(0, 0);
		docks_block.visible = false;

		// docks_beach
		const docks_beach = this.add.image(247.512, 244.7257, "docks", "DefineSprite_241");
		docks_beach.setOrigin(0, 0);
		docks_beach.scaleX = 0.4373;
		docks_beach.scaleY = 0.3509;
		docks_beach.angle = -7.001;
		docks_beach.visible = false;

		// docks_village
		const docks_village = this.add.image(578.0012, 220.1, "docks", "DefineSprite_241");
		docks_village.setOrigin(0, 0);
		docks_village.scaleX = 0.4376;
		docks_village.scaleY = 0.3509;
		docks_village.visible = false;

		// docks_town
		const docks_town = this.add.image(1193.566, 239.7238, "docks", "DefineSprite_241");
		docks_town.setOrigin(0, 0);
		docks_town.scaleX = 1.0147;
		docks_town.scaleY = 0.3503;
		docks_town.angle = 9.7682;
		docks_town.visible = false;

		// docks_hydro
		const docks_hydro = this.add.image(84.9, 534.9, "docks", "DefineSprite_243");
		docks_hydro.setOrigin(0, 0);
		docks_hydro.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "docks_boat_idle",
			"phaserAnimationKey": "docks_boat_idle_play",
			"textureKey": "docks",
			"framePrefix": "docks_boat_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "docks_boat_boat_btn_over",
			"phaserAnimationKey": "docks_boat_boat_btn_over_play",
			"textureKey": "docks",
			"framePrefix": "docks_boat_boat_btn_over_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "docks_hydrocatalog_btn_down_over_animation",
			"phaserAnimationKey": "docks_hydrocatalog_btn_down_over_animation_play",
			"textureKey": "docks",
			"framePrefix": "DefineSprite_228/DefineSprite_228_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "docks_tubes_animation",
			"phaserAnimationKey": "docks_tubes_animation_play",
			"textureKey": "docks",
			"framePrefix": "DefineSprite_208/DefineSprite_208_",
			"frames": [...Array.from({ length: 33 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		docks_boat.play("docks_boat_idle_play");
		// Creating animations ends here

		// docks_walking_trigger
		const docks_walking_trigger = this.physics.add.sprite(767, 422, "docks_walking_trigger");
		docks_walking_trigger.alpha = 0.001;
		docks_walking_trigger.alphaTopLeft = 0.001;
		docks_walking_trigger.alphaTopRight = 0.001;
		docks_walking_trigger.alphaBottomLeft = 0.001;
		docks_walking_trigger.alphaBottomRight = 0.001;

		// docks_beach_trigger
		const docks_beach_trigger = this.add.ellipse(394, 247, 128, 128);
		docks_beach_trigger.scaleX = 1.2679146399238799;
		docks_beach_trigger.scaleY = 0.7493950913979157;
		docks_beach_trigger.alpha = 0.001;
		docks_beach_trigger.isFilled = true;
		this.physics.add.existing(docks_beach_trigger);

		// docks_ski_village_trigger
		const docks_ski_village_trigger = this.add.ellipse(714, 253, 128, 128);
		docks_ski_village_trigger.scaleX = 1.2679146399238799;
		docks_ski_village_trigger.scaleY = 0.7493950913979157;
		docks_ski_village_trigger.alpha = 0.001;
		docks_ski_village_trigger.isFilled = true;
		this.physics.add.existing(docks_ski_village_trigger);

		// docks_town_trigger
		const docks_town_trigger = this.add.ellipse(1439, 240, 128, 128);
		docks_town_trigger.scaleX = 1.2679146399238799;
		docks_town_trigger.scaleY = 2.0280017444606337;
		docks_town_trigger.alpha = 0.001;
		docks_town_trigger.isFilled = true;
		this.physics.add.existing(docks_town_trigger);

		this.collisionMap = this.createCollisionMap(this, 767, 422, "docks_walking_trigger");

		// docks_hydro_game_trigger
		const docks_hydro_game_trigger = this.add.rectangle(100.6, 656.5, 231.4, 243.2);
		docks_hydro_game_trigger.alpha = 0.001;
		docks_hydro_game_trigger.isFilled = true;
		this.physics.add.existing(docks_hydro_game_trigger);

		// Setting triggers starts here
		this.triggers.push([docks_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([docks_beach_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH);
		}]);

		this.triggers.push([docks_ski_village_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);

		this.triggers.push([docks_town_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN);
		}]);
		this.triggers.push([docks_hydro_game_trigger, () => {
			onGameTrigger(this, "docks_hydro_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		docks_beach_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docks_village_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docks_town_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docks_boat_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		docks_tubes_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docks_hydrocatalog_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		docks_dock_cat_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, docks_boat_btn, "hydro_hint", 200, 524);

		docks_hydrocatalog_btn.on("pointerover", () => {
			docks_hydrocatalog_btn_up.visible = false;
			docks_hydrocatalog_btn_down_over.visible = true;
			docks_hydrocatalog_btn_down_over.play("docks_hydrocatalog_btn_down_over_animation_play");
		});

		docks_hydrocatalog_btn.on("pointerout", () => {
			docks_hydrocatalog_btn_up.visible = true;
			docks_hydrocatalog_btn_down_over.visible = false;
			docks_hydrocatalog_btn_down_over.stop();
		});

		docks_dock_cat_btn.on("pointerover", () => {
			docks_dock_cat_btn_up.visible = false;
			docks_dock_cat_btn_down_over.visible = true;
		});

		docks_dock_cat_btn.on("pointerout", () => {
			docks_dock_cat_btn_up.visible = true;
			docks_dock_cat_btn_down_over.visible = false;
		});

		docks_tubes_btn.on("pointerover", () => {
			docks_tubes.play("docks_tubes_animation_play");
		});

		docks_dock_cat_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DOCKS);
		});

		docks_hydrocatalog_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DOCKS);
		});

		docks_boat_btn.on("pointerover", () => {
			docks_boat.play({ key: "docks_boat_boat_btn_over_play", startFrame: docks_boat.anims.currentFrame.index - 1 });
		});

		docks_boat_btn.on("pointerout", () => {
			docks_boat.play({ key: "docks_boat_idle_play", startFrame: docks_boat.anims.currentFrame.index - 1 });
		});
		// All interactive events end here

		this.audioManager.play(DOCKS_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
