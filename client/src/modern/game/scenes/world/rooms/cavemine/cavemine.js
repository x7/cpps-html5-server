import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER, SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_MINE } from "../../../sceneNames";
import { buyItem } from "../../../prompt/buyItemHelper";
import { isNewTriggerEntry } from "../../triggers/triggerHelper";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { CAVE_MINE_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";
import { PENGUIN_DANCE_DEFAULT } from "../../../../../animations/animationKeys";
import { loadDigCoins, setupCoinDigging, updateCoinDigging } from "../../../../../../shared/game/scenes/world/rooms/coinDigging";
import { checkMember } from "../../../../../../shared/game/membership/membership";
import { sendDigCoinsPacket } from "../../../../../network/packets/world/digCoinsPacket";
import specialMoves from "../../../../gamedata/penguin/specialMoves.json";

const ROOM_SOUNDS = [
	"cavemine_sfx_LightOff.mp3",
	"cavemine_sfx_LightOn.mp3",
	"cavemine_sound_125.mp3",
	"cavemine_sound_126.mp3",
	"cavemine_sound_127.mp3",
	"cavemine_sound_156.mp3",
	"cavemine_sound_239.mp3",
	"cavemine_sound_402.mp3",
	"cavemine_sound_405.mp3",
	"cavemine_sound_495.mp3"
];

const MINERS_HELMET = 429;

export class CaveMineScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CAVE_MINE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cavemine",
			paths: ["assets/world/rooms/cavemine/cavemine.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cavemine-hit-triggers",
			paths: ["assets/world/rooms/cavemine/cavemine-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "cave_mine_walking_trigger",
			"paths": ["assets/world/rooms/cavemine/cave_mine_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/cavemine/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": CAVE_MINE_ROOM_MUSIC,
			"paths": ["assets/world/rooms/cavemine/cave_mine_room_music.mp3"]
		});

		loadDigCoins(this);
	}

	createContent() {
		// cavemineBackground26
		const cavemineBackground26 = this.add.image(-141.5, -50, "cavemine", "DefineSprite_26");
		cavemineBackground26.setOrigin(0, 0);

		// cavemineDigSignBtnDownOver
		const cavemineDigSignBtnDownOver = this.add.image(609, 204.9, "cavemine", "Shape_27");
		cavemineDigSignBtnDownOver.setOrigin(0, 0);
		cavemineDigSignBtnDownOver.visible = false;

		// cavemineDigSign
		const cavemineDigSign = this.add.image(612.5, 208.4, "cavemine", "cavemine_dig_sign_idle_0001");
		cavemineDigSign.setOrigin(0, 0);

		// cavemineDigSignBtn
		const cavemineDigSignBtn = this.add.image(612.1, 207.9, "cavemine", "Shape_28");
		cavemineDigSignBtn.setOrigin(0, 0);
		cavemineDigSignBtn.alpha = 0.001;

		// cavemineBackground63
		const cavemineBackground63 = this.add.image(736.1, 286.2, "cavemine", "DefineSprite_63");
		cavemineBackground63.setOrigin(0, 0);

		// cavemineEnterLakeBtn
		const cavemineEnterLakeBtn = this.add.image(854, 222, "cavemine", "Shape_67");
		cavemineEnterLakeBtn.setOrigin(0, 0);
		cavemineEnterLakeBtn.alpha = 0.001;

		// cavemineEnterLakeBtnUp
		const cavemineEnterLakeBtnUp = this.add.image(818, -316.9, "cavemine", "DefineSprite_66");
		cavemineEnterLakeBtnUp.setOrigin(0, 0);

		// cavemineEnterLakeBtnDownOver
		const cavemineEnterLakeBtnDownOver = this.add.image(818, 223.1, "cavemine", "DefineSprite_66");
		cavemineEnterLakeBtnDownOver.setOrigin(0, 0);
		cavemineEnterLakeBtnDownOver.visible = false;

		// cavemineItemBoxBtn
		const cavemineItemBoxBtn = this.add.image(589, 369.9, "cavemine", "Shape_77");
		cavemineItemBoxBtn.setOrigin(0, 0);
		cavemineItemBoxBtn.alpha = 0.001;

		// cavemineItemBoxBtnUp
		const cavemineItemBoxBtnUp = this.add.image(589.9, 365.7488, "cavemine", "DefineSprite_71");
		cavemineItemBoxBtnUp.setOrigin(0, 0);

		// cavemineItemBoxBtnDownOver
		const cavemineItemBoxBtnDownOver = this.add.image(582.701, 363.4423, "cavemine", "DefineSprite_71");
		cavemineItemBoxBtnDownOver.setOrigin(0, 0);
		cavemineItemBoxBtnDownOver.scaleX = 1.05;
		cavemineItemBoxBtnDownOver.scaleY = 1.05;
		cavemineItemBoxBtnDownOver.angle = -0.5004;
		cavemineItemBoxBtnDownOver.visible = false;

		// cavemineItemBoxBtnUp2
		const cavemineItemBoxBtnUp2 = this.add.image(746.8, 395.2, "cavemine", "Shape_72");
		cavemineItemBoxBtnUp2.setOrigin(0, 0);

		// cavemineItemBoxBtnDownOver2
		const cavemineItemBoxBtnDownOver2 = this.add.image(748.5, 393.2, "cavemine", "Shape_75");
		cavemineItemBoxBtnDownOver2.setOrigin(0, 0);
		cavemineItemBoxBtnDownOver2.visible = false;

		// cavemineItemBoxBtnDownOverUp
		const cavemineItemBoxBtnDownOverUp = this.add.image(792.8, 396.7, "cavemine", "Shape_73");
		cavemineItemBoxBtnDownOverUp.setOrigin(0, 0);

		// cavemineItemBoxBtnUp3
		const cavemineItemBoxBtnUp3 = this.add.image(822.9, 413.9, "cavemine", "Shape_74");
		cavemineItemBoxBtnUp3.setOrigin(0, 0);

		// cavemineItemBoxBtnDownOver3
		const cavemineItemBoxBtnDownOver3 = this.add.image(828.2, 413.3, "cavemine", "Shape_76");
		cavemineItemBoxBtnDownOver3.setOrigin(0, 0);
		cavemineItemBoxBtnDownOver3.visible = false;

		// cavemineBackground84
		const cavemineBackground84 = this.add.image(228.6328, -21.9808, "cavemine", "cavemine_background_84_idle_0001");
		cavemineBackground84.setOrigin(0, 0);
		cavemineBackground84.angle = -5.0001;

		// cavemineBackground842
		const cavemineBackground842 = this.add.sprite(240.8511, 14.0619, "cavemine", "cavemine_background_84_2_idle_0001");
		cavemineBackground842.setOrigin(0, 0);
		cavemineBackground842.angle = -5.0001;

		// cavemineBackground843
		const cavemineBackground843 = this.add.sprite(264.7599, 11.9701, "cavemine", "cavemine_background_84_3_idle_0001");
		cavemineBackground843.setOrigin(0, 0);
		cavemineBackground843.angle = -5.0001;

		// cavemineBackground844
		const cavemineBackground844 = this.add.sprite(288.6687, 9.8783, "cavemine", "cavemine_background_84_4_idle_0001");
		cavemineBackground844.setOrigin(0, 0);
		cavemineBackground844.angle = -5.0001;

		// cavemineBackground845
		const cavemineBackground845 = this.add.sprite(313.5737, 7.6994, "cavemine", "cavemine_background_84_5_idle_0001");
		cavemineBackground845.setOrigin(0, 0);
		cavemineBackground845.angle = -5.0001;

		// cavemineBackground846
		const cavemineBackground846 = this.add.sprite(336.4863, 5.6948, "cavemine", "cavemine_background_84_6_idle_0001");
		cavemineBackground846.setOrigin(0, 0);
		cavemineBackground846.angle = -5.0001;

		// cavemineBackground847
		const cavemineBackground847 = this.add.sprite(145.2158, 22.4291, "cavemine", "cavemine_background_84_7_idle_0001");
		cavemineBackground847.setOrigin(0, 0);
		cavemineBackground847.angle = -5.0001;

		// cavemineBackground848
		const cavemineBackground848 = this.add.sprite(169.1246, 20.3373, "cavemine", "cavemine_background_84_8_idle_0001");
		cavemineBackground848.setOrigin(0, 0);
		cavemineBackground848.angle = -5.0001;

		// cavemineBackground849
		const cavemineBackground849 = this.add.sprite(194.0296, 18.1584, "cavemine", "cavemine_background_84_9_idle_0001");
		cavemineBackground849.setOrigin(0, 0);
		cavemineBackground849.angle = -5.0001;

		// cavemineBackground8410
		const cavemineBackground8410 = this.add.sprite(216.9423, 16.1537, "cavemine", "cavemine_background_84_10_idle_0001");
		cavemineBackground8410.setOrigin(0, 0);
		cavemineBackground8410.angle = -5.0001;

		// cavemineBackground8411
		const cavemineBackground8411 = this.add.sprite(255.1131, 2.0156, "cavemine", "cavemine_background_84_11_idle_0001");
		cavemineBackground8411.setOrigin(0, 0);
		cavemineBackground8411.angle = -5.0001;

		// cavemineBackground8412
		const cavemineBackground8412 = this.add.sprite(279.0219, -0.0762, "cavemine", "cavemine_background_84_12_idle_0001");
		cavemineBackground8412.setOrigin(0, 0);
		cavemineBackground8412.angle = -5.0001;

		// cavemineBackground8413
		const cavemineBackground8413 = this.add.sprite(303.9269, -2.2552, "cavemine", "cavemine_background_84_13_idle_0001");
		cavemineBackground8413.setOrigin(0, 0);
		cavemineBackground8413.angle = -5.0001;

		// cavemineBackground8414
		const cavemineBackground8414 = this.add.sprite(326.8395, -4.2598, "cavemine", "cavemine_background_84_14_idle_0001");
		cavemineBackground8414.setOrigin(0, 0);
		cavemineBackground8414.angle = -5.0001;

		// cavemineBackground8415
		const cavemineBackground8415 = this.add.sprite(350.7483, -6.3516, "cavemine", "cavemine_background_84_15_idle_0001");
		cavemineBackground8415.setOrigin(0, 0);
		cavemineBackground8415.angle = -5.0001;

		// cavemineBackground8416
		const cavemineBackground8416 = this.add.sprite(159.4778, 10.3828, "cavemine", "cavemine_background_84_16_idle_0001");
		cavemineBackground8416.setOrigin(0, 0);
		cavemineBackground8416.angle = -5.0001;

		// cavemineBackground8417
		const cavemineBackground8417 = this.add.sprite(184.3828, 8.2038, "cavemine", "cavemine_background_84_17_idle_0001");
		cavemineBackground8417.setOrigin(0, 0);
		cavemineBackground8417.angle = -5.0001;

		// cavemineBackground8418
		const cavemineBackground8418 = this.add.sprite(207.2954, 6.1992, "cavemine", "cavemine_background_84_18_idle_0001");
		cavemineBackground8418.setOrigin(0, 0);
		cavemineBackground8418.angle = -5.0001;

		// cavemineBackground8419
		const cavemineBackground8419 = this.add.sprite(231.2043, 4.1074, "cavemine", "cavemine_background_84_19_idle_0001");
		cavemineBackground8419.setOrigin(0, 0);
		cavemineBackground8419.angle = -5.0001;

		// cavemineBackground8420
		const cavemineBackground8420 = this.add.sprite(135.569, 12.4746, "cavemine", "cavemine_background_84_20_idle_0001");
		cavemineBackground8420.setOrigin(0, 0);
		cavemineBackground8420.angle = -5.0001;

		// cavemineBackground8421
		const cavemineBackground8421 = this.add.sprite(274.2456, 21.7868, "cavemine", "cavemine_background_84_21_idle_0001");
		cavemineBackground8421.setOrigin(0, 0);
		cavemineBackground8421.angle = -5.0001;

		// cavemineBackground8422
		const cavemineBackground8422 = this.add.sprite(298.1544, 19.695, "cavemine", "cavemine_background_84_22_idle_0001");
		cavemineBackground8422.setOrigin(0, 0);
		cavemineBackground8422.angle = -5.0001;

		// cavemineBackground8423
		const cavemineBackground8423 = this.add.sprite(323.0594, 17.516, "cavemine", "cavemine_background_84_23_idle_0001");
		cavemineBackground8423.setOrigin(0, 0);
		cavemineBackground8423.angle = -5.0001;

		// cavemineBackground8424
		const cavemineBackground8424 = this.add.sprite(345.972, 15.5114, "cavemine", "cavemine_background_84_24_idle_0001");
		cavemineBackground8424.setOrigin(0, 0);
		cavemineBackground8424.angle = -5.0001;

		// cavemineBackground8425
		const cavemineBackground8425 = this.add.sprite(369.8809, 13.4196, "cavemine", "cavemine_background_84_25_idle_0001");
		cavemineBackground8425.setOrigin(0, 0);
		cavemineBackground8425.angle = -5.0001;

		// cavemineBackground8426
		const cavemineBackground8426 = this.add.sprite(178.6104, 30.154, "cavemine", "cavemine_background_84_26_idle_0001");
		cavemineBackground8426.setOrigin(0, 0);
		cavemineBackground8426.angle = -5.0001;

		// cavemineBackground8427
		const cavemineBackground8427 = this.add.sprite(203.5154, 27.975, "cavemine", "cavemine_background_84_27_idle_0001");
		cavemineBackground8427.setOrigin(0, 0);
		cavemineBackground8427.angle = -5.0001;

		// cavemineBackground8428
		const cavemineBackground8428 = this.add.sprite(226.428, 25.9704, "cavemine", "cavemine_background_84_28_idle_0001");
		cavemineBackground8428.setOrigin(0, 0);
		cavemineBackground8428.angle = -5.0001;

		// cavemineBackground8429
		const cavemineBackground8429 = this.add.sprite(250.3368, 23.8786, "cavemine", "cavemine_background_84_29_idle_0001");
		cavemineBackground8429.setOrigin(0, 0);
		cavemineBackground8429.angle = -5.0001;

		// cavemineBackground8430
		const cavemineBackground8430 = this.add.sprite(154.7015, 32.2458, "cavemine", "cavemine_background_84_30_idle_0001");
		cavemineBackground8430.setOrigin(0, 0);
		cavemineBackground8430.angle = -5.0001;

		// cavemineBackground8431
		const cavemineBackground8431 = this.add.sprite(360.3951, 3.603, "cavemine", "cavemine_background_84_31_idle_0001");
		cavemineBackground8431.setOrigin(0, 0);
		cavemineBackground8431.angle = -5.0001;

		// cavemineGoldRevealBg
		const cavemineGoldRevealBg = this.add.image(-1, -81, "cavemine", "cavemine_gold_reveal_bg_idle_0001");
		cavemineGoldRevealBg.setOrigin(0, 0);

		// cavemineGoldRevealBgBtn
		const cavemineGoldRevealBgBtn = this.add.image(87.5, -40, "cavemine", "Shape_94");
		cavemineGoldRevealBgBtn.setOrigin(0, 0);
		cavemineGoldRevealBgBtn.alpha = 0.001;

		// cavemineGoldRevealBgBtnUp
		const cavemineGoldRevealBgBtnUp = this.add.image(88, -440, "cavemine", "DefineSprite_93");
		cavemineGoldRevealBgBtnUp.setOrigin(0, 0);

		// cavemineGoldRevealBgBtnDownOver
		const cavemineGoldRevealBgBtnDownOver = this.add.image(88, -40, "cavemine", "DefineSprite_93");
		cavemineGoldRevealBgBtnDownOver.setOrigin(0, 0);
		cavemineGoldRevealBgBtnDownOver.visible = false;

		// cavemine499
		const cavemine499 = this.add.image(282.3, 284.2, "cavemine", "DefineSprite_499");
		cavemine499.setOrigin(0, 0);
		cavemine499.setDepth(155235);

		// cavemine501
		const cavemine501 = this.add.image(231.4, 292.9, "cavemine", "DefineSprite_501");
		cavemine501.setOrigin(0, 0);
		cavemine501.setDepth(160142);

		// cavemine503
		const cavemine503 = this.add.image(485.8, 294, "cavemine", "DefineSprite_503");
		cavemine503.setOrigin(0, 0);
		cavemine503.setDepth(218252);

		// cavemine505
		const cavemine505 = this.add.image(266.8, 303.6, "cavemine", "DefineSprite_505");
		cavemine505.setOrigin(0, 0);
		cavemine505.setDepth(234171);

		// cavemine507
		const cavemine507 = this.add.image(208, 398.5, "cavemine", "DefineSprite_507");
		cavemine507.setOrigin(0, 0);
		cavemine507.setDepth(253136);

		// cavemineEnterMine509
		const cavemineEnterMine509 = this.add.image(-72.3, 360, "cavemine", "DefineSprite_509");
		cavemineEnterMine509.setOrigin(0, 0);
		cavemineEnterMine509.setDepth(270080);

		// cavemineEnterMineBtn
		const cavemineEnterMineBtn = this.add.image(-49, 319, "cavemine", "Shape_513");
		cavemineEnterMineBtn.setOrigin(0, 0);
		cavemineEnterMineBtn.alpha = 0.001;
		cavemineEnterMineBtn.setDepth(270080);

		// cavemineEnterMineBtnUp
		const cavemineEnterMineBtnUp = this.add.image(-321.2, 384.4, "cavemine", "DefineSprite_512");
		cavemineEnterMineBtnUp.setOrigin(0, 0);
		cavemineEnterMineBtnUp.setDepth(270080);

		// cavemineEnterMineBtnDownOver
		const cavemineEnterMineBtnDownOver = this.add.image(38.8, 384.4, "cavemine", "DefineSprite_512");
		cavemineEnterMineBtnDownOver.setOrigin(0, 0);
		cavemineEnterMineBtnDownOver.visible = false;
		cavemineEnterMineBtnDownOver.setDepth(270080);

		// cavemine517
		const cavemine517 = this.add.image(-141.5, -41.5, "cavemine", "DefineSprite_517");
		cavemine517.setOrigin(0, 0);
		cavemine517.setDepth(350020);

		// cavemine519
		const cavemine519 = this.add.image(220.5, 715.9, "cavemine", "DefineSprite_519");
		cavemine519.setOrigin(0, 0);
		cavemine519.setDepth(358134);

		// cavemine521
		const cavemine521 = this.add.image(341.5, 763.8, "cavemine", "DefineSprite_521");
		cavemine521.setOrigin(0, 0);
		cavemine521.setDepth(383195);

		// cavemine523
		const cavemine523 = this.add.image(44.7, 709.4, "cavemine", "DefineSprite_523");
		cavemine523.setOrigin(0, 0);
		cavemine523.setDepth(448111);

		// cavemine525
		const cavemine525 = this.add.image(343.2, 510.2, "cavemine", "DefineSprite_525");
		cavemine525.setOrigin(0, 0);
		cavemine525.setDepth(263194);

		// cavemine537
		const cavemine537 = this.add.image(249.1, -42, "cavemine", "DefineSprite_537");
		cavemine537.setOrigin(0, 0);
		cavemine537.setDepth(370380);

		// cavemineGoldRevealObj
		const cavemineGoldRevealObj = this.add.image(59, -81, "cavemine", "cavemine_gold_reveal_obj_idle_0001");
		cavemineGoldRevealObj.setOrigin(0, 0);
		cavemineGoldRevealObj.setDepth(185380);

		// cavemineForeground590
		const cavemineForeground590 = this.add.image(-142.5, -42.5, "cavemine", "DefineSprite_590");
		cavemineForeground590.setOrigin(0, 0);
		cavemineForeground590.setDepth(900001);

		// cavemineStool02Btn
		const cavemineStool02Btn = this.add.image(340, 760, "cavemine", "Shape_592");
		cavemineStool02Btn.setOrigin(0, 0);
		cavemineStool02Btn.alpha = 0.001;

		// cavemineStool01Btn
		const cavemineStool01Btn = this.add.image(218, 714.0003, "cavemine", "Shape_592");
		cavemineStool01Btn.setOrigin(0, 0);
		cavemineStool01Btn.scaleY = 0.9;
		cavemineStool01Btn.alpha = 0.001;

		// cavemineDigArea
		const cavemineDigArea = this.add.image(199.5, 478, "cavemine", "DefineSprite_595");
		cavemineDigArea.setOrigin(0, 0);
		cavemineDigArea.visible = false;

		// cavemineBlock
		const cavemineBlock = this.add.image(0, 0, "cavemine", "DefineSprite_597");
		cavemineBlock.setOrigin(0, 0);
		cavemineBlock.visible = false;

		// cavemineMine
		const cavemineMine = this.add.image(0, 542, "cavemine", "DefineSprite_599");
		cavemineMine.setOrigin(0, 0);
		cavemineMine.visible = false;

		// cavemineLake
		const cavemineLake = this.add.image(855.6, 366, "cavemine", "DefineSprite_601");
		cavemineLake.setOrigin(0, 0);
		cavemineLake.visible = false;

		// cavemineFreeItem
		const cavemineFreeItem = this.add.image(576.7, 415, "cavemine", "DefineSprite_603");
		cavemineFreeItem.setOrigin(0, 0);
		cavemineFreeItem.visible = false;

		// cavemineGoldPuffle
		const cavemineGoldPuffle = this.add.image(288, 334, "cavemine", "DefineSprite_605");
		cavemineGoldPuffle.setOrigin(0, 0);
		cavemineGoldPuffle.visible = false;

		// cavemineSuperCoinRewardAnimClip
		const cavemineSuperCoinRewardAnimClip = this.add.sprite(0, 0, "cavemine-coins", "coin100/0001");
		cavemineSuperCoinRewardAnimClip.setOrigin(0.4549, 0.7498);
		cavemineSuperCoinRewardAnimClip.visible = false;

		// cavemineCoinRewardAnimClip
		const cavemineCoinRewardAnimClip = this.add.sprite(0, 0, "cavemine-coins", "coin1/0001");
		cavemineCoinRewardAnimClip.setOrigin(0.5695, 1.011);
		cavemineCoinRewardAnimClip.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_2_idle",
			"phaserAnimationKey": "cavemine_background_84_2_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_2_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_3_idle",
			"phaserAnimationKey": "cavemine_background_84_3_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_3_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_4_idle",
			"phaserAnimationKey": "cavemine_background_84_4_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_4_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_5_idle",
			"phaserAnimationKey": "cavemine_background_84_5_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_5_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_6_idle",
			"phaserAnimationKey": "cavemine_background_84_6_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_6_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_7_idle",
			"phaserAnimationKey": "cavemine_background_84_7_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_7_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_8_idle",
			"phaserAnimationKey": "cavemine_background_84_8_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_8_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_9_idle",
			"phaserAnimationKey": "cavemine_background_84_9_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_9_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_10_idle",
			"phaserAnimationKey": "cavemine_background_84_10_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_10_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_11_idle",
			"phaserAnimationKey": "cavemine_background_84_11_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_11_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_12_idle",
			"phaserAnimationKey": "cavemine_background_84_12_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_12_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_13_idle",
			"phaserAnimationKey": "cavemine_background_84_13_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_13_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_14_idle",
			"phaserAnimationKey": "cavemine_background_84_14_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_14_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_15_idle",
			"phaserAnimationKey": "cavemine_background_84_15_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_15_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_16_idle",
			"phaserAnimationKey": "cavemine_background_84_16_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_16_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_17_idle",
			"phaserAnimationKey": "cavemine_background_84_17_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_17_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_18_idle",
			"phaserAnimationKey": "cavemine_background_84_18_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_18_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_19_idle",
			"phaserAnimationKey": "cavemine_background_84_19_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_19_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_20_idle",
			"phaserAnimationKey": "cavemine_background_84_20_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_20_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_21_idle",
			"phaserAnimationKey": "cavemine_background_84_21_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_21_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_22_idle",
			"phaserAnimationKey": "cavemine_background_84_22_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_22_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_23_idle",
			"phaserAnimationKey": "cavemine_background_84_23_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_23_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_24_idle",
			"phaserAnimationKey": "cavemine_background_84_24_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_24_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_25_idle",
			"phaserAnimationKey": "cavemine_background_84_25_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_25_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_26_idle",
			"phaserAnimationKey": "cavemine_background_84_26_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_26_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_27_idle",
			"phaserAnimationKey": "cavemine_background_84_27_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_27_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_28_idle",
			"phaserAnimationKey": "cavemine_background_84_28_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_28_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_29_idle",
			"phaserAnimationKey": "cavemine_background_84_29_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_29_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_30_idle",
			"phaserAnimationKey": "cavemine_background_84_30_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_30_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cavemine_background_84_31_idle",
			"phaserAnimationKey": "cavemine_background_84_31_idle_play",
			"textureKey": "cavemine",
			"framePrefix": "cavemine_background_84_31_idle_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		cavemineBackground842.play("cavemine_background_84_2_idle_play");
		cavemineBackground843.play("cavemine_background_84_3_idle_play");
		cavemineBackground844.play("cavemine_background_84_4_idle_play");
		cavemineBackground845.play("cavemine_background_84_5_idle_play");
		cavemineBackground846.play("cavemine_background_84_6_idle_play");
		cavemineBackground847.play("cavemine_background_84_7_idle_play");
		cavemineBackground848.play("cavemine_background_84_8_idle_play");
		cavemineBackground849.play("cavemine_background_84_9_idle_play");
		cavemineBackground8410.play("cavemine_background_84_10_idle_play");
		cavemineBackground8411.play("cavemine_background_84_11_idle_play");
		cavemineBackground8412.play("cavemine_background_84_12_idle_play");
		cavemineBackground8413.play("cavemine_background_84_13_idle_play");
		cavemineBackground8414.play("cavemine_background_84_14_idle_play");
		cavemineBackground8415.play("cavemine_background_84_15_idle_play");
		cavemineBackground8416.play("cavemine_background_84_16_idle_play");
		cavemineBackground8417.play("cavemine_background_84_17_idle_play");
		cavemineBackground8418.play("cavemine_background_84_18_idle_play");
		cavemineBackground8419.play("cavemine_background_84_19_idle_play");
		cavemineBackground8420.play("cavemine_background_84_20_idle_play");
		cavemineBackground8421.play("cavemine_background_84_21_idle_play");
		cavemineBackground8422.play("cavemine_background_84_22_idle_play");
		cavemineBackground8423.play("cavemine_background_84_23_idle_play");
		cavemineBackground8424.play("cavemine_background_84_24_idle_play");
		cavemineBackground8425.play("cavemine_background_84_25_idle_play");
		cavemineBackground8426.play("cavemine_background_84_26_idle_play");
		cavemineBackground8427.play("cavemine_background_84_27_idle_play");
		cavemineBackground8428.play("cavemine_background_84_28_idle_play");
		cavemineBackground8429.play("cavemine_background_84_29_idle_play");
		cavemineBackground8430.play("cavemine_background_84_30_idle_play");
		cavemineBackground8431.play("cavemine_background_84_31_idle_play");
		// Creating animations ends here

		// caveMineWalkingTriggerPng
		const caveMineWalkingTriggerPng = this.physics.add.sprite(760, 480, "cave_mine_walking_trigger");
		caveMineWalkingTriggerPng.alpha = 0.001;
		caveMineWalkingTriggerPng.alphaTopLeft = 0.001;
		caveMineWalkingTriggerPng.alphaTopRight = 0.001;
		caveMineWalkingTriggerPng.alphaBottomLeft = 0.001;
		caveMineWalkingTriggerPng.alphaBottomRight = 0.001;

		// caveMineMineTrigger
		const caveMineMineTrigger = this.add.image(110, 618, "cavemine-hit-triggers", "caveMineMineTrigger");
		caveMineMineTrigger.visible = false;

		// caveMineHiddenroomTrigger
		const caveMineHiddenroomTrigger = this.add.image(963, 416, "cavemine-hit-triggers", "caveMineHiddenroomTrigger");
		caveMineHiddenroomTrigger.visible = false;

		// cavemineHardHatTrigger
		const cavemineHardHatTrigger = this.add.image(696, 466, "cavemine-hit-triggers", "cavemineHardHatTrigger");
		cavemineHardHatTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "cave_mine_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([caveMineWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([caveMineMineTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE, 1120, 710);
		}]);

		this.triggers.push([caveMineHiddenroomTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_HIDDEN_LAKE, 200, 550);
		}]);

		this.triggers.push([cavemineHardHatTrigger, () => {
			if(isNewTriggerEntry(this, "cavemine_hardhat")) {
				buyItem(MINERS_HELMET);
			}
		}]);

		this.triggers.push([cavemineGoldPuffle, () => {
			if(isNewTriggerEntry(this, "cavemine_goldpuffle") && checkMember(this, "gold_quest")) {
				this.sceneManager.launch(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
			}
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		cavemineDigSignBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemineEnterLakeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemineItemBoxBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemineGoldRevealBgBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemineEnterMineBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		cavemineStool02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		cavemineStool01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		cavemineDigSignBtn.on("pointerover", () => {
			cavemineDigSignBtnDownOver.visible = true;
		});

		cavemineDigSignBtn.on("pointerout", () => {
			cavemineDigSignBtnDownOver.visible = false;
		});

		cavemineEnterLakeBtn.on("pointerover", () => {
			cavemineEnterLakeBtnUp.visible = false;
			cavemineEnterLakeBtnDownOver.visible = true;
			this.audioManager.play("cavemine_sfx_LightOn");
		});

		cavemineEnterLakeBtn.on("pointerout", () => {
			cavemineEnterLakeBtnUp.visible = true;
			cavemineEnterLakeBtnDownOver.visible = false;
			this.audioManager.play("cavemine_sfx_LightOff");
		});

		cavemineItemBoxBtn.on("pointerover", () => {
			cavemineItemBoxBtnUp.visible = false;
			cavemineItemBoxBtnUp2.visible = false;
			cavemineItemBoxBtnUp3.visible = false;
			cavemineItemBoxBtnDownOver.visible = true;
			cavemineItemBoxBtnDownOver2.visible = true;
			cavemineItemBoxBtnDownOver3.visible = true;
		});

		cavemineItemBoxBtn.on("pointerout", () => {
			cavemineItemBoxBtnUp.visible = true;
			cavemineItemBoxBtnUp2.visible = true;
			cavemineItemBoxBtnUp3.visible = true;
			cavemineItemBoxBtnDownOver.visible = false;
			cavemineItemBoxBtnDownOver2.visible = false;
			cavemineItemBoxBtnDownOver3.visible = false;
		});

		cavemineGoldRevealBgBtn.on("pointerover", () => {
			cavemineGoldRevealBgBtnUp.visible = false;
			cavemineGoldRevealBgBtnDownOver.visible = true;
		});

		cavemineGoldRevealBgBtn.on("pointerout", () => {
			cavemineGoldRevealBgBtnUp.visible = true;
			cavemineGoldRevealBgBtnDownOver.visible = false;
		});

		cavemineEnterMineBtn.on("pointerover", () => {
			cavemineEnterMineBtnUp.visible = false;
			cavemineEnterMineBtnDownOver.visible = true;
			this.audioManager.play("cavemine_sfx_LightOn");
		});

		cavemineEnterMineBtn.on("pointerout", () => {
			cavemineEnterMineBtnUp.visible = true;
			cavemineEnterMineBtnDownOver.visible = false;
			this.audioManager.play("cavemine_sfx_LightOff");
		});

		cavemineDigSignBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
		});
		cavemineStool01Btn.on("pointerup", () => {
			walkToPoint(this, 270, 738);
		});

		cavemineStool02Btn.on("pointerup", () => {
			walkToPoint(this, 392, 788);
		});

		cavemineItemBoxBtn.on("pointerup", () => {
			walkToPoint(this, 660, 480);
		});

		cavemineEnterMineBtn.on("pointerup", () => {
			walkToPoint(this, 120, 610);
		});

		cavemineEnterLakeBtn.on("pointerup", () => {
			walkToPoint(this, 970, 410);
		});

		cavemineGoldRevealBgBtn.on("pointerup", () => {
			walkToPoint(this, 370, 364);
		});
		// All interactive events end here

		setupCoinDigging(this, {
			area: cavemineDigArea,
			coin: cavemineCoinRewardAnimClip,
			jackpot: cavemineSuperCoinRewardAnimClip,
			moves: specialMoves.dance,
			isDancing: (client) => client.animation === PENGUIN_DANCE_DEFAULT,
			sendDig: sendDigCoinsPacket
		});

		this.audioManager.play(CAVE_MINE_ROOM_MUSIC);

		super.createContent(this);
	}

	update(time, delta) {
		super.update();
		updateCoinDigging(this, delta);
	}
}
