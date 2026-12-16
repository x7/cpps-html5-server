import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_DOCK, SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_SKI_VILLAGE, SCENE_ROOM_TOWN } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class DocksScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOCKS, "Dock");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dock",
			paths: ["assets/world/rooms/dock/dock.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dock_music",
			paths: ["assets/world/rooms/dock/dock_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dock_walking_trigger",
			paths: ["assets/world/rooms/dock/dock_walking_trigger.png"]
		});
	}

	createContent() {
		// dockBackground
		const dockBackground = this.add.image(-52.9, -2.1, "dock", "DefineSprite_44");
		dockBackground.setOrigin(0, 0);

		// dockBoat
		const dockBoat = this.add.sprite(82.9, 531.9, "dock", "DefineSprite_49/DefineSprite_49_0001");
		dockBoat.setOrigin(0, 0);
		dockBoat.setDepth(270175);

		// dockBoatBtn
		const dockBoatBtn = this.add.zone(225.9, 642.075, 286, 216.45);
		dockBoatBtn.setDepth(270175);

		// dockBoatBtnDownOverUp
		const dockBoatBtnDownOverUp = this.add.image(82.9, 533.85, "dock", "Shape_45");
		dockBoatBtnDownOverUp.setOrigin(0, 0);
		dockBoatBtnDownOverUp.setDepth(270175);

		// dockBoatBtnDownOver
		const dockBoatBtnDownOver = this.add.image(126.35, 611.45, "dock", "Shape_46");
		dockBoatBtnDownOver.setOrigin(0, 0);
		dockBoatBtnDownOver.visible = false;
		dockBoatBtnDownOver.setDepth(270175);

		// dock51
		const dock51 = this.add.image(115.7, 711.1, "dock", "DefineSprite_51");
		dock51.setOrigin(0, 0);
		dock51.setDepth(413080);

		// dock53
		const dock53 = this.add.image(418.4, 534.4, "dock", "DefineSprite_53");
		dock53.setOrigin(0, 0);
		dock53.setDepth(296219);

		// dock57
		const dock57 = this.add.image(182, 593.5, "dock", "DefineSprite_57");
		dock57.setOrigin(0, 0);
		dock57.setDepth(306243);

		// dock59
		const dock59 = this.add.image(374.1, 599.5, "dock", "DefineSprite_59");
		dock59.setOrigin(0, 0);
		dock59.setDepth(329216);

		// dock61
		const dock61 = this.add.image(314.3, 729, "dock", "DefineSprite_61");
		dock61.setOrigin(0, 0);
		dock61.setDepth(442179);

		// dock63
		const dock63 = this.add.image(551.4, 563, "dock", "DefineSprite_63");
		dock63.setOrigin(0, 0);
		dock63.setDepth(310284);

		// dock65
		const dock65 = this.add.image(251.9, 685.4, "dock", "DefineSprite_65");
		dock65.setOrigin(0, 0);
		dock65.setDepth(365136);

		// dock67
		const dock67 = this.add.image(329, 649, "dock", "DefineSprite_67");
		dock67.setOrigin(0, 0);
		dock67.setDepth(345175);

		// dock73
		const dock73 = this.add.sprite(526.9, 476.3, "dock", "DefineSprite_73/DefineSprite_73_0001");
		dock73.setOrigin(0, 0);
		dock73.setDepth(337315);

		// dock72
		const dock72 = this.add.image(568.3, 557, "dock", "Shape_71");
		dock72.setOrigin(0, 0);
		dock72.alpha = 0.001;
		dock72.setDepth(337315);

		// dock75
		const dock75 = this.add.image(657.4, 632.3, "dock", "DefineSprite_75");
		dock75.setOrigin(0, 0);
		dock75.setDepth(378389);

		// dockDockCatObjBtn
		const dockDockCatObjBtn = this.add.image(745.9883, 689.9029, "dock", "Shape_84");
		dockDockCatObjBtn.setOrigin(0, 0);
		dockDockCatObjBtn.scaleX = 0.9985;
		dockDockCatObjBtn.scaleY = 0.9985;
		dockDockCatObjBtn.angle = -1.2092;
		dockDockCatObjBtn.alpha = 0.001;
		dockDockCatObjBtn.setDepth(430379);

		// dockDockCatObjBtnUp
		const dockDockCatObjBtnUp = this.add.image(751.7783, 689.7807, "dock", "Shape_76");
		dockDockCatObjBtnUp.setOrigin(0, 0);
		dockDockCatObjBtnUp.scaleX = 0.9985;
		dockDockCatObjBtnUp.scaleY = 0.9985;
		dockDockCatObjBtnUp.angle = -1.2092;
		dockDockCatObjBtnUp.setDepth(430379);

		// dockDockCatObjBtnDownOver
		const dockDockCatObjBtnDownOver = this.add.sprite(751.7257, 687.285, "dock", "DefineSprite_83/DefineSprite_83_0001");
		dockDockCatObjBtnDownOver.setOrigin(0, 0);
		dockDockCatObjBtnDownOver.scaleX = 0.9985;
		dockDockCatObjBtnDownOver.scaleY = 0.9985;
		dockDockCatObjBtnDownOver.angle = -1.2092;
		dockDockCatObjBtnDownOver.visible = false;
		dockDockCatObjBtnDownOver.setDepth(430379);

		// dockDockCatObjBtnDownOverUp
		const dockDockCatObjBtnDownOverUp = this.add.image(769.2619, 685.3168, "dock", "Shape_77");
		dockDockCatObjBtnDownOverUp.setOrigin(0, 0);
		dockDockCatObjBtnDownOverUp.scaleX = 0.9985;
		dockDockCatObjBtnDownOverUp.scaleY = 0.9985;
		dockDockCatObjBtnDownOverUp.angle = -1.2092;
		dockDockCatObjBtnDownOverUp.setDepth(430379);

		// dockDockCatBtn
		const dockDockCatBtn = this.add.zone(1440.25, 889.3, 125.3, 107.8);
		dockDockCatBtn.setDepth(FOREGROUND_DEPTH);

		// dockDockCatBtnUp
		const dockDockCatBtnUp = this.add.image(1382.9, 841, "dock", "Shape_87");
		dockDockCatBtnUp.setOrigin(0, 0);
		dockDockCatBtnUp.setDepth(FOREGROUND_DEPTH);

		// dockDockCatBtnDownOver
		const dockDockCatBtnDownOver = this.add.image(1377.6, 836.5, "dock", "Shape_88");
		dockDockCatBtnDownOver.setOrigin(0, 0);
		dockDockCatBtnDownOver.visible = false;
		dockDockCatBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// dockWalkingTrigger
		const dockWalkingTrigger = this.add.image(759.6, 480, "dock_walking_trigger");
		dockWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 759.6, 480, "dock_walking_trigger");

		// dockBoatTrigger
		const dockBoatTrigger = this.add.image(78, 556, "dock", "DefineSprite_93");
		dockBoatTrigger.setOrigin(0, 0);
		dockBoatTrigger.alpha = 0.001;
		this.triggers.push([dockBoatTrigger, () => {
			onGameTrigger(this, "hydro");
		}]);

		// dockTownExit
		const dockTownExit = this.add.image(1204, 240, "dock", "DefineSprite_95");
		dockTownExit.setOrigin(0, 0);
		dockTownExit.alpha = 0.001;
		this.triggers.push([dockTownExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_TOWN, 368, 640);
		}]);

		// dockVillageExit
		const dockVillageExit = this.add.image(175.2, 122.9, "dock", "DefineSprite_97");
		dockVillageExit.setOrigin(0, 0);
		dockVillageExit.alpha = 0.001;
		this.triggers.push([dockVillageExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_VILLAGE, 1300, 760);
		}]);

		// dockBeachExit
		const dockBeachExit = this.add.image(-2, 344.5, "dock", "DefineSprite_99");
		dockBeachExit.setOrigin(0, 0);
		dockBeachExit.alpha = 0.001;
		this.triggers.push([dockBeachExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BEACH, 950, 430);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dockBoatAnimation",
			"phaserAnimationKey": "dockBoatAnimationPlay",
			"textureKey": "dock",
			"framePrefix": "DefineSprite_49/DefineSprite_49_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dockDockCatObjBtnDownOverAnimation",
			"phaserAnimationKey": "dockDockCatObjBtnDownOverAnimationPlay",
			"textureKey": "dock",
			"framePrefix": "DefineSprite_83/DefineSprite_83_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dock73Animation",
			"phaserAnimationKey": "dock73AnimationPlay",
			"textureKey": "dock",
			"framePrefix": "DefineSprite_73/DefineSprite_73_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		dockBoat.play("dockBoatAnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		dockBoatBtn.setInteractive({ useHandCursor: true });
		dock72.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dockDockCatObjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dockDockCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(dockBoatBtn, "hydro_hint", 225.9, 585.8);

		dockBoatBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(236, 648);
		});

		dockDockCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DOCK);
		});

		dockDockCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DOCK);
		});

		dock72.on("pointerover", () => {
			dock73.play("dock73AnimationPlay");
		});

		dockBoatBtn.on("pointerover", () => {
			dockBoatBtnDownOver.visible = true;
		});

		dockBoatBtn.on("pointerout", () => {
			dockBoatBtnDownOver.visible = false;
		});

		dockDockCatObjBtn.on("pointerover", () => {
			dockDockCatObjBtnUp.visible = false;
			dockDockCatObjBtnDownOver.visible = true;
			dockDockCatObjBtnDownOver.play("dockDockCatObjBtnDownOverAnimationPlay");
		});

		dockDockCatObjBtn.on("pointerout", () => {
			dockDockCatObjBtnUp.visible = true;
			dockDockCatObjBtnDownOver.visible = false;
			dockDockCatObjBtnDownOver.stop();
		});

		dockDockCatBtn.on("pointerover", () => {
			dockDockCatBtnUp.visible = false;
			dockDockCatBtnDownOver.visible = true;
		});

		dockDockCatBtn.on("pointerout", () => {
			dockDockCatBtnUp.visible = true;
			dockDockCatBtnDownOver.visible = false;
		});
		// All interactive events end here

		playMusic(this, "dock_music");

		super.createContent(800, 400);
	}
}
