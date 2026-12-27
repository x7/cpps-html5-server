import { createAnimation } from "../../../../../../../shared/animations/animations";
import { addHint } from "../../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../../RoomScene";
import { createCollisionMap } from "../../roomSceneHelper.js";
import { SCENE_CATALOG_NINJA, SCENE_GAME_CARD_JITSU_SNOW, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_SNOW_DOJO } from "../../../../sceneNames";
import { onJoinRoomTrigger } from "../../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../../triggers/walkingTrigger";
import { DOJO_SNOW_ROOM_MUSIC } from "../../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../../triggers/gameTrigger";
import { walkToPoint } from "../../../walkHelper";
import { sendGetNinjaPacket } from "../../../../../../network/packets/world/waddlePacket";

const TUSK_RANK = 13;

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "snowdojo",
			paths: ["assets/world/rooms/dojo/snowdojo/snowdojo.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "tuskflakes",
			paths: ["assets/world/rooms/dojo/snowdojo/tuskflakes.json"]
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

	async createContent() {
		// snowdojoWeatherEffects
		const snowdojoWeatherEffects = this.add.image(-1532.1, -145.1, "snowdojo", "DefineSprite_118");
		snowdojoWeatherEffects.setOrigin(0, 0);

		// snowdojoBackground128
		const snowdojoBackground128 = this.add.image(-36, -58.7, "snowdojo", "DefineSprite_128");
		snowdojoBackground128.setOrigin(0, 0);

		// snowdojoBridge
		const snowdojoBridge = this.add.sprite(842.3, 266.5, "snowdojo", "snowdojo_bridge_idle_0001");
		snowdojoBridge.setOrigin(0, 0);

		// snowdojoBackground259
		const snowdojoBackground259 = this.add.image(-27.2, -7.2, "snowdojo", "DefineSprite_259");
		snowdojoBackground259.setOrigin(0, 0);

		// snowdojoTuskDoor
		const snowdojoTuskDoor = this.add.sprite(-604.2, -221.6, "snowdojo", "DefineSprite_305/DefineSprite_305_0001");
		snowdojoTuskDoor.setOrigin(0, 0);
		snowdojoTuskDoor.visible = false;

		// snowdojoTuskDoor261
		const snowdojoTuskDoor261 = this.add.image(114.4, 142.5, "snowdojo", "DefineSprite_261");
		snowdojoTuskDoor261.setOrigin(0, 0);

		// snowdojoTuskDoor304
		const snowdojoTuskDoor304 = this.add.sprite(114.4, 142.5, "snowdojo", "DefineSprite_304/DefineSprite_304_0001");
		snowdojoTuskDoor304.setOrigin(0, 0);
		snowdojoTuskDoor304.visible = false;

		// snowdojoTuskBtn
		const snowdojoTuskBtn = this.add.image(-604.2, -215.3, "snowdojo", "Shape_264");
		snowdojoTuskBtn.setOrigin(0, 0);
		snowdojoTuskBtn.alpha = 0.001;

		// snowdojoTuskBtnDownOver
		const snowdojoTuskBtnDownOver = this.add.image(-596.9, -221.6, "snowdojo", "DefineSprite_263");
		snowdojoTuskBtnDownOver.setOrigin(0, 0);
		snowdojoTuskBtnDownOver.visible = false;

		// snowdojoTuskDoor303
		const snowdojoTuskDoor303 = this.add.image(-58.3, 26.5, "snowdojo", "DefineSprite_303");
		snowdojoTuskDoor303.setOrigin(0, 0);

		// snowdojoTuskFlakes
		const snowdojoTuskFlakes = this.add.sprite(-58.3, -21.5, "tuskflakes", "tuskflakes_0001");
		snowdojoTuskFlakes.setOrigin(0, 0);
		snowdojoTuskFlakes.visible = false;

		// snowdojoMound309
		const snowdojoMound309 = this.add.image(-44.9, 302.5, "snowdojo", "DefineSprite_309");
		snowdojoMound309.setOrigin(0, 0);
		snowdojoMound309.setDepth(308208);

		// snowdojoDojoBtn
		const snowdojoDojoBtn = this.add.image(-28.7, 508.7, "snowdojo", "Shape_312");
		snowdojoDojoBtn.setOrigin(0, 0);
		snowdojoDojoBtn.alpha = 0.001;
		snowdojoDojoBtn.setDepth(308208);

		// snowdojoDojoBtnDownOver
		const snowdojoDojoBtnDownOver = this.add.image(23.5, 551.4, "snowdojo", "DefineSprite_311");
		snowdojoDojoBtnDownOver.setOrigin(0, 0);
		snowdojoDojoBtnDownOver.visible = false;
		snowdojoDojoBtnDownOver.setDepth(308208);

		// snowdojoMound318
		const snowdojoMound318 = this.add.image(145, 623, "snowdojo", "DefineSprite_318");
		snowdojoMound318.setOrigin(0, 0);
		snowdojoMound318.setDepth(308208);

		// snowdojo321
		const snowdojo321 = this.add.image(668.4, 445.8, "snowdojo", "DefineSprite_321");
		snowdojo321.setOrigin(0, 0);
		snowdojo321.setDepth(231341);

		// snowdojo323
		const snowdojo323 = this.add.image(885.3, 546.1, "snowdojo", "DefineSprite_323");
		snowdojo323.setOrigin(0, 0);
		snowdojo323.setDepth(282451);

		// snowdojoGameBtn
		const snowdojoGameBtn = this.add.image(1055.2, 364.7, "snowdojo", "Shape_326");
		snowdojoGameBtn.setOrigin(0, 0);
		snowdojoGameBtn.alpha = 0.001;

		// snowdojoGameBtnUp
		const snowdojoGameBtnUp = this.add.image(1097.3, 406.2, "snowdojo", "Shape_324");
		snowdojoGameBtnUp.setOrigin(0, 0);

		// snowdojoGameBtnDownOver
		const snowdojoGameBtnDownOver = this.add.image(1089.7, 392.6, "snowdojo", "Shape_325");
		snowdojoGameBtnDownOver.setOrigin(0, 0);
		snowdojoGameBtnDownOver.visible = false;

		// snowdojoForeground
		const snowdojoForeground = this.add.image(-38.7, 624.9, "snowdojo", "DefineSprite_335");
		snowdojoForeground.setOrigin(0, 0);
		snowdojoForeground.setDepth(900001);

		// snowdojoGameBtn2
		const snowdojoGameBtn2 = this.add.image(820.4, 230.1, "snowdojo", "Shape_336");
		snowdojoGameBtn2.setOrigin(0, 0);
		snowdojoGameBtn2.alpha = 0.001;

		// snowdojoCardiconBtn
		const snowdojoCardiconBtn = this.add.image(1342.4, 820.3003, "snowdojo", "Shape_364");
		snowdojoCardiconBtn.setOrigin(0, 0);
		snowdojoCardiconBtn.scaleY = 1.001;
		snowdojoCardiconBtn.alpha = 0.001;
		snowdojoCardiconBtn.setDepth(950000);

		// snowdojoCardiconBtnUp
		const snowdojoCardiconBtnUp = this.add.image(1350.9, 821.7017, "snowdojo", "DefineSprite_361");
		snowdojoCardiconBtnUp.setOrigin(0, 0);
		snowdojoCardiconBtnUp.scaleX = 0.7;
		snowdojoCardiconBtnUp.scaleY = 0.7007;
		snowdojoCardiconBtnUp.setDepth(950000);

		// snowdojoCardiconBtnDownOver
		const snowdojoCardiconBtnDownOver = this.add.image(1344.67, 819.2493, "snowdojo", "DefineSprite_363");
		snowdojoCardiconBtnDownOver.setOrigin(0, 0);
		snowdojoCardiconBtnDownOver.scaleX = 0.7;
		snowdojoCardiconBtnDownOver.scaleY = 0.7007;
		snowdojoCardiconBtnDownOver.visible = false;
		snowdojoCardiconBtnDownOver.setDepth(950000);

		// snowdojoNinjaBtn
		const snowdojoNinjaBtn = this.add.image(1319.3, 687.4707, "snowdojo", "Shape_372");
		snowdojoNinjaBtn.setOrigin(0, 0);
		snowdojoNinjaBtn.scaleY = 1.001;
		snowdojoNinjaBtn.alpha = 0.001;
		snowdojoNinjaBtn.setDepth(950000);

		// snowdojoNinjaBtnUp
		const snowdojoNinjaBtnUp = this.add.image(1360.2, 687.2705, "snowdojo", "DefineSprite_367");
		snowdojoNinjaBtnUp.setOrigin(0, 0);
		snowdojoNinjaBtnUp.scaleY = 1.001;
		snowdojoNinjaBtnUp.setDepth(950000);

		// snowdojoNinjaBtnDownOver
		const snowdojoNinjaBtnDownOver = this.add.image(1319.3, 687.2705, "snowdojo", "DefineSprite_371");
		snowdojoNinjaBtnDownOver.setOrigin(0, 0);
		snowdojoNinjaBtnDownOver.scaleY = 1.001;
		snowdojoNinjaBtnDownOver.visible = false;
		snowdojoNinjaBtnDownOver.setDepth(950000);

		// snowdojoNinjaBtnUp2
		const snowdojoNinjaBtnUp2 = this.add.image(1379.7672, 695.5527, "snowdojo", "Text_369");
		snowdojoNinjaBtnUp2.setOrigin(0, 0);
		snowdojoNinjaBtnUp2.setDepth(950000);

		// snowdojoBridgeDirector
		const snowdojoBridgeDirector = this.add.sprite(858.5, -101.5, "snowdojo", "snowdojo_bridge_director_idle_0001");
		snowdojoBridgeDirector.setOrigin(0, 0);

		// snowdojoTusk
		const snowdojoTusk = this.add.image(185.5, 374.8, "snowdojo", "DefineSprite_390");
		snowdojoTusk.setOrigin(0, 0);
		snowdojoTusk.visible = false;

		// snowdojoDojo
		const snowdojoDojo = this.add.image(3.4, 686.6, "snowdojo", "DefineSprite_392");
		snowdojoDojo.setOrigin(0, 0);
		snowdojoDojo.visible = false;

		// snowdojoGame
		const snowdojoGame = this.add.image(832.7, 360, "snowdojo", "DefineSprite_394");
		snowdojoGame.setOrigin(0, 0);
		snowdojoGame.visible = false;

		// snowdojoBlock
		const snowdojoBlock = this.add.image(0, 0, "snowdojo", "DefineSprite_397");
		snowdojoBlock.setOrigin(0, 0);
		snowdojoBlock.visible = false;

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

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "tuskflakes",
			"phaserAnimationKey": "tuskflakes_play",
			"textureKey": "tuskflakes",
			"framePrefix": "tuskflakes_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		snowdojoBridge.play("snowdojo_bridge_idle_play");
		snowdojoTuskDoor261.visible = true;
		snowdojoTuskDoor304.visible = false;
		snowdojoTuskDoor303.visible = true;
		// Creating animations ends here

		// snowDojoWalkingTriggerPng
		const snowDojoWalkingTriggerPng = this.physics.add.sprite(759, 481, "snow_dojo_walking_trigger");
		snowDojoWalkingTriggerPng.alpha = 0.001;
		snowDojoWalkingTriggerPng.alphaTopLeft = 0.001;
		snowDojoWalkingTriggerPng.alphaTopRight = 0.001;
		snowDojoWalkingTriggerPng.alphaBottomLeft = 0.001;
		snowDojoWalkingTriggerPng.alphaBottomRight = 0.001;
		snowDojoWalkingTriggerPng.body.setSize(1520, 960, false);

		// snowDojoDojoTrigger
		const snowDojoDojoTrigger = this.physics.add.sprite(40, 663, "snowdojo", "Trigger_snow_dojo_dojo_trigger");
		snowDojoDojoTrigger.alpha = 0.001;
		snowDojoDojoTrigger.alphaTopLeft = 0.001;
		snowDojoDojoTrigger.alphaTopRight = 0.001;
		snowDojoDojoTrigger.alphaBottomLeft = 0.001;
		snowDojoDojoTrigger.alphaBottomRight = 0.001;
		snowDojoDojoTrigger.body.setSize(248, 147, false);

		this.collisionMap = createCollisionMap(this, 759, 481, "snow_dojo_walking_trigger");

		// snowdojoCardJitsuSnowGameTrigger
		const snowdojoCardJitsuSnowGameTrigger = this.add.rectangle(949.5, 410.4, 233.6, 100.7);
		snowdojoCardJitsuSnowGameTrigger.alpha = 0.001;
		snowdojoCardJitsuSnowGameTrigger.isFilled = true;
		this.physics.add.existing(snowdojoCardJitsuSnowGameTrigger);

		// snowdojoTuskBattleGameTrigger
		const snowdojoTuskBattleGameTrigger = this.add.rectangle(295.7, 437.9, 220.4, 126.1);
		snowdojoTuskBattleGameTrigger.alpha = 0.001;
		snowdojoTuskBattleGameTrigger.isFilled = true;
		this.physics.add.existing(snowdojoTuskBattleGameTrigger);

		// Setting triggers starts here
		this.triggers.push([snowDojoWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([snowDojoDojoTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO, 1100, 530);
		}]);
		this.triggers.push([snowdojoCardJitsuSnowGameTrigger, () => {
			onGamePromptTrigger(this, "snowdojo_card_jitsu_snow_game_trigger", "Would you like to play\nCard-Jitsu Snow?", SCENE_GAME_CARD_JITSU_SNOW);
		}]);

		this.triggers.push([snowdojoTuskBattleGameTrigger, () => {
			if(this.isTuskDoorOpen) {
				onGamePromptTrigger(this, "snowdojo_tusk_battle_game_trigger", "Would you like to play\nTusk Battle?", SCENE_GAME_CARD_JITSU_SNOW, { tusk: true });
			}
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		snowdojoTuskBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojoDojoBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojoGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojoGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojoCardiconBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		snowdojoNinjaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, snowdojoGameBtn2, "w.app.hint.cjsnow", 952.4, 279.9);
		addHint(this, snowdojoTuskBtn, "w.app.hint.cjsnowtusk", 216, 260);

		snowdojoTuskBtn.on("pointerover", () => {
			snowdojoTuskBtnDownOver.visible = true;
			snowdojoTuskFlakes.visible = true;
			snowdojoTuskFlakes.play("tuskflakes_play");
			this.audioManager.play("snowdojo_sound_274");
		});

		snowdojoTuskBtn.on("pointerout", () => {
			snowdojoTuskBtnDownOver.visible = false;
			snowdojoTuskFlakes.visible = false;
		});

		snowdojoDojoBtn.on("pointerover", () => {
			snowdojoDojoBtnDownOver.visible = true;
			this.audioManager.play("snowdojo_sfx_LightOn");
		});

		snowdojoDojoBtn.on("pointerout", () => {
			snowdojoDojoBtnDownOver.visible = false;
			this.audioManager.play("snowdojo_sfx_LightOff");
		});

		snowdojoGameBtn.on("pointerover", () => {
			snowdojoGameBtnUp.visible = false;
			snowdojoGameBtnDownOver.visible = true;
		});

		snowdojoGameBtn.on("pointerout", () => {
			snowdojoGameBtnUp.visible = true;
			snowdojoGameBtnDownOver.visible = false;
		});

		snowdojoGameBtn2.on("pointerover", () => {
			this.audioManager.play("snowdojo_sfx_BridgeBounce");
			snowdojoBridge.chain();
			snowdojoBridge.play("snowdojo_bridge_game_btn_over_play");
			snowdojoBridge.chain({ key: "snowdojo_bridge_idle_play", startFrame: 36 });
			snowdojoBridgeDirector.chain();
			snowdojoBridgeDirector.play("snowdojo_bridge_director_game_btn_over_play");
			snowdojoBridgeDirector.chain({ key: "snowdojo_bridge_director_idle_play", startFrame: 0 });
		});

		snowdojoCardiconBtn.on("pointerover", () => {
			snowdojoCardiconBtnUp.visible = false;
			snowdojoCardiconBtnDownOver.visible = true;
		});

		snowdojoCardiconBtn.on("pointerout", () => {
			snowdojoCardiconBtnUp.visible = true;
			snowdojoCardiconBtnDownOver.visible = false;
		});

		snowdojoNinjaBtn.on("pointerover", () => {
			snowdojoNinjaBtnUp.visible = false;
			snowdojoNinjaBtnUp2.visible = false;
			snowdojoNinjaBtnDownOver.visible = true;
		});

		snowdojoNinjaBtn.on("pointerout", () => {
			snowdojoNinjaBtnUp.visible = true;
			snowdojoNinjaBtnUp2.visible = true;
			snowdojoNinjaBtnDownOver.visible = false;
		});

		snowdojoGameBtn2.on("pointerout", () => {
			// TODO: bridgeRollOut()
		});
		snowdojoGameBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		snowdojoNinjaBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});
		snowdojoCardiconBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		snowdojoTuskBtn.on("pointerup", () => {
			walkToPoint(this, 280, 440);
		});

		snowdojoDojoBtn.on("pointerup", () => {
			walkToPoint(this, 160, 740);
		});

		snowdojoGameBtn2.on("pointerup", () => {
			walkToPoint(this, 926, 420);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_SNOW_ROOM_MUSIC);

		this.isTuskDoorOpen = false;
		this.tuskDoor = snowdojoTuskDoor261;
		this.tuskButton = [snowdojoTuskBtn, snowdojoTuskBtnDownOver];

		super.createContent(this);
		await this.loadNinjaRank();
	}

	async loadNinjaRank() {
		const loaded = new Promise((resolve) => {
			this.onRankLoaded = resolve;
			this.time.delayedCall(1000, resolve);
		});
		sendGetNinjaPacket(true);
		await loaded;
	}

	onNinjaData({ snowRank }) {
		if(snowRank >= TUSK_RANK && !this.isTuskDoorOpen) {
			this.openTuskDoor();
		}

		this.onRankLoaded();
	}

	openTuskDoor() {
		this.isTuskDoorOpen = true;
		this.tuskDoor.visible = false;
		for(const button of this.tuskButton) {
			button.x += 739;
			button.y += 370;
		}
	}

	update() {
		super.update();
	}
}
