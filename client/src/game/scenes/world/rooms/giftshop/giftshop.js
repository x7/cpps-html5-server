import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_GIFT_SHOP, SCENE_ROOM_CLOTHES_SHOP, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { GIFT_SHOP_ROOM_MUSIC } from "../../../../audio/audioConstants";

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
			type: ASSET_TYPES.PACK,
			name: "gift_shop",
			paths: ["assets/world/rooms/giftshop/gift_shop-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "giftshop-triggers",
			paths: ["assets/world/rooms/giftshop/giftshop-triggers-pack.json"]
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
		// giftshop_background_61
		const giftshop_background_61 = this.add.image(-111.6, -48.3, "gift_shop", "DefineSprite_61");
		giftshop_background_61.setOrigin(0, 0);

		// giftshop_background_70
		const giftshop_background_70 = this.add.sprite(539.6, 130.7, "gift_shop", "DefineSprite_70/DefineSprite_70_0001");
		giftshop_background_70.setOrigin(0, 0);

		// giftshop_changeroom_btn
		const giftshop_changeroom_btn = this.add.image(418.5, 149.7, "gift_shop", "Shape_74");
		giftshop_changeroom_btn.setOrigin(0, 0);
		giftshop_changeroom_btn.alpha = 0.001;

		// giftshop_changeroom_btn_down_over_up
		const giftshop_changeroom_btn_down_over_up = this.add.image(420.1, 150.4, "gift_shop", "Shape_71");
		giftshop_changeroom_btn_down_over_up.setOrigin(0, 0);

		// giftshop_changeroom_btn_up
		const giftshop_changeroom_btn_up = this.add.image(420.5, 172, "gift_shop", "Shape_72");
		giftshop_changeroom_btn_up.setOrigin(0, 0);

		// giftshop_changeroom_btn_down_over
		const giftshop_changeroom_btn_down_over = this.add.image(420.5, 174.2, "gift_shop", "Shape_73");
		giftshop_changeroom_btn_down_over.setOrigin(0, 0);
		giftshop_changeroom_btn_down_over.visible = false;

		// giftshop_town_btn
		const giftshop_town_btn = this.add.image(1012, 120.5, "gift_shop", "Shape_78");
		giftshop_town_btn.setOrigin(0, 0);
		giftshop_town_btn.alpha = 0.001;

		// giftshop_town_btn_up
		const giftshop_town_btn_up = this.add.image(1039.1, 144, "gift_shop", "Shape_76");
		giftshop_town_btn_up.setOrigin(0, 0);

		// giftshop_town_btn_down_over
		const giftshop_town_btn_down_over = this.add.image(1039.1, 144, "gift_shop", "Shape_77");
		giftshop_town_btn_down_over.setOrigin(0, 0);
		giftshop_town_btn_down_over.visible = false;

		// giftshop_background_81
		const giftshop_background_81 = this.add.image(360.1, -48.2, "gift_shop", "DefineSprite_81");
		giftshop_background_81.setOrigin(0, 0);

		// giftshop_84
		const giftshop_84 = this.add.image(271.8, 376.2, "gift_shop", "DefineSprite_84");
		giftshop_84.setOrigin(0, 0);

		// giftshop_86
		const giftshop_86 = this.add.image(217.3, 526.2, "gift_shop", "DefineSprite_86");
		giftshop_86.setOrigin(0, 0);

		// giftshop_88
		const giftshop_88 = this.add.image(263.1, 660, "gift_shop", "DefineSprite_88");
		giftshop_88.setOrigin(0, 0);

		// giftshop_90
		const giftshop_90 = this.add.image(253.3, 634.8, "gift_shop", "DefineSprite_90");
		giftshop_90.setOrigin(0, 0);

		// giftshop_92
		const giftshop_92 = this.add.image(303.3, 780.8, "gift_shop", "DefineSprite_92");
		giftshop_92.setOrigin(0, 0);

		// giftshop_94
		const giftshop_94 = this.add.image(1040.7, 566.3, "gift_shop", "DefineSprite_94");
		giftshop_94.setOrigin(0, 0);

		// giftshop_96
		const giftshop_96 = this.add.image(976.6, 628.7, "gift_shop", "DefineSprite_96");
		giftshop_96.setOrigin(0, 0);

		// giftshop_98
		const giftshop_98 = this.add.image(1298.1, 279.6, "gift_shop", "DefineSprite_98");
		giftshop_98.setOrigin(0, 0);

		// giftshop_desk_100
		const giftshop_desk_100 = this.add.image(1210.1, 359.5, "gift_shop", "DefineSprite_100");
		giftshop_desk_100.setOrigin(0, 0);

		// giftshop_register
		const giftshop_register = this.add.sprite(1217.7, 265.8, "gift_shop", "DefineSprite_120/DefineSprite_120_0001");
		giftshop_register.setOrigin(0, 0);
		giftshop_register.visible = false;

		// giftshop_register_105
		const giftshop_register_105 = this.add.image(1223.4819, 287.3812, "gift_shop", "DefineSprite_105");
		giftshop_register_105.setOrigin(0, 0);
		giftshop_register_105.scaleX = 0.444;
		giftshop_register_105.scaleY = 0.444;

		// giftshop_register_117
		const giftshop_register_117 = this.add.sprite(1217.691, 265.846, "gift_shop", "DefineSprite_117/DefineSprite_117_0001");
		giftshop_register_117.setOrigin(0, 0);
		giftshop_register_117.scaleX = 0.444;
		giftshop_register_117.scaleY = 0.444;
		giftshop_register_117.visible = false;

		// giftshop_register_119
		const giftshop_register_119 = this.add.sprite(1217.691, 265.846, "gift_shop", "DefineSprite_119/DefineSprite_119_0001");
		giftshop_register_119.setOrigin(0, 0);
		giftshop_register_119.scaleX = 0.444;
		giftshop_register_119.scaleY = 0.444;
		giftshop_register_119.visible = false;

		// giftshop_display
		const giftshop_display = this.add.sprite(1348.5365, 373.2663, "gift_shop", "DefineSprite_154/DefineSprite_154_0001");
		giftshop_display.setOrigin(0, 0);

		// giftshop_display_btn
		const giftshop_display_btn = this.add.image(1372.3, 370.9, "gift_shop", "Shape_155");
		giftshop_display_btn.setOrigin(0, 0);
		giftshop_display_btn.alpha = 0.001;

		// giftshop_register_btn
		const giftshop_register_btn = this.add.image(1224, 318, "gift_shop", "Shape_157");
		giftshop_register_btn.setOrigin(0, 0);
		giftshop_register_btn.alpha = 0.001;

		// giftshop_chest_btn
		const giftshop_chest_btn = this.add.image(1283.9, 468.7, "gift_shop", "Shape_162");
		giftshop_chest_btn.setOrigin(0, 0);
		giftshop_chest_btn.alpha = 0.001;

		// giftshop_chest_btn_up
		const giftshop_chest_btn_up = this.add.image(1288.7, 497.9, "gift_shop", "Shape_160");
		giftshop_chest_btn_up.setOrigin(0, 0);

		// giftshop_chest_btn_down_over
		const giftshop_chest_btn_down_over = this.add.image(1290, 471, "gift_shop", "Shape_161");
		giftshop_chest_btn_down_over.setOrigin(0, 0);
		giftshop_chest_btn_down_over.visible = false;

		// giftshop_foreground_166
		const giftshop_foreground_166 = this.add.image(-68, -19.6, "gift_shop", "DefineSprite_166");
		giftshop_foreground_166.setOrigin(0, 0);

		// giftshop_clothing_btn
		const giftshop_clothing_btn = this.add.zone(1405.55, 873.65, 152.9, 115.3);

		// giftshop_clothing_btn_up
		const giftshop_clothing_btn_up = this.add.image(1370, 816, "gift_shop", "Shape_168");
		giftshop_clothing_btn_up.setOrigin(0, 0);

		// giftshop_clothing_btn_down_over
		const giftshop_clothing_btn_down_over = this.add.image(1329.1, 816, "gift_shop", "Shape_172");
		giftshop_clothing_btn_down_over.setOrigin(0, 0);
		giftshop_clothing_btn_down_over.visible = false;

		// giftshop_clothing_btn_up_2
		const giftshop_clothing_btn_up_2 = this.add.image(1399.4, 856, "gift_shop", "Shape_169");
		giftshop_clothing_btn_up_2.setOrigin(0, 0);

		// giftshop_clothing_btn_down_over_2
		const giftshop_clothing_btn_down_over_2 = this.add.image(1394.8, 828, "gift_shop", "Shape_173");
		giftshop_clothing_btn_down_over_2.setOrigin(0, 0);
		giftshop_clothing_btn_down_over_2.visible = false;

		// giftshop_clothing_btn_up_3
		const giftshop_clothing_btn_up_3 = this.add.image(1385.1782, 822.8334, "gift_shop", "Text_171");
		giftshop_clothing_btn_up_3.setOrigin(0, 0);

		// giftshop_redemption_btn
		const giftshop_redemption_btn = this.add.zone(1397.8758, 763.0076, 148.9688, 112.3355);

		// giftshop_redemption_btn_down_over
		const giftshop_redemption_btn_down_over = this.add.image(1323.3914, 706.8398, "gift_shop", "Shape_194");
		giftshop_redemption_btn_down_over.setOrigin(0, 0);
		giftshop_redemption_btn_down_over.scaleX = 0.9743;
		giftshop_redemption_btn_down_over.scaleY = 0.9743;
		giftshop_redemption_btn_down_over.visible = false;

		// giftshop_redemption_btn_down_over_2
		const giftshop_redemption_btn_down_over_2 = this.add.image(1388.1816, 719.3107, "gift_shop", "Shape_195");
		giftshop_redemption_btn_down_over_2.setOrigin(0, 0);
		giftshop_redemption_btn_down_over_2.scaleX = 0.9743;
		giftshop_redemption_btn_down_over_2.scaleY = 0.9743;
		giftshop_redemption_btn_down_over_2.visible = false;

		// giftshop_redemption_btn_up
		const giftshop_redemption_btn_up = this.add.image(1363.2398, 705.7681, "gift_shop", "Shape_186");
		giftshop_redemption_btn_up.setOrigin(0, 0);
		giftshop_redemption_btn_up.scaleX = 0.9743;
		giftshop_redemption_btn_up.scaleY = 0.9743;

		// giftshop_redemption_btn_up_2
		const giftshop_redemption_btn_up_2 = this.add.image(1420.0409, 709.1781, "gift_shop", "Shape_187");
		giftshop_redemption_btn_up_2.setOrigin(0, 0);
		giftshop_redemption_btn_up_2.scaleX = 0.9743;
		giftshop_redemption_btn_up_2.scaleY = 0.9743;

		// giftshop_redemption_btn_up_3
		const giftshop_redemption_btn_up_3 = this.add.image(1389.0309, 722.2193, "gift_shop", "DefineSprite_191");
		giftshop_redemption_btn_up_3.setOrigin(0, 0);
		giftshop_redemption_btn_up_3.scaleX = 0.3089;
		giftshop_redemption_btn_up_3.scaleY = 0.3032;
		giftshop_redemption_btn_up_3.angle = 7.8271;

		// giftshop_redemption_btn_up_4
		const giftshop_redemption_btn_up_4 = this.add.image(1387.2512, 735.6688, "gift_shop", "Shape_192");
		giftshop_redemption_btn_up_4.setOrigin(0, 0);
		giftshop_redemption_btn_up_4.scaleX = 0.0327;
		giftshop_redemption_btn_up_4.scaleY = 0.0348;
		giftshop_redemption_btn_up_4.angle = -11.315;

		// giftshop_block
		const giftshop_block = this.add.image(0, 0, "gift_shop", "DefineSprite_199");
		giftshop_block.setOrigin(0, 0);
		giftshop_block.visible = false;

		// giftshop_changeroom
		const giftshop_changeroom = this.add.image(379.8, 340, "gift_shop", "DefineSprite_201");
		giftshop_changeroom.setOrigin(0, 0);
		giftshop_changeroom.visible = false;

		// giftshop_town
		const giftshop_town = this.add.image(1010, 340, "gift_shop", "DefineSprite_203");
		giftshop_town.setOrigin(0, 0);
		giftshop_town.visible = false;

		// giftshop_redemption
		const giftshop_redemption = this.add.image(1254, 530, "gift_shop", "DefineSprite_205");
		giftshop_redemption.setOrigin(0, 0);
		giftshop_redemption.visible = false;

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

		giftshop_background_70.play("giftshop_background_70_animation_play");
		giftshop_register_105.visible = true;
		giftshop_register_117.visible = false;
		giftshop_register_119.visible = false;
		// Creating animations ends here

		// giftshop_walking_trigger_png
		const giftshop_walking_trigger_png = this.physics.add.sprite(762, 489, "giftshop-triggers", "giftshop_walking_trigger.png");
		giftshop_walking_trigger_png.alpha = 0.001;
		giftshop_walking_trigger_png.alphaTopLeft = 0.001;
		giftshop_walking_trigger_png.alphaTopRight = 0.001;
		giftshop_walking_trigger_png.alphaBottomLeft = 0.001;
		giftshop_walking_trigger_png.alphaBottomRight = 0.001;
		giftshop_walking_trigger_png.body.setSize(1520, 960, false);

		// giftshop_town_trigger
		const giftshop_town_trigger = this.physics.add.sprite(1097, 254, "giftshop-triggers", "giftshop_door0004.png");
		giftshop_town_trigger.scaleX = 0.7637955002265135;
		giftshop_town_trigger.scaleY = 0.9004847400713745;
		giftshop_town_trigger.alpha = 0.001;
		giftshop_town_trigger.alphaTopLeft = 0.001;
		giftshop_town_trigger.alphaTopRight = 0.001;
		giftshop_town_trigger.alphaBottomLeft = 0.001;
		giftshop_town_trigger.alphaBottomRight = 0.001;
		giftshop_town_trigger.body.setSize(173, 224, false);

		this.collisionMap = this.createCollisionMap(this, 762, 489, "giftshop-triggers", "giftshop_walking_trigger.png");

		// Setting triggers starts here
		this.triggers.push([giftshop_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([giftshop_town_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		giftshop_changeroom_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giftshop_town_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giftshop_display_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		giftshop_register_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		giftshop_chest_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		giftshop_clothing_btn.setInteractive({ useHandCursor: true });
		giftshop_redemption_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		giftshop_changeroom_btn.on("pointerover", () => {
			giftshop_changeroom_btn_up.visible = false;
			giftshop_changeroom_btn_down_over.visible = true;
			this.audioManager.play("gift_shop_sfx_CurtainOpen");
		});

		giftshop_changeroom_btn.on("pointerout", () => {
			giftshop_changeroom_btn_up.visible = true;
			giftshop_changeroom_btn_down_over.visible = false;
			this.audioManager.play("gift_shop_sfx_CurtainClose");
		});

		giftshop_town_btn.on("pointerover", () => {
			giftshop_town_btn_up.visible = false;
			giftshop_town_btn_down_over.visible = true;
			this.audioManager.play("gift_shop_sfx_DoorOpen");
		});

		giftshop_town_btn.on("pointerout", () => {
			giftshop_town_btn_up.visible = true;
			giftshop_town_btn_down_over.visible = false;
			this.audioManager.play("gift_shop_sfx_DoorClose");
		});

		giftshop_chest_btn.on("pointerover", () => {
			giftshop_chest_btn_up.visible = false;
			giftshop_chest_btn_down_over.visible = true;
			this.audioManager.play("gift_shop_sfx_ChestOpen");
		});

		giftshop_chest_btn.on("pointerout", () => {
			giftshop_chest_btn_up.visible = true;
			giftshop_chest_btn_down_over.visible = false;
			this.audioManager.play("gift_shop_sfx_ChestClose");
		});

		giftshop_clothing_btn.on("pointerover", () => {
			giftshop_clothing_btn_up.visible = false;
			giftshop_clothing_btn_up_2.visible = false;
			giftshop_clothing_btn_up_3.visible = false;
			giftshop_clothing_btn_down_over.visible = true;
			giftshop_clothing_btn_down_over_2.visible = true;
			this.audioManager.play("gift_shop_sfx_BookOpen");
		});

		giftshop_clothing_btn.on("pointerout", () => {
			giftshop_clothing_btn_up.visible = true;
			giftshop_clothing_btn_up_2.visible = true;
			giftshop_clothing_btn_up_3.visible = true;
			giftshop_clothing_btn_down_over.visible = false;
			giftshop_clothing_btn_down_over_2.visible = false;
			this.audioManager.play("gift_shop_sfx_BookClose");
		});

		giftshop_redemption_btn.on("pointerover", () => {
			giftshop_redemption_btn_up.visible = false;
			giftshop_redemption_btn_up_2.visible = false;
			giftshop_redemption_btn_up_3.visible = false;
			giftshop_redemption_btn_up_4.visible = false;
			giftshop_redemption_btn_down_over.visible = true;
			giftshop_redemption_btn_down_over_2.visible = true;
			this.audioManager.play("gift_shop_sfx_BookOpen");
		});

		giftshop_redemption_btn.on("pointerout", () => {
			giftshop_redemption_btn_up.visible = true;
			giftshop_redemption_btn_up_2.visible = true;
			giftshop_redemption_btn_up_3.visible = true;
			giftshop_redemption_btn_up_4.visible = true;
			giftshop_redemption_btn_down_over.visible = false;
			giftshop_redemption_btn_down_over_2.visible = false;
			this.audioManager.play("gift_shop_sfx_BookClose");
		});

		giftshop_redemption_btn.on("pointerup", () => {
			// TODO: showContent("treasure_book")
		});

		giftshop_clothing_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_GIFT_SHOP);
		});

		giftshop_display_btn.on("pointerover", () => {
			giftshop_display.play("giftshop_display_animation_play");
			this.audioManager.play("gift_shop_sound_127");
		});

		giftshop_register_btn.on("pointerover", () => {
			giftshop_register.setFrame("DefineSprite_120/DefineSprite_120_0002");
			giftshop_register_105.visible = false;
			giftshop_register_117.visible = true;
			giftshop_register_117.play("giftshop_register_117_animation_play");
			this.audioManager.play("gift_shop_sound_106");
			giftshop_register_119.visible = false;
			giftshop_register_119.stop();
		});

		giftshop_register_btn.on("pointerout", () => {
			giftshop_register.setFrame("DefineSprite_120/DefineSprite_120_0003");
			giftshop_register_105.visible = false;
			giftshop_register_117.visible = false;
			giftshop_register_117.stop();
			giftshop_register_119.visible = true;
			giftshop_register_119.play("giftshop_register_119_animation_play");
			this.audioManager.play("gift_shop_sound_118");
		});
		// All interactive events end here

		this.audioManager.play(GIFT_SHOP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
