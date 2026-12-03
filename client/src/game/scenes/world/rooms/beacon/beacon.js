import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_TELESCOPE, SCENE_ROOM_BEACON, SCENE_ROOM_LIGHT_HOUSE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { BEACON_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"beacon_sfx_PlatformClose.mp3",
	"beacon_sfx_PlatformOpen.mp3",
	"beacon_sfx_Telescope.mp3"
];

export class BeaconScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BEACON);
	}

	init(data) {
		super.init(data);
		this.lightOn = true;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "beacon",
			paths: ["assets/world/rooms/beacon/beacon-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "beacon_walking_trigger",
			paths: ["assets/world/rooms/beacon/beacon_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/beacon/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": BEACON_ROOM_MUSIC,
			"paths": ["assets/world/rooms/beacon/beacon_room_music.mp3"]
		});
	}

	createContent() {
		// beacon_weather_effects
		const beacon_weather_effects = this.add.image(-1520, -160, "beacon", "DefineSprite_187");
		beacon_weather_effects.setOrigin(0, 0);

		// beacon_background_188
		const beacon_background_188 = this.add.image(-22.2, 425.8, "beacon", "Shape_188");
		beacon_background_188.setOrigin(0, 0);

		// beacon_background_193
		const beacon_background_193 = this.add.sprite(32.9, 346.4, "beacon", "DefineSprite_193/DefineSprite_193_0001");
		beacon_background_193.setOrigin(0, 0);

		// beacon_background_220
		const beacon_background_220 = this.add.image(24.4, 268, "beacon", "DefineSprite_220");
		beacon_background_220.setOrigin(0, 0);

		// beacon_background_223
		const beacon_background_223 = this.add.sprite(50.8, 566.7, "beacon", "DefineSprite_223/DefineSprite_223_0001");
		beacon_background_223.setOrigin(0, 0);

		// beacon_jetpack_btn
		const beacon_jetpack_btn = this.add.image(1184, 526.2, "beacon", "Shape_239");
		beacon_jetpack_btn.setOrigin(0, 0);
		beacon_jetpack_btn.alpha = 0.001;

		// beacon_jetpack_btn_up
		const beacon_jetpack_btn_up = this.add.image(1173.2, 503, "beacon", "DefineSprite_229");
		beacon_jetpack_btn_up.setOrigin(0, 0);

		// beacon_jetpack_btn_down_over
		const beacon_jetpack_btn_down_over = this.add.sprite(1173.2, 468.7, "beacon", "DefineSprite_238/DefineSprite_238_0001");
		beacon_jetpack_btn_down_over.setOrigin(0, 0);
		beacon_jetpack_btn_down_over.visible = false;

		// beacon_background_246
		const beacon_background_246 = this.add.image(161.3, 202.8, "beacon", "DefineSprite_246");
		beacon_background_246.setOrigin(0, 0);

		// beacon_telescope_btn
		const beacon_telescope_btn = this.add.image(161.3, 203, "beacon", "Shape_244");
		beacon_telescope_btn.setOrigin(0, 0);
		beacon_telescope_btn.alpha = 0.001;

		// beacon_lightlarge
		const beacon_lightlarge = this.add.sprite(337.3, -29, "beacon", "DefineSprite_337/DefineSprite_337_0001");
		beacon_lightlarge.setOrigin(0, 0);
		beacon_lightlarge.visible = false;

		// beacon_lightlarge_264
		const beacon_lightlarge_264 = this.add.image(398.1, 176.4, "beacon", "DefineSprite_264");
		beacon_lightlarge_264.setOrigin(0, 0);

		// beacon_lightlarge_332
		const beacon_lightlarge_332 = this.add.image(398.1, 176.4, "beacon", "DefineSprite_332");
		beacon_lightlarge_332.setOrigin(0, 0);
		beacon_lightlarge_332.visible = false;

		// beacon_lightlarge_305
		const beacon_lightlarge_305 = this.add.sprite(423.9, 409.2671, "beacon", "DefineSprite_305/DefineSprite_305_0001");
		beacon_lightlarge_305.setOrigin(0, 0);

		// beacon_switch_btn
		const beacon_switch_btn = this.add.image(425.3, 428.9, "beacon", "Shape_279");
		beacon_switch_btn.setOrigin(0, 0);
		beacon_switch_btn.alpha = 0.001;

		// beacon_lightlarge_319
		const beacon_lightlarge_319 = this.add.image(372.9, 165.4, "beacon", "DefineSprite_319");
		beacon_lightlarge_319.setOrigin(0, 0);

		// beacon_lightlarge_336
		const beacon_lightlarge_336 = this.add.image(372.9, 165.4, "beacon", "DefineSprite_336");
		beacon_lightlarge_336.setOrigin(0, 0);
		beacon_lightlarge_336.visible = false;

		// beacon_lightlarge_321
		const beacon_lightlarge_321 = this.add.image(337.3, -29, "beacon", "DefineSprite_321");
		beacon_lightlarge_321.setOrigin(0, 0);

		// beacon_339
		const beacon_339 = this.add.image(106, 497.2, "beacon", "DefineSprite_339");
		beacon_339.setOrigin(0, 0);

		// beacon_348
		const beacon_348 = this.add.image(20.3, 604.5, "beacon", "DefineSprite_348");
		beacon_348.setOrigin(0, 0);

		// beacon_interface
		const beacon_interface = this.add.image(239, -81, "beacon", "DefineSprite_350");
		beacon_interface.setOrigin(0, 0);

		// beacon_telescope
		const beacon_telescope = this.add.image(213.9, 387.9, "beacon", "DefineSprite_352");
		beacon_telescope.setOrigin(0, 0);
		beacon_telescope.visible = false;

		// beacon_light
		const beacon_light = this.add.image(52.3, 566.9, "beacon", "DefineSprite_354");
		beacon_light.setOrigin(0, 0);
		beacon_light.visible = false;

		// beacon_jetpack
		const beacon_jetpack = this.add.image(1185.1, 524.8, "beacon", "DefineSprite_356");
		beacon_jetpack.setOrigin(0, 0);
		beacon_jetpack.visible = false;

		// beacon_block
		const beacon_block = this.add.image(0, 0, "beacon", "DefineSprite_359");
		beacon_block.setOrigin(0, 0);
		beacon_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beacon_jetpack_btn_down_over_animation",
			"phaserAnimationKey": "beacon_jetpack_btn_down_over_animation_play",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_238/DefineSprite_238_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beacon_lightlarge_305_off_animation",
			"phaserAnimationKey": "beacon_lightlarge_305_off_animation_play",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_305/DefineSprite_305_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 5).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beacon_lightlarge_305_on_animation",
			"phaserAnimationKey": "beacon_lightlarge_305_on_animation_play",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_305/DefineSprite_305_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 20).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		beacon_lightlarge_264.visible = true;
		beacon_lightlarge_332.visible = false;
		beacon_lightlarge_305.visible = true;
		beacon_lightlarge_319.visible = true;
		beacon_lightlarge_336.visible = false;
		beacon_lightlarge_321.visible = true;
		// Creating animations ends here

		// beacon_walking_trigger
		const beacon_walking_trigger = this.physics.add.sprite(774, 449, "beacon_walking_trigger");
		beacon_walking_trigger.alpha = 0.001;
		beacon_walking_trigger.alphaTopLeft = 0.001;
		beacon_walking_trigger.alphaTopRight = 0.001;
		beacon_walking_trigger.alphaBottomLeft = 0.001;
		beacon_walking_trigger.alphaBottomRight = 0.001;
		beacon_walking_trigger.body.setSize(1520, 960, false);

		// beacon_light_house_trigger
		const beacon_light_house_trigger = this.add.rectangle(169, 567, 128, 128);
		beacon_light_house_trigger.scaleX = 0.861041044414108;
		beacon_light_house_trigger.scaleY = 0.7708025147089017;
		beacon_light_house_trigger.alpha = 0.001;
		beacon_light_house_trigger.isFilled = true;
		this.physics.add.existing(beacon_light_house_trigger);

		this.collisionMap = this.createCollisionMap(this, 774, 449, "beacon_walking_trigger");

		// beacon_jetpack_game_trigger
		const beacon_jetpack_game_trigger = this.add.rectangle(1328.1, 591, 286, 132.4);
		beacon_jetpack_game_trigger.alpha = 0.001;
		beacon_jetpack_game_trigger.isFilled = true;
		this.physics.add.existing(beacon_jetpack_game_trigger);

		// Setting triggers starts here
		this.triggers.push([beacon_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([beacon_light_house_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_LIGHT_HOUSE);
		}]);
		this.triggers.push([beacon_jetpack_game_trigger, () => {
			onGameTrigger(this, "beacon_jetpack_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		beacon_jetpack_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beacon_telescope_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beacon_switch_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, beacon_jetpack_btn, "jetpack_hint", 1326.9, 535.7);

		beacon_jetpack_btn.on("pointerover", () => {
			beacon_jetpack_btn_up.visible = false;
			beacon_jetpack_btn_down_over.visible = true;
			beacon_jetpack_btn_down_over.play("beacon_jetpack_btn_down_over_animation_play");
			this.audioManager.play("beacon_sfx_PlatformOpen");
		});

		beacon_jetpack_btn.on("pointerout", () => {
			beacon_jetpack_btn_up.visible = true;
			beacon_jetpack_btn_down_over.visible = false;
			beacon_jetpack_btn_down_over.stop();
			this.audioManager.play("beacon_sfx_PlatformClose");
		});

		beacon_telescope_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TELESCOPE);
		});

		beacon_switch_btn.on("pointerup", () => {
			this.lightOn = !this.lightOn;
			beacon_lightlarge_264.visible = this.lightOn;
			beacon_lightlarge_332.visible = !this.lightOn;
			beacon_lightlarge_319.visible = this.lightOn;
			beacon_lightlarge_336.visible = !this.lightOn;

			if(this.lightOn) {
				beacon_lightlarge_305.play("beacon_lightlarge_305_on_animation_play");
				return;
			}

			beacon_lightlarge_305.play("beacon_lightlarge_305_off_animation_play");
		});
		// All interactive events end here

		this.audioManager.play(BEACON_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
