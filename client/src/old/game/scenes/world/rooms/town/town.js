import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_COFFEE_SHOP, SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_DOCKS, SCENE_ROOM_GIFT_SHOP, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class TownScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_TOWN, "Town");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "town",
			paths: ["assets/world/rooms/town/town.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "town_music",
			paths: ["assets/world/rooms/town/town_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "town_walking_trigger",
			paths: ["assets/world/rooms/town/town_walking_trigger.png"]
		});
	}

	createContent() {
		// townBackground
		const townBackground = this.add.image(-10.0006, 0, "town", "townBackgroundIdle0001");
		townBackground.setOrigin(0, 0);
		townBackground.scaleY = 0.9999;

		// townShopBtn
		const townShopBtn = this.add.image(993.9606, 293.6686, "town", "Shape_72");
		townShopBtn.setOrigin(0, 0);
		townShopBtn.scaleY = 0.9999;
		townShopBtn.alpha = 0.001;

		// townShopBtnUp
		const townShopBtnUp = this.add.image(1026.3626, 345.8631, "town", "Shape_70");
		townShopBtnUp.setOrigin(0, 0);
		townShopBtnUp.scaleY = 0.9999;

		// townShopBtnDownOver
		const townShopBtnDownOver = this.add.image(1022.1623, 347.5629, "town", "Shape_71");
		townShopBtnDownOver.setOrigin(0, 0);
		townShopBtnDownOver.scaleY = 0.9999;
		townShopBtnDownOver.visible = false;

		// townCoffeeBtn
		const townCoffeeBtn = this.add.image(447.9273, 303.9675, "town", "Shape_77");
		townCoffeeBtn.setOrigin(0, 0);
		townCoffeeBtn.scaleY = 0.9999;
		townCoffeeBtn.alpha = 0.001;

		// townCoffeeBtnUp
		const townCoffeeBtnUp = this.add.image(488.9298, 347.5629, "town", "Shape_74");
		townCoffeeBtnUp.setOrigin(0, 0);
		townCoffeeBtnUp.scaleY = 0.9999;

		// townCoffeeBtnDownOver
		const townCoffeeBtnDownOver = this.add.image(487.6297, 350.1626, "town", "Shape_76");
		townCoffeeBtnDownOver.setOrigin(0, 0);
		townCoffeeBtnDownOver.scaleY = 0.9999;
		townCoffeeBtnDownOver.visible = false;

		// townCoffeeBtnDownOverUp
		const townCoffeeBtnDownOverUp = this.add.image(466.7285, 342.9634, "town", "Shape_75");
		townCoffeeBtnDownOverUp.setOrigin(0, 0);
		townCoffeeBtnDownOverUp.scaleY = 0.9999;

		// townDanceBtn
		const townDanceBtn = this.add.image(646.9395, 266.9715, "town", "Shape_90");
		townDanceBtn.setOrigin(0, 0);
		townDanceBtn.scaleY = 0.9999;
		townDanceBtn.alpha = 0.001;

		// townDanceBtnDownOver
		const townDanceBtnDownOver = this.add.sprite(766.0467, 331.3646, "town", "DefineSprite_88/DefineSprite_88_0001");
		townDanceBtnDownOver.setOrigin(0, 0);
		townDanceBtnDownOver.scaleY = 0.9999;
		townDanceBtnDownOver.visible = false;

		// townDanceBtnDownOver2
		const townDanceBtnDownOver2 = this.add.image(755.4461, 228.4756, "town", "Shape_89");
		townDanceBtnDownOver2.setOrigin(0, 0);
		townDanceBtnDownOver2.scaleY = 0.9999;
		townDanceBtnDownOver2.visible = false;

		// townDanceBtnDownOverUp
		const townDanceBtnDownOverUp = this.add.image(768.6469, 333.4644, "town", "Shape_80");
		townDanceBtnDownOverUp.setOrigin(0, 0);
		townDanceBtnDownOverUp.scaleY = 0.9999;

		// townDanceBtnDownOverUp2
		const townDanceBtnDownOverUp2 = this.add.image(755.9461, 231.1753, "town", "Shape_81");
		townDanceBtnDownOverUp2.setOrigin(0, 0);
		townDanceBtnDownOverUp2.scaleY = 0.9999;

		// town102
		const town102 = this.add.image(1287, 464.5, "town", "DefineSprite_102");
		town102.setOrigin(0, 0);
		town102.scaleX = 1.1264;
		town102.scaleY = 1.1232;
		town102.setDepth(275663);

		// town1022
		const town1022 = this.add.image(251.9498, 449.1005, "town", "DefineSprite_102");
		town1022.setOrigin(0, 0);
		town1022.scaleX = -1.0137;
		town1022.scaleY = 1.0108;
		town1022.setDepth(263107);

		// town109
		const town109 = this.add.sprite(518, -74.1, "town", "town109Idle0001");
		town109.setOrigin(0, 0);
		town109.setDepth(43406);

		// town111
		const town111 = this.add.image(1104.4, 538.4, "town", "DefineSprite_111");
		town111.setOrigin(0, 0);
		town111.setDepth(289572);

		// town113
		const town113 = this.add.image(933.5, 390.5, "town", "DefineSprite_113");
		town113.setOrigin(0, 0);
		town113.setDepth(216487);

		// town115
		const town115 = this.add.image(907, 418.4, "town", "DefineSprite_115");
		town115.setOrigin(0, 0);
		town115.setDepth(239474);

		// town118
		const town118 = this.add.image(432.3, 437.9, "town", "DefineSprite_118");
		town118.setOrigin(0, 0);
		town118.setDepth(258246);

		// town119
		const town119 = this.add.image(359.6, 479, "town", "DefineSprite_119");
		town119.setOrigin(0, 0);
		town119.setDepth(257199);

		// town123
		const town123 = this.add.image(396, 490.3, "town", "DefineSprite_123");
		town123.setOrigin(0, 0);
		town123.setDepth(281229);

		// townDanceCanopy
		const townDanceCanopy = this.add.sprite(628.9, 258.2, "town", "DefineSprite_133/DefineSprite_133_0001");
		townDanceCanopy.setOrigin(0, 0);
		townDanceCanopy.visible = false;
		townDanceCanopy.setDepth(233346);

		// townDanceCanopy124
		const townDanceCanopy124 = this.add.image(636.3, 367.8, "town", "Shape_124");
		townDanceCanopy124.setOrigin(0, 0);
		townDanceCanopy124.setDepth(233346);

		// townDanceCanopy125
		const townDanceCanopy125 = this.add.image(628.9, 258.2, "town", "Shape_125");
		townDanceCanopy125.setOrigin(0, 0);
		townDanceCanopy125.setDepth(233346);

		// townDanceCanopy132
		const townDanceCanopy132 = this.add.sprite(646.2, 348, "town", "DefineSprite_132/DefineSprite_132_0001");
		townDanceCanopy132.setOrigin(0, 0);
		townDanceCanopy132.visible = false;
		townDanceCanopy132.setDepth(233346);

		// townDanceCanopy126
		const townDanceCanopy126 = this.add.image(647.8, 348.8, "town", "Shape_126");
		townDanceCanopy126.setOrigin(0, 0);
		townDanceCanopy126.setDepth(233346);

		// townForeground
		const townForeground = this.add.image(-62.1, 414.5, "town", "DefineSprite_137");
		townForeground.setOrigin(0, 0);
		townForeground.setDepth(FOREGROUND_DEPTH);

		// townWalkingTrigger
		const townWalkingTrigger = this.add.image(760, 480, "town_walking_trigger");
		townWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "town_walking_trigger");

		// townCoffeeExit
		const townCoffeeExit = this.add.image(467.6, 331.4, "town", "DefineSprite_95");
		townCoffeeExit.setOrigin(0, 0);
		townCoffeeExit.alpha = 0.001;
		this.triggers.push([townCoffeeExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_COFFEE_SHOP, 700, 450);
		}]);

		// townFortsExit
		const townFortsExit = this.add.image(1178.4, 389, "town", "DefineSprite_97");
		townFortsExit.setOrigin(0, 0);
		townFortsExit.alpha = 0.001;
		this.triggers.push([townFortsExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SNOW_FORTS, 360, 520);
		}]);

		// townDanceExit
		const townDanceExit = this.add.image(642, 318, "town", "DefineSprite_99");
		townDanceExit.setOrigin(0, 0);
		townDanceExit.alpha = 0.001;
		this.triggers.push([townDanceExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DANCE_CLUB, 300, 560);
		}]);

		// townShopExit
		const townShopExit = this.add.image(982, 398, "town", "DefineSprite_99");
		townShopExit.setOrigin(0, 0);
		townShopExit.alpha = 0.001;
		this.triggers.push([townShopExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_GIFT_SHOP, 1036, 520);
		}]);

		// townDockExit
		const townDockExit = this.add.image(339.8, 389, "town", "DefineSprite_97");
		townDockExit.setOrigin(0, 0);
		townDockExit.scaleX = -1.0015;
		townDockExit.alpha = 0.001;
		this.triggers.push([townDockExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOCKS, 1200, 400);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "townDanceBtnDownOverAnimation",
			"phaserAnimationKey": "townDanceBtnDownOverAnimationPlay",
			"textureKey": "town",
			"framePrefix": "DefineSprite_88/DefineSprite_88_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town109Idle",
			"phaserAnimationKey": "town109IdlePlay",
			"textureKey": "town",
			"framePrefix": "town109Idle",
			"frames": Array.from({ length: 69 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "townDanceCanopy132Animation",
			"phaserAnimationKey": "townDanceCanopy132AnimationPlay",
			"textureKey": "town",
			"framePrefix": "DefineSprite_132/DefineSprite_132_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		town109.play("town109IdlePlay");
		townDanceCanopy124.visible = true;
		townDanceCanopy125.visible = true;
		townDanceCanopy132.visible = false;
		townDanceCanopy126.visible = true;
		// Creating animations ends here

		// Setting all interactives sprites starts here
		townShopBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		townCoffeeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		townDanceBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		townShopBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1010, 466);
		});

		townCoffeeBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(550, 450);
		});

		townDanceBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(684, 410);
		});

		townShopBtn.on("pointerover", () => {
			townShopBtnUp.visible = false;
			townShopBtnDownOver.visible = true;
		});

		townShopBtn.on("pointerout", () => {
			townShopBtnUp.visible = true;
			townShopBtnDownOver.visible = false;
		});

		townCoffeeBtn.on("pointerover", () => {
			townCoffeeBtnUp.visible = false;
			townCoffeeBtnDownOver.visible = true;
		});

		townCoffeeBtn.on("pointerout", () => {
			townCoffeeBtnUp.visible = true;
			townCoffeeBtnDownOver.visible = false;
		});

		townDanceBtn.on("pointerover", () => {
			townDanceBtnDownOver.visible = true;
			townDanceBtnDownOver.play("townDanceBtnDownOverAnimationPlay");
			townDanceBtnDownOver2.visible = true;
			townDanceCanopy.setFrame("DefineSprite_133/DefineSprite_133_0002");
			townDanceCanopy124.visible = true;
			townDanceCanopy125.visible = true;
			townDanceCanopy132.visible = true;
			townDanceCanopy132.play("townDanceCanopy132AnimationPlay");
			townDanceCanopy126.visible = true;
		});

		townDanceBtn.on("pointerout", () => {
			townDanceBtnDownOver.visible = false;
			townDanceBtnDownOver.stop();
			townDanceBtnDownOver2.visible = false;
			townDanceCanopy.setFrame("DefineSprite_133/DefineSprite_133_0001");
			townDanceCanopy124.visible = true;
			townDanceCanopy125.visible = true;
			townDanceCanopy132.visible = false;
			townDanceCanopy132.stop();
			townDanceCanopy126.visible = true;
		});
		// All interactive events end here

		playMusic(this, "town_music");

		super.createContent(760, 620);
	}
}
