import { createAnimation } from "../../../../../../animations/animations";
import { addHint } from "../../../../hintHelper";
import { ASSET_TYPES } from "../../../../../assets/assetTypes";
import { RoomScene } from "../../RoomScene";
import { SCENE_CATALOG_NINJA, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_SNOW_DOJO } from "../../../../sceneNames";
import { onJoinRoomTrigger } from "../../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../../triggers/walkingTrigger";
import { DOJO_SNOW_ROOM_MUSIC } from "../../../../../audio/audioConstants";
import { onGameTrigger } from "../../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"snowdojo_sfx_BridgeBounce.mp3",
	"snowdojo_sfx_LightOff.mp3",
	"snowdojo_sfx_LightOn.mp3",
	"snowdojo_sound_274.mp3"
];

export class SnowDojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SNOW_DOJO);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "snowdojo",
			paths: ["assets/world/rooms/dojo/snowdojo/snowdojo-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "snow_dojo_walking_trigger",
			"paths": ["assets/world/rooms/dojo/snowdojo/snow_dojo_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/dojo/snowdojo/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DOJO_SNOW_ROOM_MUSIC,
			"paths": [`assets/world/rooms/dojo/snowdojo/${DOJO_SNOW_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// snowdojo_weather_effects
		const snowdojo_weather_effects = this.add.image(-1532.1, -145.1, "snowdojo", "DefineSprite_118");
		snowdojo_weather_effects.setOrigin(0, 0);

		// snowdojo_background_128
		const snowdojo_background_128 = this.add.image(-36, -58.7, "snowdojo", "DefineSprite_128");
		snowdojo_background_128.setOrigin(0, 0);

		// snowdojo_bridge
		const snowdojo_bridge = this.add.sprite(842.3, 266.5, "snowdojo", "snowdojo_bridge_idle_0001");
		snowdojo_bridge.setOrigin(0, 0);

		// snowdojo_background_259
		const snowdojo_background_259 = this.add.image(-27.2, -7.2, "snowdojo", "DefineSprite_259");
		snowdojo_background_259.setOrigin(0, 0);

		// snowdojo_tusk_door
		const snowdojo_tusk_door = this.add.sprite(-604.2, -221.6, "snowdojo", "DefineSprite_305/DefineSprite_305_0001");
		snowdojo_tusk_door.setOrigin(0, 0);
		snowdojo_tusk_door.visible = false;

		// snowdojo_tusk_door_261
		const snowdojo_tusk_door_261 = this.add.image(114.4, 142.5, "snowdojo", "DefineSprite_261");
		snowdojo_tusk_door_261.setOrigin(0, 0);

		// snowdojo_tusk_door_304
		const snowdojo_tusk_door_304 = this.add.sprite(114.4, 142.5, "snowdojo", "DefineSprite_304/DefineSprite_304_0001");
		snowdojo_tusk_door_304.setOrigin(0, 0);
		snowdojo_tusk_door_304.visible = false;

		// snowdojo_tusk_btn
		const snowdojo_tusk_btn = this.add.image(-604.2, -215.3, "snowdojo", "Shape_264");
		snowdojo_tusk_btn.setOrigin(0, 0);
		snowdojo_tusk_btn.alpha = 0.001;

		// snowdojo_tusk_btn_down_over
		const snowdojo_tusk_btn_down_over = this.add.image(-596.9, -221.6, "snowdojo", "DefineSprite_263");
		snowdojo_tusk_btn_down_over.setOrigin(0, 0);
		snowdojo_tusk_btn_down_over.visible = false;

		// snowdojo_tusk_door_303
		const snowdojo_tusk_door_303 = this.add.image(-58.3, 26.5, "snowdojo", "DefineSprite_303");
		snowdojo_tusk_door_303.setOrigin(0, 0);

		// snowdojo_mound_309
		const snowdojo_mound_309 = this.add.image(-44.9, 302.5, "snowdojo", "DefineSprite_309");
		snowdojo_mound_309.setOrigin(0, 0);

		// snowdojo_dojo_btn
		const snowdojo_dojo_btn = this.add.image(-28.7, 508.7, "snowdojo", "Shape_312");
		snowdojo_dojo_btn.setOrigin(0, 0);
		snowdojo_dojo_btn.alpha = 0.001;

		// snowdojo_dojo_btn_down_over
		const snowdojo_dojo_btn_down_over = this.add.image(23.5, 551.4, "snowdojo", "DefineSprite_311");
		snowdojo_dojo_btn_down_over.setOrigin(0, 0);
		snowdojo_dojo_btn_down_over.visible = false;

		// snowdojo_mound_318
		const snowdojo_mound_318 = this.add.image(145, 623, "snowdojo", "DefineSprite_318");
		snowdojo_mound_318.setOrigin(0, 0);

		// snowdojo_321
		const snowdojo_321 = this.add.image(668.4, 445.8, "snowdojo", "DefineSprite_321");
		snowdojo_321.setOrigin(0, 0);

		// snowdojo_323
		const snowdojo_323 = this.add.image(885.3, 546.1, "snowdojo", "DefineSprite_323");
		snowdojo_323.setOrigin(0, 0);

		// snowdojo_game_btn
		const snowdojo_game_btn = this.add.image(1055.2, 364.7, "snowdojo", "Shape_326");
		snowdojo_game_btn.setOrigin(0, 0);
		snowdojo_game_btn.alpha = 0.001;

		// snowdojo_game_btn_up
		const snowdojo_game_btn_up = this.add.image(1097.3, 406.2, "snowdojo", "Shape_324");
		snowdojo_game_btn_up.setOrigin(0, 0);

		// snowdojo_game_btn_down_over
		const snowdojo_game_btn_down_over = this.add.image(1089.7, 392.6, "snowdojo", "Shape_325");
		snowdojo_game_btn_down_over.setOrigin(0, 0);
		snowdojo_game_btn_down_over.visible = false;

		// snowdojo_foreground
		const snowdojo_foreground = this.add.image(-38.7, 624.9, "snowdojo", "DefineSprite_335");
		snowdojo_foreground.setOrigin(0, 0);

		// snowdojo_game_btn_2
		const snowdojo_game_btn_2 = this.add.image(820.4, 230.1, "snowdojo", "Shape_336");
		snowdojo_game_btn_2.setOrigin(0, 0);
		snowdojo_game_btn_2.alpha = 0.001;

		// snowdojo_cardicon_btn
		const snowdojo_cardicon_btn = this.add.image(1342.4, 820.3003, "snowdojo", "Shape_364");
		snowdojo_cardicon_btn.setOrigin(0, 0);
		snowdojo_cardicon_btn.scaleY = 1.001;
		snowdojo_cardicon_btn.alpha = 0.001;

		// snowdojo_cardicon_btn_up
		const snowdojo_cardicon_btn_up = this.add.image(1350.9, 821.7017, "snowdojo", "DefineSprite_361");
		snowdojo_cardicon_btn_up.setOrigin(0, 0);
		snowdojo_cardicon_btn_up.scaleX = 0.7;
		snowdojo_cardicon_btn_up.scaleY = 0.7007;

		// snowdojo_cardicon_btn_down_over
		const snowdojo_cardicon_btn_down_over = this.add.image(1344.67, 819.2493, "snowdojo", "DefineSprite_363");
		snowdojo_cardicon_btn_down_over.setOrigin(0, 0);
		snowdojo_cardicon_btn_down_over.scaleX = 0.7;
		snowdojo_cardicon_btn_down_over.scaleY = 0.7007;
		snowdojo_cardicon_btn_down_over.visible = false;

		// snowdojo_ninja_btn
		const snowdojo_ninja_btn = this.add.image(1319.3, 687.4707, "snowdojo", "Shape_372");
		snowdojo_ninja_btn.setOrigin(0, 0);
		snowdojo_ninja_btn.scaleY = 1.001;
		snowdojo_ninja_btn.alpha = 0.001;

		// snowdojo_ninja_btn_up
		const snowdojo_ninja_btn_up = this.add.image(1360.2, 687.2705, "snowdojo", "DefineSprite_367");
		snowdojo_ninja_btn_up.setOrigin(0, 0);
		snowdojo_ninja_btn_up.scaleY = 1.001;

		// snowdojo_ninja_btn_down_over
		const snowdojo_ninja_btn_down_over = this.add.image(1319.3, 687.2705, "snowdojo", "DefineSprite_371");
		snowdojo_ninja_btn_down_over.setOrigin(0, 0);
		snowdojo_ninja_btn_down_over.scaleY = 1.001;
		snowdojo_ninja_btn_down_over.visible = false;

		// snowdojo_ninja_btn_up_2
		const snowdojo_ninja_btn_up_2 = this.add.image(1379.7672, 695.5527, "snowdojo", "Text_369");
		snowdojo_ninja_btn_up_2.setOrigin(0, 0);

		// snowdojo_bridge_director
		const snowdojo_bridge_director = this.add.sprite(858.5, -101.5, "snowdojo", "snowdojo_bridge_director_idle_0001");
		snowdojo_bridge_director.setOrigin(0, 0);

		// snowdojo_tusk
		const snowdojo_tusk = this.add.image(185.5, 374.8, "snowdojo", "DefineSprite_390");
		snowdojo_tusk.setOrigin(0, 0);
		snowdojo_tusk.visible = false;

		// snowdojo_dojo
		const snowdojo_dojo = this.add.image(3.4, 686.6, "snowdojo", "DefineSprite_392");
		snowdojo_dojo.setOrigin(0, 0);
		snowdojo_dojo.visible = false;

		// snowdojo_game
		const snowdojo_game = this.add.image(832.7, 360, "snowdojo", "DefineSprite_394");
		snowdojo_game.setOrigin(0, 0);
		snowdojo_game.visible = false;

		// snowdojo_block
		const snowdojo_block = this.add.image(0, 0, "snowdojo", "DefineSprite_397");
		snowdojo_block.setOrigin(0, 0);
		snowdojo_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowdojo_bridge_idle",
			"phaserAnimationKey": "snowdojo_bridge_idle_play",
			"textureKey": "snowdojo",
			"framePrefix": "snowdojo_bridge_idle_",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowdojo_bridge_game_btn_over",
			"phaserAnimationKey": "snowdojo_bridge_game_btn_over_play",
			"textureKey": "snowdojo",
			"framePrefix": "snowdojo_bridge_game_btn_over_",
			"frames": Array.from({ length: 36 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowdojo_bridge_director_idle",
			"phaserAnimationKey": "snowdojo_bridge_director_idle_play",
			"textureKey": "snowdojo",
			"framePrefix": "snowdojo_bridge_director_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowdojo_bridge_director_game_btn_over",
			"phaserAnimationKey": "snowdojo_bridge_director_game_btn_over_play",
			"textureKey": "snowdojo",
			"framePrefix": "snowdojo_bridge_director_game_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		snowdojo_bridge.play("snowdojo_bridge_idle_play");
		snowdojo_tusk_door_261.visible = true;
		snowdojo_tusk_door_304.visible = false;
		snowdojo_tusk_door_303.visible = true;
		// Creating animations ends here

		// snow_dojo_walking_trigger_png
		const snow_dojo_walking_trigger_png = this.physics.add.sprite(759, 481, "snow_dojo_walking_trigger");
		snow_dojo_walking_trigger_png.alpha = 0.001;
		snow_dojo_walking_trigger_png.alphaTopLeft = 0.001;
		snow_dojo_walking_trigger_png.alphaTopRight = 0.001;
		snow_dojo_walking_trigger_png.alphaBottomLeft = 0.001;
		snow_dojo_walking_trigger_png.alphaBottomRight = 0.001;
		snow_dojo_walking_trigger_png.body.setSize(1520, 960, false);

		// snow_dojo_dojo_trigger
		const snow_dojo_dojo_trigger = this.physics.add.sprite(40, 663, "snowdojo", "Trigger_snow_dojo_dojo_trigger");
		snow_dojo_dojo_trigger.alpha = 0.001;
		snow_dojo_dojo_trigger.alphaTopLeft = 0.001;
		snow_dojo_dojo_trigger.alphaTopRight = 0.001;
		snow_dojo_dojo_trigger.alphaBottomLeft = 0.001;
		snow_dojo_dojo_trigger.alphaBottomRight = 0.001;
		snow_dojo_dojo_trigger.body.setSize(248, 147, false);

		this.collisionMap = this.createCollisionMap(this, 759, 481, "snow_dojo_walking_trigger");

		// snowdojo_card_jitsu_snow_game_trigger
		const snowdojo_card_jitsu_snow_game_trigger = this.add.rectangle(949.5, 410.4, 233.6, 100.7);
		snowdojo_card_jitsu_snow_game_trigger.alpha = 0.001;
		snowdojo_card_jitsu_snow_game_trigger.isFilled = true;
		this.physics.add.existing(snowdojo_card_jitsu_snow_game_trigger);

		// snowdojo_tusk_battle_game_trigger
		const snowdojo_tusk_battle_game_trigger = this.add.rectangle(295.7, 437.9, 220.4, 126.1);
		snowdojo_tusk_battle_game_trigger.alpha = 0.001;
		snowdojo_tusk_battle_game_trigger.isFilled = true;
		this.physics.add.existing(snowdojo_tusk_battle_game_trigger);

		// Setting triggers starts here
		this.triggers.push([snow_dojo_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([snow_dojo_dojo_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO);
		}]);
		this.triggers.push([snowdojo_card_jitsu_snow_game_trigger, () => {
			onGameTrigger(this, "snowdojo_card_jitsu_snow_game_trigger");
		}]);

		this.triggers.push([snowdojo_tusk_battle_game_trigger, () => {
			onGameTrigger(this, "snowdojo_tusk_battle_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		snowdojo_tusk_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojo_dojo_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojo_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojo_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojo_cardicon_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojo_ninja_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, snowdojo_game_btn_2, "w.app.hint.cjsnow", 952.4, 279.9);
		addHint(this, snowdojo_tusk_btn, "w.app.hint.cjsnowtusk", 216, 260);

		snowdojo_tusk_btn.on("pointerover", () => {
			snowdojo_tusk_btn_down_over.visible = true;
		});

		snowdojo_tusk_btn.on("pointerout", () => {
			snowdojo_tusk_btn_down_over.visible = false;
		});

		snowdojo_dojo_btn.on("pointerover", () => {
			snowdojo_dojo_btn_down_over.visible = true;
			this.audioManager.play("snowdojo_sfx_LightOn");
		});

		snowdojo_dojo_btn.on("pointerout", () => {
			snowdojo_dojo_btn_down_over.visible = false;
			this.audioManager.play("snowdojo_sfx_LightOff");
		});

		snowdojo_game_btn.on("pointerover", () => {
			snowdojo_game_btn_up.visible = false;
			snowdojo_game_btn_down_over.visible = true;
		});

		snowdojo_game_btn.on("pointerout", () => {
			snowdojo_game_btn_up.visible = true;
			snowdojo_game_btn_down_over.visible = false;
		});

		snowdojo_game_btn_2.on("pointerover", () => {
			this.audioManager.play("snowdojo_sfx_BridgeBounce");
			snowdojo_bridge.chain();
			snowdojo_bridge.play("snowdojo_bridge_game_btn_over_play");
			snowdojo_bridge.chain({ key: "snowdojo_bridge_idle_play", startFrame: 36 });
			snowdojo_bridge_director.chain();
			snowdojo_bridge_director.play("snowdojo_bridge_director_game_btn_over_play");
			snowdojo_bridge_director.chain({ key: "snowdojo_bridge_director_idle_play", startFrame: 0 });
		});

		snowdojo_cardicon_btn.on("pointerover", () => {
			snowdojo_cardicon_btn_up.visible = false;
			snowdojo_cardicon_btn_down_over.visible = true;
		});

		snowdojo_cardicon_btn.on("pointerout", () => {
			snowdojo_cardicon_btn_up.visible = true;
			snowdojo_cardicon_btn_down_over.visible = false;
		});

		snowdojo_ninja_btn.on("pointerover", () => {
			snowdojo_ninja_btn_up.visible = false;
			snowdojo_ninja_btn_up_2.visible = false;
			snowdojo_ninja_btn_down_over.visible = true;
		});

		snowdojo_ninja_btn.on("pointerout", () => {
			snowdojo_ninja_btn_up.visible = true;
			snowdojo_ninja_btn_up_2.visible = true;
			snowdojo_ninja_btn_down_over.visible = false;
		});

		snowdojo_game_btn_2.on("pointerout", () => {
			// TODO: bridgeRollOut()
		});
		snowdojo_game_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		snowdojo_ninja_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});
		snowdojo_cardicon_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_SNOW_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
