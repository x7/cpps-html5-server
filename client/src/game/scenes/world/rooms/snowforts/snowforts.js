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
		// snowforts_weather_effects
		const snowforts_weather_effects = this.add.image(-1520, -160, "snowforts", "DefineSprite_174");
		snowforts_weather_effects.setOrigin(0, 0);

		// snowforts_background_179
		const snowforts_background_179 = this.add.image(-139.9, 90.9, "snowforts", "DefineSprite_179");
		snowforts_background_179.setOrigin(0, 0);

		// snowforts_town_btn
		const snowforts_town_btn = this.add.image(-20, 90, "snowforts", "Shape_180");
		snowforts_town_btn.setOrigin(0, 0);
		snowforts_town_btn.alpha = 0.001;

		// snowforts_rink_btn
		const snowforts_rink_btn = this.add.image(250, 90, "snowforts", "Shape_182");
		snowforts_rink_btn.setOrigin(0, 0);
		snowforts_rink_btn.alpha = 0.001;

		// snowforts_plaza_btn
		const snowforts_plaza_btn = this.add.image(1280, 90, "snowforts", "Shape_184");
		snowforts_plaza_btn.setOrigin(0, 0);
		snowforts_plaza_btn.alpha = 0.001;

		// snowforts_clocktower
		const snowforts_clocktower = this.add.sprite(954, -17, "snowfortsclock", "clocktower/clocktower0001");
		snowforts_clocktower.setOrigin(0, 0);

		// snowforts_clocktower_time_text
		const snowforts_clocktower_time_text = this.add.text(1099, 174, "", {
			fontFamily: "cplcd",
			fontSize: "56px",
			color: "#dbedf0",
			align: "center"
		});
		snowforts_clocktower_time_text.setOrigin(0.5, 0.5);
		snowforts_clocktower_time_text.scaleY = 1.514;
		snowforts_clocktower_time_text.angle = 1.05;

		// snowforts_clocktower_meridiem_text
		const snowforts_clocktower_meridiem_text = this.add.text(1159, 160, "", {
			fontFamily: "cplcd",
			fontSize: "36px",
			color: "#dbedf0"
		});
		snowforts_clocktower_meridiem_text.setOrigin(0, 0.5);
		snowforts_clocktower_meridiem_text.angle = -1;

		// snowforts_clocktower_day_text
		const snowforts_clocktower_day_text = this.add.text(1116, 234, "", {
			fontFamily: "cpCCComicrazyBoldItal",
			fontSize: "16px",
			color: "#ffffff",
			align: "center"
		});
		snowforts_clocktower_day_text.setOrigin(0.5, 0.5);
		snowforts_clocktower_day_text.scaleX = 0.91;
		snowforts_clocktower_day_text.angle = 4.3;

		// snowforts_254
		const snowforts_254 = this.add.image(1284.6, 576.4, "snowforts", "DefineSprite_254");
		snowforts_254.setOrigin(0, 0);

		// snowforts_256
		const snowforts_256 = this.add.image(813.7, 637.7, "snowforts", "DefineSprite_256");
		snowforts_256.setOrigin(0, 0);

		// snowforts_258
		const snowforts_258 = this.add.image(294.4, 403.4, "snowforts", "DefineSprite_258");
		snowforts_258.setOrigin(0, 0);

		// snowforts_orangeflag
		const snowforts_orangeflag = this.add.sprite(386.648, 422.161, "snowforts", "DefineSprite_278/DefineSprite_278_0001");
		snowforts_orangeflag.setOrigin(0, 0);
		snowforts_orangeflag.scaleX = 1.4689;
		snowforts_orangeflag.scaleY = 1.4936;

		// snowforts_281
		const snowforts_281 = this.add.image(613.9, 571.8, "snowforts", "DefineSprite_281");
		snowforts_281.setOrigin(0, 0);

		// snowforts_283
		const snowforts_283 = this.add.image(515.8, 701.7, "snowforts", "DefineSprite_283");
		snowforts_283.setOrigin(0, 0);

		// snowforts_285
		const snowforts_285 = this.add.image(1026.1, 387.7, "snowforts", "DefineSprite_285");
		snowforts_285.setOrigin(0, 0);

		// snowforts_287
		const snowforts_287 = this.add.image(716.9, 412.9, "snowforts", "DefineSprite_287");
		snowforts_287.setOrigin(0, 0);

		// snowforts_289
		const snowforts_289 = this.add.image(850, 380.5, "snowforts", "DefineSprite_289");
		snowforts_289.setOrigin(0, 0);

		// snowforts_291
		const snowforts_291 = this.add.image(707.2, 299.9, "snowforts", "DefineSprite_291");
		snowforts_291.setOrigin(0, 0);

		// snowforts_orangeflag_2
		const snowforts_orangeflag_2 = this.add.sprite(756.0207, 297.9188, "snowforts", "DefineSprite_278/DefineSprite_278_0001");
		snowforts_orangeflag_2.setOrigin(0, 0);
		snowforts_orangeflag_2.scaleX = 1.0396;
		snowforts_orangeflag_2.scaleY = 1.0571;
		snowforts_orangeflag_2.angle = 15.0005;
		snowforts_orangeflag_2.setTint(0x385cff);

		// snowforts_294
		const snowforts_294 = this.add.image(1144, 478.9, "snowforts", "DefineSprite_294");
		snowforts_294.setOrigin(0, 0);

		// snowforts_296
		const snowforts_296 = this.add.image(965.8, 415.3, "snowforts", "DefineSprite_296");
		snowforts_296.setOrigin(0, 0);

		// snowforts_interface
		const snowforts_interface = this.add.image(239, -81, "snowforts", "DefineSprite_298");
		snowforts_interface.setOrigin(0, 0);

		// snowforts_block
		const snowforts_block = this.add.image(0, 0, "snowforts", "DefineSprite_300");
		snowforts_block.setOrigin(0, 0);
		snowforts_block.visible = false;

		// snowforts_town
		const snowforts_town = this.add.image(-1.5449, 475.1836, "snowforts", "DefineSprite_302");
		snowforts_town.setOrigin(0, 0);
		snowforts_town.scaleX = 1.4342;
		snowforts_town.scaleY = 1.4385;
		snowforts_town.angle = -29.5;
		snowforts_town.visible = false;

		// snowforts_rink
		const snowforts_rink = this.add.image(391.8296, 283.0813, "snowforts", "DefineSprite_302");
		snowforts_rink.setOrigin(0, 0);
		snowforts_rink.scaleX = 1.4328;
		snowforts_rink.scaleY = 1.4371;
		snowforts_rink.angle = -10.5009;
		snowforts_rink.visible = false;

		// snowforts_plaza
		const snowforts_plaza = this.add.image(1368.9226, 262.9017, "snowforts", "DefineSprite_302");
		snowforts_plaza.setOrigin(0, 0);
		snowforts_plaza.scaleX = 1.4283;
		snowforts_plaza.scaleY = 1.4326;
		snowforts_plaza.angle = 45.5026;
		snowforts_plaza.visible = false;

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

		snowforts_orangeflag.play("snowforts_orangeflag_animation_play");
		snowforts_orangeflag_2.play("snowforts_orangeflag_2_animation_play");
		// Creating animations ends here

		// snow_forts_walking_trigger
		const snow_forts_walking_trigger = this.physics.add.sprite(752, 480, "snow_forts_walking_trigger");
		snow_forts_walking_trigger.alpha = 0.001;
		snow_forts_walking_trigger.alphaTopLeft = 0.001;
		snow_forts_walking_trigger.alphaTopRight = 0.001;
		snow_forts_walking_trigger.alphaBottomLeft = 0.001;
		snow_forts_walking_trigger.alphaBottomRight = 0.001;
		snow_forts_walking_trigger.body.setSize(1520, 960, false);

		// snow_forts_plaza_trigger
		const snow_forts_plaza_trigger = this.add.rectangle(1454, 440, 128, 128);
		snow_forts_plaza_trigger.scaleX = 1.3915072266485704;
		snow_forts_plaza_trigger.scaleY = 0.44837313355325203;
		snow_forts_plaza_trigger.alpha = 0.001;
		snow_forts_plaza_trigger.isFilled = true;
		this.physics.add.existing(snow_forts_plaza_trigger);

		// snow_forts_town_trigger
		const snow_forts_town_trigger = this.add.rectangle(167, 471, 128, 128);
		snow_forts_town_trigger.scaleX = 2.3324957018156485;
		snow_forts_town_trigger.scaleY = 0.44837313355325203;
		snow_forts_town_trigger.alpha = 0.001;
		snow_forts_town_trigger.isFilled = true;
		this.physics.add.existing(snow_forts_town_trigger);

		// snow_forts_stadium_trigger
		const snow_forts_stadium_trigger = this.add.rectangle(550, 366, 128, 128);
		snow_forts_stadium_trigger.scaleX = 1.3915072266485704;
		snow_forts_stadium_trigger.scaleY = 0.44837313355325203;
		snow_forts_stadium_trigger.alpha = 0.001;
		snow_forts_stadium_trigger.isFilled = true;
		this.physics.add.existing(snow_forts_stadium_trigger);

		this.collisionMap = this.createCollisionMap(this, 752, 480, "snow_forts_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([snow_forts_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([snow_forts_plaza_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([snow_forts_town_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN);
		}]);

		this.triggers.push([snow_forts_stadium_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_ICE_RINK);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		snowforts_town_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		snowforts_rink_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		snowforts_plaza_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		updateClockTower(snowforts_clocktower_time_text, snowforts_clocktower_meridiem_text, snowforts_clocktower_day_text);
		this.time.addEvent({
			delay: 1000,
			loop: true,
			callback: () => {
				updateClockTower(snowforts_clocktower_time_text, snowforts_clocktower_meridiem_text, snowforts_clocktower_day_text);
			}
		});

		this.events.on("snowball-land", (snowBallManager, snowball, x, y) => {
			hitClockTarget(snowforts_clocktower, snowBallManager, snowball, x, y);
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
