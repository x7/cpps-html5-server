import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_CAVE, SCENE_ROOM_FOREST, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PIZZA_PARLOR, SCENE_ROOM_PLAZA, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_STAGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class PlazaScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PLAZA, "Plaza");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "plaza",
			paths: ["assets/world/rooms/plaza/plaza.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "plaza_music",
			paths: ["assets/world/rooms/plaza/plaza_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "plaza_walking_trigger",
			paths: ["assets/world/rooms/plaza/plaza_walking_trigger.png"]
		});
	}

	createContent() {
		// plazaBackground
		const plazaBackground = this.add.image(-20.9, -53.1674, "plaza", "plazaBackgroundIdle0001");
		plazaBackground.setOrigin(0, 0);

		// plazaBackground2
		const plazaBackground2 = this.add.sprite(630.6, 123.3, "plaza", "plazaBackground2Idle0001");
		plazaBackground2.setOrigin(0, 0);

		// plazaBackground2Cover
		const plazaBackground2Cover = this.add.image(523.5328, -53.1674, "plaza", "plazaBackground2CoverIdle0001");
		plazaBackground2Cover.setOrigin(0, 0);

		// plazaBackground3
		const plazaBackground3 = this.add.sprite(699.021, 324.421, "plaza", "plazaBackground3Idle0001");
		plazaBackground3.setOrigin(0, 0);

		// plazaBackground4
		const plazaBackground4 = this.add.sprite(747.2971, 331.5971, "plaza", "plazaBackground4Idle0001");
		plazaBackground4.setOrigin(0, 0);

		// plazaBackground5
		const plazaBackground5 = this.add.sprite(723.1971, 318.5971, "plaza", "plazaBackground5Idle0001");
		plazaBackground5.setOrigin(0, 0);

		// plazaBackground6
		const plazaBackground6 = this.add.sprite(686.721, 343.821, "plaza", "plazaBackground6Idle0001");
		plazaBackground6.setOrigin(0, 0);

		// plazaBackground7
		const plazaBackground7 = this.add.sprite(690.821, 332.321, "plaza", "plazaBackground7Idle0001");
		plazaBackground7.setOrigin(0, 0);

		// plazaBackground7Cover
		const plazaBackground7Cover = this.add.image(548.4082, 193.7986, "plaza", "plazaBackground7CoverIdle0001");
		plazaBackground7Cover.setOrigin(0, 0);

		// plazaBackground8
		const plazaBackground8 = this.add.sprite(710.321, 319.321, "plaza", "plazaBackground8Idle0001");
		plazaBackground8.setOrigin(0, 0);

		// plazaBackground9
		const plazaBackground9 = this.add.sprite(736.321, 322.821, "plaza", "plazaBackground9Idle0001");
		plazaBackground9.setOrigin(0, 0);

		// plazaBackground10
		const plazaBackground10 = this.add.sprite(974.621, 325.421, "plaza", "plazaBackground10Idle0001");
		plazaBackground10.setOrigin(0, 0);

		// plazaBackground11
		const plazaBackground11 = this.add.sprite(925.6971, 332.5971, "plaza", "plazaBackground11Idle0001");
		plazaBackground11.setOrigin(0, 0);

		// plazaBackground12
		const plazaBackground12 = this.add.sprite(949.7971, 319.5971, "plaza", "plazaBackground12Idle0001");
		plazaBackground12.setOrigin(0, 0);

		// plazaBackground13
		const plazaBackground13 = this.add.sprite(986.921, 344.821, "plaza", "plazaBackground13Idle0001");
		plazaBackground13.setOrigin(0, 0);

		// plazaBackground14
		const plazaBackground14 = this.add.sprite(982.821, 333.321, "plaza", "plazaBackground14Idle0001");
		plazaBackground14.setOrigin(0, 0);

		// plazaBackground14Cover
		const plazaBackground14Cover = this.add.image(983.0885, 203.3329, "plaza", "plazaBackground14CoverIdle0001");
		plazaBackground14Cover.setOrigin(0, 0);

		// plazaBackground15
		const plazaBackground15 = this.add.sprite(963.321, 320.321, "plaza", "plazaBackground15Idle0001");
		plazaBackground15.setOrigin(0, 0);

		// plazaBackground16
		const plazaBackground16 = this.add.sprite(937.321, 323.821, "plaza", "plazaBackground16Idle0001");
		plazaBackground16.setOrigin(0, 0);

		// plazaStage1Btn
		const plazaStage1Btn = this.add.image(690.9343, 327.5916, "plaza", "Shape_62");
		plazaStage1Btn.setOrigin(0, 0);
		plazaStage1Btn.scaleX = 0.6289;
		plazaStage1Btn.scaleY = 1.074;
		plazaStage1Btn.alpha = 0.001;

		// plazaStage1BtnDownOverUp
		const plazaStage1BtnDownOverUp = this.add.image(696.9721, 333.4987, "plaza", "Shape_59");
		plazaStage1BtnDownOverUp.setOrigin(0, 0);
		plazaStage1BtnDownOverUp.scaleX = 0.6289;
		plazaStage1BtnDownOverUp.scaleY = 1.074;

		// plazaStage1BtnUp
		const plazaStage1BtnUp = this.add.image(697.5381, 337.2578, "plaza", "Shape_60");
		plazaStage1BtnUp.setOrigin(0, 0);
		plazaStage1BtnUp.scaleX = 0.6289;
		plazaStage1BtnUp.scaleY = 1.074;

		// plazaStage1BtnDownOver
		const plazaStage1BtnDownOver = this.add.image(699.1733, 340.4798, "plaza", "Shape_61");
		plazaStage1BtnDownOver.setOrigin(0, 0);
		plazaStage1BtnDownOver.scaleX = 0.6289;
		plazaStage1BtnDownOver.scaleY = 1.074;
		plazaStage1BtnDownOver.visible = false;

		// plazaStage2Btn
		const plazaStage2Btn = this.add.image(990.8657, 326.7454, "plaza", "Shape_62");
		plazaStage2Btn.setOrigin(0, 0);
		plazaStage2Btn.scaleX = -0.6289;
		plazaStage2Btn.scaleY = 1.1009;
		plazaStage2Btn.alpha = 0.001;

		// plazaStage2BtnDownOverUp
		const plazaStage2BtnDownOverUp = this.add.image(984.8279, 332.8003, "plaza", "Shape_59");
		plazaStage2BtnDownOverUp.setOrigin(0, 0);
		plazaStage2BtnDownOverUp.scaleX = -0.6289;
		plazaStage2BtnDownOverUp.scaleY = 1.1009;

		// plazaStage2BtnUp
		const plazaStage2BtnUp = this.add.image(984.2619, 336.6534, "plaza", "Shape_60");
		plazaStage2BtnUp.setOrigin(0, 0);
		plazaStage2BtnUp.scaleX = -0.6289;
		plazaStage2BtnUp.scaleY = 1.1009;

		// plazaStage2BtnDownOver
		const plazaStage2BtnDownOver = this.add.image(982.6267, 339.956, "plaza", "Shape_61");
		plazaStage2BtnDownOver.setOrigin(0, 0);
		plazaStage2BtnDownOver.scaleX = -0.6289;
		plazaStage2BtnDownOver.scaleY = 1.1009;
		plazaStage2BtnDownOver.visible = false;

		// plaza110
		const plaza110 = this.add.image(24.3, 522.5, "plaza", "DefineSprite_110");
		plaza110.setOrigin(0, 0);
		plaza110.setDepth(412062);

		// plazaPetBtn
		const plazaPetBtn = this.add.image(246, 350, "plaza", "Shape_113");
		plazaPetBtn.setOrigin(0, 0);
		plazaPetBtn.alpha = 0.001;
		plazaPetBtn.setDepth(244167);

		// plazaPetBtnUp
		const plazaPetBtnUp = this.add.image(290.6, 442.2, "plaza", "Shape_111");
		plazaPetBtnUp.setOrigin(0, 0);
		plazaPetBtnUp.setDepth(244167);

		// plazaPetBtnDownOver
		const plazaPetBtnDownOver = this.add.image(289.9, 441.9, "plaza", "Shape_112");
		plazaPetBtnDownOver.setOrigin(0, 0);
		plazaPetBtnDownOver.visible = false;
		plazaPetBtnDownOver.setDepth(244167);

		// plazaPizzaBtn
		const plazaPizzaBtn = this.add.image(1080.4, 320.4, "plaza", "Shape_117");
		plazaPizzaBtn.setOrigin(0, 0);
		plazaPizzaBtn.alpha = 0.001;
		plazaPizzaBtn.setDepth(204594);

		// plazaPizzaBtnUp
		const plazaPizzaBtnUp = this.add.image(1094.5, 327.3, "plaza", "Shape_115");
		plazaPizzaBtnUp.setOrigin(0, 0);
		plazaPizzaBtnUp.setDepth(204594);

		// plazaPizzaBtnDownOver
		const plazaPizzaBtnDownOver = this.add.image(1094.7, 326.3, "plaza", "Shape_116");
		plazaPizzaBtnDownOver.setOrigin(0, 0);
		plazaPizzaBtnDownOver.visible = false;
		plazaPizzaBtnDownOver.setDepth(204594);

		// plazaCaveBtn
		const plazaCaveBtn = this.add.zone(562, 510, 118, 46);
		plazaCaveBtn.setDepth(253282);

		// plazaCaveBtnUp
		const plazaCaveBtnUp = this.add.image(510.9, 488, "plaza", "Shape_119");
		plazaCaveBtnUp.setOrigin(0, 0);
		plazaCaveBtnUp.setDepth(253282);

		// plazaCaveBtnDownOver
		const plazaCaveBtnDownOver = this.add.image(510.6, 488.7, "plaza", "Shape_120");
		plazaCaveBtnDownOver.setOrigin(0, 0);
		plazaCaveBtnDownOver.visible = false;
		plazaCaveBtnDownOver.setDepth(253282);

		// plazaCaveBtnDownOver2
		const plazaCaveBtnDownOver2 = this.add.image(499.1, 413.8, "plaza", "Shape_121");
		plazaCaveBtnDownOver2.setOrigin(0, 0);
		plazaCaveBtnDownOver2.visible = false;
		plazaCaveBtnDownOver2.setDepth(253282);

		// plazaBooth
		const plazaBooth = this.add.sprite(779.5, 283.7, "plaza", "DefineSprite_129/DefineSprite_129_0001");
		plazaBooth.setOrigin(0, 0);
		plazaBooth.setDepth(228421);

		// plazaWalkingTrigger
		const plazaWalkingTrigger = this.add.image(760, 480, "plaza_walking_trigger");
		plazaWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "plaza_walking_trigger");

		// plazaPizzaExit
		const plazaPizzaExit = this.add.image(1053.1123, 435.9735, "plaza", "DefineSprite_131");
		plazaPizzaExit.setOrigin(0, 0);
		plazaPizzaExit.scaleX = 1.4409;
		plazaPizzaExit.scaleY = 0.6172;
		plazaPizzaExit.alpha = 0.001;
		this.triggers.push([plazaPizzaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PIZZA_PARLOR, 828, 500);
		}]);

		// plazaFortsExit
		const plazaFortsExit = this.add.image(-4.9882, 445.9118, "plaza", "DefineSprite_133");
		plazaFortsExit.setOrigin(0, 0);
		plazaFortsExit.alpha = 0.001;
		this.triggers.push([plazaFortsExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SNOW_FORTS, 1284, 720);
		}]);

		// plazaPetExit
		const plazaPetExit = this.add.image(242.5503, 549.8769, "plaza", "DefineSprite_131");
		plazaPetExit.setOrigin(0, 0);
		plazaPetExit.scaleX = 1.2718;
		plazaPetExit.scaleY = 0.7072;
		plazaPetExit.angle = -37.8032;
		plazaPetExit.alpha = 0.001;
		this.triggers.push([plazaPetExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PET_SHOP, 828, 520);
		}]);

		// plazaCaveExit
		const plazaCaveExit = this.add.image(491.0066, 470.5702, "plaza", "DefineSprite_135");
		plazaCaveExit.setOrigin(0, 0);
		plazaCaveExit.alpha = 0.001;
		this.triggers.push([plazaCaveExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_CAVE, 1180, 614);
		}]);

		// plazaForestExit
		const plazaForestExit = this.add.image(1314.1888, 488.9376, "plaza", "DefineSprite_137");
		plazaForestExit.setOrigin(0, 0);
		plazaForestExit.scaleX = 1.0028;
		plazaForestExit.scaleY = 0.4291;
		plazaForestExit.alpha = 0.001;
		this.triggers.push([plazaForestExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_FOREST, 270, 430);
		}]);

		// plazaStageExit
		const plazaStageExit = this.add.image(636.0313, 439.0759, "plaza", "DefineSprite_139");
		plazaStageExit.setOrigin(0, 0);
		plazaStageExit.alpha = 0.001;
		this.triggers.push([plazaStageExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_STAGE, 210, 660);
		}]);

		// plazaStage2Exit
		const plazaStage2Exit = this.add.image(1041.1047, 451.3854, "plaza", "DefineSprite_139");
		plazaStage2Exit.setOrigin(0, 0);
		plazaStage2Exit.scaleX = -1.0044;
		plazaStage2Exit.scaleY = 1.008;
		plazaStage2Exit.alpha = 0.001;
		this.triggers.push([plazaStage2Exit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_STAGE, 210, 660);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground2Idle",
			"phaserAnimationKey": "plazaBackground2IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground2Idle",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground3Idle",
			"phaserAnimationKey": "plazaBackground3IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground3Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground4Idle",
			"phaserAnimationKey": "plazaBackground4IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground4Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground5Idle",
			"phaserAnimationKey": "plazaBackground5IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground5Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground6Idle",
			"phaserAnimationKey": "plazaBackground6IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground6Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground7Idle",
			"phaserAnimationKey": "plazaBackground7IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground7Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground8Idle",
			"phaserAnimationKey": "plazaBackground8IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground8Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground9Idle",
			"phaserAnimationKey": "plazaBackground9IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground9Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground10Idle",
			"phaserAnimationKey": "plazaBackground10IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground10Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground11Idle",
			"phaserAnimationKey": "plazaBackground11IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground11Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground12Idle",
			"phaserAnimationKey": "plazaBackground12IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground12Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground13Idle",
			"phaserAnimationKey": "plazaBackground13IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground13Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground14Idle",
			"phaserAnimationKey": "plazaBackground14IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground14Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground15Idle",
			"phaserAnimationKey": "plazaBackground15IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground15Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plazaBackground16Idle",
			"phaserAnimationKey": "plazaBackground16IdlePlay",
			"textureKey": "plaza",
			"framePrefix": "plazaBackground16Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		plazaBackground2.play("plazaBackground2IdlePlay");
		plazaBackground3.play("plazaBackground3IdlePlay");
		plazaBackground4.play("plazaBackground4IdlePlay");
		plazaBackground5.play("plazaBackground5IdlePlay");
		plazaBackground6.play("plazaBackground6IdlePlay");
		plazaBackground7.play("plazaBackground7IdlePlay");
		plazaBackground8.play("plazaBackground8IdlePlay");
		plazaBackground9.play("plazaBackground9IdlePlay");
		plazaBackground10.play("plazaBackground10IdlePlay");
		plazaBackground11.play("plazaBackground11IdlePlay");
		plazaBackground12.play("plazaBackground12IdlePlay");
		plazaBackground13.play("plazaBackground13IdlePlay");
		plazaBackground14.play("plazaBackground14IdlePlay");
		plazaBackground15.play("plazaBackground15IdlePlay");
		plazaBackground16.play("plazaBackground16IdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		plazaStage1Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaStage2Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaPetBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaPizzaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaCaveBtn.setInteractive({ useHandCursor: true });
		plazaBooth.setInteractive({ pixelPerfect: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		plazaPetBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(340, 540);
		});

		plazaCaveBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(560, 500);
		});

		plazaBooth.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(846, 426);
		});

		plazaStage1Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(720, 470);
		});

		plazaStage2Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(950, 480);
		});

		plazaPizzaBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1152, 500);
		});

		plazaStage1Btn.on("pointerover", () => {
			plazaStage1BtnUp.visible = false;
			plazaStage1BtnDownOver.visible = true;
		});

		plazaStage1Btn.on("pointerout", () => {
			plazaStage1BtnUp.visible = true;
			plazaStage1BtnDownOver.visible = false;
		});

		plazaStage2Btn.on("pointerover", () => {
			plazaStage2BtnUp.visible = false;
			plazaStage2BtnDownOver.visible = true;
		});

		plazaStage2Btn.on("pointerout", () => {
			plazaStage2BtnUp.visible = true;
			plazaStage2BtnDownOver.visible = false;
		});

		plazaPetBtn.on("pointerover", () => {
			plazaPetBtnUp.visible = false;
			plazaPetBtnDownOver.visible = true;
		});

		plazaPetBtn.on("pointerout", () => {
			plazaPetBtnUp.visible = true;
			plazaPetBtnDownOver.visible = false;
		});

		plazaPizzaBtn.on("pointerover", () => {
			plazaPizzaBtnUp.visible = false;
			plazaPizzaBtnDownOver.visible = true;
		});

		plazaPizzaBtn.on("pointerout", () => {
			plazaPizzaBtnUp.visible = true;
			plazaPizzaBtnDownOver.visible = false;
		});

		plazaCaveBtn.on("pointerover", () => {
			plazaCaveBtnUp.visible = false;
			plazaCaveBtnDownOver.visible = true;
			plazaCaveBtnDownOver2.visible = true;
		});

		plazaCaveBtn.on("pointerout", () => {
			plazaCaveBtnUp.visible = true;
			plazaCaveBtnDownOver.visible = false;
			plazaCaveBtnDownOver2.visible = false;
		});
		// All interactive events end here

		playMusic(this, "plaza_music");

		super.createContent(760, 680);
	}
}
