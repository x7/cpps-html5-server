import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_MTN, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_VILLAGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onWaddleTrigger } from '../../waddles/waddleHelper.js';
import { setupSleds } from './mtnHelper.js';
import { FOUR_SEAT_SLED, LEFT_TWO_SEAT_SLED, RIGHT_TWO_SEAT_SLED, THREE_SEAT_SLED } from '../../../../../../shared/game/scenes/waddle/waddleIds.js';
import { addHint } from '../../../hintHelper.js';

export class SkiHillScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_HILL, "Ski Hill");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "mtn",
			paths: ["assets/world/rooms/mtn/mtn.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "mtn_walking_trigger",
			paths: ["assets/world/rooms/mtn/mtn_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "mtn_music",
			paths: ["assets/world/rooms/mtn/mtn_music.mp3"]
		});
	}

	createContent() {
		// mtnBackground
		const mtnBackground = this.add.image(-20.9, -4.1, "mtn", "mtnBackgroundIdle0001");
		mtnBackground.setOrigin(0, 0);

		// mtnBackground2
		const mtnBackground2 = this.add.sprite(846.5, 72.3, "mtn", "mtnBackground2Idle0001");
		mtnBackground2.setOrigin(0, 0);

		// mtnBackground2Cover
		const mtnBackground2Cover = this.add.image(838.1, 213.2, "mtn", "mtnBackground2CoverIdle0001");
		mtnBackground2Cover.setOrigin(0, 0);

		// mtnWaddle10059
		const mtnWaddle10059 = this.add.image(446.375, 582.775, "mtn", "DefineSprite_59");
		mtnWaddle10059.setOrigin(0, 0);
		mtnWaddle10059.scaleX = -1.0082;
		mtnWaddle10059.scaleY = 1.0075;
		mtnWaddle10059.setDepth(254129);

		// mtnWaddle100592
		const mtnWaddle100592 = this.add.image(386.375, 544.775, "mtn", "DefineSprite_59");
		mtnWaddle100592.setOrigin(0, 0);
		mtnWaddle100592.scaleX = -1.0082;
		mtnWaddle100592.scaleY = 1.0075;
		mtnWaddle100592.setDepth(254129);

		// mtnWaddle100593
		const mtnWaddle100593 = this.add.image(326.375, 506.775, "mtn", "DefineSprite_59");
		mtnWaddle100593.setOrigin(0, 0);
		mtnWaddle100593.scaleX = -1.0082;
		mtnWaddle100593.scaleY = 1.0075;
		mtnWaddle100593.setDepth(254129);

		// mtnSeat0
		const mtnSeat0 = this.add.image(208.9, 481.6, "mtn", "DefineSprite_61");
		mtnSeat0.setOrigin(0, 0);
		mtnSeat0.visible = false;
		mtnSeat0.setDepth(254129);

		// mtnSeat1
		const mtnSeat1 = this.add.image(264.9, 511.6, "mtn", "DefineSprite_61");
		mtnSeat1.setOrigin(0, 0);
		mtnSeat1.visible = false;
		mtnSeat1.setDepth(254129);

		// mtnSeat2
		const mtnSeat2 = this.add.image(320.9, 549.6, "mtn", "DefineSprite_61");
		mtnSeat2.setOrigin(0, 0);
		mtnSeat2.visible = false;
		mtnSeat2.setDepth(254129);

		// mtnSeat3
		const mtnSeat3 = this.add.image(380.9, 579.6, "mtn", "DefineSprite_61");
		mtnSeat3.setOrigin(0, 0);
		mtnSeat3.visible = false;
		mtnSeat3.setDepth(254129);

		// mtnGameBtn
		const mtnGameBtn = this.add.image(217.3, 471.4, "mtn", "Shape_63");
		mtnGameBtn.setOrigin(0, 0);
		mtnGameBtn.alpha = 0.001;
		mtnGameBtn.setDepth(254129);

		// mtnWaddle1012
		const mtnWaddle1012 = this.add.sprite(494.1, 629.6, "mtn", "DefineSprite_69/DefineSprite_69_0001");
		mtnWaddle1012.setOrigin(0, 0);
		mtnWaddle1012.visible = false;
		mtnWaddle1012.scaleX = 1.0027;
		mtnWaddle1012.scaleY = 0.7283;
		mtnWaddle1012.setDepth(328280);

		// mtnWaddle1012Empty
		const mtnWaddle1012Empty = this.add.sprite(551, 659, "mtn", "mtnWaddle1012Empty0001");
		mtnWaddle1012Empty.setOrigin(0, 0);
		mtnWaddle1012Empty.setDepth(328280);

		// mtn101Seat0
		const mtn101Seat0 = this.add.image(510.9, 629.6, "mtn", "DefineSprite_61");
		mtn101Seat0.setOrigin(0, 0);
		mtn101Seat0.visible = false;
		mtn101Seat0.setDepth(328129);

		// mtn101Seat1
		const mtn101Seat1 = this.add.image(563.2, 668.3, "mtn", "DefineSprite_61");
		mtn101Seat1.setOrigin(0, 0);
		mtn101Seat1.visible = false;
		mtn101Seat1.setDepth(348129);

		// mtn101Seat2
		const mtn101Seat2 = this.add.image(652.0, 666.3, "mtn", "DefineSprite_61");
		mtn101Seat2.setOrigin(0, 0);
		mtn101Seat2.visible = false;
		mtn101Seat2.setDepth(347129);

		// mtnGameBtn2
		const mtnGameBtn2 = this.add.image(494.1, 644, "mtn", "Shape_67");
		mtnGameBtn2.setOrigin(0, 0);
		mtnGameBtn2.alpha = 0.001;
		mtnGameBtn2.setDepth(328280);

		// mtnWaddle1022
		const mtnWaddle1022 = this.add.sprite(801.1, 709, "mtn", "DefineSprite_72/DefineSprite_72_0001");
		mtnWaddle1022.setOrigin(0, 0);
		mtnWaddle1022.visible = false;
		mtnWaddle1022.scaleX = 1.0045;
		mtnWaddle1022.scaleY = 0.5149;
		mtnWaddle1022.setDepth(368425);

		// mtnWaddle1022Empty
		const mtnWaddle1022Empty = this.add.sprite(886, 716, "mtn", "mtnWaddle1022Empty0001");
		mtnWaddle1022Empty.setOrigin(0, 0);
		mtnWaddle1022Empty.setDepth(368425);

		// mtn102Seat0
		const mtn102Seat0 = this.add.image(801.1, 709.0, "mtn", "DefineSprite_61");
		mtn102Seat0.setOrigin(0, 0);
		mtn102Seat0.visible = false;
		mtn102Seat0.setDepth(368129);

		// mtn102Seat1
		const mtn102Seat1 = this.add.image(901.2, 712.6, "mtn", "DefineSprite_61");
		mtn102Seat1.setOrigin(0, 0);
		mtn102Seat1.visible = false;
		mtn102Seat1.setDepth(370129);

		// mtnGameBtn3
		const mtnGameBtn3 = this.add.image(809.5, 711.1, "mtn", "Shape_70");
		mtnGameBtn3.setOrigin(0, 0);
		mtnGameBtn3.alpha = 0.001;
		mtnGameBtn3.setDepth(368425);

		// mtnWaddle1032
		const mtnWaddle1032 = this.add.sprite(1018.9, 590.5, "mtn", "DefineSprite_75/DefineSprite_75_0001");
		mtnWaddle1032.setOrigin(0, 0);
		mtnWaddle1032.visible = false;
		mtnWaddle1032.scaleX = 0.8268;
		mtnWaddle1032.scaleY = 0.7921;
		mtnWaddle1032.setDepth(311530);

		// mtnWaddle1032Empty
		const mtnWaddle1032Empty = this.add.sprite(1086, 624, "mtn", "mtnWaddle1032Empty0001");
		mtnWaddle1032Empty.setOrigin(0, 0);
		mtnWaddle1032Empty.setDepth(311530);

		// mtn103Seat0
		const mtn103Seat0 = this.add.image(1051.1, 639.0, "mtn", "DefineSprite_61");
		mtn103Seat0.setOrigin(0, 0);
		mtn103Seat0.visible = false;
		mtn103Seat0.setDepth(333129);

		// mtn103Seat1
		const mtn103Seat1 = this.add.image(1111.2, 598.6, "mtn", "DefineSprite_61");
		mtn103Seat1.setOrigin(0, 0);
		mtn103Seat1.visible = false;
		mtn103Seat1.setDepth(313129);

		// mtnGameBtn4
		const mtnGameBtn4 = this.add.image(1018.9, 590.5, "mtn", "Shape_73");
		mtnGameBtn4.setOrigin(0, 0);
		mtnGameBtn4.alpha = 0.001;
		mtnGameBtn4.setDepth(311530);

		// mtn77
		const mtn77 = this.add.image(473.6732, 184.821, "mtn", "DefineSprite_77");
		mtn77.setOrigin(0, 0);
		mtn77.scaleX = 1.0207;
		mtn77.scaleY = 1.0153;
		mtn77.angle = 8.2848;
		mtn77.setDepth(139265);

		// mtnPole
		const mtnPole = this.add.sprite(574.5, 84, "mtn", "DefineSprite_84/DefineSprite_84_0001");
		mtnPole.setOrigin(0, 0);
		mtnPole.setDepth(178363);

		// mtnPenguinrun
		const mtnPenguinrun = this.add.sprite(440, 488.5, "mtn", "DefineSprite_91/DefineSprite_91_0001");
		mtnPenguinrun.setOrigin(0, 0);
		mtnPenguinrun.setDepth(300262);

		// mtnExpress
		const mtnExpress = this.add.sprite(996.2, 703.2, "mtn", "DefineSprite_97/DefineSprite_97_0001");
		mtnExpress.setOrigin(0, 0);
		mtnExpress.setDepth(404531);

		// mtnMtnCatObjBtn
		const mtnMtnCatObjBtn = this.add.image(488.4091, 210.5385, "mtn", "Shape_106");
		mtnMtnCatObjBtn.setOrigin(0, 0);
		mtnMtnCatObjBtn.scaleX = 0.9985;
		mtnMtnCatObjBtn.scaleY = 0.9985;
		mtnMtnCatObjBtn.angle = -1.2092;
		mtnMtnCatObjBtn.alpha = 0.001;
		mtnMtnCatObjBtn.setDepth(191258);

		// mtnMtnCatObjBtnUp
		const mtnMtnCatObjBtnUp = this.add.image(494.1992, 210.4163, "mtn", "Shape_98");
		mtnMtnCatObjBtnUp.setOrigin(0, 0);
		mtnMtnCatObjBtnUp.scaleX = 0.9985;
		mtnMtnCatObjBtnUp.scaleY = 0.9985;
		mtnMtnCatObjBtnUp.angle = -1.2092;
		mtnMtnCatObjBtnUp.setDepth(191258);

		// mtnMtnCatObjBtnDownOver
		const mtnMtnCatObjBtnDownOver = this.add.sprite(494.1465, 207.9205, "mtn", "DefineSprite_105/DefineSprite_105_0001");
		mtnMtnCatObjBtnDownOver.setOrigin(0, 0);
		mtnMtnCatObjBtnDownOver.scaleX = 0.9985;
		mtnMtnCatObjBtnDownOver.scaleY = 0.9985;
		mtnMtnCatObjBtnDownOver.angle = -1.2092;
		mtnMtnCatObjBtnDownOver.visible = false;
		mtnMtnCatObjBtnDownOver.setDepth(191258);

		// mtnMtnCatObjBtnDownOverUp
		const mtnMtnCatObjBtnDownOverUp = this.add.image(511.6827, 205.9524, "mtn", "Shape_99");
		mtnMtnCatObjBtnDownOverUp.setOrigin(0, 0);
		mtnMtnCatObjBtnDownOverUp.scaleX = 0.9985;
		mtnMtnCatObjBtnDownOverUp.scaleY = 0.9985;
		mtnMtnCatObjBtnDownOverUp.angle = -1.2092;
		mtnMtnCatObjBtnDownOverUp.setDepth(191258);

		// mtnMtnCatBtn
		const mtnMtnCatBtn = this.add.zone(1438.25, 903.3, 125.3, 107.8);
		mtnMtnCatBtn.setDepth(FOREGROUND_DEPTH);

		// mtnMtnCatBtnUp
		const mtnMtnCatBtnUp = this.add.image(1380.9, 855, "mtn", "Shape_110");
		mtnMtnCatBtnUp.setOrigin(0, 0);
		mtnMtnCatBtnUp.setDepth(FOREGROUND_DEPTH);

		// mtnMtnCatBtnDownOver
		const mtnMtnCatBtnDownOver = this.add.image(1375.6, 850.5, "mtn", "Shape_111");
		mtnMtnCatBtnDownOver.setOrigin(0, 0);
		mtnMtnCatBtnDownOver.visible = false;
		mtnMtnCatBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// mtnWalkingTrigger
		const mtnWalkingTrigger = this.add.image(760, 480.1, "mtn_walking_trigger");
		mtnWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480.1, "mtn_walking_trigger");

		// mtnVillageExit
		const mtnVillageExit = this.add.image(737.118, 201.7347, "mtn", "DefineSprite_48");
		mtnVillageExit.setOrigin(0, 0);
		mtnVillageExit.alpha = 0.001;
		this.triggers.push([mtnVillageExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_VILLAGE, 480, 560);
		}]);

		// mtnWaddle100Trigger
		const mtnWaddle100Trigger = this.add.image(191.4, 470.02, "mtn", "DefineSprite_50");
		mtnWaddle100Trigger.setOrigin(0, 0);
		mtnWaddle100Trigger.scaleY = 0.4289;
		mtnWaddle100Trigger.alpha = 0.001;
		this.triggers.push([mtnWaddle100Trigger, () => {
			onWaddleTrigger(this, FOUR_SEAT_SLED);
		}]);

		// mtnWaddle101Trigger
		const mtnWaddle101Trigger = this.add.image(489.95, 613.42, "mtn", "DefineSprite_52");
		mtnWaddle101Trigger.setOrigin(0, 0);
		mtnWaddle101Trigger.alpha = 0.001;
		this.triggers.push([mtnWaddle101Trigger, () => {
			onWaddleTrigger(this, THREE_SEAT_SLED);
		}]);

		// mtnWaddle102Trigger
		const mtnWaddle102Trigger = this.add.image(794.72, 660.36, "mtn", "DefineSprite_54");
		mtnWaddle102Trigger.setOrigin(0, 0);
		mtnWaddle102Trigger.alpha = 0.001;
		this.triggers.push([mtnWaddle102Trigger, () => {
			onWaddleTrigger(this, LEFT_TWO_SEAT_SLED);
		}]);

		// mtnWaddle103Trigger
		const mtnWaddle103Trigger = this.add.image(992.01, 569.98, "mtn", "DefineSprite_56");
		mtnWaddle103Trigger.setOrigin(0, 0);
		mtnWaddle103Trigger.alpha = 0.001;
		this.triggers.push([mtnWaddle103Trigger, () => {
			onWaddleTrigger(this, RIGHT_TWO_SEAT_SLED);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mtnBackground2Idle",
			"phaserAnimationKey": "mtnBackground2IdlePlay",
			"textureKey": "mtn",
			"framePrefix": "mtnBackground2Idle",
			"frames": Array.from({ length: 87 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mtnMtnCatObjBtnDownOverAnimation",
			"phaserAnimationKey": "mtnMtnCatObjBtnDownOverAnimationPlay",
			"textureKey": "mtn",
			"framePrefix": "DefineSprite_105/DefineSprite_105_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		mtnBackground2.play("mtnBackground2IdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		mtnGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mtnGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mtnGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mtnGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mtnMtnCatObjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mtnMtnCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(mtnGameBtn, "sled_hint", 339.3, 503.3);
		addHint(mtnGameBtn2, "sled_hint", 614.1, 640);
		addHint(mtnGameBtn3, "sled_hint", 902.7, 694.7);
		addHint(mtnGameBtn4, "sled_hint", 1127.3, 595.7);

		mtnMtnCatObjBtn.on("pointerover", () => {
			mtnMtnCatObjBtnUp.visible = false;
			mtnMtnCatObjBtnDownOver.visible = true;
			mtnMtnCatObjBtnDownOver.play("mtnMtnCatObjBtnDownOverAnimationPlay");
		});

		mtnMtnCatObjBtn.on("pointerout", () => {
			mtnMtnCatObjBtnUp.visible = true;
			mtnMtnCatObjBtnDownOver.visible = false;
			mtnMtnCatObjBtnDownOver.stop();
		});

		mtnMtnCatBtn.on("pointerover", () => {
			mtnMtnCatBtnUp.visible = false;
			mtnMtnCatBtnDownOver.visible = true;
		});

		mtnMtnCatBtn.on("pointerout", () => {
			mtnMtnCatBtnUp.visible = true;
			mtnMtnCatBtnDownOver.visible = false;
		});

		mtnMtnCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_MTN);
		});

		mtnMtnCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_MTN);
		});

		mtnGameBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(404, 506);
		});

		mtnGameBtn2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(646, 630);
		});

		mtnGameBtn3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(892, 672);
		});

		mtnGameBtn4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1068, 610);
		});
		// All interactive events end here

		setupSleds(this, {
			[FOUR_SEAT_SLED]: [mtnSeat0, mtnSeat1, mtnSeat2, mtnSeat3],
			[THREE_SEAT_SLED]: [mtn101Seat0, mtn101Seat1, mtn101Seat2],
			[LEFT_TWO_SEAT_SLED]: [mtn102Seat0, mtn102Seat1],
			[RIGHT_TWO_SEAT_SLED]: [mtn103Seat0, mtn103Seat1]
		});

		playMusic(this, "mtn_music");

		super.createContent(760, 440);
	}
}
