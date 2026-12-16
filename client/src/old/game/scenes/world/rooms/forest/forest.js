import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_COVE, SCENE_ROOM_FOREST, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_PLAZA } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class ForestScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_FOREST, "Forest");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "forest",
			paths: ["assets/world/rooms/forest/forest.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "forest_music",
			paths: ["assets/world/rooms/forest/forest_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "forest_walking_trigger",
			paths: ["assets/world/rooms/forest/forest_walking_trigger.png"]
		});
	}

	createContent() {
		// forestBackground
		const forestBackground = this.add.image(-25.6, -16.1, "forest", "DefineSprite_26");
		forestBackground.setOrigin(0, 0);

		// forest29
		const forest29 = this.add.image(1128.4, 298.8, "forest", "DefineSprite_29");
		forest29.setOrigin(0, 0);
		forest29.setDepth(275663);

		// forest31
		const forest31 = this.add.image(1350.9, 725.7, "forest", "DefineSprite_31");
		forest31.setOrigin(0, 0);
		forest31.setDepth(416719);

		// forest33
		const forest33 = this.add.image(-19.6, 265.2, "forest", "DefineSprite_33");
		forest33.setOrigin(0, 0);
		forest33.setDepth(243035);

		// forest35
		const forest35 = this.add.image(400.6, 374.6, "forest", "DefineSprite_35");
		forest35.setOrigin(0, 0);
		forest35.setDepth(272390);

		// forest37
		const forest37 = this.add.image(1354.3498, 598.5005, "forest", "DefineSprite_37");
		forest37.setOrigin(0, 0);
		forest37.scaleX = -1.0112;
		forest37.scaleY = 1.0108;
		forest37.setDepth(337658);

		// forestRock
		const forestRock = this.add.sprite(25.5, 488.1, "forest", "DefineSprite_44/DefineSprite_44_0001");
		forestRock.setOrigin(0, 0);
		forestRock.setDepth(335121);

		// forestTrash1Btn
		const forestTrash1Btn = this.add.image(213.5248, 530.7282, "forest", "Shape_42");
		forestTrash1Btn.setOrigin(0, 0);
		forestTrash1Btn.scaleX = 1.2539;
		forestTrash1Btn.scaleY = 3.6363;
		forestTrash1Btn.angle = 17.8017;
		forestTrash1Btn.alpha = 0.001;
		forestTrash1Btn.setDepth(335121);

		// forestTrash2Btn
		const forestTrash2Btn = this.add.image(54.8234, 488.1381, "forest", "Shape_42");
		forestTrash2Btn.setOrigin(0, 0);
		forestTrash2Btn.scaleX = 0.9127;
		forestTrash2Btn.scaleY = 4.6844;
		forestTrash2Btn.angle = 17.8022;
		forestTrash2Btn.alpha = 0.001;
		forestTrash2Btn.setDepth(335121);

		// forestForeground
		const forestForeground = this.add.image(-5.6, 466.4, "forest", "DefineSprite_47");
		forestForeground.setOrigin(0, 0);
		forestForeground.setDepth(FOREGROUND_DEPTH);

		// forestWalkingTrigger
		const forestWalkingTrigger = this.add.image(760, 480, "forest_walking_trigger");
		forestWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "forest_walking_trigger");

		// forestPlazaExit
		const forestPlazaExit = this.add.image(-37.7989, 238.75, "forest", "DefineSprite_49");
		forestPlazaExit.setOrigin(0, 0);
		forestPlazaExit.scaleX = 0.8478;
		forestPlazaExit.scaleY = 0.7649;
		forestPlazaExit.alpha = 0.001;
		this.triggers.push([forestPlazaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PLAZA, 1240, 660);
		}]);

		// forestCoveExit
		const forestCoveExit = this.add.image(1105.6, 784.5, "forest", "DefineSprite_51");
		forestCoveExit.setOrigin(0, 0);
		forestCoveExit.alpha = 0.001;
		this.triggers.push([forestCoveExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_COVE, 520, 416);
		}]);

		// forestShackExit
		const forestShackExit = this.add.image(1220.8557, 38.8656, "forest", "DefineSprite_49");
		forestShackExit.setOrigin(0, 0);
		forestShackExit.scaleX = 1.0882;
		forestShackExit.scaleY = 1.0417;
		forestShackExit.angle = 43.3169;
		forestShackExit.alpha = 0.001;
		this.triggers.push([forestShackExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_MINE_SHACK, 500, 800);
		}]);

		// forestWhatExit
		const forestWhatExit = this.add.image(93.827, 585.0573, "forest", "DefineSprite_49");
		forestWhatExit.setOrigin(0, 0);
		forestWhatExit.scaleX = 0.8626;
		forestWhatExit.scaleY = 1.0029;
		forestWhatExit.alpha = 0.001;
		this.triggers.push([forestWhatExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_HIDDEN_LAKE, 440, 320);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forestRockAnimation",
			"phaserAnimationKey": "forestRockAnimationPlay",
			"textureKey": "forest",
			"framePrefix": "DefineSprite_44/DefineSprite_44_",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forestRockBackAnimation",
			"phaserAnimationKey": "forestRockBackAnimationPlay",
			"textureKey": "forest",
			"framePrefix": "DefineSprite_44/DefineSprite_44_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});
		// Creating animations ends here

		// Setting all interactives sprites starts here
		forestTrash1Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		forestTrash1Btn.on("pointerover", () => {
			forestTrash1Btn.disableInteractive();
			forestRock.play("forestRockAnimationPlay");
		});

		const rollRockBack = () => {
			forestTrash2Btn.disableInteractive();
			forestRock.disableInteractive();
			forestRock.play("forestRockBackAnimationPlay");
		};

		forestTrash2Btn.on("pointerover", rollRockBack);
		forestRock.on("pointerover", rollRockBack);

		forestRock.on("animationcomplete-forestRockAnimationPlay", () => {
			forestTrash2Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
			forestRock.setInteractive({ pixelPerfect: true, useHandCursor: true });
		});

		forestRock.on("animationcomplete-forestRockBackAnimationPlay", () => {
			forestTrash1Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		});
		// All interactive events end here

		playMusic(this, "forest_music");

		super.createContent(760, 430);
	}
}
