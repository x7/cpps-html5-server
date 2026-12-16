import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_GIFT_SHOP, SCENE_CATALOG_TREASURE_BOOK, SCENE_ROOM_CLOTHES_SHOP, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { GIFT_SHOP_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"gift_shop_sfx_BookClose.mp3",
	"gift_shop_sfx_BookOpen.mp3",
	"gift_shop_sfx_ChestClose.mp3",
	"gift_shop_sfx_ChestOpen.mp3",
	"gift_shop_sfx_CurtainClose.mp3",
	"gift_shop_sfx_CurtainOpen.mp3",
	"gift_shop_sfx_DoorClose.mp3",
	"gift_shop_sfx_DoorOpen.mp3",
	"gift_shop_sound_106.mp3",
	"gift_shop_sound_118.mp3",
	"gift_shop_sound_127.mp3"
];

export class GiftshopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CLOTHES_SHOP);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "gift_shop",
			paths: ["assets/world/rooms/giftshop/gift_shop.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "giftshop-hit-triggers",
			paths: ["assets/world/rooms/giftshop/giftshop-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "giftshop-triggers",
			paths: ["assets/world/rooms/giftshop/giftshop-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "giftshop_walking_trigger",
			paths: ["assets/world/rooms/giftshop/giftshop_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/giftshop/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": GIFT_SHOP_ROOM_MUSIC,
			"paths": ["assets/world/rooms/giftshop/giftshop_music.mp3"]
		});
	}

	createContent() {
		// giftshopBackground61
		const giftshopBackground61 = this.add.image(-111.6, -48.3, "gift_shop", "DefineSprite_61");
		giftshopBackground61.setOrigin(0, 0);

		// giftshopBackground70
		const giftshopBackground70 = this.add.sprite(539.6, 130.7, "gift_shop", "DefineSprite_70/DefineSprite_70_0001");
		giftshopBackground70.setOrigin(0, 0);

		// giftshopChangeroomBtn
		const giftshopChangeroomBtn = this.add.image(418.5, 149.7, "gift_shop", "Shape_74");
		giftshopChangeroomBtn.setOrigin(0, 0);
		giftshopChangeroomBtn.alpha = 0.001;

		// giftshopChangeroomBtnDownOverUp
		const giftshopChangeroomBtnDownOverUp = this.add.image(420.1, 150.4, "gift_shop", "Shape_71");
		giftshopChangeroomBtnDownOverUp.setOrigin(0, 0);

		// giftshopChangeroomBtnUp
		const giftshopChangeroomBtnUp = this.add.image(420.5, 172, "gift_shop", "Shape_72");
		giftshopChangeroomBtnUp.setOrigin(0, 0);

		// giftshopChangeroomBtnDownOver
		const giftshopChangeroomBtnDownOver = this.add.image(420.5, 174.2, "gift_shop", "Shape_73");
		giftshopChangeroomBtnDownOver.setOrigin(0, 0);
		giftshopChangeroomBtnDownOver.visible = false;

		// giftshopTownBtn
		const giftshopTownBtn = this.add.image(1012, 120.5, "gift_shop", "Shape_78");
		giftshopTownBtn.setOrigin(0, 0);
		giftshopTownBtn.alpha = 0.001;

		// giftshopTownBtnUp
		const giftshopTownBtnUp = this.add.image(1039.1, 144, "gift_shop", "Shape_76");
		giftshopTownBtnUp.setOrigin(0, 0);

		// giftshopTownBtnDownOver
		const giftshopTownBtnDownOver = this.add.image(1039.1, 144, "gift_shop", "Shape_77");
		giftshopTownBtnDownOver.setOrigin(0, 0);
		giftshopTownBtnDownOver.visible = false;

		// giftshopBackground81
		const giftshopBackground81 = this.add.image(360.1, -48.2, "gift_shop", "DefineSprite_81");
		giftshopBackground81.setOrigin(0, 0);

		// giftshop84
		const giftshop84 = this.add.image(271.8, 376.2, "gift_shop", "DefineSprite_84");
		giftshop84.setOrigin(0, 0);
		giftshop84.setDepth(254177);

		// giftshop86
		const giftshop86 = this.add.image(217.3, 526.2, "gift_shop", "DefineSprite_86");
		giftshop86.setOrigin(0, 0);
		giftshop86.setDepth(315145);

		// giftshop88
		const giftshop88 = this.add.image(263.1, 660, "gift_shop", "DefineSprite_88");
		giftshop88.setOrigin(0, 0);
		giftshop88.setDepth(347153);

		// giftshop90
		const giftshop90 = this.add.image(253.3, 634.8, "gift_shop", "DefineSprite_90");
		giftshop90.setOrigin(0, 0);
		giftshop90.setDepth(374167);

		// giftshop92
		const giftshop92 = this.add.image(303.3, 780.8, "gift_shop", "DefineSprite_92");
		giftshop92.setOrigin(0, 0);
		giftshop92.setDepth(408175);

		// giftshop94
		const giftshop94 = this.add.image(1040.7, 566.3, "gift_shop", "DefineSprite_94");
		giftshop94.setOrigin(0, 0);
		giftshop94.setDepth(289552);

		// giftshop96
		const giftshop96 = this.add.image(976.6, 628.7, "gift_shop", "DefineSprite_96");
		giftshop96.setOrigin(0, 0);
		giftshop96.setDepth(322522);

		// giftshop98
		const giftshop98 = this.add.image(1298.1, 279.6, "gift_shop", "DefineSprite_98");
		giftshop98.setOrigin(0, 0);
		giftshop98.setDepth(176679);

		// giftshopDesk100
		const giftshopDesk100 = this.add.image(1210.1, 359.5, "gift_shop", "DefineSprite_100");
		giftshopDesk100.setOrigin(0, 0);
		giftshopDesk100.setDepth(246671);

		// giftshopRegister
		const giftshopRegister = this.add.sprite(1217.7, 265.8, "gift_shop", "DefineSprite_120/DefineSprite_120_0001");
		giftshopRegister.setOrigin(0, 0);
		giftshopRegister.visible = false;

		// giftshopRegister105
		const giftshopRegister105 = this.add.image(1223.4819, 287.3812, "gift_shop", "DefineSprite_105");
		giftshopRegister105.setOrigin(0, 0);
		giftshopRegister105.scaleX = 0.444;
		giftshopRegister105.scaleY = 0.444;

		// giftshopRegister117
		const giftshopRegister117 = this.add.sprite(1217.691, 265.846, "gift_shop", "DefineSprite_117/DefineSprite_117_0001");
		giftshopRegister117.setOrigin(0, 0);
		giftshopRegister117.scaleX = 0.444;
		giftshopRegister117.scaleY = 0.444;
		giftshopRegister117.visible = false;

		// giftshopRegister119
		const giftshopRegister119 = this.add.sprite(1217.691, 265.846, "gift_shop", "DefineSprite_119/DefineSprite_119_0001");
		giftshopRegister119.setOrigin(0, 0);
		giftshopRegister119.scaleX = 0.444;
		giftshopRegister119.scaleY = 0.444;
		giftshopRegister119.visible = false;

		// giftshopDisplay
		const giftshopDisplay = this.add.sprite(1348.5365, 373.2663, "gift_shop", "DefineSprite_154/DefineSprite_154_0001");
		giftshopDisplay.setOrigin(0, 0);

		// giftshopDisplayBtn
		const giftshopDisplayBtn = this.add.image(1372.3, 370.9, "gift_shop", "Shape_155");
		giftshopDisplayBtn.setOrigin(0, 0);
		giftshopDisplayBtn.alpha = 0.001;

		// giftshopRegisterBtn
		const giftshopRegisterBtn = this.add.image(1224, 318, "gift_shop", "Shape_157");
		giftshopRegisterBtn.setOrigin(0, 0);
		giftshopRegisterBtn.alpha = 0.001;

		// giftshopChestBtn
		const giftshopChestBtn = this.add.image(1283.9, 468.7, "gift_shop", "Shape_162");
		giftshopChestBtn.setOrigin(0, 0);
		giftshopChestBtn.alpha = 0.001;
		giftshopChestBtn.setDepth(284673);

		// giftshopChestBtnUp
		const giftshopChestBtnUp = this.add.image(1288.7, 497.9, "gift_shop", "Shape_160");
		giftshopChestBtnUp.setOrigin(0, 0);
		giftshopChestBtnUp.setDepth(284673);

		// giftshopChestBtnDownOver
		const giftshopChestBtnDownOver = this.add.image(1290, 471, "gift_shop", "Shape_161");
		giftshopChestBtnDownOver.setOrigin(0, 0);
		giftshopChestBtnDownOver.visible = false;
		giftshopChestBtnDownOver.setDepth(284673);

		// giftshopForeground166
		const giftshopForeground166 = this.add.image(-68, -19.6, "gift_shop", "DefineSprite_166");
		giftshopForeground166.setOrigin(0, 0);
		giftshopForeground166.setDepth(900001);

		// giftshopClothingBtn
		const giftshopClothingBtn = this.add.zone(1405.55, 873.65, 152.9, 115.3);
		giftshopClothingBtn.setDepth(950000);

		// giftshopClothingBtnUp
		const giftshopClothingBtnUp = this.add.image(1370, 816, "gift_shop", "Shape_168");
		giftshopClothingBtnUp.setOrigin(0, 0);
		giftshopClothingBtnUp.setDepth(950000);

		// giftshopClothingBtnDownOver
		const giftshopClothingBtnDownOver = this.add.image(1329.1, 816, "gift_shop", "Shape_172");
		giftshopClothingBtnDownOver.setOrigin(0, 0);
		giftshopClothingBtnDownOver.visible = false;
		giftshopClothingBtnDownOver.setDepth(950000);

		// giftshopClothingBtnUp2
		const giftshopClothingBtnUp2 = this.add.image(1399.4, 856, "gift_shop", "Shape_169");
		giftshopClothingBtnUp2.setOrigin(0, 0);
		giftshopClothingBtnUp2.setDepth(950000);

		// giftshopClothingBtnDownOver2
		const giftshopClothingBtnDownOver2 = this.add.image(1394.8, 828, "gift_shop", "Shape_173");
		giftshopClothingBtnDownOver2.setOrigin(0, 0);
		giftshopClothingBtnDownOver2.visible = false;
		giftshopClothingBtnDownOver2.setDepth(950000);

		// giftshopClothingBtnUp3
		const giftshopClothingBtnUp3 = this.add.image(1385.1782, 822.8334, "gift_shop", "Text_171");
		giftshopClothingBtnUp3.setOrigin(0, 0);
		giftshopClothingBtnUp3.setDepth(950000);

		// giftshopRedemptionBtn
		const giftshopRedemptionBtn = this.add.zone(1397.8758, 763.0076, 148.9688, 112.3355);
		giftshopRedemptionBtn.setDepth(950000);

		// giftshopRedemptionBtnDownOver
		const giftshopRedemptionBtnDownOver = this.add.image(1323.3914, 706.8398, "gift_shop", "Shape_194");
		giftshopRedemptionBtnDownOver.setOrigin(0, 0);
		giftshopRedemptionBtnDownOver.scaleX = 0.9743;
		giftshopRedemptionBtnDownOver.scaleY = 0.9743;
		giftshopRedemptionBtnDownOver.visible = false;
		giftshopRedemptionBtnDownOver.setDepth(950000);

		// giftshopRedemptionBtnDownOver2
		const giftshopRedemptionBtnDownOver2 = this.add.image(1388.1816, 719.3107, "gift_shop", "Shape_195");
		giftshopRedemptionBtnDownOver2.setOrigin(0, 0);
		giftshopRedemptionBtnDownOver2.scaleX = 0.9743;
		giftshopRedemptionBtnDownOver2.scaleY = 0.9743;
		giftshopRedemptionBtnDownOver2.visible = false;
		giftshopRedemptionBtnDownOver2.setDepth(950000);

		// giftshopRedemptionBtnUp
		const giftshopRedemptionBtnUp = this.add.image(1363.2398, 705.7681, "gift_shop", "Shape_186");
		giftshopRedemptionBtnUp.setOrigin(0, 0);
		giftshopRedemptionBtnUp.scaleX = 0.9743;
		giftshopRedemptionBtnUp.scaleY = 0.9743;
		giftshopRedemptionBtnUp.setDepth(950000);

		// giftshopRedemptionBtnUp2
		const giftshopRedemptionBtnUp2 = this.add.image(1420.0409, 709.1781, "gift_shop", "Shape_187");
		giftshopRedemptionBtnUp2.setOrigin(0, 0);
		giftshopRedemptionBtnUp2.scaleX = 0.9743;
		giftshopRedemptionBtnUp2.scaleY = 0.9743;
		giftshopRedemptionBtnUp2.setDepth(950000);

		// giftshopRedemptionBtnUp3
		const giftshopRedemptionBtnUp3 = this.add.image(1389.0309, 722.2193, "gift_shop", "DefineSprite_191");
		giftshopRedemptionBtnUp3.setOrigin(0, 0);
		giftshopRedemptionBtnUp3.scaleX = 0.3089;
		giftshopRedemptionBtnUp3.scaleY = 0.3032;
		giftshopRedemptionBtnUp3.angle = 7.8271;
		giftshopRedemptionBtnUp3.setDepth(950000);

		// giftshopRedemptionBtnUp4
		const giftshopRedemptionBtnUp4 = this.add.image(1387.2512, 735.6688, "gift_shop", "Shape_192");
		giftshopRedemptionBtnUp4.setOrigin(0, 0);
		giftshopRedemptionBtnUp4.scaleX = 0.0327;
		giftshopRedemptionBtnUp4.scaleY = 0.0348;
		giftshopRedemptionBtnUp4.angle = -11.315;
		giftshopRedemptionBtnUp4.setDepth(950000);

		// giftshopBlock
		const giftshopBlock = this.add.image(0, 0, "gift_shop", "DefineSprite_199");
		giftshopBlock.setOrigin(0, 0);
		giftshopBlock.visible = false;

		// giftshopChangeroom
		const giftshopChangeroom = this.add.image(379.8, 340, "gift_shop", "DefineSprite_201");
		giftshopChangeroom.setOrigin(0, 0);
		giftshopChangeroom.visible = false;

		// giftshopTown
		const giftshopTown = this.add.image(1010, 340, "gift_shop", "DefineSprite_203");
		giftshopTown.setOrigin(0, 0);
		giftshopTown.visible = false;

		// giftshopRedemption
		const giftshopRedemption = this.add.image(1254, 530, "gift_shop", "DefineSprite_205");
		giftshopRedemption.setOrigin(0, 0);
		giftshopRedemption.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "giftshop_background_70_animation",
			"phaserAnimationKey": "giftshop_background_70_animation_play",
			"textureKey": "gift_shop",
			"framePrefix": "DefineSprite_70/DefineSprite_70_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "giftshop_display_animation",
			"phaserAnimationKey": "giftshop_display_animation_play",
			"textureKey": "gift_shop",
			"framePrefix": "DefineSprite_154/DefineSprite_154_",
			"frames": [...Array.from({ length: 23 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "giftshop_register_119_animation",
			"phaserAnimationKey": "giftshop_register_119_animation_play",
			"textureKey": "gift_shop",
			"framePrefix": "DefineSprite_119/DefineSprite_119_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "giftshop_register_117_animation",
			"phaserAnimationKey": "giftshop_register_117_animation_play",
			"textureKey": "gift_shop",
			"framePrefix": "DefineSprite_117/DefineSprite_117_",
			"frames": Array.from({ length: 21 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		giftshopBackground70.play("giftshop_background_70_animation_play");
		giftshopRegister105.visible = true;
		giftshopRegister117.visible = false;
		giftshopRegister119.visible = false;
		// Creating animations ends here

		// giftshopWalkingTriggerPng
		const giftshopWalkingTriggerPng = this.physics.add.sprite(760, 480, "giftshop_walking_trigger");
		giftshopWalkingTriggerPng.alpha = 0.001;
		giftshopWalkingTriggerPng.alphaTopLeft = 0.001;
		giftshopWalkingTriggerPng.alphaTopRight = 0.001;
		giftshopWalkingTriggerPng.alphaBottomLeft = 0.001;
		giftshopWalkingTriggerPng.alphaBottomRight = 0.001;

		// giftshopTownTrigger
		const giftshopTownTrigger = this.add.image(1095, 355, "giftshop-hit-triggers", "giftshopTownTrigger");
		giftshopTownTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "giftshop_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([giftshopWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([giftshopTownTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN, 1060, 490);
		}]);

		this.triggers.push([giftshopRedemption, () => {
			onCatalogTrigger(this, SCENE_CATALOG_TREASURE_BOOK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		giftshopChangeroomBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giftshopTownBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giftshopDisplayBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		giftshopRegisterBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		giftshopChestBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giftshopClothingBtn.setInteractive({ useHandCursor: true });
		giftshopRedemptionBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		giftshopChangeroomBtn.on("pointerover", () => {
			giftshopChangeroomBtnUp.visible = false;
			giftshopChangeroomBtnDownOver.visible = true;
			this.audioManager.play("gift_shop_sfx_CurtainOpen");
		});

		giftshopChangeroomBtn.on("pointerout", () => {
			giftshopChangeroomBtnUp.visible = true;
			giftshopChangeroomBtnDownOver.visible = false;
			this.audioManager.play("gift_shop_sfx_CurtainClose");
		});

		giftshopTownBtn.on("pointerover", () => {
			giftshopTownBtnUp.visible = false;
			giftshopTownBtnDownOver.visible = true;
			this.audioManager.play("gift_shop_sfx_DoorOpen");
		});

		giftshopTownBtn.on("pointerout", () => {
			giftshopTownBtnUp.visible = true;
			giftshopTownBtnDownOver.visible = false;
			this.audioManager.play("gift_shop_sfx_DoorClose");
		});

		giftshopChestBtn.on("pointerover", () => {
			giftshopChestBtnUp.visible = false;
			giftshopChestBtnDownOver.visible = true;
			this.audioManager.play("gift_shop_sfx_ChestOpen");
		});

		giftshopChestBtn.on("pointerout", () => {
			giftshopChestBtnUp.visible = true;
			giftshopChestBtnDownOver.visible = false;
			this.audioManager.play("gift_shop_sfx_ChestClose");
		});

		giftshopClothingBtn.on("pointerover", () => {
			giftshopClothingBtnUp.visible = false;
			giftshopClothingBtnUp2.visible = false;
			giftshopClothingBtnUp3.visible = false;
			giftshopClothingBtnDownOver.visible = true;
			giftshopClothingBtnDownOver2.visible = true;
			this.audioManager.play("gift_shop_sfx_BookOpen");
		});

		giftshopClothingBtn.on("pointerout", () => {
			giftshopClothingBtnUp.visible = true;
			giftshopClothingBtnUp2.visible = true;
			giftshopClothingBtnUp3.visible = true;
			giftshopClothingBtnDownOver.visible = false;
			giftshopClothingBtnDownOver2.visible = false;
			this.audioManager.play("gift_shop_sfx_BookClose");
		});

		giftshopRedemptionBtn.on("pointerover", () => {
			giftshopRedemptionBtnUp.visible = false;
			giftshopRedemptionBtnUp2.visible = false;
			giftshopRedemptionBtnUp3.visible = false;
			giftshopRedemptionBtnUp4.visible = false;
			giftshopRedemptionBtnDownOver.visible = true;
			giftshopRedemptionBtnDownOver2.visible = true;
			this.audioManager.play("gift_shop_sfx_BookOpen");
		});

		giftshopRedemptionBtn.on("pointerout", () => {
			giftshopRedemptionBtnUp.visible = true;
			giftshopRedemptionBtnUp2.visible = true;
			giftshopRedemptionBtnUp3.visible = true;
			giftshopRedemptionBtnUp4.visible = true;
			giftshopRedemptionBtnDownOver.visible = false;
			giftshopRedemptionBtnDownOver2.visible = false;
			this.audioManager.play("gift_shop_sfx_BookClose");
		});

		giftshopRedemptionBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_TREASURE_BOOK);
		});

		giftshopClothingBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshopDisplayBtn.on("pointerover", () => {
			giftshopDisplay.play("giftshop_display_animation_play");
			this.audioManager.play("gift_shop_sound_127");
		});

		giftshopRegisterBtn.on("pointerover", () => {
			giftshopRegister.setFrame("DefineSprite_120/DefineSprite_120_0002");
			giftshopRegister105.visible = false;
			giftshopRegister117.visible = true;
			giftshopRegister117.play("giftshop_register_117_animation_play");
			this.audioManager.play("gift_shop_sound_106");
			giftshopRegister119.visible = false;
			giftshopRegister119.stop();
		});

		giftshopRegisterBtn.on("pointerout", () => {
			giftshopRegister.setFrame("DefineSprite_120/DefineSprite_120_0003");
			giftshopRegister105.visible = false;
			giftshopRegister117.visible = false;
			giftshopRegister117.stop();
			giftshopRegister119.visible = true;
			giftshopRegister119.play("giftshop_register_119_animation_play");
			this.audioManager.play("gift_shop_sound_118");
		});
		giftshopTownBtn.on("pointerup", () => {
			walkToPoint(this, 1100, 360);
		});

		giftshopChangeroomBtn.on("pointerup", () => {
			walkToPoint(this, 470, 390);
		});

		giftshopChestBtn.on("pointerup", () => {
			walkToPoint(this, 1320, 590);
		});
		// All interactive events end here

		this.audioManager.play(GIFT_SHOP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
