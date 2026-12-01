import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BEACH, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_NEST } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PIRATE_SHIP_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"pirateship_sfx_DoorClose.mp3",
	"pirateship_sfx_DoorOpen.mp3",
	"pirateship_sound_273.mp3"
];

export class PirateShipScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PIRATE_SHIP);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pirateship",
			paths: ["assets/world/rooms/pirateship/pirateship-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "pirateship_walking_trigger",
			paths: ["assets/world/rooms/pirateship/pirateship_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "pirateship_walking_trigger",
			"paths": ["assets/world/rooms/pirateship/pirate_ship_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pirateship/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PIRATE_SHIP_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pirateship/${PIRATE_SHIP_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pirateship_weather_effects
		const pirateship_weather_effects = this.add.image(-1520, -160, "pirateship", "DefineSprite_172");
		pirateship_weather_effects.setOrigin(0, 0);

		// pirateship_background_201
		const pirateship_background_201 = this.add.image(-20, 64, "pirateship", "DefineSprite_201");
		pirateship_background_201.setOrigin(0, 0);

		// pirateship_flag_202
		const pirateship_flag_202 = this.add.image(294, 19.8, "pirateship", "Shape_202");
		pirateship_flag_202.setOrigin(0, 0);

		// pirateship_flag_btn
		const pirateship_flag_btn = this.add.image(143.5, 36.2, "pirateship", "Shape_217");
		pirateship_flag_btn.setOrigin(0, 0);
		pirateship_flag_btn.alpha = 0.001;

		// pirateship_flag_btn_up
		const pirateship_flag_btn_up = this.add.image(143.5, 35.2, "pirateship", "Shape_203");
		pirateship_flag_btn_up.setOrigin(0, 0);

		// pirateship_flag_btn_down_over
		const pirateship_flag_btn_down_over = this.add.sprite(140.7, 34.7, "pirateship", "DefineSprite_216/DefineSprite_216_0001");
		pirateship_flag_btn_down_over.setOrigin(0, 0);
		pirateship_flag_btn_down_over.visible = false;

		// pirateship_232
		const pirateship_232 = this.add.image(204.3, 185.5, "pirateship", "pirateship_232_idle_0001");
		pirateship_232.setOrigin(0, 0);

		// pirateship_232_2
		const pirateship_232_2 = this.add.sprite(236.0748, 232.574, "pirateship", "pirateship_232_2_idle_0001");
		pirateship_232_2.setOrigin(0, 0);

		// pirateship_232_2_cover
		const pirateship_232_2_cover = this.add.image(236.5, 232.7, "pirateship", "pirateship_232_2_cover_idle_0001");
		pirateship_232_2_cover.setOrigin(0, 0);

		// pirateship_234
		const pirateship_234 = this.add.image(1320.1, 326.9, "pirateship", "DefineSprite_234");
		pirateship_234.setOrigin(0, 0);

		// pirateship_236
		const pirateship_236 = this.add.image(1329, 310.2, "pirateship", "DefineSprite_236");
		pirateship_236.setOrigin(0, 0);

		// pirateship_200
		const pirateship_200 = this.add.image(127.6399, 312.3043, "pirateship", "DefineSprite_200");
		pirateship_200.setOrigin(0, 0);

		// pirateship_200_2
		const pirateship_200_2 = this.add.image(115.6399, 245.3043, "pirateship", "DefineSprite_200");
		pirateship_200_2.setOrigin(0, 0);

		// pirateship_190
		const pirateship_190 = this.add.image(82.1914, 374.2251, "pirateship", "DefineSprite_190");
		pirateship_190.setOrigin(0, 0);
		pirateship_190.scaleX = 1.0051;
		pirateship_190.scaleY = 1.0076;
		pirateship_190.angle = -5.7689;

		// pirateship_186
		const pirateship_186 = this.add.image(54.2914, 429.8251, "pirateship", "DefineSprite_186");
		pirateship_186.setOrigin(0, 0);
		pirateship_186.scaleX = 1.1846;
		pirateship_186.scaleY = 1.1918;
		pirateship_186.angle = -5.7689;

		// pirateship_192
		const pirateship_192 = this.add.image(98.4, 346.1, "pirateship", "DefineSprite_192");
		pirateship_192.setOrigin(0, 0);

		// pirateship_192_2
		const pirateship_192_2 = this.add.image(130.4, 228.1, "pirateship", "DefineSprite_192");
		pirateship_192_2.setOrigin(0, 0);

		// pirateship_192_3
		const pirateship_192_3 = this.add.image(128.4, 207.1, "pirateship", "DefineSprite_192");
		pirateship_192_3.setOrigin(0, 0);

		// pirateship_244
		const pirateship_244 = this.add.image(-5.3, 397.6, "pirateship", "DefineSprite_244");
		pirateship_244.setOrigin(0, 0);

		// pirateship_246
		const pirateship_246 = this.add.image(324.2, 331, "pirateship", "DefineSprite_246");
		pirateship_246.setOrigin(0, 0);

		// pirateship_249
		const pirateship_249 = this.add.image(673.2, 84.3, "pirateship", "DefineSprite_249");
		pirateship_249.setOrigin(0, 0);

		// pirateship_doorwall
		const pirateship_doorwall = this.add.sprite(373.5, 359.8, "pirateship", "DefineSprite_264/DefineSprite_264_0001");
		pirateship_doorwall.setOrigin(0, 0);

		// pirateship_shiphold_btn
		const pirateship_shiphold_btn = this.add.image(464.1, 423.7, "pirateship", "Shape_257");
		pirateship_shiphold_btn.setOrigin(0, 0);
		pirateship_shiphold_btn.alpha = 0.001;

		// pirateship_shiphold_btn_down_over
		const pirateship_shiphold_btn_down_over = this.add.image(461, 423, "pirateship", "Shape_253");
		pirateship_shiphold_btn_down_over.setOrigin(0, 0);
		pirateship_shiphold_btn_down_over.visible = false;

		// pirateship_shiphold_btn_up
		const pirateship_shiphold_btn_up = this.add.image(465, 418.3, "pirateship", "Shape_252");
		pirateship_shiphold_btn_up.setOrigin(0, 0);

		// pirateship_shiphold_btn_down_over_2
		const pirateship_shiphold_btn_down_over_2 = this.add.image(470.1, 369.6, "pirateship", "Shape_254");
		pirateship_shiphold_btn_down_over_2.setOrigin(0, 0);
		pirateship_shiphold_btn_down_over_2.visible = false;

		// pirateship_shiphold_btn_down_over_3
		const pirateship_shiphold_btn_down_over_3 = this.add.image(428.6, 507.1, "pirateship", "Shape_255");
		pirateship_shiphold_btn_down_over_3.setOrigin(0, 0);
		pirateship_shiphold_btn_down_over_3.visible = false;

		// pirateship_shiphold_btn_down_over_4
		const pirateship_shiphold_btn_down_over_4 = this.add.image(494.4, 421.2, "pirateship", "Shape_256");
		pirateship_shiphold_btn_down_over_4.setOrigin(0, 0);
		pirateship_shiphold_btn_down_over_4.visible = false;

		// pirateship_267
		const pirateship_267 = this.add.image(1038.5, 344, "pirateship", "DefineSprite_267");
		pirateship_267.setOrigin(0, 0);

		// pirateship_foreground
		const pirateship_foreground = this.add.image(446.6, -20, "pirateship", "pirateship_foreground_idle_0001");
		pirateship_foreground.setOrigin(0, 0);

		// pirateship_foreground_2
		const pirateship_foreground_2 = this.add.sprite(418.8, 61.0796, "pirateship", "pirateship_foreground_2_idle_0001");
		pirateship_foreground_2.setOrigin(0, 0);

		// pirateship_foreground_3
		const pirateship_foreground_3 = this.add.sprite(485.1427, 79.4498, "pirateship", "pirateship_foreground_3_idle_0001");
		pirateship_foreground_3.setOrigin(0, 0);

		// pirateship_ladder_btn
		const pirateship_ladder_btn = this.add.image(699.9, -6.0146, "pirateship", "Shape_290");
		pirateship_ladder_btn.setOrigin(0, 0);
		pirateship_ladder_btn.scaleY = 1.0001;
		pirateship_ladder_btn.alpha = 0.001;

		// pirateship_ladder_btn_down_over_up
		const pirateship_ladder_btn_down_over_up = this.add.image(760.9, 130.4, "pirateship", "Shape_271");
		pirateship_ladder_btn_down_over_up.setOrigin(0, 0);
		pirateship_ladder_btn_down_over_up.scaleY = 1.0001;

		// pirateship_ladder_btn_down_over
		const pirateship_ladder_btn_down_over = this.add.sprite(771.1, -80.2225, "pirateship", "DefineSprite_289/DefineSprite_289_0001");
		pirateship_ladder_btn_down_over.setOrigin(0, 0);
		pirateship_ladder_btn_down_over.scaleY = 1.0001;
		pirateship_ladder_btn_down_over.visible = false;

		// pirateship_block
		const pirateship_block = this.add.image(0, 0, "pirateship", "DefineSprite_320");
		pirateship_block.setOrigin(0, 0);
		pirateship_block.visible = false;

		// pirateship_beach
		const pirateship_beach = this.add.image(831.1998, 677.9, "pirateship", "DefineSprite_322");
		pirateship_beach.setOrigin(0, 0);
		pirateship_beach.scaleX = 1.6667;
		pirateship_beach.scaleY = 0.6;
		pirateship_beach.visible = false;

		// pirateship_shiphold
		const pirateship_shiphold = this.add.image(454, 426, "pirateship", "DefineSprite_324");
		pirateship_shiphold.setOrigin(0, 0);
		pirateship_shiphold.visible = false;

		// pirateship_interface
		const pirateship_interface = this.add.image(239, -81, "pirateship", "DefineSprite_327");
		pirateship_interface.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_flag_btn_down_over_animation",
			"phaserAnimationKey": "pirateship_flag_btn_down_over_animation_play",
			"textureKey": "pirateship",
			"framePrefix": "DefineSprite_216/DefineSprite_216_",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_232_2_idle",
			"phaserAnimationKey": "pirateship_232_2_idle_play",
			"textureKey": "pirateship",
			"framePrefix": "pirateship_232_2_idle_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_foreground_2_idle",
			"phaserAnimationKey": "pirateship_foreground_2_idle_play",
			"textureKey": "pirateship",
			"framePrefix": "pirateship_foreground_2_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_foreground_3_idle",
			"phaserAnimationKey": "pirateship_foreground_3_idle_play",
			"textureKey": "pirateship",
			"framePrefix": "pirateship_foreground_3_idle_",
			"frames": Array.from({ length: 468 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pirateship_ladder_btn_down_over_animation",
			"phaserAnimationKey": "pirateship_ladder_btn_down_over_animation_play",
			"textureKey": "pirateship",
			"framePrefix": "DefineSprite_289/DefineSprite_289_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		pirateship_232_2.play("pirateship_232_2_idle_play");
		pirateship_foreground_2.play("pirateship_foreground_2_idle_play");
		pirateship_foreground_3.play("pirateship_foreground_3_idle_play");
		// Creating animations ends here

		// pirate_ship_walking_trigger_png
		const pirate_ship_walking_trigger_png = this.physics.add.sprite(752, 479, "pirateship_walking_trigger");
		pirate_ship_walking_trigger_png.alpha = 0.001;
		pirate_ship_walking_trigger_png.alphaTopLeft = 0.001;
		pirate_ship_walking_trigger_png.alphaTopRight = 0.001;
		pirate_ship_walking_trigger_png.alphaBottomLeft = 0.001;
		pirate_ship_walking_trigger_png.alphaBottomRight = 0.001;
		pirate_ship_walking_trigger_png.body.setSize(1520, 960, false);

		// pirate_ship_beach_trigger_png
		const pirate_ship_beach_trigger_png = this.physics.add.sprite(932, 754, "pirateship", "Trigger_pirate_ship_beach_trigger");
		pirate_ship_beach_trigger_png.alpha = 0.001;
		pirate_ship_beach_trigger_png.alphaTopLeft = 0.001;
		pirate_ship_beach_trigger_png.alphaTopRight = 0.001;
		pirate_ship_beach_trigger_png.alphaBottomLeft = 0.001;
		pirate_ship_beach_trigger_png.alphaBottomRight = 0.001;
		pirate_ship_beach_trigger_png.body.setSize(196, 130, false);

		// pirate_ship_ship_hold_trigger
		const pirate_ship_ship_hold_trigger = this.physics.add.sprite(566, 498, "pirateship", "Trigger_pirate_ship_downstairs_dooor0004");
		pirate_ship_ship_hold_trigger.scaleX = 0.7901368990342308;
		pirate_ship_ship_hold_trigger.scaleY = 0.6262167817963906;
		pirate_ship_ship_hold_trigger.alpha = 0.001;
		pirate_ship_ship_hold_trigger.alphaTopLeft = 0.001;
		pirate_ship_ship_hold_trigger.alphaTopRight = 0.001;
		pirate_ship_ship_hold_trigger.alphaBottomLeft = 0.001;
		pirate_ship_ship_hold_trigger.alphaBottomRight = 0.001;
		pirate_ship_ship_hold_trigger.body.setSize(225, 206, false);

		this.collisionMap = this.createCollisionMap(this, 752, 479, "pirateship_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([pirate_ship_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pirate_ship_beach_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH);
		}]);

		this.triggers.push([pirate_ship_ship_hold_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_HOLD);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pirateship_flag_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pirateship_shiphold_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pirateship_ladder_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pirateship_flag_btn.on("pointerover", () => {
			pirateship_flag_btn_up.visible = false;
			pirateship_flag_btn_down_over.visible = true;
			pirateship_flag_btn_down_over.play("pirateship_flag_btn_down_over_animation_play");
		});

		pirateship_flag_btn.on("pointerout", () => {
			pirateship_flag_btn_up.visible = true;
			pirateship_flag_btn_down_over.visible = false;
			pirateship_flag_btn_down_over.stop();
		});

		pirateship_shiphold_btn.on("pointerover", () => {
			pirateship_shiphold_btn_up.visible = false;
			pirateship_shiphold_btn_down_over.visible = true;
			pirateship_shiphold_btn_down_over_2.visible = true;
			pirateship_shiphold_btn_down_over_3.visible = true;
			pirateship_shiphold_btn_down_over_4.visible = true;
			this.audioManager.play("pirateship_sfx_DoorOpen");
		});

		pirateship_shiphold_btn.on("pointerout", () => {
			pirateship_shiphold_btn_up.visible = true;
			pirateship_shiphold_btn_down_over.visible = false;
			pirateship_shiphold_btn_down_over_2.visible = false;
			pirateship_shiphold_btn_down_over_3.visible = false;
			pirateship_shiphold_btn_down_over_4.visible = false;
			this.audioManager.play("pirateship_sfx_DoorClose");
		});

		pirateship_ladder_btn.on("pointerover", () => {
			pirateship_ladder_btn_down_over.visible = true;
			pirateship_ladder_btn_down_over.play("pirateship_ladder_btn_down_over_animation_play");
			this.audioManager.play("pirateship_sound_273");
		});

		pirateship_ladder_btn.on("pointerout", () => {
			pirateship_ladder_btn_down_over.visible = false;
			pirateship_ladder_btn_down_over.stop();
		});

		pirateship_ladder_btn.on("pointerup", () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_NEST);
		});
		// All interactive events end here

		this.audioManager.play(PIRATE_SHIP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
