import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_BEACH, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_NEST } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class PirateShipScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PIRATE_SHIP, "Migrator");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "ship",
			paths: ["assets/world/rooms/ship/ship.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "ship_walking_trigger",
			paths: ["assets/world/rooms/ship/ship_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "ship_music",
			paths: ["assets/world/rooms/ship/ship_music.mp3"]
		});
	}

	createContent() {
		// shipBackground
		const shipBackground = this.add.image(-9.6, -10, "ship", "DefineSprite_46");
		shipBackground.setOrigin(0, 0);

		// shipBackground44
		const shipBackground44 = this.add.image(143.5, 35.2, "ship", "Shape_30");
		shipBackground44.setOrigin(0, 0);
		shipBackground44.alpha = 0.001;

		// shipBackground44Up
		const shipBackground44Up = this.add.image(143.5, 35.2, "ship", "Shape_30");
		shipBackground44Up.setOrigin(0, 0);

		// shipBackground44DownOver
		const shipBackground44DownOver = this.add.sprite(140.7, 34.7, "ship", "DefineSprite_43/DefineSprite_43_0001");
		shipBackground44DownOver.setOrigin(0, 0);
		shipBackground44DownOver.visible = false;

		// ship60
		const ship60 = this.add.image(204.3, 185.5, "ship", "ship60Idle0001");
		ship60.setOrigin(0, 0);
		ship60.setDepth(144130);

		// ship602
		const ship602 = this.add.sprite(236.0748, 232.574, "ship", "ship602Idle0001");
		ship602.setOrigin(0, 0);
		ship602.setDepth(144130);

		// ship602Cover
		const ship602Cover = this.add.image(236.5, 232.7, "ship", "ship602CoverIdle0001");
		ship602Cover.setOrigin(0, 0);
		ship602Cover.setDepth(144130);

		// ship62
		const ship62 = this.add.image(1320.1, 326.9, "ship", "DefineSprite_62");
		ship62.setOrigin(0, 0);
		ship62.setDepth(191682);

		// ship64
		const ship64 = this.add.image(1329, 308.1, "ship", "DefineSprite_64");
		ship64.setOrigin(0, 0);
		ship64.setDepth(215665);

		// ship76
		const ship76 = this.add.image(-5.3, 407.8, "ship", "DefineSprite_76");
		ship76.setOrigin(0, 0);
		ship76.setDepth(362400);

		// ship78
		const ship78 = this.add.image(324.2, 331, "ship", "DefineSprite_78");
		ship78.setOrigin(0, 0);
		ship78.setDepth(214184);

		// ship81
		const ship81 = this.add.image(719.2, 70.8, "ship", "DefineSprite_81");
		ship81.setOrigin(0, 0);
		ship81.setDepth(238381);

		// shipShipholdBtn
		const shipShipholdBtn = this.add.image(464.1, 423.7, "ship", "Shape_96");
		shipShipholdBtn.setOrigin(0, 0);
		shipShipholdBtn.alpha = 0.001;
		shipShipholdBtn.setDepth(210256);

		// shipShipholdBtnDownOverUp
		const shipShipholdBtnDownOverUp = this.add.image(373.5, 359.8, "ship", "DefineSprite_83");
		shipShipholdBtnDownOverUp.setOrigin(0, 0);
		shipShipholdBtnDownOverUp.setDepth(210256);

		// shipShipholdBtnDownOverUp2
		const shipShipholdBtnDownOverUp2 = this.add.image(399.4, 386.8, "ship", "DefineSprite_85");
		shipShipholdBtnDownOverUp2.setOrigin(0, 0);
		shipShipholdBtnDownOverUp2.setDepth(210256);

		// shipShipholdBtnDownOverUp3
		const shipShipholdBtnDownOverUp3 = this.add.image(408.9, 385.2, "ship", "Shape_86");
		shipShipholdBtnDownOverUp3.setOrigin(0, 0);
		shipShipholdBtnDownOverUp3.setDepth(210256);

		// shipShipholdBtnDownOverUp4
		const shipShipholdBtnDownOverUp4 = this.add.image(398, 386.5, "ship", "Shape_87");
		shipShipholdBtnDownOverUp4.setOrigin(0, 0);
		shipShipholdBtnDownOverUp4.setDepth(210256);

		// shipShipholdBtnDownOverUp5
		const shipShipholdBtnDownOverUp5 = this.add.image(431.6, 399.3, "ship", "Shape_88");
		shipShipholdBtnDownOverUp5.setOrigin(0, 0);
		shipShipholdBtnDownOverUp5.setDepth(210256);

		// shipShipholdBtnUp
		const shipShipholdBtnUp = this.add.image(465, 418.3, "ship", "Shape_89");
		shipShipholdBtnUp.setOrigin(0, 0);
		shipShipholdBtnUp.setDepth(210256);

		// shipShipholdBtnDownOver
		const shipShipholdBtnDownOver = this.add.image(461, 423, "ship", "Shape_91");
		shipShipholdBtnDownOver.setOrigin(0, 0);
		shipShipholdBtnDownOver.visible = false;
		shipShipholdBtnDownOver.setDepth(210256);

		// shipShipholdBtnUp2
		const shipShipholdBtnUp2 = this.add.image(540, 446.9999, "ship", "Shape_90");
		shipShipholdBtnUp2.setOrigin(0, 0);
		shipShipholdBtnUp2.scaleY = 1.0007;
		shipShipholdBtnUp2.setDepth(210256);

		// shipShipholdBtnDownOver2
		const shipShipholdBtnDownOver2 = this.add.image(470.1, 369.6, "ship", "Shape_92");
		shipShipholdBtnDownOver2.setOrigin(0, 0);
		shipShipholdBtnDownOver2.visible = false;
		shipShipholdBtnDownOver2.setDepth(210256);

		// shipShipholdBtnDownOver3
		const shipShipholdBtnDownOver3 = this.add.image(494.4, 421.2, "ship", "Shape_93");
		shipShipholdBtnDownOver3.setOrigin(0, 0);
		shipShipholdBtnDownOver3.visible = false;
		shipShipholdBtnDownOver3.setDepth(210256);

		// shipShipholdBtnDownOver4
		const shipShipholdBtnDownOver4 = this.add.image(428.6, 507.1, "ship", "Shape_94");
		shipShipholdBtnDownOver4.setOrigin(0, 0);
		shipShipholdBtnDownOver4.visible = false;
		shipShipholdBtnDownOver4.setDepth(210256);

		// shipShipholdBtnDownOver5
		const shipShipholdBtnDownOver5 = this.add.image(527.1, 540.3, "ship", "Shape_95");
		shipShipholdBtnDownOver5.setOrigin(0, 0);
		shipShipholdBtnDownOver5.visible = false;
		shipShipholdBtnDownOver5.setDepth(210256);

		// shipLadderBtn
		const shipLadderBtn = this.add.image(699.9, -6.0146, "ship", "Shape_123");
		shipLadderBtn.setOrigin(0, 0);
		shipLadderBtn.scaleY = 1.0001;
		shipLadderBtn.alpha = 0.001;
		shipLadderBtn.setDepth(240380);

		// shipLadderBtnDownOverUp
		const shipLadderBtnDownOverUp = this.add.image(760.9, 130.4, "ship", "Shape_105");
		shipLadderBtnDownOverUp.setOrigin(0, 0);
		shipLadderBtnDownOverUp.scaleY = 1.0001;
		shipLadderBtnDownOverUp.setDepth(240380);

		// shipLadderBtnDownOver
		const shipLadderBtnDownOver = this.add.sprite(771.1, -80.2225, "ship", "DefineSprite_122/DefineSprite_122_0001");
		shipLadderBtnDownOver.setOrigin(0, 0);
		shipLadderBtnDownOver.scaleY = 1.0001;
		shipLadderBtnDownOver.visible = false;
		shipLadderBtnDownOver.setDepth(240380);

		// shipForeground
		const shipForeground = this.add.sprite(446.6, -92.2586, "ship", "DefineSprite_136/DefineSprite_136_0001");
		shipForeground.setOrigin(0, 0);
		shipForeground.scaleX = 0.9999;
		shipForeground.scaleY = 1.0001;
		shipForeground.setDepth(FOREGROUND_DEPTH);

		// shipWalkingTrigger
		const shipWalkingTrigger = this.add.image(760, 480, "ship_walking_trigger");
		shipWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "ship_walking_trigger");

		// shipBeachExit
		const shipBeachExit = this.add.image(831.1998, 677.9, "ship", "DefineSprite_127");
		shipBeachExit.setOrigin(0, 0);
		shipBeachExit.scaleY = 0.6019;
		shipBeachExit.alpha = 0.001;
		this.triggers.push([shipBeachExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BEACH, 712, 444);
		}]);

		// shipShipholdExit
		const shipShipholdExit = this.add.image(454, 426, "ship", "DefineSprite_129");
		shipShipholdExit.setOrigin(0, 0);
		shipShipholdExit.alpha = 0.001;
		this.triggers.push([shipShipholdExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SHIP_HOLD, 1220, 780);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipBackground44DownOverAnimation",
			"phaserAnimationKey": "shipBackground44DownOverAnimationPlay",
			"textureKey": "ship",
			"framePrefix": "DefineSprite_43/DefineSprite_43_",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ship602Idle",
			"phaserAnimationKey": "ship602IdlePlay",
			"textureKey": "ship",
			"framePrefix": "ship602Idle",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipLadderBtnDownOverAnimation",
			"phaserAnimationKey": "shipLadderBtnDownOverAnimationPlay",
			"textureKey": "ship",
			"framePrefix": "DefineSprite_122/DefineSprite_122_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipForegroundAnimation",
			"phaserAnimationKey": "shipForegroundAnimationPlay",
			"textureKey": "ship",
			"framePrefix": "DefineSprite_136/DefineSprite_136_",
			"frames": Array.from({ length: 2 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		ship602.play("ship602IdlePlay");
		shipForeground.play("shipForegroundAnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		shipBackground44.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipShipholdBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipLadderBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shipBackground44.on("pointerover", () => {
			shipBackground44Up.visible = false;
			shipBackground44DownOver.visible = true;
			shipBackground44DownOver.play("shipBackground44DownOverAnimationPlay");
		});

		shipBackground44.on("pointerout", () => {
			shipBackground44Up.visible = true;
			shipBackground44DownOver.visible = false;
			shipBackground44DownOver.stop();
		});

		shipShipholdBtn.on("pointerover", () => {
			shipShipholdBtnUp.visible = false;
			shipShipholdBtnUp2.visible = false;
			shipShipholdBtnDownOver.visible = true;
			shipShipholdBtnDownOver2.visible = true;
			shipShipholdBtnDownOver3.visible = true;
			shipShipholdBtnDownOver4.visible = true;
			shipShipholdBtnDownOver5.visible = true;
		});

		shipShipholdBtn.on("pointerout", () => {
			shipShipholdBtnUp.visible = true;
			shipShipholdBtnUp2.visible = true;
			shipShipholdBtnDownOver.visible = false;
			shipShipholdBtnDownOver2.visible = false;
			shipShipholdBtnDownOver3.visible = false;
			shipShipholdBtnDownOver4.visible = false;
			shipShipholdBtnDownOver5.visible = false;
		});

		shipLadderBtn.on("pointerover", () => {
			shipLadderBtnDownOver.visible = true;
			shipLadderBtnDownOver.play("shipLadderBtnDownOverAnimationPlay");
			shipForeground.stop();
			shipForeground.setFrame("DefineSprite_136/DefineSprite_136_0002");
		});

		shipLadderBtn.on("pointerout", () => {
			shipLadderBtnDownOver.visible = false;
			shipLadderBtnDownOver.stop();
			shipForeground.stop();
			shipForeground.setFrame("DefineSprite_136/DefineSprite_136_0001");
		});

		shipShipholdBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(600, 484);
		});

		shipLadderBtn.on("pointerup", () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SHIP_NEST, 786, 540);
		});
		// All interactive events end here

		playMusic(this, "ship_music");

		super.createContent(920, 460);
	}
}
