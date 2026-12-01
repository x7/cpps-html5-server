import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_NEST } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"shipnest_sound_227.mp3",
	"shipnest_sound_240.mp3"
];

export class ShipNestScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_NEST);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "shipnest",
			paths: ["assets/world/rooms/shipnest/shipnest-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ship_nest_walking_trigger",
			"paths": ["assets/world/rooms/shipnest/ship_nest_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/shipnest/" + file]
			});
		}
	}

	createContent() {
		// shipnest_background
		const shipnest_background = this.add.image(-79.6, -80, "shipnest", "shipnest_background_idle_0001");
		shipnest_background.setOrigin(0, 0);

		// shipnest_background_2
		const shipnest_background_2 = this.add.sprite(200.1, 765.3826, "shipnest", "shipnest_background_2_idle_0001");
		shipnest_background_2.setOrigin(0, 0);

		// shipnest_background_3
		const shipnest_background_3 = this.add.sprite(266.4427, 783.7509, "shipnest", "shipnest_background_3_idle_0001");
		shipnest_background_3.setOrigin(0, 0);

		// shipnest_powderbarrel
		const shipnest_powderbarrel = this.add.sprite(903.3, 312.1, "shipnest", "DefineSprite_209/DefineSprite_209_0001");
		shipnest_powderbarrel.setOrigin(0, 0);

		// shipnest_211
		const shipnest_211 = this.add.image(984.8, 381.7, "shipnest", "DefineSprite_211");
		shipnest_211.setOrigin(0, 0);

		// shipnest_213
		const shipnest_213 = this.add.image(333.1, 587.5, "shipnest", "DefineSprite_213");
		shipnest_213.setOrigin(0, 0);

		// shipnest_255
		const shipnest_255 = this.add.sprite(-30.8, 33.2, "shipnest", "shipnest_255_idle_0001");
		shipnest_255.setOrigin(0, 0);

		// shipnest_255_3
		const shipnest_255_3 = this.add.sprite(280.8, 389.9, "shipnest", "shipnest_255_3_idle_0001");
		shipnest_255_3.setOrigin(0, 0);

		// shipnest_255_4
		const shipnest_255_4 = this.add.sprite(208.6618, 258.182, "shipnest", "shipnest_255_4_idle_0001");
		shipnest_255_4.setOrigin(0, 0);

		// shipnest_255_5
		const shipnest_255_5 = this.add.sprite(458.3198, 316.9163, "shipnest", "shipnest_255_5_idle_0001");
		shipnest_255_5.setOrigin(0, 0);

		// shipnest_243
		const shipnest_243 = this.add.image(268.9, 295.4, "shipnest", "Shape_242");
		shipnest_243.setOrigin(0, 0);
		shipnest_243.alpha = 0.001;

		// shipnest_flag_btn
		const shipnest_flag_btn = this.add.image(441.7, 51.7, "shipnest", "Shape_271");
		shipnest_flag_btn.setOrigin(0, 0);
		shipnest_flag_btn.alpha = 0.001;

		// shipnest_flag_btn_down_over
		const shipnest_flag_btn_down_over = this.add.sprite(432.9024, 49.9043, "shipnest", "DefineSprite_270/DefineSprite_270_0001");
		shipnest_flag_btn_down_over.setOrigin(0, 0);
		shipnest_flag_btn_down_over.scaleX = 0.8;
		shipnest_flag_btn_down_over.scaleY = 0.8;
		shipnest_flag_btn_down_over.visible = false;

		// shipnest_flag_btn_up
		const shipnest_flag_btn_up = this.add.image(440.1023, 50.0643, "shipnest", "Shape_256");
		shipnest_flag_btn_up.setOrigin(0, 0);
		shipnest_flag_btn_up.scaleX = 0.8;
		shipnest_flag_btn_up.scaleY = 0.8;

		// shipnest_flag_273
		const shipnest_flag_273 = this.add.image(736, 13.1, "shipnest", "Shape_273");
		shipnest_flag_273.setOrigin(0, 0);

		// shipnest_foreground
		const shipnest_foreground = this.add.image(234.1, 493, "shipnest", "DefineSprite_277");
		shipnest_foreground.setOrigin(0, 0);

		// shipnest_ship
		const shipnest_ship = this.add.image(890.7, 651.5822, "shipnest", "DefineSprite_279");
		shipnest_ship.setOrigin(0, 0);
		shipnest_ship.scaleX = 0.9997;
		shipnest_ship.scaleY = 1.0003;
		shipnest_ship.visible = false;

		// shipnest_block
		const shipnest_block = this.add.image(0, 0, "shipnest", "DefineSprite_282");
		shipnest_block.setOrigin(0, 0);
		shipnest_block.visible = false;

		// shipnest_interface
		const shipnest_interface = this.add.image(239, -81, "shipnest", "DefineSprite_284");
		shipnest_interface.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_background_2_idle",
			"phaserAnimationKey": "shipnest_background_2_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_background_2_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_background_3_idle",
			"phaserAnimationKey": "shipnest_background_3_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_background_3_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_idle",
			"phaserAnimationKey": "shipnest_255_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_3_idle",
			"phaserAnimationKey": "shipnest_255_3_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_3_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_3_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_3_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_3_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_4_idle",
			"phaserAnimationKey": "shipnest_255_4_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_4_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_4_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_4_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_5_idle",
			"phaserAnimationKey": "shipnest_255_5_idle_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_255_5_shipnest_243_over",
			"phaserAnimationKey": "shipnest_255_5_shipnest_243_over_play",
			"textureKey": "shipnest",
			"framePrefix": "shipnest_255_5_shipnest_243_over_",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipnest_flag_btn_down_over_animation",
			"phaserAnimationKey": "shipnest_flag_btn_down_over_animation_play",
			"textureKey": "shipnest",
			"framePrefix": "DefineSprite_270/DefineSprite_270_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		shipnest_background_2.play("shipnest_background_2_idle_play");
		shipnest_background_3.play("shipnest_background_3_idle_play");
		// Creating animations ends here

		// ship_nest_walking_trigger_png
		const ship_nest_walking_trigger_png = this.physics.add.sprite(801, 482, "ship_nest_walking_trigger");
		ship_nest_walking_trigger_png.alpha = 0.001;
		ship_nest_walking_trigger_png.alphaTopLeft = 0.001;
		ship_nest_walking_trigger_png.alphaTopRight = 0.001;
		ship_nest_walking_trigger_png.alphaBottomLeft = 0.001;
		ship_nest_walking_trigger_png.alphaBottomRight = 0.001;
		ship_nest_walking_trigger_png.body.setSize(1520, 960, false);

		// ship_nest_pirate_ship_trigger
		const ship_nest_pirate_ship_trigger = this.physics.add.sprite(1067, 719, "shipnest", "Trigger_ship_nest_exit_trigger");
		ship_nest_pirate_ship_trigger.alpha = 0.001;
		ship_nest_pirate_ship_trigger.alphaTopLeft = 0.001;
		ship_nest_pirate_ship_trigger.alphaTopRight = 0.001;
		ship_nest_pirate_ship_trigger.alphaBottomLeft = 0.001;
		ship_nest_pirate_ship_trigger.alphaBottomRight = 0.001;
		ship_nest_pirate_ship_trigger.body.setSize(272, 106, false);

		this.collisionMap = this.createCollisionMap(this, 801, 482, "ship_nest_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([ship_nest_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([ship_nest_pirate_ship_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		shipnest_243.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipnest_flag_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shipnest_flag_btn.on("pointerover", () => {
			shipnest_flag_btn_up.visible = false;
			shipnest_flag_btn_down_over.visible = true;
			shipnest_flag_btn_down_over.play("shipnest_flag_btn_down_over_animation_play");
		});

		shipnest_flag_btn.on("pointerout", () => {
			shipnest_flag_btn_up.visible = true;
			shipnest_flag_btn_down_over.visible = false;
			shipnest_flag_btn_down_over.stop();
		});

		shipnest_243.on("pointerover", () => {
			shipnest_255.chain();
			shipnest_255.play("shipnest_255_shipnest_243_over_play");
			shipnest_255.chain({ key: "shipnest_255_idle_play", startFrame: 0 });
			shipnest_255_3.chain();
			shipnest_255_3.play("shipnest_255_3_shipnest_243_over_play");
			shipnest_255_3.chain({ key: "shipnest_255_3_idle_play", startFrame: 0 });
			shipnest_255_4.chain();
			shipnest_255_4.play("shipnest_255_4_shipnest_243_over_play");
			shipnest_255_4.chain({ key: "shipnest_255_4_idle_play", startFrame: 0 });
			shipnest_255_5.chain();
			shipnest_255_5.play("shipnest_255_5_shipnest_243_over_play");
			shipnest_255_5.chain({ key: "shipnest_255_5_idle_play", startFrame: 0 });
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
