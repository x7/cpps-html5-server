import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_TOUR_GUIDE, SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_EVERYDAY_PHONING_FACILITY, SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_LODGE, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKI_VILLAGE_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"skivillage_sfx_EPFDoorClose.mp3",
	"skivillage_sfx_EPFDoorOpen.mp3",
	"skivillage_sfx_LodgeDoorClose.mp3",
	"skivillage_sfx_LodgeDoorOpen.mp3",
	"skivillage_sound_44.mp3"
];

export class SkiVillageScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_VILLAGE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "skivillage",
			paths: ["assets/world/rooms/skivillage/skivillage-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "ski_village_walking_trigger",
			paths: ["assets/world/rooms/skivillage/ski_village_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/skivillage/" + file]
			});
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: SKI_VILLAGE_ROOM_MUSIC,
			paths: ["assets/world/rooms/skivillage/ski_village_room_music.mp3"]
		});
	}

	createContent() {
		// skivillageBackground243
		const skivillageBackground243 = this.add.image(-129.5, -81.3926, "skivillage", "skivillage_background_243_idle_0001");
		skivillageBackground243.setOrigin(0, 0);

		// skivillageBackground2432
		const skivillageBackground2432 = this.add.sprite(-202.7, 98.5681, "skivillage", "skivillage_background_243_2_idle_0001");
		skivillageBackground2432.setOrigin(0, 0);

		// skivillageBackground2432Cover
		const skivillageBackground2432Cover = this.add.image(-129.5, 94.5, "skivillage", "skivillage_background_243_2_cover_idle_0001");
		skivillageBackground2432Cover.setOrigin(0, 0);

		// skivillageBackground2433
		const skivillageBackground2433 = this.add.sprite(390.3785, 363.8858, "skivillage", "skivillage_background_243_3_idle_0001");
		skivillageBackground2433.setOrigin(0, 0);

		// skivillageBackground2433Cover
		const skivillageBackground2433Cover = this.add.image(385.5, 359.5, "skivillage", "skivillage_background_243_3_cover_idle_0001");
		skivillageBackground2433Cover.setOrigin(0, 0);

		// skivillageBackground2434
		const skivillageBackground2434 = this.add.sprite(-183.1655, -172.8099, "skivillage", "skivillage_background_243_4_idle_0001");
		skivillageBackground2434.setOrigin(0, 0);

		// skivillageBackground2434Cover
		const skivillageBackground2434Cover = this.add.image(-129.5, -81.3926, "skivillage", "skivillage_background_243_4_cover_idle_0001");
		skivillageBackground2434Cover.setOrigin(0, 0);

		// skivillageBackground2435
		const skivillageBackground2435 = this.add.sprite(377.5528, 306.6061, "skivillage", "skivillage_background_243_5_idle_0001");
		skivillageBackground2435.setOrigin(0, 0);

		// skivillageBackground2435Cover
		const skivillageBackground2435Cover = this.add.image(375.5, 302.9, "skivillage", "skivillage_background_243_5_cover_idle_0001");
		skivillageBackground2435Cover.setOrigin(0, 0);

		// skivillageBackground2436
		const skivillageBackground2436 = this.add.sprite(413.7, 320.7, "skivillage", "skivillage_background_243_6_idle_0001");
		skivillageBackground2436.setOrigin(0, 0);

		// skivillageBackground2436Cover
		const skivillageBackground2436Cover = this.add.image(413.5, 320.9, "skivillage", "skivillage_background_243_6_cover_idle_0001");
		skivillageBackground2436Cover.setOrigin(0, 0);

		// skivillageBackground2437
		const skivillageBackground2437 = this.add.sprite(-224.8099, -111.9099, "skivillage", "skivillage_background_243_7_idle_0001");
		skivillageBackground2437.setOrigin(0, 0);

		// skivillageBackground2437Cover
		const skivillageBackground2437Cover = this.add.image(-129.5, -72.2912, "skivillage", "skivillage_background_243_7_cover_idle_0001");
		skivillageBackground2437Cover.setOrigin(0, 0);

		// skivillageEpfDoor
		const skivillageEpfDoor = this.add.sprite(1270.1, 326.2, "skivillage", "DefineSprite_264/DefineSprite_264_0001");
		skivillageEpfDoor.setOrigin(0, 0);

		// skivillageLodgeDoor
		const skivillageLodgeDoor = this.add.sprite(974, 285.3, "skivillage", "DefineSprite_269/DefineSprite_269_0001");
		skivillageLodgeDoor.setOrigin(0, 0);

		// skivillageEpfBtn
		const skivillageEpfBtn = this.add.image(1251.9, 308, "skivillage", "Shape_270");
		skivillageEpfBtn.setOrigin(0, 0);
		skivillageEpfBtn.alpha = 0.001;

		// skivillageLodgeBtn
		const skivillageLodgeBtn = this.add.image(937.9, 256, "skivillage", "Shape_272");
		skivillageLodgeBtn.setOrigin(0, 0);
		skivillageLodgeBtn.alpha = 0.001;

		// skivillageEpfsign
		const skivillageEpfsign = this.add.sprite(1167.2, 193.8, "skivillage", "DefineSprite_286/DefineSprite_286_0001");
		skivillageEpfsign.setOrigin(0, 0);

		// skivillage289
		const skivillage289 = this.add.image(1338.7, 577.9, "skivillage", "DefineSprite_289");
		skivillage289.setOrigin(0, 0);

		// skivillageTour
		const skivillageTour = this.add.sprite(79.2, 399.5, "skivillage", "DefineSprite_331/DefineSprite_331_0001");
		skivillageTour.setOrigin(0, 0);

		// skivillageTourBtn
		const skivillageTourBtn = this.add.image(93.1, 414.1, "skivillage", "Shape_328");
		skivillageTourBtn.setOrigin(0, 0);
		skivillageTourBtn.alpha = 0.001;

		// skivillageForeground333
		const skivillageForeground333 = this.add.image(-26.1, 713.3, "skivillage", "DefineSprite_333");
		skivillageForeground333.setOrigin(0, 0);

		// skivillageBlock
		const skivillageBlock = this.add.image(0, 0, "skivillage", "DefineSprite_336");
		skivillageBlock.setOrigin(0, 0);
		skivillageBlock.visible = false;

		// skivillageMtn
		const skivillageMtn = this.add.image(181, 454, "skivillage", "DefineSprite_338");
		skivillageMtn.setOrigin(0, 0);
		skivillageMtn.visible = false;

		// skivillageBeach
		const skivillageBeach = this.add.image(90, 740.1, "skivillage", "DefineSprite_340");
		skivillageBeach.setOrigin(0, 0);
		skivillageBeach.visible = false;

		// skivillageDock
		const skivillageDock = this.add.image(1390, 530, "skivillage", "DefineSprite_342");
		skivillageDock.setOrigin(0, 0);
		skivillageDock.visible = false;

		// skivillageLodge
		const skivillageLodge = this.add.image(948.4, 369.6, "skivillage", "DefineSprite_344");
		skivillageLodge.setOrigin(0, 0);
		skivillageLodge.visible = false;

		// skivillageEpf
		const skivillageEpf = this.add.image(1263.9, 478.2, "skivillage", "DefineSprite_346");
		skivillageEpf.setOrigin(0, 0);
		skivillageEpf.visible = false;

		// skivillageWild
		const skivillageWild = this.add.image(599.1, 368.1, "skivillage", "DefineSprite_348");
		skivillageWild.setOrigin(0, 0);
		skivillageWild.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skivillage_background_243_2_idle",
			"phaserAnimationKey": "skivillage_background_243_2_idle_play",
			"textureKey": "skivillage",
			"framePrefix": "skivillage_background_243_2_idle_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skivillage_background_243_3_idle",
			"phaserAnimationKey": "skivillage_background_243_3_idle_play",
			"textureKey": "skivillage",
			"framePrefix": "skivillage_background_243_3_idle_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skivillage_background_243_4_idle",
			"phaserAnimationKey": "skivillage_background_243_4_idle_play",
			"textureKey": "skivillage",
			"framePrefix": "skivillage_background_243_4_idle_",
			"frames": Array.from({ length: 210 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skivillage_background_243_5_idle",
			"phaserAnimationKey": "skivillage_background_243_5_idle_play",
			"textureKey": "skivillage",
			"framePrefix": "skivillage_background_243_5_idle_",
			"frames": Array.from({ length: 58 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skivillage_background_243_6_idle",
			"phaserAnimationKey": "skivillage_background_243_6_idle_play",
			"textureKey": "skivillage",
			"framePrefix": "skivillage_background_243_6_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skivillage_background_243_7_idle",
			"phaserAnimationKey": "skivillage_background_243_7_idle_play",
			"textureKey": "skivillage",
			"framePrefix": "skivillage_background_243_7_idle_",
			"frames": Array.from({ length: 210 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		skivillageBackground2432.play("skivillage_background_243_2_idle_play");
		skivillageBackground2433.play("skivillage_background_243_3_idle_play");
		skivillageBackground2434.play("skivillage_background_243_4_idle_play");
		skivillageBackground2435.play("skivillage_background_243_5_idle_play");
		skivillageBackground2436.play("skivillage_background_243_6_idle_play");
		skivillageBackground2437.play("skivillage_background_243_7_idle_play");
		// Creating animations ends here

		// skiVillageWalkingTrigger
		const skiVillageWalkingTrigger = this.physics.add.sprite(751, 479, "ski_village_walking_trigger");
		skiVillageWalkingTrigger.alpha = 0.001;
		skiVillageWalkingTrigger.alphaTopLeft = 0.001;
		skiVillageWalkingTrigger.alphaTopRight = 0.001;
		skiVillageWalkingTrigger.alphaBottomLeft = 0.001;
		skiVillageWalkingTrigger.alphaBottomRight = 0.001;
		skiVillageWalkingTrigger.body.setSize(1520, 960, false);

		// skiVillageSkiMountainTrigger
		const skiVillageSkiMountainTrigger = this.add.rectangle(375, 432, 128, 128);
		skiVillageSkiMountainTrigger.scaleY = 1.9747217080487043;
		skiVillageSkiMountainTrigger.alpha = 0.001;
		skiVillageSkiMountainTrigger.isFilled = true;
		this.physics.add.existing(skiVillageSkiMountainTrigger);

		// skiVillageDocksTrigger
		const skiVillageDocksTrigger = this.add.rectangle(1453, 699, 128, 128);
		skiVillageDocksTrigger.scaleY = 1.9611854898072765;
		skiVillageDocksTrigger.alpha = 0.001;
		skiVillageDocksTrigger.isFilled = true;
		this.physics.add.existing(skiVillageDocksTrigger);

		// skiVillageBeachTrigger
		const skiVillageBeachTrigger = this.add.polygon(152, 896, "35 100 0 50 70 0 140 50 105 100");
		skiVillageBeachTrigger.scaleX = 2.462197932043651;
		skiVillageBeachTrigger.scaleY = 1.902363182551214;
		skiVillageBeachTrigger.alpha = 0.001;
		skiVillageBeachTrigger.isFilled = true;
		this.physics.add.existing(skiVillageBeachTrigger);

		// skiVillageEpfTrigger
		const skiVillageEpfTrigger = this.add.ellipse(1322, 512, 128, 128);
		skiVillageEpfTrigger.scaleX = 0.906;
		skiVillageEpfTrigger.scaleY = 0.531;
		skiVillageEpfTrigger.alpha = 0.001;
		skiVillageEpfTrigger.isFilled = true;
		this.physics.add.existing(skiVillageEpfTrigger);

		// skiVillagePuffleWildTrigger
		const skiVillagePuffleWildTrigger = this.add.ellipse(730, 364, 128, 128);
		skiVillagePuffleWildTrigger.scaleX = 1.0130718225533064;
		skiVillagePuffleWildTrigger.scaleY = 0.40052810659083304;
		skiVillagePuffleWildTrigger.alpha = 0.001;
		skiVillagePuffleWildTrigger.isFilled = true;
		this.physics.add.existing(skiVillagePuffleWildTrigger);

		// skiVillageSkiLodgeTrigger
		const skiVillageSkiLodgeTrigger = this.add.ellipse(1001, 382, 128, 128);
		skiVillageSkiLodgeTrigger.scaleX = 0.8078663173570163;
		skiVillageSkiLodgeTrigger.scaleY = 0.4436209416442316;
		skiVillageSkiLodgeTrigger.alpha = 0.001;
		skiVillageSkiLodgeTrigger.isFilled = true;
		this.physics.add.existing(skiVillageSkiLodgeTrigger);

		this.collisionMap = this.createCollisionMap(this, 751, 479, "ski_village_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([skiVillageWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([skiVillageSkiMountainTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_HILL);
		}]);

		this.triggers.push([skiVillageDocksTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOCKS);
		}]);

		this.triggers.push([skiVillageBeachTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH);
		}]);

		this.triggers.push([skiVillageEpfTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_EVERYDAY_PHONING_FACILITY);
		}]);

		this.triggers.push([skiVillagePuffleWildTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_WILD);
		}]);

		this.triggers.push([skiVillageSkiLodgeTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_LODGE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		skivillageEpfBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skivillageLodgeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skivillageTourBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skivillageEpfBtn.on("pointerout", () => {
			this.audioManager.play("skivillage_sfx_EPFDoorClose");
			skivillageEpfDoor.setFrame("DefineSprite_264/DefineSprite_264_0001");
		});

		skivillageEpfBtn.on("pointerover", () => {
			this.audioManager.play("skivillage_sfx_EPFDoorOpen");
			skivillageEpfDoor.setFrame("DefineSprite_264/DefineSprite_264_0002");
		});

		skivillageLodgeBtn.on("pointerout", () => {
			this.audioManager.play("skivillage_sfx_LodgeDoorClose");
			skivillageLodgeDoor.setFrame("DefineSprite_269/DefineSprite_269_0001");
		});

		skivillageLodgeBtn.on("pointerover", () => {
			this.audioManager.play("skivillage_sfx_LodgeDoorOpen");
			skivillageLodgeDoor.setFrame("DefineSprite_269/DefineSprite_269_0002");
		});

		skivillageTourBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TOUR_GUIDE);
		});

		skivillageTourBtn.on("pointerover", () => {
			skivillageTour.setFrame("DefineSprite_331/DefineSprite_331_0002");
		});

		skivillageTourBtn.on("pointerout", () => {
			skivillageTour.setFrame("DefineSprite_331/DefineSprite_331_0001");
		});
		// All interactive events end here

		this.audioManager.play(SKI_VILLAGE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
