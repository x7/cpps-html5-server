import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_BOOK_ROOM, SCENE_ROOM_COFFEE_SHOP, SCENE_ROOM_TOWN } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class CoffeeShopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_COFFEE_SHOP, "Coffee Shop");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "coffee",
			paths: ["assets/world/rooms/coffee/coffee.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "coffee_walking_trigger",
			paths: ["assets/world/rooms/coffee/coffee_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "coffee_music",
			paths: ["assets/world/rooms/coffee/coffee_music.mp3"]
		});
	}

	createContent() {
		// coffeeEdges
		const coffeeEdges = this.add.image(0, 0, "coffee", "DefineSprite_18");
		coffeeEdges.setOrigin(0, 0);
		coffeeEdges.scaleX = 1.0026;
		coffeeEdges.scaleY = 1.0077;

		// coffeeBackground18
		const coffeeBackground18 = this.add.image(3.9, 7.4, "coffee", "DefineSprite_18");
		coffeeBackground18.setOrigin(0, 0);

		// coffeeBackground19
		const coffeeBackground19 = this.add.image(1098.9, 607.7, "coffee", "Shape_19");
		coffeeBackground19.setOrigin(0, 0);

		// coffeeBackground20
		const coffeeBackground20 = this.add.image(1030.9, 532.6, "coffee", "Shape_20");
		coffeeBackground20.setOrigin(0, 0);

		// coffeeBackground26
		const coffeeBackground26 = this.add.image(1040, 610, "coffee", "DefineSprite_26");
		coffeeBackground26.setOrigin(0, 0);

		// coffeeBackground27
		const coffeeBackground27 = this.add.image(123.1, 453.9, "coffee", "Shape_27");
		coffeeBackground27.setOrigin(0, 0);

		// coffeeBackground28
		const coffeeBackground28 = this.add.image(144.2, 603.7, "coffee", "Shape_28");
		coffeeBackground28.setOrigin(0, 0);
		coffeeBackground28.scaleX = 1.6495;
		coffeeBackground28.scaleY = 1.8144;
		coffeeBackground28.angle = 30.0602;

		// coffeeBackground29
		const coffeeBackground29 = this.add.image(156.8, 609.7, "coffee", "Shape_29");
		coffeeBackground29.setOrigin(0, 0);
		coffeeBackground29.scaleX = 1.3665;
		coffeeBackground29.scaleY = 1.3665;
		coffeeBackground29.angle = 15.5503;

		// coffeeBackground30
		const coffeeBackground30 = this.add.image(203.7, 618, "coffee", "Shape_30");
		coffeeBackground30.setOrigin(0, 0);
		coffeeBackground30.scaleX = 0.9978;
		coffeeBackground30.scaleY = 0.9978;
		coffeeBackground30.angle = 118.8147;

		// coffeeBackground292
		const coffeeBackground292 = this.add.image(185.5, 614.1, "coffee", "Shape_29");
		coffeeBackground292.setOrigin(0, 0);
		coffeeBackground292.scaleX = 1.3665;
		coffeeBackground292.scaleY = 1.3665;
		coffeeBackground292.angle = 15.5503;

		// coffeeBackground282
		const coffeeBackground282 = this.add.image(191.3, 613.9, "coffee", "Shape_28");
		coffeeBackground282.setOrigin(0, 0);
		coffeeBackground282.scaleX = 0.8487;
		coffeeBackground282.scaleY = 1.48;
		coffeeBackground282.angle = -36.8425;

		// coffeeBackground293
		const coffeeBackground293 = this.add.image(335.9, 469.9, "coffee", "Shape_29");
		coffeeBackground293.setOrigin(0, 0);
		coffeeBackground293.scaleX = 1.2297;
		coffeeBackground293.scaleY = 1.2297;
		coffeeBackground293.angle = -68.4267;

		// coffeeBackground283
		const coffeeBackground283 = this.add.image(320.3, 475.3, "coffee", "Shape_28");
		coffeeBackground283.setOrigin(0, 0);
		coffeeBackground283.scaleX = 1.2709;
		coffeeBackground283.scaleY = 1.2709;
		coffeeBackground283.angle = 30.3309;

		// coffeeBackground302
		const coffeeBackground302 = this.add.image(320.8, 467.2, "coffee", "Shape_30");
		coffeeBackground302.setOrigin(0, 0);
		coffeeBackground302.scaleX = 0.9988;
		coffeeBackground302.scaleY = 0.9988;
		coffeeBackground302.angle = 24.5717;

		// coffeeBackground294
		const coffeeBackground294 = this.add.image(309.3, 478, "coffee", "Shape_29");
		coffeeBackground294.setOrigin(0, 0);
		coffeeBackground294.scaleX = 1.2191;
		coffeeBackground294.scaleY = 1.2191;
		coffeeBackground294.angle = 59.1988;

		// coffeeBackground31
		const coffeeBackground31 = this.add.image(410.5, 405.3, "coffee", "Shape_31");
		coffeeBackground31.setOrigin(0, 0);

		// coffeeBackground295
		const coffeeBackground295 = this.add.image(583, 428.2, "coffee", "Shape_29");
		coffeeBackground295.setOrigin(0, 0);
		coffeeBackground295.scaleX = 0.9984;
		coffeeBackground295.scaleY = 0.9984;
		coffeeBackground295.angle = -37.6144;

		// coffeeBackground284
		const coffeeBackground284 = this.add.image(492.5, 430.1, "coffee", "Shape_28");
		coffeeBackground284.setOrigin(0, 0);
		coffeeBackground284.scaleX = 1.1414;
		coffeeBackground284.scaleY = 1.1414;
		coffeeBackground284.angle = -65.4537;

		// coffeeBackground296
		const coffeeBackground296 = this.add.image(577.5, 416.8, "coffee", "Shape_29");
		coffeeBackground296.setOrigin(0, 0);

		// coffeeBackground303
		const coffeeBackground303 = this.add.image(559.8, 421, "coffee", "Shape_30");
		coffeeBackground303.setOrigin(0, 0);
		coffeeBackground303.scaleX = 0.9976;
		coffeeBackground303.scaleY = 0.9976;
		coffeeBackground303.angle = -26.8057;

		// coffeeBackground285
		const coffeeBackground285 = this.add.image(548.2, 424.9, "coffee", "Shape_28");
		coffeeBackground285.setOrigin(0, 0);

		// coffeeBackground297
		const coffeeBackground297 = this.add.image(483.2, 430.4, "coffee", "Shape_29");
		coffeeBackground297.setOrigin(0, 0);
		coffeeBackground297.scaleX = 1.1176;
		coffeeBackground297.scaleY = 1.1176;

		// coffeeBackground298
		const coffeeBackground298 = this.add.image(444, 427, "coffee", "Shape_29");
		coffeeBackground298.setOrigin(0, 0);
		coffeeBackground298.scaleX = 1.3073;
		coffeeBackground298.scaleY = 1.1661;
		coffeeBackground298.angle = 8.8108;

		// coffeeBackground299
		const coffeeBackground299 = this.add.image(424.7, 435.4, "coffee", "Shape_29");
		coffeeBackground299.setOrigin(0, 0);
		coffeeBackground299.scaleX = 0.9994;
		coffeeBackground299.scaleY = 0.9994;
		coffeeBackground299.angle = -101.5301;

		// coffeeBackground2910
		const coffeeBackground2910 = this.add.image(570.4, 418.9, "coffee", "Shape_29");
		coffeeBackground2910.setOrigin(0, 0);
		coffeeBackground2910.scaleX = 0.7054;
		coffeeBackground2910.scaleY = 0.7054;
		coffeeBackground2910.angle = 12.7811;

		// coffeeBackground2911
		const coffeeBackground2911 = this.add.image(578.4, 422.5, "coffee", "Shape_29");
		coffeeBackground2911.setOrigin(0, 0);
		coffeeBackground2911.scaleX = 0.9993;
		coffeeBackground2911.scaleY = 0.9993;
		coffeeBackground2911.angle = 12.781;

		// coffeeBackground2912
		const coffeeBackground2912 = this.add.image(570.3, 422, "coffee", "Shape_29");
		coffeeBackground2912.setOrigin(0, 0);
		coffeeBackground2912.scaleX = 0.9991;
		coffeeBackground2912.scaleY = 0.9991;
		coffeeBackground2912.angle = 17.0374;

		// coffeeBackground304
		const coffeeBackground304 = this.add.image(566.9, 426.3, "coffee", "Shape_30");
		coffeeBackground304.setOrigin(0, 0);
		coffeeBackground304.scaleX = 0.7169;
		coffeeBackground304.scaleY = 0.7169;
		coffeeBackground304.angle = 146.6725;

		// coffeeBackground286
		const coffeeBackground286 = this.add.image(541.5, 425.3, "coffee", "Shape_28");
		coffeeBackground286.setOrigin(0, 0);
		coffeeBackground286.scaleX = 0.6946;
		coffeeBackground286.scaleY = 0.9984;
		coffeeBackground286.angle = 145.1697;

		// coffeeBackground2913
		const coffeeBackground2913 = this.add.image(425.1, 426.3, "coffee", "Shape_29");
		coffeeBackground2913.setOrigin(0, 0);
		coffeeBackground2913.scaleX = 0.7647;

		// coffeeBackground287
		const coffeeBackground287 = this.add.image(436.9, 430.4, "coffee", "Shape_28");
		coffeeBackground287.setOrigin(0, 0);
		coffeeBackground287.scaleX = 1.4068;
		coffeeBackground287.scaleY = 1.198;
		coffeeBackground287.angle = 30.3243;

		// coffeeBackground32
		const coffeeBackground32 = this.add.image(622.8, 355.3, "coffee", "Shape_32");
		coffeeBackground32.setOrigin(0, 0);

		// coffeeBackground33
		const coffeeBackground33 = this.add.image(382.1, 283.7, "coffee", "Shape_33");
		coffeeBackground33.setOrigin(0, 0);

		// coffeeBackground34
		const coffeeBackground34 = this.add.image(130.1, 372.4, "coffee", "Shape_34");
		coffeeBackground34.setOrigin(0, 0);

		// coffeeBackground35
		const coffeeBackground35 = this.add.image(301.5, 160.9, "coffee", "Shape_35");
		coffeeBackground35.setOrigin(0, 0);

		// coffeeBackground36
		const coffeeBackground36 = this.add.image(828.4, 262.5, "coffee", "Shape_36");
		coffeeBackground36.setOrigin(0, 0);

		// coffeeBackground67
		const coffeeBackground67 = this.add.image(951, 154, "coffee", "DefineSprite_67");
		coffeeBackground67.setOrigin(0, 0);

		// coffeeBoardBtn
		const coffeeBoardBtn = this.add.image(951.9, 154, "coffee", "Shape_44");
		coffeeBoardBtn.setOrigin(0, 0);
		coffeeBoardBtn.alpha = 0.001;

		// coffeeBackground68
		const coffeeBackground68 = this.add.image(992.2, 158.6, "coffee", "Shape_68");
		coffeeBackground68.setOrigin(0, 0);

		// coffeeBackground69
		const coffeeBackground69 = this.add.image(1379.3, 590.5, "coffee", "Shape_69");
		coffeeBackground69.setOrigin(0, 0);

		// coffeeBackground70
		const coffeeBackground70 = this.add.image(372.1, 1.3, "coffee", "Shape_70");
		coffeeBackground70.setOrigin(0, 0);

		// coffeeBackground71
		const coffeeBackground71 = this.add.image(1305.2, 1.4, "coffee", "Shape_71");
		coffeeBackground71.setOrigin(0, 0);

		// coffeeBackground72
		const coffeeBackground72 = this.add.image(956.1, 475.6, "coffee", "Shape_72");
		coffeeBackground72.setOrigin(0, 0);

		// coffeeBackground73
		const coffeeBackground73 = this.add.image(962.8, 321.5, "coffee", "Shape_73");
		coffeeBackground73.setOrigin(0, 0);

		// coffeeBackground74
		const coffeeBackground74 = this.add.image(1036.2, 474.3, "coffee", "Shape_74");
		coffeeBackground74.setOrigin(0, 0);

		// coffeeBackground742
		const coffeeBackground742 = this.add.image(1040.6, 475.1, "coffee", "Shape_74");
		coffeeBackground742.setOrigin(0, 0);

		// coffeeBackground743
		const coffeeBackground743 = this.add.image(1045.4, 475.5, "coffee", "Shape_74");
		coffeeBackground743.setOrigin(0, 0);

		// coffeeBackground75
		const coffeeBackground75 = this.add.image(1020.9, 414.1, "coffee", "Shape_75");
		coffeeBackground75.setOrigin(0, 0);

		// coffeeBookBtn
		const coffeeBookBtn = this.add.image(1204, 338, "coffee", "Shape_77");
		coffeeBookBtn.setOrigin(0, 0);
		coffeeBookBtn.alpha = 0.001;

		// coffeeBookBtnDownOver
		const coffeeBookBtnDownOver = this.add.image(1216.8, 358.2, "coffee", "Shape_76");
		coffeeBookBtnDownOver.setOrigin(0, 0);
		coffeeBookBtnDownOver.visible = false;

		// coffeeBackground97
		const coffeeBackground97 = this.add.image(727.9, 139.4, "coffee", "DefineSprite_97");
		coffeeBackground97.setOrigin(0, 0);

		// coffeeTownBtn
		const coffeeTownBtn = this.add.zone(779.3, 260.85, 102.8, 242.9);

		// coffeeTownBtnUp
		const coffeeTownBtnUp = this.add.image(729.9, 141.2, "coffee", "Shape_79");
		coffeeTownBtnUp.setOrigin(0, 0);

		// coffeeTownBtnDownOver
		const coffeeTownBtnDownOver = this.add.image(728.8, 139.4, "coffee", "Shape_83");
		coffeeTownBtnDownOver.setOrigin(0, 0);
		coffeeTownBtnDownOver.visible = false;

		// coffeeTownBtnDownOverUp
		const coffeeTownBtnDownOverUp = this.add.image(727.9, 182, "coffee", "Shape_80");
		coffeeTownBtnDownOverUp.setOrigin(0, 0);

		// coffeeTownBtnUp2
		const coffeeTownBtnUp2 = this.add.image(750.6, 217.8, "coffee", "Shape_81");
		coffeeTownBtnUp2.setOrigin(0, 0);

		// coffeeTownBtnDownOver2
		const coffeeTownBtnDownOver2 = this.add.image(751.5545, 216, "coffee", "Shape_81");
		coffeeTownBtnDownOver2.setOrigin(0, 0);
		coffeeTownBtnDownOver2.scaleX = 0.497;
		coffeeTownBtnDownOver2.visible = false;

		// coffeeTownBtnUp3
		const coffeeTownBtnUp3 = this.add.image(754.6, 235, "coffee", "Shape_82");
		coffeeTownBtnUp3.setOrigin(0, 0);

		// coffeeTownBtnDownOver3
		const coffeeTownBtnDownOver3 = this.add.image(753.5425, 233.2, "coffee", "Shape_82");
		coffeeTownBtnDownOver3.setOrigin(0, 0);
		coffeeTownBtnDownOver3.scaleX = 0.497;
		coffeeTownBtnDownOver3.visible = false;

		// coffee100
		const coffee100 = this.add.image(860.2, 577.4, "coffee", "DefineSprite_100");
		coffee100.setOrigin(0, 0);
		coffee100.setDepth(318452);

		// coffee103
		const coffee103 = this.add.image(356.8, 454.6, "coffee", "DefineSprite_103");
		coffee103.setOrigin(0, 0);
		coffee103.setDepth(251207);

		// coffee109
		const coffee109 = this.add.sprite(907, 184, "coffee", "DefineSprite_109/DefineSprite_109_0001");
		coffee109.setOrigin(0, 0);
		coffee109.setDepth(133464);

		// coffee111
		const coffee111 = this.add.image(173.6, -3.2, "coffee", "DefineSprite_111");
		coffee111.setOrigin(0, 0);
		coffee111.setDepth(88109);

		// coffee116
		const coffee116 = this.add.image(817.3, 326.2, "coffee", "DefineSprite_116");
		coffee116.setOrigin(0, 0);
		coffee116.setDepth(233408);

		// coffee127
		const coffee127 = this.add.image(754.4, 374.8, "coffee", "DefineSprite_127");
		coffee127.setOrigin(0, 0);
		coffee127.setDepth(317377);

		// coffee129
		const coffee129 = this.add.image(812.8, 570.1, "coffee", "DefineSprite_129");
		coffee129.setOrigin(0, 0);
		coffee129.setDepth(351439);

		// coffeeBeansBtn
		const coffeeBeansBtn = this.add.zone(1043.15, 643.4, 169.9, 123.4);
		coffeeBeansBtn.setDepth(292481);

		// coffeeBeansBtnDownOver
		const coffeeBeansBtnDownOver = this.add.image(960.9, 585.1, "coffee", "Shape_131");
		coffeeBeansBtnDownOver.setOrigin(0, 0);
		coffeeBeansBtnDownOver.visible = false;
		coffeeBeansBtnDownOver.setDepth(292481);

		// coffeeBeansBtnUp
		const coffeeBeansBtnUp = this.add.image(961.9, 583, "coffee", "Shape_130");
		coffeeBeansBtnUp.setOrigin(0, 0);
		coffeeBeansBtnUp.setDepth(292481);

		// coffeeBeansBtnDownOver2
		const coffeeBeansBtnDownOver2 = this.add.image(984.4, 637.1, "coffee", "Shape_132");
		coffeeBeansBtnDownOver2.setOrigin(0, 0);
		coffeeBeansBtnDownOver2.visible = false;
		coffeeBeansBtnDownOver2.setDepth(292481);

		// coffeeWalkingTrigger
		const coffeeWalkingTrigger = this.add.image(760, 445.5, "coffee_walking_trigger");
		coffeeWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 445.5, "coffee_walking_trigger");

		// coffeeTownExit
		const coffeeTownExit = this.add.image(698.3, 334.9, "coffee", "DefineSprite_150");
		coffeeTownExit.setOrigin(0, 0);
		coffeeTownExit.scaleX = 0.6667;
		coffeeTownExit.scaleY = 0.6667;
		coffeeTownExit.alpha = 0.001;
		this.triggers.push([coffeeTownExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_TOWN, 580, 520);
		}]);

		// coffeeBookExit
		const coffeeBookExit = this.add.image(1196.1, 714, "coffee", "DefineSprite_152");
		coffeeBookExit.setOrigin(0, 0);
		coffeeBookExit.alpha = 0.001;
		this.triggers.push([coffeeBookExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BOOK_ROOM, 1200, 580);
		}]);

		// coffeeBeansTrigger
		const coffeeBeansTrigger = this.add.image(960.4012, 570.8, "coffee", "DefineSprite_150");
		coffeeBeansTrigger.setOrigin(0, 0);
		coffeeBeansTrigger.scaleX = 0.8889;
		coffeeBeansTrigger.alpha = 0.001;
		this.triggers.push([coffeeBeansTrigger, () => {
			onGameTrigger(this, "beans");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "coffee109Animation",
			"phaserAnimationKey": "coffee109AnimationPlay",
			"textureKey": "coffee",
			"framePrefix": "DefineSprite_109/DefineSprite_109_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		coffee109.play("coffee109AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		coffeeBoardBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeBookBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coffeeTownBtn.setInteractive({ useHandCursor: true });
		coffeeBeansBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(coffeeBeansBtn, "beans_hint", 1011.4, 583);

		coffeeBookBtn.on("pointerover", () => {
			coffeeBookBtnDownOver.visible = true;
		});

		coffeeBookBtn.on("pointerout", () => {
			coffeeBookBtnDownOver.visible = false;
		});

		coffeeTownBtn.on("pointerover", () => {
			coffeeTownBtnUp.visible = false;
			coffeeTownBtnUp2.visible = false;
			coffeeTownBtnUp3.visible = false;
			coffeeTownBtnDownOver.visible = true;
			coffeeTownBtnDownOver2.visible = true;
			coffeeTownBtnDownOver3.visible = true;
		});

		coffeeTownBtn.on("pointerout", () => {
			coffeeTownBtnUp.visible = true;
			coffeeTownBtnUp2.visible = true;
			coffeeTownBtnUp3.visible = true;
			coffeeTownBtnDownOver.visible = false;
			coffeeTownBtnDownOver2.visible = false;
			coffeeTownBtnDownOver3.visible = false;
		});

		coffeeBeansBtn.on("pointerover", () => {
			coffeeBeansBtnUp.visible = false;
			coffeeBeansBtnDownOver.visible = true;
			coffeeBeansBtnDownOver2.visible = true;
		});

		coffeeBeansBtn.on("pointerout", () => {
			coffeeBeansBtnUp.visible = true;
			coffeeBeansBtnDownOver.visible = false;
			coffeeBeansBtnDownOver2.visible = false;
		});

		coffeeTownBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(750, 392);
		});

		coffeeBookBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1280, 790);
		});

		coffeeBeansBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1040, 640);
		});
		// All interactive events end here

		playMusic(this, "coffee_music");

		super.createContent(640, 480);
	}
}
