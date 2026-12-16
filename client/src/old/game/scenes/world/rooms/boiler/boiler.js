import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_INTERFACE_NEWS_ARCHIVE, SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_CAVE, SCENE_ROOM_DANCE_CLUB } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class BoilerRoomScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BOILER_ROOM, "Boiler Room");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "boiler",
			paths: ["assets/world/rooms/boiler/boiler.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "boiler_walking_trigger",
			paths: ["assets/world/rooms/boiler/boiler_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "boiler_music",
			paths: ["assets/world/rooms/boiler/boiler_music.mp3"]
		});
	}

	createContent() {
		// boilerBackground
		const boilerBackground = this.add.image(-4.0002, -6.9993, "boiler", "DefineSprite_24");
		boilerBackground.setOrigin(0, 0);
		boilerBackground.scaleY = 0.9998;

		// boiler35
		const boiler35 = this.add.sprite(239.9, 126.9, "boiler", "DefineSprite_35/DefineSprite_35_0001");
		boiler35.setOrigin(0, 0);
		boiler35.setDepth(104130);

		// boilerCab3
		const boilerCab3 = this.add.sprite(735.1926, 479.3111, "boiler", "DefineSprite_44/DefineSprite_44_0001");
		boilerCab3.setOrigin(0, 0);
		boilerCab3.setDepth(228437);

		// boilerCab2
		const boilerCab2 = this.add.sprite(738.2926, 404.6111, "boiler", "DefineSprite_44/DefineSprite_44_0001");
		boilerCab2.setOrigin(0, 0);
		boilerCab2.setDepth(228437);

		// boilerCab1
		const boilerCab1 = this.add.sprite(740.9926, 329.8111, "boiler", "DefineSprite_44/DefineSprite_44_0001");
		boilerCab1.setOrigin(0, 0);
		boilerCab1.setDepth(228437);

		// boilerCab6
		const boilerCab6 = this.add.sprite(851.1926, 479.3111, "boiler", "DefineSprite_44/DefineSprite_44_0001");
		boilerCab6.setOrigin(0, 0);
		boilerCab6.setDepth(228437);

		// boilerCab5
		const boilerCab5 = this.add.sprite(854.2926, 404.6111, "boiler", "DefineSprite_44/DefineSprite_44_0001");
		boilerCab5.setOrigin(0, 0);
		boilerCab5.setDepth(228437);

		// boilerCab4
		const boilerCab4 = this.add.sprite(856.9926, 329.8111, "boiler", "DefineSprite_44/DefineSprite_44_0001");
		boilerCab4.setOrigin(0, 0);
		boilerCab4.setDepth(228437);

		// boilerDanceBtn
		const boilerDanceBtn = this.add.image(965.9, -1.1, "boiler", "Shape_46");
		boilerDanceBtn.setOrigin(0, 0);
		boilerDanceBtn.alpha = 0.001;

		// boilerCaveBtn
		const boilerCaveBtn = this.add.image(511.1789, 166.4673, "boiler", "Shape_57");
		boilerCaveBtn.setOrigin(0, 0);
		boilerCaveBtn.alpha = 0.001;
		boilerCaveBtn.setDepth(162295);

		// boilerCaveBtnStates
		const boilerCaveBtnStates = this.add.sprite(502, 165, "boiler", "boilerCaveBtnStates0001");
		boilerCaveBtnStates.setOrigin(0, 0);
		boilerCaveBtnStates.setDepth(162295);

		// boilerArchivesBtn
		const boilerArchivesBtn = this.add.zone(1427.5, 853.75, 96, 107.5);
		boilerArchivesBtn.setDepth(FOREGROUND_DEPTH);

		// boilerArchivesBtnUp
		const boilerArchivesBtnUp = this.add.image(1379.5, 810.2, "boiler", "Shape_59");
		boilerArchivesBtnUp.setOrigin(0, 0);
		boilerArchivesBtnUp.setDepth(FOREGROUND_DEPTH);

		// boilerArchivesBtnDownOver
		const boilerArchivesBtnDownOver = this.add.image(1379.5, 800, "boiler", "Shape_61");
		boilerArchivesBtnDownOver.setOrigin(0, 0);
		boilerArchivesBtnDownOver.visible = false;
		boilerArchivesBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// boilerArchivesBtnDownOverUp
		const boilerArchivesBtnDownOverUp = this.add.image(1383.5, 814.2, "boiler", "Shape_60");
		boilerArchivesBtnDownOverUp.setOrigin(0, 0);
		boilerArchivesBtnDownOverUp.setDepth(FOREGROUND_DEPTH);

		// boilerArchivesBtnDownOver2
		const boilerArchivesBtnDownOver2 = this.add.image(1395.8, 804, "boiler", "Shape_62");
		boilerArchivesBtnDownOver2.setOrigin(0, 0);
		boilerArchivesBtnDownOver2.visible = false;
		boilerArchivesBtnDownOver2.setDepth(FOREGROUND_DEPTH);

		// boilerWalkingTrigger
		const boilerWalkingTrigger = this.add.image(760, 459, "boiler_walking_trigger");
		boilerWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 459, "boiler_walking_trigger");

		// boilerDanceExit
		const boilerDanceExit = this.add.image(937.1208, 500.0895, "boiler", "DefineSprite_26");
		boilerDanceExit.setOrigin(0, 0);
		boilerDanceExit.scaleX = 1.0006;
		boilerDanceExit.scaleY = 0.4292;
		boilerDanceExit.alpha = 0.001;
		this.triggers.push([boilerDanceExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DANCE_CLUB, 980, 560);
		}]);

		// boilerCaveExit
		const boilerCaveExit = this.add.image(469.0124, 493.9597, "boiler", "DefineSprite_28");
		boilerCaveExit.setOrigin(0, 0);
		boilerCaveExit.alpha = 0.001;
		this.triggers.push([boilerCaveExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_CAVE, 328, 646);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boiler35Animation",
			"phaserAnimationKey": "boiler35AnimationPlay",
			"textureKey": "boiler",
			"framePrefix": "DefineSprite_35/DefineSprite_35_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerCab1Animation",
			"phaserAnimationKey": "boilerCab1AnimationPlay",
			"textureKey": "boiler",
			"framePrefix": "DefineSprite_44/DefineSprite_44_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerCab1Animation2",
			"phaserAnimationKey": "boilerCab1Animation2Play",
			"textureKey": "boiler",
			"framePrefix": "DefineSprite_44/DefineSprite_44_",
			"frames": [...Array.from({ length: 4 }, (_, i) => String(i + 6).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		boiler35.play("boiler35AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		boilerDanceBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		boilerCaveBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		boilerArchivesBtn.setInteractive({ useHandCursor: true });
		boilerCab1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(boilerCab1, "archives_hint", 807.2, 320.6);



		boilerArchivesBtn.on("pointerover", () => {
			boilerArchivesBtnUp.visible = false;
			boilerArchivesBtnDownOver.visible = true;
			boilerArchivesBtnDownOver2.visible = true;
		});

		boilerArchivesBtn.on("pointerout", () => {
			boilerArchivesBtnUp.visible = true;
			boilerArchivesBtnDownOver.visible = false;
			boilerArchivesBtnDownOver2.visible = false;
		});

		boilerCab1.on("pointerover", () => {
			boilerCab1.play("boilerCab1AnimationPlay");
		});

		boilerCab1.on("pointerout", () => {
			boilerCab1.play("boilerCab1Animation2Play");
		});

		boilerDanceBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1042, 560);
		});

		boilerCaveBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(600, 554);
		});

		boilerCab1.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(824, 604);
			this.sceneManager.launch(SCENE_INTERFACE_NEWS_ARCHIVE);
		});

		boilerArchivesBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NEWS_ARCHIVE);
		});
		boilerCaveBtn.on("pointerover", () => {
			boilerCaveBtnStates.setFrame("boilerCaveBtnStates0002");
		});

		boilerCaveBtn.on("pointerout", () => {
			boilerCaveBtnStates.setFrame("boilerCaveBtnStates0001");
		});
		// All interactive events end here

		playMusic(this, "boiler_music");

		super.createContent(780, 700);
	}
}
