import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_CLOTHING, SCENE_CATALOG_TREASURE_BOOK, SCENE_ROOM_GIFT_SHOP, SCENE_ROOM_TOWN } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class GiftShopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_GIFT_SHOP, "Gift Shop");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shop",
			paths: ["assets/world/rooms/shop/shop.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "shop_walking_trigger",
			paths: ["assets/world/rooms/shop/shop_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "shop_music",
			paths: ["assets/world/rooms/shop/shop_music.mp3"]
		});
	}

	createContent() {
		// shopEdges
		const shopEdges = this.add.image(-7.9072, 0, "shop", "shopBackgroundIdle0001");
		shopEdges.setOrigin(0, 0);
		shopEdges.scaleX = 1.0026;
		shopEdges.scaleY = 1.0084;

		// shopBackground
		const shopBackground = this.add.image(-7.9072, 4, "shop", "shopBackgroundIdle0001");
		shopBackground.setOrigin(0, 0);

		// shopCurtainBtn
		const shopCurtainBtn = this.add.image(384.9232, 280.7662, "shop", "Shape_22");
		shopCurtainBtn.setOrigin(0, 0);
		shopCurtainBtn.scaleY = 0.9999;
		shopCurtainBtn.alpha = 0.001;

		// shopCurtainBtnUp
		const shopCurtainBtnUp = this.add.image(386.8234, 283.4659, "shop", "Shape_20");
		shopCurtainBtnUp.setOrigin(0, 0);
		shopCurtainBtnUp.scaleY = 0.9999;

		// shopCurtainBtnDownOver
		const shopCurtainBtnDownOver = this.add.image(386.6233, 283.4659, "shop", "Shape_21");
		shopCurtainBtnDownOver.setOrigin(0, 0);
		shopCurtainBtnDownOver.scaleY = 0.9999;
		shopCurtainBtnDownOver.visible = false;

		// shopChest
		const shopChest = this.add.image(516.2527, 389.444, "shop", "Shape_26");
		shopChest.setOrigin(0, 0);
		shopChest.scaleX = 1.0019;
		shopChest.scaleY = 0.998;
		shopChest.angle = -3.1758;
		shopChest.alpha = 0.001;

		// shopChestStates
		const shopChestStates = this.add.sprite(516, 394, "shop", "shopChestStates0001");
		shopChestStates.setOrigin(0, 0);

		// shopTownBtn
		const shopTownBtn = this.add.image(1022.1, 142.3, "shop", "Shape_54");
		shopTownBtn.setOrigin(0, 0);
		shopTownBtn.alpha = 0.001;
		shopTownBtn.setDepth(71509);

		// shopTownBtnStates
		const shopTownBtnStates = this.add.sprite(1016, 140, "shop", "shopTownBtnStates0001");
		shopTownBtnStates.setOrigin(0, 0);
		shopTownBtnStates.setDepth(71509);

		// shop78
		const shop78 = this.add.sprite(2, 188.2, "shop", "DefineSprite_78/DefineSprite_78_0001");
		shop78.setOrigin(0, 0);
		shop78.setDepth(95001);

		// shop77
		const shop77 = this.add.image(2.0002, 188.1002, "shop", "Shape_76");
		shop77.setOrigin(0, 0);
		shop77.scaleX = 0.8929;
		shop77.scaleY = 1.34;
		shop77.alpha = 0.001;
		shop77.setDepth(95001);

		// shop93
		const shop93 = this.add.image(1208.8, 460.8, "shop", "shop93Idle0001");
		shop93.setOrigin(0, 0);
		shop93.setDepth(330604);

		// shop932
		const shop932 = this.add.sprite(1208.639, 348.9978, "shop", "shop932Idle0001");
		shop932.setOrigin(0, 0);
		shop932.setDepth(330604);

		// shop82
		const shop82 = this.add.image(1375.8996, 514.0001, "shop", "Shape_76");
		shop82.setOrigin(0, 0);
		shop82.scaleX = 0.6607;
		shop82.scaleY = 0.56;
		shop82.alpha = 0.001;
		shop82.setDepth(330604);

		// shop92
		const shop92 = this.add.image(1220.4, 416, "shop", "Shape_76");
		shop92.setOrigin(0, 0);
		shop92.alpha = 0.001;
		shop92.setDepth(330604);

		// shop95
		const shop95 = this.add.image(-2.5, 850.4, "shop", "DefineSprite_95");
		shop95.setOrigin(0, 0);
		shop95.setDepth(463013);

		// shopClothingBtn
		const shopClothingBtn = this.add.zone(1405.55, 873.65, 152.9, 115.3);
		shopClothingBtn.setDepth(FOREGROUND_DEPTH);

		// shopClothingBtnStates
		const shopClothingBtnStates = this.add.sprite(1329, 816, "shop", "shopClothingBtnStates0001");
		shopClothingBtnStates.setOrigin(0, 0);
		shopClothingBtnStates.setDepth(FOREGROUND_DEPTH);

		// shopRedemptionBtn
		const shopRedemptionBtn = this.add.zone(1397.8758, 763.0076, 148.9688, 112.3355);
		shopRedemptionBtn.setDepth(FOREGROUND_DEPTH);

		// shopRedemptionBtnStates
		const shopRedemptionBtnStates = this.add.sprite(1323, 705, "shop", "shopRedemptionBtnStates0001");
		shopRedemptionBtnStates.setOrigin(0, 0);
		shopRedemptionBtnStates.setDepth(FOREGROUND_DEPTH);

		// shopWalkingTrigger
		const shopWalkingTrigger = this.add.image(760, 411, "shop_walking_trigger");
		shopWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 411, "shop_walking_trigger");

		// shopTownExit
		const shopTownExit = this.add.image(1009.1998, 371.9, "shop", "DefineSprite_126");
		shopTownExit.setOrigin(0, 0);
		shopTownExit.scaleX = 0.9877;
		shopTownExit.scaleY = 0.5909;
		shopTownExit.alpha = 0.001;
		this.triggers.push([shopTownExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_TOWN, 932, 560);
		}]);

		// shopClothingTrigger
		const shopClothingTrigger = this.add.image(192, 488, "shop", "DefineSprite_128");
		shopClothingTrigger.setOrigin(0, 0);
		shopClothingTrigger.alpha = 0.001;
		this.triggers.push([shopClothingTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_CLOTHING);
		}]);

		// shopRedemptionTrigger
		const shopRedemptionTrigger = this.add.image(534.3307, 437.7187, "shop", "DefineSprite_126");
		shopRedemptionTrigger.setOrigin(0, 0);
		shopRedemptionTrigger.scaleX = 1.0053;
		shopRedemptionTrigger.scaleY = 0.4548;
		shopRedemptionTrigger.angle = 0.7478;
		shopRedemptionTrigger.alpha = 0.001;
		this.triggers.push([shopRedemptionTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_TREASURE_BOOK);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shop932Idle",
			"phaserAnimationKey": "shop932IdlePlay",
			"textureKey": "shop",
			"framePrefix": "shop932Idle",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shop932Oldshop92Over",
			"phaserAnimationKey": "shop932Oldshop92OverPlay",
			"textureKey": "shop",
			"framePrefix": "shop932Oldshop92Over",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		shopCurtainBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shopChest.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shopTownBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shop77.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shop82.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shop92.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shopClothingBtn.setInteractive({ useHandCursor: true });
		shopRedemptionBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shopCurtainBtn.on("pointerover", () => {
			shopCurtainBtnUp.visible = false;
			shopCurtainBtnDownOver.visible = true;
		});

		shopCurtainBtn.on("pointerout", () => {
			shopCurtainBtnUp.visible = true;
			shopCurtainBtnDownOver.visible = false;
		});









		shop92.on("pointerover", () => {
			shop932.chain();
			shop932.play("shop932Oldshop92OverPlay");
			shop932.chain({ key: "shop932IdlePlay", startFrame: 0 });
		});

		shopTownBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1080, 466);
		});

		shopCurtainBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(430, 550);
		});

		shopChest.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(600, 500);
		});

		shopClothingBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_CLOTHING);
		});

		shopRedemptionBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_TREASURE_BOOK);
		});
		shopChest.on("pointerover", () => {
			shopChestStates.setFrame("shopChestStates0002");
		});

		shopChest.on("pointerout", () => {
			shopChestStates.setFrame("shopChestStates0001");
		});

		shopTownBtn.on("pointerover", () => {
			shopTownBtnStates.setFrame("shopTownBtnStates0002");
		});

		shopTownBtn.on("pointerout", () => {
			shopTownBtnStates.setFrame("shopTownBtnStates0001");
		});

		shopClothingBtn.on("pointerover", () => {
			shopClothingBtnStates.setFrame("shopClothingBtnStates0002");
		});

		shopClothingBtn.on("pointerout", () => {
			shopClothingBtnStates.setFrame("shopClothingBtnStates0001");
		});

		shopRedemptionBtn.on("pointerover", () => {
			shopRedemptionBtnStates.setFrame("shopRedemptionBtnStates0002");
		});

		shopRedemptionBtn.on("pointerout", () => {
			shopRedemptionBtnStates.setFrame("shopRedemptionBtnStates0001");
		});
		// All interactive events end here

		playMusic(this, "shop_music");

		super.createContent(1000, 560);
	}
}
