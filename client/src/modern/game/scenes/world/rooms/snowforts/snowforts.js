import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_PLAZA, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SNOW_FORTS_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { updateClockTower } from "./snowfortsHelper";
import { hitClockTarget } from "../../../../../../shared/game/penguin/snowballManager.js";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"snowforts_sound_203.mp3"
];

const CLOCK_TARGET = { x: 1301, y: 150, radiusX: 18, radiusY: 22, animation: "snowforts_clocktower_hit_animation_play" };

export class SnowFortsScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SNOW_FORTS);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "snowforts",
			paths: ["assets/world/rooms/snowforts/snowforts.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "snowforts-hit-triggers",
			paths: ["assets/world/rooms/snowforts/snowforts-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "snowfortsclock",
			paths: ["assets/world/rooms/snowforts/snowfortsclock.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cplcd",
			paths: ["assets/fonts/cplcd.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCComicrazyBoldItal",
			paths: ["assets/fonts/cpCCComicrazyBoldItal.ttf"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "snow_forts_walking_trigger",
			"paths": ["assets/world/rooms/snowforts/snow_forts_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/snowforts/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": SNOW_FORTS_ROOM_MUSIC,
			"paths": ["assets/world/rooms/snowforts/snowforts_music.mp3"]
		});
	}

	createContent() {
		// snowfortsWeatherEffects
		const snowfortsWeatherEffects = this.add.image(-1520, -160, "snowforts", "DefineSprite_174");
		snowfortsWeatherEffects.setOrigin(0, 0);

		// snowfortsBackground179
		const snowfortsBackground179 = this.add.image(-139.9, 90.9, "snowforts", "DefineSprite_179");
		snowfortsBackground179.setOrigin(0, 0);

		// snowfortsTownBtn
		const snowfortsTownBtn = this.add.image(-20, 90, "snowforts", "Shape_180");
		snowfortsTownBtn.setOrigin(0, 0);
		snowfortsTownBtn.alpha = 0.001;

		// snowfortsRinkBtn
		const snowfortsRinkBtn = this.add.image(250, 90, "snowforts", "Shape_182");
		snowfortsRinkBtn.setOrigin(0, 0);
		snowfortsRinkBtn.alpha = 0.001;

		// snowfortsPlazaBtn
		const snowfortsPlazaBtn = this.add.image(1280, 90, "snowforts", "Shape_184");
		snowfortsPlazaBtn.setOrigin(0, 0);
		snowfortsPlazaBtn.alpha = 0.001;

		// snowfortsClocktower
		const snowfortsClocktower = this.add.sprite(954, -17, "snowfortsclock", "clocktower/clocktower0001");
		snowfortsClocktower.setOrigin(0, 0);
		snowfortsClocktower.setDepth(100596);

		// snowfortsClocktowerTimeText
		const snowfortsClocktowerTimeText = this.add.text(1146, 174, "", {
			fontFamily: "cplcd",
			fontSize: "56px",
			color: "#dbedf0",
			align: "right"
		});
		snowfortsClocktowerTimeText.setOrigin(1, 0.5);
		snowfortsClocktowerTimeText.scaleY = 1.514;
		snowfortsClocktowerTimeText.angle = 1.05;
		snowfortsClocktowerTimeText.setDepth(100597);

		// snowfortsClocktowerMeridiemText
		const snowfortsClocktowerMeridiemText = this.add.text(1155, 145, "", {
			fontFamily: "cplcd",
			fontSize: "36px",
			color: "#dbedf0"
		});
		snowfortsClocktowerMeridiemText.setOrigin(0, 0);
		snowfortsClocktowerMeridiemText.angle = -1;
		snowfortsClocktowerMeridiemText.setDepth(100597);

		// snowfortsClocktowerDayText
		const snowfortsClocktowerDayText = this.add.text(1116, 234, "", {
			fontFamily: "cpCCComicrazyBoldItal",
			fontSize: "16px",
			color: "#ffffff",
			align: "center"
		});
		snowfortsClocktowerDayText.setOrigin(0.5, 0.5);
		snowfortsClocktowerDayText.scaleX = 0.91;
		snowfortsClocktowerDayText.angle = 4.3;
		snowfortsClocktowerDayText.setDepth(100597);

		// snowforts254
		const snowforts254 = this.add.image(1284.6, 576.4, "snowforts", "DefineSprite_254");
		snowforts254.setOrigin(0, 0);
		snowforts254.setDepth(384688);

		// snowforts256
		const snowforts256 = this.add.image(813.7, 637.7, "snowforts", "DefineSprite_256");
		snowforts256.setOrigin(0, 0);
		snowforts256.setDepth(331433);

		// snowforts258
		const snowforts258 = this.add.image(294.4, 403.4, "snowforts", "DefineSprite_258");
		snowforts258.setOrigin(0, 0);
		snowforts258.setDepth(330240);

		// snowfortsOrangeflag
		const snowfortsOrangeflag = this.add.sprite(386.648, 422.161, "snowforts", "DefineSprite_278/DefineSprite_278_0001");
		snowfortsOrangeflag.setOrigin(0, 0);
		snowfortsOrangeflag.scaleX = 1.4689;
		snowfortsOrangeflag.scaleY = 1.4936;
		snowfortsOrangeflag.setDepth(330240);

		// snowforts281
		const snowforts281 = this.add.image(613.9, 571.8, "snowforts", "DefineSprite_281");
		snowforts281.setOrigin(0, 0);
		snowforts281.setDepth(350383);

		// snowforts283
		const snowforts283 = this.add.image(515.8, 701.7, "snowforts", "DefineSprite_283");
		snowforts283.setOrigin(0, 0);
		snowforts283.setDepth(380275);

		// snowforts285
		const snowforts285 = this.add.image(1026.1, 387.7, "snowforts", "DefineSprite_285");
		snowforts285.setOrigin(0, 0);
		snowforts285.setDepth(219531);

		// snowforts287
		const snowforts287 = this.add.image(716.9, 412.9, "snowforts", "DefineSprite_287");
		snowforts287.setOrigin(0, 0);
		snowforts287.setDepth(219379);

		// snowforts289
		const snowforts289 = this.add.image(850, 380.5, "snowforts", "DefineSprite_289");
		snowforts289.setOrigin(0, 0);
		snowforts289.setDepth(205436);

		// snowforts291
		const snowforts291 = this.add.image(707.2, 299.9, "snowforts", "DefineSprite_291");
		snowforts291.setOrigin(0, 0);
		snowforts291.setDepth(248420);

		// snowfortsOrangeflag2
		const snowfortsOrangeflag2 = this.add.sprite(756.0207, 297.9188, "snowforts", "DefineSprite_278/DefineSprite_278_0001");
		snowfortsOrangeflag2.setOrigin(0, 0);
		snowfortsOrangeflag2.scaleX = 1.0396;
		snowfortsOrangeflag2.scaleY = 1.0571;
		snowfortsOrangeflag2.angle = 15.0005;
		snowfortsOrangeflag2.setTint(0x385cff);
		snowfortsOrangeflag2.setDepth(248420);

		// snowforts294
		const snowforts294 = this.add.image(1144, 478.9, "snowforts", "DefineSprite_294");
		snowforts294.setOrigin(0, 0);
		snowforts294.setDepth(261599);

		// snowforts296
		const snowforts296 = this.add.image(965.8, 415.3, "snowforts", "DefineSprite_296");
		snowforts296.setOrigin(0, 0);
		snowforts296.setDepth(278534);

		// snowfortsInterface
		const snowfortsInterface = this.add.image(239, -81, "snowforts", "DefineSprite_298");
		snowfortsInterface.setOrigin(0, 0);
		snowfortsInterface.setDepth(900002);

		// snowfortsBlock
		const snowfortsBlock = this.add.image(0, 0, "snowforts", "DefineSprite_300");
		snowfortsBlock.setOrigin(0, 0);
		snowfortsBlock.visible = false;

		// snowfortsTown
		const snowfortsTown = this.add.image(-1.5449, 475.1836, "snowforts", "DefineSprite_302");
		snowfortsTown.setOrigin(0, 0);
		snowfortsTown.scaleX = 1.4342;
		snowfortsTown.scaleY = 1.4385;
		snowfortsTown.angle = -29.5;
		snowfortsTown.visible = false;

		// snowfortsRink
		const snowfortsRink = this.add.image(391.8296, 283.0813, "snowforts", "DefineSprite_302");
		snowfortsRink.setOrigin(0, 0);
		snowfortsRink.scaleX = 1.4328;
		snowfortsRink.scaleY = 1.4371;
		snowfortsRink.angle = -10.5009;
		snowfortsRink.visible = false;

		// snowfortsPlaza
		const snowfortsPlaza = this.add.image(1368.9226, 262.9017, "snowforts", "DefineSprite_302");
		snowfortsPlaza.setOrigin(0, 0);
		snowfortsPlaza.scaleX = 1.4283;
		snowfortsPlaza.scaleY = 1.4326;
		snowfortsPlaza.angle = 45.5026;
		snowfortsPlaza.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowforts_orangeflag_animation",
			"phaserAnimationKey": "snowforts_orangeflag_animation_play",
			"textureKey": "snowforts",
			"framePrefix": "DefineSprite_278/DefineSprite_278_",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowforts_orangeflag_2_animation",
			"phaserAnimationKey": "snowforts_orangeflag_2_animation_play",
			"textureKey": "snowforts",
			"framePrefix": "DefineSprite_278/DefineSprite_278_",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "snowforts_clocktower_hit_animation",
			"phaserAnimationKey": "snowforts_clocktower_hit_animation_play",
			"textureKey": "snowfortsclock",
			"framePrefix": "clocktower/clocktower",
			"frames": [...Array.from({ length: 11 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		snowfortsOrangeflag.play("snowforts_orangeflag_animation_play");
		snowfortsOrangeflag2.play("snowforts_orangeflag_2_animation_play");
		// Creating animations ends here

		// snowFortsWalkingTrigger
		const snowFortsWalkingTrigger = this.physics.add.sprite(760, 480, "snow_forts_walking_trigger");
		snowFortsWalkingTrigger.alpha = 0.001;
		snowFortsWalkingTrigger.alphaTopLeft = 0.001;
		snowFortsWalkingTrigger.alphaTopRight = 0.001;
		snowFortsWalkingTrigger.alphaBottomLeft = 0.001;
		snowFortsWalkingTrigger.alphaBottomRight = 0.001;

		// snowFortsPlazaTrigger
		const snowFortsPlazaTrigger = this.add.image(1396, 404, "snowforts-hit-triggers", "snowFortsPlazaTrigger");
		snowFortsPlazaTrigger.visible = false;

		// snowFortsTownTrigger
		const snowFortsTownTrigger = this.add.image(142, 486, "snowforts-hit-triggers", "snowFortsTownTrigger");
		snowFortsTownTrigger.visible = false;

		// snowFortsStadiumTrigger
		const snowFortsStadiumTrigger = this.add.image(524, 340, "snowforts-hit-triggers", "snowFortsStadiumTrigger");
		snowFortsStadiumTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "snow_forts_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([snowFortsWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([snowFortsPlazaTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 170, 660);
		}]);

		this.triggers.push([snowFortsTownTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN, 1320, 650);
		}]);

		this.triggers.push([snowFortsStadiumTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_ICE_RINK, 760, 270);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		snowfortsTownBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		snowfortsRinkBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		snowfortsPlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		snowfortsTownBtn.on("pointerup", () => {
			walkToPoint(this, 160, 500);
		});

		snowfortsRinkBtn.on("pointerup", () => {
			walkToPoint(this, 490, 400);
		});

		snowfortsPlazaBtn.on("pointerup", () => {
			walkToPoint(this, 1370, 450);
		});
		// All interactive events end here

		updateClockTower(snowfortsClocktowerTimeText, snowfortsClocktowerMeridiemText, snowfortsClocktowerDayText);
		this.time.addEvent({
			delay: 1000,
			loop: true,
			callback: () => {
				updateClockTower(snowfortsClocktowerTimeText, snowfortsClocktowerMeridiemText, snowfortsClocktowerDayText);
			}
		});

		this.events.on("snowball-land", (snowballManager, snowball, x, y) => {
			hitClockTarget(snowfortsClocktower, CLOCK_TARGET, snowballManager, snowball, x, y);
		});

		this.events.once("shutdown", () => {
			this.events.off("snowball-land");
		});

		this.audioManager.play(SNOW_FORTS_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
