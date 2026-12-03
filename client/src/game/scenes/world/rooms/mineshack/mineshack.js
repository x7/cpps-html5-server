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
		// mineshackBackground
		const mineshackBackground = this.add.image(-4, -4, "mineshack", "DefineSprite_305");
		mineshackBackground.setOrigin(0, 0);

		// mineshackSchoolExit
		const mineshackSchoolExit = this.add.sprite(400.3, 279, "mineshack", "DefineSprite_312/DefineSprite_312_0001");
		mineshackSchoolExit.setOrigin(0, 0);

		// mineshackMineExit
		const mineshackMineExit = this.add.sprite(943.6, 318.6, "mineshack", "DefineSprite_315/DefineSprite_315_0001");
		mineshackMineExit.setOrigin(0, 0);

		// mineshack317
		const mineshack317 = this.add.image(1392, 482.1, "mineshack", "DefineSprite_317");
		mineshack317.setOrigin(0, 0);

		// mineshack319
		const mineshack319 = this.add.image(1412.8, 663.7, "mineshack", "DefineSprite_319");
		mineshack319.setOrigin(0, 0);

		// mineshack321
		const mineshack321 = this.add.image(1308.7, 716.9, "mineshack", "DefineSprite_321");
		mineshack321.setOrigin(0, 0);

		// mineshack323
		const mineshack323 = this.add.image(1501.9338, 877.8145, "mineshack", "DefineSprite_323");
		mineshack323.setOrigin(0, 0);
		mineshack323.scaleX = -1.0111;
		mineshack323.scaleY = 1.0149;
		mineshack323.angle = 13.7088;

		// mineshack3232
		const mineshack3232 = this.add.image(1476.3662, 837.9145, "mineshack", "DefineSprite_323");
		mineshack3232.setOrigin(0, 0);
		mineshack3232.scaleX = 1.0111;
		mineshack3232.scaleY = 1.0149;
		mineshack3232.angle = -13.7088;

		// mineshack3233
		const mineshack3233 = this.add.image(1515.7, 786.5, "mineshack", "DefineSprite_323");
		mineshack3233.setOrigin(0, 0);

		// mineshack3234
		const mineshack3234 = this.add.image(1398, 910.3, "mineshack", "DefineSprite_323");
		mineshack3234.setOrigin(0, 0);

		// mineshack325
		const mineshack325 = this.add.image(1017.7, 640.4, "mineshack", "DefineSprite_325");
		mineshack325.setOrigin(0, 0);

		// mineshack327
		const mineshack327 = this.add.image(1027.2, 646, "mineshack", "DefineSprite_327");
		mineshack327.setOrigin(0, 0);

		// mineshack329
		const mineshack329 = this.add.image(1252.7, 688.6, "mineshack", "DefineSprite_329");
		mineshack329.setOrigin(0, 0);

		// mineshack331
		const mineshack331 = this.add.image(-17.8, 252.9, "mineshack", "DefineSprite_331");
		mineshack331.setOrigin(0, 0);

		// mineshack333
		const mineshack333 = this.add.image(306.9, 65.8, "mineshack", "DefineSprite_333");
		mineshack333.setOrigin(0, 0);

		// mineshack339
		const mineshack339 = this.add.image(-4.4, -4.6, "mineshack", "DefineSprite_339");
		mineshack339.setOrigin(0, 0);

		// mineshack341
		const mineshack341 = this.add.image(-4.7, 473, "mineshack", "DefineSprite_341");
		mineshack341.setOrigin(0, 0);

		// mineshack343
		const mineshack343 = this.add.image(1538.9, 797.2, "mineshack", "DefineSprite_343");
		mineshack343.setOrigin(0, 0);

		// mineshack345
		const mineshack345 = this.add.image(1651.8, 693.6, "mineshack", "DefineSprite_345");
		mineshack345.setOrigin(0, 0);
		mineshack345.scaleX = -1.008;
		mineshack345.scaleY = 1.0005;

		// mineshack3452
		const mineshack3452 = this.add.image(1443.4, 751.4176, "mineshack", "Merged_345");
		mineshack3452.setOrigin(0, 0);

		// mineshackVolleyball
		const mineshackVolleyball = this.add.sprite(1027.9, 578.2, "mineshack", "DefineSprite_352/DefineSprite_352_0001");
		mineshackVolleyball.setOrigin(0, 0);
		mineshackVolleyball.visible = false;

		// mineshackVolleyball347
		const mineshackVolleyball347 = this.add.image(1038.4, 796.4, "mineshack", "DefineSprite_347");
		mineshackVolleyball347.setOrigin(0, 0);

		// mineshackVolleyball351
		const mineshackVolleyball351 = this.add.sprite(1027.8625, 578.1625, "mineshack", "DefineSprite_351/DefineSprite_351_0001");
		mineshackVolleyball351.setOrigin(0, 0);
		mineshackVolleyball351.visible = false;

		// mineshack354
		const mineshack354 = this.add.image(483.7, 362.9, "mineshack", "DefineSprite_354");
		mineshack354.setOrigin(0, 0);

		// mineshack367
		const mineshack367 = this.add.sprite(227.1, 87.9, "mineshack", "DefineSprite_367/DefineSprite_367_0001");
		mineshack367.setOrigin(0, 0);

		// mineshackForegroundwallgate
		const mineshackForegroundwallgate = this.add.image(139.8, 484.7, "mineshack", "DefineSprite_369");
		mineshackForegroundwallgate.setOrigin(0, 0);

		// mineshackForeground371
		const mineshackForeground371 = this.add.image(1065.1, 841.3, "mineshack", "DefineSprite_371");
		mineshackForeground371.setOrigin(0, 0);

		// mineshackMinuteHandThick
		const mineshackMinuteHandThick = this.add.image(468.8, 106.5, "mineshack", "DefineSprite_374");
		mineshackMinuteHandThick.setOrigin(0, 0);

		// mineshackMinuteHand
		const mineshackMinuteHand = this.add.image(470.2, 106.5, "mineshack", "DefineSprite_376");
		mineshackMinuteHand.setOrigin(0, 0);

		// mineshackHourHandThick
		const mineshackHourHandThick = this.add.image(468.8, 114.3, "mineshack", "DefineSprite_377");
		mineshackHourHandThick.setOrigin(0, 0);

		// mineshackHourHand
		const mineshackHourHand = this.add.image(470.2, 114.3, "mineshack", "DefineSprite_378");
		mineshackHourHand.setOrigin(0, 0);

		// mineshackInterface
		const mineshackInterface = this.add.image(239, -81, "mineshack", "DefineSprite_381");
		mineshackInterface.setOrigin(0, 0);

		// mineshackForestBtn
		const mineshackForestBtn = this.add.image(-40, 691.5, "mineshack", "Shape_382");
		mineshackForestBtn.setOrigin(0, 0);
		mineshackForestBtn.alpha = 0.001;

		// mineshackDojoExitBtn
		const mineshackDojoExitBtn = this.add.image(648.1, 48.7, "mineshack", "Shape_384");
		mineshackDojoExitBtn.setOrigin(0, 0);
		mineshackDojoExitBtn.alpha = 0.001;

		// mineshackSkateparkExitBtn
		const mineshackSkateparkExitBtn = this.add.image(1143.6, 208.9, "mineshack", "Shape_386");
		mineshackSkateparkExitBtn.setOrigin(0, 0);
		mineshackSkateparkExitBtn.alpha = 0.001;

		// mineshackSchoolExitBtn
		const mineshackSchoolExitBtn = this.add.image(403.9, 284, "mineshack", "Shape_388");
		mineshackSchoolExitBtn.setOrigin(0, 0);
		mineshackSchoolExitBtn.alpha = 0.001;

		// mineshackMineExitBtn
		const mineshackMineExitBtn = this.add.image(926, 251.5, "mineshack", "Shape_390");
		mineshackMineExitBtn.setOrigin(0, 0);
		mineshackMineExitBtn.alpha = 0.001;

		// mineshackMineSign
		const mineshackMineSign = this.add.sprite(943.1, 258.9, "mineshack", "DefineSprite_397/DefineSprite_397_0001");
		mineshackMineSign.setOrigin(0, 0);

		// mineshackCpuText
		const mineshackCpuText = this.add.sprite(144.5, 505.7, "mineshack", "DefineSprite_403/DefineSprite_403_0001");
		mineshackCpuText.setOrigin(0, 0);

		// mineshackBlock
		const mineshackBlock = this.add.image(0, 0, "mineshack", "DefineSprite_405");
		mineshackBlock.setOrigin(0, 0);
		mineshackBlock.visible = false;

		// mineshackCpuTrigger
		const mineshackCpuTrigger = this.add.image(357.3, 347.8, "mineshack", "DefineSprite_407");
		mineshackCpuTrigger.setOrigin(0, 0);
		mineshackCpuTrigger.visible = false;

		// mineshackMineTrigger
		const mineshackMineTrigger = this.add.image(865, 386.5, "mineshack", "DefineSprite_409");
		mineshackMineTrigger.setOrigin(0, 0);
		mineshackMineTrigger.visible = false;

		// mineshackForestTrigger
		const mineshackForestTrigger = this.add.image(-22.1, 704.2, "mineshack", "DefineSprite_411");
		mineshackForestTrigger.setOrigin(0, 0);
		mineshackForestTrigger.visible = false;

		// mineshackDojoTrigger
		const mineshackDojoTrigger = this.add.image(627.8, 287.3, "mineshack", "DefineSprite_413");
		mineshackDojoTrigger.setOrigin(0, 0);
		mineshackDojoTrigger.visible = false;

		// mineshackVolleyballAtrigger
		const mineshackVolleyballAtrigger = this.add.image(1055.9, 662.8, "mineshack", "DefineSprite_415");
		mineshackVolleyballAtrigger.setOrigin(0, 0);
		mineshackVolleyballAtrigger.visible = false;

		// mineshackVolleyballBtrigger
		const mineshackVolleyballBtrigger = this.add.image(913.8, 783.7, "mineshack", "DefineSprite_417");
		mineshackVolleyballBtrigger.setOrigin(0, 0);
		mineshackVolleyballBtrigger.visible = false;

		// mineshackSkateParkTrigger
		const mineshackSkateParkTrigger = this.add.image(1142.3, 403.2, "mineshack", "DefineSprite_419");
		mineshackSkateParkTrigger.setOrigin(0, 0);
		mineshackSkateParkTrigger.visible = false;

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

		mineshackVolleyball347.visible = true;
		mineshackVolleyball351.visible = false;
		mineshack367.play("mineshack_367_animation_play");
		// Creating animations ends here

		// mineShackWalkingTrigger
		const mineShackWalkingTrigger = this.physics.add.sprite(760, 482, "mine_shack_walking_trigger");
		mineShackWalkingTrigger.alpha = 0.001;
		mineShackWalkingTrigger.alphaTopLeft = 0.001;
		mineShackWalkingTrigger.alphaTopRight = 0.001;
		mineShackWalkingTrigger.alphaBottomLeft = 0.001;
		mineShackWalkingTrigger.alphaBottomRight = 0.001;
		mineShackWalkingTrigger.body.setSize(1520, 960, false);

		// mineShackForestTrigger
		const mineShackForestTrigger = this.add.rectangle(199, 810, 128, 128);
		mineShackForestTrigger.scaleX = 1.0521910068903717;
		mineShackForestTrigger.scaleY = 1.4088731710193558;
		mineShackForestTrigger.alpha = 0.001;
		mineShackForestTrigger.isFilled = true;
		this.physics.add.existing(mineShackForestTrigger);

		// mineShackMineTrigger
		const mineShackMineTrigger = this.add.rectangle(1019, 390, 128, 128);
		mineShackMineTrigger.scaleX = 0.6476194669143516;
		mineShackMineTrigger.scaleY = 0.4912898748547185;
		mineShackMineTrigger.alpha = 0.001;
		mineShackMineTrigger.isFilled = true;
		this.physics.add.existing(mineShackMineTrigger);

		// mineShackDojoCourtyardTrigger
		const mineShackDojoCourtyardTrigger = this.add.rectangle(780, 319, 128, 128);
		mineShackDojoCourtyardTrigger.scaleX = 1.0260727677057497;
		mineShackDojoCourtyardTrigger.scaleY = 0.4932207044490308;
		mineShackDojoCourtyardTrigger.alpha = 0.001;
		mineShackDojoCourtyardTrigger.isFilled = true;
		this.physics.add.existing(mineShackDojoCourtyardTrigger);

		// mineShackSchoolTrigger
		const mineShackSchoolTrigger = this.add.rectangle(529, 376, 128, 128);
		mineShackSchoolTrigger.scaleX = 0.829960439316069;
		mineShackSchoolTrigger.scaleY = 0.4932207044490308;
		mineShackSchoolTrigger.alpha = 0.001;
		mineShackSchoolTrigger.isFilled = true;
		this.physics.add.existing(mineShackSchoolTrigger);

		// mineShackSkateParkTrigger
		const mineShackSkateParkTrigger = this.add.rectangle(1413, 361, 128, 128);
		mineShackSkateParkTrigger.scaleX = 1.0521910068903717;
		mineShackSkateParkTrigger.scaleY = 1.4088731710193558;
		mineShackSkateParkTrigger.alpha = 0.001;
		mineShackSkateParkTrigger.isFilled = true;
		this.physics.add.existing(mineShackSkateParkTrigger);

		this.collisionMap = this.createCollisionMap(this, 760, 482, "mine_shack_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([mineShackWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([mineShackForestTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_FOREST);
		}]);

		this.triggers.push([mineShackMineTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE);
		}]);

		this.triggers.push([mineShackDojoCourtyardTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO_COURTYARD);
		}]);

		this.triggers.push([mineShackSchoolTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL);
		}]);

		this.triggers.push([mineShackSkateParkTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKATE_PARK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		mineshackForestBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		mineshackDojoExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		mineshackSkateparkExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		mineshackSchoolExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mineshackMineExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		mineshackSchoolExitBtn.on("pointerout", () => {
			this.audioManager.play("mineshack_sfx_DoorClose");
			mineshackSchoolExit.setFrame("DefineSprite_312/DefineSprite_312_0001");
		});

		mineshackSchoolExitBtn.on("pointerover", () => {
			this.audioManager.play("mineshack_sfx_DoorOpen");
			mineshackSchoolExit.setFrame("DefineSprite_312/DefineSprite_312_0002");
		});

		mineshackMineExitBtn.on("pointerout", () => {
			this.audioManager.play("mineshack_sfx_LightOff");
			mineshackMineExit.setFrame("DefineSprite_315/DefineSprite_315_0001");
		});

		mineshackMineExitBtn.on("pointerover", () => {
			this.audioManager.play("mineshack_sfx_LightOn");
			mineshackMineExit.setFrame("DefineSprite_315/DefineSprite_315_0002");
		});
		// All interactive events end here

		this.audioManager.play(MINE_SHACK_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
