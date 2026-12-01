import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_FOREST, SCENE_ROOM_MINE, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_SCHOOL, SCENE_ROOM_SKATE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { MINE_SHACK_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"mineshack_sfx_DoorClose.mp3",
	"mineshack_sfx_DoorOpen.mp3",
	"mineshack_sfx_LightOff.mp3",
	"mineshack_sfx_LightOn.mp3",
	"mineshack_sound_17.mp3"
];

export class MineShackScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_MINE_SHACK);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "mineshack",
			paths: ["assets/world/rooms/mineshack/mineshack-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "mine_shack_walking_trigger",
			"paths": ["assets/world/rooms/mineshack/mine_shack_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/mineshack/" + file]
			});
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: MINE_SHACK_ROOM_MUSIC,
			paths: ["assets/world/rooms/mineshack/mineshack_music.mp3"]
		});
	}

	createContent() {
		// mineshack_background
		const mineshack_background = this.add.image(-4, -4, "mineshack", "DefineSprite_305");
		mineshack_background.setOrigin(0, 0);

		// mineshack_school_exit
		const mineshack_school_exit = this.add.sprite(400.3, 279, "mineshack", "DefineSprite_312/DefineSprite_312_0001");
		mineshack_school_exit.setOrigin(0, 0);

		// mineshack_mine_exit
		const mineshack_mine_exit = this.add.sprite(943.6, 318.6, "mineshack", "DefineSprite_315/DefineSprite_315_0001");
		mineshack_mine_exit.setOrigin(0, 0);

		// mineshack_317
		const mineshack_317 = this.add.image(1392, 482.1, "mineshack", "DefineSprite_317");
		mineshack_317.setOrigin(0, 0);

		// mineshack_319
		const mineshack_319 = this.add.image(1412.8, 663.7, "mineshack", "DefineSprite_319");
		mineshack_319.setOrigin(0, 0);

		// mineshack_321
		const mineshack_321 = this.add.image(1308.7, 716.9, "mineshack", "DefineSprite_321");
		mineshack_321.setOrigin(0, 0);

		// mineshack_323
		const mineshack_323 = this.add.image(1501.9338, 877.8145, "mineshack", "DefineSprite_323");
		mineshack_323.setOrigin(0, 0);
		mineshack_323.scaleX = -1.0111;
		mineshack_323.scaleY = 1.0149;
		mineshack_323.angle = 13.7088;

		// mineshack_323_2
		const mineshack_323_2 = this.add.image(1476.3662, 837.9145, "mineshack", "DefineSprite_323");
		mineshack_323_2.setOrigin(0, 0);
		mineshack_323_2.scaleX = 1.0111;
		mineshack_323_2.scaleY = 1.0149;
		mineshack_323_2.angle = -13.7088;

		// mineshack_323_3
		const mineshack_323_3 = this.add.image(1515.7, 786.5, "mineshack", "DefineSprite_323");
		mineshack_323_3.setOrigin(0, 0);

		// mineshack_323_4
		const mineshack_323_4 = this.add.image(1398, 910.3, "mineshack", "DefineSprite_323");
		mineshack_323_4.setOrigin(0, 0);

		// mineshack_325
		const mineshack_325 = this.add.image(1017.7, 640.4, "mineshack", "DefineSprite_325");
		mineshack_325.setOrigin(0, 0);

		// mineshack_327
		const mineshack_327 = this.add.image(1027.2, 646, "mineshack", "DefineSprite_327");
		mineshack_327.setOrigin(0, 0);

		// mineshack_329
		const mineshack_329 = this.add.image(1252.7, 688.6, "mineshack", "DefineSprite_329");
		mineshack_329.setOrigin(0, 0);

		// mineshack_331
		const mineshack_331 = this.add.image(-17.8, 252.9, "mineshack", "DefineSprite_331");
		mineshack_331.setOrigin(0, 0);

		// mineshack_333
		const mineshack_333 = this.add.image(306.9, 65.8, "mineshack", "DefineSprite_333");
		mineshack_333.setOrigin(0, 0);

		// mineshack_339
		const mineshack_339 = this.add.image(-4.4, -4.6, "mineshack", "DefineSprite_339");
		mineshack_339.setOrigin(0, 0);

		// mineshack_341
		const mineshack_341 = this.add.image(-4.7, 473, "mineshack", "DefineSprite_341");
		mineshack_341.setOrigin(0, 0);

		// mineshack_343
		const mineshack_343 = this.add.image(1538.9, 797.2, "mineshack", "DefineSprite_343");
		mineshack_343.setOrigin(0, 0);

		// mineshack_345
		const mineshack_345 = this.add.image(1651.8, 693.6, "mineshack", "DefineSprite_345");
		mineshack_345.setOrigin(0, 0);
		mineshack_345.scaleX = -1.008;
		mineshack_345.scaleY = 1.0005;

		// mineshack_345_2
		const mineshack_345_2 = this.add.image(1443.4, 751.4176, "mineshack", "Merged_345");
		mineshack_345_2.setOrigin(0, 0);

		// mineshack_volleyball
		const mineshack_volleyball = this.add.sprite(1027.9, 578.2, "mineshack", "DefineSprite_352/DefineSprite_352_0001");
		mineshack_volleyball.setOrigin(0, 0);
		mineshack_volleyball.visible = false;

		// mineshack_volleyball_347
		const mineshack_volleyball_347 = this.add.image(1038.4, 796.4, "mineshack", "DefineSprite_347");
		mineshack_volleyball_347.setOrigin(0, 0);

		// mineshack_volleyball_351
		const mineshack_volleyball_351 = this.add.sprite(1027.8625, 578.1625, "mineshack", "DefineSprite_351/DefineSprite_351_0001");
		mineshack_volleyball_351.setOrigin(0, 0);
		mineshack_volleyball_351.visible = false;

		// mineshack_354
		const mineshack_354 = this.add.image(483.7, 362.9, "mineshack", "DefineSprite_354");
		mineshack_354.setOrigin(0, 0);

		// mineshack_367
		const mineshack_367 = this.add.sprite(227.1, 87.9, "mineshack", "DefineSprite_367/DefineSprite_367_0001");
		mineshack_367.setOrigin(0, 0);

		// mineshack_foregroundwallgate
		const mineshack_foregroundwallgate = this.add.image(139.8, 484.7, "mineshack", "DefineSprite_369");
		mineshack_foregroundwallgate.setOrigin(0, 0);

		// mineshack_foreground_371
		const mineshack_foreground_371 = this.add.image(1065.1, 841.3, "mineshack", "DefineSprite_371");
		mineshack_foreground_371.setOrigin(0, 0);

		// mineshack_minute_hand_thick
		const mineshack_minute_hand_thick = this.add.image(468.8, 106.5, "mineshack", "DefineSprite_374");
		mineshack_minute_hand_thick.setOrigin(0, 0);

		// mineshack_minute_hand
		const mineshack_minute_hand = this.add.image(470.2, 106.5, "mineshack", "DefineSprite_376");
		mineshack_minute_hand.setOrigin(0, 0);

		// mineshack_hour_hand_thick
		const mineshack_hour_hand_thick = this.add.image(468.8, 114.3, "mineshack", "DefineSprite_377");
		mineshack_hour_hand_thick.setOrigin(0, 0);

		// mineshack_hour_hand
		const mineshack_hour_hand = this.add.image(470.2, 114.3, "mineshack", "DefineSprite_378");
		mineshack_hour_hand.setOrigin(0, 0);

		// mineshack_interface
		const mineshack_interface = this.add.image(239, -81, "mineshack", "DefineSprite_381");
		mineshack_interface.setOrigin(0, 0);

		// mineshack_forest_btn
		const mineshack_forest_btn = this.add.image(-40, 691.5, "mineshack", "Shape_382");
		mineshack_forest_btn.setOrigin(0, 0);
		mineshack_forest_btn.alpha = 0.001;

		// mineshack_dojo_exit_btn
		const mineshack_dojo_exit_btn = this.add.image(648.1, 48.7, "mineshack", "Shape_384");
		mineshack_dojo_exit_btn.setOrigin(0, 0);
		mineshack_dojo_exit_btn.alpha = 0.001;

		// mineshack_skatepark_exit_btn
		const mineshack_skatepark_exit_btn = this.add.image(1143.6, 208.9, "mineshack", "Shape_386");
		mineshack_skatepark_exit_btn.setOrigin(0, 0);
		mineshack_skatepark_exit_btn.alpha = 0.001;

		// mineshack_school_exit_btn
		const mineshack_school_exit_btn = this.add.image(403.9, 284, "mineshack", "Shape_388");
		mineshack_school_exit_btn.setOrigin(0, 0);
		mineshack_school_exit_btn.alpha = 0.001;

		// mineshack_mine_exit_btn
		const mineshack_mine_exit_btn = this.add.image(926, 251.5, "mineshack", "Shape_390");
		mineshack_mine_exit_btn.setOrigin(0, 0);
		mineshack_mine_exit_btn.alpha = 0.001;

		// mineshack_mine_sign
		const mineshack_mine_sign = this.add.sprite(943.1, 258.9, "mineshack", "DefineSprite_397/DefineSprite_397_0001");
		mineshack_mine_sign.setOrigin(0, 0);

		// mineshack_cpu_text
		const mineshack_cpu_text = this.add.sprite(144.5, 505.7, "mineshack", "DefineSprite_403/DefineSprite_403_0001");
		mineshack_cpu_text.setOrigin(0, 0);

		// mineshack_block
		const mineshack_block = this.add.image(0, 0, "mineshack", "DefineSprite_405");
		mineshack_block.setOrigin(0, 0);
		mineshack_block.visible = false;

		// mineshack_cpu_trigger
		const mineshack_cpu_trigger = this.add.image(357.3, 347.8, "mineshack", "DefineSprite_407");
		mineshack_cpu_trigger.setOrigin(0, 0);
		mineshack_cpu_trigger.visible = false;

		// mineshack_mine_trigger
		const mineshack_mine_trigger = this.add.image(865, 386.5, "mineshack", "DefineSprite_409");
		mineshack_mine_trigger.setOrigin(0, 0);
		mineshack_mine_trigger.visible = false;

		// mineshack_forest_trigger
		const mineshack_forest_trigger = this.add.image(-22.1, 704.2, "mineshack", "DefineSprite_411");
		mineshack_forest_trigger.setOrigin(0, 0);
		mineshack_forest_trigger.visible = false;

		// mineshack_dojo_trigger
		const mineshack_dojo_trigger = this.add.image(627.8, 287.3, "mineshack", "DefineSprite_413");
		mineshack_dojo_trigger.setOrigin(0, 0);
		mineshack_dojo_trigger.visible = false;

		// mineshack_volleyball_atrigger
		const mineshack_volleyball_atrigger = this.add.image(1055.9, 662.8, "mineshack", "DefineSprite_415");
		mineshack_volleyball_atrigger.setOrigin(0, 0);
		mineshack_volleyball_atrigger.visible = false;

		// mineshack_volleyball_btrigger
		const mineshack_volleyball_btrigger = this.add.image(913.8, 783.7, "mineshack", "DefineSprite_417");
		mineshack_volleyball_btrigger.setOrigin(0, 0);
		mineshack_volleyball_btrigger.visible = false;

		// mineshack_skate_park_trigger
		const mineshack_skate_park_trigger = this.add.image(1142.3, 403.2, "mineshack", "DefineSprite_419");
		mineshack_skate_park_trigger.setOrigin(0, 0);
		mineshack_skate_park_trigger.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mineshack_367_animation",
			"phaserAnimationKey": "mineshack_367_animation_play",
			"textureKey": "mineshack",
			"framePrefix": "DefineSprite_367/DefineSprite_367_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		mineshack_volleyball_347.visible = true;
		mineshack_volleyball_351.visible = false;
		mineshack_367.play("mineshack_367_animation_play");
		// Creating animations ends here

		// mine_shack_walking_trigger
		const mine_shack_walking_trigger = this.physics.add.sprite(760, 482, "mine_shack_walking_trigger");
		mine_shack_walking_trigger.alpha = 0.001;
		mine_shack_walking_trigger.alphaTopLeft = 0.001;
		mine_shack_walking_trigger.alphaTopRight = 0.001;
		mine_shack_walking_trigger.alphaBottomLeft = 0.001;
		mine_shack_walking_trigger.alphaBottomRight = 0.001;
		mine_shack_walking_trigger.body.setSize(1520, 960, false);

		// mine_shack_forest_trigger
		const mine_shack_forest_trigger = this.add.rectangle(199, 810, 128, 128);
		mine_shack_forest_trigger.scaleX = 1.0521910068903717;
		mine_shack_forest_trigger.scaleY = 1.4088731710193558;
		mine_shack_forest_trigger.alpha = 0.001;
		mine_shack_forest_trigger.isFilled = true;
		this.physics.add.existing(mine_shack_forest_trigger);

		// mine_shack_mine_trigger
		const mine_shack_mine_trigger = this.add.rectangle(1019, 390, 128, 128);
		mine_shack_mine_trigger.scaleX = 0.6476194669143516;
		mine_shack_mine_trigger.scaleY = 0.4912898748547185;
		mine_shack_mine_trigger.alpha = 0.001;
		mine_shack_mine_trigger.isFilled = true;
		this.physics.add.existing(mine_shack_mine_trigger);

		// mine_shack_dojo_courtyard_trigger
		const mine_shack_dojo_courtyard_trigger = this.add.rectangle(780, 319, 128, 128);
		mine_shack_dojo_courtyard_trigger.scaleX = 1.0260727677057497;
		mine_shack_dojo_courtyard_trigger.scaleY = 0.4932207044490308;
		mine_shack_dojo_courtyard_trigger.alpha = 0.001;
		mine_shack_dojo_courtyard_trigger.isFilled = true;
		this.physics.add.existing(mine_shack_dojo_courtyard_trigger);

		// mine_shack_school_trigger
		const mine_shack_school_trigger = this.add.rectangle(529, 376, 128, 128);
		mine_shack_school_trigger.scaleX = 0.829960439316069;
		mine_shack_school_trigger.scaleY = 0.4932207044490308;
		mine_shack_school_trigger.alpha = 0.001;
		mine_shack_school_trigger.isFilled = true;
		this.physics.add.existing(mine_shack_school_trigger);

		// mine_shack_skate_park_trigger
		const mine_shack_skate_park_trigger = this.add.rectangle(1413, 361, 128, 128);
		mine_shack_skate_park_trigger.scaleX = 1.0521910068903717;
		mine_shack_skate_park_trigger.scaleY = 1.4088731710193558;
		mine_shack_skate_park_trigger.alpha = 0.001;
		mine_shack_skate_park_trigger.isFilled = true;
		this.physics.add.existing(mine_shack_skate_park_trigger);

		this.collisionMap = this.createCollisionMap(this, 760, 482, "mine_shack_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([mine_shack_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([mine_shack_forest_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST);
		}]);

		this.triggers.push([mine_shack_mine_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE);
		}]);

		this.triggers.push([mine_shack_dojo_courtyard_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO_COURTYARD);
		}]);

		this.triggers.push([mine_shack_school_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL);
		}]);

		this.triggers.push([mine_shack_skate_park_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKATE_PARK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		mineshack_forest_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		mineshack_dojo_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		mineshack_skatepark_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		mineshack_school_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineshack_mine_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		mineshack_school_exit_btn.on("pointerout", () => {
			this.audioManager.play("mineshack_sfx_DoorClose");
			mineshack_school_exit.setFrame("DefineSprite_312/DefineSprite_312_0001");
		});

		mineshack_school_exit_btn.on("pointerover", () => {
			this.audioManager.play("mineshack_sfx_DoorOpen");
			mineshack_school_exit.setFrame("DefineSprite_312/DefineSprite_312_0002");
		});

		mineshack_mine_exit_btn.on("pointerout", () => {
			this.audioManager.play("mineshack_sfx_LightOff");
			mineshack_mine_exit.setFrame("DefineSprite_315/DefineSprite_315_0001");
		});

		mineshack_mine_exit_btn.on("pointerover", () => {
			this.audioManager.play("mineshack_sfx_LightOn");
			mineshack_mine_exit.setFrame("DefineSprite_315/DefineSprite_315_0002");
		});
		// All interactive events end here

		this.audioManager.play(MINE_SHACK_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
