import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_CAVE, SCENE_ROOM_MINE, SCENE_ROOM_PLAZA } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class CaveScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CAVE, "Underground Pool");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cave",
			paths: ["assets/world/rooms/cave/cave.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "cave_walking_trigger",
			paths: ["assets/world/rooms/cave/cave_walking_trigger.png"]
		});
	}

	createContent() {
		// caveBackground
		const caveBackground = this.add.image(-7.9, -20.4, "cave", "caveBackgroundIdle0001");
		caveBackground.setOrigin(0, 0);

		// caveBackground2
		const caveBackground2 = this.add.sprite(340.9764, 335.4, "cave", "caveBackground2Idle0001");
		caveBackground2.setOrigin(0, 0);

		// caveBackground3
		const caveBackground3 = this.add.sprite(409.1376, 266.4, "cave", "caveBackground3Idle0001");
		caveBackground3.setOrigin(0, 0);

		// caveBackground4
		const caveBackground4 = this.add.sprite(395.9295, 363.4, "cave", "caveBackground4Idle0001");
		caveBackground4.setOrigin(0, 0);

		// caveBackground5
		const caveBackground5 = this.add.sprite(558, 220.369, "cave", "caveBackground5Idle0001");
		caveBackground5.setOrigin(0, 0);

		// caveBackground6
		const caveBackground6 = this.add.sprite(786, 220.369, "cave", "caveBackground6Idle0001");
		caveBackground6.setOrigin(0, 0);

		// caveBackground7
		const caveBackground7 = this.add.sprite(1034, 220.369, "cave", "caveBackground7Idle0001");
		caveBackground7.setOrigin(0, 0);

		// caveBackground8
		const caveBackground8 = this.add.sprite(364.0194, 207.92, "cave", "caveBackground8Idle0001");
		caveBackground8.setOrigin(0, 0);

		// caveBackground8Cover
		const caveBackground8Cover = this.add.image(510.9, 259.6, "cave", "caveBackground8CoverIdle0001");
		caveBackground8Cover.setOrigin(0, 0);

		// cave57
		const cave57 = this.add.image(662.4654, 451.2, "cave", "DefineSprite_57");
		cave57.setOrigin(0, 0);
		cave57.scaleX = 1.0268;
		cave57.scaleY = 1.031;
		cave57.setTint(0xff8000);
		cave57.setDepth(225345);

		// cave572
		const cave572 = this.add.image(699.2571, 448.4425, "cave", "DefineSprite_57");
		cave572.setOrigin(0, 0);
		cave572.scaleX = 1.026;
		cave572.scaleY = 1.0302;
		cave572.angle = 14.7913;
		cave572.setTint(0xffff00);
		cave572.setDepth(227363);

		// cave573
		const cave573 = this.add.image(929.2132, 435.7247, "cave", "DefineSprite_57");
		cave573.setOrigin(0, 0);
		cave573.scaleX = 1.0261;
		cave573.scaleY = 1.0303;
		cave573.angle = 12.8063;
		cave573.setTint(0xff8000);
		cave573.setDepth(221478);

		// cave59
		const cave59 = this.add.image(371.2, 282.3, "cave", "DefineSprite_59");
		cave59.setOrigin(0, 0);
		cave59.setDepth(142210);

		// cave61
		const cave61 = this.add.image(307.4, 698.1, "cave", "DefineSprite_61");
		cave61.setOrigin(0, 0);
		cave61.setDepth(376170);

		// cave63
		const cave63 = this.add.image(280, 730.9, "cave", "DefineSprite_63");
		cave63.setOrigin(0, 0);
		cave63.setDepth(393156);

		// cave65
		const cave65 = this.add.image(-22.4, -4.8, "cave", "DefineSprite_65");
		cave65.setOrigin(0, 0);
		cave65.setDepth(371678);

		// cave67
		const cave67 = this.add.image(1367.8, 706.6, "cave", "DefineSprite_67");
		cave67.setOrigin(0, 0);
		cave67.setDepth(414683);

		// cave68
		const cave68 = this.add.image(350.0336, 396.7688, "cave", "DefineShape_68");
		cave68.setOrigin(0, 0);
		cave68.scaleX = 0.9949;
		cave68.scaleY = 0.9961;
		cave68.angle = -1.0545;
		cave68.setDepth(243215);

		// cave70
		const cave70 = this.add.image(345.7, 450.5, "cave", "DefineSprite_70");
		cave70.setOrigin(0, 0);
		cave70.setDepth(243216);

		// caveBoilerBtn
		const caveBoilerBtn = this.add.zone(169.05, 459, 142.5, 346.2);
		caveBoilerBtn.setDepth(229084);

		// caveBoilerBtnDownOverUp
		const caveBoilerBtnDownOverUp = this.add.image(106.3, 310.2, "cave", "Shape_71");
		caveBoilerBtnDownOverUp.setOrigin(0, 0);
		caveBoilerBtnDownOverUp.setDepth(229084);

		// caveBoilerBtnUp
		const caveBoilerBtnUp = this.add.image(125.5, 314.8, "cave", "Shape_72");
		caveBoilerBtnUp.setOrigin(0, 0);
		caveBoilerBtnUp.setDepth(229084);

		// caveBoilerBtnDownOver
		const caveBoilerBtnDownOver = this.add.image(112.2, 326.7, "cave", "Shape_74");
		caveBoilerBtnDownOver.setOrigin(0, 0);
		caveBoilerBtnDownOver.visible = false;
		caveBoilerBtnDownOver.setDepth(229084);

		// caveBoilerBtnDownOverUp2
		const caveBoilerBtnDownOverUp2 = this.add.image(97.8, 285.9, "cave", "Shape_73");
		caveBoilerBtnDownOverUp2.setOrigin(0, 0);
		caveBoilerBtnDownOverUp2.setDepth(229084);

		// cavePlazaBtn
		const cavePlazaBtn = this.add.image(1263.9, 96, "cave", "Shape_22");
		cavePlazaBtn.setOrigin(0, 0);
		cavePlazaBtn.alpha = 0.001;
		cavePlazaBtn.setDepth(48631);

		// cave78
		const cave78 = this.add.image(310.6, 698.5, "cave", "Merged_78");
		cave78.setOrigin(0, 0);
		cave78.setDepth(419396);

		// cave90
		const cave90 = this.add.image(408.9, 599.7, "cave", "Merged_90");
		cave90.setOrigin(0, 0);
		cave90.setDepth(343402);

		// cave102
		const cave102 = this.add.image(408.4, 686.6, "cave", "DefineSprite_102");
		cave102.setOrigin(0, 0);
		cave102.setDepth(357396);

		// cave104
		const cave104 = this.add.image(310.3, 819.1, "cave", "DefineSprite_104");
		cave104.setOrigin(0, 0);
		cave104.setDepth(420397);

		// caveForeground
		const caveForeground = this.add.image(-22.4, 141.8, "cave", "DefineSprite_106");
		caveForeground.setOrigin(0, 0);
		caveForeground.setDepth(FOREGROUND_DEPTH);

		// caveWalkingTrigger
		const caveWalkingTrigger = this.add.image(760, 480, "cave_walking_trigger");
		caveWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "cave_walking_trigger");

		// caveMineExit
		const caveMineExit = this.add.image(1341.0834, 580.1579, "cave", "DefineSprite_108");
		caveMineExit.setOrigin(0, 0);
		caveMineExit.scaleX = 1.0011;
		caveMineExit.scaleY = 0.4293;
		caveMineExit.alpha = 0.001;
		this.triggers.push([caveMineExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_MINE, 308, 554);
		}]);

		// caveBoilerExit
		const caveBoilerExit = this.add.image(87.0089, 537.8391, "cave", "DefineSprite_110");
		caveBoilerExit.setOrigin(0, 0);
		caveBoilerExit.alpha = 0.001;
		this.triggers.push([caveBoilerExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BOILER_ROOM, 624, 616);
		}]);

		// cavePlazaExit
		const cavePlazaExit = this.add.image(1167.3095, 515.157, "cave", "DefineSprite_112");
		cavePlazaExit.setOrigin(0, 0);
		cavePlazaExit.alpha = 0.001;
		this.triggers.push([cavePlazaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PLAZA, 582, 588);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground2Idle",
			"phaserAnimationKey": "caveBackground2IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground2Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground2Random52Fish1",
			"phaserAnimationKey": "caveBackground2Random52Fish1Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground2Random52Fish1",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground3Idle",
			"phaserAnimationKey": "caveBackground3IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground3Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground3Random52Fish2",
			"phaserAnimationKey": "caveBackground3Random52Fish2Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground3Random52Fish2",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground4Idle",
			"phaserAnimationKey": "caveBackground4IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground4Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground4Random52Crab1",
			"phaserAnimationKey": "caveBackground4Random52Crab1Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground4Random52Crab1",
			"frames": Array.from({ length: 234 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground5Idle",
			"phaserAnimationKey": "caveBackground5IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground5Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground5Random52Bubble1",
			"phaserAnimationKey": "caveBackground5Random52Bubble1Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground5Random52Bubble1",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground6Idle",
			"phaserAnimationKey": "caveBackground6IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground6Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground6Random52Bubble2",
			"phaserAnimationKey": "caveBackground6Random52Bubble2Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground6Random52Bubble2",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground7Idle",
			"phaserAnimationKey": "caveBackground7IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground7Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground7Random52Bubble3",
			"phaserAnimationKey": "caveBackground7Random52Bubble3Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground7Random52Bubble3",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground8Idle",
			"phaserAnimationKey": "caveBackground8IdlePlay",
			"textureKey": "cave",
			"framePrefix": "caveBackground8Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "caveBackground8Random52Crab2",
			"phaserAnimationKey": "caveBackground8Random52Crab2Play",
			"textureKey": "cave",
			"framePrefix": "caveBackground8Random52Crab2",
			"frames": Array.from({ length: 234 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		caveBackground2.play("caveBackground2IdlePlay");
		caveBackground3.play("caveBackground3IdlePlay");
		caveBackground4.play("caveBackground4IdlePlay");
		caveBackground5.play("caveBackground5IdlePlay");
		caveBackground6.play("caveBackground6IdlePlay");
		caveBackground7.play("caveBackground7IdlePlay");
		caveBackground8.play("caveBackground8IdlePlay");

		const caveRandom52 = [
			() => {
				caveBackground2.chain();
				caveBackground2.play("caveBackground2Random52Fish1Play");
				caveBackground2.chain({ key: "caveBackground2IdlePlay", startFrame: 4 });
			},
			() => {
				caveBackground3.chain();
				caveBackground3.play("caveBackground3Random52Fish2Play");
				caveBackground3.chain({ key: "caveBackground3IdlePlay", startFrame: 4 });
			},
			() => {
				caveBackground4.chain();
				caveBackground4.play("caveBackground4Random52Crab1Play");
				caveBackground4.chain({ key: "caveBackground4IdlePlay", startFrame: 2 });
			},
			() => {
				caveBackground5.chain();
				caveBackground5.play("caveBackground5Random52Bubble1Play");
				caveBackground5.chain({ key: "caveBackground5IdlePlay", startFrame: 0 });
			},
			() => {
				caveBackground6.chain();
				caveBackground6.play("caveBackground6Random52Bubble2Play");
				caveBackground6.chain({ key: "caveBackground6IdlePlay", startFrame: 0 });
			},
			() => {
				caveBackground7.chain();
				caveBackground7.play("caveBackground7Random52Bubble3Play");
				caveBackground7.chain({ key: "caveBackground7IdlePlay", startFrame: 0 });
			},
			() => {
				caveBackground8.chain();
				caveBackground8.play("caveBackground8Random52Crab2Play");
				caveBackground8.chain({ key: "caveBackground8IdlePlay", startFrame: 2 });
			},
		];
		const caveRandom52Timer = this.time.addEvent({ delay: 4500, loop: true, callback: () => {
			caveRandom52[Math.floor(Math.random() * caveRandom52.length)]();
			caveRandom52Timer.delay = 4500 + Math.random() * 10000;
		} });
		// Creating animations ends here

		// Setting all interactives sprites starts here
		caveBoilerBtn.setInteractive({ useHandCursor: true });
		cavePlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		caveBoilerBtn.on("pointerover", () => {
			caveBoilerBtnUp.visible = false;
			caveBoilerBtnDownOver.visible = true;
		});

		caveBoilerBtn.on("pointerout", () => {
			caveBoilerBtnUp.visible = true;
			caveBoilerBtnDownOver.visible = false;
		});

		caveBoilerBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(190, 600);
		});

		cavePlazaBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1266, 572);
		});
		// All interactive events end here

		super.createContent(780, 700);
	}
}
