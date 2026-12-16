import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_GAME_CART_SURFER, SCENE_GAME_PUFFLE_RESCUE, SCENE_ROOM_CAVE, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_MINE, SCENE_ROOM_MINE_SHACK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"mine_sfx_LightOff.mp3",
	"mine_sfx_LightOn.mp3",
	"mine_sfx_PhoneRing.mp3",
	"mine_sound_29.mp3"
];

export class MineScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_MINE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "mine",
			paths: ["assets/world/rooms/mine/mine.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "mine-hit-triggers",
			paths: ["assets/world/rooms/mine/mine-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "mine_walking_trigger",
			paths: ["assets/world/rooms/mine/mine_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/mine/" + file]
			});
		}
	}

	createContent() {
		// mineBackground10
		const mineBackground10 = this.add.image(-20, -20, "mine", "DefineSprite_10");
		mineBackground10.setOrigin(0, 0);

		// mineShackBtn
		const mineShackBtn = this.add.image(697.4, 110, "mine", "Shape_14");
		mineShackBtn.setOrigin(0, 0);
		mineShackBtn.alpha = 0.001;

		// mineShackBtnUp
		const mineShackBtnUp = this.add.image(704.5, -231.5, "mine", "DefineSprite_13");
		mineShackBtnUp.setOrigin(0, 0);

		// mineShackBtnDownOver
		const mineShackBtnDownOver = this.add.image(704.5, 108.5, "mine", "DefineSprite_13");
		mineShackBtnDownOver.setOrigin(0, 0);
		mineShackBtnDownOver.visible = false;

		// mineCaveBtn
		const mineCaveBtn = this.add.image(44, 121.5, "mine", "Shape_19");
		mineCaveBtn.setOrigin(0, 0);
		mineCaveBtn.alpha = 0.001;

		// mineCaveBtnUp
		const mineCaveBtnUp = this.add.image(-232.2, 147.8, "mine", "DefineSprite_18");
		mineCaveBtnUp.setOrigin(0, 0);

		// mineCaveBtnDownOver
		const mineCaveBtnDownOver = this.add.image(47.8, 147.8, "mine", "DefineSprite_18");
		mineCaveBtnDownOver.setOrigin(0, 0);
		mineCaveBtnDownOver.visible = false;

		// mineCartSurferBtn
		const mineCartSurferBtn = this.add.image(1016, 28, "mine", "Shape_31");
		mineCartSurferBtn.setOrigin(0, 0);
		mineCartSurferBtn.alpha = 0.001;

		// mineCartSurferBtnDownOver
		const mineCartSurferBtnDownOver = this.add.sprite(1180.6328, 205.4668, "mine", "DefineSprite_30/DefineSprite_30_0001");
		mineCartSurferBtnDownOver.setOrigin(0, 0);
		mineCartSurferBtnDownOver.visible = false;

		// mineBackground34
		const mineBackground34 = this.add.image(548, 27.5, "mine", "DefineSprite_34");
		mineBackground34.setOrigin(0, 0);

		// minePuffleRescueWall
		const minePuffleRescueWall = this.add.sprite(332, -158.5, "mine", "DefineSprite_62/DefineSprite_62_0001");
		minePuffleRescueWall.setOrigin(0, 0);
		minePuffleRescueWall.setDepth(180240);

		// mineBackground70
		const mineBackground70 = this.add.sprite(295.45, 180.2, "mine", "DefineSprite_70/DefineSprite_70_0001");
		mineBackground70.setOrigin(0, 0);

		// minePuffleRescueBtn
		const minePuffleRescueBtn = this.add.image(335.5, 25, "mine", "Shape_78");
		minePuffleRescueBtn.setOrigin(0, 0);
		minePuffleRescueBtn.alpha = 0.001;
		minePuffleRescueBtn.setDepth(180240);

		// minePuffleRescueBtnUp
		const minePuffleRescueBtnUp = this.add.image(361.8, 289.1, "mine", "DefineSprite_77");
		minePuffleRescueBtnUp.setOrigin(0, 0);
		minePuffleRescueBtnUp.setDepth(180240);

		// minePuffleRescueBtnDownOver
		const minePuffleRescueBtnDownOver = this.add.image(361.8, 289.1, "mine", "DefineSprite_77");
		minePuffleRescueBtnDownOver.setOrigin(0, 0);
		minePuffleRescueBtnDownOver.visible = false;
		minePuffleRescueBtnDownOver.setDepth(180240);

		// mineRescueTable81
		const mineRescueTable81 = this.add.image(299.7, 380.4, "mine", "DefineSprite_81");
		mineRescueTable81.setOrigin(0, 0);
		mineRescueTable81.setDepth(180240);

		// mine85
		const mine85 = this.add.image(299.7, 408.5, "mine", "DefineSprite_85");
		mine85.setOrigin(0, 0);
		mine85.setDepth(215180);

		// mine87
		const mine87 = this.add.image(-20, -20, "mine", "DefineSprite_87");
		mine87.setOrigin(0, 0);
		mine87.setDepth(285160);

		// mine90
		const mine90 = this.add.image(-8, 552, "mine", "DefineSprite_90");
		mine90.setOrigin(0, 0);
		mine90.setDepth(310042);

		// mine92
		const mine92 = this.add.image(228.5, 763, "mine", "DefineSprite_92");
		mine92.setOrigin(0, 0);
		mine92.setDepth(391164);

		// mine94
		const mine94 = this.add.image(237.3, 431.2, "mine", "DefineSprite_94");
		mine94.setOrigin(0, 0);
		mine94.setDepth(244139);

		// mine96
		const mine96 = this.add.image(300.5, 460.7, "mine", "DefineSprite_96");
		mine96.setOrigin(0, 0);
		mine96.setDepth(252175);

		// mine98
		const mine98 = this.add.image(368.7, 521.4, "mine", "DefineSprite_98");
		mine98.setOrigin(0, 0);
		mine98.setDepth(268198);

		// mine100
		const mine100 = this.add.image(413.8, 560.1, "mine", "DefineSprite_100");
		mine100.setOrigin(0, 0);
		mine100.setDepth(281217);

		// mine102
		const mine102 = this.add.image(400.8, 781, "mine", "DefineSprite_102");
		mine102.setOrigin(0, 0);
		mine102.setDepth(388210);

		// mine104
		const mine104 = this.add.image(446.8, 811.6, "mine", "DefineSprite_104");
		mine104.setOrigin(0, 0);
		mine104.setDepth(417245);

		// mine106
		const mine106 = this.add.image(1058.1, 188.5, "mine", "DefineSprite_106");
		mine106.setOrigin(0, 0);
		mine106.setDepth(189577);

		// mineCartSign
		const mineCartSign = this.add.image(873, -20, "mine", "mine_cart_sign_idle_0001");
		mineCartSign.setOrigin(0, 0);
		mineCartSign.setDepth(255380);

		// mineExitCaveMine126
		const mineExitCaveMine126 = this.add.image(915.1, 337.1, "mine", "DefineSprite_126");
		mineExitCaveMine126.setOrigin(0, 0);
		mineExitCaveMine126.setDepth(300380);

		// mineCaveMineBtn
		const mineCaveMineBtn = this.add.image(1009, 554, "mine", "Shape_130");
		mineCaveMineBtn.setOrigin(0, 0);
		mineCaveMineBtn.alpha = 0.001;
		mineCaveMineBtn.setDepth(300380);

		// mineCaveMineBtnUp
		const mineCaveMineBtnUp = this.add.image(1028.5, 976.6, "mine", "DefineSprite_129");
		mineCaveMineBtnUp.setOrigin(0, 0);
		mineCaveMineBtnUp.setDepth(300380);

		// mineCaveMineBtnDownOver
		const mineCaveMineBtnDownOver = this.add.image(1028.5, 576.6, "mine", "DefineSprite_129");
		mineCaveMineBtnDownOver.setOrigin(0, 0);
		mineCaveMineBtnDownOver.visible = false;
		mineCaveMineBtnDownOver.setDepth(300380);

		// mine134
		const mine134 = this.add.image(890.7, 787, "mine", "DefineSprite_134");
		mine134.setOrigin(0, 0);
		mine134.setDepth(406485);

		// mine27
		const mine27 = this.add.image(1074.4, 359.4, "mine", "DefineSprite_27");
		mine27.setOrigin(0, 0);
		mine27.setDepth(216581);

		// mineBlack148
		const mineBlack148 = this.add.sprite(333, 369.7432, "mine", "DefineSprite_148/DefineSprite_148_0001");
		mineBlack148.setOrigin(0, 0);
		mineBlack148.setDepth(197180);

		// mineForeground151
		const mineForeground151 = this.add.image(-22, -25, "mine", "DefineSprite_151");
		mineForeground151.setOrigin(0, 0);
		mineForeground151.setDepth(900001);

		// mineCartBtn
		const mineCartBtn = this.add.image(1120, 360, "mine", "Shape_153");
		mineCartBtn.setOrigin(0, 0);
		mineCartBtn.alpha = 0.001;

		// mineBlock
		const mineBlock = this.add.image(0, 0, "mine", "DefineSprite_156");
		mineBlock.setOrigin(0, 0);
		mineBlock.visible = false;

		// mineCave
		const mineCave = this.add.image(80, 452, "mine", "DefineSprite_158");
		mineCave.setOrigin(0, 0);
		mineCave.visible = false;

		// minePuffleRescue
		const minePuffleRescue = this.add.image(398, 332, "mine", "DefineSprite_160");
		minePuffleRescue.setOrigin(0, 0);
		minePuffleRescue.visible = false;
		minePuffleRescue.setDepth(180240);

		// mineShack
		const mineShack = this.add.image(688, 298, "mine", "DefineSprite_162");
		mineShack.setOrigin(0, 0);
		mineShack.visible = false;

		// mineCartSurfer
		const mineCartSurfer = this.add.image(1184, 420, "mine", "DefineSprite_164");
		mineCartSurfer.setOrigin(0, 0);
		mineCartSurfer.visible = false;

		// mineCaveMine
		const mineCaveMine = this.add.image(1126, 654, "mine", "DefineSprite_166");
		mineCaveMine.setOrigin(0, 0);
		mineCaveMine.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine_cart_surfer_btn_down_over_animation",
			"phaserAnimationKey": "mine_cart_surfer_btn_down_over_animation_play",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_30/DefineSprite_30_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine_background_70_animation",
			"phaserAnimationKey": "mine_background_70_animation_play",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_70/DefineSprite_70_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine_black_148_animation",
			"phaserAnimationKey": "mine_black_148_animation_play",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_148/DefineSprite_148_",
			"frames": Array.from({ length: 67 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		mineBackground70.play("mine_background_70_animation_play");
		mineBlack148.play("mine_black_148_animation_play");
		// Creating animations ends here

		// mineWalkingTriggerPng
		const mineWalkingTriggerPng = this.physics.add.sprite(760, 480, "mine", "Trigger_mine_walking_trigger");
		mineWalkingTriggerPng.alpha = 0.001;
		mineWalkingTriggerPng.alphaTopLeft = 0.001;
		mineWalkingTriggerPng.alphaTopRight = 0.001;
		mineWalkingTriggerPng.alphaBottomLeft = 0.001;
		mineWalkingTriggerPng.alphaBottomRight = 0.001;
		mineWalkingTriggerPng.body.setSize(1520, 960, true);

		// minePuffleMineShackTrigger
		const minePuffleMineShackTrigger = this.add.image(828, 313, "mine-hit-triggers", "minePuffleMineShackTrigger");
		minePuffleMineShackTrigger.visible = false;

		// mineUndergroundPoolRoomTrigger
		const mineUndergroundPoolRoomTrigger = this.add.image(175, 505, "mine-hit-triggers", "mineUndergroundPoolRoomTrigger");
		mineUndergroundPoolRoomTrigger.visible = false;

		// mineCavemineTrigger
		const mineCavemineTrigger = this.add.image(1259, 739, "mine-hit-triggers", "mineCavemineTrigger");
		mineCavemineTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "mine_walking_trigger");

		// minePuffleRescueGameTrigger
		const minePuffleRescueGameTrigger = this.add.image(512, 387, "mine-hit-triggers", "minePuffleRescueGameTrigger");
		minePuffleRescueGameTrigger.visible = false;

		// mineCartSurferGameTrigger
		const mineCartSurferGameTrigger = this.add.image(1287, 472, "mine-hit-triggers", "mineCartSurferGameTrigger");
		mineCartSurferGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([mineWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([minePuffleMineShackTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK, 910, 470);
		}]);

		this.triggers.push([mineUndergroundPoolRoomTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE, 1290, 680);
		}]);

		this.triggers.push([mineCavemineTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE_MINE, 220, 660);
		}]);
		this.triggers.push([minePuffleRescueGameTrigger, () => {
			onGamePromptTrigger(this, "mine_puffle_rescue_game_trigger", "Would you like to play\nPuffle Rescue?", SCENE_GAME_PUFFLE_RESCUE);
		}]);

		this.triggers.push([mineCartSurferGameTrigger, () => {
			onGamePromptTrigger(this, "mine_cart_surfer_game_trigger", "Would you like to go\nCart Surfing?", SCENE_GAME_CART_SURFER);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		mineShackBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineCaveBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineCartSurferBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		minePuffleRescueBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineCaveMineBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineCartBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, mineCartSurferBtn, "cart_hint", 1240, 264);
		addHint(this, minePuffleRescueBtn, "rescue_hint", 458, 136);

		mineShackBtn.on("pointerover", () => {
			mineShackBtnUp.visible = false;
			mineShackBtnDownOver.visible = true;
			this.audioManager.play("mine_sfx_LightOn");
		});

		mineShackBtn.on("pointerout", () => {
			mineShackBtnUp.visible = true;
			mineShackBtnDownOver.visible = false;
			this.audioManager.play("mine_sfx_LightOff");
		});

		mineCaveBtn.on("pointerover", () => {
			mineCaveBtnUp.visible = false;
			mineCaveBtnDownOver.visible = true;
			this.audioManager.play("mine_sfx_LightOn");
		});

		mineCaveBtn.on("pointerout", () => {
			mineCaveBtnUp.visible = true;
			mineCaveBtnDownOver.visible = false;
			this.audioManager.play("mine_sfx_LightOff");
		});

		mineCartSurferBtn.on("pointerover", () => {
			mineCartSurferBtnDownOver.visible = true;
			mineCartSurferBtnDownOver.play("mine_cart_surfer_btn_down_over_animation_play");
			this.audioManager.play("mine_sound_29");
			// TODO: cartRollOver()
		});

		mineCartSurferBtn.on("pointerout", () => {
			mineCartSurferBtnDownOver.visible = false;
			mineCartSurferBtnDownOver.stop();
			// TODO: cartRollOut()
		});

		mineCartSurferBtn.on("pointerup", () => {
			this.roomMouseMovementManager.movePlayer(1260, 460);
		});

		mineCartBtn.on("pointerup", () => {
			this.roomMouseMovementManager.movePlayer(1172, 394);
		});

		minePuffleRescueBtn.on("pointerover", () => {
			minePuffleRescueBtnUp.visible = false;
			minePuffleRescueBtnDownOver.visible = true;
			this.audioManager.play("mine_sfx_PhoneRing");
			minePuffleRescueWall.setFrame("DefineSprite_62/DefineSprite_62_0011");
		});

		minePuffleRescueBtn.on("pointerout", () => {
			minePuffleRescueBtnUp.visible = true;
			minePuffleRescueBtnDownOver.visible = false;
			minePuffleRescueWall.setFrame("DefineSprite_62/DefineSprite_62_0001");
		});

		mineCaveMineBtn.on("pointerover", () => {
			mineCaveMineBtnUp.visible = false;
			mineCaveMineBtnDownOver.visible = true;
			this.audioManager.play("mine_sfx_LightOn");
		});

		mineCaveMineBtn.on("pointerout", () => {
			mineCaveMineBtnUp.visible = true;
			mineCaveMineBtnDownOver.visible = false;
			this.audioManager.play("mine_sfx_LightOff");
		});
		mineCaveBtn.on("pointerup", () => {
			walkToPoint(this, 190, 510);
		});

		mineShackBtn.on("pointerup", () => {
			walkToPoint(this, 790, 320);
		});

		mineCaveMineBtn.on("pointerup", () => {
			walkToPoint(this, 1290, 742);
		});

		minePuffleRescueBtn.on("pointerup", () => {
			walkToPoint(this, 540, 400);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
