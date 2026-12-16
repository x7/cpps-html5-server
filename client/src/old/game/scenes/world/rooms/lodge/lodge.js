import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_LODGE, SCENE_ROOM_ATTIC, SCENE_ROOM_SKI_LODGE, SCENE_ROOM_SKI_VILLAGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';
import { preloadTables } from '../../../../../../shared/game/tables/roomTables.js';
import { onTableClick, setupTables } from '../../tables/tableHelper.js';

export class SkiLodgeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_LODGE, "Ski Lodge");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lodge",
			paths: ["assets/world/rooms/lodge/lodge.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "lodge_walking_trigger",
			paths: ["assets/world/rooms/lodge/lodge_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "lodge_music",
			paths: ["assets/world/rooms/lodge/lodge_music.mp3"]
		});

		preloadTables(this);
	}

	createContent() {
		// lodgeEdges
		const lodgeEdges = this.add.image(-14.4, 0, "lodge", "lodgeBackgroundIdle0001");
		lodgeEdges.setOrigin(0, 0);
		lodgeEdges.scaleY = 1.0021;

		// lodge11
		const lodge11 = this.add.image(761.1, 247.7, "lodge", "DefineShape_11");
		lodge11.setOrigin(0, 0);

		// lodgeBackground
		const lodgeBackground = this.add.image(-14.4, 2, "lodge", "lodgeBackgroundIdle0001");
		lodgeBackground.setOrigin(0, 0);

		// lodgeBackground2
		const lodgeBackground2 = this.add.sprite(1288.9, 439.6, "lodge", "lodgeBackground2Idle0001");
		lodgeBackground2.setOrigin(0, 0);

		// lodgeAtticBtn
		const lodgeAtticBtn = this.add.image(1163.9, 2, "lodge", "Shape_55");
		lodgeAtticBtn.setOrigin(0, 0);
		lodgeAtticBtn.alpha = 0.001;
		lodgeAtticBtn.setDepth(1581);

		// lodge59
		const lodge59 = this.add.image(1169.3, 683.2, "lodge", "DefineSprite_59");
		lodge59.setOrigin(0, 0);
		lodge59.setDepth(360638);

		// lodgeChair
		const lodgeChair = this.add.sprite(1218.2, 624.2, "lodge", "DefineSprite_61/DefineSprite_61_0001");
		lodgeChair.setOrigin(0, 0);
		lodgeChair.setDepth(411609);

		// lodgeTable205
		const lodgeTable205 = this.add.sprite(678.9, 426.4, "lodge", "DefineSprite_71/DefineSprite_71_0001");
		lodgeTable205.setOrigin(0, 0);
		lodgeTable205.visible = false;
		lodgeTable205.scaleX = -0.7417;
		lodgeTable205.scaleY = 0.7486;
		lodgeTable205.setDepth(256300);

		// lodgeTable205States
		const lodgeTable205States = this.add.sprite(527, 424, "lodge", "lodgeTable205States0001");
		lodgeTable205States.setOrigin(0, 0);
		lodgeTable205States.setDepth(256300);

		// lodgeGameBtn
		const lodgeGameBtn = this.add.image(637.3, 426.7, "lodge", "Shape_63");
		lodgeGameBtn.setOrigin(0, 0);
		lodgeGameBtn.scaleX = -2;
		lodgeGameBtn.scaleY = 2;
		lodgeGameBtn.alpha = 0.001;
		lodgeGameBtn.setDepth(256300);

		// lodgeTable206
		const lodgeTable206 = this.add.sprite(647, 684.8336, "lodge", "DefineSprite_76/DefineSprite_76_0001");
		lodgeTable206.setOrigin(0, 0);
		lodgeTable206.visible = false;
		lodgeTable206.scaleX = -0.775;
		lodgeTable206.scaleY = 0.7576;
		lodgeTable206.setDepth(396310);

		// lodgeTable206States
		const lodgeTable206States = this.add.sprite(510, 701, "lodge", "lodgeTable206States0001");
		lodgeTable206States.setOrigin(0, 0);
		lodgeTable206States.setDepth(396310);

		// lodgeGameBtn2
		const lodgeGameBtn2 = this.add.image(621.3, 698.7, "lodge", "Shape_63");
		lodgeGameBtn2.setOrigin(0, 0);
		lodgeGameBtn2.scaleX = -2;
		lodgeGameBtn2.scaleY = 2;
		lodgeGameBtn2.alpha = 0.001;
		lodgeGameBtn2.setDepth(396310);

		// lodgeTable207
		const lodgeTable207 = this.add.sprite(1110.9, 713.2722, "lodge", "DefineSprite_79/DefineSprite_79_0001");
		lodgeTable207.setOrigin(0, 0);
		lodgeTable207.visible = false;
		lodgeTable207.scaleX = -0.9537;
		lodgeTable207.scaleY = 0.8119;
		lodgeTable207.setDepth(406510);

		// lodgeTable207States
		const lodgeTable207States = this.add.sprite(944, 720, "lodge", "lodgeTable207States0001");
		lodgeTable207States.setOrigin(0, 0);
		lodgeTable207States.setDepth(406510);

		// lodgeGameBtn3
		const lodgeGameBtn3 = this.add.image(1061.3, 718.7, "lodge", "Shape_63");
		lodgeGameBtn3.setOrigin(0, 0);
		lodgeGameBtn3.scaleX = -2;
		lodgeGameBtn3.scaleY = 2;
		lodgeGameBtn3.alpha = 0.001;
		lodgeGameBtn3.setDepth(406510);

		// lodgeCash
		const lodgeCash = this.add.sprite(452.6, 197.8, "lodge", "DefineSprite_97/DefineSprite_97_0001");
		lodgeCash.setOrigin(0, 0);
		lodgeCash.setDepth(148248);

		// lodge99
		const lodge99 = this.add.image(505.3998, 234.2005, "lodge", "Shape_98");
		lodge99.setOrigin(0, 0);
		lodge99.scaleX = 0.4222;
		lodge99.scaleY = 1.0333;
		lodge99.alpha = 0.001;
		lodge99.setDepth(148248);

		// lodge102
		const lodge102 = this.add.image(740.6, 221.5, "lodge", "DefineSprite_102");
		lodge102.setOrigin(0, 0);
		lodge102.setDepth(126408);

		// lodgeLureBtn
		const lodgeLureBtn = this.add.image(800.3391, 378.3834, "lodge", "Shape_110");
		lodgeLureBtn.setOrigin(0, 0);
		lodgeLureBtn.alpha = 0.001;
		lodgeLureBtn.setDepth(215397);

		// lodgeLureBtnUp
		const lodgeLureBtnUp = this.add.image(804.7011, 393.0011, "lodge", "Shape_103");
		lodgeLureBtnUp.setOrigin(0, 0);
		lodgeLureBtnUp.setDepth(215397);

		// lodgeLureBtnDownOver
		const lodgeLureBtnDownOver = this.add.image(810.4949, 410.8154, "lodge", "Shape_106");
		lodgeLureBtnDownOver.setOrigin(0, 0);
		lodgeLureBtnDownOver.visible = false;
		lodgeLureBtnDownOver.setDepth(215397);

		// lodgeLureBtnDownOver2
		const lodgeLureBtnDownOver2 = this.add.image(826.3935, 415.2107, "lodge", "DefineSprite_108");
		lodgeLureBtnDownOver2.setOrigin(0, 0);
		lodgeLureBtnDownOver2.scaleX = 0.3672;
		lodgeLureBtnDownOver2.scaleY = 0.3672;
		lodgeLureBtnDownOver2.visible = false;
		lodgeLureBtnDownOver2.setDepth(215397);

		// lodgeLureBtnDownOver3
		const lodgeLureBtnDownOver3 = this.add.image(845.7232, 415.5212, "lodge", "DefineSprite_108");
		lodgeLureBtnDownOver3.setOrigin(0, 0);
		lodgeLureBtnDownOver3.scaleX = 0.3668;
		lodgeLureBtnDownOver3.scaleY = 0.3668;
		lodgeLureBtnDownOver3.angle = 20.3227;
		lodgeLureBtnDownOver3.visible = false;
		lodgeLureBtnDownOver3.setDepth(215397);

		// lodgeLureBtnDownOver4
		const lodgeLureBtnDownOver4 = this.add.image(841.7274, 420.5159, "lodge", "DefineSprite_108");
		lodgeLureBtnDownOver4.setOrigin(0, 0);
		lodgeLureBtnDownOver4.scaleX = 0.3668;
		lodgeLureBtnDownOver4.scaleY = 0.3668;
		lodgeLureBtnDownOver4.angle = 20.3227;
		lodgeLureBtnDownOver4.visible = false;
		lodgeLureBtnDownOver4.setDepth(215397);

		// lodgeLureBtnDownOver5
		const lodgeLureBtnDownOver5 = this.add.image(851.7168, 421.5148, "lodge", "DefineSprite_108");
		lodgeLureBtnDownOver5.setOrigin(0, 0);
		lodgeLureBtnDownOver5.scaleX = 0.3668;
		lodgeLureBtnDownOver5.scaleY = 0.3668;
		lodgeLureBtnDownOver5.angle = 20.3227;
		lodgeLureBtnDownOver5.visible = false;
		lodgeLureBtnDownOver5.setDepth(215397);

		// lodgeLureBtnDownOver6
		const lodgeLureBtnDownOver6 = this.add.image(816.0539, 423.9534, "lodge", "DefineSprite_108");
		lodgeLureBtnDownOver6.setOrigin(0, 0);
		lodgeLureBtnDownOver6.scaleX = 0.3663;
		lodgeLureBtnDownOver6.scaleY = 0.3663;
		lodgeLureBtnDownOver6.angle = -7.5201;
		lodgeLureBtnDownOver6.visible = false;
		lodgeLureBtnDownOver6.setDepth(215397);

		// lodgeLureBtnDownOver7
		const lodgeLureBtnDownOver7 = this.add.image(833.736, 421.5148, "lodge", "DefineSprite_108");
		lodgeLureBtnDownOver7.setOrigin(0, 0);
		lodgeLureBtnDownOver7.scaleX = 0.3668;
		lodgeLureBtnDownOver7.scaleY = 0.3668;
		lodgeLureBtnDownOver7.angle = 20.3227;
		lodgeLureBtnDownOver7.visible = false;
		lodgeLureBtnDownOver7.setDepth(215397);

		// lodgeLureBtnDownOver8
		const lodgeLureBtnDownOver8 = this.add.image(796.4099, 378.1503, "lodge", "Shape_109");
		lodgeLureBtnDownOver8.setOrigin(0, 0);
		lodgeLureBtnDownOver8.visible = false;
		lodgeLureBtnDownOver8.setDepth(215397);

		// lodgeLureBtnDownOverUp
		const lodgeLureBtnDownOverUp = this.add.image(800.2529, 401.872, "lodge", "DefineSprite_105");
		lodgeLureBtnDownOverUp.setOrigin(0, 0);
		lodgeLureBtnDownOverUp.setDepth(215397);

		// lodgeLodgeCatBtn
		const lodgeLodgeCatBtn = this.add.zone(1446.25, 897, 125.3, 107.8);
		lodgeLodgeCatBtn.setDepth(FOREGROUND_DEPTH);

		// lodgeLodgeCatBtnUp
		const lodgeLodgeCatBtnUp = this.add.image(1388.9, 848.7, "lodge", "Shape_113");
		lodgeLodgeCatBtnUp.setOrigin(0, 0);
		lodgeLodgeCatBtnUp.setDepth(FOREGROUND_DEPTH);

		// lodgeLodgeCatBtnDownOver
		const lodgeLodgeCatBtnDownOver = this.add.image(1383.6, 844.2, "lodge", "Shape_114");
		lodgeLodgeCatBtnDownOver.setOrigin(0, 0);
		lodgeLodgeCatBtnDownOver.visible = false;
		lodgeLodgeCatBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// lodgeLodgeCatObjBtn
		const lodgeLodgeCatObjBtn = this.add.image(821.3314, 247.9118, "lodge", "Shape_126");
		lodgeLodgeCatObjBtn.setOrigin(0, 0);
		lodgeLodgeCatObjBtn.scaleX = 0.9985;
		lodgeLodgeCatObjBtn.scaleY = 0.9985;
		lodgeLodgeCatObjBtn.angle = -1.2092;
		lodgeLodgeCatObjBtn.alpha = 0.001;
		lodgeLodgeCatObjBtn.setDepth(298419);

		// lodgeLodgeCatObjBtnUp
		const lodgeLodgeCatObjBtnUp = this.add.image(827.1215, 247.7896, "lodge", "Shape_118");
		lodgeLodgeCatObjBtnUp.setOrigin(0, 0);
		lodgeLodgeCatObjBtnUp.scaleX = 0.9985;
		lodgeLodgeCatObjBtnUp.scaleY = 0.9985;
		lodgeLodgeCatObjBtnUp.angle = -1.2092;
		lodgeLodgeCatObjBtnUp.setDepth(298419);

		// lodgeLodgeCatObjBtnDownOver
		const lodgeLodgeCatObjBtnDownOver = this.add.sprite(827.0688, 245.2939, "lodge", "DefineSprite_125/DefineSprite_125_0001");
		lodgeLodgeCatObjBtnDownOver.setOrigin(0, 0);
		lodgeLodgeCatObjBtnDownOver.scaleX = 0.9985;
		lodgeLodgeCatObjBtnDownOver.scaleY = 0.9985;
		lodgeLodgeCatObjBtnDownOver.angle = -1.2092;
		lodgeLodgeCatObjBtnDownOver.visible = false;
		lodgeLodgeCatObjBtnDownOver.setDepth(298419);

		// lodgeLodgeCatObjBtnDownOverUp
		const lodgeLodgeCatObjBtnDownOverUp = this.add.image(844.605, 243.3257, "lodge", "Shape_119");
		lodgeLodgeCatObjBtnDownOverUp.setOrigin(0, 0);
		lodgeLodgeCatObjBtnDownOverUp.scaleX = 0.9985;
		lodgeLodgeCatObjBtnDownOverUp.scaleY = 0.9985;
		lodgeLodgeCatObjBtnDownOverUp.angle = -1.2092;
		lodgeLodgeCatObjBtnDownOverUp.setDepth(298419);

		// lodgeVillageBtn
		const lodgeVillageBtn = this.add.zone(119.15, 460.9, 78.3, 311.4);
		lodgeVillageBtn.setDepth(230059);

		// lodgeVillageBtnDownOver
		const lodgeVillageBtnDownOver = this.add.image(82.1, 308.4, "lodge", "Shape_139");
		lodgeVillageBtnDownOver.setOrigin(0, 0);
		lodgeVillageBtnDownOver.visible = false;
		lodgeVillageBtnDownOver.setDepth(230059);

		// lodgeVillageBtnUp
		const lodgeVillageBtnUp = this.add.image(78.5, 303.7, "lodge", "Shape_138");
		lodgeVillageBtnUp.setOrigin(0, 0);
		lodgeVillageBtnUp.setDepth(230059);

		// lodgeVillageBtnDownOver2
		const lodgeVillageBtnDownOver2 = this.add.image(77.5, 321.5, "lodge", "Shape_140");
		lodgeVillageBtnDownOver2.setOrigin(0, 0);
		lodgeVillageBtnDownOver2.visible = false;
		lodgeVillageBtnDownOver2.setDepth(230059);

		// lodgeFishBtn
		const lodgeFishBtn = this.add.zone(999.05, 294.95, 240.3, 360.7);
		lodgeFishBtn.setDepth(58439);

		// lodgeFishBtnStates
		const lodgeFishBtnStates = this.add.sprite(879, 116, "lodge", "lodgeFishBtnStates0001");
		lodgeFishBtnStates.setOrigin(0, 0);
		lodgeFishBtnStates.setDepth(58439);

		// lodgeWalkingTrigger
		const lodgeWalkingTrigger = this.add.image(760, 348, "lodge_walking_trigger");
		lodgeWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 348, "lodge_walking_trigger");

		// lodgeVillageExit
		const lodgeVillageExit = this.add.image(289.2, 564.9, "lodge", "DefineSprite_130");
		lodgeVillageExit.setOrigin(0, 0);
		lodgeVillageExit.scaleX = -1.003;
		lodgeVillageExit.scaleY = 1.0014;
		lodgeVillageExit.alpha = 0.001;
		this.triggers.push([lodgeVillageExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_VILLAGE, 1068, 540);
		}]);

		// lodgeFishTrigger
		const lodgeFishTrigger = this.add.image(858.9, 416, "lodge", "DefineSprite_132");
		lodgeFishTrigger.setOrigin(0, 0);
		lodgeFishTrigger.alpha = 0.001;
		this.triggers.push([lodgeFishTrigger, () => {
			onGameTrigger(this, "fish");
		}]);

		// lodgeAtticExit
		const lodgeAtticExit = this.add.image(1127.9, 417, "lodge", "DefineSprite_134");
		lodgeAtticExit.setOrigin(0, 0);
		lodgeAtticExit.alpha = 0.001;
		this.triggers.push([lodgeAtticExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_ATTIC, 966, 560);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lodgeBackground2Idle",
			"phaserAnimationKey": "lodgeBackground2IdlePlay",
			"textureKey": "lodge",
			"framePrefix": "lodgeBackground2Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lodgeLodgeCatObjBtnDownOverAnimation",
			"phaserAnimationKey": "lodgeLodgeCatObjBtnDownOverAnimationPlay",
			"textureKey": "lodge",
			"framePrefix": "DefineSprite_125/DefineSprite_125_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lodgeFishBtnDownOver5Animation",
			"phaserAnimationKey": "lodgeFishBtnDownOver5AnimationPlay",
			"textureKey": "lodge",
			"framePrefix": "DefineSprite_154/DefineSprite_154_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		lodgeBackground2.play("lodgeBackground2IdlePlay");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lodgeFishBtnStatesOver",
			"phaserAnimationKey": "lodgeFishBtnStatesOverPlay",
			"textureKey": "lodge",
			"framePrefix": "lodgeFishBtnStates",
			"frames": ["0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		lodgeAtticBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lodgeGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lodgeGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lodgeGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lodge99.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lodgeLureBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lodgeLodgeCatBtn.setInteractive({ useHandCursor: true });
		lodgeLodgeCatObjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lodgeVillageBtn.setInteractive({ useHandCursor: true });
		lodgeFishBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(lodgeGameBtn, "four_hint", 597.3, 410.7);
		addHint(lodgeGameBtn2, "four_hint", 581.3, 682.7);
		addHint(lodgeGameBtn3, "four_hint", 1021.3, 702.7);
		addHint(lodgeFishBtn, "fish_hint", 953.3, 229);

		lodgeLureBtn.on("pointerover", () => {
			lodgeLureBtnUp.visible = false;
			lodgeLureBtnDownOver.visible = true;
			lodgeLureBtnDownOver2.visible = true;
			lodgeLureBtnDownOver3.visible = true;
			lodgeLureBtnDownOver4.visible = true;
			lodgeLureBtnDownOver5.visible = true;
			lodgeLureBtnDownOver6.visible = true;
			lodgeLureBtnDownOver7.visible = true;
			lodgeLureBtnDownOver8.visible = true;
		});

		lodgeLureBtn.on("pointerout", () => {
			lodgeLureBtnUp.visible = true;
			lodgeLureBtnDownOver.visible = false;
			lodgeLureBtnDownOver2.visible = false;
			lodgeLureBtnDownOver3.visible = false;
			lodgeLureBtnDownOver4.visible = false;
			lodgeLureBtnDownOver5.visible = false;
			lodgeLureBtnDownOver6.visible = false;
			lodgeLureBtnDownOver7.visible = false;
			lodgeLureBtnDownOver8.visible = false;
		});

		lodgeLodgeCatBtn.on("pointerover", () => {
			lodgeLodgeCatBtnUp.visible = false;
			lodgeLodgeCatBtnDownOver.visible = true;
		});

		lodgeLodgeCatBtn.on("pointerout", () => {
			lodgeLodgeCatBtnUp.visible = true;
			lodgeLodgeCatBtnDownOver.visible = false;
		});

		lodgeLodgeCatObjBtn.on("pointerover", () => {
			lodgeLodgeCatObjBtnUp.visible = false;
			lodgeLodgeCatObjBtnDownOver.visible = true;
			lodgeLodgeCatObjBtnDownOver.play("lodgeLodgeCatObjBtnDownOverAnimationPlay");
		});

		lodgeLodgeCatObjBtn.on("pointerout", () => {
			lodgeLodgeCatObjBtnUp.visible = true;
			lodgeLodgeCatObjBtnDownOver.visible = false;
			lodgeLodgeCatObjBtnDownOver.stop();
		});

		lodgeVillageBtn.on("pointerover", () => {
			lodgeVillageBtnUp.visible = false;
			lodgeVillageBtnDownOver.visible = true;
			lodgeVillageBtnDownOver2.visible = true;
		});

		lodgeVillageBtn.on("pointerout", () => {
			lodgeVillageBtnUp.visible = true;
			lodgeVillageBtnDownOver.visible = false;
			lodgeVillageBtnDownOver2.visible = false;
		});



		lodgeVillageBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(184, 626);
		});

		lodgeFishBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1040, 340);
		});

		lodgeAtticBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1210, 460);
		});

		lodgeLodgeCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LODGE);
		});

		lodgeLodgeCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LODGE);
		});
		lodgeFishBtn.on("pointerover", () => {
			lodgeFishBtnStates.play("lodgeFishBtnStatesOverPlay");
		});

		lodgeFishBtn.on("pointerout", () => {
			lodgeFishBtnStates.stop();
			lodgeFishBtnStates.setFrame("lodgeFishBtnStates0001");
		});

		lodgeGameBtn.on("pointerup", () => {
			onTableClick(this, 205);
		});

		lodgeGameBtn2.on("pointerup", () => {
			onTableClick(this, 206);
		});

		lodgeGameBtn3.on("pointerup", () => {
			onTableClick(this, 207);
		});

		lodgeGameBtn.on("pointerover", () => {
			lodgeTable205States.setFrame("lodgeTable205States0002");
		});

		lodgeGameBtn.on("pointerout", () => {
			lodgeTable205States.setFrame("lodgeTable205States0001");
		});

		lodgeGameBtn2.on("pointerover", () => {
			lodgeTable206States.setFrame("lodgeTable206States0002");
		});

		lodgeGameBtn2.on("pointerout", () => {
			lodgeTable206States.setFrame("lodgeTable206States0001");
		});

		lodgeGameBtn3.on("pointerover", () => {
			lodgeTable207States.setFrame("lodgeTable207States0002");
		});

		lodgeGameBtn3.on("pointerout", () => {
			lodgeTable207States.setFrame("lodgeTable207States0001");
		});
		// All interactive events end here

		setupTables(this, "old_lodge", { 205: lodgeTable205States, 206: lodgeTable206States, 207: lodgeTable207States }, "four");

		playMusic(this, "lodge_music");

		super.createContent(760, 580);
	}
}
