import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_UNDERWATER } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class UnderwaterScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_UNDERWATER, "Underwater");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "underwater",
			paths: ["assets/world/rooms/underwater/underwater.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "underwater_walking_trigger",
			paths: ["assets/world/rooms/underwater/underwater_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "underwater_sound_39",
			paths: ["assets/world/rooms/underwater/underwater_sound_39.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "underwater_music",
			paths: ["assets/world/rooms/underwater/underwater_music.mp3"]
		});
	}

	createContent() {
		// underwaterBg
		const underwaterBg = this.add.image(-15.6, -44.4, "underwater", "underwaterBgIdle0001");
		underwaterBg.setOrigin(0, 0);

		// underwaterMouth
		const underwaterMouth = this.add.sprite(500.2099, -240.664, "underwater", "DefineSprite_42/DefineSprite_42_0001");
		underwaterMouth.setOrigin(0, 0);

		// underwaterSwimmerA
		const underwaterSwimmerA = this.add.sprite(705.764, 82.63, "underwater", "underwaterSwimmerAIdle0001");
		underwaterSwimmerA.setOrigin(0, 0);
		underwaterSwimmerA.scaleX = 0.4302;
		underwaterSwimmerA.scaleY = 0.4302;

		// underwater55
		const underwater55 = this.add.image(-2.3363, 383.4333, "underwater", "DefineSprite_55");
		underwater55.setOrigin(0, 0);
		underwater55.setDepth(314121);

		// underwater62
		const underwater62 = this.add.image(7.1572, 391.5545, "underwater", "DefineSprite_62");
		underwater62.setOrigin(0, 0);
		underwater62.setDepth(360293);

		// underwater64
		const underwater64 = this.add.image(600.2, 754.9, "underwater", "DefineSprite_64");
		underwater64.setOrigin(0, 0);
		underwater64.setDepth(382312);

		// underwater78
		const underwater78 = this.add.sprite(538.2826, 509.3408, "underwater", "underwater78Idle0001");
		underwater78.setOrigin(0, 0);
		underwater78.scaleX = 0.998;
		underwater78.scaleY = 0.998;
		underwater78.angle = 11.2818;
		underwater78.setDepth(289289);

		// underwater783
		const underwater783 = this.add.sprite(521.1795, 401.1679, "underwater", "underwater783Idle0001");
		underwater783.setOrigin(0, 0);
		underwater783.scaleX = 0.998;
		underwater783.scaleY = 0.998;
		underwater783.angle = 11.2818;
		underwater783.setDepth(289289);

		// underwater784
		const underwater784 = this.add.sprite(517.7467, 384.2335, "underwater", "underwater784Idle0001");
		underwater784.setOrigin(0, 0);
		underwater784.scaleX = 0.998;
		underwater784.scaleY = 0.998;
		underwater784.angle = 11.2818;
		underwater784.setDepth(289289);

		// underwater785
		const underwater785 = this.add.sprite(528.8577, 387.5335, "underwater", "underwater785Idle0001");
		underwater785.setOrigin(0, 0);
		underwater785.scaleX = 0.998;
		underwater785.scaleY = 0.998;
		underwater785.angle = 11.2818;
		underwater785.setDepth(289289);

		// underwater786
		const underwater786 = this.add.sprite(514.5376, 386.7077, "underwater", "underwater786Idle0001");
		underwater786.setOrigin(0, 0);
		underwater786.scaleX = 0.998;
		underwater786.scaleY = 0.998;
		underwater786.angle = 11.2818;
		underwater786.setDepth(289289);

		// underwater787
		const underwater787 = this.add.sprite(536.3782, 413.4161, "underwater", "underwater787Idle0001");
		underwater787.setOrigin(0, 0);
		underwater787.scaleX = 0.998;
		underwater787.scaleY = 0.998;
		underwater787.angle = 11.2818;
		underwater787.setDepth(289289);

		// underwaterClickMe
		const underwaterClickMe = this.add.image(509.2567, 522.3161, "underwater", "Shape_76");
		underwaterClickMe.setOrigin(0, 0);
		underwaterClickMe.scaleX = 1.094;
		underwaterClickMe.scaleY = 1.2056;
		underwaterClickMe.angle = 11.2818;
		underwaterClickMe.alpha = 0.001;
		underwaterClickMe.setDepth(289289);

		// underwater80
		const underwater80 = this.add.image(281.5, 652.4, "underwater", "DefineSprite_80");
		underwater80.setOrigin(0, 0);
		underwater80.setTint(0xd8d8d8);
		underwater80.setDepth(388174);

		// underwaterSwimmerB
		const underwaterSwimmerB = this.add.image(698.8178, 162.7608, "underwater", "underwaterSwimmerBIdle0001");
		underwaterSwimmerB.setOrigin(0, 0);
		underwaterSwimmerB.scaleX = -0.1384;
		underwaterSwimmerB.scaleY = 0.1104;
		underwaterSwimmerB.setDepth(347595);

		// underwaterSwimmerB2
		const underwaterSwimmerB2 = this.add.sprite(714.941, 161.7235, "underwater", "underwaterSwimmerB2Idle0001");
		underwaterSwimmerB2.setOrigin(0, 0);
		underwaterSwimmerB2.scaleX = -0.1384;
		underwaterSwimmerB2.scaleY = 0.1104;
		underwaterSwimmerB2.setDepth(347595);

		// underwaterSwimmerB2Cover
		const underwaterSwimmerB2Cover = this.add.image(698.8178, 162.7608, "underwater", "underwaterSwimmerB2CoverIdle0001");
		underwaterSwimmerB2Cover.setOrigin(0, 0);
		underwaterSwimmerB2Cover.scaleX = -0.1384;
		underwaterSwimmerB2Cover.scaleY = 0.1104;
		underwaterSwimmerB2Cover.setDepth(347595);

		// underwaterSwimmerC
		const underwaterSwimmerC = this.add.image(765.0178, 181.9608, "underwater", "underwaterSwimmerCIdle0001");
		underwaterSwimmerC.setOrigin(0, 0);
		underwaterSwimmerC.scaleX = -0.1384;
		underwaterSwimmerC.scaleY = 0.1104;
		underwaterSwimmerC.setDepth(347595);

		// underwaterSwimmerC2
		const underwaterSwimmerC2 = this.add.sprite(781.141, 180.9235, "underwater", "underwaterSwimmerC2Idle0001");
		underwaterSwimmerC2.setOrigin(0, 0);
		underwaterSwimmerC2.scaleX = -0.1384;
		underwaterSwimmerC2.scaleY = 0.1104;
		underwaterSwimmerC2.setDepth(347595);

		// underwaterSwimmerC2Cover
		const underwaterSwimmerC2Cover = this.add.image(765.0178, 181.9608, "underwater", "underwaterSwimmerC2CoverIdle0001");
		underwaterSwimmerC2Cover.setOrigin(0, 0);
		underwaterSwimmerC2Cover.scaleX = -0.1384;
		underwaterSwimmerC2Cover.scaleY = 0.1104;
		underwaterSwimmerC2Cover.setDepth(347595);

		// underwaterSwimmerD
		const underwaterSwimmerD = this.add.image(788.1311, 141.2703, "underwater", "underwaterSwimmerDIdle0001");
		underwaterSwimmerD.setOrigin(0, 0);
		underwaterSwimmerD.scaleX = -0.1384;
		underwaterSwimmerD.scaleY = 0.1104;
		underwaterSwimmerD.setDepth(347595);

		// underwaterSwimmerD2
		const underwaterSwimmerD2 = this.add.sprite(807.5528, 138.3678, "underwater", "underwaterSwimmerD2Idle0001");
		underwaterSwimmerD2.setOrigin(0, 0);
		underwaterSwimmerD2.scaleX = -0.1384;
		underwaterSwimmerD2.scaleY = 0.1104;
		underwaterSwimmerD2.setDepth(347595);

		// underwaterSwimmerE
		const underwaterSwimmerE = this.add.image(758.0311, 162.2703, "underwater", "underwaterSwimmerEIdle0001");
		underwaterSwimmerE.setOrigin(0, 0);
		underwaterSwimmerE.scaleX = -0.1384;
		underwaterSwimmerE.scaleY = 0.1104;
		underwaterSwimmerE.setDepth(347595);

		// underwaterSwimmerE2
		const underwaterSwimmerE2 = this.add.sprite(777.4528, 159.3678, "underwater", "underwaterSwimmerE2Idle0001");
		underwaterSwimmerE2.setOrigin(0, 0);
		underwaterSwimmerE2.scaleX = -0.1384;
		underwaterSwimmerE2.scaleY = 0.1104;
		underwaterSwimmerE2.setDepth(347595);

		// underwater142
		const underwater142 = this.add.image(520.4, -81.5, "underwater", "DefineSprite_142");
		underwater142.setOrigin(0, 0);
		underwater142.setDepth(347595);

		// underwater103
		const underwater103 = this.add.sprite(329.5964, 419.0873, "underwater", "underwater103Idle0001");
		underwater103.setOrigin(0, 0);
		underwater103.scaleX = -0.6991;
		underwater103.scaleY = 0.6544;
		underwater103.setDepth(421146);

		// underwaterClickMe2
		const underwaterClickMe2 = this.add.image(342.6506, 411.4988, "underwater", "Shape_76");
		underwaterClickMe2.setOrigin(0, 0);
		underwaterClickMe2.scaleX = -1.0055;
		underwaterClickMe2.scaleY = 1.2014;
		underwaterClickMe2.alpha = 0.001;
		underwaterClickMe2.setDepth(421146);

		// underwater106
		const underwater106 = this.add.image(1026.7781, 397.4012, "underwater", "DefineSprite_106");
		underwater106.setOrigin(0, 0);
		underwater106.scaleX = 1.2339;
		underwater106.scaleY = 1.1264;
		underwater106.angle = -35.6725;
		underwater106.setDepth(209533);

		// underwater108
		const underwater108 = this.add.image(1191.5476, 519.6341, "underwater", "DefineSprite_108");
		underwater108.setOrigin(0, 0);
		underwater108.setDepth(319675);

		// underwater110
		const underwater110 = this.add.image(442.9604, 819.3069, "underwater", "DefineSprite_110");
		underwater110.setOrigin(0, 0);
		underwater110.setDepth(418234);

		// underwater112
		const underwater112 = this.add.image(1433.4, 402.8, "underwater", "DefineSprite_112");
		underwater112.setOrigin(0, 0);
		underwater112.setDepth(249741);

		// underwater114
		const underwater114 = this.add.image(1223.9223, 718.6179, "underwater", "DefineSprite_114");
		underwater114.setOrigin(0, 0);
		underwater114.scaleX = 1.0163;
		underwater114.scaleY = 1.006;
		underwater114.angle = 9.7665;
		underwater114.setDepth(350614);

		// underwater116
		const underwater116 = this.add.image(1477.3513, 648.3632, "underwater", "DefineSprite_116");
		underwater116.setOrigin(0, 0);
		underwater116.scaleX = -1.0044;
		underwater116.scaleY = 0.9068;
		underwater116.angle = 3.517;
		underwater116.setDepth(388676);

		// underwater118
		const underwater118 = this.add.image(1344.6789, 526.6539, "underwater", "DefineSprite_118");
		underwater118.setOrigin(0, 0);
		underwater118.setDepth(335710);

		// underwater127
		const underwater127 = this.add.image(4, 644.4, "underwater", "DefineSprite_127");
		underwater127.setOrigin(0, 0);
		underwater127.setDepth(FOREGROUND_DEPTH);

		// underwaterSwimmerF
		const underwaterSwimmerF = this.add.sprite(765.8996, 250.145, "underwater", "underwaterSwimmerFIdle0001");
		underwaterSwimmerF.setOrigin(0, 0);
		underwaterSwimmerF.scaleX = 0.55;
		underwaterSwimmerF.scaleY = 0.55;
		underwaterSwimmerF.angle = 59.998;
		underwaterSwimmerF.setDepth(FOREGROUND_DEPTH);

		// underwaterSwimmerF3
		const underwaterSwimmerF3 = this.add.sprite(774.9623, 208.2024, "underwater", "underwaterSwimmerF3Idle0001");
		underwaterSwimmerF3.setOrigin(0, 0);
		underwaterSwimmerF3.scaleX = 0.55;
		underwaterSwimmerF3.scaleY = 0.55;
		underwaterSwimmerF3.angle = 59.998;
		underwaterSwimmerF3.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth2
		const underwaterMouth2 = this.add.sprite(67.5, -304.6, "underwater", "DefineSprite_135/DefineSprite_135_0001");
		underwaterMouth2.setOrigin(0, 0);
		underwaterMouth2.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth3
		const underwaterMouth3 = this.add.sprite(961.7, -172.6, "underwater", "underwaterMouth3Idle0001");
		underwaterMouth3.setOrigin(0, 0);
		underwaterMouth3.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth33
		const underwaterMouth33 = this.add.sprite(963.2741, 100.381, "underwater", "underwaterMouth33Idle0001");
		underwaterMouth33.setOrigin(0, 0);
		underwaterMouth33.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth34
		const underwaterMouth34 = this.add.sprite(975.0741, 99.181, "underwater", "underwaterMouth34Idle0001");
		underwaterMouth34.setOrigin(0, 0);
		underwaterMouth34.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth35
		const underwaterMouth35 = this.add.sprite(957.7227, 101.6014, "underwater", "underwaterMouth35Idle0001");
		underwaterMouth35.setOrigin(0, 0);
		underwaterMouth35.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth36
		const underwaterMouth36 = this.add.sprite(987.9716, 127.4697, "underwater", "underwaterMouth36Idle0001");
		underwaterMouth36.setOrigin(0, 0);
		underwaterMouth36.setDepth(FOREGROUND_DEPTH);

		// underwaterMouth37
		const underwaterMouth37 = this.add.sprite(1006.3257, 110.4194, "underwater", "underwaterMouth37Idle0001");
		underwaterMouth37.setOrigin(0, 0);
		underwaterMouth37.setDepth(FOREGROUND_DEPTH);

		// underwater139
		const underwater139 = this.add.image(858.0278, 706.2588, "underwater", "DefineSprite_139");
		underwater139.setOrigin(0, 0);
		underwater139.setDepth(373439);

		// underwaterWalkingTrigger
		const underwaterWalkingTrigger = this.add.image(760, 234.5, "underwater_walking_trigger");
		underwaterWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 234.5, "underwater_walking_trigger");

		// underwaterCavelakeExit
		const underwaterCavelakeExit = this.add.image(-28.9924, 221.9229, "underwater", "DefineSprite_120");
		underwaterCavelakeExit.setOrigin(0, 0);
		underwaterCavelakeExit.alpha = 0.001;
		this.triggers.push([underwaterCavelakeExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_HIDDEN_LAKE, 1100, 640);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouthAnimation",
			"phaserAnimationKey": "underwaterMouthAnimationPlay",
			"textureKey": "underwater",
			"framePrefix": "DefineSprite_42/DefineSprite_42_",
			"frames": Array.from({ length: 198 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerAIdle",
			"phaserAnimationKey": "underwaterSwimmerAIdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerAIdle",
			"frames": Array.from({ length: 382 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater78Idle",
			"phaserAnimationKey": "underwater78IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater78Idle",
			"frames": Array.from({ length: 143 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater783Idle",
			"phaserAnimationKey": "underwater783IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater783Idle",
			"frames": Array.from({ length: 143 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater784Idle",
			"phaserAnimationKey": "underwater784IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater784Idle",
			"frames": Array.from({ length: 143 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater785Idle",
			"phaserAnimationKey": "underwater785IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater785Idle",
			"frames": Array.from({ length: 143 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater786Idle",
			"phaserAnimationKey": "underwater786IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater786Idle",
			"frames": Array.from({ length: 143 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater787Idle",
			"phaserAnimationKey": "underwater787IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater787Idle",
			"frames": Array.from({ length: 143 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerB2Idle",
			"phaserAnimationKey": "underwaterSwimmerB2IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerB2Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerC2Idle",
			"phaserAnimationKey": "underwaterSwimmerC2IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerC2Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerD2Idle",
			"phaserAnimationKey": "underwaterSwimmerD2IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerD2Idle",
			"frames": Array.from({ length: 391 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerE2Idle",
			"phaserAnimationKey": "underwaterSwimmerE2IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerE2Idle",
			"frames": Array.from({ length: 391 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater103Idle",
			"phaserAnimationKey": "underwater103IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwater103Idle",
			"frames": Array.from({ length: 68 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerFIdle",
			"phaserAnimationKey": "underwaterSwimmerFIdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerFIdle",
			"frames": Array.from({ length: 713 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterSwimmerF3Idle",
			"phaserAnimationKey": "underwaterSwimmerF3IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterSwimmerF3Idle",
			"frames": Array.from({ length: 713 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth2Animation",
			"phaserAnimationKey": "underwaterMouth2AnimationPlay",
			"textureKey": "underwater",
			"framePrefix": "DefineSprite_135/DefineSprite_135_",
			"frames": Array.from({ length: 179 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth3Idle",
			"phaserAnimationKey": "underwaterMouth3IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterMouth3Idle",
			"frames": Array.from({ length: 138 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth33Idle",
			"phaserAnimationKey": "underwaterMouth33IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterMouth33Idle",
			"frames": Array.from({ length: 138 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth34Idle",
			"phaserAnimationKey": "underwaterMouth34IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterMouth34Idle",
			"frames": Array.from({ length: 138 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth35Idle",
			"phaserAnimationKey": "underwaterMouth35IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterMouth35Idle",
			"frames": Array.from({ length: 138 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth36Idle",
			"phaserAnimationKey": "underwaterMouth36IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterMouth36Idle",
			"frames": Array.from({ length: 138 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwaterMouth37Idle",
			"phaserAnimationKey": "underwaterMouth37IdlePlay",
			"textureKey": "underwater",
			"framePrefix": "underwaterMouth37Idle",
			"frames": Array.from({ length: 138 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		underwaterMouth.play("underwaterMouthAnimationPlay");
		playSound(this, "underwater_sound_39");
		underwaterSwimmerA.play("underwaterSwimmerAIdlePlay");
		underwater78.play("underwater78IdlePlay");
		underwater783.play("underwater783IdlePlay");
		underwater784.play("underwater784IdlePlay");
		underwater785.play("underwater785IdlePlay");
		underwater786.play("underwater786IdlePlay");
		underwater787.play("underwater787IdlePlay");
		underwaterSwimmerB2.play("underwaterSwimmerB2IdlePlay");
		underwaterSwimmerC2.play("underwaterSwimmerC2IdlePlay");
		underwaterSwimmerD2.play("underwaterSwimmerD2IdlePlay");
		underwaterSwimmerE2.play("underwaterSwimmerE2IdlePlay");
		underwater103.play("underwater103IdlePlay");
		underwaterSwimmerF.play("underwaterSwimmerFIdlePlay");
		underwaterSwimmerF3.play("underwaterSwimmerF3IdlePlay");
		underwaterMouth2.play("underwaterMouth2AnimationPlay");
		playSound(this, "underwater_sound_39");
		underwaterMouth3.play("underwaterMouth3IdlePlay");
		underwaterMouth33.play("underwaterMouth33IdlePlay");
		underwaterMouth34.play("underwaterMouth34IdlePlay");
		underwaterMouth35.play("underwaterMouth35IdlePlay");
		underwaterMouth36.play("underwaterMouth36IdlePlay");
		underwaterMouth37.play("underwaterMouth37IdlePlay");
		this.tweens.add({ targets: underwaterSwimmerA, x: [-413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -413.8, -404.08, -394.36, -384.5, -374.61, -364.63, -354.47, -344.36, -334.17, -324.05, -313.9, -303.75, -293.64, -283.48, -273.33, -263.18, -252.98, -242.78, -232.63, -222.52, -212.37, -202.25, -192.19, -182.12, -172.1, -161.86, -151.53, -141.25, -131.09, -120.94, -110.87, -100.8, -90.82, -80.84, -70.95, -61.35, -51.76, -42.12, -32.57, -22.89, -13.21, -3.53, 6.24, 16.13, 26.11, 36.01, 46.03, 56.06, 66.08, 76.15, 86.22, 96.29, 106.4, 116.51, 126.62, 136.69, 146.8, 156.82, 166.8, 176.78, 186.68, 196.49, 206.26, 215.98, 225.62, 235.3, 245.02, 254.79, 264.51, 274.32, 284.13, 293.94, 303.83, 313.73, 323.58, 333.52, 343.46, 353.44, 363.38, 373.4, 383.43, 393.41, 403.43, 413.5, 423.52, 433.59, 443.7, 453.77, 463.84, 473.95, 484.06, 494.13, 504.24, 514.35, 524.46, 534.57, 544.68, 554.75, 564.86, 574.92, 584.99, 595.06, 605.08, 615.11, 625.09, 635.07, 645.01, 654.91, 664.8, 674.7, 684.85, 695.35, 705.76, 716.13, 726.41, 736.65, 746.89, 757.04, 767.15, 777.31, 787.38, 797.4, 807.34, 817.23, 827.17, 837.11, 847.05, 856.95, 866.93, 876.87, 886.8, 896.74, 906.72, 916.66, 926.64, 936.63, 946.65, 956.63, 966.66, 976.64, 986.66, 996.69, 1006.71, 1016.74, 1026.8, 1036.87, 1046.89, 1056.96, 1067.07, 1077.18, 1087.29, 1097.49, 1107.69, 1117.8, 1127.99, 1138.19, 1148.34, 1158.5, 1168.69, 1178.85, 1189.0, 1199.2, 1209.35, 1219.51, 1229.66, 1239.81, 1249.97, 1260.12, 1270.27, 1280.38, 1290.54, 1300.69, 1310.85, 1321.0, 1331.11, 1341.26, 1351.37, 1361.53, 1371.68, 1381.79, 1391.9, 1402.06, 1412.17, 1422.28, 1432.39, 1442.54, 1452.61, 1462.93, 1473.82, 1484.7, 1495.55, 1506.26, 1516.84, 1527.38, 1537.92, 1548.38, 1558.79, 1569.16, 1579.53, 1589.85, 1600.14, 1610.42, 1620.66, 1630.9, 1641.14, 1651.29, 1661.49, 1671.68, 1681.84, 1691.95, 1702.1, 1712.21, 1722.62, 1733.17, 1743.66, 1754.12, 1764.57, 1774.98, 1785.31, 1795.68, 1806.0, 1816.33, 1826.57, 1836.85, 1847.14, 1857.33, 1867.57, 1877.81, 1887.96, 1898.16, 1908.36, 1918.55, 1928.67, 1938.82, 1948.97, 1959.04, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11, 1969.11], y: [93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 93.51, 90.8, 88.31, 86.07, 84.09, 82.37, 80.87, 79.62, 78.59, 77.73, 77.08, 76.61, 76.31, 76.13, 76.13, 76.31, 76.61, 77.08, 77.68, 78.37, 79.23, 80.22, 81.3, 82.5, 83.79, 85.21, 86.8, 88.4, 90.12, 91.84, 93.6, 95.41, 97.26, 99.15, 101.0, 102.81, 104.62, 106.38, 108.14, 109.91, 111.63, 113.31, 114.94, 116.49, 117.91, 119.2, 120.4, 121.44, 122.3, 123.16, 123.8, 124.15, 124.23, 124.06, 123.63, 122.9, 121.87, 120.58, 119.03, 117.18, 115.07, 112.7, 110.04, 107.15, 104.18, 101.26, 98.46, 95.75, 93.17, 90.63, 88.18, 85.86, 83.62, 81.47, 79.4, 77.47, 75.57, 73.81, 72.18, 70.58, 69.08, 67.7, 66.41, 65.21, 64.13, 63.1, 62.19, 61.42, 60.77, 60.26, 59.87, 59.61, 59.53, 59.57, 59.74, 60.04, 60.52, 61.12, 61.85, 62.75, 63.79, 64.95, 66.24, 67.66, 69.25, 70.97, 72.82, 74.8, 76.95, 79.19, 80.56, 81.6, 82.63, 83.66, 84.7, 85.68, 86.72, 87.75, 88.78, 89.77, 90.8, 91.79, 92.74, 93.64, 94.59, 95.49, 96.4, 97.3, 98.16, 99.02, 99.88, 100.74, 101.6, 102.42, 103.24, 104.06, 104.83, 105.6, 106.38, 107.15, 107.88, 108.62, 109.3, 109.99, 110.68, 111.33, 111.97, 112.57, 113.18, 113.78, 114.34, 114.9, 115.41, 115.93, 116.4, 116.88, 117.35, 117.78, 118.21, 118.64, 119.03, 119.37, 119.76, 120.1, 120.4, 120.75, 121.01, 121.31, 121.57, 121.82, 122.04, 122.25, 122.47, 122.64, 122.81, 122.99, 123.12, 123.29, 123.37, 123.5, 123.59, 123.67, 123.72, 123.76, 123.8, 123.85, 123.85, 123.85, 123.76, 123.67, 123.5, 123.37, 123.16, 122.94, 122.73, 122.47, 122.25, 122.0, 121.7, 121.44, 121.14, 120.84, 120.53, 120.23, 119.93, 119.59, 119.29, 118.94, 118.64, 118.3, 117.95, 117.61, 117.26, 116.88, 116.53, 116.15, 115.8, 115.41, 115.07, 114.68, 114.3, 113.95, 113.56, 113.22, 112.83, 112.45, 112.1, 111.71, 111.33, 110.98, 110.6, 110.21, 109.86, 109.48, 109.09, 108.75, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16, 106.16], duration: 15917, repeat: -1, ease: "Stepped", easeParams: [382], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerB, x: [1141.75, 1141.75, 1137.65, 1133.54, 1129.46, 1125.35, 1121.25, 1117.13, 1113.04, 1108.93, 1104.85, 1100.73, 1096.64, 1092.53, 1088.42, 1084.33, 1080.24, 1076.13, 1072.02, 1067.91, 1063.81, 1059.73, 1055.62, 1051.53, 1047.41, 1043.33, 1039.22, 1035.13, 1031.01, 1026.9, 1022.81, 1018.73, 1014.59, 1010.52, 1006.41, 1002.31, 998.19, 994.1, 990.02, 985.9, 981.8, 977.69, 973.61, 969.48, 965.39, 961.29, 957.19, 953.08, 949.0, 944.88, 940.79, 936.68, 932.59, 928.48, 924.38, 920.28, 916.17, 912.09, 907.98, 903.88, 899.77, 895.68, 891.57, 887.47, 883.37, 879.28, 875.17, 871.07, 866.96, 862.86, 858.75, 854.67, 850.54, 846.45, 842.37, 838.26, 834.17, 830.06, 825.95, 821.86, 817.76, 813.65, 809.55, 805.44, 801.36, 797.23, 793.14, 789.03, 784.94, 780.83, 776.74, 772.63, 768.53, 764.45, 760.34, 756.24, 752.13, 748.05, 743.92, 739.84, 735.73, 731.63, 727.52, 723.43, 719.32, 715.22, 711.11, 707.01, 702.9, 698.82, 694.72, 690.61, 686.52, 682.42, 678.31, 674.21, 670.12, 666.01, 661.91, 657.8, 653.72, 649.59, 645.5, 641.39, 637.3, 633.19, 629.1, 624.99, 620.89, 616.81, 612.7, 608.6, 604.49, 600.39, 596.28, 592.2, 588.09, 583.99, 579.87, 575.78, 571.67, 567.58, 563.47, 559.37, 555.26, 551.18, 547.08, 542.97, 538.89, 534.76, 530.68, 526.56, 522.46, 518.35, 514.27, 510.16, 506.06, 501.95, 497.85, 493.74, 489.66, 485.54, 481.45, 477.34, 473.26, 469.16, 465.04, 460.96, 456.85, 452.75, 448.64, 444.54, 440.45, 436.35, 432.24, 428.14, 424.03, 419.94, 415.83, 411.73, 407.62, 403.54, 399.44, 395.33, 391.23, 387.12, 383.03, 378.93, 374.83, 370.72, 366.63, 362.51, 358.42, 354.31, 350.23, 346.1, 342.02, 337.91, 333.81, 329.7, 325.6, 321.51, 317.4, 313.31, 309.2, 305.11, 301.0, 296.9, 292.79, 288.71, 284.58, 280.5, 276.39, 272.29, 268.18, 264.09, 259.98, 255.89, 251.8, 247.69, 243.59, 239.48, 235.38, 231.27, 227.19, 223.08, 218.98, 214.87, 210.78, 206.67, 202.57, 198.46, 194.38, 190.27, 186.17, 182.06, 177.96, 173.87, 169.76, 165.67, 161.56, 157.47, 153.36, 149.26, 145.15, 141.05, 136.94, 132.86, 128.75, 124.65, 120.54, 116.44, 112.33, 108.24, 104.15, 100.04, 95.95, 91.84, 87.74, 83.63, 79.55, 75.42, 71.34, 67.23, 63.13, 59.02, 54.93, 50.82, 46.73, 42.61, 38.53, 34.42, 30.32, 26.22, 22.11, 18.03, 13.92, 9.82, 5.71, 1.62, -2.49, -6.59, -10.7, -14.78, -18.89, -22.99, -27.1, -31.2, -35.31, -39.4, -43.49, -47.6, -51.69, -55.8, -59.9, -64.01, -68.11, -72.22, -76.3, -80.41, -84.51, -88.62, -92.72, -96.83, -100.92, -105.03, -109.12, -113.23, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32, -117.32], y: [149.44, 149.44, 149.56, 149.68, 149.82, 149.94, 150.06, 150.18, 150.3, 150.42, 150.56, 150.68, 150.8, 150.92, 151.04, 151.17, 151.29, 151.42, 151.54, 151.66, 151.78, 151.91, 152.03, 152.16, 152.28, 152.4, 152.52, 152.65, 152.77, 152.89, 153.02, 153.14, 153.27, 153.39, 153.51, 153.63, 153.76, 153.88, 154.01, 154.13, 154.25, 154.37, 154.49, 154.63, 154.75, 154.87, 154.99, 155.11, 155.23, 155.37, 155.49, 155.61, 155.73, 155.85, 155.98, 156.11, 156.23, 156.35, 156.47, 156.59, 156.72, 156.85, 156.97, 157.09, 157.21, 157.33, 157.46, 157.58, 157.71, 157.83, 157.95, 158.08, 158.2, 158.32, 158.45, 158.57, 158.69, 158.82, 158.94, 159.06, 159.18, 159.31, 159.44, 159.56, 159.68, 159.8, 159.92, 160.05, 160.18, 160.3, 160.42, 160.54, 160.66, 160.78, 160.92, 161.04, 161.16, 161.28, 161.4, 161.54, 161.66, 161.78, 161.9, 162.02, 162.14, 162.27, 162.4, 162.52, 162.64, 162.76, 162.89, 163.01, 163.14, 163.26, 163.38, 163.5, 163.63, 163.75, 163.87, 164.0, 164.12, 164.25, 164.37, 164.49, 164.61, 164.74, 164.86, 164.99, 165.11, 165.23, 165.35, 165.47, 165.61, 165.73, 165.85, 165.97, 166.09, 166.21, 166.35, 166.47, 166.59, 166.71, 166.83, 166.95, 167.09, 167.21, 167.33, 167.45, 167.57, 167.7, 167.83, 167.95, 168.07, 168.19, 168.31, 168.44, 168.56, 168.69, 168.81, 168.93, 169.06, 169.18, 169.3, 169.43, 169.55, 169.67, 169.8, 169.92, 170.04, 170.16, 170.29, 170.41, 170.54, 170.66, 170.78, 170.9, 171.03, 171.16, 171.28, 171.4, 171.52, 171.64, 171.76, 171.9, 172.02, 172.14, 172.26, 172.38, 172.52, 172.64, 172.76, 172.88, 173.0, 173.12, 173.25, 173.38, 173.5, 173.62, 173.74, 173.87, 173.99, 174.12, 174.24, 174.36, 174.48, 174.61, 174.73, 174.85, 174.98, 175.1, 175.22, 175.35, 175.47, 175.59, 175.72, 175.84, 175.97, 176.09, 176.21, 176.33, 176.45, 176.58, 176.71, 176.83, 176.95, 177.07, 177.19, 177.32, 177.45, 177.57, 177.69, 177.81, 177.93, 178.07, 178.19, 178.31, 178.43, 178.55, 178.67, 178.81, 178.93, 179.05, 179.17, 179.29, 179.42, 179.54, 179.67, 179.79, 179.91, 180.03, 180.16, 180.28, 180.41, 180.53, 180.65, 180.77, 180.9, 181.02, 181.14, 181.27, 181.39, 181.52, 181.64, 181.76, 181.88, 182.01, 182.13, 182.26, 182.38, 182.5, 182.62, 182.74, 182.88, 183.0, 183.12, 183.24, 183.36, 183.48, 183.62, 183.74, 183.86, 183.98, 184.1, 184.22, 184.36, 184.48, 184.6, 184.72, 184.84, 184.97, 185.1, 185.22, 185.34, 185.46, 185.58, 185.71, 185.83, 185.96, 186.08, 186.2, 186.33, 186.45, 186.57, 186.7, 186.82, 186.94, 187.07, 187.19, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31, 187.31], duration: 16208, repeat: -1, ease: "Stepped", easeParams: [389], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerB2, x: [1157.87, 1157.87, 1153.77, 1149.66, 1145.58, 1141.47, 1137.37, 1133.25, 1129.16, 1125.05, 1120.97, 1116.85, 1112.76, 1108.65, 1104.54, 1100.45, 1096.36, 1092.25, 1088.14, 1084.03, 1079.93, 1075.85, 1071.74, 1067.65, 1063.53, 1059.45, 1055.34, 1051.25, 1047.13, 1043.02, 1038.93, 1034.85, 1030.71, 1026.64, 1022.53, 1018.43, 1014.31, 1010.22, 1006.14, 1002.02, 997.92, 993.81, 989.73, 985.6, 981.51, 977.41, 973.31, 969.2, 965.12, 961.0, 956.91, 952.8, 948.71, 944.6, 940.5, 936.4, 932.29, 928.21, 924.1, 920.0, 915.89, 911.8, 907.69, 903.59, 899.49, 895.4, 891.29, 887.19, 883.08, 878.98, 874.87, 870.79, 866.66, 862.57, 858.49, 854.38, 850.29, 846.18, 842.07, 837.98, 833.88, 829.77, 825.67, 821.56, 817.48, 813.35, 809.26, 805.15, 801.06, 796.95, 792.86, 788.75, 784.65, 780.57, 776.46, 772.36, 768.25, 764.17, 760.04, 755.96, 751.85, 747.75, 743.64, 739.55, 735.44, 731.34, 727.23, 723.13, 719.02, 714.94, 710.84, 706.73, 702.64, 698.54, 694.43, 690.33, 686.24, 682.13, 678.03, 673.92, 669.84, 665.71, 661.62, 657.51, 653.42, 649.31, 645.22, 641.11, 637.01, 632.93, 628.82, 624.72, 620.61, 616.51, 612.4, 608.32, 604.21, 600.11, 595.99, 591.9, 587.79, 583.7, 579.59, 575.49, 571.38, 567.3, 563.2, 559.09, 555.01, 550.88, 546.8, 542.68, 538.58, 534.47, 530.39, 526.28, 522.18, 518.07, 513.97, 509.86, 505.78, 501.66, 497.57, 493.46, 489.38, 485.28, 481.16, 477.08, 472.97, 468.87, 464.76, 460.66, 456.57, 452.47, 448.36, 444.26, 440.15, 436.06, 431.95, 427.85, 423.74, 419.66, 415.56, 411.45, 407.35, 403.24, 399.15, 395.05, 390.95, 386.84, 382.75, 378.63, 374.54, 370.43, 366.35, 362.22, 358.14, 354.03, 349.93, 345.82, 341.72, 337.63, 333.52, 329.43, 325.32, 321.23, 317.12, 313.02, 308.91, 304.83, 300.7, 296.62, 292.51, 288.41, 284.3, 280.21, 276.1, 272.01, 267.92, 263.81, 259.71, 255.6, 251.5, 247.39, 243.31, 239.2, 235.1, 230.99, 226.9, 222.79, 218.69, 214.58, 210.5, 206.39, 202.29, 198.18, 194.08, 189.99, 185.88, 181.79, 177.68, 173.59, 169.48, 165.38, 161.27, 157.17, 153.06, 148.98, 144.87, 140.77, 136.66, 132.56, 128.45, 124.36, 120.27, 116.16, 112.07, 107.96, 103.86, 99.75, 95.67, 91.54, 87.46, 83.35, 79.25, 75.14, 71.05, 66.94, 62.85, 58.73, 54.65, 50.54, 46.44, 42.34, 38.23, 34.15, 30.04, 25.94, 21.83, 17.74, 13.63, 9.53, 5.42, 1.34, -2.77, -6.87, -10.98, -15.08, -19.19, -23.28, -27.37, -31.48, -35.57, -39.68, -43.78, -47.89, -51.99, -56.1, -60.18, -64.29, -68.39, -72.5, -76.6, -80.71, -84.8, -88.91, -93.0, -97.11, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2, -101.2], y: [148.4, 148.4, 148.52, 148.64, 148.78, 148.9, 149.02, 149.14, 149.26, 149.38, 149.52, 149.64, 149.76, 149.88, 150.0, 150.13, 150.25, 150.38, 150.5, 150.62, 150.74, 150.87, 150.99, 151.12, 151.24, 151.36, 151.48, 151.61, 151.73, 151.85, 151.98, 152.1, 152.23, 152.35, 152.47, 152.59, 152.72, 152.84, 152.97, 153.09, 153.21, 153.33, 153.45, 153.59, 153.71, 153.83, 153.95, 154.07, 154.19, 154.33, 154.45, 154.57, 154.69, 154.81, 154.94, 155.07, 155.19, 155.31, 155.43, 155.55, 155.68, 155.81, 155.93, 156.05, 156.17, 156.29, 156.42, 156.54, 156.67, 156.79, 156.91, 157.04, 157.16, 157.28, 157.41, 157.53, 157.65, 157.78, 157.9, 158.02, 158.14, 158.27, 158.4, 158.52, 158.64, 158.76, 158.88, 159.01, 159.14, 159.26, 159.38, 159.5, 159.62, 159.74, 159.88, 160.0, 160.12, 160.24, 160.36, 160.5, 160.62, 160.74, 160.86, 160.98, 161.1, 161.23, 161.36, 161.48, 161.6, 161.72, 161.85, 161.97, 162.1, 162.22, 162.34, 162.46, 162.59, 162.71, 162.83, 162.96, 163.08, 163.21, 163.33, 163.45, 163.57, 163.7, 163.82, 163.95, 164.07, 164.19, 164.31, 164.43, 164.57, 164.69, 164.81, 164.93, 165.05, 165.17, 165.31, 165.43, 165.55, 165.67, 165.79, 165.91, 166.05, 166.17, 166.29, 166.41, 166.53, 166.66, 166.79, 166.91, 167.03, 167.15, 167.27, 167.4, 167.52, 167.65, 167.77, 167.89, 168.02, 168.14, 168.26, 168.39, 168.51, 168.63, 168.76, 168.88, 169.0, 169.12, 169.25, 169.37, 169.5, 169.62, 169.74, 169.86, 169.99, 170.12, 170.24, 170.36, 170.48, 170.6, 170.72, 170.86, 170.98, 171.1, 171.22, 171.34, 171.48, 171.6, 171.72, 171.84, 171.96, 172.08, 172.21, 172.34, 172.46, 172.58, 172.7, 172.83, 172.95, 173.08, 173.2, 173.32, 173.44, 173.57, 173.69, 173.81, 173.94, 174.06, 174.18, 174.31, 174.43, 174.55, 174.68, 174.8, 174.93, 175.05, 175.17, 175.29, 175.41, 175.54, 175.67, 175.79, 175.91, 176.03, 176.15, 176.28, 176.41, 176.53, 176.65, 176.77, 176.89, 177.03, 177.15, 177.27, 177.39, 177.51, 177.63, 177.77, 177.89, 178.01, 178.13, 178.25, 178.38, 178.5, 178.63, 178.75, 178.87, 178.99, 179.12, 179.24, 179.37, 179.49, 179.61, 179.73, 179.86, 179.98, 180.1, 180.23, 180.35, 180.48, 180.6, 180.72, 180.84, 180.97, 181.09, 181.22, 181.34, 181.46, 181.58, 181.7, 181.84, 181.96, 182.08, 182.2, 182.32, 182.44, 182.58, 182.7, 182.82, 182.94, 183.06, 183.18, 183.32, 183.44, 183.56, 183.68, 183.8, 183.93, 184.06, 184.18, 184.3, 184.42, 184.54, 184.67, 184.79, 184.92, 185.04, 185.16, 185.29, 185.41, 185.53, 185.66, 185.78, 185.9, 186.03, 186.15, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27, 186.27], duration: 16208, repeat: -1, ease: "Stepped", easeParams: [389], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerC, x: [1207.95, 1207.95, 1203.85, 1199.74, 1195.66, 1191.55, 1187.45, 1183.33, 1179.24, 1175.13, 1171.05, 1166.93, 1162.84, 1158.73, 1154.62, 1150.53, 1146.44, 1142.33, 1138.22, 1134.11, 1130.01, 1125.93, 1121.82, 1117.73, 1113.61, 1109.53, 1105.42, 1101.33, 1097.21, 1093.1, 1089.01, 1084.93, 1080.79, 1076.72, 1072.61, 1068.51, 1064.39, 1060.3, 1056.22, 1052.1, 1048.0, 1043.89, 1039.81, 1035.68, 1031.59, 1027.49, 1023.39, 1019.28, 1015.2, 1011.08, 1006.99, 1002.88, 998.79, 994.68, 990.58, 986.48, 982.37, 978.29, 974.18, 970.08, 965.97, 961.88, 957.77, 953.67, 949.57, 945.48, 941.37, 937.27, 933.16, 929.06, 924.95, 920.87, 916.74, 912.65, 908.57, 904.46, 900.37, 896.26, 892.15, 888.06, 883.96, 879.85, 875.75, 871.64, 867.56, 863.43, 859.34, 855.23, 851.14, 847.03, 842.94, 838.83, 834.73, 830.65, 826.54, 822.44, 818.33, 814.25, 810.12, 806.04, 801.93, 797.83, 793.72, 789.63, 785.52, 781.42, 777.31, 773.21, 769.1, 765.02, 760.92, 756.81, 752.72, 748.62, 744.51, 740.41, 736.32, 732.21, 728.11, 724.0, 719.92, 715.79, 711.7, 707.59, 703.5, 699.39, 695.3, 691.19, 687.09, 683.01, 678.9, 674.8, 670.69, 666.59, 662.48, 658.4, 654.29, 650.19, 646.07, 641.98, 637.87, 633.78, 629.67, 625.57, 621.46, 617.38, 613.28, 609.17, 605.09, 600.96, 596.88, 592.76, 588.66, 584.55, 580.47, 576.36, 572.26, 568.15, 564.05, 559.94, 555.86, 551.74, 547.65, 543.54, 539.46, 535.36, 531.24, 527.16, 523.05, 518.95, 514.84, 510.74, 506.65, 502.55, 498.44, 494.34, 490.23, 486.14, 482.03, 477.93, 473.82, 469.74, 465.64, 461.53, 457.43, 453.32, 449.23, 445.13, 441.03, 436.92, 432.83, 428.71, 424.62, 420.51, 416.43, 412.3, 408.22, 404.11, 400.01, 395.9, 391.8, 387.71, 383.6, 379.51, 375.4, 371.31, 367.2, 363.1, 358.99, 354.91, 350.78, 346.7, 342.59, 338.49, 334.38, 330.29, 326.18, 322.09, 318.0, 313.89, 309.79, 305.68, 301.58, 297.47, 293.39, 289.28, 285.18, 281.07, 276.98, 272.87, 268.77, 264.66, 260.58, 256.47, 252.37, 248.26, 244.16, 240.07, 235.96, 231.87, 227.76, 223.67, 219.56, 215.46, 211.35, 207.25, 203.14, 199.06, 194.95, 190.85, 186.74, 182.64, 178.53, 174.44, 170.35, 166.24, 162.15, 158.04, 153.94, 149.83, 145.75, 141.62, 137.54, 133.43, 129.33, 125.22, 121.13, 117.02, 112.93, 108.81, 104.73, 100.62, 96.52, 92.42, 88.31, 84.23, 80.12, 76.02, 71.91, 67.82, 63.71, 59.61, 55.5, 51.42, 47.31, 43.21, 39.1, 35.0, 30.89, 26.8, 22.71, 18.6, 14.51, 10.4, 6.3, 2.19, -1.91, -6.02, -10.1, -14.21, -18.31, -22.42, -26.52, -30.63, -34.72, -38.83, -42.92, -47.03, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12, -51.12], y: [168.64, 168.64, 168.76, 168.88, 169.02, 169.14, 169.26, 169.38, 169.5, 169.62, 169.76, 169.88, 170.0, 170.12, 170.24, 170.37, 170.49, 170.62, 170.74, 170.86, 170.98, 171.11, 171.23, 171.36, 171.48, 171.6, 171.72, 171.85, 171.97, 172.09, 172.22, 172.34, 172.47, 172.59, 172.71, 172.83, 172.96, 173.08, 173.21, 173.33, 173.45, 173.57, 173.69, 173.83, 173.95, 174.07, 174.19, 174.31, 174.43, 174.57, 174.69, 174.81, 174.93, 175.05, 175.18, 175.31, 175.43, 175.55, 175.67, 175.79, 175.92, 176.05, 176.17, 176.29, 176.41, 176.53, 176.66, 176.78, 176.91, 177.03, 177.15, 177.28, 177.4, 177.52, 177.65, 177.77, 177.89, 178.02, 178.14, 178.26, 178.38, 178.51, 178.64, 178.76, 178.88, 179.0, 179.12, 179.25, 179.38, 179.5, 179.62, 179.74, 179.86, 179.98, 180.12, 180.24, 180.36, 180.48, 180.6, 180.74, 180.86, 180.98, 181.1, 181.22, 181.34, 181.47, 181.6, 181.72, 181.84, 181.96, 182.09, 182.21, 182.34, 182.46, 182.58, 182.7, 182.83, 182.95, 183.07, 183.2, 183.32, 183.45, 183.57, 183.69, 183.81, 183.94, 184.06, 184.19, 184.31, 184.43, 184.55, 184.67, 184.81, 184.93, 185.05, 185.17, 185.29, 185.41, 185.55, 185.67, 185.79, 185.91, 186.03, 186.15, 186.29, 186.41, 186.53, 186.65, 186.77, 186.9, 187.03, 187.15, 187.27, 187.39, 187.51, 187.64, 187.76, 187.89, 188.01, 188.13, 188.26, 188.38, 188.5, 188.63, 188.75, 188.87, 189.0, 189.12, 189.24, 189.36, 189.49, 189.61, 189.74, 189.86, 189.98, 190.1, 190.23, 190.36, 190.48, 190.6, 190.72, 190.84, 190.96, 191.1, 191.22, 191.34, 191.46, 191.58, 191.72, 191.84, 191.96, 192.08, 192.2, 192.32, 192.45, 192.58, 192.7, 192.82, 192.94, 193.07, 193.19, 193.32, 193.44, 193.56, 193.68, 193.81, 193.93, 194.05, 194.18, 194.3, 194.42, 194.55, 194.67, 194.79, 194.92, 195.04, 195.17, 195.29, 195.41, 195.53, 195.65, 195.78, 195.91, 196.03, 196.15, 196.27, 196.39, 196.52, 196.65, 196.77, 196.89, 197.01, 197.13, 197.27, 197.39, 197.51, 197.63, 197.75, 197.87, 198.01, 198.13, 198.25, 198.37, 198.49, 198.62, 198.74, 198.87, 198.99, 199.11, 199.23, 199.36, 199.48, 199.61, 199.73, 199.85, 199.97, 200.1, 200.22, 200.34, 200.47, 200.59, 200.72, 200.84, 200.96, 201.08, 201.21, 201.33, 201.46, 201.58, 201.7, 201.82, 201.94, 202.08, 202.2, 202.32, 202.44, 202.56, 202.68, 202.82, 202.94, 203.06, 203.18, 203.3, 203.42, 203.56, 203.68, 203.8, 203.92, 204.04, 204.17, 204.3, 204.42, 204.54, 204.66, 204.78, 204.91, 205.03, 205.16, 205.28, 205.4, 205.53, 205.65, 205.77, 205.9, 206.02, 206.14, 206.27, 206.39, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51, 206.51], duration: 16208, repeat: -1, ease: "Stepped", easeParams: [389], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerC2, x: [1224.07, 1224.07, 1219.97, 1215.86, 1211.78, 1207.67, 1203.57, 1199.45, 1195.36, 1191.25, 1187.17, 1183.05, 1178.96, 1174.85, 1170.74, 1166.65, 1162.56, 1158.45, 1154.34, 1150.23, 1146.13, 1142.05, 1137.94, 1133.85, 1129.73, 1125.65, 1121.54, 1117.45, 1113.33, 1109.22, 1105.13, 1101.05, 1096.91, 1092.84, 1088.73, 1084.63, 1080.51, 1076.42, 1072.34, 1068.22, 1064.12, 1060.01, 1055.93, 1051.8, 1047.71, 1043.61, 1039.51, 1035.4, 1031.32, 1027.2, 1023.11, 1019.0, 1014.91, 1010.8, 1006.7, 1002.6, 998.49, 994.41, 990.3, 986.2, 982.09, 978.0, 973.89, 969.79, 965.69, 961.6, 957.49, 953.39, 949.28, 945.18, 941.07, 936.99, 932.86, 928.77, 924.69, 920.58, 916.49, 912.38, 908.27, 904.18, 900.08, 895.97, 891.87, 887.76, 883.68, 879.55, 875.46, 871.35, 867.26, 863.15, 859.06, 854.95, 850.85, 846.77, 842.66, 838.56, 834.45, 830.37, 826.24, 822.16, 818.05, 813.95, 809.84, 805.75, 801.64, 797.54, 793.43, 789.33, 785.22, 781.14, 777.04, 772.93, 768.84, 764.74, 760.63, 756.53, 752.44, 748.33, 744.23, 740.12, 736.04, 731.91, 727.82, 723.71, 719.62, 715.51, 711.42, 707.31, 703.21, 699.13, 695.02, 690.92, 686.81, 682.71, 678.6, 674.52, 670.41, 666.31, 662.19, 658.1, 653.99, 649.9, 645.79, 641.69, 637.58, 633.5, 629.4, 625.29, 621.21, 617.08, 613.0, 608.88, 604.78, 600.67, 596.59, 592.48, 588.38, 584.27, 580.17, 576.06, 571.98, 567.86, 563.77, 559.66, 555.58, 551.48, 547.36, 543.28, 539.17, 535.07, 530.96, 526.86, 522.77, 518.67, 514.56, 510.46, 506.35, 502.26, 498.15, 494.05, 489.94, 485.86, 481.76, 477.65, 473.55, 469.44, 465.35, 461.25, 457.15, 453.04, 448.95, 444.83, 440.74, 436.63, 432.55, 428.42, 424.34, 420.23, 416.13, 412.02, 407.92, 403.83, 399.72, 395.63, 391.52, 387.43, 383.32, 379.22, 375.11, 371.03, 366.9, 362.82, 358.71, 354.61, 350.5, 346.41, 342.3, 338.21, 334.12, 330.01, 325.91, 321.8, 317.7, 313.59, 309.51, 305.4, 301.3, 297.19, 293.1, 288.99, 284.89, 280.78, 276.7, 272.59, 268.49, 264.38, 260.28, 256.19, 252.08, 247.99, 243.88, 239.79, 235.68, 231.58, 227.47, 223.37, 219.26, 215.18, 211.07, 206.97, 202.86, 198.76, 194.65, 190.56, 186.47, 182.36, 178.27, 174.16, 170.06, 165.95, 161.87, 157.74, 153.66, 149.55, 145.45, 141.34, 137.25, 133.14, 129.05, 124.93, 120.85, 116.74, 112.64, 108.54, 104.43, 100.35, 96.24, 92.14, 88.03, 83.94, 79.83, 75.73, 71.62, 67.54, 63.43, 59.33, 55.22, 51.12, 47.01, 42.92, 38.83, 34.72, 30.63, 26.52, 22.42, 18.31, 14.21, 10.1, 6.02, 1.91, -2.19, -6.3, -10.4, -14.51, -18.6, -22.71, -26.8, -30.91, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0, -35.0], y: [167.6, 167.6, 167.72, 167.84, 167.98, 168.1, 168.22, 168.34, 168.46, 168.58, 168.72, 168.84, 168.96, 169.08, 169.2, 169.33, 169.45, 169.58, 169.7, 169.82, 169.94, 170.07, 170.19, 170.32, 170.44, 170.56, 170.68, 170.81, 170.93, 171.05, 171.18, 171.3, 171.43, 171.55, 171.67, 171.79, 171.92, 172.04, 172.17, 172.29, 172.41, 172.53, 172.65, 172.79, 172.91, 173.03, 173.15, 173.27, 173.39, 173.53, 173.65, 173.77, 173.89, 174.01, 174.14, 174.27, 174.39, 174.51, 174.63, 174.75, 174.88, 175.01, 175.13, 175.25, 175.37, 175.49, 175.62, 175.74, 175.87, 175.99, 176.11, 176.24, 176.36, 176.48, 176.61, 176.73, 176.85, 176.98, 177.1, 177.22, 177.34, 177.47, 177.6, 177.72, 177.84, 177.96, 178.08, 178.21, 178.34, 178.46, 178.58, 178.7, 178.82, 178.94, 179.08, 179.2, 179.32, 179.44, 179.56, 179.7, 179.82, 179.94, 180.06, 180.18, 180.3, 180.43, 180.56, 180.68, 180.8, 180.92, 181.05, 181.17, 181.3, 181.42, 181.54, 181.66, 181.79, 181.91, 182.03, 182.16, 182.28, 182.41, 182.53, 182.65, 182.77, 182.9, 183.02, 183.15, 183.27, 183.39, 183.51, 183.63, 183.77, 183.89, 184.01, 184.13, 184.25, 184.37, 184.51, 184.63, 184.75, 184.87, 184.99, 185.11, 185.25, 185.37, 185.49, 185.61, 185.73, 185.86, 185.99, 186.11, 186.23, 186.35, 186.47, 186.6, 186.72, 186.85, 186.97, 187.09, 187.22, 187.34, 187.46, 187.59, 187.71, 187.83, 187.96, 188.08, 188.2, 188.32, 188.45, 188.57, 188.7, 188.82, 188.94, 189.06, 189.19, 189.32, 189.44, 189.56, 189.68, 189.8, 189.92, 190.06, 190.18, 190.3, 190.42, 190.54, 190.68, 190.8, 190.92, 191.04, 191.16, 191.28, 191.41, 191.54, 191.66, 191.78, 191.9, 192.03, 192.15, 192.28, 192.4, 192.52, 192.64, 192.77, 192.89, 193.01, 193.14, 193.26, 193.38, 193.51, 193.63, 193.75, 193.88, 194.0, 194.13, 194.25, 194.37, 194.49, 194.61, 194.74, 194.87, 194.99, 195.11, 195.23, 195.35, 195.48, 195.61, 195.73, 195.85, 195.97, 196.09, 196.23, 196.35, 196.47, 196.59, 196.71, 196.83, 196.97, 197.09, 197.21, 197.33, 197.45, 197.58, 197.7, 197.83, 197.95, 198.07, 198.19, 198.32, 198.44, 198.57, 198.69, 198.81, 198.93, 199.06, 199.18, 199.3, 199.43, 199.55, 199.68, 199.8, 199.92, 200.04, 200.17, 200.29, 200.42, 200.54, 200.66, 200.78, 200.9, 201.04, 201.16, 201.28, 201.4, 201.52, 201.64, 201.78, 201.9, 202.02, 202.14, 202.26, 202.38, 202.52, 202.64, 202.76, 202.88, 203.0, 203.13, 203.26, 203.38, 203.5, 203.62, 203.74, 203.87, 203.99, 204.12, 204.24, 204.36, 204.49, 204.61, 204.73, 204.86, 204.98, 205.1, 205.23, 205.35, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47, 205.47], duration: 16208, repeat: -1, ease: "Stepped", easeParams: [389], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerD, x: [1184.49, 1184.49, 1180.68, 1176.86, 1173.05, 1169.23, 1165.43, 1161.62, 1157.8, 1154.0, 1150.18, 1146.39, 1142.55, 1138.76, 1134.94, 1131.12, 1127.31, 1123.51, 1119.7, 1115.88, 1112.08, 1108.27, 1104.45, 1100.64, 1096.81, 1093.02, 1089.2, 1085.39, 1081.57, 1077.78, 1073.95, 1070.14, 1066.32, 1062.52, 1058.71, 1054.9, 1051.08, 1047.28, 1043.47, 1039.65, 1035.85, 1032.04, 1028.21, 1024.4, 1020.61, 1016.79, 1012.98, 1009.18, 1005.36, 1001.54, 997.73, 993.93, 990.11, 986.3, 982.5, 978.68, 974.86, 971.05, 967.24, 963.42, 959.62, 955.8, 951.99, 948.19, 944.37, 940.56, 936.74, 932.94, 929.12, 925.31, 921.5, 917.7, 913.89, 910.07, 906.27, 902.45, 898.64, 894.83, 891.0, 887.19, 883.39, 879.57, 875.76, 871.96, 868.17, 864.36, 860.54, 856.72, 852.93, 849.11, 845.29, 841.5, 837.68, 833.87, 830.05, 826.24, 822.42, 818.62, 814.8, 810.99, 807.19, 803.37, 799.55, 795.74, 791.94, 788.13, 784.31, 780.5, 776.7, 772.88, 769.06, 765.25, 761.45, 757.64, 753.82, 750.02, 746.21, 742.39, 738.57, 734.76, 730.96, 727.14, 723.33, 719.53, 715.71, 711.9, 708.08, 704.28, 700.47, 696.65, 692.84, 689.02, 685.22, 681.4, 677.59, 673.79, 669.97, 666.16, 662.35, 658.53, 654.73, 650.91, 647.1, 643.3, 639.48, 635.67, 631.85, 628.05, 624.24, 620.42, 616.61, 612.79, 608.99, 605.18, 601.36, 597.56, 593.74, 589.93, 586.13, 582.32, 578.5, 574.69, 570.87, 567.07, 563.25, 559.44, 555.64, 551.82, 548.01, 544.19, 540.39, 536.58, 532.77, 528.95, 525.15, 521.33, 517.52, 513.7, 509.9, 506.09, 502.27, 498.46, 494.64, 490.84, 487.03, 483.21, 479.41, 475.59, 471.78, 467.98, 464.16, 460.35, 456.53, 452.72, 448.92, 445.1, 441.29, 437.49, 433.67, 429.86, 426.04, 422.24, 418.42, 414.61, 410.8, 406.98, 403.18, 399.37, 395.55, 391.75, 387.93, 384.12, 380.3, 376.5, 372.69, 368.87, 365.06, 361.26, 357.44, 353.63, 349.81, 346.01, 342.2, 338.38, 334.57, 330.77, 326.95, 323.14, 319.34, 315.52, 311.71, 307.89, 304.09, 300.27, 296.46, 292.65, 288.83, 285.03, 281.21, 277.4, 273.6, 269.78, 265.97, 262.17, 258.35, 254.54, 250.72, 246.91, 243.11, 239.29, 235.5, 231.69, 227.87, 224.06, 220.26, 216.44, 212.63, 208.81, 205.01, 201.2, 197.38, 193.58, 189.76, 185.95, 182.14, 178.32, 174.52, 170.7, 166.89, 163.09, 159.27, 155.46, 151.64, 147.84, 144.03, 140.21, 136.4, 132.6, 128.78, 124.97, 121.15, 117.35, 113.54, 109.72, 105.91, 102.11, 98.29, 94.48, 90.66, 86.86, 83.05, 79.23, 75.43, 71.61, 67.8, 63.98, 60.17, 56.37, 52.55, 48.74, 44.94, 41.12, 37.31, 33.49, 29.69, 25.88, 22.06, 18.25, 14.43, 10.63, 6.82, 3.0, -0.8, -4.62, -8.43, -12.23, -16.05, -19.86, -23.68, -27.49, -31.29, -35.11, -38.92, -42.72, -46.54, -50.35, -54.17, -57.98, -61.78, -65.6, -69.41, -73.23, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03, -77.03], y: [148.74, 148.74, 148.66, 148.6, 148.52, 148.45, 148.38, 148.31, 148.23, 148.17, 148.09, 148.02, 147.95, 147.88, 147.8, 147.74, 147.66, 147.59, 147.52, 147.45, 147.37, 147.31, 147.23, 147.16, 147.09, 147.02, 146.94, 146.88, 146.8, 146.73, 146.66, 146.59, 146.51, 146.45, 146.37, 146.3, 146.22, 146.16, 146.08, 146.02, 145.94, 145.87, 145.79, 145.73, 145.65, 145.58, 145.51, 145.44, 145.36, 145.3, 145.22, 145.15, 145.08, 145.01, 144.93, 144.87, 144.79, 144.72, 144.65, 144.58, 144.5, 144.44, 144.36, 144.29, 144.22, 144.15, 144.07, 144.01, 143.93, 143.85, 143.79, 143.71, 143.64, 143.57, 143.5, 143.42, 143.36, 143.28, 143.21, 143.13, 143.07, 142.99, 142.93, 142.85, 142.78, 142.7, 142.64, 142.56, 142.49, 142.42, 142.35, 142.27, 142.21, 142.13, 142.06, 141.99, 141.92, 141.84, 141.78, 141.7, 141.63, 141.56, 141.49, 141.41, 141.35, 141.27, 141.2, 141.13, 141.06, 140.98, 140.92, 140.84, 140.77, 140.7, 140.63, 140.55, 140.49, 140.41, 140.34, 140.27, 140.2, 140.12, 140.06, 139.98, 139.91, 139.84, 139.77, 139.69, 139.63, 139.55, 139.48, 139.41, 139.34, 139.26, 139.2, 139.12, 139.05, 138.97, 138.91, 138.83, 138.75, 138.69, 138.61, 138.54, 138.47, 138.4, 138.32, 138.26, 138.18, 138.11, 138.04, 137.97, 137.89, 137.83, 137.75, 137.68, 137.61, 137.54, 137.46, 137.4, 137.32, 137.25, 137.18, 137.11, 137.03, 136.97, 136.89, 136.82, 136.75, 136.68, 136.6, 136.54, 136.46, 136.39, 136.32, 136.25, 136.17, 136.11, 136.03, 135.96, 135.88, 135.82, 135.74, 135.68, 135.6, 135.53, 135.45, 135.39, 135.31, 135.24, 135.17, 135.1, 135.02, 134.96, 134.88, 134.81, 134.74, 134.67, 134.59, 134.53, 134.45, 134.38, 134.31, 134.24, 134.16, 134.09, 134.02, 133.94, 133.88, 133.8, 133.73, 133.66, 133.59, 133.51, 133.45, 133.37, 133.3, 133.23, 133.16, 133.08, 133.02, 132.94, 132.87, 132.8, 132.73, 132.65, 132.59, 132.51, 132.44, 132.36, 132.3, 132.22, 132.15, 132.08, 132.01, 131.93, 131.87, 131.79, 131.72, 131.65, 131.58, 131.5, 131.44, 131.36, 131.29, 131.22, 131.15, 131.07, 131.01, 130.93, 130.86, 130.79, 130.72, 130.64, 130.58, 130.5, 130.43, 130.36, 130.29, 130.21, 130.15, 130.07, 130.0, 129.93, 129.86, 129.78, 129.72, 129.64, 129.57, 129.5, 129.42, 129.35, 129.27, 129.21, 129.13, 129.07, 128.99, 128.92, 128.84, 128.78, 128.7, 128.63, 128.56, 128.49, 128.41, 128.35, 128.27, 128.2, 128.13, 128.06, 127.98, 127.92, 127.84, 127.77, 127.7, 127.63, 127.55, 127.49, 127.41, 127.34, 127.27, 127.2, 127.12, 127.06, 126.98, 126.91, 126.84, 126.77, 126.69, 126.63, 126.55, 126.48, 126.41, 126.34, 126.26, 126.2, 126.12, 126.05, 125.98, 125.91, 125.83, 125.77, 125.69, 125.62, 125.54, 125.48, 125.4, 125.34, 125.26, 125.19, 125.11, 125.05, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97, 124.97], duration: 16292, repeat: -1, ease: "Stepped", easeParams: [391], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerD2, x: [1203.91, 1203.91, 1200.1, 1196.28, 1192.47, 1188.65, 1184.85, 1181.04, 1177.22, 1173.42, 1169.6, 1165.81, 1161.97, 1158.18, 1154.36, 1150.54, 1146.73, 1142.93, 1139.12, 1135.3, 1131.5, 1127.69, 1123.87, 1120.06, 1116.23, 1112.44, 1108.62, 1104.81, 1100.99, 1097.2, 1093.37, 1089.56, 1085.74, 1081.94, 1078.13, 1074.32, 1070.5, 1066.7, 1062.89, 1059.07, 1055.27, 1051.46, 1047.63, 1043.82, 1040.03, 1036.21, 1032.4, 1028.6, 1024.78, 1020.96, 1017.15, 1013.35, 1009.53, 1005.72, 1001.92, 998.1, 994.28, 990.47, 986.66, 982.84, 979.04, 975.22, 971.41, 967.61, 963.79, 959.98, 956.16, 952.36, 948.54, 944.73, 940.92, 937.12, 933.31, 929.49, 925.69, 921.87, 918.06, 914.25, 910.42, 906.61, 902.81, 898.99, 895.18, 891.38, 887.59, 883.78, 879.96, 876.14, 872.35, 868.53, 864.71, 860.92, 857.1, 853.29, 849.47, 845.66, 841.84, 838.04, 834.22, 830.41, 826.61, 822.79, 818.97, 815.16, 811.36, 807.55, 803.73, 799.92, 796.12, 792.3, 788.48, 784.67, 780.87, 777.06, 773.24, 769.44, 765.63, 761.81, 757.99, 754.18, 750.38, 746.56, 742.75, 738.95, 735.13, 731.32, 727.5, 723.7, 719.89, 716.07, 712.26, 708.44, 704.64, 700.82, 697.01, 693.21, 689.39, 685.58, 681.77, 677.95, 674.15, 670.33, 666.52, 662.72, 658.9, 655.09, 651.27, 647.47, 643.66, 639.84, 636.03, 632.21, 628.41, 624.6, 620.78, 616.98, 613.16, 609.35, 605.55, 601.74, 597.92, 594.11, 590.29, 586.49, 582.67, 578.86, 575.06, 571.24, 567.43, 563.61, 559.81, 556.0, 552.19, 548.37, 544.57, 540.75, 536.94, 533.12, 529.32, 525.51, 521.69, 517.88, 514.06, 510.26, 506.45, 502.63, 498.83, 495.01, 491.2, 487.4, 483.58, 479.77, 475.95, 472.14, 468.34, 464.52, 460.71, 456.91, 453.09, 449.28, 445.46, 441.66, 437.84, 434.03, 430.22, 426.4, 422.6, 418.79, 414.97, 411.17, 407.35, 403.54, 399.72, 395.92, 392.11, 388.29, 384.48, 380.68, 376.86, 373.05, 369.23, 365.43, 361.62, 357.8, 353.99, 350.19, 346.37, 342.56, 338.76, 334.94, 331.13, 327.31, 323.51, 319.69, 315.88, 312.07, 308.25, 304.45, 300.63, 296.82, 293.02, 289.2, 285.39, 281.59, 277.77, 273.96, 270.14, 266.33, 262.53, 258.71, 254.92, 251.11, 247.29, 243.48, 239.68, 235.86, 232.05, 228.23, 224.43, 220.62, 216.8, 213.0, 209.18, 205.37, 201.56, 197.74, 193.94, 190.12, 186.31, 182.51, 178.69, 174.88, 171.06, 167.26, 163.45, 159.63, 155.82, 152.02, 148.2, 144.39, 140.57, 136.77, 132.96, 129.14, 125.33, 121.53, 117.71, 113.9, 110.08, 106.28, 102.47, 98.65, 94.85, 91.03, 87.22, 83.4, 79.59, 75.79, 71.97, 68.16, 64.36, 60.54, 56.73, 52.91, 49.11, 45.3, 41.48, 37.67, 33.85, 30.05, 26.24, 22.42, 18.62, 14.8, 10.99, 7.19, 3.37, -0.44, -4.26, -8.07, -11.87, -15.69, -19.5, -23.3, -27.12, -30.93, -34.75, -38.56, -42.36, -46.18, -49.99, -53.81, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61, -57.61], y: [145.84, 145.84, 145.76, 145.7, 145.62, 145.55, 145.48, 145.41, 145.33, 145.27, 145.19, 145.12, 145.05, 144.98, 144.9, 144.84, 144.76, 144.69, 144.62, 144.55, 144.47, 144.41, 144.33, 144.26, 144.19, 144.12, 144.04, 143.98, 143.9, 143.83, 143.76, 143.69, 143.61, 143.55, 143.47, 143.4, 143.32, 143.26, 143.18, 143.12, 143.04, 142.97, 142.89, 142.83, 142.75, 142.68, 142.61, 142.54, 142.46, 142.4, 142.32, 142.25, 142.18, 142.11, 142.03, 141.97, 141.89, 141.82, 141.75, 141.68, 141.6, 141.54, 141.46, 141.39, 141.32, 141.25, 141.17, 141.11, 141.03, 140.95, 140.89, 140.81, 140.74, 140.67, 140.6, 140.52, 140.46, 140.38, 140.31, 140.23, 140.17, 140.09, 140.03, 139.95, 139.88, 139.8, 139.74, 139.66, 139.59, 139.52, 139.45, 139.37, 139.31, 139.23, 139.16, 139.09, 139.02, 138.94, 138.88, 138.8, 138.73, 138.66, 138.59, 138.51, 138.45, 138.37, 138.3, 138.23, 138.16, 138.08, 138.02, 137.94, 137.87, 137.8, 137.73, 137.65, 137.59, 137.51, 137.44, 137.37, 137.3, 137.22, 137.16, 137.08, 137.01, 136.94, 136.87, 136.79, 136.73, 136.65, 136.58, 136.51, 136.44, 136.36, 136.3, 136.22, 136.15, 136.07, 136.01, 135.93, 135.85, 135.79, 135.71, 135.64, 135.57, 135.5, 135.42, 135.36, 135.28, 135.21, 135.14, 135.07, 134.99, 134.93, 134.85, 134.78, 134.71, 134.64, 134.56, 134.5, 134.42, 134.35, 134.28, 134.21, 134.13, 134.07, 133.99, 133.92, 133.85, 133.78, 133.7, 133.64, 133.56, 133.49, 133.42, 133.35, 133.27, 133.21, 133.13, 133.06, 132.98, 132.92, 132.84, 132.78, 132.7, 132.63, 132.55, 132.49, 132.41, 132.34, 132.27, 132.2, 132.12, 132.06, 131.98, 131.91, 131.84, 131.77, 131.69, 131.63, 131.55, 131.48, 131.41, 131.34, 131.26, 131.19, 131.12, 131.04, 130.98, 130.9, 130.83, 130.76, 130.69, 130.61, 130.55, 130.47, 130.4, 130.33, 130.26, 130.18, 130.12, 130.04, 129.97, 129.9, 129.83, 129.75, 129.69, 129.61, 129.54, 129.46, 129.4, 129.32, 129.25, 129.18, 129.11, 129.03, 128.97, 128.89, 128.82, 128.75, 128.68, 128.6, 128.54, 128.46, 128.39, 128.32, 128.25, 128.17, 128.11, 128.03, 127.96, 127.89, 127.82, 127.74, 127.68, 127.6, 127.53, 127.46, 127.39, 127.31, 127.25, 127.17, 127.1, 127.03, 126.96, 126.88, 126.82, 126.74, 126.67, 126.6, 126.52, 126.45, 126.37, 126.31, 126.23, 126.17, 126.09, 126.02, 125.94, 125.88, 125.8, 125.73, 125.66, 125.59, 125.51, 125.45, 125.37, 125.3, 125.23, 125.16, 125.08, 125.02, 124.94, 124.87, 124.8, 124.73, 124.65, 124.59, 124.51, 124.44, 124.37, 124.3, 124.22, 124.16, 124.08, 124.01, 123.94, 123.87, 123.79, 123.73, 123.65, 123.58, 123.51, 123.44, 123.36, 123.3, 123.22, 123.15, 123.08, 123.01, 122.93, 122.87, 122.79, 122.72, 122.64, 122.58, 122.5, 122.44, 122.36, 122.29, 122.21, 122.15, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07, 122.07], duration: 16292, repeat: -1, ease: "Stepped", easeParams: [391], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerE, x: [1154.39, 1154.39, 1150.58, 1146.76, 1142.95, 1139.13, 1135.33, 1131.52, 1127.7, 1123.9, 1120.08, 1116.29, 1112.45, 1108.66, 1104.84, 1101.02, 1097.21, 1093.41, 1089.6, 1085.78, 1081.98, 1078.17, 1074.35, 1070.54, 1066.71, 1062.92, 1059.1, 1055.29, 1051.47, 1047.68, 1043.85, 1040.04, 1036.22, 1032.42, 1028.61, 1024.8, 1020.98, 1017.18, 1013.37, 1009.55, 1005.75, 1001.94, 998.11, 994.3, 990.51, 986.69, 982.88, 979.08, 975.26, 971.44, 967.63, 963.83, 960.01, 956.2, 952.4, 948.58, 944.76, 940.95, 937.14, 933.32, 929.52, 925.7, 921.89, 918.09, 914.27, 910.46, 906.64, 902.84, 899.02, 895.21, 891.4, 887.6, 883.79, 879.97, 876.17, 872.35, 868.54, 864.73, 860.9, 857.09, 853.29, 849.47, 845.66, 841.86, 838.07, 834.26, 830.44, 826.62, 822.83, 819.01, 815.19, 811.4, 807.58, 803.77, 799.95, 796.14, 792.32, 788.52, 784.7, 780.89, 777.09, 773.27, 769.45, 765.64, 761.84, 758.03, 754.21, 750.4, 746.6, 742.78, 738.96, 735.15, 731.35, 727.54, 723.72, 719.92, 716.11, 712.29, 708.47, 704.66, 700.86, 697.04, 693.23, 689.43, 685.61, 681.8, 677.98, 674.18, 670.37, 666.55, 662.74, 658.92, 655.12, 651.3, 647.49, 643.69, 639.87, 636.06, 632.25, 628.43, 624.63, 620.81, 617.0, 613.2, 609.38, 605.57, 601.75, 597.95, 594.14, 590.32, 586.51, 582.69, 578.89, 575.08, 571.26, 567.46, 563.64, 559.83, 556.03, 552.22, 548.4, 544.59, 540.77, 536.97, 533.15, 529.34, 525.54, 521.72, 517.91, 514.09, 510.29, 506.48, 502.67, 498.85, 495.05, 491.23, 487.42, 483.6, 479.8, 475.99, 472.17, 468.36, 464.54, 460.74, 456.93, 453.11, 449.31, 445.49, 441.68, 437.88, 434.06, 430.25, 426.43, 422.62, 418.82, 415.0, 411.19, 407.39, 403.57, 399.76, 395.94, 392.14, 388.32, 384.51, 380.7, 376.88, 373.08, 369.27, 365.45, 361.65, 357.83, 354.02, 350.2, 346.4, 342.59, 338.77, 334.96, 331.16, 327.34, 323.53, 319.71, 315.91, 312.1, 308.28, 304.47, 300.67, 296.85, 293.04, 289.24, 285.42, 281.61, 277.79, 273.99, 270.17, 266.36, 262.55, 258.73, 254.93, 251.11, 247.3, 243.5, 239.68, 235.87, 232.07, 228.25, 224.44, 220.62, 216.81, 213.01, 209.19, 205.4, 201.59, 197.77, 193.96, 190.16, 186.34, 182.53, 178.71, 174.91, 171.1, 167.28, 163.48, 159.66, 155.85, 152.04, 148.22, 144.42, 140.6, 136.79, 132.99, 129.17, 125.36, 121.54, 117.74, 113.93, 110.11, 106.3, 102.5, 98.68, 94.87, 91.05, 87.25, 83.44, 79.62, 75.81, 72.01, 68.19, 64.38, 60.56, 56.76, 52.95, 49.13, 45.33, 41.51, 37.7, 33.88, 30.07, 26.27, 22.45, 18.64, 14.84, 11.02, 7.21, 3.39, -0.41, -4.22, -8.04, -11.85, -15.67, -19.47, -23.28, -27.1, -30.9, -34.72, -38.53, -42.33, -46.15, -49.96, -53.78, -57.59, -61.39, -65.21, -69.02, -72.82, -76.64, -80.45, -84.27, -88.08, -91.88, -95.7, -99.51, -103.33, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13, -107.13], y: [169.74, 169.74, 169.66, 169.6, 169.52, 169.45, 169.38, 169.31, 169.23, 169.17, 169.09, 169.02, 168.95, 168.88, 168.8, 168.74, 168.66, 168.59, 168.52, 168.45, 168.37, 168.31, 168.23, 168.16, 168.09, 168.02, 167.94, 167.88, 167.8, 167.73, 167.66, 167.59, 167.51, 167.45, 167.37, 167.3, 167.22, 167.16, 167.08, 167.02, 166.94, 166.87, 166.79, 166.73, 166.65, 166.58, 166.51, 166.44, 166.36, 166.3, 166.22, 166.15, 166.08, 166.01, 165.93, 165.87, 165.79, 165.72, 165.65, 165.58, 165.5, 165.44, 165.36, 165.29, 165.22, 165.15, 165.07, 165.01, 164.93, 164.85, 164.79, 164.71, 164.64, 164.57, 164.5, 164.42, 164.36, 164.28, 164.21, 164.13, 164.07, 163.99, 163.93, 163.85, 163.78, 163.7, 163.64, 163.56, 163.49, 163.42, 163.35, 163.27, 163.21, 163.13, 163.06, 162.99, 162.92, 162.84, 162.78, 162.7, 162.63, 162.56, 162.49, 162.41, 162.35, 162.27, 162.2, 162.13, 162.06, 161.98, 161.92, 161.84, 161.77, 161.7, 161.63, 161.55, 161.49, 161.41, 161.34, 161.27, 161.2, 161.12, 161.06, 160.98, 160.91, 160.84, 160.77, 160.69, 160.63, 160.55, 160.48, 160.41, 160.34, 160.26, 160.2, 160.12, 160.05, 159.97, 159.91, 159.83, 159.75, 159.69, 159.61, 159.54, 159.47, 159.4, 159.32, 159.26, 159.18, 159.11, 159.04, 158.97, 158.89, 158.83, 158.75, 158.68, 158.61, 158.54, 158.46, 158.4, 158.32, 158.25, 158.18, 158.11, 158.03, 157.97, 157.89, 157.82, 157.75, 157.68, 157.6, 157.54, 157.46, 157.39, 157.32, 157.25, 157.17, 157.11, 157.03, 156.96, 156.88, 156.82, 156.74, 156.68, 156.6, 156.53, 156.45, 156.39, 156.31, 156.24, 156.17, 156.1, 156.02, 155.96, 155.88, 155.81, 155.74, 155.67, 155.59, 155.53, 155.45, 155.38, 155.31, 155.24, 155.16, 155.09, 155.02, 154.94, 154.88, 154.8, 154.73, 154.66, 154.59, 154.51, 154.45, 154.37, 154.3, 154.23, 154.16, 154.08, 154.02, 153.94, 153.87, 153.8, 153.73, 153.65, 153.59, 153.51, 153.44, 153.36, 153.3, 153.22, 153.15, 153.08, 153.01, 152.93, 152.87, 152.79, 152.72, 152.65, 152.58, 152.5, 152.44, 152.36, 152.29, 152.22, 152.15, 152.07, 152.01, 151.93, 151.86, 151.79, 151.72, 151.64, 151.58, 151.5, 151.43, 151.36, 151.29, 151.21, 151.15, 151.07, 151.0, 150.93, 150.86, 150.78, 150.72, 150.64, 150.57, 150.5, 150.42, 150.35, 150.27, 150.21, 150.13, 150.07, 149.99, 149.92, 149.84, 149.78, 149.7, 149.63, 149.56, 149.49, 149.41, 149.35, 149.27, 149.2, 149.13, 149.06, 148.98, 148.92, 148.84, 148.77, 148.7, 148.63, 148.55, 148.49, 148.41, 148.34, 148.27, 148.2, 148.12, 148.06, 147.98, 147.91, 147.84, 147.77, 147.69, 147.63, 147.55, 147.48, 147.41, 147.34, 147.26, 147.2, 147.12, 147.05, 146.98, 146.91, 146.83, 146.77, 146.69, 146.62, 146.54, 146.48, 146.4, 146.34, 146.26, 146.19, 146.11, 146.05, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97, 145.97], duration: 16292, repeat: -1, ease: "Stepped", easeParams: [391], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerE2, x: [1173.81, 1173.81, 1170.0, 1166.18, 1162.37, 1158.55, 1154.75, 1150.94, 1147.12, 1143.32, 1139.5, 1135.71, 1131.87, 1128.08, 1124.26, 1120.44, 1116.63, 1112.83, 1109.02, 1105.2, 1101.4, 1097.59, 1093.77, 1089.96, 1086.13, 1082.34, 1078.52, 1074.71, 1070.89, 1067.1, 1063.27, 1059.46, 1055.64, 1051.84, 1048.03, 1044.22, 1040.4, 1036.6, 1032.79, 1028.97, 1025.17, 1021.36, 1017.53, 1013.72, 1009.93, 1006.11, 1002.3, 998.5, 994.68, 990.86, 987.05, 983.25, 979.43, 975.62, 971.82, 968.0, 964.18, 960.37, 956.56, 952.74, 948.94, 945.12, 941.31, 937.51, 933.69, 929.88, 926.06, 922.26, 918.44, 914.63, 910.82, 907.02, 903.21, 899.39, 895.59, 891.77, 887.96, 884.15, 880.32, 876.51, 872.71, 868.89, 865.08, 861.28, 857.49, 853.68, 849.86, 846.04, 842.25, 838.43, 834.61, 830.82, 827.0, 823.19, 819.37, 815.56, 811.74, 807.94, 804.12, 800.31, 796.51, 792.69, 788.87, 785.06, 781.26, 777.45, 773.63, 769.82, 766.02, 762.2, 758.38, 754.57, 750.77, 746.96, 743.14, 739.34, 735.53, 731.71, 727.89, 724.08, 720.28, 716.46, 712.65, 708.85, 705.03, 701.22, 697.4, 693.6, 689.79, 685.97, 682.16, 678.34, 674.54, 670.72, 666.91, 663.11, 659.29, 655.48, 651.67, 647.85, 644.05, 640.23, 636.42, 632.62, 628.8, 624.99, 621.17, 617.37, 613.56, 609.74, 605.93, 602.11, 598.31, 594.5, 590.68, 586.88, 583.06, 579.25, 575.45, 571.64, 567.82, 564.01, 560.19, 556.39, 552.57, 548.76, 544.96, 541.14, 537.33, 533.51, 529.71, 525.9, 522.09, 518.27, 514.47, 510.65, 506.84, 503.02, 499.22, 495.41, 491.59, 487.78, 483.96, 480.16, 476.35, 472.53, 468.73, 464.91, 461.1, 457.3, 453.48, 449.67, 445.85, 442.04, 438.24, 434.42, 430.61, 426.81, 422.99, 419.18, 415.36, 411.56, 407.74, 403.93, 400.12, 396.3, 392.5, 388.69, 384.87, 381.07, 377.25, 373.44, 369.62, 365.82, 362.01, 358.19, 354.38, 350.58, 346.76, 342.95, 339.13, 335.33, 331.52, 327.7, 323.89, 320.09, 316.27, 312.46, 308.66, 304.84, 301.03, 297.21, 293.41, 289.59, 285.78, 281.97, 278.15, 274.35, 270.53, 266.72, 262.92, 259.1, 255.29, 251.49, 247.67, 243.86, 240.04, 236.23, 232.43, 228.61, 224.82, 221.01, 217.19, 213.38, 209.58, 205.76, 201.95, 198.13, 194.33, 190.52, 186.7, 182.9, 179.08, 175.27, 171.46, 167.64, 163.84, 160.02, 156.21, 152.41, 148.59, 144.78, 140.96, 137.16, 133.35, 129.53, 125.72, 121.92, 118.1, 114.29, 110.47, 106.67, 102.86, 99.04, 95.23, 91.43, 87.61, 83.8, 79.98, 76.18, 72.37, 68.55, 64.75, 60.93, 57.12, 53.3, 49.49, 45.69, 41.87, 38.06, 34.26, 30.44, 26.63, 22.81, 19.01, 15.2, 11.38, 7.57, 3.75, -0.05, -3.86, -7.68, -11.48, -15.3, -19.11, -22.91, -26.73, -30.54, -34.36, -38.17, -41.97, -45.79, -49.6, -53.4, -57.22, -61.03, -64.85, -68.66, -72.46, -76.28, -80.09, -83.91, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71, -87.71], y: [166.84, 166.84, 166.76, 166.7, 166.62, 166.55, 166.48, 166.41, 166.33, 166.27, 166.19, 166.12, 166.05, 165.98, 165.9, 165.84, 165.76, 165.69, 165.62, 165.55, 165.47, 165.41, 165.33, 165.26, 165.19, 165.12, 165.04, 164.98, 164.9, 164.83, 164.76, 164.69, 164.61, 164.55, 164.47, 164.4, 164.32, 164.26, 164.18, 164.12, 164.04, 163.97, 163.89, 163.83, 163.75, 163.68, 163.61, 163.54, 163.46, 163.4, 163.32, 163.25, 163.18, 163.11, 163.03, 162.97, 162.89, 162.82, 162.75, 162.68, 162.6, 162.54, 162.46, 162.39, 162.32, 162.25, 162.17, 162.11, 162.03, 161.95, 161.89, 161.81, 161.74, 161.67, 161.6, 161.52, 161.46, 161.38, 161.31, 161.23, 161.17, 161.09, 161.03, 160.95, 160.88, 160.8, 160.74, 160.66, 160.59, 160.52, 160.45, 160.37, 160.31, 160.23, 160.16, 160.09, 160.02, 159.94, 159.88, 159.8, 159.73, 159.66, 159.59, 159.51, 159.45, 159.37, 159.3, 159.23, 159.16, 159.08, 159.02, 158.94, 158.87, 158.8, 158.73, 158.65, 158.59, 158.51, 158.44, 158.37, 158.3, 158.22, 158.16, 158.08, 158.01, 157.94, 157.87, 157.79, 157.73, 157.65, 157.58, 157.51, 157.44, 157.36, 157.3, 157.22, 157.15, 157.07, 157.01, 156.93, 156.85, 156.79, 156.71, 156.64, 156.57, 156.5, 156.42, 156.36, 156.28, 156.21, 156.14, 156.07, 155.99, 155.93, 155.85, 155.78, 155.71, 155.64, 155.56, 155.5, 155.42, 155.35, 155.28, 155.21, 155.13, 155.07, 154.99, 154.92, 154.85, 154.78, 154.7, 154.64, 154.56, 154.49, 154.42, 154.35, 154.27, 154.21, 154.13, 154.06, 153.98, 153.92, 153.84, 153.78, 153.7, 153.63, 153.55, 153.49, 153.41, 153.34, 153.27, 153.2, 153.12, 153.06, 152.98, 152.91, 152.84, 152.77, 152.69, 152.63, 152.55, 152.48, 152.41, 152.34, 152.26, 152.19, 152.12, 152.04, 151.98, 151.9, 151.83, 151.76, 151.69, 151.61, 151.55, 151.47, 151.4, 151.33, 151.26, 151.18, 151.12, 151.04, 150.97, 150.9, 150.83, 150.75, 150.69, 150.61, 150.54, 150.46, 150.4, 150.32, 150.25, 150.18, 150.11, 150.03, 149.97, 149.89, 149.82, 149.75, 149.68, 149.6, 149.54, 149.46, 149.39, 149.32, 149.25, 149.17, 149.11, 149.03, 148.96, 148.89, 148.82, 148.74, 148.68, 148.6, 148.53, 148.46, 148.39, 148.31, 148.25, 148.17, 148.1, 148.03, 147.96, 147.88, 147.82, 147.74, 147.67, 147.6, 147.52, 147.45, 147.37, 147.31, 147.23, 147.17, 147.09, 147.02, 146.94, 146.88, 146.8, 146.73, 146.66, 146.59, 146.51, 146.45, 146.37, 146.3, 146.23, 146.16, 146.08, 146.02, 145.94, 145.87, 145.8, 145.73, 145.65, 145.59, 145.51, 145.44, 145.37, 145.3, 145.22, 145.16, 145.08, 145.01, 144.94, 144.87, 144.79, 144.73, 144.65, 144.58, 144.51, 144.44, 144.36, 144.3, 144.22, 144.15, 144.08, 144.01, 143.93, 143.87, 143.79, 143.72, 143.64, 143.58, 143.5, 143.44, 143.36, 143.29, 143.21, 143.15, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07, 143.07], duration: 16292, repeat: -1, ease: "Stepped", easeParams: [391], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerF, x: [-36.52, -36.52, -32.75, -28.98, -25.19, -21.42, -17.62, -13.85, -10.03, -6.28, -2.46, 1.29, 5.12, 8.92, 12.74, 16.55, 20.4, 24.15, 28.03, 31.86, 35.7, 39.48, 43.34, 47.12, 50.98, 54.79, 58.63, 62.44, 66.28, 70.12, 73.99, 77.78, 81.64, 85.46, 89.35, 93.2, 97.05, 100.89, 104.77, 108.64, 112.51, 116.34, 120.24, 124.09, 127.95, 131.8, 135.68, 139.56, 143.44, 147.3, 151.16, 155.03, 158.96, 162.77, 166.66, 170.55, 174.47, 178.33, 182.2, 186.07, 189.97, 193.79, 197.68, 201.48, 205.38, 209.18, 213.07, 216.9, 220.78, 224.58, 228.48, 232.31, 236.18, 240.04, 243.9, 247.75, 251.61, 255.49, 259.32, 263.18, 267.04, 270.93, 274.79, 278.65, 282.51, 286.36, 290.29, 294.18, 298.1, 301.97, 305.84, 309.71, 313.66, 317.51, 321.41, 325.23, 329.15, 332.96, 336.83, 340.68, 344.56, 348.39, 352.22, 356.05, 359.8, 363.44, 367.1, 370.7, 374.41, 378.01, 381.67, 385.35, 389.03, 392.66, 396.34, 400.02, 403.73, 407.38, 411.14, 414.96, 418.78, 422.65, 426.49, 430.34, 434.18, 438.04, 441.92, 445.76, 449.64, 453.5, 457.4, 461.26, 465.13, 469.03, 472.92, 476.87, 480.98, 484.99, 489.1, 493.13, 497.16, 501.09, 505.09, 509.07, 513.04, 516.94, 520.89, 524.79, 528.72, 532.59, 536.51, 540.38, 544.26, 548.1, 552.61, 557.87, 562.82, 567.28, 571.59, 575.77, 579.96, 584.03, 588.09, 592.11, 596.12, 600.11, 604.08, 608.02, 612.04, 615.93, 619.87, 623.77, 627.71, 631.6, 635.49, 639.39, 643.28, 647.13, 650.99, 654.89, 658.73, 662.55, 666.37, 670.17, 673.99, 677.79, 681.63, 685.4, 689.25, 693.05, 696.89, 700.66, 704.54, 708.34, 712.18, 715.98, 719.78, 723.65, 727.45, 731.28, 735.12, 738.95, 742.82, 746.65, 750.52, 754.35, 758.17, 762.0, 765.9, 769.73, 773.58, 777.41, 781.31, 785.16, 789.01, 792.87, 796.79, 800.65, 804.53, 808.39, 812.27, 816.13, 820.04, 823.87, 827.76, 831.62, 835.56, 839.37, 843.26, 847.15, 851.04, 854.9, 858.79, 862.66, 866.58, 870.44, 874.31, 878.18, 882.08, 885.97, 889.87, 893.72, 897.61, 901.49, 905.33, 909.21, 913.13, 917.01, 920.88, 924.74, 928.64, 932.52, 936.37, 940.23, 944.16, 948.01, 951.9, 955.78, 959.66, 963.55, 967.38, 971.29, 975.13, 979.04, 982.9, 986.76, 990.65, 994.52, 998.36, 1002.25, 1006.06, 1009.98, 1013.82, 1017.67, 1021.54, 1025.41, 1029.28, 1033.1, 1036.97, 1040.82, 1044.69, 1048.54, 1052.36, 1056.24, 1060.09, 1063.89, 1067.77, 1071.57, 1075.45, 1079.28, 1083.11, 1086.94, 1090.8, 1094.63, 1098.44, 1102.29, 1106.08, 1109.91, 1113.78, 1117.63, 1121.46, 1125.33, 1129.17, 1133.06, 1136.9, 1140.81, 1144.65, 1148.53, 1152.38, 1156.26, 1160.14, 1164.06, 1167.95, 1171.82, 1175.69, 1179.61, 1183.47, 1187.38, 1191.24, 1195.12, 1198.97, 1202.87, 1206.75, 1210.62, 1214.46, 1218.33, 1222.2, 1226.06, 1229.87, 1233.73, 1237.59, 1241.42, 1245.23, 1249.08, 1252.9, 1256.73, 1260.47, 1264.29, 1268.06, 1271.94, 1275.78, 1279.62, 1283.53, 1287.37, 1291.26, 1295.09, 1298.93, 1302.82, 1306.58, 1310.3, 1313.97, 1317.68, 1321.37, 1325.09, 1328.75, 1332.47, 1336.19, 1339.9, 1343.62, 1347.36, 1351.08, 1354.82, 1358.54, 1362.33, 1366.04, 1369.83, 1373.63, 1377.44, 1381.26, 1385.01, 1388.75, 1392.47, 1396.24, 1399.97, 1403.76, 1407.52, 1411.27, 1415.06, 1418.84, 1422.65, 1426.43, 1430.27, 1434.08, 1438.0, 1441.94, 1446.05, 1450.06, 1454.12, 1458.09, 1462.07, 1466.03, 1470.01, 1473.92, 1477.83, 1481.71, 1485.66, 1489.5, 1493.43, 1497.18, 1500.94, 1504.65, 1508.36, 1512.12, 1515.83, 1519.54, 1523.33, 1527.07, 1530.85, 1534.62, 1538.43, 1542.25, 1546.07, 1549.69, 1553.34, 1557.04, 1560.69, 1564.4, 1567.89, 1570.89, 1574.94, 1578.9, 1582.87, 1586.76, 1590.73, 1594.8, 1598.92, 1603.02, 1607.15, 1611.16, 1615.27, 1619.3, 1623.36, 1627.37, 1631.38, 1635.35, 1639.34, 1643.34, 1647.33, 1651.3, 1655.25, 1659.17, 1663.14, 1667.07, 1670.99, 1674.92, 1678.85, 1682.75, 1686.63, 1690.53, 1694.44, 1698.34, 1702.2, 1706.11, 1709.96, 1713.82, 1717.68, 1721.51, 1725.37, 1729.26, 1733.09, 1736.9, 1740.79, 1744.63, 1748.46, 1752.22, 1756.09, 1759.9, 1763.72, 1767.55, 1771.34, 1775.13, 1778.92, 1782.66, 1786.45, 1790.24, 1794.03, 1797.78, 1801.59, 1805.33, 1809.08, 1812.85, 1816.66, 1820.4, 1824.17, 1827.94, 1831.76, 1835.48, 1839.3, 1843.02, 1846.79, 1850.56, 1854.36, 1858.08, 1861.88, 1865.63, 1869.42, 1873.14, 1876.94, 1880.69, 1884.44, 1888.19, 1892.01, 1895.76, 1899.54, 1903.24, 1907.02, 1910.8, 1914.57, 1918.3, 1922.08, 1925.81, 1929.58, 1933.34, 1937.07, 1940.83, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91, 1960.91], y: [276.62, 276.62, 275.79, 274.94, 274.14, 273.31, 272.51, 271.67, 270.93, 270.16, 269.41, 268.63, 267.89, 267.23, 266.48, 265.81, 265.11, 264.45, 263.81, 263.19, 262.56, 261.95, 261.38, 260.79, 260.2, 259.66, 259.16, 258.61, 258.11, 257.61, 257.16, 256.68, 256.23, 255.8, 255.4, 255.02, 254.64, 254.26, 253.93, 253.59, 253.27, 252.96, 252.68, 252.42, 252.17, 251.91, 251.7, 251.49, 251.28, 251.15, 251.02, 250.89, 250.77, 250.67, 250.58, 250.5, 250.46, 250.45, 250.44, 250.43, 250.46, 250.48, 250.52, 250.61, 250.65, 250.74, 250.77, 250.91, 251.03, 251.12, 251.28, 251.42, 251.53, 251.72, 251.91, 252.09, 252.28, 252.52, 252.78, 252.97, 253.28, 253.51, 253.81, 254.12, 254.44, 254.83, 255.16, 255.51, 255.92, 256.35, 256.79, 257.22, 257.67, 258.18, 258.66, 259.12, 259.64, 260.18, 260.74, 261.25, 261.8, 262.38, 262.97, 263.55, 264.12, 264.69, 265.3, 265.82, 266.42, 266.94, 267.56, 268.1, 268.63, 269.2, 269.75, 270.3, 270.88, 271.38, 271.94, 272.41, 272.87, 273.3, 273.69, 274.06, 274.45, 274.76, 275.0, 275.26, 275.5, 275.69, 275.85, 276.04, 276.14, 276.19, 276.22, 276.23, 276.2, 276.11, 275.97, 275.8, 275.62, 275.38, 275.18, 274.91, 274.64, 274.37, 274.06, 273.76, 273.41, 273.07, 272.72, 272.38, 272.06, 271.68, 271.24, 270.68, 270.11, 269.69, 269.24, 268.79, 268.34, 267.89, 267.45, 267.04, 266.62, 266.17, 265.78, 265.35, 264.94, 264.53, 264.09, 263.69, 263.25, 262.85, 262.44, 262.04, 261.62, 261.25, 260.8, 260.38, 260.0, 259.57, 259.16, 258.81, 258.38, 258.03, 257.64, 257.25, 256.87, 256.51, 256.13, 255.74, 255.41, 255.06, 254.68, 254.33, 253.98, 253.65, 253.3, 252.99, 252.61, 252.31, 251.98, 251.68, 251.34, 251.03, 250.74, 250.43, 250.15, 249.84, 249.59, 249.28, 249.0, 248.75, 248.49, 248.23, 248.0, 247.74, 247.53, 247.4, 247.19, 247.06, 246.9, 246.72, 246.62, 246.5, 246.39, 246.28, 246.19, 246.11, 246.02, 246.01, 245.93, 245.92, 245.88, 245.87, 245.86, 245.84, 245.88, 245.92, 245.96, 246.02, 246.06, 246.17, 246.24, 246.34, 246.43, 246.55, 246.66, 246.84, 247.0, 247.12, 247.3, 247.49, 247.7, 247.89, 248.12, 248.36, 248.59, 248.83, 249.09, 249.37, 249.62, 249.92, 250.23, 250.53, 250.89, 251.2, 251.59, 251.95, 252.28, 252.69, 253.08, 253.46, 253.89, 254.33, 254.76, 255.22, 255.65, 256.16, 256.59, 257.1, 257.56, 258.12, 258.62, 259.16, 259.72, 260.25, 260.81, 261.38, 261.98, 262.56, 263.19, 263.76, 264.43, 265.06, 265.67, 266.25, 266.81, 267.31, 267.78, 268.2, 268.6, 268.95, 269.34, 269.62, 269.88, 270.12, 270.31, 270.42, 270.53, 270.62, 270.64, 270.63, 270.62, 270.6, 270.45, 270.3, 270.17, 269.95, 269.69, 269.42, 269.09, 268.75, 268.38, 267.92, 267.47, 267.01, 266.47, 265.88, 265.31, 264.69, 264.01, 263.31, 262.56, 261.81, 261.06, 260.19, 259.34, 258.69, 258.19, 257.69, 257.2, 256.7, 256.18, 255.68, 255.17, 254.64, 254.12, 253.62, 253.16, 252.67, 252.12, 251.62, 251.17, 250.67, 250.18, 249.68, 249.19, 248.74, 248.25, 247.8, 247.31, 246.83, 246.34, 245.86, 245.39, 244.96, 244.53, 244.09, 243.64, 243.27, 242.87, 242.5, 242.15, 241.83, 241.5, 241.15, 240.88, 240.65, 240.49, 240.31, 240.21, 240.17, 240.18, 240.15, 240.06, 239.94, 239.87, 239.73, 239.54, 239.4, 239.24, 239.08, 238.87, 238.69, 238.5, 238.27, 238.06, 237.87, 237.69, 237.52, 237.31, 237.15, 236.97, 236.81, 236.69, 236.54, 236.46, 236.34, 236.37, 236.39, 236.39, 236.44, 236.47, 236.52, 236.79, 237.89, 237.36, 237.12, 237.25, 237.43, 237.67, 237.72, 237.84, 237.95, 238.12, 238.34, 238.56, 238.86, 239.14, 239.46, 239.81, 240.16, 240.54, 240.96, 241.39, 241.81, 242.31, 242.77, 243.3, 243.8, 244.33, 244.84, 245.38, 245.91, 246.51, 247.06, 247.67, 248.28, 248.88, 249.51, 250.11, 250.74, 251.37, 252.01, 252.71, 253.34, 254.02, 254.73, 255.38, 256.06, 256.76, 257.48, 258.16, 258.91, 259.56, 260.35, 261.06, 261.79, 262.53, 263.25, 264.01, 264.75, 265.49, 266.22, 266.98, 267.75, 268.51, 269.29, 270.09, 270.87, 271.63, 272.44, 273.25, 274.03, 274.87, 275.64, 276.49, 277.3, 278.1, 278.95, 279.8, 280.64, 281.54, 282.38, 283.23, 284.09, 284.97, 285.85, 286.74, 287.63, 288.51, 289.46, 290.37, 291.3, 292.23, 293.16, 294.12, 295.05, 296.0, 296.94, 297.94, 298.91, 299.91, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03, 290.03], duration: 29708, repeat: -1, ease: "Stepped", easeParams: [713], interpolation: "linear" });
		this.tweens.add({ targets: underwaterSwimmerF3, x: [-27.46, -27.46, -23.69, -19.92, -16.13, -12.36, -8.56, -4.79, -0.97, 2.78, 6.6, 10.35, 14.18, 17.98, 21.8, 25.61, 29.46, 33.21, 37.09, 40.92, 44.76, 48.54, 52.4, 56.18, 60.04, 63.85, 67.69, 71.5, 75.34, 79.18, 83.05, 86.84, 90.7, 94.52, 98.41, 102.26, 106.11, 109.95, 113.83, 117.7, 121.57, 125.4, 129.3, 133.15, 137.01, 140.86, 144.74, 148.62, 152.5, 156.36, 160.22, 164.09, 168.02, 171.83, 175.72, 179.61, 183.53, 187.39, 191.26, 195.13, 199.03, 202.85, 206.74, 210.54, 214.44, 218.24, 222.13, 225.96, 229.84, 233.64, 237.54, 241.37, 245.24, 249.1, 252.96, 256.81, 260.67, 264.55, 268.38, 272.24, 276.1, 279.99, 283.85, 287.71, 291.57, 295.42, 299.35, 303.24, 307.16, 311.03, 314.9, 318.77, 322.72, 326.57, 330.47, 334.29, 338.21, 342.02, 345.89, 349.74, 353.62, 357.45, 361.28, 365.11, 368.86, 372.5, 376.16, 379.76, 383.47, 387.07, 390.73, 394.41, 398.09, 401.72, 405.4, 409.08, 412.79, 416.44, 420.2, 424.02, 427.84, 431.71, 435.55, 439.4, 443.24, 447.1, 450.98, 454.82, 458.7, 462.56, 466.46, 470.32, 474.19, 478.09, 481.98, 485.93, 490.04, 494.05, 498.16, 502.19, 506.22, 510.15, 514.15, 518.13, 522.1, 526.0, 529.95, 533.85, 537.78, 541.65, 545.57, 549.44, 553.32, 557.16, 561.67, 566.93, 571.88, 576.34, 580.65, 584.83, 589.02, 593.09, 597.15, 601.17, 605.18, 609.17, 613.14, 617.08, 621.1, 624.99, 628.93, 632.83, 636.77, 640.66, 644.55, 648.45, 652.34, 656.19, 660.05, 663.95, 667.79, 671.61, 675.43, 679.23, 683.05, 686.85, 690.69, 694.46, 698.31, 702.11, 705.95, 709.72, 713.6, 717.4, 721.24, 725.04, 728.84, 732.71, 736.51, 740.34, 744.18, 748.01, 751.88, 755.71, 759.58, 763.41, 767.23, 771.06, 774.96, 778.79, 782.64, 786.47, 790.37, 794.22, 798.07, 801.93, 805.85, 809.71, 813.59, 817.45, 821.33, 825.19, 829.1, 832.93, 836.82, 840.68, 844.62, 848.43, 852.32, 856.21, 860.1, 863.96, 867.85, 871.72, 875.64, 879.5, 883.37, 887.24, 891.14, 895.03, 898.93, 902.78, 906.67, 910.55, 914.39, 918.27, 922.19, 926.07, 929.94, 933.8, 937.7, 941.58, 945.43, 949.29, 953.22, 957.07, 960.96, 964.84, 968.72, 972.61, 976.44, 980.35, 984.19, 988.1, 991.96, 995.82, 999.71, 1003.58, 1007.42, 1011.31, 1015.12, 1019.04, 1022.88, 1026.73, 1030.6, 1034.47, 1038.34, 1042.16, 1046.03, 1049.88, 1053.75, 1057.6, 1061.42, 1065.3, 1069.15, 1072.95, 1076.83, 1080.63, 1084.51, 1088.34, 1092.17, 1096.0, 1099.86, 1103.69, 1107.5, 1111.35, 1115.14, 1118.97, 1122.84, 1126.69, 1130.52, 1134.39, 1138.23, 1142.12, 1145.96, 1149.87, 1153.71, 1157.59, 1161.44, 1165.32, 1169.2, 1173.12, 1177.01, 1180.88, 1184.75, 1188.67, 1192.53, 1196.44, 1200.3, 1204.18, 1208.03, 1211.93, 1215.81, 1219.68, 1223.52, 1227.39, 1231.26, 1235.12, 1238.93, 1242.79, 1246.65, 1250.48, 1254.29, 1258.14, 1261.96, 1265.79, 1269.53, 1273.35, 1277.12, 1281.0, 1284.84, 1288.68, 1292.59, 1296.43, 1300.32, 1304.15, 1307.99, 1311.88, 1315.64, 1319.36, 1323.03, 1326.74, 1330.43, 1334.15, 1337.81, 1341.53, 1345.25, 1348.96, 1352.68, 1356.42, 1360.14, 1363.88, 1367.6, 1371.39, 1375.1, 1378.89, 1382.69, 1386.5, 1390.32, 1394.07, 1397.81, 1401.53, 1405.3, 1409.03, 1412.82, 1416.58, 1420.33, 1424.12, 1427.9, 1431.71, 1435.49, 1439.33, 1443.14, 1447.06, 1451.0, 1455.11, 1459.12, 1463.18, 1467.15, 1471.13, 1475.09, 1479.07, 1482.98, 1486.89, 1490.77, 1494.72, 1498.56, 1502.49, 1506.24, 1510.0, 1513.71, 1517.42, 1521.18, 1524.89, 1528.6, 1532.39, 1536.13, 1539.91, 1543.68, 1547.49, 1551.31, 1555.13, 1558.75, 1562.4, 1566.1, 1569.75, 1573.46, 1576.95, 1579.95, 1584.0, 1587.96, 1591.93, 1595.82, 1599.79, 1603.86, 1607.98, 1612.08, 1616.21, 1620.22, 1624.33, 1628.36, 1632.42, 1636.43, 1640.44, 1644.41, 1648.4, 1652.4, 1656.39, 1660.36, 1664.31, 1668.23, 1672.2, 1676.13, 1680.05, 1683.98, 1687.91, 1691.81, 1695.69, 1699.59, 1703.5, 1707.4, 1711.26, 1715.17, 1719.02, 1722.88, 1726.74, 1730.57, 1734.43, 1738.32, 1742.15, 1745.96, 1749.85, 1753.69, 1757.52, 1761.28, 1765.15, 1768.96, 1772.78, 1776.61, 1780.4, 1784.19, 1787.98, 1791.72, 1795.51, 1799.3, 1803.09, 1806.84, 1810.65, 1814.39, 1818.14, 1821.91, 1825.72, 1829.46, 1833.23, 1837.0, 1840.82, 1844.54, 1848.36, 1852.08, 1855.85, 1859.62, 1863.42, 1867.14, 1870.94, 1874.69, 1878.48, 1882.2, 1886.0, 1889.75, 1893.5, 1897.25, 1901.07, 1904.82, 1908.6, 1912.3, 1916.08, 1919.86, 1923.63, 1927.36, 1931.14, 1934.87, 1938.64, 1942.4, 1946.13, 1949.89, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97, 1969.97], y: [234.68, 234.68, 233.84, 233.0, 232.2, 231.36, 230.57, 229.72, 228.98, 228.21, 227.46, 226.69, 225.95, 225.28, 224.53, 223.86, 223.16, 222.51, 221.86, 221.24, 220.61, 220.01, 219.44, 218.84, 218.26, 217.71, 217.21, 216.66, 216.16, 215.66, 215.21, 214.73, 214.28, 213.85, 213.45, 213.07, 212.69, 212.31, 211.98, 211.65, 211.32, 211.01, 210.73, 210.47, 210.22, 209.96, 209.75, 209.54, 209.34, 209.2, 209.07, 208.94, 208.82, 208.72, 208.63, 208.55, 208.51, 208.5, 208.49, 208.48, 208.51, 208.53, 208.57, 208.66, 208.7, 208.79, 208.82, 208.96, 209.08, 209.17, 209.33, 209.47, 209.58, 209.77, 209.96, 210.14, 210.33, 210.57, 210.83, 211.02, 211.33, 211.56, 211.87, 212.18, 212.49, 212.88, 213.21, 213.56, 213.97, 214.4, 214.84, 215.27, 215.72, 216.23, 216.71, 217.17, 217.7, 218.23, 218.79, 219.3, 219.85, 220.44, 221.02, 221.6, 222.17, 222.74, 223.35, 223.88, 224.47, 224.99, 225.61, 226.15, 226.69, 227.26, 227.81, 228.35, 228.94, 229.44, 230.0, 230.46, 230.92, 231.35, 231.74, 232.12, 232.51, 232.82, 233.05, 233.32, 233.55, 233.74, 233.9, 234.09, 234.2, 234.24, 234.27, 234.28, 234.26, 234.16, 234.02, 233.85, 233.68, 233.44, 233.23, 232.96, 232.7, 232.42, 232.11, 231.82, 231.46, 231.13, 230.77, 230.44, 230.11, 229.73, 229.29, 228.73, 228.16, 227.74, 227.29, 226.84, 226.39, 225.95, 225.51, 225.09, 224.68, 224.22, 223.83, 223.4, 222.99, 222.58, 222.14, 221.74, 221.3, 220.9, 220.49, 220.09, 219.68, 219.3, 218.85, 218.44, 218.06, 217.63, 217.21, 216.86, 216.43, 216.08, 215.7, 215.3, 214.92, 214.57, 214.19, 213.79, 213.46, 213.11, 212.73, 212.38, 212.03, 211.7, 211.35, 211.04, 210.66, 210.36, 210.03, 209.73, 209.39, 209.09, 208.79, 208.48, 208.2, 207.9, 207.64, 207.34, 207.05, 206.8, 206.54, 206.28, 206.05, 205.79, 205.58, 205.45, 205.24, 205.11, 204.95, 204.77, 204.68, 204.55, 204.44, 204.33, 204.24, 204.16, 204.07, 204.06, 203.98, 203.97, 203.93, 203.92, 203.91, 203.9, 203.93, 203.97, 204.01, 204.07, 204.11, 204.22, 204.29, 204.4, 204.48, 204.6, 204.71, 204.89, 205.05, 205.17, 205.35, 205.54, 205.75, 205.94, 206.17, 206.41, 206.64, 206.88, 207.14, 207.42, 207.68, 207.97, 208.28, 208.59, 208.94, 209.25, 209.64, 210.0, 210.34, 210.74, 211.13, 211.51, 211.94, 212.38, 212.81, 213.27, 213.7, 214.21, 214.64, 215.15, 215.61, 216.17, 216.68, 217.21, 217.77, 218.3, 218.86, 219.44, 220.03, 220.61, 221.24, 221.82, 222.48, 223.11, 223.72, 224.31, 224.86, 225.37, 225.83, 226.26, 226.65, 227.01, 227.39, 227.67, 227.94, 228.17, 228.36, 228.47, 228.58, 228.67, 228.7, 228.69, 228.68, 228.65, 228.51, 228.35, 228.22, 228.01, 227.75, 227.47, 227.14, 226.81, 226.43, 225.97, 225.52, 225.07, 224.52, 223.94, 223.36, 222.74, 222.07, 221.37, 220.62, 219.87, 219.11, 218.24, 217.39, 216.74, 216.24, 215.74, 215.26, 214.76, 214.23, 213.73, 213.22, 212.69, 212.17, 211.68, 211.21, 210.72, 210.18, 209.68, 209.22, 208.72, 208.23, 207.73, 207.24, 206.79, 206.3, 205.85, 205.36, 204.88, 204.39, 203.91, 203.44, 203.01, 202.59, 202.14, 201.69, 201.32, 200.92, 200.55, 200.2, 199.88, 199.55, 199.2, 198.93, 198.7, 198.54, 198.36, 198.26, 198.22, 198.23, 198.2, 198.11, 197.99, 197.92, 197.78, 197.59, 197.45, 197.29, 197.13, 196.92, 196.74, 196.56, 196.32, 196.12, 195.92, 195.74, 195.57, 195.37, 195.2, 195.02, 194.87, 194.74, 194.59, 194.51, 194.4, 194.42, 194.44, 194.44, 194.49, 194.52, 194.57, 194.84, 195.94, 195.41, 195.17, 195.3, 195.48, 195.72, 195.77, 195.9, 196.0, 196.17, 196.39, 196.62, 196.91, 197.19, 197.51, 197.86, 198.21, 198.59, 199.01, 199.44, 199.87, 200.37, 200.82, 201.35, 201.85, 202.38, 202.9, 203.43, 203.96, 204.56, 205.12, 205.72, 206.33, 206.93, 207.56, 208.16, 208.79, 209.42, 210.06, 210.76, 211.39, 212.07, 212.78, 213.43, 214.11, 214.82, 215.53, 216.21, 216.96, 217.62, 218.4, 219.11, 219.84, 220.58, 221.31, 222.07, 222.8, 223.54, 224.27, 225.03, 225.81, 226.57, 227.34, 228.14, 228.92, 229.69, 230.49, 231.3, 232.08, 232.92, 233.7, 234.54, 235.35, 236.15, 237.01, 237.85, 238.7, 239.59, 240.44, 241.28, 242.14, 243.02, 243.9, 244.79, 245.69, 246.57, 247.51, 248.42, 249.35, 250.28, 251.21, 252.17, 253.1, 254.06, 254.99, 256.0, 256.96, 257.96, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08, 248.08], duration: 29708, repeat: -1, ease: "Stepped", easeParams: [713], interpolation: "linear" });
		// Creating animations ends here

		// Setting all interactives sprites starts here
		underwaterClickMe.setInteractive({ pixelPerfect: true, useHandCursor: true });
		underwaterClickMe2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		// All interactive events end here

		playMusic(this, "underwater_music");

		super.createContent(190, 520);
	}
}
