import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_DOCKS, SCENE_GAME_HYDRO_HOPPER, SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_SKI_VILLAGE, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DOCKS_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "docks",
			paths: ["assets/world/rooms/docks/docks.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "docks-hit-triggers",
			paths: ["assets/world/rooms/docks/docks-hit-triggers.json"]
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
		// docksWeatherEffects
		const docksWeatherEffects = this.add.image(-1520, -160, "docks", "DefineSprite_174");
		docksWeatherEffects.setOrigin(0, 0);

		// docksBackground178
		const docksBackground178 = this.add.image(-71.6, 29.8, "docks", "DefineSprite_178");
		docksBackground178.setOrigin(0, 0);

		// docksBeachBtn
		const docksBeachBtn = this.add.image(84, 70, "docks", "Shape_179");
		docksBeachBtn.setOrigin(0, 0);
		docksBeachBtn.alpha = 0.001;

		// docksVillageBtn
		const docksVillageBtn = this.add.image(320, -20, "docks", "Shape_181");
		docksVillageBtn.setOrigin(0, 0);
		docksVillageBtn.alpha = 0.001;

		// docksTownBtn
		const docksTownBtn = this.add.image(1170, 70, "docks", "Shape_183");
		docksTownBtn.setOrigin(0, 0);
		docksTownBtn.alpha = 0.001;

		// docks187
		const docks187 = this.add.image(220.9, 351.1, "docks", "DefineSprite_187");
		docks187.setOrigin(0, 0);
		docks187.setDepth(210183);

		// docksBoat
		const docksBoat = this.add.sprite(24.2, 528.9, "docks", "docks_boat_idle_0001");
		docksBoat.setOrigin(0, 0);
		docksBoat.setDepth(306090);

		// docksBoatBtn
		const docksBoatBtn = this.add.image(22.4, 530.1, "docks", "Shape_194");
		docksBoatBtn.setOrigin(0, 0);
		docksBoatBtn.alpha = 0.001;
		docksBoatBtn.setDepth(306090);

		// docksDock197
		const docksDock197 = this.add.image(-54.7, 366.2, "docks", "DefineSprite_197");
		docksDock197.setOrigin(0, 0);
		docksDock197.setDepth(306090);

		// docks200
		const docks200 = this.add.image(436.1, 436.8, "docks", "DefineSprite_200");
		docks200.setOrigin(0, 0);
		docks200.setDepth(253237);

		// docks202
		const docks202 = this.add.image(501.8, 565.6, "docks", "DefineSprite_202");
		docks202.setOrigin(0, 0);
		docks202.setDepth(323270);

		// docksTubes
		const docksTubes = this.add.sprite(389.3, 553.5, "docks", "DefineSprite_208/DefineSprite_208_0001");
		docksTubes.setOrigin(0, 0);
		docksTubes.setDepth(370264);

		// docksTubesBtn
		const docksTubesBtn = this.add.image(435.1, 628.4, "docks", "Shape_206");
		docksTubesBtn.setOrigin(0, 0);
		docksTubesBtn.alpha = 0.001;
		docksTubesBtn.setDepth(370264);

		// docks210
		const docks210 = this.add.image(249.6, 744.6, "docks", "DefineSprite_210");
		docks210.setOrigin(0, 0);
		docks210.setDepth(433147);

		// docks212
		const docks212 = this.add.image(1272.9, 384.3, "docks", "DefineSprite_212");
		docks212.setOrigin(0, 0);
		docks212.setDepth(298731);

		// docks214
		const docks214 = this.add.image(771.5, 530.5, "docks", "DefineSprite_214");
		docks214.setOrigin(0, 0);
		docks214.setDepth(383606);

		// docks216
		const docks216 = this.add.image(812.8, 272.4, "docks", "DefineSprite_216");
		docks216.setOrigin(0, 0);
		docks216.setDepth(160468);

		// docks218
		const docks218 = this.add.image(83.7, 253.8, "docks", "DefineSprite_218");
		docks218.setOrigin(0, 0);
		docks218.setDepth(161089);

		// docks220
		const docks220 = this.add.image(74.4, 295.4, "docks", "DefineSprite_220");
		docks220.setOrigin(0, 0);
		docks220.setDepth(193057);

		// docksHydrocatalog222
		const docksHydrocatalog222 = this.add.image(682.1, 535.9, "docks", "DefineSprite_222");
		docksHydrocatalog222.setOrigin(0, 0);
		docksHydrocatalog222.setDepth(331391);

		// docksHydrocatalogBtn
		const docksHydrocatalogBtn = this.add.image(691.6, 573.9, "docks", "Shape_229");
		docksHydrocatalogBtn.setOrigin(0, 0);
		docksHydrocatalogBtn.alpha = 0.001;
		docksHydrocatalogBtn.setDepth(331391);

		// docksHydrocatalogBtnUp
		const docksHydrocatalogBtnUp = this.add.image(706.4, 597.3, "docks", "DefineSprite_224");
		docksHydrocatalogBtnUp.setOrigin(0, 0);
		docksHydrocatalogBtnUp.setDepth(331391);

		// docksHydrocatalogBtnDownOver
		const docksHydrocatalogBtnDownOver = this.add.sprite(700.7, 593.8, "docks", "DefineSprite_228/DefineSprite_228_0001");
		docksHydrocatalogBtnDownOver.setOrigin(0, 0);
		docksHydrocatalogBtnDownOver.visible = false;
		docksHydrocatalogBtnDownOver.setDepth(331391);

		// docksDockCatBtn
		const docksDockCatBtn = this.add.zone(1440.25, 889.3, 125.3, 107.8);
		docksDockCatBtn.setDepth(950000);

		// docksDockCatBtnUp
		const docksDockCatBtnUp = this.add.image(1382.9, 841, "docks", "Shape_232");
		docksDockCatBtnUp.setOrigin(0, 0);
		docksDockCatBtnUp.setDepth(950000);

		// docksDockCatBtnDownOver
		const docksDockCatBtnDownOver = this.add.image(1377.6, 836.5, "docks", "Shape_233");
		docksDockCatBtnDownOver.setOrigin(0, 0);
		docksDockCatBtnDownOver.visible = false;
		docksDockCatBtnDownOver.setDepth(950000);

		// docksInterface236
		const docksInterface236 = this.add.image(239, -81, "docks", "Shape_236");
		docksInterface236.setOrigin(0, 0);
		docksInterface236.setDepth(900002);

		// docksBlock
		const docksBlock = this.add.image(0, 0, "docks", "DefineSprite_239");
		docksBlock.setOrigin(0, 0);
		docksBlock.visible = false;

		// docksBeach
		const docksBeach = this.add.image(247.512, 244.7257, "docks", "DefineSprite_241");
		docksBeach.setOrigin(0, 0);
		docksBeach.scaleX = 0.4373;
		docksBeach.scaleY = 0.3509;
		docksBeach.angle = -7.001;
		docksBeach.visible = false;

		// docksVillage
		const docksVillage = this.add.image(578.0012, 220.1, "docks", "DefineSprite_241");
		docksVillage.setOrigin(0, 0);
		docksVillage.scaleX = 0.4376;
		docksVillage.scaleY = 0.3509;
		docksVillage.visible = false;

		// docksTown
		const docksTown = this.add.image(1193.566, 239.7238, "docks", "DefineSprite_241");
		docksTown.setOrigin(0, 0);
		docksTown.scaleX = 1.0147;
		docksTown.scaleY = 0.3503;
		docksTown.angle = 9.7682;
		docksTown.visible = false;

		// docksHydro
		const docksHydro = this.add.image(84.9, 534.9, "docks", "DefineSprite_243");
		docksHydro.setOrigin(0, 0);
		docksHydro.visible = false;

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

		docksBoat.play("docks_boat_idle_play");
		// Creating animations ends here

		// docksWalkingTrigger
		const docksWalkingTrigger = this.physics.add.sprite(760, 480, "docks_walking_trigger");
		docksWalkingTrigger.alpha = 0.001;
		docksWalkingTrigger.alphaTopLeft = 0.001;
		docksWalkingTrigger.alphaTopRight = 0.001;
		docksWalkingTrigger.alphaBottomLeft = 0.001;
		docksWalkingTrigger.alphaBottomRight = 0.001;

		// docksBeachTrigger
		const docksBeachTrigger = this.add.image(354, 292, "docks-hit-triggers", "docksBeachTrigger");
		docksBeachTrigger.visible = false;

		// docksSkiVillageTrigger
		const docksSkiVillageTrigger = this.add.image(678, 280, "docks-hit-triggers", "docksSkiVillageTrigger");
		docksSkiVillageTrigger.visible = false;

		// docksTownTrigger
		const docksTownTrigger = this.add.image(1412, 338, "docks-hit-triggers", "docksTownTrigger");
		docksTownTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "docks_walking_trigger");

		// docksHydroGameTrigger
		const docksHydroGameTrigger = this.add.image(201, 657, "docks-hit-triggers", "docksHydroGameTrigger");
		docksHydroGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([docksWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([docksBeachTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH, 1130, 410);
		}]);

		this.triggers.push([docksSkiVillageTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 1330, 700);
		}]);

		this.triggers.push([docksTownTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN, 190, 640);
		}]);
		this.triggers.push([docksHydroGameTrigger, () => {
			onGamePromptTrigger(this, "docks_hydro_game_trigger", "Would you like to play\nHydro Hopper?", SCENE_GAME_HYDRO_HOPPER);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		docksBeachBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docksVillageBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docksTownBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docksBoatBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		docksTubesBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		docksHydrocatalogBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		docksDockCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, docksBoatBtn, "hydro_hint", 200, 524);

		docksHydrocatalogBtn.on("pointerover", () => {
			docksHydrocatalogBtnUp.visible = false;
			docksHydrocatalogBtnDownOver.visible = true;
			docksHydrocatalogBtnDownOver.play("docks_hydrocatalog_btn_down_over_animation_play");
		});

		docksHydrocatalogBtn.on("pointerout", () => {
			docksHydrocatalogBtnUp.visible = true;
			docksHydrocatalogBtnDownOver.visible = false;
			docksHydrocatalogBtnDownOver.stop();
		});

		docksDockCatBtn.on("pointerover", () => {
			docksDockCatBtnUp.visible = false;
			docksDockCatBtnDownOver.visible = true;
		});

		docksDockCatBtn.on("pointerout", () => {
			docksDockCatBtnUp.visible = true;
			docksDockCatBtnDownOver.visible = false;
		});

		docksTubesBtn.on("pointerover", () => {
			docksTubes.play("docks_tubes_animation_play");
		});

		docksDockCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DOCKS);
		});

		docksHydrocatalogBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DOCKS);
		});

		docksBoatBtn.on("pointerover", () => {
			docksBoat.play({ key: "docks_boat_boat_btn_over_play", startFrame: docksBoat.anims.currentFrame.index - 1 });
		});

		docksBoatBtn.on("pointerout", () => {
			docksBoat.play({ key: "docks_boat_idle_play", startFrame: docksBoat.anims.currentFrame.index - 1 });
		});
		docksBeachBtn.on("pointerup", () => {
			walkToPoint(this, 360, 290);
		});

		docksVillageBtn.on("pointerup", () => {
			walkToPoint(this, 680, 290);
		});

		docksTownBtn.on("pointerup", () => {
			walkToPoint(this, 1370, 330);
		});

		docksBoatBtn.on("pointerup", () => {
			walkToPoint(this, 220, 640);
		});
		// All interactive events end here

		this.audioManager.play(DOCKS_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
