import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_SKI_HILL, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKI_HILL_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onWaddleTrigger } from "../../waddles/waddleHelper";
import { setupSleds } from "./skihillHelper.js";
import { FOUR_SEAT_SLED, LEFT_TWO_SEAT_SLED, RIGHT_TWO_SEAT_SLED, THREE_SEAT_SLED } from "../../../../../../shared/game/scenes/waddle/waddleIds.js";
import { walkToPoint } from "../../walkHelper";

export class SkihillScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_HILL);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skihill",
			paths: ["assets/world/rooms/skihill/skihill.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skihill-hit-triggers",
			paths: ["assets/world/rooms/skihill/skihill-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "skihill_walking_trigger",
			paths: ["assets/world/rooms/skihill/skihill_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: SKI_HILL_ROOM_MUSIC,
			paths: ["assets/world/rooms/skihill/skihill_music.mp3"]
		});
	}

	createContent() {
		// skihillBlock
		const skihillBlock = this.add.image(0, 0, "skihill", "DefineSprite_101");
		skihillBlock.setOrigin(0, 0);
		skihillBlock.visible = false;

		// skihillWeatherEffects
		const skihillWeatherEffects = this.add.image(-1520, -160, "skihill", "DefineSprite_186");
		skihillWeatherEffects.setOrigin(0, 0);

		// skihillBackground194
		const skihillBackground194 = this.add.image(-172.9, 146, "skihill", "DefineSprite_194");
		skihillBackground194.setOrigin(0, 0);

		// skihillBackground202
		const skihillBackground202 = this.add.image(943.8, 87.4, "skihill", "skihill_background_202_idle_0001");
		skihillBackground202.setOrigin(0, 0);

		// skihillBackground2022Static
		const skihillBackground2022Static = this.add.image(1065.8, 156.4, "skihill", "skihill_background_202_2_static");
		skihillBackground2022Static.setOrigin(0, 0);

		// skihillBackground2022
		const skihillBackground2022 = this.add.sprite(1065.8, 156.4, "skihill", "skihill_background_202_2_idle_0001");
		skihillBackground2022.setOrigin(0, 0);

		// skihillBackground259
		const skihillBackground259 = this.add.image(-120, -80, "skihill", "skihill_background_259_idle_0001");
		skihillBackground259.setOrigin(0, 0);

		// skihillBackground2592Static
		const skihillBackground2592Static = this.add.image(655.7, 10, "skihill", "skihill_background_259_2_static");
		skihillBackground2592Static.setOrigin(0, 0);

		// skihillBackground2592
		const skihillBackground2592 = this.add.sprite(655.7, 10, "skihill", "skihill_background_259_2_idle_0001");
		skihillBackground2592.setOrigin(0, 0);

		// skihillCatalogueBtn
		const skihillCatalogueBtn = this.add.image(449.2997, 160.3684, "skihill", "Shape_268");
		skihillCatalogueBtn.setOrigin(0, 0);
		skihillCatalogueBtn.scaleX = 0.9989;
		skihillCatalogueBtn.scaleY = 0.9989;
		skihillCatalogueBtn.angle = -8.7492;
		skihillCatalogueBtn.alpha = 0.001;

		// skihillCatalogueBtnUp
		const skihillCatalogueBtnUp = this.add.image(455.0261, 159.4872, "skihill", "Shape_260");
		skihillCatalogueBtnUp.setOrigin(0, 0);
		skihillCatalogueBtnUp.scaleX = 0.9989;
		skihillCatalogueBtnUp.scaleY = 0.9989;
		skihillCatalogueBtnUp.angle = -8.7492;

		// skihillCatalogueBtnDownOver
		const skihillCatalogueBtnDownOver = this.add.sprite(454.6462, 157.0189, "skihill", "DefineSprite_267/DefineSprite_267_0001");
		skihillCatalogueBtnDownOver.setOrigin(0, 0);
		skihillCatalogueBtnDownOver.scaleX = 0.9989;
		skihillCatalogueBtnDownOver.scaleY = 0.9989;
		skihillCatalogueBtnDownOver.angle = -8.7492;
		skihillCatalogueBtnDownOver.visible = false;

		// skihillCatalogueBtnDownOverUp
		const skihillCatalogueBtnDownOverUp = this.add.image(471.7796, 152.7649, "skihill", "Shape_261");
		skihillCatalogueBtnDownOverUp.setOrigin(0, 0);
		skihillCatalogueBtnDownOverUp.scaleX = 0.9989;
		skihillCatalogueBtnDownOverUp.scaleY = 0.9989;
		skihillCatalogueBtnDownOverUp.angle = -8.7492;

		// skihillHutBtn
		const skihillHutBtn = this.add.image(980.5, 259.6, "skihill", "Shape_271");
		skihillHutBtn.setOrigin(0, 0);
		skihillHutBtn.alpha = 0.001;

		// skihillExitBtn
		const skihillExitBtn = this.add.image(1147.8, 417.5, "skihill", "Shape_273");
		skihillExitBtn.setOrigin(0, 0);
		skihillExitBtn.alpha = 0.001;

		// skihillSeat0
		const skihillSeat0 = this.add.image(155.7, 456, "skihill", "DefineSprite_277");
		skihillSeat0.setOrigin(0, 0);
		skihillSeat0.visible = false;

		// skihillWaddle100279
		const skihillWaddle100279 = this.add.image(181.2, 499.4, "skihill", "DefineSprite_279");
		skihillWaddle100279.setOrigin(0, 0);
		skihillWaddle100279.setDepth(239101);

		// skihillSeat1
		const skihillSeat1 = this.add.image(213.7, 505, "skihill", "DefineSprite_277");
		skihillSeat1.setOrigin(0, 0);
		skihillSeat1.visible = false;
		skihillSeat1.setDepth(239101);

		// skihillWaddle100281
		const skihillWaddle100281 = this.add.image(250, 539.2, "skihill", "DefineSprite_281");
		skihillWaddle100281.setOrigin(0, 0);
		skihillWaddle100281.setDepth(239101);

		// skihillSeat2
		const skihillSeat2 = this.add.image(280.3, 547.5, "skihill", "DefineSprite_277");
		skihillSeat2.setOrigin(0, 0);
		skihillSeat2.visible = false;
		skihillSeat2.setDepth(239101);

		// skihillWaddle100283
		const skihillWaddle100283 = this.add.image(308.8, 578.8, "skihill", "DefineSprite_283");
		skihillWaddle100283.setOrigin(0, 0);
		skihillWaddle100283.setDepth(239101);

		// skihillSeat3
		const skihillSeat3 = this.add.image(355.6, 578, "skihill", "DefineSprite_277");
		skihillSeat3.setOrigin(0, 0);
		skihillSeat3.visible = false;
		skihillSeat3.setDepth(239101);

		// skihillGameBtn
		const skihillGameBtn = this.add.image(157, 459.9, "skihill", "Shape_285");
		skihillGameBtn.setOrigin(0, 0);
		skihillGameBtn.alpha = 0.001;
		skihillGameBtn.setDepth(239101);

		// skihillWaddle101277
		const skihillWaddle101277 = this.add.image(488.5, 598.9, "skihill", "DefineSprite_277");
		skihillWaddle101277.setOrigin(0, 0);
		skihillWaddle101277.visible = false;
		skihillWaddle101277.setDepth(304317);

		// skihillWaddle101289
		const skihillWaddle101289 = this.add.image(561.1, 608, "skihill", "DefineSprite_289");
		skihillWaddle101289.setOrigin(0, 0);
		skihillWaddle101289.setDepth(304317);

		// skihillWaddle101291
		const skihillWaddle101291 = this.add.image(675.5, 614.7, "skihill", "DefineSprite_291");
		skihillWaddle101291.setOrigin(0, 0);
		skihillWaddle101291.visible = false;
		skihillWaddle101291.setDepth(304317);

		// skihillWaddle1012912
		const skihillWaddle1012912 = this.add.image(582, 612.6, "skihill", "DefineSprite_291");
		skihillWaddle1012912.setOrigin(0, 0);
		skihillWaddle1012912.visible = false;
		skihillWaddle1012912.setDepth(304317);

		// skihillWaddle101292
		const skihillWaddle101292 = this.add.image(671.7, 612, "skihill", "Shape_292");
		skihillWaddle101292.setOrigin(0, 0);
		skihillWaddle101292.setDepth(304317);

		// skihillGameBtn2
		const skihillGameBtn2 = this.add.image(478.7, 584.5, "skihill", "Shape_293");
		skihillGameBtn2.setOrigin(0, 0);
		skihillGameBtn2.alpha = 0.001;

		// skihillWaddle102291
		const skihillWaddle102291 = this.add.image(885.6, 608.7, "skihill", "DefineSprite_291");
		skihillWaddle102291.setOrigin(0, 0);
		skihillWaddle102291.visible = false;
		skihillWaddle102291.setDepth(313467);

		// skihillWaddle102296
		const skihillWaddle102296 = this.add.image(875, 610, "skihill", "Shape_296");
		skihillWaddle102296.setOrigin(0, 0);
		skihillWaddle102296.setDepth(313467);

		// skihillWaddle1022912
		const skihillWaddle1022912 = this.add.image(785.6, 614.7, "skihill", "DefineSprite_291");
		skihillWaddle1022912.setOrigin(0, 0);
		skihillWaddle1022912.visible = false;
		skihillWaddle1022912.setDepth(313467);

		// skihillGameBtn3
		const skihillGameBtn3 = this.add.image(782.5, 583.8, "skihill", "Shape_297");
		skihillGameBtn3.setOrigin(0, 0);
		skihillGameBtn3.alpha = 0.001;

		// skihillSeat14
		const skihillSeat14 = this.add.image(1093.6, 561.2, "skihill", "DefineSprite_301");
		skihillSeat14.setOrigin(0, 0);
		skihillSeat14.visible = false;

		// skihillWaddle103303
		const skihillWaddle103303 = this.add.image(1062.2, 585.6, "skihill", "DefineSprite_303");
		skihillWaddle103303.setOrigin(0, 0);
		skihillWaddle103303.setDepth(291570);

		// skihillSeat03
		const skihillSeat03 = this.add.image(1013.3, 588.6, "skihill", "DefineSprite_301");
		skihillSeat03.setOrigin(0, 0);
		skihillSeat03.visible = false;
		skihillSeat03.setDepth(291570);

		// skihillGameBtn4
		const skihillGameBtn4 = this.add.image(997.8, 551.8, "skihill", "Shape_304");
		skihillGameBtn4.setOrigin(0, 0);
		skihillGameBtn4.alpha = 0.001;

		// skihill308
		const skihill308 = this.add.image(950.7, 55.5, "skihill", "DefineSprite_308");
		skihill308.setOrigin(0, 0);
		skihill308.setDepth(161521);

		// skihill310
		const skihill310 = this.add.image(1158.1, 509, "skihill", "DefineSprite_310");
		skihill310.setOrigin(0, 0);
		skihill310.setDepth(288598);

		// skihill312
		const skihill312 = this.add.image(966.5, 607.9, "skihill", "DefineSprite_312");
		skihill312.setOrigin(0, 0);
		skihill312.setDepth(337501);

		// skihill314
		const skihill314 = this.add.image(431, 537.1, "skihill", "DefineSprite_314");
		skihill314.setOrigin(0, 0);
		skihill314.setDepth(302242);

		// skihillForeground
		const skihillForeground = this.add.image(80.5, 745.9, "skihill", "DefineSprite_316");
		skihillForeground.setOrigin(0, 0);
		skihillForeground.setDepth(900001);

		// skihillMtnCatBtn
		const skihillMtnCatBtn = this.add.zone(1438.25, 893.3, 125.3, 107.8);
		skihillMtnCatBtn.setDepth(950000);

		// skihillMtnCatBtnUp
		const skihillMtnCatBtnUp = this.add.image(1380.9, 845, "skihill", "Shape_317");
		skihillMtnCatBtnUp.setOrigin(0, 0);
		skihillMtnCatBtnUp.setDepth(950000);

		// skihillMtnCatBtnDownOver
		const skihillMtnCatBtnDownOver = this.add.image(1375.6, 840.5, "skihill", "Shape_318");
		skihillMtnCatBtnDownOver.setOrigin(0, 0);
		skihillMtnCatBtnDownOver.visible = false;
		skihillMtnCatBtnDownOver.setDepth(950000);

		// skihillInterface321
		const skihillInterface321 = this.add.image(239, -81, "skihill", "Shape_321");
		skihillInterface321.setOrigin(0, 0);
		skihillInterface321.setDepth(900002);

		// skihillPlaza
		const skihillPlaza = this.add.image(1168.5, 416, "skihill", "DefineSprite_324");
		skihillPlaza.setOrigin(0, 0);
		skihillPlaza.scaleX = 2.7482;
		skihillPlaza.scaleY = 2.7185;
		skihillPlaza.visible = false;
		skihillPlaza.setDepth(900002);

		// skihillWaddle100
		const skihillWaddle100 = this.add.image(143.0166, 438.5578, "skihill", "DefineSprite_326");
		skihillWaddle100.setOrigin(0, 0);
		skihillWaddle100.scaleX = 1.0029;
		skihillWaddle100.scaleY = 0.4289;
		skihillWaddle100.visible = false;
		skihillWaddle100.setDepth(239101);

		// skihillWaddle1012
		const skihillWaddle1012 = this.add.image(471.2, 585.9, "skihill", "DefineSprite_328");
		skihillWaddle1012.setOrigin(0, 0);
		skihillWaddle1012.visible = false;
		skihillWaddle1012.setDepth(304317);

		// skihillWaddle1022
		const skihillWaddle1022 = this.add.image(775.3, 588.9, "skihill", "DefineSprite_330");
		skihillWaddle1022.setOrigin(0, 0);
		skihillWaddle1022.visible = false;
		skihillWaddle1022.setDepth(313467);

		// skihillWaddle103
		const skihillWaddle103 = this.add.image(991.3, 550.8, "skihill", "DefineSprite_332");
		skihillWaddle103.setOrigin(0, 0);
		skihillWaddle103.visible = false;
		skihillWaddle103.setDepth(291570);

		// skihillVillage
		const skihillVillage = this.add.image(841.8291, 308.9712, "skihill", "DefineSprite_324");
		skihillVillage.setOrigin(0, 0);
		skihillVillage.scaleX = 2.0692;
		skihillVillage.scaleY = 2.3959;
		skihillVillage.angle = -119.2778;
		skihillVillage.visible = false;
		skihillVillage.setDepth(900002);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skihill_background_202_2_idle",
			"phaserAnimationKey": "skihill_background_202_2_idle_play",
			"textureKey": "skihill",
			"framePrefix": "skihill_background_202_2_idle_",
			"frames": Array.from({ length: 235 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skihill_background_259_2_idle",
			"phaserAnimationKey": "skihill_background_259_2_idle_play",
			"textureKey": "skihill",
			"framePrefix": "skihill_background_259_2_idle_",
			"frames": Array.from({ length: 235 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skihill_catalogue_btn_down_over_animation",
			"phaserAnimationKey": "skihill_catalogue_btn_down_over_animation_play",
			"textureKey": "skihill",
			"framePrefix": "DefineSprite_267/DefineSprite_267_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		skihillBackground2022.play("skihill_background_202_2_idle_play");
		skihillBackground2592.play("skihill_background_259_2_idle_play");
		// Creating animations ends here

		// skihillWalkingTrigger
		const skihillWalkingTrigger = this.physics.add.sprite(760, 480, "skihill_walking_trigger");
		skihillWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "skihill_walking_trigger");
		// skihillWaddle100GameTrigger
		const skihillWaddle100GameTrigger = this.add.image(313, 559, "skihill-hit-triggers", "skihillWaddle100GameTrigger");
		skihillWaddle100GameTrigger.visible = false;

		// skihillWaddle101GameTrigger
		const skihillWaddle101GameTrigger = this.add.image(622, 653, "skihill-hit-triggers", "skihillWaddle101GameTrigger");
		skihillWaddle101GameTrigger.visible = false;

		// skihillWaddle102GameTrigger
		const skihillWaddle102GameTrigger = this.add.image(892, 654, "skihill-hit-triggers", "skihillWaddle102GameTrigger");
		skihillWaddle102GameTrigger.visible = false;

		// skihillWaddle103GameTrigger
		const skihillWaddle103GameTrigger = this.add.image(1111, 620, "skihill-hit-triggers", "skihillWaddle103GameTrigger");
		skihillWaddle103GameTrigger.visible = false;

		this.triggers.push([skihillWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// skihillPlazaExit
		const skihillPlazaExit = this.add.image(1246, 505, "skihill-hit-triggers", "skihillPlazaExit");
		skihillPlazaExit.visible = false;
		this.triggers.push([skihillPlazaExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 446, 584);
		}]);
		skihillPlazaExit.setDepth(900002);

		// skihillVillageExit
		const skihillVillageExit = this.add.image(899, 266, "skihill-hit-triggers", "skihillVillageExit");
		skihillVillageExit.visible = false;
		this.triggers.push([skihillVillageExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 446, 584);
		}]);
		skihillVillageExit.setDepth(900002);

		this.triggers.push([skihillWaddle100GameTrigger, () => {
			onWaddleTrigger(this, FOUR_SEAT_SLED);
		}]);

		this.triggers.push([skihillWaddle101GameTrigger, () => {
			onWaddleTrigger(this, THREE_SEAT_SLED);
		}]);

		this.triggers.push([skihillWaddle102GameTrigger, () => {
			onWaddleTrigger(this, LEFT_TWO_SEAT_SLED);
		}]);

		this.triggers.push([skihillWaddle103GameTrigger, () => {
			onWaddleTrigger(this, RIGHT_TWO_SEAT_SLED);
		}]);


		// Setting all interactives sprites starts here
		skihillCatalogueBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillHutBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		skihillExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		skihillGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skihillMtnCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, skihillGameBtn, "sled_hint", 297.0, 499.8);
		addHint(this, skihillGameBtn2, "sled_hint", 612.0, 555.2);
		addHint(this, skihillGameBtn3, "sled_hint", 885.7, 575.4);
		addHint(this, skihillGameBtn4, "sled_hint", 1096.3, 555.0);

		skihillCatalogueBtn.on("pointerover", () => {
			skihillCatalogueBtnUp.visible = false;
			skihillCatalogueBtnDownOver.visible = true;
			skihillCatalogueBtnDownOver.play("skihill_catalogue_btn_down_over_animation_play");
		});

		skihillCatalogueBtn.on("pointerout", () => {
			skihillCatalogueBtnUp.visible = true;
			skihillCatalogueBtnDownOver.visible = false;
			skihillCatalogueBtnDownOver.stop();
		});

		skihillMtnCatBtn.on("pointerover", () => {
			skihillMtnCatBtnUp.visible = false;
			skihillMtnCatBtnDownOver.visible = true;
		});

		skihillMtnCatBtn.on("pointerout", () => {
			skihillMtnCatBtnUp.visible = true;
			skihillMtnCatBtnDownOver.visible = false;
		});

		skihillMtnCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKI_HILL);
		});

		skihillCatalogueBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKI_HILL);
		});

		skihillExitBtn.on("pointerup", () => {
			walkToPoint(this, 1260, 506);
		});

		skihillHutBtn.on("pointerup", () => {
			walkToPoint(this, 1044, 306);
		});

		skihillGameBtn.on("pointerup", () => {
			walkToPoint(this, 304, 540);
		});

		skihillGameBtn2.on("pointerup", () => {
			walkToPoint(this, 644, 628);
		});

		skihillGameBtn3.on("pointerup", () => {
			walkToPoint(this, 866, 628);
		});

		skihillGameBtn4.on("pointerup", () => {
			walkToPoint(this, 1076, 600);
		});
		// All interactive events end here

		setupSleds(this, {
			[FOUR_SEAT_SLED]: [skihillSeat0, skihillSeat1, skihillSeat2, skihillSeat3],
			[THREE_SEAT_SLED]: [skihillWaddle101277, skihillWaddle1012912, skihillWaddle101291],
			[LEFT_TWO_SEAT_SLED]: [skihillWaddle1022912, skihillWaddle102291],
			[RIGHT_TWO_SEAT_SLED]: [skihillSeat03, skihillSeat14]
		});

		this.audioManager.play(SKI_HILL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
