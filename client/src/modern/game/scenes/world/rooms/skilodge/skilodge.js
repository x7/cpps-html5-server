import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_SKI_LODGE, SCENE_GAME_ICE_FISHING, SCENE_ROOM_ATTIC, SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKI_LODGE, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKI_LODGE_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { preloadTables } from "../../../../../../shared/game/tables/roomTables.js";
import { onTableClick, onTableTrigger, setupTables } from "../../tables/tableHelper";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"skilodge_sfx_DoorLClose.mp3",
	"skilodge_sfx_DoorLOpen.mp3",
	"skilodge_sfx_DoorMClose.mp3",
	"skilodge_sfx_DoorMOpen.mp3",
	"skilodge_sfx_DoorRClose.mp3",
	"skilodge_sfx_DoorROpen.mp3",
	"skilodge_sfx_LightOff.mp3",
	"skilodge_sfx_LightOn.mp3",
	"skilodge_sound_323.mp3"
];

export class SkiLodgeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_LODGE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skilodge",
			paths: ["assets/world/rooms/skilodge/skilodge.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "skilodge-hit-triggers",
			paths: ["assets/world/rooms/skilodge/skilodge-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ski_lodge_walking_trigger",
			"paths": ["assets/world/rooms/skilodge/ski_lodge_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/skilodge/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": SKI_LODGE_ROOM_MUSIC,
			"paths": [`assets/world/rooms/skilodge/${SKI_LODGE_ROOM_MUSIC}.mp3`]
		});

		preloadTables(this);
	}

	createContent() {
		// skilodgeBackground
		const skilodgeBackground = this.add.image(-256.6, -355.5, "skilodge", "skilodge_background_idle_0001");
		skilodgeBackground.setOrigin(0, 0);

		// skilodgeBackground2
		const skilodgeBackground2 = this.add.sprite(388.1, 125.4, "skilodge", "skilodge_background_2_idle_0001");
		skilodgeBackground2.setOrigin(0, 0);

		// skilodgeBackground2Cover
		const skilodgeBackground2Cover = this.add.image(383.8, 121, "skilodge", "skilodge_background_2_cover_idle_0001");
		skilodgeBackground2Cover.setOrigin(0, 0);

		// skilodgePuffleBtn
		const skilodgePuffleBtn = this.add.image(356.3, 62, "skilodge", "Shape_82");
		skilodgePuffleBtn.setOrigin(0, 0);
		skilodgePuffleBtn.alpha = 0.001;

		// skilodgeAtticBtn
		const skilodgeAtticBtn = this.add.image(1153.4927, 41.0727, "skilodge", "Shape_82");
		skilodgeAtticBtn.setOrigin(0, 0);
		skilodgeAtticBtn.scaleX = 1.3268;
		skilodgeAtticBtn.scaleY = 1.3548;
		skilodgeAtticBtn.alpha = 0.001;
		skilodgeAtticBtn.setDepth(174595);

		// skilodgeVillageBtn
		const skilodgeVillageBtn = this.add.image(30.5647, 322.4563, "skilodge", "Shape_82");
		skilodgeVillageBtn.setOrigin(0, 0);
		skilodgeVillageBtn.scaleX = 0.9945;
		skilodgeVillageBtn.scaleY = 0.9246;
		skilodgeVillageBtn.angle = -38.3377;
		skilodgeVillageBtn.alpha = 0.001;
		skilodgeVillageBtn.setDepth(159033);

		// skilodgeFishBtn
		const skilodgeFishBtn = this.add.image(918.2, 60, "skilodge", "Shape_82");
		skilodgeFishBtn.setOrigin(0, 0);
		skilodgeFishBtn.alpha = 0.001;
		skilodgeFishBtn.setDepth(65479);

		// skilodge132
		const skilodge132 = this.add.image(1214, 414, "skilodge", "DefineSprite_132");
		skilodge132.setOrigin(0, 0);
		skilodge132.setDepth(222688);

		// skilodge134
		const skilodge134 = this.add.image(684.7, 413.9, "skilodge", "DefineSprite_134");
		skilodge134.setOrigin(0, 0);
		skilodge134.setDepth(219479);

		// skilodge136
		const skilodge136 = this.add.image(547.1, 441.9, "skilodge", "DefineSprite_136");
		skilodge136.setOrigin(0, 0);
		skilodge136.setDepth(243286);

		// skilodge138
		const skilodge138 = this.add.image(576.6, 362.7, "skilodge", "DefineSprite_138");
		skilodge138.setOrigin(0, 0);
		skilodge138.setDepth(256338);

		// skilodge140
		const skilodge140 = this.add.image(594.7, 519.9, "skilodge", "DefineSprite_140");
		skilodge140.setOrigin(0, 0);
		skilodge140.setDepth(304333);

		// skilodge142
		const skilodge142 = this.add.image(1011.6, 478.2, "skilodge", "DefineSprite_142");
		skilodge142.setOrigin(0, 0);
		skilodge142.setDepth(244509);

		// skilodge145
		const skilodge145 = this.add.image(619.7, 718, "skilodge", "DefineSprite_145");
		skilodge145.setOrigin(0, 0);
		skilodge145.setDepth(368338);

		// skilodge147
		const skilodge147 = this.add.image(503.8, 687.9, "skilodge", "DefineSprite_147");
		skilodge147.setOrigin(0, 0);
		skilodge147.setDepth(356269);

		// skilodgeVillage
		const skilodgeVillage = this.add.sprite(28.1, 272.7, "skilodge", "DefineSprite_158/DefineSprite_158_0001");
		skilodgeVillage.setOrigin(0, 0);
		skilodgeVillage.setDepth(159033);

		// skilodge159
		const skilodge159 = this.add.image(857.6, 541.7, "skilodge", "DefineSprite_159");
		skilodge159.setOrigin(0, 0);
		skilodge159.setDepth(276431);

		// skilodge161
		const skilodge161 = this.add.image(179.5, 359.8, "skilodge", "DefineSprite_161");
		skilodge161.setOrigin(0, 0);
		skilodge161.setDepth(202135);

		// skilodge178
		const skilodge178 = this.add.image(-40.8, 462.1, "skilodge", "DefineSprite_178");
		skilodge178.setOrigin(0, 0);
		skilodge178.setDepth(336122);

		// skilodge180
		const skilodge180 = this.add.image(75.6, 585.4, "skilodge", "DefineSprite_180");
		skilodge180.setOrigin(0, 0);
		skilodge180.setDepth(349051);

		// skilodge182
		const skilodge182 = this.add.image(-141.5, 508.1, "skilodge", "DefineSprite_182");
		skilodge182.setOrigin(0, 0);
		skilodge182.setDepth(376015);

		// skilodge339
		const skilodge339 = this.add.image(1234.9, -48.9, "skilodge", "skilodge_339_idle_0001");
		skilodge339.setOrigin(0, 0);
		skilodge339.setDepth(259633);

		// skilodge3392
		const skilodge3392 = this.add.sprite(1330.6432, 493.0196, "skilodge", "skilodge_339_2_idle_0001");
		skilodge3392.setOrigin(0, 0);
		skilodge3392.setDepth(259633);

		// skilodge3392Cover
		const skilodge3392Cover = this.add.image(1325.7, 488.9, "skilodge", "skilodge_339_2_cover_idle_0001");
		skilodge3392Cover.setOrigin(0, 0);
		skilodge3392Cover.setDepth(259633);

		// skilodge341
		const skilodge341 = this.add.image(1231.5, 729.8, "skilodge", "DefineSprite_341");
		skilodge341.setOrigin(0, 0);
		skilodge341.setDepth(365616);

		// skilodge343
		const skilodge343 = this.add.image(815.4, 264.1, "skilodge", "DefineSprite_343");
		skilodge343.setOrigin(0, 0);
		skilodge343.setDepth(152431);

		// skilodgeFishDoor
		const skilodgeFishDoor = this.add.sprite(859.4, 55.7, "skilodge", "DefineSprite_352/DefineSprite_352_0001");
		skilodgeFishDoor.setOrigin(0, 0);
		skilodgeFishDoor.setDepth(65479);

		// skilodgeAttic
		const skilodgeAttic = this.add.sprite(1163.2, -15.5, "skilodge", "DefineSprite_355/DefineSprite_355_0001");
		skilodgeAttic.setOrigin(0, 0);
		skilodgeAttic.setDepth(174595);

		// skilodgeVillage2
		const skilodgeVillage2 = this.add.image(314.8, 422.1, "skilodge", "DefineSprite_357");
		skilodgeVillage2.setOrigin(0, 0);
		skilodgeVillage2.scaleY = -1;
		skilodgeVillage2.angle = 180;
		skilodgeVillage2.visible = false;
		skilodgeVillage2.setDepth(159033);

		// skilodgeFish
		const skilodgeFish = this.add.image(898.8, 260, "skilodge", "DefineSprite_359");
		skilodgeFish.setOrigin(0, 0);
		skilodgeFish.visible = false;

		// skilodgeAttic2
		const skilodgeAttic2 = this.add.image(1181.9, 176.9, "skilodge", "DefineSprite_360");
		skilodgeAttic2.setOrigin(0, 0);
		skilodgeAttic2.visible = false;
		skilodgeAttic2.setDepth(174595);

		// skilodgeTable205
		const skilodgeTable205 = this.add.image(878.602, 533.2112, "skilodge", "DefineSprite_362");
		skilodgeTable205.setOrigin(0, 0);
		skilodgeTable205.visible = false;
		skilodgeTable205.setDepth(270513);

		// skilodgeTable206
		const skilodgeTable206 = this.add.image(748.702, 671.1112, "skilodge", "DefineSprite_362");
		skilodgeTable206.setOrigin(0, 0);
		skilodgeTable206.visible = false;
		skilodgeTable206.setDepth(324434);

		// skilodgeTable207
		const skilodgeTable207 = this.add.image(1036.702, 667.1112, "skilodge", "DefineSprite_362");
		skilodgeTable207.setOrigin(0, 0);
		skilodgeTable207.visible = false;
		skilodgeTable207.setDepth(345545);

		// skilodgePufflewild
		const skilodgePufflewild = this.add.image(359.1, 260, "skilodge", "DefineSprite_359");
		skilodgePufflewild.setOrigin(0, 0);
		skilodgePufflewild.visible = false;

		// skilodgeTable2062
		const skilodgeTable2062 = this.add.image(914.7, 601.6, "skilodge", "skilodge_table206_2_idle_0001");
		skilodgeTable2062.setOrigin(0, 0);
		skilodgeTable2062.scaleY = -1;
		skilodgeTable2062.angle = 180;
		skilodgeTable2062.setDepth(324434);

		// skilodgeTable20622
		const skilodgeTable20622 = this.add.sprite(908.3, 553.1, "skilodge", "skilodge_table206_2_2_idle_0001");
		skilodgeTable20622.setOrigin(0, 0);
		skilodgeTable20622.scaleY = -1;
		skilodgeTable20622.angle = 180;
		skilodgeTable20622.setDepth(324434);

		// skilodgeGameBtn
		const skilodgeGameBtn = this.add.image(888.6, 554.9, "skilodge", "Shape_367");
		skilodgeGameBtn.setOrigin(0, 0);
		skilodgeGameBtn.scaleX = 2;
		skilodgeGameBtn.scaleY = -2;
		skilodgeGameBtn.angle = 180;
		skilodgeGameBtn.alpha = 0.001;
		skilodgeGameBtn.setDepth(324434);

		// skilodgeTable2072
		const skilodgeTable2072 = this.add.image(1043.6, 643.1, "skilodge", "skilodge_table207_2_idle_0001");
		skilodgeTable2072.setOrigin(0, 0);
		skilodgeTable2072.setDepth(345545);

		// skilodgeTable20722
		const skilodgeTable20722 = this.add.sprite(1050, 594.6, "skilodge", "skilodge_table207_2_2_idle_0001");
		skilodgeTable20722.setOrigin(0, 0);
		skilodgeTable20722.setDepth(345545);

		// skilodgeGameBtn2
		const skilodgeGameBtn2 = this.add.image(1069.7, 596.4, "skilodge", "Shape_367");
		skilodgeGameBtn2.setOrigin(0, 0);
		skilodgeGameBtn2.scaleX = 2;
		skilodgeGameBtn2.scaleY = 2;
		skilodgeGameBtn2.alpha = 0.001;
		skilodgeGameBtn2.setDepth(345545);

		// skilodgeTable2052
		const skilodgeTable2052 = this.add.image(1072.7, 493.6, "skilodge", "skilodge_table205_2_idle_0001");
		skilodgeTable2052.setOrigin(0, 0);
		skilodgeTable2052.scaleY = -1;
		skilodgeTable2052.angle = 180;
		skilodgeTable2052.setDepth(270513);

		// skilodgeTable20522
		const skilodgeTable20522 = this.add.sprite(1066.3, 445.1, "skilodge", "skilodge_table205_2_2_idle_0001");
		skilodgeTable20522.setOrigin(0, 0);
		skilodgeTable20522.scaleY = -1;
		skilodgeTable20522.angle = 180;
		skilodgeTable20522.setDepth(270513);

		// skilodgeGameBtn3
		const skilodgeGameBtn3 = this.add.image(1046.6, 446.9, "skilodge", "Shape_367");
		skilodgeGameBtn3.setOrigin(0, 0);
		skilodgeGameBtn3.scaleX = 2;
		skilodgeGameBtn3.scaleY = -2;
		skilodgeGameBtn3.angle = 180;
		skilodgeGameBtn3.alpha = 0.001;
		skilodgeGameBtn3.setDepth(270513);

		// skilodgeForeground391
		const skilodgeForeground391 = this.add.image(-145.6, 459.3, "skilodge", "DefineSprite_391");
		skilodgeForeground391.setOrigin(0, 0);
		skilodgeForeground391.setDepth(900001);

		// skilodgeForeground394
		const skilodgeForeground394 = this.add.image(728.5, 458, "skilodge", "DefineSprite_394");
		skilodgeForeground394.setOrigin(0, 0);
		skilodgeForeground394.setDepth(900001);

		// skilodgeForeground396
		const skilodgeForeground396 = this.add.image(1239.1, -64.3, "skilodge", "DefineSprite_396");
		skilodgeForeground396.setOrigin(0, 0);
		skilodgeForeground396.setDepth(900001);

		// skilodgeForeground398
		const skilodgeForeground398 = this.add.image(-161, -64.3, "skilodge", "DefineSprite_398");
		skilodgeForeground398.setOrigin(0, 0);
		skilodgeForeground398.setDepth(900001);

		// skilodgeLodgeCatBtn
		const skilodgeLodgeCatBtn = this.add.zone(1446.25, 897, 125.3, 107.8);
		skilodgeLodgeCatBtn.setDepth(950000);

		// skilodgeLodgeCatBtnUp
		const skilodgeLodgeCatBtnUp = this.add.image(1388.9, 848.7, "skilodge", "Shape_400");
		skilodgeLodgeCatBtnUp.setOrigin(0, 0);
		skilodgeLodgeCatBtnUp.setDepth(950000);

		// skilodgeLodgeCatBtnDownOver
		const skilodgeLodgeCatBtnDownOver = this.add.image(1383.6, 844.2, "skilodge", "Shape_401");
		skilodgeLodgeCatBtnDownOver.setOrigin(0, 0);
		skilodgeLodgeCatBtnDownOver.visible = false;
		skilodgeLodgeCatBtnDownOver.setDepth(950000);

		// skilodgeBlock
		const skilodgeBlock = this.add.image(0, 0, "skilodge", "DefineSprite_406");
		skilodgeBlock.setOrigin(0, 0);
		skilodgeBlock.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_background_2_idle",
			"phaserAnimationKey": "skilodge_background_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_background_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_background_2_puffle_btn_over",
			"phaserAnimationKey": "skilodge_background_2_puffle_btn_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_background_2_puffle_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_339_2_idle",
			"phaserAnimationKey": "skilodge_339_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_339_2_idle_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table206_2_2_idle",
			"phaserAnimationKey": "skilodge_table206_2_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table206_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table206_2_2_table206_over",
			"phaserAnimationKey": "skilodge_table206_2_2_table206_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table206_2_2_table206_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table207_2_2_idle",
			"phaserAnimationKey": "skilodge_table207_2_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table207_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table207_2_2_table207_over",
			"phaserAnimationKey": "skilodge_table207_2_2_table207_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table207_2_2_table207_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table205_2_2_idle",
			"phaserAnimationKey": "skilodge_table205_2_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table205_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table205_2_2_table205_over",
			"phaserAnimationKey": "skilodge_table205_2_2_table205_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table205_2_2_table205_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		skilodge3392.play("skilodge_339_2_idle_play");
		// Creating animations ends here

		// skiLodgeWalkingTrigger
		const skiLodgeWalkingTrigger = this.physics.add.sprite(760, 480, "ski_lodge_walking_trigger");
		skiLodgeWalkingTrigger.alpha = 0.001;
		skiLodgeWalkingTrigger.alphaTopLeft = 0.001;
		skiLodgeWalkingTrigger.alphaTopRight = 0.001;
		skiLodgeWalkingTrigger.alphaBottomLeft = 0.001;
		skiLodgeWalkingTrigger.alphaBottomRight = 0.001;

		// skILodgeAtticTrigger
		const skILodgeAtticTrigger = this.add.image(1270, 269, "skilodge-hit-triggers", "skILodgeAtticTrigger");
		skILodgeAtticTrigger.visible = false;

		// skiLodgeSkiVillageTrigger
		const skiLodgeSkiVillageTrigger = this.add.image(185, 472, "skilodge-hit-triggers", "skiLodgeSkiVillageTrigger");
		skiLodgeSkiVillageTrigger.visible = false;

		// skiLodgePuffleWildTrigger
		const skiLodgePuffleWildTrigger = this.add.image(454, 297, "skilodge-hit-triggers", "skiLodgePuffleWildTrigger");
		skiLodgePuffleWildTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "ski_lodge_walking_trigger");

		// skilodgeFishGameTrigger
		const skilodgeFishGameTrigger = this.add.image(993, 297, "skilodge-hit-triggers", "skilodgeFishGameTrigger");
		skilodgeFishGameTrigger.visible = false;

		// skilodgeTable205GameTrigger
		const skilodgeTable205GameTrigger = this.add.image(969, 587, "skilodge-hit-triggers", "skilodgeTable205GameTrigger");
		skilodgeTable205GameTrigger.visible = false;

		// skilodgeTable206GameTrigger
		const skilodgeTable206GameTrigger = this.add.image(839, 725, "skilodge-hit-triggers", "skilodgeTable206GameTrigger");
		skilodgeTable206GameTrigger.visible = false;

		// skilodgeTable207GameTrigger
		const skilodgeTable207GameTrigger = this.add.image(1127, 721, "skilodge-hit-triggers", "skilodgeTable207GameTrigger");
		skilodgeTable207GameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([skiLodgeWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([skILodgeAtticTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_ATTIC, 1112, 548);
		}]);

		this.triggers.push([skiLodgeSkiVillageTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 882, 530);
		}]);

		this.triggers.push([skiLodgePuffleWildTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_WILD, 800, 700);
		}]);

		this.triggers.push([skiLodgeSkiVillageTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 882, 530);
		}]);
		this.triggers.push([skilodgeFishGameTrigger, () => {
			onGamePromptTrigger(this, "skilodge_fish_game_trigger", "Would you like to go\nIce Fishing?", SCENE_GAME_ICE_FISHING);
		}]);

		this.triggers.push([skilodgeTable205GameTrigger, () => {
			onTableTrigger(this, 205);
		}]);

		this.triggers.push([skilodgeTable206GameTrigger, () => {
			onTableTrigger(this, 206);
		}]);

		this.triggers.push([skilodgeTable207GameTrigger, () => {
			onTableTrigger(this, 207);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		skilodgePuffleBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeAtticBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeVillageBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeFishBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeLodgeCatBtn.setInteractive({ useHandCursor: true });
		skilodgeTable2052.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeTable2062.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodgeTable2072.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, skilodgeFishBtn, "fish_hint", 1019.1, 190);
		addHint(this, skilodgeTable2052, "four_hint", 1026.2, 441.7);
		addHint(this, skilodgeGameBtn3, "four_hint", 1026.2, 441.7);
		addHint(this, skilodgeTable2062, "four_hint", 868.2, 549.7);
		addHint(this, skilodgeGameBtn, "four_hint", 868.2, 549.7);
		addHint(this, skilodgeTable2072, "four_hint", 1090.1, 591.2);
		addHint(this, skilodgeGameBtn2, "four_hint", 1090.1, 591.2);

		skilodgePuffleBtn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_DoorRClose");
			skilodgeBackground2.play({ key: "skilodge_background_2_idle_play", startFrame: 0 });
		});

		skilodgePuffleBtn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_DoorROpen");
			skilodgeBackground2.play("skilodge_background_2_puffle_btn_over_play");
		});

		skilodgeAtticBtn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_LightOff");
			skilodgeAttic.setFrame("DefineSprite_355/DefineSprite_355_0001");
		});

		skilodgeAtticBtn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_LightOn");
			skilodgeAttic.setFrame("DefineSprite_355/DefineSprite_355_0002");
		});

		skilodgeVillageBtn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_DoorLClose");
			skilodgeVillage.setFrame("DefineSprite_158/DefineSprite_158_0001");
		});

		skilodgeVillageBtn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_DoorLOpen");
			skilodgeVillage.setFrame("DefineSprite_158/DefineSprite_158_0002");
		});

		skilodgeFishBtn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_DoorRClose");
			skilodgeFishDoor.setFrame("DefineSprite_352/DefineSprite_352_0001");
		});

		skilodgeFishBtn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_DoorROpen");
			skilodgeFishDoor.setFrame("DefineSprite_352/DefineSprite_352_0002");
		});

		skilodgeLodgeCatBtn.on("pointerover", () => {
			skilodgeLodgeCatBtnUp.visible = false;
			skilodgeLodgeCatBtnDownOver.visible = true;
		});

		skilodgeLodgeCatBtn.on("pointerout", () => {
			skilodgeLodgeCatBtnUp.visible = true;
			skilodgeLodgeCatBtnDownOver.visible = false;
		});

		skilodgeTable2052.on("pointerover", () => {
			skilodgeTable20522.play("skilodge_table205_2_2_table205_over_play");
		});

		skilodgeTable2052.on("pointerout", () => {
			skilodgeTable20522.play({ key: "skilodge_table205_2_2_idle_play", startFrame: 0 });
		});

		skilodgeTable2062.on("pointerover", () => {
			skilodgeTable20622.play("skilodge_table206_2_2_table206_over_play");
		});

		skilodgeTable2062.on("pointerout", () => {
			skilodgeTable20622.play({ key: "skilodge_table206_2_2_idle_play", startFrame: 0 });
		});

		skilodgeTable2072.on("pointerover", () => {
			skilodgeTable20722.play("skilodge_table207_2_2_table207_over_play");
		});

		skilodgeTable2072.on("pointerout", () => {
			skilodgeTable20722.play({ key: "skilodge_table207_2_2_idle_play", startFrame: 0 });
		});

		skilodgeLodgeCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKI_LODGE);
		});

		skilodgeGameBtn3.on("pointerover", () => {
			skilodgeTable20522.play("skilodge_table205_2_2_table205_over_play");
		});

		skilodgeGameBtn3.on("pointerout", () => {
			skilodgeTable20522.play({ key: "skilodge_table205_2_2_idle_play", startFrame: 0 });
		});

		skilodgeGameBtn.on("pointerover", () => {
			skilodgeTable20622.play("skilodge_table206_2_2_table206_over_play");
		});

		skilodgeGameBtn.on("pointerout", () => {
			skilodgeTable20622.play({ key: "skilodge_table206_2_2_idle_play", startFrame: 0 });
		});

		skilodgeGameBtn2.on("pointerover", () => {
			skilodgeTable20722.play("skilodge_table207_2_2_table207_over_play");
		});

		skilodgeGameBtn2.on("pointerout", () => {
			skilodgeTable20722.play({ key: "skilodge_table207_2_2_idle_play", startFrame: 0 });
		});

		skilodgeTable2052.on("pointerup", () => {
			onTableClick(this, skilodgeTable205GameTrigger);
		});

		skilodgeGameBtn3.on("pointerup", () => {
			onTableClick(this, skilodgeTable205GameTrigger);
		});

		skilodgeTable2062.on("pointerup", () => {
			onTableClick(this, skilodgeTable206GameTrigger);
		});

		skilodgeGameBtn.on("pointerup", () => {
			onTableClick(this, skilodgeTable206GameTrigger);
		});

		skilodgeTable2072.on("pointerup", () => {
			onTableClick(this, skilodgeTable207GameTrigger);
		});

		skilodgeGameBtn2.on("pointerup", () => {
			onTableClick(this, skilodgeTable207GameTrigger);
		});
		skilodgeVillageBtn.on("pointerup", () => {
			walkToPoint(this, 120, 470);
		});

		skilodgePuffleBtn.on("pointerup", () => {
			walkToPoint(this, 460, 280);
		});

		skilodgeFishBtn.on("pointerup", () => {
			walkToPoint(this, 1020, 240);
		});

		skilodgeAtticBtn.on("pointerup", () => {
			walkToPoint(this, 1300, 290);
		});
		// All interactive events end here

		setupTables(this, "modern_lodge", { 205: skilodgeTable20522, 206: skilodgeTable20622, 207: skilodgeTable20722 }, "four");

		this.audioManager.play(SKI_LODGE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
