import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_CLOTHES_SHOP, SCENE_ROOM_COFFEE_SHOP, SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_DOCKS, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { TOWN_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"town_sfx_DoorCoffeeClose.mp3",
	"town_sfx_DoorCoffeeOpen.mp3",
	"town_sfx_DoorShopClose.mp3",
	"town_sfx_DoorShopOpen.mp3",
	"town_sound_269.mp3",
	"town_sound_270.mp3"
];

export class TownScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_TOWN);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "town",
			paths: ["assets/world/rooms/town/town-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "town-triggers",
			paths: ["assets/world/rooms/town/town-triggers-pack.json"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/town/" + file]
			});
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: TOWN_ROOM_MUSIC,
			paths: ["assets/world/rooms/town/town_music.mp3"]
		});
	}

	createContent() {
		// townWeatherEffects
		const townWeatherEffects = this.add.image(-1520, -160, "town", "DefineSprite_178");
		townWeatherEffects.setOrigin(0, 0);

		// townBackground199
		const townBackground199 = this.add.image(-106, 42.6, "town", "DefineSprite_199");
		townBackground199.setOrigin(0, 0);

		// townBackground181
		const townBackground181 = this.add.image(700.3656, 208.0956, "town", "DefineSprite_181");
		townBackground181.setOrigin(0, 0);
		townBackground181.scaleX = 0.8534;
		townBackground181.scaleY = 0.8611;

		// townBackground1812
		const townBackground1812 = this.add.image(989.0344, 210.5956, "town", "DefineSprite_181");
		townBackground1812.setOrigin(0, 0);
		townBackground1812.scaleX = 0.8534;
		townBackground1812.scaleY = -0.8611;
		townBackground1812.angle = 180;

		// townBackground218
		const townBackground218 = this.add.sprite(645.3, -69.1, "town", "DefineSprite_218/DefineSprite_218_0001");
		townBackground218.setOrigin(0, 0);

		// townBackground231
		const townBackground231 = this.add.sprite(550, -49.7, "town", "DefineSprite_231/DefineSprite_231_0001");
		townBackground231.setOrigin(0, 0);

		// townCoffeeDoor
		const townCoffeeDoor = this.add.sprite(374.4, 351.6, "town", "DefineSprite_235/DefineSprite_235_0001");
		townCoffeeDoor.setOrigin(0, 0);

		// townShopDoor
		const townShopDoor = this.add.sprite(1073.4, 295.3, "town", "DefineSprite_238/DefineSprite_238_0001");
		townShopDoor.setOrigin(0, 0);

		// town240
		const town240 = this.add.image(-105.4, 543.5, "town", "DefineSprite_240");
		town240.setOrigin(0, 0);

		// town242
		const town242 = this.add.image(1375.4, 379.4, "town", "DefineSprite_242");
		town242.setOrigin(0, 0);

		// town244
		const town244 = this.add.image(224.4, 480.8, "town", "DefineSprite_244");
		town244.setOrigin(0, 0);

		// town246
		const town246 = this.add.image(1142.8, 414, "town", "DefineSprite_246");
		town246.setOrigin(0, 0);

		// town248
		const town248 = this.add.image(910.7, 421.9, "town", "DefineSprite_248");
		town248.setOrigin(0, 0);

		// town250
		const town250 = this.add.image(501.8, 418.9, "town", "DefineSprite_250");
		town250.setOrigin(0, 0);

		// town252
		const town252 = this.add.image(662.1, 409.2, "town", "DefineSprite_252");
		town252.setOrigin(0, 0);

		// town254
		const town254 = this.add.image(568.4, 433.3, "town", "DefineSprite_254");
		town254.setOrigin(0, 0);

		// town256
		const town256 = this.add.image(333.6, 232.3, "town", "DefineSprite_256");
		town256.setOrigin(0, 0);

		// town259
		const town259 = this.add.sprite(666.9, 290.8, "town", "DefineSprite_259/DefineSprite_259_0001");
		town259.setOrigin(0, 0);

		// town263
		const town263 = this.add.sprite(984.4, 297.9, "town", "DefineSprite_263/DefineSprite_263_0001");
		town263.setOrigin(0, 0);

		// townDancedoor
		const townDancedoor = this.add.sprite(792.8, 213.7, "town", "DefineSprite_271/DefineSprite_271_0001");
		townDancedoor.setOrigin(0, 0);

		// townDanceawning
		const townDanceawning = this.add.sprite(769.3, 256.4, "town", "DefineSprite_286/DefineSprite_286_0001");
		townDanceawning.setOrigin(0, 0);
		townDanceawning.visible = false;

		// townDanceawning273
		const townDanceawning273 = this.add.image(769.26, 256.4081, "town", "DefineSprite_273");
		townDanceawning273.setOrigin(0, 0);
		townDanceawning273.scaleX = 0.444;
		townDanceawning273.scaleY = 0.444;

		// townDanceawning285
		const townDanceawning285 = this.add.sprite(782.3572, 289.0691, "town", "DefineSprite_285/DefineSprite_285_0001");
		townDanceawning285.setOrigin(0, 0);
		townDanceawning285.scaleX = 0.444;
		townDanceawning285.scaleY = 0.444;
		townDanceawning285.visible = false;

		// townDanceawning275
		const townDanceawning275 = this.add.image(787.7736, 292.9316, "town", "DefineSprite_275");
		townDanceawning275.setOrigin(0, 0);
		townDanceawning275.scaleX = 0.444;
		townDanceawning275.scaleY = 0.444;

		// townShopSign
		const townShopSign = this.add.sprite(1029.4, 123.6, "town", "DefineSprite_299/DefineSprite_299_0001");
		townShopSign.setOrigin(0, 0);

		// townCptimesSign
		const townCptimesSign = this.add.sprite(315.2, 151.2, "town", "DefineSprite_310/DefineSprite_310_0001");
		townCptimesSign.setOrigin(0, 0);

		// townCoffeeSign
		const townCoffeeSign = this.add.sprite(164.6, 92.1, "town", "DefineSprite_320/DefineSprite_320_0001");
		townCoffeeSign.setOrigin(0, 0);

		// townDanceSign
		const townDanceSign = this.add.sprite(661.7, 188.9, "town", "DefineSprite_328/DefineSprite_328_0001");
		townDanceSign.setOrigin(0, 0);

		// townForeground330
		const townForeground330 = this.add.image(-105.4, 757, "town", "DefineSprite_330");
		townForeground330.setOrigin(0, 0);

		// townForeground332
		const townForeground332 = this.add.image(1263.6, 738.1, "town", "DefineSprite_332");
		townForeground332.setOrigin(0, 0);

		// townInterface
		const townInterface = this.add.image(239, -81, "town", "DefineSprite_335");
		townInterface.setOrigin(0, 0);

		// townBlock
		const townBlock = this.add.image(0, 0, "town", "DefineSprite_337");
		townBlock.setOrigin(0, 0);
		townBlock.visible = false;

		// townDance
		const townDance = this.add.image(754, 380.2, "town", "DefineSprite_339");
		townDance.setOrigin(0, 0);
		townDance.scaleX = 0.6977;
		townDance.scaleY = 0.6977;
		townDance.visible = false;

		// townShop
		const townShop = this.add.image(1018.7155, 380.4388, "town", "DefineSprite_339");
		townShop.setOrigin(0, 0);
		townShop.scaleX = 0.6977;
		townShop.scaleY = 0.6977;
		townShop.angle = 15.0011;
		townShop.visible = false;

		// townCoffee
		const townCoffee = this.add.image(325.8873, 435.3331, "town", "DefineSprite_339");
		townCoffee.setOrigin(0, 0);
		townCoffee.scaleX = 0.697;
		townCoffee.scaleY = 0.697;
		townCoffee.angle = -14.0006;
		townCoffee.visible = false;

		// townForts
		const townForts = this.add.image(1318.3232, 419.2147, "town", "DefineSprite_339");
		townForts.setOrigin(0, 0);
		townForts.scaleX = 1.2188;
		townForts.scaleY = 1.2188;
		townForts.angle = 32.0001;
		townForts.visible = false;

		// townDock
		const townDock = this.add.image(-96.0827, 601.0344, "town", "DefineSprite_339");
		townDock.setOrigin(0, 0);
		townDock.scaleX = 1.2209;
		townDock.scaleY = 1.2209;
		townDock.angle = -35.0015;
		townDock.visible = false;

		// townToRoom130
		const townToRoom130 = this.add.sprite(1076.9, 253.8, "town", "DefineSprite_344/DefineSprite_344_0001");
		townToRoom130.setOrigin(0, 0);
		townToRoom130.visible = false;

		// townDockBtn
		const townDockBtn = this.add.image(-20, 150, "town", "Shape_346");
		townDockBtn.setOrigin(0, 0);
		townDockBtn.alpha = 0.001;

		// townFortsBtn
		const townFortsBtn = this.add.image(1302.7, 150, "town", "Shape_348");
		townFortsBtn.setOrigin(0, 0);
		townFortsBtn.alpha = 0.001;

		// townDanceBtn
		const townDanceBtn = this.add.image(793.2, 298, "town", "Shape_350");
		townDanceBtn.setOrigin(0, 0);
		townDanceBtn.alpha = 0.001;

		// townSeat01Btn
		const townSeat01Btn = this.add.image(505.2, 447.7, "town", "Shape_352");
		townSeat01Btn.setOrigin(0, 0);
		townSeat01Btn.alpha = 0.001;

		// townSeat02Btn
		const townSeat02Btn = this.add.image(647.7, 433.7, "town", "Shape_352");
		townSeat02Btn.setOrigin(0, 0);
		townSeat02Btn.alpha = 0.001;

		// townCoffeeBtn
		const townCoffeeBtn = this.add.image(373.7, 350.7, "town", "Shape_354");
		townCoffeeBtn.setOrigin(0, 0);
		townCoffeeBtn.alpha = 0.001;

		// townShopBtn
		const townShopBtn = this.add.image(1066.7, 303.5, "town", "Shape_356");
		townShopBtn.setOrigin(0, 0);
		townShopBtn.alpha = 0.001;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_background_218_animation",
			"phaserAnimationKey": "town_background_218_animation_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_218/DefineSprite_218_",
			"frames": Array.from({ length: 48 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_background_231_animation",
			"phaserAnimationKey": "town_background_231_animation_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_231/DefineSprite_231_",
			"frames": Array.from({ length: 170 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_259_animation",
			"phaserAnimationKey": "town_259_animation_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_259/DefineSprite_259_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_263_animation",
			"phaserAnimationKey": "town_263_animation_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_263/DefineSprite_263_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_danceawning_285_animation",
			"phaserAnimationKey": "town_danceawning_285_animation_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_285/DefineSprite_285_",
			"frames": Array.from({ length: 128 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_dancedoor_animation",
			"phaserAnimationKey": "town_dancedoor_animation_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_271/DefineSprite_271_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "town_dancedoor_animation_2",
			"phaserAnimationKey": "town_dancedoor_animation_2_play",
			"textureKey": "town",
			"framePrefix": "DefineSprite_271/DefineSprite_271_",
			"frames": [...Array.from({ length: 9 }, (_, i) => String(i + 8).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		townBackground218.play("town_background_218_animation_play");
		townBackground231.play("town_background_231_animation_play");
		town259.play("town_259_animation_play");
		town263.play("town_263_animation_play");
		townDanceawning273.visible = true;
		townDanceawning285.visible = false;
		townDanceawning275.visible = true;
		// Creating animations ends here

		// townWalkingTriggerPng
		const townWalkingTriggerPng = this.physics.add.sprite(774, 453, "town-triggers", "town_walking_trigger.png");
		townWalkingTriggerPng.alpha = 0.001;
		townWalkingTriggerPng.alphaTopLeft = 0.001;
		townWalkingTriggerPng.alphaTopRight = 0.001;
		townWalkingTriggerPng.alphaBottomLeft = 0.001;
		townWalkingTriggerPng.alphaBottomRight = 0.001;
		townWalkingTriggerPng.tintFill = true;
		townWalkingTriggerPng.tintTopLeft = 16711935;
		townWalkingTriggerPng.tintTopRight = 16711935;
		townWalkingTriggerPng.tintBottomLeft = 16711935;
		townWalkingTriggerPng.tintBottomRight = 16711935;
		townWalkingTriggerPng.body.setSize(1520, 960, false);

		// townDanceClubRoomTriggerPng
		const townDanceClubRoomTriggerPng = this.physics.add.sprite(843, 398, "town-triggers", "town_dance_club_room_trigger.png");
		townDanceClubRoomTriggerPng.alpha = 0.001;
		townDanceClubRoomTriggerPng.alphaTopLeft = 0.001;
		townDanceClubRoomTriggerPng.alphaTopRight = 0.001;
		townDanceClubRoomTriggerPng.alphaBottomLeft = 0.001;
		townDanceClubRoomTriggerPng.alphaBottomRight = 0.001;
		townDanceClubRoomTriggerPng.body.setSize(180, 90, false);

		// townCoffeeShopRoomTriggerPng
		const townCoffeeShopRoomTriggerPng = this.physics.add.sprite(424, 445, "town-triggers", "town_coffee_shop_room_trigger.png");
		townCoffeeShopRoomTriggerPng.alpha = 0.001;
		townCoffeeShopRoomTriggerPng.alphaTopLeft = 0.001;
		townCoffeeShopRoomTriggerPng.alphaTopRight = 0.001;
		townCoffeeShopRoomTriggerPng.alphaBottomLeft = 0.001;
		townCoffeeShopRoomTriggerPng.alphaBottomRight = 0.001;
		townCoffeeShopRoomTriggerPng.body.setSize(176, 98, false);

		// townClothesShopRoomTriggerPng
		const townClothesShopRoomTriggerPng = this.physics.add.sprite(1120, 414, "town-triggers", "town_clothes_shop_room_trigger.png");
		townClothesShopRoomTriggerPng.alpha = 0.001;
		townClothesShopRoomTriggerPng.alphaTopLeft = 0.001;
		townClothesShopRoomTriggerPng.alphaTopRight = 0.001;
		townClothesShopRoomTriggerPng.alphaBottomLeft = 0.001;
		townClothesShopRoomTriggerPng.alphaBottomRight = 0.001;
		townClothesShopRoomTriggerPng.body.setSize(176, 99, false);

		// townDocksRoomTriggerPng
		const townDocksRoomTriggerPng = this.physics.add.sprite(96, 517, "town-triggers", "town_docks_room_trigger.png");
		townDocksRoomTriggerPng.scaleX = 0.5877954964206972;
		townDocksRoomTriggerPng.scaleY = 0.44792742416998366;
		townDocksRoomTriggerPng.angle = 60;
		townDocksRoomTriggerPng.alpha = 0.001;
		townDocksRoomTriggerPng.alphaTopLeft = 0.001;
		townDocksRoomTriggerPng.alphaTopRight = 0.001;
		townDocksRoomTriggerPng.alphaBottomLeft = 0.001;
		townDocksRoomTriggerPng.alphaBottomRight = 0.001;
		townDocksRoomTriggerPng.body.setSize(274, 222, false);

		// townSnowFortsRoomTriggerPng
		const townSnowFortsRoomTriggerPng = this.physics.add.sprite(1441, 592, "town-triggers", "town_snow_forts_room_trigger.png");
		townSnowFortsRoomTriggerPng.scaleX = 0.7040527403599454;
		townSnowFortsRoomTriggerPng.scaleY = 0.8531550442324147;
		townSnowFortsRoomTriggerPng.alpha = 0.001;
		townSnowFortsRoomTriggerPng.alphaTopLeft = 0.001;
		townSnowFortsRoomTriggerPng.alphaTopRight = 0.001;
		townSnowFortsRoomTriggerPng.alphaBottomLeft = 0.001;
		townSnowFortsRoomTriggerPng.alphaBottomRight = 0.001;
		townSnowFortsRoomTriggerPng.body.setSize(280, 214, false);

		this.collisionMap = this.createCollisionMap(this, 774, 453, "town-triggers", "town_walking_trigger.png");

		// Setting triggers starts here
		this.triggers.push([townWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([townDanceClubRoomTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB);
		}]);

		this.triggers.push([townCoffeeShopRoomTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_COFFEE_SHOP);
		}]);

		this.triggers.push([townClothesShopRoomTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_CLOTHES_SHOP);
		}]);

		this.triggers.push([townDocksRoomTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOCKS);
		}]);

		this.triggers.push([townSnowFortsRoomTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		townDockBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		townFortsBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		townDanceBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		townSeat01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		townSeat02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		townCoffeeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		townShopBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		townCoffeeBtn.on("pointerout", () => {
			this.audioManager.play("town_sfx_DoorCoffeeClose");
			townCoffeeDoor.setFrame("DefineSprite_235/DefineSprite_235_0001");
		});

		townCoffeeBtn.on("pointerover", () => {
			this.audioManager.play("town_sfx_DoorCoffeeOpen");
			townCoffeeDoor.setFrame("DefineSprite_235/DefineSprite_235_0002");
		});

		townShopBtn.on("pointerout", () => {
			this.audioManager.play("town_sfx_DoorShopClose");
			townShopDoor.setFrame("DefineSprite_238/DefineSprite_238_0001");
		});

		townShopBtn.on("pointerover", () => {
			this.audioManager.play("town_sfx_DoorShopOpen");
			townShopDoor.setFrame("DefineSprite_238/DefineSprite_238_0002");
		});

		townDanceBtn.on("pointerover", () => {
			townDanceawning.setFrame("DefineSprite_286/DefineSprite_286_0002");
			townDanceawning273.visible = true;
			townDanceawning285.visible = true;
			townDanceawning285.play("town_danceawning_285_animation_play");
			townDanceawning275.visible = true;
			townDancedoor.play("town_dancedoor_animation_play");
			this.audioManager.play("town_sound_269");
		});

		townDanceBtn.on("pointerout", () => {
			townDanceawning.setFrame("DefineSprite_286/DefineSprite_286_0001");
			townDanceawning273.visible = true;
			townDanceawning285.visible = false;
			townDanceawning285.stop();
			townDanceawning275.visible = true;
			townDancedoor.play("town_dancedoor_animation_2_play");
			this.audioManager.play("town_sound_270");
		});
		// All interactive events end here

		this.audioManager.play(TOWN_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
