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

		// docksBoat
		const docksBoat = this.add.sprite(24.2, 528.9, "docks", "docks_boat_idle_0001");
		docksBoat.setOrigin(0, 0);

		// docksBoatBtn
		const docksBoatBtn = this.add.image(22.4, 530.1, "docks", "Shape_194");
		docksBoatBtn.setOrigin(0, 0);
		docksBoatBtn.alpha = 0.001;

		// docksDock197
		const docksDock197 = this.add.image(-54.7, 366.2, "docks", "DefineSprite_197");
		docksDock197.setOrigin(0, 0);

		// docks200
		const docks200 = this.add.image(436.1, 436.8, "docks", "DefineSprite_200");
		docks200.setOrigin(0, 0);

		// docks202
		const docks202 = this.add.image(501.8, 565.6, "docks", "DefineSprite_202");
		docks202.setOrigin(0, 0);

		// docksTubes
		const docksTubes = this.add.sprite(389.3, 553.5, "docks", "DefineSprite_208/DefineSprite_208_0001");
		docksTubes.setOrigin(0, 0);

		// docksTubesBtn
		const docksTubesBtn = this.add.image(435.1, 628.4, "docks", "Shape_206");
		docksTubesBtn.setOrigin(0, 0);
		docksTubesBtn.alpha = 0.001;

		// docks210
		const docks210 = this.add.image(249.6, 744.6, "docks", "DefineSprite_210");
		docks210.setOrigin(0, 0);

		// docks212
		const docks212 = this.add.image(1272.9, 384.3, "docks", "DefineSprite_212");
		docks212.setOrigin(0, 0);

		// docks214
		const docks214 = this.add.image(771.5, 530.5, "docks", "DefineSprite_214");
		docks214.setOrigin(0, 0);

		// docks216
		const docks216 = this.add.image(812.8, 272.4, "docks", "DefineSprite_216");
		docks216.setOrigin(0, 0);

		// docks218
		const docks218 = this.add.image(83.7, 253.8, "docks", "DefineSprite_218");
		docks218.setOrigin(0, 0);

		// docks220
		const docks220 = this.add.image(74.4, 295.4, "docks", "DefineSprite_220");
		docks220.setOrigin(0, 0);

		// docksHydrocatalog222
		const docksHydrocatalog222 = this.add.image(682.1, 535.9, "docks", "DefineSprite_222");
		docksHydrocatalog222.setOrigin(0, 0);

		// docksHydrocatalogBtn
		const docksHydrocatalogBtn = this.add.image(691.6, 573.9, "docks", "Shape_229");
		docksHydrocatalogBtn.setOrigin(0, 0);
		docksHydrocatalogBtn.alpha = 0.001;

		// docksHydrocatalogBtnUp
		const docksHydrocatalogBtnUp = this.add.image(706.4, 597.3, "docks", "DefineSprite_224");
		docksHydrocatalogBtnUp.setOrigin(0, 0);

		// docksHydrocatalogBtnDownOver
		const docksHydrocatalogBtnDownOver = this.add.sprite(700.7, 593.8, "docks", "DefineSprite_228/DefineSprite_228_0001");
		docksHydrocatalogBtnDownOver.setOrigin(0, 0);
		docksHydrocatalogBtnDownOver.visible = false;

		// docksDockCatBtn
		const docksDockCatBtn = this.add.zone(1440.25, 889.3, 125.3, 107.8);

		// docksDockCatBtnUp
		const docksDockCatBtnUp = this.add.image(1382.9, 841, "docks", "Shape_232");
		docksDockCatBtnUp.setOrigin(0, 0);

		// docksDockCatBtnDownOver
		const docksDockCatBtnDownOver = this.add.image(1377.6, 836.5, "docks", "Shape_233");
		docksDockCatBtnDownOver.setOrigin(0, 0);
		docksDockCatBtnDownOver.visible = false;

		// docksInterface236
		const docksInterface236 = this.add.image(239, -81, "docks", "Shape_236");
		docksInterface236.setOrigin(0, 0);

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
		const docksBeachTrigger = this.createTriggerArea([[419, 241.3, 436.6, 251.8, 443.1, 257.9, 448, 264.6, 451.4, 272, 453.2, 279.9, 453.4, 288, 451.9, 295.9, 448.7, 303.6, 443.9, 311.1, 429.3, 325.6, 409.8, 337.8, 387.2, 346.5, 374.6, 349.5, 347.9, 352.8, 322.7, 352, 299.8, 346.9, 279.5, 337.9, 264.9, 326.2, 260, 319.5, 256.6, 312.2, 254.8, 304.3, 254.6, 296.1, 256.1, 288.2, 259.3, 280.5, 270.6, 265.6, 288.1, 252, 298.3, 246.3, 320.9, 237.6, 333.4, 234.6, 360.1, 231.4, 385.3, 232.2, 397.1, 234.1]]);

		// docksSkiVillageTrigger
		const docksSkiVillageTrigger = this.createTriggerArea([[748.7, 237.6, 757.7, 243.7, 770.7, 257, 774.7, 264.3, 777.2, 272, 778, 280.1, 777.2, 288.2, 774.7, 295.8, 770.7, 303.1, 765, 310, 748.7, 322.5, 727.9, 332.3, 716.4, 335.7, 691.5, 339.6, 664.5, 339.6, 639.7, 335.7, 617.5, 327.9, 598.4, 316.4, 585.3, 303.1, 581.3, 295.8, 578.8, 288.2, 578, 280.1, 578.8, 272, 581.3, 264.3, 585.3, 257, 598.4, 243.7, 617.5, 232.2, 628.2, 227.8, 651.8, 222, 664.5, 220.6, 691.5, 220.6, 716.4, 224.4, 738.7, 232.2]]);

		// docksTownTrigger
		const docksTownTrigger = this.createTriggerArea([[1580.8, 324.1, 1600.2, 333.6, 1615.8, 342.8, 1627.6, 351.9, 1635.6, 360.6, 1639.9, 369.2, 1640.4, 377.4, 1637.2, 385.1, 1630.3, 391.6, 1619.8, 397.2, 1605.6, 401.7, 1587.8, 405.2, 1542.4, 409, 1490.3, 407.9, 1432.6, 402, 1371.1, 391.4, 1342.1, 384.9, 1289.3, 369.9, 1243.3, 352, 1223.9, 342.5, 1208.2, 333.3, 1196.3, 324.3, 1188.2, 315.5, 1183.9, 307, 1183.4, 298.8, 1186.6, 291.1, 1193.5, 284.5, 1204.1, 278.9, 1218.3, 274.4, 1236.2, 270.9, 1281.7, 267.2, 1333.7, 268.2, 1391.2, 274.2, 1452.8, 284.8, 1481.9, 291.3, 1534.8, 306.3]]);

		this.collisionMap = this.createCollisionMap(this, 760, 480, "docks_walking_trigger");

		// docksHydroGameTrigger
		const docksHydroGameTrigger = this.createTriggerArea([[222, 548.6, 228.6, 541.5, 235.2, 537.1, 241.4, 535.2, 248.4, 535.1, 256, 536.9, 273.2, 545.8, 287.3, 556.9, 299.3, 569, 308, 581, 313.7, 593, 316.1, 604.8, 315.5, 616.6, 311.6, 628.3, 306.6, 637, 291, 654.7, 267.8, 672.7, 84.9, 778.1, 84.9, 753.7]]);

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
			onGameTrigger(this, "docks_hydro_game_trigger");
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
		// All interactive events end here

		this.audioManager.play(DOCKS_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
