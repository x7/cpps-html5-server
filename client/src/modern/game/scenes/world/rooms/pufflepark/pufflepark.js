import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_GAME_PUFFLE_ROUNDUP, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PUFFLE_PARK_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"pufflepark_slideCatPuffle.mp3",
	"pufflepark_slideDogPuffle.mp3",
	"pufflepark_slideGeneric01.mp3",
	"pufflepark_slideGeneric02.mp3",
	"pufflepark_snoringLoopSFX.mp3",
	"pufflepark_sound_356.mp3",
	"pufflepark_sound_371.mp3",
	"pufflepark_sound_372.mp3",
	"pufflepark_ziplineCatPuffle.mp3",
	"pufflepark_ziplineDogPuffle.mp3",
	"pufflepark_ziplineGeneric01.mp3",
	"pufflepark_ziplineGeneric02.mp3"
];

export class PuffleParkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_PARK);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflepark",
			paths: ["assets/world/rooms/pufflepark/pufflepark.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflepark-hit-triggers",
			paths: ["assets/world/rooms/pufflepark/pufflepark-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "puffle_park_walking_trigger",
			"paths": ["assets/world/rooms/pufflepark/puffle_park_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflepark/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_PARK_ROOM_MUSIC,
			"paths": [`assets/world/rooms/plaza/${PUFFLE_PARK_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// puffleparkWeatherEffects
		const puffleparkWeatherEffects = this.add.image(-1520, -160, "pufflepark", "DefineSprite_258");
		puffleparkWeatherEffects.setOrigin(0, 0);

		// puffleparkBackgroundCacheAsBitmap01
		const puffleparkBackgroundCacheAsBitmap01 = this.add.image(-136, -42, "pufflepark", "DefineSprite_288");
		puffleparkBackgroundCacheAsBitmap01.setOrigin(0, 0);

		// puffleparkBackground290
		const puffleparkBackground290 = this.add.image(1283.8, 667.2, "pufflepark", "DefineSprite_290");
		puffleparkBackground290.setOrigin(0, 0);

		// puffleparkGate
		const puffleparkGate = this.add.sprite(543.4, -483.6, "pufflepark", "DefineSprite_310/DefineSprite_310_0001");
		puffleparkGate.setOrigin(0, 0);

		// puffleparkPuffleOtrough
		const puffleparkPuffleOtrough = this.add.sprite(299, -288.7, "pufflepark", "DefineSprite_319/DefineSprite_319_0001");
		puffleparkPuffleOtrough.setOrigin(0, 0);

		// puffleparkPetshopCacheAsBitmap
		const puffleparkPetshopCacheAsBitmap = this.add.image(-136, -42, "pufflepark", "DefineSprite_326");
		puffleparkPetshopCacheAsBitmap.setOrigin(0, 0);

		// puffleparkDoorBtn
		const puffleparkDoorBtn = this.add.image(90.9, 123.9, "pufflepark", "Shape_329");
		puffleparkDoorBtn.setOrigin(0, 0);
		puffleparkDoorBtn.alpha = 0.001;

		// puffleparkDoorBtnUp
		const puffleparkDoorBtnUp = this.add.image(89.3, 122.4, "pufflepark", "Shape_327");
		puffleparkDoorBtnUp.setOrigin(0, 0);

		// puffleparkDoorBtnDownOver
		const puffleparkDoorBtnDownOver = this.add.image(89.3, 122.4, "pufflepark", "Shape_328");
		puffleparkDoorBtnDownOver.setOrigin(0, 0);
		puffleparkDoorBtnDownOver.visible = false;

		// puffleparkPetshopRightSideCacheAsBitmap
		const puffleparkPetshopRightSideCacheAsBitmap = this.add.image(-168.9, 68.8, "pufflepark", "DefineSprite_337");
		puffleparkPetshopRightSideCacheAsBitmap.setOrigin(0, 0);

		// puffleparkSlideSnowPuff
		const puffleparkSlideSnowPuff = this.add.sprite(-381.8207, 851.177, "pufflepark", "DefineSprite_352/DefineSprite_352_0001");
		puffleparkSlideSnowPuff.setOrigin(0, 0);

		// puffleparkFoodBowl02
		const puffleparkFoodBowl02 = this.add.image(122.6, -312.1, "pufflepark", "pufflepark_food_bowl02_idle_0001");
		puffleparkFoodBowl02.setOrigin(0, 0);
		puffleparkFoodBowl02.setDepth(151277);

		// puffleparkFoodBowl01
		const puffleparkFoodBowl01 = this.add.image(15.2, -296.9, "pufflepark", "pufflepark_food_bowl01_idle_0001");
		puffleparkFoodBowl01.setOrigin(0, 0);
		puffleparkFoodBowl01.setDepth(159223);

		// puffleparkPuffleTreeBack
		const puffleparkPuffleTreeBack = this.add.sprite(1038.2, 193.7, "pufflepark", "DefineSprite_377/DefineSprite_377_0001");
		puffleparkPuffleTreeBack.setOrigin(0, 0);
		puffleparkPuffleTreeBack.setDepth(120577);

		// pufflepark379
		const pufflepark379 = this.add.image(820.7, 202.5, "pufflepark", "DefineSprite_379");
		pufflepark379.setOrigin(0, 0);
		pufflepark379.setDepth(163441);

		// pufflepark381
		const pufflepark381 = this.add.image(833.8, 337, "pufflepark", "DefineSprite_381");
		pufflepark381.setOrigin(0, 0);
		pufflepark381.setDepth(192475);

		// pufflepark385
		const pufflepark385 = this.add.image(716.7, 328.1, "pufflepark", "DefineSprite_385");
		pufflepark385.setOrigin(0, 0);
		pufflepark385.setDepth(194414);

		// pufflepark387
		const pufflepark387 = this.add.image(718, 397.4, "pufflepark", "DefineSprite_387");
		pufflepark387.setOrigin(0, 0);
		pufflepark387.setDepth(226417);

		// pufflepark389
		const pufflepark389 = this.add.image(925.6, 408.8, "pufflepark", "DefineSprite_389");
		pufflepark389.setOrigin(0, 0);
		pufflepark389.setDepth(209517);

		// puffleparkPuffleToyComp
		const puffleparkPuffleToyComp = this.add.sprite(1039.2, 143.8, "pufflepark", "DefineSprite_398/DefineSprite_398_0001");
		puffleparkPuffleToyComp.setOrigin(0, 0);
		puffleparkPuffleToyComp.setDepth(124534);

		// puffleparkPuffleTreeFront400
		const puffleparkPuffleTreeFront400 = this.add.image(1269, 476.3, "pufflepark", "DefineSprite_400");
		puffleparkPuffleTreeFront400.setOrigin(0, 0);
		puffleparkPuffleTreeFront400.setDepth(278567);

		// puffleparkRestingTree
		const puffleparkRestingTree = this.add.sprite(995.2, 205, "pufflepark", "DefineSprite_405/DefineSprite_405_0001");
		puffleparkRestingTree.setOrigin(0, 0);
		puffleparkRestingTree.setDepth(278567);

		// puffleparkPlaySignComp
		const puffleparkPlaySignComp = this.add.image(1220.7, 556, "pufflepark", "pufflepark_play_sign_comp_idle_0001");
		puffleparkPlaySignComp.setOrigin(0, 0);
		puffleparkPlaySignComp.setDepth(278567);

		// puffleparkPlaySignComp2
		const puffleparkPlaySignComp2 = this.add.sprite(1204.4, 477.4, "pufflepark", "pufflepark_play_sign_comp_2_idle_0001");
		puffleparkPlaySignComp2.setOrigin(0, 0);
		puffleparkPlaySignComp2.setDepth(278567);

		// puffleparkPuffleTreeFront419
		const puffleparkPuffleTreeFront419 = this.add.image(948.2, 553.7, "pufflepark", "DefineSprite_419");
		puffleparkPuffleTreeFront419.setOrigin(0, 0);
		puffleparkPuffleTreeFront419.setDepth(278567);

		// puffleparkPole
		const puffleparkPole = this.add.sprite(1203.2, 173.2, "pufflepark", "DefineSprite_424/DefineSprite_424_0001");
		puffleparkPole.setOrigin(0, 0);
		puffleparkPole.setDepth(278567);

		// pufflepark427
		const pufflepark427 = this.add.image(1071.6, 608.4, "pufflepark", "DefineSprite_427");
		pufflepark427.setOrigin(0, 0);
		pufflepark427.setDepth(318548);

		// puffleparkTireSwing
		const puffleparkTireSwing = this.add.sprite(1274.1, 222, "pufflepark", "DefineSprite_433/DefineSprite_433_0001");
		puffleparkTireSwing.setOrigin(0, 0);
		puffleparkTireSwing.setDepth(288664);

		// puffleparkZipSeatAnimation
		const puffleparkZipSeatAnimation = this.add.sprite(363.3, -129, "pufflepark", "DefineSprite_440/DefineSprite_440_0001");
		puffleparkZipSeatAnimation.setOrigin(0, 0);
		puffleparkZipSeatAnimation.visible = false;
		puffleparkZipSeatAnimation.setDepth(212231);

		// pufflepark442
		const pufflepark442 = this.add.image(382.8, 308.2, "pufflepark", "DefineSprite_442");
		pufflepark442.setOrigin(0, 0);
		pufflepark442.setDepth(231209);

		// puffleparkHydrant
		const puffleparkHydrant = this.add.sprite(581.1, -313.4, "pufflepark", "DefineSprite_447/DefineSprite_447_0001");
		puffleparkHydrant.setOrigin(0, 0);
		puffleparkHydrant.setDepth(181310);

		// puffleparkZiplineComp
		const puffleparkZiplineComp = this.add.sprite(505.7052, 318.5754, "pufflepark", "pufflepark_zipline_comp_idle_0001");
		puffleparkZiplineComp.setOrigin(0, 0);
		puffleparkZiplineComp.setDepth(380447);

		// puffleparkZiplineComp2
		const puffleparkZiplineComp2 = this.add.sprite(420.6654, 330.1754, "pufflepark", "pufflepark_zipline_comp_2_idle_0001");
		puffleparkZiplineComp2.setOrigin(0, 0);
		puffleparkZiplineComp2.setDepth(380447);

		// puffleparkZiplineComp3
		const puffleparkZiplineComp3 = this.add.image(455.6, 329.4, "pufflepark", "pufflepark_zipline_comp_3_idle_0001");
		puffleparkZiplineComp3.setOrigin(0, 0);
		puffleparkZiplineComp3.setDepth(380447);

		// puffleparkZiplineComp4
		const puffleparkZiplineComp4 = this.add.sprite(511.9402, 309.4805, "pufflepark", "pufflepark_zipline_comp_4_idle_0001");
		puffleparkZiplineComp4.setOrigin(0, 0);
		puffleparkZiplineComp4.setDepth(380447);

		// puffleparkZiplineComp5
		const puffleparkZiplineComp5 = this.add.sprite(433.3004, 321.9805, "pufflepark", "pufflepark_zipline_comp_5_idle_0001");
		puffleparkZiplineComp5.setOrigin(0, 0);
		puffleparkZiplineComp5.setDepth(380447);

		// puffleparkZiplineComp6
		const puffleparkZiplineComp6 = this.add.image(819.1, 645.6, "pufflepark", "pufflepark_zipline_comp_6_idle_0001");
		puffleparkZiplineComp6.setOrigin(0, 0);
		puffleparkZiplineComp6.setDepth(380447);

		// puffleparkSlideSidePost
		const puffleparkSlideSidePost = this.add.sprite(-644.7, 469.1, "pufflepark", "DefineSprite_484/DefineSprite_484_0001");
		puffleparkSlideSidePost.setOrigin(0, 0);
		puffleparkSlideSidePost.setDepth(284096);

		// puffleparkSlideComp486
		const puffleparkSlideComp486 = this.add.image(336.5, 716.2, "pufflepark", "DefineSprite_486");
		puffleparkSlideComp486.setOrigin(0, 0);
		puffleparkSlideComp486.setDepth(261065);

		// puffleparkSlide
		const puffleparkSlide = this.add.sprite(-763.5, 473.6, "pufflepark", "DefineSprite_491/DefineSprite_491_0001");
		puffleparkSlide.setOrigin(0, 0);
		puffleparkSlide.setDepth(261065);

		// puffleparkSlideComp493
		const puffleparkSlideComp493 = this.add.image(165.6, 743.7, "pufflepark", "DefineSprite_493");
		puffleparkSlideComp493.setOrigin(0, 0);
		puffleparkSlideComp493.setDepth(261065);

		// pufflepark496
		const pufflepark496 = this.add.image(18.1, 515.8, "pufflepark", "DefineSprite_496");
		pufflepark496.setOrigin(0, 0);
		pufflepark496.setDepth(308024);

		// pufflepark498
		const pufflepark498 = this.add.image(-160.1, 475.5, "pufflepark", "DefineSprite_498");
		pufflepark498.setOrigin(0, 0);

		// pufflepark500
		const pufflepark500 = this.add.image(-15.3, 654.5, "pufflepark", "DefineSprite_500");
		pufflepark500.setOrigin(0, 0);
		pufflepark500.setDepth(349021);

		// pufflepark502
		const pufflepark502 = this.add.image(1091, 756.7, "pufflepark", "DefineSprite_502");
		pufflepark502.setOrigin(0, 0);
		pufflepark502.setDepth(396568);

		// pufflepark504
		const pufflepark504 = this.add.image(1465.2, 604.5, "pufflepark", "DefineSprite_504");
		pufflepark504.setOrigin(0, 0);
		pufflepark504.setDepth(384786);

		// puffleparkPuffleRoundupPost
		const puffleparkPuffleRoundupPost = this.add.sprite(1486, 613.5, "pufflepark", "DefineSprite_509/DefineSprite_509_0001");
		puffleparkPuffleRoundupPost.setOrigin(0, 0);
		puffleparkPuffleRoundupPost.setDepth(408759);

		// pufflepark511
		const pufflepark511 = this.add.image(897.7, 470.1, "pufflepark", "DefineSprite_511");
		pufflepark511.setOrigin(0, 0);
		pufflepark511.setDepth(269459);

		// puffleparkHydrantWaterAnimation
		const puffleparkHydrantWaterAnimation = this.add.image(601, -196.8, "pufflepark", "pufflepark_hydrant_water_animation_idle_0001");
		puffleparkHydrantWaterAnimation.setOrigin(0, 0);
		puffleparkHydrantWaterAnimation.setDepth(179310);

		// puffleparkForegroundCacheAsBitmap
		const puffleparkForegroundCacheAsBitmap = this.add.image(-174.8, 688.7, "pufflepark", "DefineSprite_554");
		puffleparkForegroundCacheAsBitmap.setOrigin(0, 0);
		puffleparkForegroundCacheAsBitmap.setDepth(900001);

		// puffleparkPuffleRoundupSign
		const puffleparkPuffleRoundupSign = this.add.sprite(1250.5, 598.1, "pufflepark", "DefineSprite_565/DefineSprite_565_0001");
		puffleparkPuffleRoundupSign.setOrigin(0, 0);
		puffleparkPuffleRoundupSign.setDepth(900001);

		// puffleparkBlock
		const puffleparkBlock = this.add.image(0, 0, "pufflepark", "DefineSprite_569");
		puffleparkBlock.setOrigin(0, 0);
		puffleparkBlock.visible = false;

		// puffleparkPetShopTrigger
		const puffleparkPetShopTrigger = this.add.image(46.2, 310.4, "pufflepark", "DefineSprite_571");
		puffleparkPetShopTrigger.setOrigin(0, 0);
		puffleparkPetShopTrigger.visible = false;

		// puffleparkSlideTrigger
		const puffleparkSlideTrigger = this.add.image(27.2, 467.2, "pufflepark", "DefineSprite_573");
		puffleparkSlideTrigger.setOrigin(0, 0);
		puffleparkSlideTrigger.visible = false;

		// puffleparkZiplineTrigger
		const puffleparkZiplineTrigger = this.add.image(412.8, 403.2, "pufflepark", "DefineSprite_575");
		puffleparkZiplineTrigger.setOrigin(0, 0);
		puffleparkZiplineTrigger.visible = false;

		// puffleparkTireSwingTrigger
		const puffleparkTireSwingTrigger = this.add.image(1118.4, 581.1, "pufflepark", "DefineSprite_577");
		puffleparkTireSwingTrigger.setOrigin(0, 0);
		puffleparkTireSwingTrigger.visible = false;

		// puffleparkPuffleRoundupTrigger
		const puffleparkPuffleRoundupTrigger = this.add.image(1310.4, 755.2, "pufflepark", "DefineSprite_579");
		puffleparkPuffleRoundupTrigger.setOrigin(0, 0);
		puffleparkPuffleRoundupTrigger.visible = false;

		// puffleparkPlazaTrigger
		const puffleparkPlazaTrigger = this.add.image(571.2, 203.2, "pufflepark", "DefineSprite_581");
		puffleparkPlazaTrigger.setOrigin(0, 0);
		puffleparkPlazaTrigger.visible = false;

		// puffleparkFeedPuffle02Trigger
		const puffleparkFeedPuffle02Trigger = this.add.image(416.4, 255.9, "pufflepark", "DefineSprite_583");
		puffleparkFeedPuffle02Trigger.setOrigin(0, 0);
		puffleparkFeedPuffle02Trigger.visible = false;

		// puffleparkFeedPuffle01Trigger
		const puffleparkFeedPuffle01Trigger = this.add.image(302, 271.5, "pufflepark", "DefineSprite_583");
		puffleparkFeedPuffle01Trigger.setOrigin(0, 0);
		puffleparkFeedPuffle01Trigger.visible = false;

		// puffleparkPuffleRestTrigger
		const puffleparkPuffleRestTrigger = this.add.image(1035.8, 484.5, "pufflepark", "DefineSprite_584");
		puffleparkPuffleRestTrigger.setOrigin(0, 0);
		puffleparkPuffleRestTrigger.visible = false;

		// puffleparkHydrantTrigger
		const puffleparkHydrantTrigger = this.add.image(588.1, 323.7, "pufflepark", "DefineSprite_586");
		puffleparkHydrantTrigger.setOrigin(0, 0);
		puffleparkHydrantTrigger.visible = false;

		// puffleparkPuffleToyTrigger
		const puffleparkPuffleToyTrigger = this.add.image(1053.2, 273, "pufflepark", "DefineSprite_587");
		puffleparkPuffleToyTrigger.setOrigin(0, 0);
		puffleparkPuffleToyTrigger.visible = false;

		// puffleparkGateNavBtn
		const puffleparkGateNavBtn = this.add.image(540.6, 15.1, "pufflepark", "Shape_589");
		puffleparkGateNavBtn.setOrigin(0, 0);
		puffleparkGateNavBtn.alpha = 0.001;

		// puffleparkPuffleOstation02NavBtn
		const puffleparkPuffleOstation02NavBtn = this.add.image(414.3, 121.1, "pufflepark", "Shape_591");
		puffleparkPuffleOstation02NavBtn.setOrigin(0, 0);
		puffleparkPuffleOstation02NavBtn.alpha = 0.001;

		// puffleparkPuffleOstation01NavBtn
		const puffleparkPuffleOstation01NavBtn = this.add.image(295.9, 121.7, "pufflepark", "Shape_593");
		puffleparkPuffleOstation01NavBtn.setOrigin(0, 0);
		puffleparkPuffleOstation01NavBtn.alpha = 0.001;

		// puffleparkSlideNavBtn
		const puffleparkSlideNavBtn = this.add.image(26.4, 407.6, "pufflepark", "Shape_595");
		puffleparkSlideNavBtn.setOrigin(0, 0);
		puffleparkSlideNavBtn.alpha = 0.001;

		// puffleparkZiplineNavBtn
		const puffleparkZiplineNavBtn = this.add.image(412.8, 325, "pufflepark", "Shape_597");
		puffleparkZiplineNavBtn.setOrigin(0, 0);
		puffleparkZiplineNavBtn.alpha = 0.001;

		// puffleparkHydrantNavBtn
		const puffleparkHydrantNavBtn = this.add.image(584.6, 288, "pufflepark", "Shape_599");
		puffleparkHydrantNavBtn.setOrigin(0, 0);
		puffleparkHydrantNavBtn.alpha = 0.001;

		// puffleparkPuffleToyNavBtn
		const puffleparkPuffleToyNavBtn = this.add.image(1050.1, 153.9, "pufflepark", "Shape_601");
		puffleparkPuffleToyNavBtn.setOrigin(0, 0);
		puffleparkPuffleToyNavBtn.alpha = 0.001;

		// puffleparkInsideTreeNavBtn
		const puffleparkInsideTreeNavBtn = this.add.image(1035.8, 406, "pufflepark", "Shape_603");
		puffleparkInsideTreeNavBtn.setOrigin(0, 0);
		puffleparkInsideTreeNavBtn.alpha = 0.001;

		// puffleparkTireSwingNavBtn
		const puffleparkTireSwingNavBtn = this.add.image(1118.4, 485.5, "pufflepark", "Shape_605");
		puffleparkTireSwingNavBtn.setOrigin(0, 0);
		puffleparkTireSwingNavBtn.alpha = 0.001;

		// puffleparkPuffleRoundupNavBtn
		const puffleparkPuffleRoundupNavBtn = this.add.image(1296.1, 616.7, "pufflepark", "Shape_607");
		puffleparkPuffleRoundupNavBtn.setOrigin(0, 0);
		puffleparkPuffleRoundupNavBtn.alpha = 0.001;

		// puffleparkInterface
		const puffleparkInterface = this.add.image(239, -81, "pufflepark", "DefineSprite_610");
		puffleparkInterface.setOrigin(0, 0);
		puffleparkInterface.setDepth(900002);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_play_sign_comp_2_idle",
			"phaserAnimationKey": "pufflepark_play_sign_comp_2_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_play_sign_comp_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_play_sign_comp_2_tire_swing_nav_btn_over",
			"phaserAnimationKey": "pufflepark_play_sign_comp_2_tire_swing_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_play_sign_comp_2_tire_swing_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_2_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_2_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_2_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_2_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_2_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_4_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_4_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_4_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_4_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_4_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_5_idle",
			"phaserAnimationKey": "pufflepark_zipline_comp_5_idle_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflepark_zipline_comp_5_zipline_nav_btn_over",
			"phaserAnimationKey": "pufflepark_zipline_comp_5_zipline_nav_btn_over_play",
			"textureKey": "pufflepark",
			"framePrefix": "pufflepark_zipline_comp_5_zipline_nav_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		// Creating animations ends here

		// puffleParkWalkingTriggerPng
		const puffleParkWalkingTriggerPng = this.physics.add.sprite(760, 480, "puffle_park_walking_trigger");
		puffleParkWalkingTriggerPng.alpha = 0.001;
		puffleParkWalkingTriggerPng.alphaTopLeft = 0.001;
		puffleParkWalkingTriggerPng.alphaTopRight = 0.001;
		puffleParkWalkingTriggerPng.alphaBottomLeft = 0.001;
		puffleParkWalkingTriggerPng.alphaBottomRight = 0.001;

		// puffleParkPlazaTriggerPng
		const puffleParkPlazaTriggerPng = this.add.image(672, 243, "pufflepark-hit-triggers", "puffleParkPlazaTriggerPng");
		puffleParkPlazaTriggerPng.visible = false;

		// puffleParkPetShopTriggerPng
		const puffleParkPetShopTriggerPng = this.add.image(152, 377, "pufflepark-hit-triggers", "puffleParkPetShopTriggerPng");
		puffleParkPetShopTriggerPng.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "puffle_park_walking_trigger");

		// puffleparkPuffleRoundupGameTrigger
		const puffleparkPuffleRoundupGameTrigger = this.add.image(1411, 849, "pufflepark-hit-triggers", "puffleparkPuffleRoundupGameTrigger");
		puffleparkPuffleRoundupGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([puffleParkWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([puffleParkPlazaTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 200, 600);
		}]);

		this.triggers.push([puffleParkPetShopTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP, 1216, 624);
		}]);
		this.triggers.push([puffleparkPuffleRoundupGameTrigger, () => {
			onGamePromptTrigger(this, "pufflepark_puffle_roundup_game_trigger", "Would you like to play\nPuffle Roundup?", SCENE_GAME_PUFFLE_ROUNDUP);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		puffleparkDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkGateNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkPuffleOstation02NavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkPuffleOstation01NavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkSlideNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkZiplineNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkHydrantNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkPuffleToyNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkInsideTreeNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkTireSwingNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		puffleparkPuffleRoundupNavBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, puffleparkPuffleRoundupNavBtn, "roundup_hint", 1283.9, 724.3);

		puffleparkDoorBtn.on("pointerover", () => {
			puffleparkDoorBtnUp.visible = false;
			puffleparkDoorBtnDownOver.visible = true;
		});

		puffleparkDoorBtn.on("pointerout", () => {
			puffleparkDoorBtnUp.visible = true;
			puffleparkDoorBtnDownOver.visible = false;
		});

		puffleparkPuffleOstation01NavBtn.on("pointerover", () => {
			puffleparkPuffleOtrough.setFrame("DefineSprite_319/DefineSprite_319_0002");
		});

		puffleparkPuffleOstation01NavBtn.on("pointerout", () => {
			puffleparkPuffleOtrough.setFrame("DefineSprite_319/DefineSprite_319_0001");
		});

		puffleparkPuffleOstation02NavBtn.on("pointerover", () => {
			puffleparkPuffleOtrough.setFrame("DefineSprite_319/DefineSprite_319_0002");
		});

		puffleparkPuffleOstation02NavBtn.on("pointerout", () => {
			puffleparkPuffleOtrough.setFrame("DefineSprite_319/DefineSprite_319_0001");
		});

		puffleparkTireSwingNavBtn.on("pointerover", () => {
			puffleparkTireSwing.setFrame("DefineSprite_433/DefineSprite_433_0002");
			puffleparkPlaySignComp2.play("pufflepark_play_sign_comp_2_tire_swing_nav_btn_over_play");
		});

		puffleparkTireSwingNavBtn.on("pointerout", () => {
			puffleparkTireSwing.setFrame("DefineSprite_433/DefineSprite_433_0001");
			puffleparkPlaySignComp2.play({ key: "pufflepark_play_sign_comp_2_idle_play", startFrame: 0 });
		});

		puffleparkInsideTreeNavBtn.on("pointerover", () => {
			puffleparkRestingTree.setFrame("DefineSprite_405/DefineSprite_405_0002");
			puffleparkPole.setFrame("DefineSprite_424/DefineSprite_424_0002");
			puffleparkPuffleTreeBack.setFrame("DefineSprite_377/DefineSprite_377_0002");
			puffleparkPuffleToyComp.setFrame("DefineSprite_398/DefineSprite_398_0003");
			puffleparkTireSwing.setFrame("DefineSprite_433/DefineSprite_433_0003");
		});

		puffleparkInsideTreeNavBtn.on("pointerout", () => {
			puffleparkRestingTree.setFrame("DefineSprite_405/DefineSprite_405_0001");
			puffleparkPole.setFrame("DefineSprite_424/DefineSprite_424_0001");
			puffleparkPuffleTreeBack.setFrame("DefineSprite_377/DefineSprite_377_0001");
			puffleparkPuffleToyComp.setFrame("DefineSprite_398/DefineSprite_398_0001");
			puffleparkTireSwing.setFrame("DefineSprite_433/DefineSprite_433_0001");
		});

		puffleparkPuffleToyNavBtn.on("pointerover", () => {
			puffleparkPuffleToyComp.setFrame("DefineSprite_398/DefineSprite_398_0002");
		});

		puffleparkPuffleToyNavBtn.on("pointerout", () => {
			puffleparkPuffleToyComp.setFrame("DefineSprite_398/DefineSprite_398_0001");
		});

		puffleparkSlideNavBtn.on("pointerover", () => {
			puffleparkSlide.setFrame("DefineSprite_491/DefineSprite_491_0002");
			puffleparkSlideSidePost.setFrame("DefineSprite_484/DefineSprite_484_0002");
		});

		puffleparkSlideNavBtn.on("pointerout", () => {
			puffleparkSlide.setFrame("DefineSprite_491/DefineSprite_491_0001");
			puffleparkSlideSidePost.setFrame("DefineSprite_484/DefineSprite_484_0001");
		});

		puffleparkHydrantNavBtn.on("pointerover", () => {
			puffleparkHydrant.setFrame("DefineSprite_447/DefineSprite_447_0002");
		});

		puffleparkHydrantNavBtn.on("pointerout", () => {
			puffleparkHydrant.setFrame("DefineSprite_447/DefineSprite_447_0001");
		});

		puffleparkGateNavBtn.on("pointerover", () => {
			puffleparkGate.setFrame("DefineSprite_310/DefineSprite_310_0002");
		});

		puffleparkGateNavBtn.on("pointerout", () => {
			puffleparkGate.setFrame("DefineSprite_310/DefineSprite_310_0001");
		});

		puffleparkPuffleRoundupNavBtn.on("pointerover", () => {
			puffleparkPuffleRoundupSign.setFrame("DefineSprite_565/DefineSprite_565_0002");
			puffleparkPuffleRoundupPost.setFrame("DefineSprite_509/DefineSprite_509_0002");
		});

		puffleparkPuffleRoundupNavBtn.on("pointerout", () => {
			puffleparkPuffleRoundupSign.setFrame("DefineSprite_565/DefineSprite_565_0001");
			puffleparkPuffleRoundupPost.setFrame("DefineSprite_509/DefineSprite_509_0001");
		});

		puffleparkPuffleRoundupNavBtn.on("pointerup", () => {
			this.roomMouseMovementManager.movePlayer(1424, 860);
		});

		puffleparkZiplineNavBtn.on("pointerover", () => {
			puffleparkZiplineComp.play("pufflepark_zipline_comp_zipline_nav_btn_over_play");
			puffleparkZiplineComp2.play("pufflepark_zipline_comp_2_zipline_nav_btn_over_play");
			puffleparkZiplineComp4.play("pufflepark_zipline_comp_4_zipline_nav_btn_over_play");
			puffleparkZiplineComp5.play("pufflepark_zipline_comp_5_zipline_nav_btn_over_play");
		});

		puffleparkZiplineNavBtn.on("pointerout", () => {
			puffleparkZiplineComp.play({ key: "pufflepark_zipline_comp_idle_play", startFrame: 0 });
			puffleparkZiplineComp2.play({ key: "pufflepark_zipline_comp_2_idle_play", startFrame: 0 });
			puffleparkZiplineComp4.play({ key: "pufflepark_zipline_comp_4_idle_play", startFrame: 0 });
			puffleparkZiplineComp5.play({ key: "pufflepark_zipline_comp_5_idle_play", startFrame: 0 });
		});
		puffleparkSlideNavBtn.on("pointerup", () => {
			walkToPoint(this, 106, 500);
		});

		puffleparkDoorBtn.on("pointerup", () => {
			walkToPoint(this, 168, 346);
		});

		puffleparkPuffleOstation01NavBtn.on("pointerup", () => {
			walkToPoint(this, 380, 294);
		});

		puffleparkPuffleOstation02NavBtn.on("pointerup", () => {
			walkToPoint(this, 486, 270);
		});

		puffleparkGateNavBtn.on("pointerup", () => {
			walkToPoint(this, 648, 252);
		});

		puffleparkZiplineNavBtn.on("pointerup", () => {
			walkToPoint(this, 474, 444);
		});

		puffleparkHydrantNavBtn.on("pointerup", () => {
			walkToPoint(this, 706, 360);
		});

		puffleparkPuffleToyNavBtn.on("pointerup", () => {
			walkToPoint(this, 1138, 288);
		});

		puffleparkInsideTreeNavBtn.on("pointerup", () => {
			walkToPoint(this, 1102, 534);
		});

		puffleparkTireSwingNavBtn.on("pointerup", () => {
			walkToPoint(this, 1186, 614);
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_PARK_ROOM_MUSIC); // Plaza is the same as puffle park

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
