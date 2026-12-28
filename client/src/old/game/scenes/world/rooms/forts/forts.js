import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_PLAZA, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN, SCENE_CLOSEUP_CLOCK_TOWER } from '../../../sceneNames.js';
import { updateClockTower } from './fortsHelper.js';
import { hitClockTarget } from '../../../../../../shared/game/penguin/snowballManager.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

const CLOCK_TARGET = { x: 1345, y: 154, radiusX: 25, radiusY: 30, animation: "fortsClocktowerHitPlay" };

export class SnowFortsScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SNOW_FORTS, "Snow Forts");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "forts",
			paths: ["assets/world/rooms/forts/forts.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "fortsclock",
			paths: ["assets/world/rooms/forts/fortsclock.json"]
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
			name: "CCComicrazyItalic",
			paths: ["assets/fonts/CCComicrazyItalic.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "forts_music",
			paths: ["assets/world/rooms/forts/forts_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "forts_walking_trigger",
			paths: ["assets/world/rooms/forts/forts_walking_trigger.png"]
		});
	}

	createContent() {
		// fortsBackground
		const fortsBackground = this.add.image(-38, -4.1, "forts", "fortsBackgroundIdle0001");
		fortsBackground.setOrigin(0, 0);

		// forts62
		const forts62 = this.add.image(444, 513, "forts", "DefineSprite_62");
		forts62.setOrigin(0, 0);
		forts62.setDepth(328301);

		// forts82
		const forts82 = this.add.image(654.3, 375.3, "forts", "forts82Idle0001");
		forts82.setOrigin(0, 0);
		forts82.setDepth(339327);

		// forts822
		const forts822 = this.add.sprite(575.3, 400.8, "forts", "forts822Idle0001");
		forts822.setOrigin(0, 0);
		forts822.setDepth(339327);

		// forts84
		const forts84 = this.add.image(595.6, 578.2, "forts", "DefineSprite_84");
		forts84.setOrigin(0, 0);
		forts84.setDepth(348351);

		// forts86
		const forts86 = this.add.image(642.8, 758.2, "forts", "DefineSprite_86");
		forts86.setOrigin(0, 0);
		forts86.setDepth(388337);

		// forts87
		const forts87 = this.add.image(985.9213, 218.0723, "forts", "forts87Idle0001");
		forts87.setOrigin(0, 0);
		forts87.scaleX = 0.7531;
		forts87.scaleY = 0.7531;
		forts87.angle = 0.8312;
		forts87.setDepth(223491);

		// forts872
		const forts872 = this.add.sprite(926.1516, 236.412, "forts", "forts872Idle0001");
		forts872.setOrigin(0, 0);
		forts872.scaleX = 0.7531;
		forts872.scaleY = 0.7531;
		forts872.angle = 0.8312;
		forts872.setDepth(223491);

		// forts89
		const forts89 = this.add.image(895.3, 357.6, "forts", "DefineSprite_89");
		forts89.setOrigin(0, 0);
		forts89.setDepth(237511);

		// fortsClockBtn
		const fortsClockBtn = this.add.zone(1414.7, 342.15, 56.8, 105.1);
		fortsClockBtn.setDepth(185697);

		// fortsClockBtnUp
		const fortsClockBtnUp = this.add.image(1393.2, 305.7, "forts", "Shape_90");
		fortsClockBtnUp.setOrigin(0, 0);
		fortsClockBtnUp.setDepth(185697);

		// fortsClockBtnDownOver
		const fortsClockBtnDownOver = this.add.image(1393.2, 293.5, "forts", "Shape_92");
		fortsClockBtnDownOver.setOrigin(0, 0);
		fortsClockBtnDownOver.visible = false;
		fortsClockBtnDownOver.setDepth(185697);

		// fortsClockBtnDownOverUp
		const fortsClockBtnDownOverUp = this.add.image(1434.6, 374.9, "forts", "Shape_91");
		fortsClockBtnDownOverUp.setOrigin(0, 0);
		fortsClockBtnDownOverUp.scaleX = -1;
		fortsClockBtnDownOverUp.setDepth(185697);

		// fortsClocktower
		const fortsClocktower = this.add.sprite(1043.1, -13, "fortsclock", "clocktower/clocktower0001");
		fortsClocktower.setOrigin(0, 0);
		fortsClocktower.setDepth(73619);

		// fortsClockTimeText
		const fortsClockTimeText = this.add.text(1137.3, 158.4, "", {
			fontFamily: "cplcd",
			fontSize: "56px",
			color: "#dbedf0",
			align: "center"
		});
		fortsClockTimeText.setOrigin(0.5, 0.5);
		fortsClockTimeText.scaleY = 1.5142;
		fortsClockTimeText.angle = -1.41;
		fortsClockTimeText.setDepth(73619);

		// fortsClockMeridiemText
		const fortsClockMeridiemText = this.add.text(1194.2, 134, "", {
			fontFamily: "cplcd",
			fontSize: "36px",
			color: "#dbedf0"
		});
		fortsClockMeridiemText.setOrigin(0, 0.5);
		fortsClockMeridiemText.angle = -1.41;
		fortsClockMeridiemText.setDepth(73619);

		// fortsClockDayText
		const fortsClockDayText = this.add.text(1158, 221.8, "", {
			fontFamily: "CCComicrazyItalic",
			fontSize: "22px",
			color: "#000000",
			align: "center"
		});
		fortsClockDayText.setOrigin(0.5, 0.5);
		fortsClockDayText.scaleX = 0.9213;
		fortsClockDayText.angle = 3.21;
		fortsClockDayText.setDepth(73619);

		// fortsWalkingTrigger
		const fortsWalkingTrigger = this.add.image(760, 413, "forts_walking_trigger");
		fortsWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 413, "forts_walking_trigger");

		// fortsTownExit
		const fortsTownExit = this.add.image(128.2005, 366.8, "forts", "DefineSprite_150");
		fortsTownExit.setOrigin(0, 0);
		fortsTownExit.scaleX = 1.6667;
		fortsTownExit.scaleY = 0.9;
		fortsTownExit.alpha = 0.001;
		this.triggers.push([fortsTownExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_TOWN, 1240, 660);
		}]);

		// fortsRinkExit
		const fortsRinkExit = this.add.image(386.2006, 238.75, "forts", "DefineSprite_152");
		fortsRinkExit.setOrigin(0, 0);
		fortsRinkExit.scaleX = 1.6667;
		fortsRinkExit.scaleY = 0.9;
		fortsRinkExit.alpha = 0.001;
		this.triggers.push([fortsRinkExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_ICE_RINK, 780, 340);
		}]);

		// fortsPlazaExit
		const fortsPlazaExit = this.add.image(1377.6, 372.6, "forts", "DefineSprite_154");
		fortsPlazaExit.setOrigin(0, 0);
		fortsPlazaExit.alpha = 0.001;
		this.triggers.push([fortsPlazaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PLAZA, 264, 676);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forts822Idle",
			"phaserAnimationKey": "forts822IdlePlay",
			"textureKey": "forts",
			"framePrefix": "forts822Idle",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "forts872Idle",
			"phaserAnimationKey": "forts872IdlePlay",
			"textureKey": "forts",
			"framePrefix": "forts872Idle",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "fortsClocktowerHit",
			"phaserAnimationKey": "fortsClocktowerHitPlay",
			"textureKey": "fortsclock",
			"framePrefix": "clocktower/clocktower",
			"frames": [...Array.from({ length: 23 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		forts822.play("forts822IdlePlay");
		forts872.play("forts872IdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		fortsClockBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		fortsClockBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_CLOCK_TOWER);
		});

		fortsClockBtn.on("pointerover", () => {
			fortsClockBtnUp.visible = false;
			fortsClockBtnDownOver.visible = true;
		});

		fortsClockBtn.on("pointerout", () => {
			fortsClockBtnUp.visible = true;
			fortsClockBtnDownOver.visible = false;
		});
		// All interactive events end here

		updateClockTower(fortsClockTimeText, fortsClockMeridiemText, fortsClockDayText);
		this.time.addEvent({
			delay: 1000,
			loop: true,
			callback: () => {
				updateClockTower(fortsClockTimeText, fortsClockMeridiemText, fortsClockDayText);
			}
		});

		this.events.on("snowball-land", (snowballManager, snowball, x, y) => {
			hitClockTarget(fortsClocktower, CLOCK_TARGET, snowballManager, snowball, x, y);
		});

		this.events.once("shutdown", () => {
			this.events.off("snowball-land");
		});

		playMusic(this, "forts_music");

		super.createContent(960, 620);
	}
}
