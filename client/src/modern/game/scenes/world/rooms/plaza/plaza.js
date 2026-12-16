import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_BERRY_MALL, SCENE_ROOM_CAVE, SCENE_ROOM_FOREST, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PIZZA_PARLOR, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_PARK, SCENE_ROOM_SNOW_FORTS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PLAZA_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "plaza",
			paths: ["assets/world/rooms/plaza/plaza.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "plaza-hit-triggers",
			paths: ["assets/world/rooms/plaza/plaza-hit-triggers.json"]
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
		// plazaBackground
		const plazaBackground = this.add.image(-212, -99.531, "plaza", "plaza_background_idle_0001");
		plazaBackground.setOrigin(0, 0);

		// plazaBackground2
		const plazaBackground2 = this.add.sprite(-377.4, 211, "plaza", "plaza_background_2_idle_0001");
		plazaBackground2.setOrigin(0, 0);

		// plazaCannonBtn
		const plazaCannonBtn = this.add.image(270.0002, 380.0009, "plaza", "Shape_255");
		plazaCannonBtn.setOrigin(0, 0);
		plazaCannonBtn.scaleX = 0.3846;
		plazaCannonBtn.scaleY = 0.1956;
		plazaCannonBtn.alpha = 0.001;

		// plazaPizzaDoor
		const plazaPizzaDoor = this.add.sprite(1180.1, 345.6, "plaza", "DefineSprite_260/DefineSprite_260_0001");
		plazaPizzaDoor.setOrigin(0, 0);
		plazaPizzaDoor.setDepth(59598);

		// plaza267
		const plaza267 = this.add.image(753.4, 131.9, "plaza", "DefineSprite_267");
		plaza267.setOrigin(0, 0);
		plaza267.setDepth(57377);

		// plaza283
		const plaza283 = this.add.sprite(771.8, 47.4, "plaza", "DefineSprite_283/DefineSprite_283_0001");
		plaza283.setOrigin(0, 0);
		plaza283.setDepth(5387);

		// plaza285
		const plaza285 = this.add.image(762.3, 48.5, "plaza", "DefineSprite_285");
		plaza285.setOrigin(0, 0);
		plaza285.setDepth(14381);

		// plaza286
		const plaza286 = this.add.sprite(1096.8, 48.4, "plaza", "DefineSprite_286/DefineSprite_286_0001");
		plaza286.setOrigin(0, 0);
		plaza286.setDepth(6549);

		// plaza288
		const plaza288 = this.add.image(1091.1, 47.4, "plaza", "DefineSprite_288");
		plaza288.setOrigin(0, 0);
		plaza288.setDepth(14546);

		// plazaMallDoor
		const plazaMallDoor = this.add.sprite(877, 343.4, "plaza", "DefineSprite_291/DefineSprite_291_0001");
		plazaMallDoor.setOrigin(0, 0);
		plazaMallDoor.setDepth(52439);

		// plazaHotelDoor
		const plazaHotelDoor = this.add.sprite(613.9, 350.9, "plaza", "DefineSprite_296/DefineSprite_296_0001");
		plazaHotelDoor.setOrigin(0, 0);
		plazaHotelDoor.setDepth(110340);

		// plazaPetDoor
		const plazaPetDoor = this.add.sprite(330.7, 363.2, "plaza", "DefineSprite_299/DefineSprite_299_0001");
		plazaPetDoor.setOrigin(0, 0);
		plazaPetDoor.setDepth(36004);

		// plazaManhole
		const plazaManhole = this.add.sprite(469, 420.7, "plaza", "DefineSprite_308/DefineSprite_308_0001");
		plazaManhole.setOrigin(0, 0);
		plazaManhole.setDepth(260263);

		// plazaManholeBtn
		const plazaManholeBtn = this.add.image(473.4, 522.4, "plaza", "Shape_302");
		plazaManholeBtn.setOrigin(0, 0);
		plazaManholeBtn.alpha = 0.001;
		plazaManholeBtn.setDepth(260263);

		// plaza310
		const plaza310 = this.add.image(1465.4, 554.1, "plaza", "DefineSprite_310");
		plaza310.setOrigin(0, 0);
		plaza310.setDepth(353727);

		// plazaForeground312
		const plazaForeground312 = this.add.image(-118.1, 629.3, "plaza", "DefineSprite_312");
		plazaForeground312.setOrigin(0, 0);
		plazaForeground312.setDepth(900001);

		// plazaForeground314
		const plazaForeground314 = this.add.image(1231.6, 697.8, "plaza", "DefineSprite_314");
		plazaForeground314.setOrigin(0, 0);
		plazaForeground314.setDepth(900001);

		// plazaCannonpuffle
		const plazaCannonpuffle = this.add.image(292.9394, -121.731, "plaza", "plaza_cannonpuffle_idle_0001");
		plazaCannonpuffle.setOrigin(0, 0);
		plazaCannonpuffle.scaleX = 0.444;
		plazaCannonpuffle.scaleY = 0.444;
		plazaCannonpuffle.setDepth(900001);

		// plazaCannonpuffle2
		const plazaCannonpuffle2 = this.add.sprite(-277.1642, 411.9124, "plaza", "plaza_cannonpuffle_2_idle_0001");
		plazaCannonpuffle2.setOrigin(0, 0);
		plazaCannonpuffle2.scaleX = 0.444;
		plazaCannonpuffle2.scaleY = 0.444;
		plazaCannonpuffle2.setDepth(900001);

		// plazaMallSign
		const plazaMallSign = this.add.sprite(704.3, -12.7, "plaza", "DefineSprite_346/DefineSprite_346_0001");
		plazaMallSign.setOrigin(0, 0);
		plazaMallSign.setDepth(63470);

		// plazaPizzaSign
		const plazaPizzaSign = this.add.sprite(1155.4, 240.8, "plaza", "DefineSprite_359/DefineSprite_359_0001");
		plazaPizzaSign.setOrigin(0, 0);

		// plazaPetSign
		const plazaPetSign = this.add.sprite(225.7, 248, "plaza", "DefineSprite_372/DefineSprite_372_0001");
		plazaPetSign.setOrigin(0, 0);
		plazaPetSign.setDepth(5000);

		// plazaHotelSign
		const plazaHotelSign = this.add.sprite(514.8, 21.8, "plaza", "DefineSprite_393/DefineSprite_393_0001");
		plazaHotelSign.setOrigin(0, 0);
		plazaHotelSign.setDepth(5001);

		// plazaInterface
		const plazaInterface = this.add.image(239, -81, "plaza", "DefineSprite_395");
		plazaInterface.setOrigin(0, 0);
		plazaInterface.setDepth(900002);

		// plazaParkBtn
		const plazaParkBtn = this.add.image(103.9997, 250.0003, "plaza", "Shape_255");
		plazaParkBtn.setOrigin(0, 0);
		plazaParkBtn.scaleX = 1.3539;
		plazaParkBtn.scaleY = 0.5652;
		plazaParkBtn.alpha = 0.001;

		// plazaFortsBtn
		const plazaFortsBtn = this.add.image(-26, 250, "plaza", "Shape_255");
		plazaFortsBtn.setOrigin(0, 0);
		plazaFortsBtn.alpha = 0.001;

		// plazaForestBtn
		const plazaForestBtn = this.add.image(1306, 224, "plaza", "Shape_398");
		plazaForestBtn.setOrigin(0, 0);
		plazaForestBtn.alpha = 0.001;

		// plazaNavPet
		const plazaNavPet = this.add.image(330.6, 361.5, "plaza", "Shape_400");
		plazaNavPet.setOrigin(0, 0);
		plazaNavPet.alpha = 0.001;

		// plazaNavHotel
		const plazaNavHotel = this.add.image(596.8, 350.5, "plaza", "Shape_402");
		plazaNavHotel.setOrigin(0, 0);
		plazaNavHotel.alpha = 0.001;

		// plazaNavMall
		const plazaNavMall = this.add.image(870.5, 343.8, "plaza", "Shape_404");
		plazaNavMall.setOrigin(0, 0);
		plazaNavMall.alpha = 0.001;

		// plazaNavPizza
		const plazaNavPizza = this.add.image(1176.6, 349.6, "plaza", "Shape_406");
		plazaNavPizza.setOrigin(0, 0);
		plazaNavPizza.alpha = 0.001;

		// plazaPet
		const plazaPet = this.add.image(332, 450, "plaza", "DefineSprite_409");
		plazaPet.setOrigin(0, 0);
		plazaPet.visible = false;

		// plazaHotel
		const plazaHotel = this.add.image(596, 450, "plaza", "DefineSprite_411");
		plazaHotel.setOrigin(0, 0);
		plazaHotel.visible = false;

		// plazaMall
		const plazaMall = this.add.image(852, 450, "plaza", "DefineSprite_412");
		plazaMall.setOrigin(0, 0);
		plazaMall.visible = false;

		// plazaPizza
		const plazaPizza = this.add.image(1184, 462, "plaza", "DefineSprite_413");
		plazaPizza.setOrigin(0, 0);
		plazaPizza.visible = false;

		// plazaForts
		const plazaForts = this.add.image(-34, 470, "plaza", "DefineSprite_415");
		plazaForts.setOrigin(0, 0);
		plazaForts.visible = false;

		// plazaPark
		const plazaPark = this.add.image(26, 470, "plaza", "DefineSprite_417");
		plazaPark.setOrigin(0, 0);
		plazaPark.visible = false;

		// plazaForest
		const plazaForest = this.add.image(1380, 460, "plaza", "DefineSprite_419");
		plazaForest.setOrigin(0, 0);
		plazaForest.visible = false;

		// plazaCave
		const plazaCave = this.add.image(470.1, 518, "plaza", "DefineSprite_421");
		plazaCave.setOrigin(0, 0);
		plazaCave.visible = false;

		// plazaBlock
		const plazaBlock = this.add.image(0, 0, "plaza", "DefineSprite_425");
		plazaBlock.setOrigin(0, 0);
		plazaBlock.visible = false;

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

		plaza283.play("plaza_283_animation_play");
		plaza286.play("plaza_286_animation_play");
		// Creating animations ends here

		// plazaWalkingTrigger
		const plazaWalkingTrigger = this.physics.add.sprite(760, 480, "plaza_walking_trigger");
		plazaWalkingTrigger.alpha = 0.001;
		plazaWalkingTrigger.alphaTopLeft = 0.001;
		plazaWalkingTrigger.alphaTopRight = 0.001;
		plazaWalkingTrigger.alphaBottomLeft = 0.001;
		plazaWalkingTrigger.alphaBottomRight = 0.001;

		// plazaForestTrigger
		const plazaForestTrigger = this.add.image(1460, 630, "plaza-hit-triggers", "plazaForestTrigger");
		plazaForestTrigger.visible = false;

		// plazaCaveTrigger
		const plazaCaveTrigger = this.add.image(529, 546, "plaza-hit-triggers", "plazaCaveTrigger");
		plazaCaveTrigger.visible = false;

		// plazaSnowFortsTrigger
		const plazaSnowFortsTrigger = this.add.image(44, 635, "plaza-hit-triggers", "plazaSnowFortsTrigger");
		plazaSnowFortsTrigger.visible = false;

		// plazaPuffleParkTrigger
		const plazaPuffleParkTrigger = this.add.image(136, 518, "plaza-hit-triggers", "plazaPuffleParkTrigger");
		plazaPuffleParkTrigger.visible = false;

		// plazaPetShopTrigger
		const plazaPetShopTrigger = this.add.image(409, 484, "plaza-hit-triggers", "plazaPetShopTrigger");
		plazaPetShopTrigger.visible = false;

		// plazaPizzaParlorTrigger
		const plazaPizzaParlorTrigger = this.add.image(1244, 482, "plaza-hit-triggers", "plazaPizzaParlorTrigger");
		plazaPizzaParlorTrigger.visible = false;

		// plazaBerryMallTrigger
		const plazaBerryMallTrigger = this.add.image(936, 465, "plaza-hit-triggers", "plazaBerryMallTrigger");
		plazaBerryMallTrigger.visible = false;

		// plazaPuffleHotelTrigger
		const plazaPuffleHotelTrigger = this.add.image(660, 465, "plaza-hit-triggers", "plazaPuffleHotelTrigger");
		plazaPuffleHotelTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "plaza_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([plazaWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([plazaForestTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST, 270, 430);
		}]);

		this.triggers.push([plazaCaveTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE, 1180, 614);
		}]);

		this.triggers.push([plazaSnowFortsTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS, 1310, 470);
		}]);

		this.triggers.push([plazaPuffleParkTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_PARK, 670, 290);
		}]);
		this.triggers.push([plazaPetShopTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP, 760, 420);
		}]);

		this.triggers.push([plazaPizzaParlorTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIZZA_PARLOR, 730, 390);
		}]);

		this.triggers.push([plazaBerryMallTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BERRY_MALL, 300, 740);
		}]);

		this.triggers.push([plazaPuffleHotelTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY, 760, 420);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		plazaCannonBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		plazaManholeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaParkBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaFortsBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		plazaForestBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		plazaNavPet.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaNavHotel.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaNavMall.setInteractive({ pixelPerfect: true, useHandCursor: true });
		plazaNavPizza.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		plazaNavPet.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_PetDoorClose");
			plazaPetDoor.setFrame("DefineSprite_299/DefineSprite_299_0001");
		});

		plazaNavPet.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_PetDoorOpen");
			plazaPetDoor.setFrame("DefineSprite_299/DefineSprite_299_0002");
		});

		plazaNavHotel.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_HotelDoorClose");
			plazaHotelDoor.setFrame("DefineSprite_296/DefineSprite_296_0001");
		});

		plazaNavHotel.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_HotelDoorOpen");
			plazaHotelDoor.setFrame("DefineSprite_296/DefineSprite_296_0002");
		});

		plazaNavMall.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_StageDoorClose");
			plazaMallDoor.setFrame("DefineSprite_291/DefineSprite_291_0001");
		});

		plazaNavMall.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_StageDoorOpen");
			plazaMallDoor.setFrame("DefineSprite_291/DefineSprite_291_0002");
		});

		plazaNavPizza.on("pointerout", () => {
			this.audioManager.play("plaza_sfx_PizzaDoorClose");
			plazaPizzaDoor.setFrame("DefineSprite_260/DefineSprite_260_0001");
		});

		plazaNavPizza.on("pointerover", () => {
			this.audioManager.play("plaza_sfx_PizzaDoorOpen");
			plazaPizzaDoor.setFrame("DefineSprite_260/DefineSprite_260_0002");
		});

		plazaCannonBtn.on("pointerover", () => {
			plazaBackground2.chain();
			plazaBackground2.play("plaza_background_2_cannon_btn_over_play");
			plazaBackground2.chain({ key: "plaza_background_2_idle_play", startFrame: 0 });
			plazaCannonpuffle2.chain();
			plazaCannonpuffle2.play("plaza_cannonpuffle_2_cannon_btn_over_play");
			plazaCannonpuffle2.chain({ key: "plaza_cannonpuffle_2_idle_play", startFrame: 0 });
		});

		plazaParkBtn.on("pointerover", () => {
			plazaBackground2.chain();
			plazaBackground2.play("plaza_background_2_park_btn_over_play");
		});

		plazaParkBtn.on("pointerout", () => {
			plazaBackground2.chain();
			plazaBackground2.play({ key: "plaza_background_2_idle_play", startFrame: 0 });
		});

		plazaManholeBtn.on("pointerover", () => {
			plazaManhole.play("plaza_manhole_animation_play");
			this.audioManager.play("plaza_sound_304");
		});

		plazaManholeBtn.on("pointerout", () => {
			plazaManhole.play("plaza_manhole_animation_2_play");
			this.audioManager.play("plaza_sound_307");
		});
		plazaFortsBtn.on("pointerup", () => {
			walkToPoint(this, 70, 580);
		});

		plazaParkBtn.on("pointerup", () => {
			walkToPoint(this, 170, 530);
		});

		plazaNavPet.on("pointerup", () => {
			walkToPoint(this, 426, 490);
		});

		plazaNavHotel.on("pointerup", () => {
			walkToPoint(this, 660, 474);
		});

		plazaManholeBtn.on("pointerup", () => {
			walkToPoint(this, 540, 550);
		});

		plazaNavMall.on("pointerup", () => {
			walkToPoint(this, 936, 440);
		});

		plazaNavPizza.on("pointerup", () => {
			walkToPoint(this, 1254, 490);
		});

		plazaForestBtn.on("pointerup", () => {
			walkToPoint(this, 1440, 560);
		});
		// All interactive events end here

		this.audioManager.play(PLAZA_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
