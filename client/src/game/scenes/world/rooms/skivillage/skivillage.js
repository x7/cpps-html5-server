import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_EVERYDAY_PHONING_FACILITY, SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_LODGE, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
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
		// skivillage_background_243
		const skivillage_background_243 = this.add.image(-129.5, -81.3926, "skivillage", "skivillage_background_243_idle_0001");
		skivillage_background_243.setOrigin(0, 0);

		// skivillage_background_243_2
		const skivillage_background_243_2 = this.add.sprite(-202.7, 98.5681, "skivillage", "skivillage_background_243_2_idle_0001");
		skivillage_background_243_2.setOrigin(0, 0);

		// skivillage_background_243_2_cover
		const skivillage_background_243_2_cover = this.add.image(-129.5, 94.5, "skivillage", "skivillage_background_243_2_cover_idle_0001");
		skivillage_background_243_2_cover.setOrigin(0, 0);

		// skivillage_background_243_3
		const skivillage_background_243_3 = this.add.sprite(390.3785, 363.8858, "skivillage", "skivillage_background_243_3_idle_0001");
		skivillage_background_243_3.setOrigin(0, 0);

		// skivillage_background_243_3_cover
		const skivillage_background_243_3_cover = this.add.image(385.5, 359.5, "skivillage", "skivillage_background_243_3_cover_idle_0001");
		skivillage_background_243_3_cover.setOrigin(0, 0);

		// skivillage_background_243_4
		const skivillage_background_243_4 = this.add.sprite(-183.1655, -172.8099, "skivillage", "skivillage_background_243_4_idle_0001");
		skivillage_background_243_4.setOrigin(0, 0);

		// skivillage_background_243_4_cover
		const skivillage_background_243_4_cover = this.add.image(-129.5, -81.3926, "skivillage", "skivillage_background_243_4_cover_idle_0001");
		skivillage_background_243_4_cover.setOrigin(0, 0);

		// skivillage_background_243_5
		const skivillage_background_243_5 = this.add.sprite(377.5528, 306.6061, "skivillage", "skivillage_background_243_5_idle_0001");
		skivillage_background_243_5.setOrigin(0, 0);

		// skivillage_background_243_5_cover
		const skivillage_background_243_5_cover = this.add.image(375.5, 302.9, "skivillage", "skivillage_background_243_5_cover_idle_0001");
		skivillage_background_243_5_cover.setOrigin(0, 0);

		// skivillage_background_243_6
		const skivillage_background_243_6 = this.add.sprite(413.7, 320.7, "skivillage", "skivillage_background_243_6_idle_0001");
		skivillage_background_243_6.setOrigin(0, 0);

		// skivillage_background_243_6_cover
		const skivillage_background_243_6_cover = this.add.image(413.5, 320.9, "skivillage", "skivillage_background_243_6_cover_idle_0001");
		skivillage_background_243_6_cover.setOrigin(0, 0);

		// skivillage_background_243_7
		const skivillage_background_243_7 = this.add.sprite(-224.8099, -111.9099, "skivillage", "skivillage_background_243_7_idle_0001");
		skivillage_background_243_7.setOrigin(0, 0);

		// skivillage_background_243_7_cover
		const skivillage_background_243_7_cover = this.add.image(-129.5, -72.2912, "skivillage", "skivillage_background_243_7_cover_idle_0001");
		skivillage_background_243_7_cover.setOrigin(0, 0);

		// skivillage_epf_door
		const skivillage_epf_door = this.add.sprite(1270.1, 326.2, "skivillage", "DefineSprite_264/DefineSprite_264_0001");
		skivillage_epf_door.setOrigin(0, 0);

		// skivillage_lodge_door
		const skivillage_lodge_door = this.add.sprite(974, 285.3, "skivillage", "DefineSprite_269/DefineSprite_269_0001");
		skivillage_lodge_door.setOrigin(0, 0);

		// skivillage_epf_btn
		const skivillage_epf_btn = this.add.image(1251.9, 308, "skivillage", "Shape_270");
		skivillage_epf_btn.setOrigin(0, 0);
		skivillage_epf_btn.alpha = 0.001;

		// skivillage_lodge_btn
		const skivillage_lodge_btn = this.add.image(937.9, 256, "skivillage", "Shape_272");
		skivillage_lodge_btn.setOrigin(0, 0);
		skivillage_lodge_btn.alpha = 0.001;

		// skivillage_epfsign
		const skivillage_epfsign = this.add.sprite(1167.2, 193.8, "skivillage", "DefineSprite_286/DefineSprite_286_0001");
		skivillage_epfsign.setOrigin(0, 0);

		// skivillage_289
		const skivillage_289 = this.add.image(1338.7, 577.9, "skivillage", "DefineSprite_289");
		skivillage_289.setOrigin(0, 0);

		// skivillage_tour
		const skivillage_tour = this.add.sprite(79.2, 399.5, "skivillage", "DefineSprite_331/DefineSprite_331_0001");
		skivillage_tour.setOrigin(0, 0);

		// skivillage_tour_btn
		const skivillage_tour_btn = this.add.image(93.1, 414.1, "skivillage", "Shape_328");
		skivillage_tour_btn.setOrigin(0, 0);
		skivillage_tour_btn.alpha = 0.001;

		// skivillage_foreground_333
		const skivillage_foreground_333 = this.add.image(-26.1, 713.3, "skivillage", "DefineSprite_333");
		skivillage_foreground_333.setOrigin(0, 0);

		// skivillage_block
		const skivillage_block = this.add.image(0, 0, "skivillage", "DefineSprite_336");
		skivillage_block.setOrigin(0, 0);
		skivillage_block.visible = false;

		// skivillage_mtn
		const skivillage_mtn = this.add.image(181, 454, "skivillage", "DefineSprite_338");
		skivillage_mtn.setOrigin(0, 0);
		skivillage_mtn.visible = false;

		// skivillage_beach
		const skivillage_beach = this.add.image(90, 740.1, "skivillage", "DefineSprite_340");
		skivillage_beach.setOrigin(0, 0);
		skivillage_beach.visible = false;

		// skivillage_dock
		const skivillage_dock = this.add.image(1390, 530, "skivillage", "DefineSprite_342");
		skivillage_dock.setOrigin(0, 0);
		skivillage_dock.visible = false;

		// skivillage_lodge
		const skivillage_lodge = this.add.image(948.4, 369.6, "skivillage", "DefineSprite_344");
		skivillage_lodge.setOrigin(0, 0);
		skivillage_lodge.visible = false;

		// skivillage_epf
		const skivillage_epf = this.add.image(1263.9, 478.2, "skivillage", "DefineSprite_346");
		skivillage_epf.setOrigin(0, 0);
		skivillage_epf.visible = false;

		// skivillage_wild
		const skivillage_wild = this.add.image(599.1, 368.1, "skivillage", "DefineSprite_348");
		skivillage_wild.setOrigin(0, 0);
		skivillage_wild.visible = false;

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

		skivillage_background_243_2.play("skivillage_background_243_2_idle_play");
		skivillage_background_243_3.play("skivillage_background_243_3_idle_play");
		skivillage_background_243_4.play("skivillage_background_243_4_idle_play");
		skivillage_background_243_5.play("skivillage_background_243_5_idle_play");
		skivillage_background_243_6.play("skivillage_background_243_6_idle_play");
		skivillage_background_243_7.play("skivillage_background_243_7_idle_play");
		// Creating animations ends here

		// ski_village_walking_trigger
		const ski_village_walking_trigger = this.physics.add.sprite(751, 479, "ski_village_walking_trigger");
		ski_village_walking_trigger.alpha = 0.001;
		ski_village_walking_trigger.alphaTopLeft = 0.001;
		ski_village_walking_trigger.alphaTopRight = 0.001;
		ski_village_walking_trigger.alphaBottomLeft = 0.001;
		ski_village_walking_trigger.alphaBottomRight = 0.001;
		ski_village_walking_trigger.body.setSize(1520, 960, false);

		// ski_village_ski_mountain_trigger
		const ski_village_ski_mountain_trigger = this.add.rectangle(375, 432, 128, 128);
		ski_village_ski_mountain_trigger.scaleY = 1.9747217080487043;
		ski_village_ski_mountain_trigger.alpha = 0.001;
		ski_village_ski_mountain_trigger.isFilled = true;
		this.physics.add.existing(ski_village_ski_mountain_trigger);

		// ski_village_docks_trigger
		const ski_village_docks_trigger = this.add.rectangle(1453, 699, 128, 128);
		ski_village_docks_trigger.scaleY = 1.9611854898072765;
		ski_village_docks_trigger.alpha = 0.001;
		ski_village_docks_trigger.isFilled = true;
		this.physics.add.existing(ski_village_docks_trigger);

		// ski_village_beach_trigger
		const ski_village_beach_trigger = this.add.polygon(152, 896, "35 100 0 50 70 0 140 50 105 100");
		ski_village_beach_trigger.scaleX = 2.462197932043651;
		ski_village_beach_trigger.scaleY = 1.902363182551214;
		ski_village_beach_trigger.alpha = 0.001;
		ski_village_beach_trigger.isFilled = true;
		this.physics.add.existing(ski_village_beach_trigger);

		// ski_village_epf_trigger
		const ski_village_epf_trigger = this.add.ellipse(1322, 512, 128, 128);
		ski_village_epf_trigger.scaleX = 0.906;
		ski_village_epf_trigger.scaleY = 0.531;
		ski_village_epf_trigger.alpha = 0.001;
		ski_village_epf_trigger.isFilled = true;
		this.physics.add.existing(ski_village_epf_trigger);

		// ski_village_puffle_wild_trigger
		const ski_village_puffle_wild_trigger = this.add.ellipse(730, 364, 128, 128);
		ski_village_puffle_wild_trigger.scaleX = 1.0130718225533064;
		ski_village_puffle_wild_trigger.scaleY = 0.40052810659083304;
		ski_village_puffle_wild_trigger.alpha = 0.001;
		ski_village_puffle_wild_trigger.isFilled = true;
		this.physics.add.existing(ski_village_puffle_wild_trigger);

		// ski_village_ski_lodge_trigger
		const ski_village_ski_lodge_trigger = this.add.ellipse(1001, 382, 128, 128);
		ski_village_ski_lodge_trigger.scaleX = 0.8078663173570163;
		ski_village_ski_lodge_trigger.scaleY = 0.4436209416442316;
		ski_village_ski_lodge_trigger.alpha = 0.001;
		ski_village_ski_lodge_trigger.isFilled = true;
		this.physics.add.existing(ski_village_ski_lodge_trigger);

		this.collisionMap = this.createCollisionMap(this, 751, 479, "ski_village_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([ski_village_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([ski_village_ski_mountain_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_HILL);
		}]);

		this.triggers.push([ski_village_docks_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOCKS);
		}]);

		this.triggers.push([ski_village_beach_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH);
		}]);

		this.triggers.push([ski_village_epf_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_EVERYDAY_PHONING_FACILITY);
		}]);

		this.triggers.push([ski_village_puffle_wild_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_WILD);
		}]);

		this.triggers.push([ski_village_ski_lodge_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_LODGE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		skivillage_epf_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skivillage_lodge_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skivillage_tour_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		skivillage_epf_btn.on("pointerout", () => {
			this.audioManager.play("skivillage_sfx_EPFDoorClose");
			skivillage_epf_door.setFrame("DefineSprite_264/DefineSprite_264_0001");
		});

		skivillage_epf_btn.on("pointerover", () => {
			this.audioManager.play("skivillage_sfx_EPFDoorOpen");
			skivillage_epf_door.setFrame("DefineSprite_264/DefineSprite_264_0002");
		});

		skivillage_lodge_btn.on("pointerout", () => {
			this.audioManager.play("skivillage_sfx_LodgeDoorClose");
			skivillage_lodge_door.setFrame("DefineSprite_269/DefineSprite_269_0001");
		});

		skivillage_lodge_btn.on("pointerover", () => {
			this.audioManager.play("skivillage_sfx_LodgeDoorOpen");
			skivillage_lodge_door.setFrame("DefineSprite_269/DefineSprite_269_0002");
		});

		skivillage_tour_btn.on("pointerup", () => {
			// TODO: onTourButtonClicked()
		});

		skivillage_tour_btn.on("pointerover", () => {
			skivillage_tour.setFrame("DefineSprite_331/DefineSprite_331_0002");
		});

		skivillage_tour_btn.on("pointerout", () => {
			skivillage_tour.setFrame("DefineSprite_331/DefineSprite_331_0001");
		});
		// All interactive events end here

		this.audioManager.play(SKI_VILLAGE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
