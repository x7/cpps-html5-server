import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_NEST } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class ShipNestScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_NEST, "Crow's Nest");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shipnest",
			paths: ["assets/world/rooms/shipnest/shipnest.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "shipnest_walking_trigger",
			paths: ["assets/world/rooms/shipnest/shipnest_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "shipnest_music",
			paths: ["assets/world/rooms/shipnest/shipnest_music.mp3"]
		});
	}

	createContent() {
		// shipnestBackground
		const shipnestBackground = this.add.image(-10, -8, "shipnest", "DefineSprite_17");
		shipnestBackground.setOrigin(0, 0);

		// shipnestPowderbarrel
		const shipnestPowderbarrel = this.add.sprite(903.3, 312.1, "shipnest", "DefineSprite_23/DefineSprite_23_0001");
		shipnestPowderbarrel.setOrigin(0, 0);
		shipnestPowderbarrel.setDepth(222451);

		// shipnest25
		const shipnest25 = this.add.image(984.8, 381.7, "shipnest", "DefineSprite_25");
		shipnest25.setOrigin(0, 0);
		shipnest25.setDepth(190492);

		// shipnest27
		const shipnest27 = this.add.image(333.1, 587.5, "shipnest", "DefineSprite_27");
		shipnest27.setOrigin(0, 0);
		shipnest27.setDepth(316166);

		// shipnest67
		const shipnest67 = this.add.sprite(-30.8, 33.2, "shipnest", "shipnest67Idle0001");
		shipnest67.setOrigin(0, 0);
		shipnest67.setDepth(242273);

		// shipnest673
		const shipnest673 = this.add.sprite(280.8, 389.9, "shipnest", "shipnest673Idle0001");
		shipnest673.setOrigin(0, 0);
		shipnest673.setDepth(242273);

		// shipnest674
		const shipnest674 = this.add.sprite(208.6593, 258.182, "shipnest", "shipnest674Idle0001");
		shipnest674.setOrigin(0, 0);
		shipnest674.setDepth(242273);

		// shipnest675
		const shipnest675 = this.add.sprite(458.6184, 317.0162, "shipnest", "shipnest675Idle0001");
		shipnest675.setOrigin(0, 0);
		shipnest675.setDepth(242273);

		// shipnest55
		const shipnest55 = this.add.image(268.9, 295.4, "shipnest", "Shape_54");
		shipnest55.setOrigin(0, 0);
		shipnest55.alpha = 0.001;
		shipnest55.setDepth(242273);

		// shipnest83
		const shipnest83 = this.add.image(440.1023, 50.0643, "shipnest", "Shape_68");
		shipnest83.setOrigin(0, 0);
		shipnest83.alpha = 0.001;
		shipnest83.setDepth(261370);

		// shipnest83DownOver
		const shipnest83DownOver = this.add.sprite(432.9024, 49.9043, "shipnest", "DefineSprite_82/DefineSprite_82_0001");
		shipnest83DownOver.setOrigin(0, 0);
		shipnest83DownOver.visible = false;
		shipnest83DownOver.setDepth(261370);

		// shipnest83Up
		const shipnest83Up = this.add.image(440.1023, 50.0643, "shipnest", "Shape_68");
		shipnest83Up.setOrigin(0, 0);
		shipnest83Up.setDepth(261370);

		// shipnest8584
		const shipnest8584 = this.add.image(736, 13.1, "shipnest", "Shape_84");
		shipnest8584.setOrigin(0, 0);
		shipnest8584.setDepth(261370);

		// shipnestForeground
		const shipnestForeground = this.add.image(234.1, 493, "shipnest", "DefineSprite_88");
		shipnestForeground.setOrigin(0, 0);
		shipnestForeground.setDepth(FOREGROUND_DEPTH);

		// shipnestWalkingTrigger
		const shipnestWalkingTrigger = this.add.image(760, 480, "shipnest_walking_trigger");
		shipnestWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "shipnest_walking_trigger");

		// shipnestShipExit
		const shipnestShipExit = this.add.image(890.7, 651.3822, "shipnest", "DefineSprite_90");
		shipnestShipExit.setOrigin(0, 0);
		shipnestShipExit.alpha = 0.001;
		this.triggers.push([shipnestShipExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PIRATE_SHIP, 830, 496);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest67Idle",
			"phaserAnimationKey": "shipnest67IdlePlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest67Idle",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest67Oldshipnest55Over",
			"phaserAnimationKey": "shipnest67Oldshipnest55OverPlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest67Oldshipnest55Over",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest673Idle",
			"phaserAnimationKey": "shipnest673IdlePlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest673Idle",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest673Oldshipnest55Over",
			"phaserAnimationKey": "shipnest673Oldshipnest55OverPlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest673Oldshipnest55Over",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest674Idle",
			"phaserAnimationKey": "shipnest674IdlePlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest674Idle",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest674Oldshipnest55Over",
			"phaserAnimationKey": "shipnest674Oldshipnest55OverPlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest674Oldshipnest55Over",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest675Idle",
			"phaserAnimationKey": "shipnest675IdlePlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest675Idle",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest675Oldshipnest55Over",
			"phaserAnimationKey": "shipnest675Oldshipnest55OverPlay",
			"textureKey": "shipnest",
			"framePrefix": "shipnest675Oldshipnest55Over",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest83DownOverAnimation",
			"phaserAnimationKey": "shipnest83DownOverAnimationPlay",
			"textureKey": "shipnest",
			"framePrefix": "DefineSprite_82/DefineSprite_82_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		shipnest55.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipnest83.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shipnest83.on("pointerover", () => {
			shipnest83Up.visible = false;
			shipnest83DownOver.visible = true;
			shipnest83DownOver.play("shipnest83DownOverAnimationPlay");
		});

		shipnest83.on("pointerout", () => {
			shipnest83Up.visible = true;
			shipnest83DownOver.visible = false;
			shipnest83DownOver.stop();
		});

		shipnest55.on("pointerover", () => {
			shipnest67.chain();
			shipnest67.play("shipnest67Oldshipnest55OverPlay");
			shipnest67.chain({ key: "shipnest67IdlePlay", startFrame: 0 });
			shipnest673.chain();
			shipnest673.play("shipnest673Oldshipnest55OverPlay");
			shipnest673.chain({ key: "shipnest673IdlePlay", startFrame: 0 });
			shipnest674.chain();
			shipnest674.play("shipnest674Oldshipnest55OverPlay");
			shipnest674.chain({ key: "shipnest674IdlePlay", startFrame: 0 });
			shipnest675.chain();
			shipnest675.play("shipnest675Oldshipnest55OverPlay");
			shipnest675.chain({ key: "shipnest675IdlePlay", startFrame: 0 });
		});
		// All interactive events end here

		playMusic(this, "shipnest_music");

		super.createContent(786, 540);
	}
}
