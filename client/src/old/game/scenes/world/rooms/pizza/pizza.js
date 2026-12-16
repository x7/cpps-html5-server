import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_PIZZA_PARLOR, SCENE_ROOM_PLAZA } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class PizzaParlorScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PIZZA_PARLOR, "Pizza Parlor");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pizza",
			paths: ["assets/world/rooms/pizza/pizza.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "pizza_walking_trigger",
			paths: ["assets/world/rooms/pizza/pizza_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "pizza_music",
			paths: ["assets/world/rooms/pizza/pizza_music.mp3"]
		});
	}

	createContent() {
		// pizzaEdges
		const pizzaEdges = this.add.image(0, 0, "pizza", "pizzaBackgroundIdle0001");
		pizzaEdges.setOrigin(0, 0);
		pizzaEdges.scaleX = 1.0026;
		pizzaEdges.scaleY = 1.0042;

		// pizzaBackground
		const pizzaBackground = this.add.image(4, 2.001, "pizza", "pizzaBackgroundIdle0001");
		pizzaBackground.setOrigin(0, 0);

		// pizzaPizzatronBtn
		const pizzaPizzatronBtn = this.add.image(331.9137, 66, "pizza", "Shape_37");
		pizzaPizzatronBtn.setOrigin(0, 0);
		pizzaPizzatronBtn.scaleX = 0.9998;
		pizzaPizzatronBtn.alpha = 0.001;
		pizzaPizzatronBtn.setDepth(98197);

		// pizzaPizzatronBtnStates
		const pizzaPizzatronBtnStates = this.add.sprite(333, 67, "pizza", "pizzaPizzatronBtnStates0001");
		pizzaPizzatronBtnStates.setOrigin(0, 0);
		pizzaPizzatronBtnStates.setDepth(98197);

		// pizzaPlazaBtn
		const pizzaPlazaBtn = this.add.image(716.0235, 92.4647, "pizza", "Shape_45");
		pizzaPlazaBtn.setOrigin(0, 0);
		pizzaPlazaBtn.scaleX = 0.9812;
		pizzaPlazaBtn.scaleY = 0.9707;
		pizzaPlazaBtn.alpha = 0.001;
		pizzaPlazaBtn.setDepth(135418);

		// pizzaPlazaBtnUp
		const pizzaPlazaBtnUp = this.add.image(724.6585, 108.1908, "pizza", "Shape_39");
		pizzaPlazaBtnUp.setOrigin(0, 0);
		pizzaPlazaBtnUp.scaleX = 0.9812;
		pizzaPlazaBtnUp.scaleY = 0.9707;
		pizzaPlazaBtnUp.setDepth(135418);

		// pizzaPlazaBtnDownOver
		const pizzaPlazaBtnDownOver = this.add.image(723.6772, 107.7054, "pizza", "Shape_43");
		pizzaPlazaBtnDownOver.setOrigin(0, 0);
		pizzaPlazaBtnDownOver.scaleX = 0.9812;
		pizzaPlazaBtnDownOver.scaleY = 0.9707;
		pizzaPlazaBtnDownOver.visible = false;
		pizzaPlazaBtnDownOver.setDepth(135418);

		// pizzaPlazaBtnUp2
		const pizzaPlazaBtnUp2 = this.add.image(741.634, 135.663, "pizza", "Shape_40");
		pizzaPlazaBtnUp2.setOrigin(0, 0);
		pizzaPlazaBtnUp2.scaleX = 0.9812;
		pizzaPlazaBtnUp2.scaleY = 0.9707;
		pizzaPlazaBtnUp2.setDepth(135418);

		// pizzaPlazaBtnDownOver2
		const pizzaPlazaBtnDownOver2 = this.add.image(735.3541, 132.4595, "pizza", "Shape_44");
		pizzaPlazaBtnDownOver2.setOrigin(0, 0);
		pizzaPlazaBtnDownOver2.scaleX = 0.9812;
		pizzaPlazaBtnDownOver2.scaleY = 0.9707;
		pizzaPlazaBtnDownOver2.visible = false;
		pizzaPlazaBtnDownOver2.setDepth(135418);

		// pizzaPlazaBtnUp3
		const pizzaPlazaBtnUp3 = this.add.image(843.7819, 134.401, "pizza", "Shape_41");
		pizzaPlazaBtnUp3.setOrigin(0, 0);
		pizzaPlazaBtnUp3.scaleX = 0.9812;
		pizzaPlazaBtnUp3.scaleY = 0.9707;
		pizzaPlazaBtnUp3.setDepth(135418);

		// pizzaPlazaBtnDownOver3
		const pizzaPlazaBtnDownOver3 = this.add.image(947.6934, 135.2604, "pizza", "Shape_44");
		pizzaPlazaBtnDownOver3.setOrigin(0, 0);
		pizzaPlazaBtnDownOver3.scaleX = -0.9811;
		pizzaPlazaBtnDownOver3.scaleY = 0.9706;
		pizzaPlazaBtnDownOver3.angle = 2.7728;
		pizzaPlazaBtnDownOver3.visible = false;
		pizzaPlazaBtnDownOver3.setDepth(135418);

		// pizzaPlazaBtnDownOverUp
		const pizzaPlazaBtnDownOverUp = this.add.image(716.5141, 93.3383, "pizza", "Shape_42");
		pizzaPlazaBtnDownOverUp.setOrigin(0, 0);
		pizzaPlazaBtnDownOverUp.scaleX = 0.9812;
		pizzaPlazaBtnDownOverUp.scaleY = 0.9707;
		pizzaPlazaBtnDownOverUp.setDepth(135418);

		// pizza48
		const pizza48 = this.add.image(473.2, 514.3, "pizza", "DefineSprite_48");
		pizza48.setOrigin(0, 0);
		pizza48.scaleX = -1.0008;
		pizza48.scaleY = 1.0028;
		pizza48.setDepth(291207);

		// pizza482
		const pizza482 = this.add.image(515, 514.3, "pizza", "DefineSprite_48");
		pizza482.setOrigin(0, 0);
		pizza482.setDepth(291287);

		// pizza60
		const pizza60 = this.add.image(409.7, 582.6823, "pizza", "pizza60Idle0001");
		pizza60.setOrigin(0, 0);
		pizza60.setDepth(342243);

		// pizza6022
		const pizza6022 = this.add.sprite(493.6155, 565.7206, "pizza", "pizza6022Idle0001");
		pizza6022.setOrigin(0, 0);
		pizza6022.setDepth(342243);

		// pizza483
		const pizza483 = this.add.image(1041.2, 594.3, "pizza", "DefineSprite_48");
		pizza483.setOrigin(0, 0);
		pizza483.scaleX = -1.0008;
		pizza483.scaleY = 1.0028;
		pizza483.setDepth(331491);

		// pizza484
		const pizza484 = this.add.image(1093, 588.3, "pizza", "DefineSprite_48");
		pizza484.setOrigin(0, 0);
		pizza484.setDepth(328576);

		// pizza602
		const pizza602 = this.add.image(1150.3, 650.6823, "pizza", "pizza602Idle0001");
		pizza602.setOrigin(0, 0);
		pizza602.scaleX = -1;
		pizza602.setDepth(376537);

		// pizza60222
		const pizza60222 = this.add.sprite(1066.3845, 633.7206, "pizza", "pizza60222Idle0001");
		pizza60222.setOrigin(0, 0);
		pizza60222.scaleX = -1;
		pizza60222.setDepth(376537);

		// pizza485
		const pizza485 = this.add.image(741.2, 630.3, "pizza", "DefineSprite_48");
		pizza485.setOrigin(0, 0);
		pizza485.scaleX = -1.0008;
		pizza485.scaleY = 1.0028;
		pizza485.setDepth(349341);

		// pizza486
		const pizza486 = this.add.image(783, 630.3, "pizza", "DefineSprite_48");
		pizza486.setOrigin(0, 0);
		pizza486.setDepth(349421);

		// pizza62
		const pizza62 = this.add.image(1217.9, 272.6, "pizza", "DefineSprite_62");
		pizza62.setOrigin(0, 0);
		pizza62.setDepth(220670);

		// pizza603
		const pizza603 = this.add.image(850.3, 692.6823, "pizza", "pizza603Idle0001");
		pizza603.setOrigin(0, 0);
		pizza603.scaleX = -1;
		pizza603.setDepth(397387);

		// pizza6032
		const pizza6032 = this.add.sprite(766.3845, 675.7206, "pizza", "pizza6032Idle0001");
		pizza6032.setOrigin(0, 0);
		pizza6032.scaleX = -1;
		pizza6032.setDepth(397387);

		// pizza68
		const pizza68 = this.add.sprite(78.6, 85.8, "pizza", "DefineSprite_68/DefineSprite_68_0001");
		pizza68.setOrigin(0, 0);
		pizza68.scaleX = -1.0095;
		pizza68.setDepth(83028);

		// pizza70
		const pizza70 = this.add.image(126.4, 299.4147, "pizza", "DefineSprite_70");
		pizza70.setOrigin(0, 0);
		pizza70.scaleX = 0.9998;
		pizza70.scaleY = 1.0002;
		pizza70.setDepth(349063);

		// pizza72
		const pizza72 = this.add.image(5, 30.1419, "pizza", "DefineSprite_72");
		pizza72.setOrigin(0, 0);
		pizza72.scaleX = 0.9998;
		pizza72.scaleY = 1.0002;
		pizza72.setDepth(385002);

		// pizza74
		const pizza74 = this.add.image(3.5, 768.7598, "pizza", "DefineSprite_74");
		pizza74.setOrigin(0, 0);
		pizza74.scaleX = 0.9998;
		pizza74.scaleY = 1.0002;
		pizza74.setDepth(478001);

		// pizza80
		const pizza80 = this.add.sprite(81.96, 727.1023, "pizza", "DefineSprite_80/DefineSprite_80_0001");
		pizza80.setOrigin(0, 0);
		pizza80.scaleX = 1.0903;
		pizza80.scaleY = 0.9893;
		pizza80.setDepth(380061);

		// pizza99
		const pizza99 = this.add.image(355.8, 244.1, "pizza", "DefineSprite_99");
		pizza99.setOrigin(0, 0);
		pizza99.setDepth(226267);

		// pizza84
		const pizza84 = this.add.image(541.418, 342.5469, "pizza", "Shape_83");
		pizza84.setOrigin(0, 0);
		pizza84.scaleX = 1.2182;
		pizza84.scaleY = 0.3469;
		pizza84.alpha = 0.001;
		pizza84.setDepth(226267);

		// pizza97
		const pizza97 = this.add.image(412.6, 280.6, "pizza", "Shape_83");
		pizza97.setOrigin(0, 0);
		pizza97.alpha = 0.001;
		pizza97.setDepth(226267);

		// pizzaKitchen
		const pizzaKitchen = this.add.sprite(327.5, 9.1, "pizza", "DefineSprite_109/DefineSprite_109_0001");
		pizzaKitchen.setOrigin(0, 0);
		pizzaKitchen.setDepth(17196);

		// pizzaWalkingTrigger
		const pizzaWalkingTrigger = this.add.image(760, 480, "pizza_walking_trigger");
		pizzaWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "pizza_walking_trigger");

		// pizzaPlazaExit
		const pizzaPlazaExit = this.add.image(688.9658, 404.8246, "pizza", "DefineSprite_111");
		pizzaPlazaExit.setOrigin(0, 0);
		pizzaPlazaExit.scaleX = 1.0034;
		pizzaPlazaExit.scaleY = 0.4282;
		pizzaPlazaExit.alpha = 0.001;
		this.triggers.push([pizzaPlazaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PLAZA, 1110, 580);
		}]);

		// pizzaPizzaTrigger
		const pizzaPizzaTrigger = this.add.image(311.9081, 339.6521, "pizza", "DefineSprite_112");
		pizzaPizzaTrigger.setOrigin(0, 0);
		pizzaPizzaTrigger.alpha = 0.001;
		this.triggers.push([pizzaPizzaTrigger, () => {
			onGameTrigger(this, "pizzatron");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizza6022Idle",
			"phaserAnimationKey": "pizza6022IdlePlay",
			"textureKey": "pizza",
			"framePrefix": "pizza6022Idle",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizza60222Idle",
			"phaserAnimationKey": "pizza60222IdlePlay",
			"textureKey": "pizza",
			"framePrefix": "pizza60222Idle",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizza6032Idle",
			"phaserAnimationKey": "pizza6032IdlePlay",
			"textureKey": "pizza",
			"framePrefix": "pizza6032Idle",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizza68Animation",
			"phaserAnimationKey": "pizza68AnimationPlay",
			"textureKey": "pizza",
			"framePrefix": "DefineSprite_68/DefineSprite_68_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pizza80Animation",
			"phaserAnimationKey": "pizza80AnimationPlay",
			"textureKey": "pizza",
			"framePrefix": "DefineSprite_80/DefineSprite_80_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		pizza6022.play("pizza6022IdlePlay");
		pizza60222.play("pizza60222IdlePlay");
		pizza6032.play("pizza6032IdlePlay");
		pizza68.play("pizza68AnimationPlay");
		pizza80.play("pizza80AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		pizzaPizzatronBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizzaPlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizza84.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pizza97.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(pizzaPizzatronBtn, "pizzatron_hint", 395.9, 140);



		pizzaPlazaBtn.on("pointerover", () => {
			pizzaPlazaBtnUp.visible = false;
			pizzaPlazaBtnUp2.visible = false;
			pizzaPlazaBtnUp3.visible = false;
			pizzaPlazaBtnDownOver.visible = true;
			pizzaPlazaBtnDownOver2.visible = true;
			pizzaPlazaBtnDownOver3.visible = true;
		});

		pizzaPlazaBtn.on("pointerout", () => {
			pizzaPlazaBtnUp.visible = true;
			pizzaPlazaBtnUp2.visible = true;
			pizzaPlazaBtnUp3.visible = true;
			pizzaPlazaBtnDownOver.visible = false;
			pizzaPlazaBtnDownOver2.visible = false;
			pizzaPlazaBtnDownOver3.visible = false;
		});

		pizzaPlazaBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(828, 460);
		});

		pizzaPizzatronBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(400, 420);
		});
		pizzaPizzatronBtn.on("pointerover", () => {
			pizzaPizzatronBtnStates.setFrame("pizzaPizzatronBtnStates0002");
		});

		pizzaPizzatronBtn.on("pointerout", () => {
			pizzaPizzatronBtnStates.setFrame("pizzaPizzatronBtnStates0001");
		});
		// All interactive events end here

		playMusic(this, "pizza_music");

		super.createContent(800, 556);
	}
}
