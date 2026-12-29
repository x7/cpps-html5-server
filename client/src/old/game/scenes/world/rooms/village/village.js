import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_EPF_RECRUITMENT, SCENE_ROOM_EVERYDAY_PHONING_FACILITY, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_LODGE, SCENE_ROOM_SKI_VILLAGE, SCENE_CLOSEUP_TOUR_GUIDE } from '../../../sceneNames.js';
import { ClientPenguin } from '../../../../penguin/clientPenguin.js';
import { openTourBooth } from '../../../../../../shared/game/penguin/tourGuide.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class SkiVillageScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_VILLAGE, "Ski Village");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "village",
			paths: ["assets/world/rooms/village/village.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "village_walking_trigger",
			paths: ["assets/world/rooms/village/village_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "village_music",
			paths: ["assets/world/rooms/village/village_music.mp3"]
		});
	}

	createContent() {
		// villageBackground
		const villageBackground = this.add.image(-26.1016, -12.0011, "village", "villageBackgroundIdle0001");
		villageBackground.setOrigin(0, 0);

		// villageBackground2
		const villageBackground2 = this.add.sprite(-115.9964, -136.0324, "village", "villageBackground2Idle0001");
		villageBackground2.setOrigin(0, 0);

		// villageBackground2Cover
		const villageBackground2Cover = this.add.image(-9.0004, 381.5349, "village", "villageBackground2CoverIdle0001");
		villageBackground2Cover.setOrigin(0, 0);

		// village53
		const village53 = this.add.image(931.7, 410.4, "village", "DefineSprite_53");
		village53.setOrigin(0, 0);
		village53.setDepth(229465);

		// village55
		const village55 = this.add.image(960.4, 345.4, "village", "DefineSprite_55");
		village55.setOrigin(0, 0);
		village55.setDepth(200530);

		// village57
		const village57 = this.add.image(826.2, 348.6, "village", "DefineSprite_57");
		village57.setOrigin(0, 0);
		village57.setDepth(211533);

		// villageEpfbuilding
		const villageEpfbuilding = this.add.image(1184.8, 33, "village", "villageEpfbuildingIdle0001");
		villageEpfbuilding.setOrigin(0, 0);
		villageEpfbuilding.setDepth(211592);

		// villageLobbyBtn
		const villageLobbyBtn = this.add.image(1310.6, 220.2, "village", "Shape_61");
		villageLobbyBtn.setOrigin(0, 0);
		villageLobbyBtn.alpha = 0.001;
		villageLobbyBtn.setDepth(211592);

		// villageLobbyBtnUp
		const villageLobbyBtnUp = this.add.image(1328.1, 307, "village", "Shape_59");
		villageLobbyBtnUp.setOrigin(0, 0);
		villageLobbyBtnUp.setDepth(211592);

		// villageLobbyBtnDownOver
		const villageLobbyBtnDownOver = this.add.image(1328.1, 307, "village", "Shape_60");
		villageLobbyBtnDownOver.setOrigin(0, 0);
		villageLobbyBtnDownOver.visible = false;
		villageLobbyBtnDownOver.setDepth(211592);

		// village77
		const village77 = this.add.image(102.6, 626.7, "village", "DefineSprite_77");
		village77.setOrigin(0, 0);
		village77.scaleX = 1.1236;
		village77.scaleY = 1.1232;
		village77.setDepth(356071);

		// village772
		const village772 = this.add.image(1502.4498, 602.3005, "village", "DefineSprite_77");
		village772.setOrigin(0, 0);
		village772.scaleX = -1.0112;
		village772.scaleY = 1.0108;
		village772.setDepth(339733);

		// village83
		const village83 = this.add.sprite(1093.3, -37.8, "village", "DefineSprite_83/DefineSprite_83_0001");
		village83.setOrigin(0, 0);
		village83.setDepth(22557);

		// villageTourBtn
		const villageTourBtn = this.add.image(713.4204, 300.7108, "village", "Shape_100");
		villageTourBtn.setOrigin(0, 0);
		villageTourBtn.alpha = 0.001;
		villageTourBtn.setDepth(238398);

		// villageTourBtnStates
		const villageTourBtnStates = this.add.sprite(710, 292, "village", "villageTourBtnStates0001");
		villageTourBtnStates.setOrigin(0, 0);
		villageTourBtnStates.setDepth(238398);

		// villageLangTours1
		const villageLangTours1 = this.add.image(799.9003, 332.1307, "village", "DefineSprite_106");
		villageLangTours1.setOrigin(0.5, 0.5);
		villageLangTours1.setDepth(238398);

		// villageLodgeBtn
		const villageLodgeBtn = this.add.image(1024, 186, "village", "Shape_111");
		villageLodgeBtn.setOrigin(0, 0);
		villageLodgeBtn.alpha = 0.001;
		villageLodgeBtn.setDepth(155538);

		// villageLodgeBtnUp
		const villageLodgeBtnUp = this.add.image(1059.5, 271.5, "village", "DefineSprite_109");
		villageLodgeBtnUp.setOrigin(0, 0);
		villageLodgeBtnUp.setDepth(155538);

		// villageLodgeBtnDownOver
		const villageLodgeBtnDownOver = this.add.image(1059.5, 267.5, "village", "Shape_110");
		villageLodgeBtnDownOver.setOrigin(0, 0);
		villageLodgeBtnDownOver.visible = false;
		villageLodgeBtnDownOver.setDepth(155538);

		// villageWalkingTrigger
		const villageWalkingTrigger = this.add.image(760, 470.5, "village_walking_trigger");
		villageWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 470.5, "village_walking_trigger");

		// villageDockExit
		const villageDockExit = this.add.image(1301.9718, 612.971, "village", "DefineSprite_114");
		villageDockExit.setOrigin(0, 0);
		villageDockExit.scaleX = 0.3354;
		villageDockExit.scaleY = 1.0032;
		villageDockExit.alpha = 0.001;
		this.triggers.push([villageDockExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOCKS, 436, 280);
		}]);

		// villageMtnExit
		const villageMtnExit = this.add.image(129.8246, 287.6283, "village", "DefineSprite_116");
		villageMtnExit.setOrigin(0, 0);
		villageMtnExit.scaleX = 1.0002;
		villageMtnExit.scaleY = 0.4289;
		villageMtnExit.alpha = 0.001;
		this.triggers.push([villageMtnExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_HILL, 840, 320);
		}]);

		// villageSportExit
		const villageSportExit = this.add.image(1255.11, 430.5522, "village", "DefineSprite_118");
		villageSportExit.setOrigin(0, 0);
		villageSportExit.alpha = 0.001;
		this.triggers.push([villageSportExit, () => {
			const lobby = this.client.isEpfAgent() ? SCENE_ROOM_EVERYDAY_PHONING_FACILITY : SCENE_ROOM_EPF_RECRUITMENT;
			onJoinRoomTrigger(this, lobby, 270, 600);
		}]);

		// villageLodgeExit
		const villageLodgeExit = this.add.image(888.1143, 349.6515, "village", "DefineSprite_120");
		villageLodgeExit.setOrigin(0, 0);
		villageLodgeExit.alpha = 0.001;
		this.triggers.push([villageLodgeExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_LODGE, 320, 640);
		}]);

		// villageBeachExit
		const villageBeachExit = this.add.image(-30.868, 770.2533, "village", "DefineSprite_122");
		villageBeachExit.setOrigin(0, 0);
		villageBeachExit.scaleX = 0.3355;
		villageBeachExit.scaleY = 1.0013;
		villageBeachExit.alpha = 0.001;
		this.triggers.push([villageBeachExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BEACH, 920, 360);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "villageBackground2Idle",
			"phaserAnimationKey": "villageBackground2IdlePlay",
			"textureKey": "village",
			"framePrefix": "villageBackground2Idle",
			"frames": Array.from({ length: 210 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "village83Animation",
			"phaserAnimationKey": "village83AnimationPlay",
			"textureKey": "village",
			"framePrefix": "DefineSprite_83/DefineSprite_83_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		villageBackground2.play("villageBackground2IdlePlay");
		village83.play("village83AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		villageLobbyBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		villageTourBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		villageLodgeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		villageLobbyBtn.on("pointerover", () => {
			villageLobbyBtnUp.visible = false;
			villageLobbyBtnDownOver.visible = true;
		});

		villageLobbyBtn.on("pointerout", () => {
			villageLobbyBtnUp.visible = true;
			villageLobbyBtnDownOver.visible = false;
		});



		villageLodgeBtn.on("pointerover", () => {
			villageLodgeBtnUp.visible = false;
			villageLodgeBtnDownOver.visible = true;
		});

		villageLodgeBtn.on("pointerout", () => {
			villageLodgeBtnUp.visible = true;
			villageLodgeBtnDownOver.visible = false;
		});

		villageLodgeBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1000, 400);
		});

		villageLobbyBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1340, 480);
		});

		villageTourBtn.on("pointerup", () => {
			openTourBooth(this.sceneManager, ClientPenguin.getClient(), SCENE_CLOSEUP_TOUR_GUIDE);
		});
		villageTourBtn.on("pointerover", () => {
			villageTourBtnStates.setFrame("villageTourBtnStates0002");
			villageLangTours1.setScale(1.05);
			villageLangTours1.y = 327.9307;
		});

		villageTourBtn.on("pointerout", () => {
			villageTourBtnStates.setFrame("villageTourBtnStates0001");
			villageLangTours1.setScale(1);
			villageLangTours1.y = 332.1307;
		});
		// All interactive events end here

		playMusic(this, "village_music");

		super.createContent(800, 640);
	}
}
