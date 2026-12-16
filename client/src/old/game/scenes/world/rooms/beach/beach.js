import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_LIGHT_HOUSE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SKI_VILLAGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class BeachScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BEACH, "Beach");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "beach",
			paths: ["assets/world/rooms/beach/beach.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "beach_music",
			paths: ["assets/world/rooms/beach/beach_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "beach_walking_trigger",
			paths: ["assets/world/rooms/beach/beach_walking_trigger.png"]
		});
	}

	createContent() {
		// beachBackground
		const beachBackground = this.add.image(-44.2, -15.3, "beach", "beachBackgroundIdle0001");
		beachBackground.setOrigin(0, 0);

		// beachBackground2
		const beachBackground2 = this.add.image(93.1, -8, "beach", "beachBackground2Idle0001");
		beachBackground2.setOrigin(0, 0);

		// beachBackground2Cover
		const beachBackground2Cover = this.add.image(234.3, -15.3, "beach", "beachBackground2CoverIdle0001");
		beachBackground2Cover.setOrigin(0, 0);

		// beachBackground3
		const beachBackground3 = this.add.sprite(559.4, 144.8, "beach", "beachBackground3Idle0001");
		beachBackground3.setOrigin(0, 0);

		// beachBackground3Cover
		const beachBackground3Cover = this.add.image(498.4, 254.7, "beach", "beachBackground3CoverIdle0001");
		beachBackground3Cover.setOrigin(0, 0);

		// beachLightBtn
		const beachLightBtn = this.add.image(387.7, 215.8, "beach", "Shape_60");
		beachLightBtn.setOrigin(0, 0);
		beachLightBtn.alpha = 0.001;

		// beachLightBtnUp
		const beachLightBtnUp = this.add.image(407.2, 232.5, "beach", "Shape_58");
		beachLightBtnUp.setOrigin(0, 0);

		// beachLightBtnDownOver
		const beachLightBtnDownOver = this.add.image(405, 233, "beach", "Shape_59");
		beachLightBtnDownOver.setOrigin(0, 0);
		beachLightBtnDownOver.visible = false;

		// beach68
		const beach68 = this.add.image(193.9, 298.8, "beach", "DefineShape_68");
		beach68.setOrigin(0, 0);
		beach68.setDepth(149096);

		// beach71
		const beach71 = this.add.image(231, 333.2, "beach", "DefineSprite_71");
		beach71.setOrigin(0, 0);
		beach71.setDepth(219152);

		// beach73
		const beach73 = this.add.image(154.2, 356.5, "beach", "DefineSprite_73");
		beach73.setOrigin(0, 0);
		beach73.setDepth(246097);

		// beach75
		const beach75 = this.add.image(185.5, 405.5, "beach", "DefineSprite_75");
		beach75.setOrigin(0, 0);
		beach75.setDepth(228132);

		// beach80
		const beach80 = this.add.image(1214.8, 293.6, "beach", "DefineSprite_80");
		beach80.setOrigin(0, 0);
		beach80.setDepth(231686);

		// beach81
		const beach81 = this.add.image(904.2, 524.4, "beach", "DefineShape_81");
		beach81.setOrigin(0, 0);
		beach81.setDepth(287509);

		// beach83
		const beach83 = this.add.image(896.6, 449.7, "beach", "DefineSprite_83");
		beach83.setOrigin(0, 0);
		beach83.setDepth(264479);

		// beach85
		const beach85 = this.add.image(894, 455.8, "beach", "DefineSprite_85");
		beach85.setOrigin(0, 0);
		beach85.setDepth(272471);

		// beach87
		const beach87 = this.add.image(987.4, 443.1, "beach", "DefineSprite_87");
		beach87.setOrigin(0, 0);
		beach87.setDepth(252527);

		// beach89
		const beach89 = this.add.image(985, 455.8, "beach", "DefineSprite_89");
		beach89.setOrigin(0, 0);
		beach89.setDepth(262525);

		// beachCash
		const beachCash = this.add.sprite(1048.5, 491.1, "beach", "DefineSprite_126/DefineSprite_126_0001");
		beachCash.setOrigin(0, 0);
		beachCash.setDepth(308537);

		// beachBucketBtn
		const beachBucketBtn = this.add.image(1058, 566, "beach", "Shape_119");
		beachBucketBtn.setOrigin(0, 0);
		beachBucketBtn.scaleX = 1.0156;
		beachBucketBtn.alpha = 0.001;
		beachBucketBtn.setDepth(283529);

		// beachWalkingTrigger
		const beachWalkingTrigger = this.add.image(760, 480, "beach_walking_trigger");
		beachWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "beach_walking_trigger");

		// beachVillageExit
		const beachVillageExit = this.add.image(796.5, 236.8806, "beach", "DefineSprite_129");
		beachVillageExit.setOrigin(0, 0);
		beachVillageExit.alpha = 0.001;
		this.triggers.push([beachVillageExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_VILLAGE, 450, 750);
		}]);

		// beachDockExit
		const beachDockExit = this.add.image(1089.6, 388.4721, "beach", "DefineSprite_131");
		beachDockExit.setOrigin(0, 0);
		beachDockExit.alpha = 0.001;
		this.triggers.push([beachDockExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOCKS, 240, 420);
		}]);

		// beachLightExit
		const beachLightExit = this.add.image(405.4, 369.7694, "beach", "DefineSprite_133");
		beachLightExit.setOrigin(0, 0);
		beachLightExit.alpha = 0.001;
		this.triggers.push([beachLightExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_LIGHT_HOUSE, 640, 620);
		}]);

		// beachShipExit
		const beachShipExit = this.add.image(585.9, 277.8822, "beach", "DefineSprite_135");
		beachShipExit.setOrigin(0, 0);
		beachShipExit.alpha = 0.001;
		this.triggers.push([beachShipExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PIRATE_SHIP, 880, 600);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beachBackground3Idle",
			"phaserAnimationKey": "beachBackground3IdlePlay",
			"textureKey": "beach",
			"framePrefix": "beachBackground3Idle",
			"frames": Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beachCashAnimation",
			"phaserAnimationKey": "beachCashAnimationPlay",
			"textureKey": "beach",
			"framePrefix": "DefineSprite_126/DefineSprite_126_",
			"frames": Array.from({ length: 346 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		this.tweens.add({ targets: beachBackground2, y: [-8, -8.1, -8.2, -8.2, -8.3, -8.4, -8.5, -8.5, -8.6, -8.7, -8.8, -8.8, -8.9, -9, -9.1, -9.2, -9.2, -9.3, -9.4, -9.5, -9.5, -9.6, -9.7, -9.8, -9.8, -9.9, -10, -10.1, -10.2, -10.2, -10.3, -10.4, -10.5, -10.5, -10.6, -10.7, -10.8, -10.8, -10.9, -11, -11, -11, -11, -11, -11, -11, -11, -11, -11, -11, -10.9, -10.8, -10.8, -10.7, -10.6, -10.5, -10.5, -10.4, -10.3, -10.2, -10.2, -10.1, -10, -9.9, -9.9, -9.8, -9.7, -9.6, -9.6, -9.5, -9.4, -9.3, -9.3, -9.2, -9.1, -9, -9, -8.9, -8.8, -8.7, -8.7, -8.6, -8.5, -8.4, -8.4, -8.3, -8.2, -8.1, -8.1, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8], duration: 4167, repeat: -1, interpolation: "linear" });
		beachBackground3.play("beachBackground3IdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		beachLightBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beachBucketBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		beachLightBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(480, 400);
		});

		beachLightBtn.on("pointerover", () => {
			beachLightBtnUp.visible = false;
			beachLightBtnDownOver.visible = true;
		});

		beachLightBtn.on("pointerout", () => {
			beachLightBtnUp.visible = true;
			beachLightBtnDownOver.visible = false;
		});

		beachBucketBtn.on("pointerover", () => {
			const cashStops = [1, 70, 137, 210, 269];
			const frame = beachCash.anims.currentFrame?.index ?? 1;
			if(beachCash.anims.isPlaying || !cashStops.includes(frame)) {
				return;
			}

			const nextStop = cashStops[(cashStops.indexOf(frame) + 1) % cashStops.length];
			beachCash.play({ key: "beachCashAnimationPlay", startFrame: frame });
			beachCash.anims.stopOnFrame(beachCash.anims.currentAnim.frames[nextStop - 1]);
		});
		// All interactive events end here

		playMusic(this, "beach_music");

		super.createContent(840, 680);
	}
}
