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
		// town_weather_effects
		const town_weather_effects = this.add.image(-1520, -160, "town", "DefineSprite_178");
		town_weather_effects.setOrigin(0, 0);

		// town_background_199
		const town_background_199 = this.add.image(-106, 42.6, "town", "DefineSprite_199");
		town_background_199.setOrigin(0, 0);

		// town_background_181
		const town_background_181 = this.add.image(700.3656, 208.0956, "town", "DefineSprite_181");
		town_background_181.setOrigin(0, 0);
		town_background_181.scaleX = 0.8534;
		town_background_181.scaleY = 0.8611;

		// town_background_181_2
		const town_background_181_2 = this.add.image(989.0344, 210.5956, "town", "DefineSprite_181");
		town_background_181_2.setOrigin(0, 0);
		town_background_181_2.scaleX = 0.8534;
		town_background_181_2.scaleY = -0.8611;
		town_background_181_2.angle = 180;

		// town_background_218
		const town_background_218 = this.add.sprite(645.3, -69.1, "town", "DefineSprite_218/DefineSprite_218_0001");
		town_background_218.setOrigin(0, 0);

		// town_background_231
		const town_background_231 = this.add.sprite(550, -49.7, "town", "DefineSprite_231/DefineSprite_231_0001");
		town_background_231.setOrigin(0, 0);

		// town_coffee_door
		const town_coffee_door = this.add.sprite(374.4, 351.6, "town", "DefineSprite_235/DefineSprite_235_0001");
		town_coffee_door.setOrigin(0, 0);

		// town_shop_door
		const town_shop_door = this.add.sprite(1073.4, 295.3, "town", "DefineSprite_238/DefineSprite_238_0001");
		town_shop_door.setOrigin(0, 0);

		// town_240
		const town_240 = this.add.image(-105.4, 543.5, "town", "DefineSprite_240");
		town_240.setOrigin(0, 0);

		// town_242
		const town_242 = this.add.image(1375.4, 379.4, "town", "DefineSprite_242");
		town_242.setOrigin(0, 0);

		// town_244
		const town_244 = this.add.image(224.4, 480.8, "town", "DefineSprite_244");
		town_244.setOrigin(0, 0);

		// town_246
		const town_246 = this.add.image(1142.8, 414, "town", "DefineSprite_246");
		town_246.setOrigin(0, 0);

		// town_248
		const town_248 = this.add.image(910.7, 421.9, "town", "DefineSprite_248");
		town_248.setOrigin(0, 0);

		// town_250
		const town_250 = this.add.image(501.8, 418.9, "town", "DefineSprite_250");
		town_250.setOrigin(0, 0);

		// town_252
		const town_252 = this.add.image(662.1, 409.2, "town", "DefineSprite_252");
		town_252.setOrigin(0, 0);

		// town_254
		const town_254 = this.add.image(568.4, 433.3, "town", "DefineSprite_254");
		town_254.setOrigin(0, 0);

		// town_256
		const town_256 = this.add.image(333.6, 232.3, "town", "DefineSprite_256");
		town_256.setOrigin(0, 0);

		// town_259
		const town_259 = this.add.sprite(666.9, 290.8, "town", "DefineSprite_259/DefineSprite_259_0001");
		town_259.setOrigin(0, 0);

		// town_263
		const town_263 = this.add.sprite(984.4, 297.9, "town", "DefineSprite_263/DefineSprite_263_0001");
		town_263.setOrigin(0, 0);

		// town_dancedoor
		const town_dancedoor = this.add.sprite(792.8, 213.7, "town", "DefineSprite_271/DefineSprite_271_0001");
		town_dancedoor.setOrigin(0, 0);

		// town_danceawning
		const town_danceawning = this.add.sprite(769.3, 256.4, "town", "DefineSprite_286/DefineSprite_286_0001");
		town_danceawning.setOrigin(0, 0);
		town_danceawning.visible = false;

		// town_danceawning_273
		const town_danceawning_273 = this.add.image(769.26, 256.4081, "town", "DefineSprite_273");
		town_danceawning_273.setOrigin(0, 0);
		town_danceawning_273.scaleX = 0.444;
		town_danceawning_273.scaleY = 0.444;

		// town_danceawning_285
		const town_danceawning_285 = this.add.sprite(782.3572, 289.0691, "town", "DefineSprite_285/DefineSprite_285_0001");
		town_danceawning_285.setOrigin(0, 0);
		town_danceawning_285.scaleX = 0.444;
		town_danceawning_285.scaleY = 0.444;
		town_danceawning_285.visible = false;

		// town_danceawning_275
		const town_danceawning_275 = this.add.image(787.7736, 292.9316, "town", "DefineSprite_275");
		town_danceawning_275.setOrigin(0, 0);
		town_danceawning_275.scaleX = 0.444;
		town_danceawning_275.scaleY = 0.444;

		// town_shop_sign
		const town_shop_sign = this.add.sprite(1029.4, 123.6, "town", "DefineSprite_299/DefineSprite_299_0001");
		town_shop_sign.setOrigin(0, 0);

		// town_cptimes_sign
		const town_cptimes_sign = this.add.sprite(315.2, 151.2, "town", "DefineSprite_310/DefineSprite_310_0001");
		town_cptimes_sign.setOrigin(0, 0);

		// town_coffee_sign
		const town_coffee_sign = this.add.sprite(164.6, 92.1, "town", "DefineSprite_320/DefineSprite_320_0001");
		town_coffee_sign.setOrigin(0, 0);

		// town_dance_sign
		const town_dance_sign = this.add.sprite(661.7, 188.9, "town", "DefineSprite_328/DefineSprite_328_0001");
		town_dance_sign.setOrigin(0, 0);

		// town_foreground_330
		const town_foreground_330 = this.add.image(-105.4, 757, "town", "DefineSprite_330");
		town_foreground_330.setOrigin(0, 0);

		// town_foreground_332
		const town_foreground_332 = this.add.image(1263.6, 738.1, "town", "DefineSprite_332");
		town_foreground_332.setOrigin(0, 0);

		// town_interface
		const town_interface = this.add.image(239, -81, "town", "DefineSprite_335");
		town_interface.setOrigin(0, 0);

		// town_block
		const town_block = this.add.image(0, 0, "town", "DefineSprite_337");
		town_block.setOrigin(0, 0);
		town_block.visible = false;

		// town_dance
		const town_dance = this.add.image(754, 380.2, "town", "DefineSprite_339");
		town_dance.setOrigin(0, 0);
		town_dance.scaleX = 0.6977;
		town_dance.scaleY = 0.6977;
		town_dance.visible = false;

		// town_shop
		const town_shop = this.add.image(1018.7155, 380.4388, "town", "DefineSprite_339");
		town_shop.setOrigin(0, 0);
		town_shop.scaleX = 0.6977;
		town_shop.scaleY = 0.6977;
		town_shop.angle = 15.0011;
		town_shop.visible = false;

		// town_coffee
		const town_coffee = this.add.image(325.8873, 435.3331, "town", "DefineSprite_339");
		town_coffee.setOrigin(0, 0);
		town_coffee.scaleX = 0.697;
		town_coffee.scaleY = 0.697;
		town_coffee.angle = -14.0006;
		town_coffee.visible = false;

		// town_forts
		const town_forts = this.add.image(1318.3232, 419.2147, "town", "DefineSprite_339");
		town_forts.setOrigin(0, 0);
		town_forts.scaleX = 1.2188;
		town_forts.scaleY = 1.2188;
		town_forts.angle = 32.0001;
		town_forts.visible = false;

		// town_dock
		const town_dock = this.add.image(-96.0827, 601.0344, "town", "DefineSprite_339");
		town_dock.setOrigin(0, 0);
		town_dock.scaleX = 1.2209;
		town_dock.scaleY = 1.2209;
		town_dock.angle = -35.0015;
		town_dock.visible = false;

		// town_to_room_130
		const town_to_room_130 = this.add.sprite(1076.9, 253.8, "town", "DefineSprite_344/DefineSprite_344_0001");
		town_to_room_130.setOrigin(0, 0);
		town_to_room_130.visible = false;

		// town_dock_btn
		const town_dock_btn = this.add.image(-20, 150, "town", "Shape_346");
		town_dock_btn.setOrigin(0, 0);
		town_dock_btn.alpha = 0.001;

		// town_forts_btn
		const town_forts_btn = this.add.image(1302.7, 150, "town", "Shape_348");
		town_forts_btn.setOrigin(0, 0);
		town_forts_btn.alpha = 0.001;

		// town_dance_btn
		const town_dance_btn = this.add.image(793.2, 298, "town", "Shape_350");
		town_dance_btn.setOrigin(0, 0);
		town_dance_btn.alpha = 0.001;

		// town_seat01_btn
		const town_seat01_btn = this.add.image(505.2, 447.7, "town", "Shape_352");
		town_seat01_btn.setOrigin(0, 0);
		town_seat01_btn.alpha = 0.001;

		// town_seat02_btn
		const town_seat02_btn = this.add.image(647.7, 433.7, "town", "Shape_352");
		town_seat02_btn.setOrigin(0, 0);
		town_seat02_btn.alpha = 0.001;

		// town_coffee_btn
		const town_coffee_btn = this.add.image(373.7, 350.7, "town", "Shape_354");
		town_coffee_btn.setOrigin(0, 0);
		town_coffee_btn.alpha = 0.001;

		// town_shop_btn
		const town_shop_btn = this.add.image(1066.7, 303.5, "town", "Shape_356");
		town_shop_btn.setOrigin(0, 0);
		town_shop_btn.alpha = 0.001;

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

		town_background_218.play("town_background_218_animation_play");
		town_background_231.play("town_background_231_animation_play");
		town_259.play("town_259_animation_play");
		town_263.play("town_263_animation_play");
		town_danceawning_273.visible = true;
		town_danceawning_285.visible = false;
		town_danceawning_275.visible = true;
		// Creating animations ends here

		// town_walking_trigger_png
		const town_walking_trigger_png = this.physics.add.sprite(774, 453, "town-triggers", "town_walking_trigger.png");
		town_walking_trigger_png.alpha = 0.001;
		town_walking_trigger_png.alphaTopLeft = 0.001;
		town_walking_trigger_png.alphaTopRight = 0.001;
		town_walking_trigger_png.alphaBottomLeft = 0.001;
		town_walking_trigger_png.alphaBottomRight = 0.001;
		town_walking_trigger_png.tintFill = true;
		town_walking_trigger_png.tintTopLeft = 16711935;
		town_walking_trigger_png.tintTopRight = 16711935;
		town_walking_trigger_png.tintBottomLeft = 16711935;
		town_walking_trigger_png.tintBottomRight = 16711935;
		town_walking_trigger_png.body.setSize(1520, 960, false);

		// town_dance_club_room_trigger_png
		const town_dance_club_room_trigger_png = this.physics.add.sprite(843, 398, "town-triggers", "town_dance_club_room_trigger.png");
		town_dance_club_room_trigger_png.alpha = 0.001;
		town_dance_club_room_trigger_png.alphaTopLeft = 0.001;
		town_dance_club_room_trigger_png.alphaTopRight = 0.001;
		town_dance_club_room_trigger_png.alphaBottomLeft = 0.001;
		town_dance_club_room_trigger_png.alphaBottomRight = 0.001;
		town_dance_club_room_trigger_png.body.setSize(180, 90, false);

		// town_coffee_shop_room_trigger_png
		const town_coffee_shop_room_trigger_png = this.physics.add.sprite(424, 445, "town-triggers", "town_coffee_shop_room_trigger.png");
		town_coffee_shop_room_trigger_png.alpha = 0.001;
		town_coffee_shop_room_trigger_png.alphaTopLeft = 0.001;
		town_coffee_shop_room_trigger_png.alphaTopRight = 0.001;
		town_coffee_shop_room_trigger_png.alphaBottomLeft = 0.001;
		town_coffee_shop_room_trigger_png.alphaBottomRight = 0.001;
		town_coffee_shop_room_trigger_png.body.setSize(176, 98, false);

		// town_clothes_shop_room_trigger_png
		const town_clothes_shop_room_trigger_png = this.physics.add.sprite(1120, 414, "town-triggers", "town_clothes_shop_room_trigger.png");
		town_clothes_shop_room_trigger_png.alpha = 0.001;
		town_clothes_shop_room_trigger_png.alphaTopLeft = 0.001;
		town_clothes_shop_room_trigger_png.alphaTopRight = 0.001;
		town_clothes_shop_room_trigger_png.alphaBottomLeft = 0.001;
		town_clothes_shop_room_trigger_png.alphaBottomRight = 0.001;
		town_clothes_shop_room_trigger_png.body.setSize(176, 99, false);

		// town_docks_room_trigger_png
		const town_docks_room_trigger_png = this.physics.add.sprite(96, 517, "town-triggers", "town_docks_room_trigger.png");
		town_docks_room_trigger_png.scaleX = 0.5877954964206972;
		town_docks_room_trigger_png.scaleY = 0.44792742416998366;
		town_docks_room_trigger_png.angle = 60;
		town_docks_room_trigger_png.alpha = 0.001;
		town_docks_room_trigger_png.alphaTopLeft = 0.001;
		town_docks_room_trigger_png.alphaTopRight = 0.001;
		town_docks_room_trigger_png.alphaBottomLeft = 0.001;
		town_docks_room_trigger_png.alphaBottomRight = 0.001;
		town_docks_room_trigger_png.body.setSize(274, 222, false);

		// town_snow_forts_room_trigger_png
		const town_snow_forts_room_trigger_png = this.physics.add.sprite(1441, 592, "town-triggers", "town_snow_forts_room_trigger.png");
		town_snow_forts_room_trigger_png.scaleX = 0.7040527403599454;
		town_snow_forts_room_trigger_png.scaleY = 0.8531550442324147;
		town_snow_forts_room_trigger_png.alpha = 0.001;
		town_snow_forts_room_trigger_png.alphaTopLeft = 0.001;
		town_snow_forts_room_trigger_png.alphaTopRight = 0.001;
		town_snow_forts_room_trigger_png.alphaBottomLeft = 0.001;
		town_snow_forts_room_trigger_png.alphaBottomRight = 0.001;
		town_snow_forts_room_trigger_png.body.setSize(280, 214, false);

		this.collisionMap = this.createCollisionMap(this, 774, 453, "town-triggers", "town_walking_trigger.png");

		// Setting triggers starts here
		this.triggers.push([town_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([town_dance_club_room_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB);
		}]);

		this.triggers.push([town_coffee_shop_room_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_COFFEE_SHOP);
		}]);

		this.triggers.push([town_clothes_shop_room_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_CLOTHES_SHOP);
		}]);

		this.triggers.push([town_docks_room_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOCKS);
		}]);

		this.triggers.push([town_snow_forts_room_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		town_dock_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		town_forts_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		town_dance_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		town_seat01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		town_seat02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		town_coffee_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		town_shop_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		town_coffee_btn.on("pointerout", () => {
			this.audioManager.play("town_sfx_DoorCoffeeClose");
			town_coffee_door.setFrame("DefineSprite_235/DefineSprite_235_0001");
		});

		town_coffee_btn.on("pointerover", () => {
			this.audioManager.play("town_sfx_DoorCoffeeOpen");
			town_coffee_door.setFrame("DefineSprite_235/DefineSprite_235_0002");
		});

		town_shop_btn.on("pointerout", () => {
			this.audioManager.play("town_sfx_DoorShopClose");
			town_shop_door.setFrame("DefineSprite_238/DefineSprite_238_0001");
		});

		town_shop_btn.on("pointerover", () => {
			this.audioManager.play("town_sfx_DoorShopOpen");
			town_shop_door.setFrame("DefineSprite_238/DefineSprite_238_0002");
		});

		town_dance_btn.on("pointerover", () => {
			town_danceawning.setFrame("DefineSprite_286/DefineSprite_286_0002");
			town_danceawning_273.visible = true;
			town_danceawning_285.visible = true;
			town_danceawning_285.play("town_danceawning_285_animation_play");
			town_danceawning_275.visible = true;
			town_dancedoor.play("town_dancedoor_animation_play");
			this.audioManager.play("town_sound_269");
		});

		town_dance_btn.on("pointerout", () => {
			town_danceawning.setFrame("DefineSprite_286/DefineSprite_286_0001");
			town_danceawning_273.visible = true;
			town_danceawning_285.visible = false;
			town_danceawning_285.stop();
			town_danceawning_275.visible = true;
			town_dancedoor.play("town_dancedoor_animation_2_play");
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
