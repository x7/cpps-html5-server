import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BERRY_MALL, SCENE_ROOM_CAVE, SCENE_ROOM_FOREST, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PIZZA_PARLOR, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_PARK, SCENE_ROOM_SNOW_FORTS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PLAZA_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"plaza_sfx_HotelDoorClose.mp3",
	"plaza_sfx_HotelDoorOpen.mp3",
	"plaza_sfx_PetDoorClose.mp3",
	"plaza_sfx_PetDoorOpen.mp3",
	"plaza_sfx_PizzaDoorClose.mp3",
	"plaza_sfx_PizzaDoorOpen.mp3",
	"plaza_sfx_StageDoorClose.mp3",
	"plaza_sfx_StageDoorOpen.mp3",
	"plaza_sound_225.mp3",
	"plaza_sound_304.mp3",
	"plaza_sound_307.mp3"
];

export class PlazaScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PLAZA);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "plaza",
			paths: ["assets/world/rooms/plaza/plaza-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "plaza_walking_trigger",
			paths: ["assets/world/rooms/plaza/plaza_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/plaza/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PLAZA_ROOM_MUSIC,
			"paths": ["assets/world/rooms/plaza/plaza_room_music.mp3"]
		});
	}

	createContent() {
		// plaza_background
		const plaza_background = this.add.image(-212, -99.531, "plaza", "plaza_background_idle_0001");
		plaza_background.setOrigin(0, 0);

		// plaza_background_2
		const plaza_background_2 = this.add.sprite(-377.4, 211, "plaza", "plaza_background_2_idle_0001");
		plaza_background_2.setOrigin(0, 0);

		// plaza_cannon_btn
		const plaza_cannon_btn = this.add.image(270.0002, 380.0009, "plaza", "Shape_255");
		plaza_cannon_btn.setOrigin(0, 0);
		plaza_cannon_btn.scaleX = 0.3846;
		plaza_cannon_btn.scaleY = 0.1956;
		plaza_cannon_btn.alpha = 0.001;

		// plaza_pizza_door
		const plaza_pizza_door = this.add.sprite(1180.1, 345.6, "plaza", "DefineSprite_260/DefineSprite_260_0001");
		plaza_pizza_door.setOrigin(0, 0);

		// plaza_267
		const plaza_267 = this.add.image(753.4, 131.9, "plaza", "DefineSprite_267");
		plaza_267.setOrigin(0, 0);

		// plaza_283
		const plaza_283 = this.add.sprite(771.8, 47.4, "plaza", "DefineSprite_283/DefineSprite_283_0001");
		plaza_283.setOrigin(0, 0);

		// plaza_285
		const plaza_285 = this.add.image(762.3, 48.5, "plaza", "DefineSprite_285");
		plaza_285.setOrigin(0, 0);

		// plaza_286
		const plaza_286 = this.add.sprite(1096.8, 48.4, "plaza", "DefineSprite_286/DefineSprite_286_0001");
		plaza_286.setOrigin(0, 0);

		// plaza_288
		const plaza_288 = this.add.image(1091.1, 47.4, "plaza", "DefineSprite_288");
		plaza_288.setOrigin(0, 0);

		// plaza_mall_door
		const plaza_mall_door = this.add.sprite(877, 343.4, "plaza", "DefineSprite_291/DefineSprite_291_0001");
		plaza_mall_door.setOrigin(0, 0);

		// plaza_hotel_door
		const plaza_hotel_door = this.add.sprite(613.9, 350.9, "plaza", "DefineSprite_296/DefineSprite_296_0001");
		plaza_hotel_door.setOrigin(0, 0);

		// plaza_pet_door
		const plaza_pet_door = this.add.sprite(330.7, 363.2, "plaza", "DefineSprite_299/DefineSprite_299_0001");
		plaza_pet_door.setOrigin(0, 0);

		// plaza_manhole
		const plaza_manhole = this.add.sprite(469, 420.7, "plaza", "DefineSprite_308/DefineSprite_308_0001");
		plaza_manhole.setOrigin(0, 0);

		// plaza_manhole_btn
		const plaza_manhole_btn = this.add.image(473.4, 522.4, "plaza", "Shape_302");
		plaza_manhole_btn.setOrigin(0, 0);
		plaza_manhole_btn.alpha = 0.001;

		// plaza_310
		const plaza_310 = this.add.image(1465.4, 554.1, "plaza", "DefineSprite_310");
		plaza_310.setOrigin(0, 0);

		// plaza_foreground_312
		const plaza_foreground_312 = this.add.image(-118.1, 629.3, "plaza", "DefineSprite_312");
		plaza_foreground_312.setOrigin(0, 0);

		// plaza_foreground_314
		const plaza_foreground_314 = this.add.image(1231.6, 697.8, "plaza", "DefineSprite_314");
		plaza_foreground_314.setOrigin(0, 0);

		// plaza_cannonpuffle
		const plaza_cannonpuffle = this.add.image(292.9394, -121.731, "plaza", "plaza_cannonpuffle_idle_0001");
		plaza_cannonpuffle.setOrigin(0, 0);
		plaza_cannonpuffle.scaleX = 0.444;
		plaza_cannonpuffle.scaleY = 0.444;

		// plaza_cannonpuffle_2
		const plaza_cannonpuffle_2 = this.add.sprite(-277.1642, 411.9124, "plaza", "plaza_cannonpuffle_2_idle_0001");
		plaza_cannonpuffle_2.setOrigin(0, 0);
		plaza_cannonpuffle_2.scaleX = 0.444;
		plaza_cannonpuffle_2.scaleY = 0.444;

		// plaza_mall_sign
		const plaza_mall_sign = this.add.sprite(704.3, -12.7, "plaza", "DefineSprite_346/DefineSprite_346_0001");
		plaza_mall_sign.setOrigin(0, 0);

		// plaza_pizza_sign
		const plaza_pizza_sign = this.add.sprite(1155.4, 240.8, "plaza", "DefineSprite_359/DefineSprite_359_0001");
		plaza_pizza_sign.setOrigin(0, 0);

		// plaza_pet_sign
		const plaza_pet_sign = this.add.sprite(225.7, 248, "plaza", "DefineSprite_372/DefineSprite_372_0001");
		plaza_pet_sign.setOrigin(0, 0);

		// plaza_hotel_sign
		const plaza_hotel_sign = this.add.sprite(514.8, 21.8, "plaza", "DefineSprite_393/DefineSprite_393_0001");
		plaza_hotel_sign.setOrigin(0, 0);

		// plaza_interface
		const plaza_interface = this.add.image(239, -81, "plaza", "DefineSprite_395");
		plaza_interface.setOrigin(0, 0);

		// plaza_park_btn
		const plaza_park_btn = this.add.image(103.9997, 250.0003, "plaza", "Shape_255");
		plaza_park_btn.setOrigin(0, 0);
		plaza_park_btn.scaleX = 1.3539;
		plaza_park_btn.scaleY = 0.5652;
		plaza_park_btn.alpha = 0.001;

		// plaza_forts_btn
		const plaza_forts_btn = this.add.image(-26, 250, "plaza", "Shape_255");
		plaza_forts_btn.setOrigin(0, 0);
		plaza_forts_btn.alpha = 0.001;

		// plaza_forest_btn
		const plaza_forest_btn = this.add.image(1306, 224, "plaza", "Shape_398");
		plaza_forest_btn.setOrigin(0, 0);
		plaza_forest_btn.alpha = 0.001;

		// plaza_nav_pet
		const plaza_nav_pet = this.add.image(330.6, 361.5, "plaza", "Shape_400");
		plaza_nav_pet.setOrigin(0, 0);
		plaza_nav_pet.alpha = 0.001;

		// plaza_nav_hotel
		const plaza_nav_hotel = this.add.image(596.8, 350.5, "plaza", "Shape_402");
		plaza_nav_hotel.setOrigin(0, 0);
		plaza_nav_hotel.alpha = 0.001;

		// plaza_nav_mall
		const plaza_nav_mall = this.add.image(870.5, 343.8, "plaza", "Shape_404");
		plaza_nav_mall.setOrigin(0, 0);
		plaza_nav_mall.alpha = 0.001;

		// plaza_nav_pizza
		const plaza_nav_pizza = this.add.image(1176.6, 349.6, "plaza", "Shape_406");
		plaza_nav_pizza.setOrigin(0, 0);
		plaza_nav_pizza.alpha = 0.001;

		// plaza_pet
		const plaza_pet = this.add.image(332, 450, "plaza", "DefineSprite_409");
		plaza_pet.setOrigin(0, 0);
		plaza_pet.visible = false;

		// plaza_hotel
		const plaza_hotel = this.add.image(596, 450, "plaza", "DefineSprite_411");
		plaza_hotel.setOrigin(0, 0);
		plaza_hotel.visible = false;

		// plaza_mall
		const plaza_mall = this.add.image(852, 450, "plaza", "DefineSprite_412");
		plaza_mall.setOrigin(0, 0);
		plaza_mall.visible = false;

		// plaza_pizza
		const plaza_pizza = this.add.image(1184, 462, "plaza", "DefineSprite_413");
		plaza_pizza.setOrigin(0, 0);
		plaza_pizza.visible = false;

		// plaza_forts
		const plaza_forts = this.add.image(-34, 470, "plaza", "DefineSprite_415");
		plaza_forts.setOrigin(0, 0);
		plaza_forts.visible = false;

		// plaza_park
		const plaza_park = this.add.image(26, 470, "plaza", "DefineSprite_417");
		plaza_park.setOrigin(0, 0);
		plaza_park.visible = false;

		// plaza_forest
		const plaza_forest = this.add.image(1380, 460, "plaza", "DefineSprite_419");
		plaza_forest.setOrigin(0, 0);
		plaza_forest.visible = false;

		// plaza_cave
		const plaza_cave = this.add.image(470.1, 518, "plaza", "DefineSprite_421");
		plaza_cave.setOrigin(0, 0);
		plaza_cave.visible = false;

		// plaza_block
		const plaza_block = this.add.image(0, 0, "plaza", "DefineSprite_425");
		plaza_block.setOrigin(0, 0);
		plaza_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_background_2_idle",
			"phaserAnimationKey": "plaza_background_2_idle_play",
			"textureKey": "plaza",
			"framePrefix": "plaza_background_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_background_2_cannon_btn_over",
			"phaserAnimationKey": "plaza_background_2_cannon_btn_over_play",
			"textureKey": "plaza",
			"framePrefix": "plaza_background_2_cannon_btn_over_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_background_2_park_btn_over",
			"phaserAnimationKey": "plaza_background_2_park_btn_over_play",
			"textureKey": "plaza",
			"framePrefix": "plaza_background_2_park_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_283_animation",
			"phaserAnimationKey": "plaza_283_animation_play",
			"textureKey": "plaza",
			"framePrefix": "DefineSprite_283/DefineSprite_283_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_286_animation",
			"phaserAnimationKey": "plaza_286_animation_play",
			"textureKey": "plaza",
			"framePrefix": "DefineSprite_286/DefineSprite_286_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_cannonpuffle_2_idle",
			"phaserAnimationKey": "plaza_cannonpuffle_2_idle_play",
			"textureKey": "plaza",
			"framePrefix": "plaza_cannonpuffle_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_cannonpuffle_2_cannon_btn_over",
			"phaserAnimationKey": "plaza_cannonpuffle_2_cannon_btn_over_play",
			"textureKey": "plaza",
			"framePrefix": "plaza_cannonpuffle_2_cannon_btn_over_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_manhole_animation",
			"phaserAnimationKey": "plaza_manhole_animation_play",
			"textureKey": "plaza",
			"framePrefix": "DefineSprite_308/DefineSprite_308_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 11).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "plaza_manhole_animation_2",
			"phaserAnimationKey": "plaza_manhole_animation_2_play",
			"textureKey": "plaza",
			"framePrefix": "DefineSprite_308/DefineSprite_308_",
			"frames": [...Array.from({ length: 10 }, (_, i) => String(i + 21).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		plaza_283.play("plaza_283_animation_play");
		plaza_286.play("plaza_286_animation_play");
		// Creating animations ends here

		// plaza_walking_trigger
		const plaza_walking_trigger = this.physics.add.sprite(761, 477, "plaza_walking_trigger");
		plaza_walking_trigger.alpha = 0.001;
		plaza_walking_trigger.alphaTopLeft = 0.001;
		plaza_walking_trigger.alphaTopRight = 0.001;
		plaza_walking_trigger.alphaBottomLeft = 0.001;
		plaza_walking_trigger.alphaBottomRight = 0.001;
		plaza_walking_trigger.body.setSize(1520, 960, false);

		// plaza_forest_trigger
		const plaza_forest_trigger = this.add.rectangle(1462, 488, 128, 128);
		plaza_forest_trigger.scaleX = 1.0433581787463355;
		plaza_forest_trigger.scaleY = 0.8212288028500787;
		plaza_forest_trigger.alpha = 0.001;
		plaza_forest_trigger.isFilled = true;
		this.physics.add.existing(plaza_forest_trigger);

		// plaza_cave_trigger
		const plaza_cave_trigger = this.add.ellipse(525, 539, 128, 128);
		plaza_cave_trigger.scaleX = 0.8472926321252788;
		plaza_cave_trigger.scaleY = 0.43272954499508154;
		plaza_cave_trigger.alpha = 0.001;
		plaza_cave_trigger.isFilled = true;
		this.physics.add.existing(plaza_cave_trigger);

		// plaza_snow_forts_trigger
		const plaza_snow_forts_trigger = this.add.rectangle(19, 497, 128, 128);
		plaza_snow_forts_trigger.scaleX = 0.7032064376954231;
		plaza_snow_forts_trigger.scaleY = 0.4447027427521548;
		plaza_snow_forts_trigger.alpha = 0.001;
		plaza_snow_forts_trigger.isFilled = true;
		this.physics.add.existing(plaza_snow_forts_trigger);

		// plaza_puffle_park_trigger
		const plaza_puffle_park_trigger = this.add.rectangle(169, 466, 128, 128);
		plaza_puffle_park_trigger.scaleX = 0.7904877069093351;
		plaza_puffle_park_trigger.scaleY = 0.4447027427521548;
		plaza_puffle_park_trigger.alpha = 0.001;
		plaza_puffle_park_trigger.isFilled = true;
		this.physics.add.existing(plaza_puffle_park_trigger);

		// plaza_pet_shop_trigger
		const plaza_pet_shop_trigger = this.add.rectangle(419, 448, 128, 128);
		plaza_pet_shop_trigger.scaleX = 1.0261702330798397;
		plaza_pet_shop_trigger.scaleY = 0.4447027427521548;
		plaza_pet_shop_trigger.alpha = 0.001;
		plaza_pet_shop_trigger.isFilled = true;
		this.physics.add.existing(plaza_pet_shop_trigger);

		// plaza_pizza_parlor_trigger
		const plaza_pizza_parlor_trigger = this.add.rectangle(1218, 451, 128, 128);
		plaza_pizza_parlor_trigger.scaleX = 0.7453273631214405;
		plaza_pizza_parlor_trigger.scaleY = 0.4447027427521548;
		plaza_pizza_parlor_trigger.alpha = 0.001;
		plaza_pizza_parlor_trigger.isFilled = true;
		this.physics.add.existing(plaza_pizza_parlor_trigger);

		// plaza_berry_mall_trigger
		const plaza_berry_mall_trigger = this.add.rectangle(923, 440, 128, 128);
		plaza_berry_mall_trigger.scaleX = 0.7453273631214405;
		plaza_berry_mall_trigger.scaleY = 0.4447027427521548;
		plaza_berry_mall_trigger.alpha = 0.001;
		plaza_berry_mall_trigger.isFilled = true;
		this.physics.add.existing(plaza_berry_mall_trigger);

		// plaza_puffle_hotel_trigger
		const plaza_puffle_hotel_trigger = this.add.rectangle(661, 439, 128, 128);
		plaza_puffle_hotel_trigger.scaleX = 0.6418773503319696;
		plaza_puffle_hotel_trigger.scaleY = 0.4447027427521548;
		plaza_puffle_hotel_trigger.alpha = 0.001;
		plaza_puffle_hotel_trigger.isFilled = true;
		this.physics.add.existing(plaza_puffle_hotel_trigger);

		this.collisionMap = this.createCollisionMap(this, 761, 477, "plaza_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([plaza_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([plaza_forest_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST);
		}]);

		this.triggers.push([plaza_cave_trigger, () => {
			if(!this.canGoUnderground) {
				return;
			}

			onJoinRoomTrigger(SCENE_ROOM_CAVE);
		}]);

		this.triggers.push([plaza_snow_forts_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS);
		}]);

		this.triggers.push([plaza_puffle_park_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_PARK);
		}]);
		this.triggers.push([plaza_pet_shop_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP);
		}]);

		this.triggers.push([plaza_pizza_parlor_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIZZA_PARLOR);
		}]);

		this.triggers.push([plaza_berry_mall_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BERRY_MALL);
		}]);

		this.triggers.push([plaza_puffle_hotel_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		plaza_cannon_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		plaza_manhole_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plaza_park_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plaza_forts_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		plaza_forest_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		plaza_nav_pet.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plaza_nav_hotel.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plaza_nav_mall.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plaza_nav_pizza.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		plaza_nav_pet.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_PetDoorClose");
			plaza_pet_door.setFrame("DefineSprite_299/DefineSprite_299_0001");
		});

		plaza_nav_pet.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_PetDoorOpen");
			plaza_pet_door.setFrame("DefineSprite_299/DefineSprite_299_0002");
		});

		plaza_nav_hotel.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_HotelDoorClose");
			plaza_hotel_door.setFrame("DefineSprite_296/DefineSprite_296_0001");
		});

		plaza_nav_hotel.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_HotelDoorOpen");
			plaza_hotel_door.setFrame("DefineSprite_296/DefineSprite_296_0002");
		});

		plaza_nav_mall.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_StageDoorClose");
			plaza_mall_door.setFrame("DefineSprite_291/DefineSprite_291_0001");
		});

		plaza_nav_mall.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_StageDoorOpen");
			plaza_mall_door.setFrame("DefineSprite_291/DefineSprite_291_0002");
		});

		plaza_nav_pizza.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_PizzaDoorClose");
			plaza_pizza_door.setFrame("DefineSprite_260/DefineSprite_260_0001");
		});

		plaza_nav_pizza.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_PizzaDoorOpen");
			plaza_pizza_door.setFrame("DefineSprite_260/DefineSprite_260_0002");
		});

		plaza_cannon_btn.on("pointerover", () => {
			plaza_background_2.chain();
			plaza_background_2.play("plaza_background_2_cannon_btn_over_play");
			plaza_background_2.chain({ key: "plaza_background_2_idle_play", startFrame: 0 });
			plaza_cannonpuffle_2.chain();
			plaza_cannonpuffle_2.play("plaza_cannonpuffle_2_cannon_btn_over_play");
			plaza_cannonpuffle_2.chain({ key: "plaza_cannonpuffle_2_idle_play", startFrame: 0 });
		});

		plaza_park_btn.on("pointerover", () => {
			plaza_background_2.chain();
			plaza_background_2.play("plaza_background_2_park_btn_over_play");
		});

		plaza_park_btn.on("pointerout", () => {
			plaza_background_2.chain();
			plaza_background_2.play({ key: "plaza_background_2_idle_play", startFrame: 0 });
		});

		plaza_manhole_btn.on("pointerover", () => {
			plaza_manhole.play("plaza_manhole_animation_play");
			this.audioManager.play("plaza_sound_304");
		});

		plaza_manhole_btn.on("pointerout", () => {
			plaza_manhole.play("plaza_manhole_animation_2_play");
			this.audioManager.play("plaza_sound_307");
		});
		// All interactive events end here

		this.audioManager.play(PLAZA_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
