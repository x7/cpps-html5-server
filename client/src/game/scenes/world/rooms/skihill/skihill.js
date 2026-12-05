import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_SKI_HILL, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKI_HILL_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "skihill",
			paths: ["assets/world/rooms/skihill/skihill-pack.json"]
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

		// skihillSeat1
		const skihillSeat1 = this.add.image(213.7, 505, "skihill", "DefineSprite_277");
		skihillSeat1.setOrigin(0, 0);
		skihillSeat1.visible = false;

		// skihillWaddle100281
		const skihillWaddle100281 = this.add.image(250, 539.2, "skihill", "DefineSprite_281");
		skihillWaddle100281.setOrigin(0, 0);

		// skihillSeat2
		const skihillSeat2 = this.add.image(280.3, 547.5, "skihill", "DefineSprite_277");
		skihillSeat2.setOrigin(0, 0);
		skihillSeat2.visible = false;

		// skihillWaddle100283
		const skihillWaddle100283 = this.add.image(308.8, 578.8, "skihill", "DefineSprite_283");
		skihillWaddle100283.setOrigin(0, 0);

		// skihillSeat3
		const skihillSeat3 = this.add.image(355.6, 578, "skihill", "DefineSprite_277");
		skihillSeat3.setOrigin(0, 0);
		skihillSeat3.visible = false;

		// skihillGameBtn
		const skihillGameBtn = this.add.image(157, 459.9, "skihill", "Shape_285");
		skihillGameBtn.setOrigin(0, 0);
		skihillGameBtn.alpha = 0.001;

		// skihillWaddle101277
		const skihillWaddle101277 = this.add.image(488.5, 598.9, "skihill", "DefineSprite_277");
		skihillWaddle101277.setOrigin(0, 0);
		skihillWaddle101277.visible = false;

		// skihillWaddle101289
		const skihillWaddle101289 = this.add.image(561.1, 608, "skihill", "DefineSprite_289");
		skihillWaddle101289.setOrigin(0, 0);

		// skihillWaddle101291
		const skihillWaddle101291 = this.add.image(675.5, 614.7, "skihill", "DefineSprite_291");
		skihillWaddle101291.setOrigin(0, 0);
		skihillWaddle101291.visible = false;

		// skihillWaddle1012912
		const skihillWaddle1012912 = this.add.image(582, 612.6, "skihill", "DefineSprite_291");
		skihillWaddle1012912.setOrigin(0, 0);
		skihillWaddle1012912.visible = false;

		// skihillWaddle101292
		const skihillWaddle101292 = this.add.image(671.7, 612, "skihill", "Shape_292");
		skihillWaddle101292.setOrigin(0, 0);

		// skihillGameBtn2
		const skihillGameBtn2 = this.add.image(478.7, 584.5, "skihill", "Shape_293");
		skihillGameBtn2.setOrigin(0, 0);
		skihillGameBtn2.alpha = 0.001;

		// skihillWaddle102291
		const skihillWaddle102291 = this.add.image(885.6, 608.7, "skihill", "DefineSprite_291");
		skihillWaddle102291.setOrigin(0, 0);
		skihillWaddle102291.visible = false;

		// skihillWaddle102296
		const skihillWaddle102296 = this.add.image(875, 610, "skihill", "Shape_296");
		skihillWaddle102296.setOrigin(0, 0);

		// skihillWaddle1022912
		const skihillWaddle1022912 = this.add.image(785.6, 614.7, "skihill", "DefineSprite_291");
		skihillWaddle1022912.setOrigin(0, 0);
		skihillWaddle1022912.visible = false;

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

		// skihillSeat03
		const skihillSeat03 = this.add.image(1013.3, 588.6, "skihill", "DefineSprite_301");
		skihillSeat03.setOrigin(0, 0);
		skihillSeat03.visible = false;

		// skihillGameBtn4
		const skihillGameBtn4 = this.add.image(997.8, 551.8, "skihill", "Shape_304");
		skihillGameBtn4.setOrigin(0, 0);
		skihillGameBtn4.alpha = 0.001;

		// skihill308
		const skihill308 = this.add.image(950.7, 55.5, "skihill", "DefineSprite_308");
		skihill308.setOrigin(0, 0);

		// skihill310
		const skihill310 = this.add.image(1158.1, 509, "skihill", "DefineSprite_310");
		skihill310.setOrigin(0, 0);

		// skihill312
		const skihill312 = this.add.image(966.5, 607.9, "skihill", "DefineSprite_312");
		skihill312.setOrigin(0, 0);

		// skihill314
		const skihill314 = this.add.image(431, 537.1, "skihill", "DefineSprite_314");
		skihill314.setOrigin(0, 0);

		// skihillForeground
		const skihillForeground = this.add.image(80.5, 745.9, "skihill", "DefineSprite_316");
		skihillForeground.setOrigin(0, 0);

		// skihillMtnCatBtn
		const skihillMtnCatBtn = this.add.zone(1438.25, 893.3, 125.3, 107.8);

		// skihillMtnCatBtnUp
		const skihillMtnCatBtnUp = this.add.image(1380.9, 845, "skihill", "Shape_317");
		skihillMtnCatBtnUp.setOrigin(0, 0);

		// skihillMtnCatBtnDownOver
		const skihillMtnCatBtnDownOver = this.add.image(1375.6, 840.5, "skihill", "Shape_318");
		skihillMtnCatBtnDownOver.setOrigin(0, 0);
		skihillMtnCatBtnDownOver.visible = false;

		// skihillInterface321
		const skihillInterface321 = this.add.image(239, -81, "skihill", "Shape_321");
		skihillInterface321.setOrigin(0, 0);

		// skihillPlaza
		const skihillPlaza = this.add.image(1168.5, 416, "skihill", "DefineSprite_324");
		skihillPlaza.setOrigin(0, 0);
		skihillPlaza.scaleX = 2.7482;
		skihillPlaza.scaleY = 2.7185;
		skihillPlaza.visible = false;

		// skihillWaddle100
		const skihillWaddle100 = this.add.image(143.0166, 438.5578, "skihill", "DefineSprite_326");
		skihillWaddle100.setOrigin(0, 0);
		skihillWaddle100.scaleX = 1.0029;
		skihillWaddle100.scaleY = 0.4289;
		skihillWaddle100.visible = false;

		// skihillWaddle1012
		const skihillWaddle1012 = this.add.image(471.2, 585.9, "skihill", "DefineSprite_328");
		skihillWaddle1012.setOrigin(0, 0);
		skihillWaddle1012.visible = false;

		// skihillWaddle1022
		const skihillWaddle1022 = this.add.image(775.3, 588.9, "skihill", "DefineSprite_330");
		skihillWaddle1022.setOrigin(0, 0);
		skihillWaddle1022.visible = false;

		// skihillWaddle103
		const skihillWaddle103 = this.add.image(991.3, 550.8, "skihill", "DefineSprite_332");
		skihillWaddle103.setOrigin(0, 0);
		skihillWaddle103.visible = false;

		// skihillVillage
		const skihillVillage = this.add.image(841.8291, 308.9712, "skihill", "DefineSprite_324");
		skihillVillage.setOrigin(0, 0);
		skihillVillage.scaleX = 2.0692;
		skihillVillage.scaleY = 2.3959;
		skihillVillage.angle = -119.2778;
		skihillVillage.visible = false;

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
		this.collisionMap = this.createCollisionMap(this, 760, 480, "skihill_walking_trigger");
		// skihillWaddle100GameTrigger
		const skihillWaddle100GameTrigger = this.createTriggerArea([[385, 678.3, 341.2, 657.8, 299.1, 635.2, 258.8, 610.5, 220.2, 583.6, 183.3, 554.5, 148.2, 523.4, 143.1, 511.8, 144.7, 499.2, 153.1, 485.6, 168.3, 470.9, 190.3, 455.2, 219, 438.6, 270.1, 458.9, 318.4, 482.5, 363.8, 509.2, 406.4, 539, 446.1, 572, 483, 608.2, 480, 617.5, 471.7, 627.7, 458.1, 638.9, 439.1, 651.1, 414.7, 664.2]]);

		// skihillWaddle101GameTrigger
		const skihillWaddle101GameTrigger = this.createTriggerArea([[471.2, 660.8, 510.9, 586.4, 564.6, 586.1, 614.1, 588.5, 659.6, 593.6, 700.9, 601.3, 738.2, 611.7, 771.3, 624.8, 771.3, 702.7, 723.8, 714.4, 675.3, 718.7, 625.8, 715.4, 575.3, 704.7, 523.7, 686.5]]);

		// skihillWaddle102GameTrigger
		const skihillWaddle102GameTrigger = this.createTriggerArea([[775.3, 716.7, 783.3, 618.8, 807.4, 605.1, 835, 595.6, 866, 590.2, 900.3, 588.9, 938.1, 591.8, 979.3, 598.8, 985.8, 609.5, 996.7, 636.5, 1004.5, 670.8, 1007.3, 690.7, 973.7, 702, 938.1, 710.5, 900.5, 716.2, 860.8, 719.2, 819.1, 719.3]]);

		// skihillWaddle103GameTrigger
		const skihillWaddle103GameTrigger = this.createTriggerArea([[991.3, 604.8, 1004.7, 587.9, 1023.4, 574.1, 1047.5, 563.5, 1076.8, 556.1, 1111.4, 551.9, 1151.3, 550.9, 1229.3, 632.8, 1035.3, 688.8]]);

		this.triggers.push([skihillWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// skihillPlazaExit
		const skihillPlazaExit = this.createTriggerArea([[1243.4, 416, 1322.4, 466.2, 1291.1, 592.7, 1168.5, 535]]);
		this.triggers.push([skihillPlazaExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 446, 584);
		}]);

		// skihillVillageExit
		const skihillVillageExit = this.createTriggerArea([[814.3, 259.8, 838.3, 212.1, 983.6, 243.3, 967.7, 319]]);
		this.triggers.push([skihillVillageExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 446, 584);
		}]);

		this.triggers.push([skihillWaddle100GameTrigger, () => {
			onGameTrigger(this, "skihill_waddle100_game_trigger");
		}]);

		this.triggers.push([skihillWaddle101GameTrigger, () => {
			onGameTrigger(this, "skihill_waddle101_game_trigger");
		}]);

		this.triggers.push([skihillWaddle102GameTrigger, () => {
			onGameTrigger(this, "skihill_waddle102_game_trigger");
		}]);

		this.triggers.push([skihillWaddle103GameTrigger, () => {
			onGameTrigger(this, "skihill_waddle103_game_trigger");
		}]);

		// TODO: waddle100_mc doesn't go anywhere yet
		// TODO: waddle101_mc doesn't go anywhere yet
		// TODO: waddle102_mc doesn't go anywhere yet
		// TODO: waddle103_mc doesn't go anywhere yet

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
		// All interactive events end here

		this.audioManager.play(SKI_HILL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
