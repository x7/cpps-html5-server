import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_PLAZA, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SNOW_FORTS_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { hitClockTarget, updateClockTower } from "./snowfortsHelper";

const ROOM_SOUNDS = [
	"snowforts_sound_203.mp3"
];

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
			type: ASSET_TYPES.PACK,
			name: "snowforts",
			paths: ["assets/world/rooms/snowforts/snowforts-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "snowfortsclock",
			paths: ["assets/world/rooms/snowforts/snowfortsclock-pack.json"]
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

		// snowfortsClocktowerTimeText
		const snowfortsClocktowerTimeText = this.add.text(1099, 174, "", {
			fontFamily: "cplcd",
			fontSize: "56px",
			color: "#dbedf0",
			align: "center"
		});
		snowfortsClocktowerTimeText.setOrigin(0.5, 0.5);
		snowfortsClocktowerTimeText.scaleY = 1.514;
		snowfortsClocktowerTimeText.angle = 1.05;

		// snowfortsClocktowerMeridiemText
		const snowfortsClocktowerMeridiemText = this.add.text(1159, 160, "", {
			fontFamily: "cplcd",
			fontSize: "36px",
			color: "#dbedf0"
		});
		snowfortsClocktowerMeridiemText.setOrigin(0, 0.5);
		snowfortsClocktowerMeridiemText.angle = -1;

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

		// snowforts254
		const snowforts254 = this.add.image(1284.6, 576.4, "snowforts", "DefineSprite_254");
		snowforts254.setOrigin(0, 0);

		// snowforts256
		const snowforts256 = this.add.image(813.7, 637.7, "snowforts", "DefineSprite_256");
		snowforts256.setOrigin(0, 0);

		// snowforts258
		const snowforts258 = this.add.image(294.4, 403.4, "snowforts", "DefineSprite_258");
		snowforts258.setOrigin(0, 0);

		// snowfortsOrangeflag
		const snowfortsOrangeflag = this.add.sprite(386.648, 422.161, "snowforts", "DefineSprite_278/DefineSprite_278_0001");
		snowfortsOrangeflag.setOrigin(0, 0);
		snowfortsOrangeflag.scaleX = 1.4689;
		snowfortsOrangeflag.scaleY = 1.4936;

		// snowforts281
		const snowforts281 = this.add.image(613.9, 571.8, "snowforts", "DefineSprite_281");
		snowforts281.setOrigin(0, 0);

		// snowforts283
		const snowforts283 = this.add.image(515.8, 701.7, "snowforts", "DefineSprite_283");
		snowforts283.setOrigin(0, 0);

		// snowforts285
		const snowforts285 = this.add.image(1026.1, 387.7, "snowforts", "DefineSprite_285");
		snowforts285.setOrigin(0, 0);

		// snowforts287
		const snowforts287 = this.add.image(716.9, 412.9, "snowforts", "DefineSprite_287");
		snowforts287.setOrigin(0, 0);

		// snowforts289
		const snowforts289 = this.add.image(850, 380.5, "snowforts", "DefineSprite_289");
		snowforts289.setOrigin(0, 0);

		// snowforts291
		const snowforts291 = this.add.image(707.2, 299.9, "snowforts", "DefineSprite_291");
		snowforts291.setOrigin(0, 0);

		// snowfortsOrangeflag2
		const snowfortsOrangeflag2 = this.add.sprite(756.0207, 297.9188, "snowforts", "DefineSprite_278/DefineSprite_278_0001");
		snowfortsOrangeflag2.setOrigin(0, 0);
		snowfortsOrangeflag2.scaleX = 1.0396;
		snowfortsOrangeflag2.scaleY = 1.0571;
		snowfortsOrangeflag2.angle = 15.0005;
		snowfortsOrangeflag2.setTint(0x385cff);

		// snowforts294
		const snowforts294 = this.add.image(1144, 478.9, "snowforts", "DefineSprite_294");
		snowforts294.setOrigin(0, 0);

		// snowforts296
		const snowforts296 = this.add.image(965.8, 415.3, "snowforts", "DefineSprite_296");
		snowforts296.setOrigin(0, 0);

		// snowfortsInterface
		const snowfortsInterface = this.add.image(239, -81, "snowforts", "DefineSprite_298");
		snowfortsInterface.setOrigin(0, 0);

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
		const snowFortsPlazaTrigger = this.createTriggerArea([[1495.1, 424.5, 1496.8, 437.7, 1496.8, 449.9, 1495.1, 461.1, 1491.6, 471.3, 1486.4, 480.6, 1479.4, 488.8, 1471.1, 495.6, 1461.8, 500.7, 1451.5, 504, 1440.2, 505.5, 1428, 505.3, 1414.8, 503.3, 1401.3, 499.7, 1388.2, 494.6, 1375.4, 488.1, 1350.8, 470.5, 1328.3, 447.5, 1311.1, 422.7, 1299.9, 396.5, 1296.5, 382.9, 1294.8, 369.7, 1294.8, 357.5, 1296.5, 346.3, 1300, 336.1, 1305.2, 326.8, 1312.2, 318.6, 1320.5, 311.8, 1329.8, 306.7, 1340.1, 303.4, 1351.4, 301.9, 1363.6, 302.1, 1376.8, 304.1, 1390.3, 307.7, 1403.5, 312.8, 1428.7, 327.4, 1440.8, 337, 1463.3, 359.9, 1480.5, 384.7, 1491.7, 410.9]]);

		// snowFortsTownTrigger
		const snowFortsTownTrigger = this.createTriggerArea([[187.9, 394.8, 201.2, 396.6, 213.1, 399.7, 223.5, 404.3, 232.5, 410.4, 240.1, 417.8, 246.2, 426.7, 250.7, 436.6, 253.2, 446.9, 253.7, 457.8, 252.3, 469.1, 248.9, 480.9, 243.6, 493.1, 236.6, 505.3, 228.2, 516.7, 207.5, 537.4, 195.1, 546.7, 167, 562.6, 138.4, 572.7, 124.2, 575.6, 110.1, 576.8, 96.1, 576.6, 82.8, 574.8, 70.9, 571.7, 60.5, 567.1, 51.5, 561, 43.9, 553.6, 37.8, 544.7, 33.3, 534.8, 30.8, 524.5, 30.3, 513.6, 31.7, 502.3, 35.1, 490.5, 40.4, 478.3, 47.5, 466.1, 55.8, 454.6, 76.6, 434, 89, 424.7, 117.1, 408.8, 145.6, 398.6, 159.8, 395.8, 173.9, 394.6]]);

		// snowFortsStadiumTrigger
		const snowFortsStadiumTrigger = this.createTriggerArea([[596.9, 268.8, 608.9, 274.8, 619.1, 281.6, 627.4, 289.3, 634, 298, 638.7, 307.5, 641.6, 317.9, 642.6, 328.7, 641.6, 339.2, 638.6, 349.6, 633.6, 359.9, 626.6, 369.9, 617.5, 379.8, 606.9, 389, 595.3, 397.1, 582.7, 404, 554.3, 414.5, 522.6, 420.4, 492.3, 420.8, 464.3, 415.4, 451.1, 410.6, 439.1, 404.6, 428.9, 397.8, 420.6, 390.1, 414, 381.4, 409.3, 371.9, 406.4, 361.5, 405.4, 350.7, 406.4, 340.2, 409.4, 329.8, 414.4, 319.5, 421.4, 309.5, 430.5, 299.6, 441.1, 290.4, 452.7, 282.3, 479, 269.6, 493.7, 264.9, 525.5, 259, 540.9, 258.1, 570, 260.6, 583.8, 264]]);

		this.collisionMap = this.createCollisionMap(this, 760, 480, "snow_forts_walking_trigger");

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

		updateClockTower(snowfortsClocktowerTimeText, snowfortsClocktowerMeridiemText, snowfortsClocktowerDayText);
		this.time.addEvent({
			delay: 1000,
			loop: true,
			callback: () => {
				updateClockTower(snowfortsClocktowerTimeText, snowfortsClocktowerMeridiemText, snowfortsClocktowerDayText);
			}
		});

		this.events.on("snowball-land", (snowBallManager, snowball, x, y) => {
			hitClockTarget(snowfortsClocktower, snowBallManager, snowball, x, y);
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
