import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_ROOM_CAVE, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_MINE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class MineScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_MINE, "Mine");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "mine",
			paths: ["assets/world/rooms/mine/mine.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "mine_walking_trigger",
			paths: ["assets/world/rooms/mine/mine_walking_trigger.png"]
		});
	}

	createContent() {
		// mineBackground
		const mineBackground = this.add.image(-6, -11.1, "mine", "DefineSprite_216");
		mineBackground.setOrigin(0, 0);
		mineBackground.visible = false;

		// mineBackground7
		const mineBackground7 = this.add.image(-6, 284, "mine", "Shape_7");
		mineBackground7.setOrigin(0, 0);

		// mineBackground8
		const mineBackground8 = this.add.image(177.3, 475, "mine", "Shape_8");
		mineBackground8.setOrigin(0, 0);

		// mineBackground9
		const mineBackground9 = this.add.image(237.5, 11.5, "mine", "Shape_9");
		mineBackground9.setOrigin(0, 0);

		// mineBackground10
		const mineBackground10 = this.add.image(39, 87, "mine", "Shape_10");
		mineBackground10.setOrigin(0, 0);

		// mineBackground11
		const mineBackground11 = this.add.image(889.9, 321.1, "mine", "Shape_11");
		mineBackground11.setOrigin(0, 0);

		// mineBackground12
		const mineBackground12 = this.add.image(232, 80.4, "mine", "Shape_12");
		mineBackground12.setOrigin(0, 0);

		// mineBackground13
		const mineBackground13 = this.add.image(488.7, 344.4, "mine", "Shape_13");
		mineBackground13.setOrigin(0, 0);

		// mineBackground22
		const mineBackground22 = this.add.sprite(629.4, 108.6187, "mine", "DefineSprite_22/DefineSprite_22_0001");
		mineBackground22.setOrigin(0, 0);

		// mineBackground23
		const mineBackground23 = this.add.image(726.9, 120.5, "mine", "Shape_23");
		mineBackground23.setOrigin(0, 0);

		// mineBackground27
		const mineBackground27 = this.add.image(836.3734, 176.4056, "mine", "DefineSprite_27");
		mineBackground27.setOrigin(0, 0);
		mineBackground27.scaleX = 0.8198;
		mineBackground27.scaleY = 0.8198;
		mineBackground27.angle = -10.1202;

		// mineBackground272
		const mineBackground272 = this.add.image(764.068, 176.7423, "mine", "DefineSprite_27");
		mineBackground272.setOrigin(0, 0);
		mineBackground272.scaleX = 0.7323;
		mineBackground272.scaleY = 0.7323;
		mineBackground272.angle = -35.4505;

		// mineBackground273
		const mineBackground273 = this.add.image(735.1336, 156.9339, "mine", "DefineSprite_27");
		mineBackground273.setOrigin(0, 0);
		mineBackground273.scaleX = 0.6972;
		mineBackground273.scaleY = 0.6972;
		mineBackground273.angle = 22.48;

		// mineBackground29
		const mineBackground29 = this.add.sprite(811.6959, 160.643, "mine", "DefineSprite_29/DefineSprite_29_0001");
		mineBackground29.setOrigin(0, 0);
		mineBackground29.scaleX = 0.7436;
		mineBackground29.scaleY = 0.7436;
		mineBackground29.angle = 22.4796;

		// mineBackground52
		const mineBackground52 = this.add.image(635.0794, -11.1, "mine", "DefineSprite_52");
		mineBackground52.setOrigin(0, 0);

		// mineBackground61
		const mineBackground61 = this.add.image(461.2076, 26.994, "mine", "DefineSprite_61");
		mineBackground61.setOrigin(0, 0);
		mineBackground61.scaleX = 0.9992;
		mineBackground61.scaleY = 0.9992;
		mineBackground61.angle = 5.7238;

		// mineBackground186
		const mineBackground186 = this.add.image(441.8088, 91.6089, "mine", "DefineSprite_186");
		mineBackground186.setOrigin(0, 0);
		mineBackground186.visible = false;

		// minePinboardBtn
		const minePinboardBtn = this.add.image(457.8045, 147.8635, "mine", "Shape_121");
		minePinboardBtn.setOrigin(0, 0);
		minePinboardBtn.alpha = 0.001;

		// minePinboardBtnStates
		const minePinboardBtnStates = this.add.sprite(441, 91, "mine", "minePinboardBtnStates0001");
		minePinboardBtnStates.setOrigin(0, 0);

		// mineBackground187
		const mineBackground187 = this.add.image(350.6, 134, "mine", "Shape_187");
		mineBackground187.setOrigin(0, 0);

		// mineBackground215
		const mineBackground215 = this.add.image(340.5, 124, "mine", "DefineSprite_215");
		mineBackground215.setOrigin(0, 0);

		// mine217
		const mine217 = this.add.image(354.1, -27.7, "mine", "DefineShape_217");
		mine217.setOrigin(0, 0);

		// mine228
		const mine228 = this.add.image(164.1, -4, "mine", "mine228Idle0001");
		mine228.setOrigin(0, 0);
		mine228.setDepth(213340);

		// mine2282
		const mine2282 = this.add.sprite(307.45, 178.2, "mine", "mine2282Idle0001");
		mine2282.setOrigin(0, 0);
		mine2282.setDepth(213340);

		// mine230
		const mine230 = this.add.image(-8, -6, "mine", "DefineSprite_230");
		mine230.setOrigin(0, 0);
		mine230.setDepth(287156);

		// mine232
		const mine232 = this.add.image(1045, 109.8, "mine", "DefineSprite_232");
		mine232.setOrigin(0, 0);
		mine232.setDepth(183558);

		// mineCartBtn
		const mineCartBtn = this.add.image(1223.9, 178, "mine", "Shape_236");
		mineCartBtn.setOrigin(0, 0);
		mineCartBtn.alpha = 0.001;
		mineCartBtn.setDepth(153620);

		// mineCartBtnDownOver
		const mineCartBtnDownOver = this.add.sprite(1169.1485, 247.868, "mine", "DefineSprite_235/DefineSprite_235_0001");
		mineCartBtnDownOver.setOrigin(0, 0);
		mineCartBtnDownOver.visible = false;
		mineCartBtnDownOver.setDepth(153620);

		// mineMinesign
		const mineMinesign = this.add.sprite(875.4, -2, "mine", "DefineSprite_246/DefineSprite_246_0001");
		mineMinesign.setOrigin(0, 0);
		mineMinesign.setDepth(259599);

		// mine248
		const mine248 = this.add.image(874.2218, 352.5864, "mine", "DefineSprite_248");
		mine248.setOrigin(0, 0);
		mine248.setDepth(230456);

		// mine234
		const mine234 = this.add.image(1057.1416, 339.3365, "mine", "DefineSprite_234");
		mine234.setOrigin(0, 0);
		mine234.setDepth(211568);

		// mine250
		const mine250 = this.add.image(906.3744, 355.7524, "mine", "DefineSprite_250");
		mine250.setOrigin(0, 0);
		mine250.setDepth(234504);

		// mine254
		const mine254 = this.add.image(539.2, 262.5, "mine", "DefineSprite_254");
		mine254.setOrigin(0, 0);
		mine254.setDepth(143281);

		// mineEntrance
		const mineEntrance = this.add.image(654.5, 276.1, "mine", "DefineSprite_256");
		mineEntrance.setOrigin(0, 0);
		mineEntrance.setDepth(131404);

		// mine296
		const mine296 = this.add.image(470.0722, 308.3197, "mine", "mine296Idle0001");
		mine296.setOrigin(0, 0);
		mine296.scaleX = 0.9998;
		mine296.scaleY = 0.9998;
		mine296.angle = 0.0507;
		mine296.setDepth(186287);

		// mine2962
		const mine2962 = this.add.sprite(625.4132, 340.5765, "mine", "mine2962Idle0001");
		mine2962.setOrigin(0, 0);
		mine2962.scaleX = 0.9998;
		mine2962.scaleY = 0.9998;
		mine2962.angle = 0.0507;
		mine2962.setDepth(186287);

		// mine2962Cover
		const mine2962Cover = this.add.image(632.4274, 352.5621, "mine", "mine2962CoverIdle0001");
		mine2962Cover.setOrigin(0, 0);
		mine2962Cover.scaleX = 0.9998;
		mine2962Cover.scaleY = 0.9998;
		mine2962Cover.angle = 0.0507;
		mine2962Cover.setDepth(186287);

		// minePhoneBtn
		const minePhoneBtn = this.add.image(498.7806, 314.88, "mine", "Shape_272");
		minePhoneBtn.setOrigin(0, 0);
		minePhoneBtn.scaleX = 0.5366;
		minePhoneBtn.scaleY = 0.5366;
		minePhoneBtn.angle = 0.0507;
		minePhoneBtn.alpha = 0.001;
		minePhoneBtn.setDepth(186287);

		// mineBlack22Btn
		const mineBlack22Btn = this.add.image(612.9111, 320.1662, "mine", "Shape_287");
		mineBlack22Btn.setOrigin(0, 0);
		mineBlack22Btn.scaleX = 0.4712;
		mineBlack22Btn.scaleY = 0.4712;
		mineBlack22Btn.angle = 0.0507;
		mineBlack22Btn.alpha = 0.001;
		mineBlack22Btn.setDepth(186287);

		// mineForeground298
		const mineForeground298 = this.add.image(-3.2, 681.8, "mine", "DefineSprite_298");
		mineForeground298.setOrigin(0, 0);
		mineForeground298.setDepth(FOREGROUND_DEPTH);

		// mineForeground300
		const mineForeground300 = this.add.image(1173.5, 691.1, "mine", "DefineSprite_300");
		mineForeground300.setOrigin(0, 0);
		mineForeground300.setDepth(FOREGROUND_DEPTH);

		// mineWalkingTrigger
		const mineWalkingTrigger = this.add.image(760, 480, "mine_walking_trigger");
		mineWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "mine_walking_trigger");

		// mineCaveExit
		const mineCaveExit = this.add.image(-3.1884, 402.9093, "mine", "DefineSprite_303");
		mineCaveExit.setOrigin(0, 0);
		mineCaveExit.alpha = 0.001;
		this.triggers.push([mineCaveExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_CAVE, 1244, 720);
		}]);

		// mineCartTrigger
		const mineCartTrigger = this.add.image(1068.8142, 280.9075, "mine", "DefineSprite_305");
		mineCartTrigger.setOrigin(0, 0);
		mineCartTrigger.alpha = 0.001;
		this.triggers.push([mineCartTrigger, () => {
			onGameTrigger(this, "cart");
		}]);

		// mineCavedigExit
		const mineCavedigExit = this.add.image(696.6995, 265.0226, "mine", "DefineSprite_307");
		mineCavedigExit.setOrigin(0, 0);
		mineCavedigExit.alpha = 0.001;
		this.triggers.push([mineCavedigExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_CAVE_MINE, 216, 594);
		}]);

		// mineRescueTrigger
		const mineRescueTrigger = this.add.image(481.1977, 382.7885, "mine", "DefineSprite_309");
		mineRescueTrigger.setOrigin(0, 0);
		mineRescueTrigger.alpha = 0.001;
		this.triggers.push([mineRescueTrigger, () => {
			onGameTrigger(this, "rescue");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mineBackground22Animation",
			"phaserAnimationKey": "mineBackground22AnimationPlay",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_22/DefineSprite_22_",
			"frames": Array.from({ length: 81 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mineBackground29Animation",
			"phaserAnimationKey": "mineBackground29AnimationPlay",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_29/DefineSprite_29_",
			"frames": Array.from({ length: 160 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine2282Idle",
			"phaserAnimationKey": "mine2282IdlePlay",
			"textureKey": "mine",
			"framePrefix": "mine2282Idle",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mineCartBtnDownOverAnimation",
			"phaserAnimationKey": "mineCartBtnDownOverAnimationPlay",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_235/DefineSprite_235_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine2962Idle",
			"phaserAnimationKey": "mine2962IdlePlay",
			"textureKey": "mine",
			"framePrefix": "mine2962Idle",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		mineBackground7.visible = true;
		mineBackground8.visible = true;
		mineBackground9.visible = true;
		mineBackground10.visible = true;
		mineBackground11.visible = true;
		mineBackground12.visible = true;
		mineBackground13.visible = true;
		mineBackground22.visible = true;
		mineBackground22.play("mineBackground22AnimationPlay");
		mineBackground23.visible = true;
		mineBackground27.visible = true;
		mineBackground272.visible = true;
		mineBackground273.visible = true;
		mineBackground29.visible = true;
		mineBackground29.play("mineBackground29AnimationPlay");
		mineBackground52.visible = true;
		mineBackground61.visible = true;
		mineBackground187.visible = true;
		mineBackground215.visible = true;
		mine2282.play("mine2282IdlePlay");
		mine2962.play("mine2962IdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		minePinboardBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineCartBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		minePhoneBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineBlack22Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(minePinboardBtn, "rescue_hint", 559.6, 153.7);
		addHint(mineCartBtn, "cart_hint", 1241.2, 251.2);



		mineCartBtn.on("pointerover", () => {
			mineCartBtnDownOver.visible = true;
			mineCartBtnDownOver.play("mineCartBtnDownOverAnimationPlay");
		});

		mineCartBtn.on("pointerout", () => {
			mineCartBtnDownOver.visible = false;
			mineCartBtnDownOver.stop();
		});

		minePinboardBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(600, 400);
		});

		mineCartBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1260, 400);
		});
		minePinboardBtn.on("pointerover", () => {
			minePinboardBtnStates.setFrame("minePinboardBtnStates0002");
		});

		minePinboardBtn.on("pointerout", () => {
			minePinboardBtnStates.setFrame("minePinboardBtnStates0001");
		});
		// All interactive events end here

		super.createContent(720, 600);
	}
}
