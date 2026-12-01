import Phaser from "phaser";
import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BEACH, SCENE_ROOM_DOCKS, SCENE_ROOM_LIGHT_HOUSE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { BEACH_ROOM_MUSIC } from "../../../../audio/audioConstants";

export class BeachScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BEACH);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "beach",
			paths: ["assets/world/rooms/beach/beach-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "beach_walking_trigger",
			paths: ["assets/world/rooms/beach/beach_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": BEACH_ROOM_MUSIC,
			"paths": ["assets/world/rooms/beach/beach_music.mp3"]
		});
	}

	createContent() {
		// beach_weather_effects
		const beach_weather_effects = this.add.image(-4, -4, "beach", "DefineSprite_174");
		beach_weather_effects.setOrigin(0, 0);

		// beach_background_176
		const beach_background_176 = this.add.image(-146.3, 230, "beach", "DefineSprite_176");
		beach_background_176.setOrigin(0, 0);

		// beach_ship
		const beach_ship = this.add.image(37.1, -8.002, "beach", "beach_ship_idle_0001");
		beach_ship.setOrigin(0, 0);
		beach_ship.scaleY = 1.0002;

		// beach_ship_3
		const beach_ship_3 = this.add.sprite(503.4, 144.8353, "beach", "beach_ship_3_idle_0001");
		beach_ship_3.setOrigin(0, 0);
		beach_ship_3.scaleY = 1.0002;

		// beach_background_199
		const beach_background_199 = this.add.image(16.6, -21.5, "beach", "DefineSprite_199");
		beach_background_199.setOrigin(0, 0);

		// beach_light_btn
		const beach_light_btn = this.add.image(326.8, 209.5, "beach", "Shape_202");
		beach_light_btn.setOrigin(0, 0);
		beach_light_btn.alpha = 0.001;

		// beach_light_btn_up
		const beach_light_btn_up = this.add.image(350.6, 228.6, "beach", "Shape_200");
		beach_light_btn_up.setOrigin(0, 0);

		// beach_light_btn_down_over
		const beach_light_btn_down_over = this.add.image(350.5, 228.6, "beach", "Shape_201");
		beach_light_btn_down_over.setOrigin(0, 0);
		beach_light_btn_down_over.visible = false;

		// beach_206
		const beach_206 = this.add.image(1167.7, 258.7, "beach", "DefineSprite_206");
		beach_206.setOrigin(0, 0);

		// beach_208
		const beach_208 = this.add.image(94.3, 474.8, "beach", "DefineSprite_208");
		beach_208.setOrigin(0, 0);

		// beach_210
		const beach_210 = this.add.image(337.7, 370.3, "beach", "DefineSprite_210");
		beach_210.setOrigin(0, 0);

		// beach_212
		const beach_212 = this.add.image(42.4, 523.4, "beach", "DefineSprite_212");
		beach_212.setOrigin(0, 0);

		// beach_214
		const beach_214 = this.add.image(677.4, 621.3, "beach", "DefineSprite_214");
		beach_214.setOrigin(0, 0);

		// beach_216
		const beach_216 = this.add.image(905.7, 363.2, "beach", "DefineSprite_216");
		beach_216.setOrigin(0, 0);

		// beach_218
		const beach_218 = this.add.image(896.4, 465.2, "beach", "DefineSprite_218");
		beach_218.setOrigin(0, 0);

		// beach_220
		const beach_220 = this.add.image(1143.1, 514.9, "beach", "DefineSprite_220");
		beach_220.setOrigin(0, 0);

		// beach_222
		const beach_222 = this.add.image(783.9, 476.2, "beach", "DefineSprite_222");
		beach_222.setOrigin(0, 0);

		// beach_bucket
		const beach_bucket = this.add.sprite(964.5, 504.6065, "beach", "beach_bucket_idle_0001");
		beach_bucket.setOrigin(0, 0);

		// beach_bucket_btn
		const beach_bucket_btn = this.add.image(975.1, 576.9, "beach", "Shape_227");
		beach_bucket_btn.setOrigin(0, 0);
		beach_bucket_btn.alpha = 0.001;

		// beach_interface
		const beach_interface = this.add.image(239, -81, "beach", "DefineSprite_261");
		beach_interface.setOrigin(0, 0);

		// beach_block
		const beach_block = this.add.image(0, 0, "beach", "DefineSprite_263");
		beach_block.setOrigin(0, 0);
		beach_block.visible = false;

		// beach_light
		const beach_light = this.add.image(341.4, 356, "beach", "DefineSprite_265");
		beach_light.setOrigin(0, 0);
		beach_light.visible = false;

		// beach_ship_2
		const beach_ship_2 = this.add.image(506.1, 252.3, "beach", "DefineSprite_267");
		beach_ship_2.setOrigin(0, 0);
		beach_ship_2.visible = false;

		// beach_dock
		const beach_dock = this.add.image(1071.4, 287.9, "beach", "DefineSprite_269");
		beach_dock.setOrigin(0, 0);
		beach_dock.visible = false;

		// beach_village
		const beach_village = this.add.image(770, 252.3, "beach", "DefineSprite_271");
		beach_village.setOrigin(0, 0);
		beach_village.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_ship_3_idle",
			"phaserAnimationKey": "beach_ship_3_idle_play",
			"textureKey": "beach",
			"framePrefix": "beach_ship_3_idle_",
			"frames": Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_idle",
			"phaserAnimationKey": "beach_bucket_idle_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_1",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_1_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_1_",
			"frames": Array.from({ length: 59 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_2",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_2_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_2_",
			"frames": Array.from({ length: 58 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_3",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_3_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_3_",
			"frames": Array.from({ length: 58 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_4",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_4_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_4_",
			"frames": Array.from({ length: 51 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beach_bucket_bucket_btn_over_5",
			"phaserAnimationKey": "beach_bucket_bucket_btn_over_5_play",
			"textureKey": "beach",
			"framePrefix": "beach_bucket_bucket_btn_over_5_",
			"frames": Array.from({ length: 78 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		this.tweens.add({ targets: beach_ship, y: [-8, -8.1, -8.2, -8.2, -8.3, -8.4, -8.5, -8.5, -8.6, -8.7, -8.8, -8.8, -8.9, -9, -9.1, -9.2, -9.2, -9.3, -9.4, -9.5, -9.5, -9.6, -9.7, -9.8, -9.8, -9.9, -10, -10.1, -10.2, -10.2, -10.3, -10.4, -10.5, -10.5, -10.6, -10.7, -10.8, -10.8, -10.9, -11, -11, -11, -11, -11, -11, -11, -11, -11, -11, -11, -10.9, -10.8, -10.8, -10.7, -10.6, -10.5, -10.5, -10.4, -10.3, -10.2, -10.2, -10.1, -10, -9.9, -9.9, -9.8, -9.7, -9.6, -9.6, -9.5, -9.4, -9.3, -9.3, -9.2, -9.1, -9, -9, -8.9, -8.8, -8.7, -8.7, -8.6, -8.5, -8.4, -8.4, -8.3, -8.2, -8.1, -8.1, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8, -8], duration: 4167, repeat: -1, interpolation: "linear" });
		beach_ship_3.play("beach_ship_3_idle_play");
		// Creating animations ends here

		// beach_walking_trigger
		const beach_walking_trigger = this.physics.add.sprite(759, 473, "beach_walking_trigger");
		beach_walking_trigger.alpha = 0.001;
		beach_walking_trigger.alphaTopLeft = 0.001;
		beach_walking_trigger.alphaTopRight = 0.001;
		beach_walking_trigger.alphaBottomLeft = 0.001;
		beach_walking_trigger.alphaBottomRight = 0.001;
		beach_walking_trigger.body.setSize(1520, 960, false);

		// beach_light_house_trigger
		const beach_light_house_trigger = this.add.rectangle(397, 330, 128, 128);
		beach_light_house_trigger.scaleX = 0.8187578201515209;
		beach_light_house_trigger.scaleY = 0.6563003843500301;
		beach_light_house_trigger.alpha = 0.001;
		beach_light_house_trigger.isFilled = true;
		this.physics.add.existing(beach_light_house_trigger);

		// beach_pirate_ship_trigger
		const beach_pirate_ship_trigger = this.add.rectangle(614, 232, 128, 128);
		beach_pirate_ship_trigger.scaleX = 0.7811366259881916;
		beach_pirate_ship_trigger.scaleY = 1.4477237071805544;
		beach_pirate_ship_trigger.alpha = 0.001;
		beach_pirate_ship_trigger.isFilled = true;
		this.physics.add.existing(beach_pirate_ship_trigger);

		// beach_ski_village_trigger
		const beach_ski_village_trigger = this.add.rectangle(919, 184, 128, 128);
		beach_ski_village_trigger.setInteractive(new Phaser.Geom.Circle(64, 64, 64), Phaser.Geom.Circle.Contains);
		beach_ski_village_trigger.scaleX = 2.045086882486506;
		beach_ski_village_trigger.scaleY = 1.8148714114032596;
		beach_ski_village_trigger.alpha = 0.001;
		beach_ski_village_trigger.isFilled = true;
		this.physics.add.existing(beach_ski_village_trigger);

		// beach_docks_trigger
		const beach_docks_trigger = this.add.rectangle(1257, 299, 128, 128);
		beach_docks_trigger.setInteractive(new Phaser.Geom.Circle(64, 64, 64), Phaser.Geom.Circle.Contains);
		beach_docks_trigger.scaleX = 0.7811366259881916;
		beach_docks_trigger.scaleY = 1.1912750425360845;
		beach_docks_trigger.alpha = 0.001;
		beach_docks_trigger.isFilled = true;
		this.physics.add.existing(beach_docks_trigger);

		this.collisionMap = this.createCollisionMap(this, 759, 473, "beach_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([beach_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([beach_light_house_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_LIGHT_HOUSE);
		}]);

		this.triggers.push([beach_pirate_ship_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP);
		}]);

		this.triggers.push([beach_ski_village_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);

		this.triggers.push([beach_docks_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOCKS);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		beach_light_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beach_bucket_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		beach_light_btn.on("pointerover", () => {
			beach_light_btn_up.visible = false;
			beach_light_btn_down_over.visible = true;
		});

		beach_light_btn.on("pointerout", () => {
			beach_light_btn_up.visible = true;
			beach_light_btn_down_over.visible = false;
		});

		beach_bucket_btn.on("pointerover", () => {
			const beach_bucket_next = { "beach_bucket_idle_play": "beach_bucket_bucket_btn_over_1_play", "beach_bucket_bucket_btn_over_1_play": "beach_bucket_bucket_btn_over_2_play", "beach_bucket_bucket_btn_over_2_play": "beach_bucket_bucket_btn_over_3_play", "beach_bucket_bucket_btn_over_3_play": "beach_bucket_bucket_btn_over_4_play", "beach_bucket_bucket_btn_over_4_play": "beach_bucket_bucket_btn_over_5_play", "beach_bucket_bucket_btn_over_5_play": "beach_bucket_bucket_btn_over_1_play" };
			beach_bucket.play(beach_bucket_next[beach_bucket.anims.currentAnim ? beach_bucket.anims.currentAnim.key : "beach_bucket_idle_play"]);
		});
		// All interactive events end here

		this.audioManager.play(BEACH_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
