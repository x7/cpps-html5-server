import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_ATTIC, SCENE_ROOM_BOX_DIMENSION, SCENE_ROOM_SKI_LODGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { ATTIC_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { preloadTables } from "../../../../../../shared/game/tables/roomTables.js";
import { onTableClick, onTableTrigger, setupTables } from "../../tables/tableHelper";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"attic_sfx_BoxClose.mp3",
	"attic_sfx_BoxLoop.mp3",
	"attic_sfx_BoxOpen.mp3",
	"attic_sound_201.mp3"
];

export class AtticScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ATTIC);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "attic",
			paths: ["assets/world/rooms/attic/attic.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "attic-hit-triggers",
			paths: ["assets/world/rooms/attic/attic-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "attic_walking_trigger",
			"paths": ["assets/world/rooms/attic/attic_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/attic/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": ATTIC_ROOM_MUSIC,
			"paths": [`assets/world/rooms/attic/${ATTIC_ROOM_MUSIC}.mp3`]
		});

		preloadTables(this);
	}

	createContent() {
		// atticBackground181
		const atticBackground181 = this.add.image(-103.2, -15, "attic", "DefineSprite_181");
		atticBackground181.setOrigin(0, 0);

		// atticLodgeBtn
		const atticLodgeBtn = this.add.image(1089.9, 98, "attic", "Shape_182");
		atticLodgeBtn.setOrigin(0, 0);
		atticLodgeBtn.alpha = 0.001;

		// atticHorseBtn
		const atticHorseBtn = this.add.image(1368.5, 496, "attic", "Shape_184");
		atticHorseBtn.setOrigin(0, 0);
		atticHorseBtn.alpha = 0.001;

		// atticBoxBtn
		const atticBoxBtn = this.add.image(917.05, 774.4, "attic", "Shape_184");
		atticBoxBtn.setOrigin(0, 0);
		atticBoxBtn.scaleX = 0.75;
		atticBoxBtn.scaleY = 0.75;
		atticBoxBtn.alpha = 0.001;

		// attic195
		const attic195 = this.add.image(1276.2, 450.1, "attic", "DefineSprite_195");
		attic195.setOrigin(0, 0);
		attic195.setDepth(250666);

		// attic198
		const attic198 = this.add.image(1345.5, 522.5, "attic", "DefineSprite_198");
		attic198.setOrigin(0, 0);
		attic198.setDepth(286692);

		// atticRockingHorse
		const atticRockingHorse = this.add.sprite(1329.2, 454.4, "attic", "DefineSprite_202/DefineSprite_202_0001");
		atticRockingHorse.setOrigin(0, 0);
		atticRockingHorse.setDepth(310730);

		// attic206
		const attic206 = this.add.image(29.4, 426.6, "attic", "DefineSprite_206");
		attic206.setOrigin(0, 0);
		attic206.setDepth(263070);

		// attic208
		const attic208 = this.add.image(628.8, 662.5, "attic", "DefineSprite_208");
		attic208.setOrigin(0, 0);
		attic208.setDepth(352397);

		// attic212
		const attic212 = this.add.image(436.6, 694.9, "attic", "DefineSprite_212");
		attic212.setOrigin(0, 0);
		attic212.setDepth(427308);

		// attic214
		const attic214 = this.add.image(31, 632.5, "attic", "DefineSprite_214");
		attic214.setOrigin(0, 0);
		attic214.setDepth(340061);

		// attic218
		const attic218 = this.add.image(-35.6, 461.3, "attic", "DefineSprite_218");
		attic218.setOrigin(0, 0);
		attic218.setDepth(291035);

		// attic220
		const attic220 = this.add.image(1052, 586, "attic", "DefineSprite_220");
		attic220.setOrigin(0, 0);
		attic220.setDepth(301577);

		// attic222
		const attic222 = this.add.image(1000.6, 695.2, "attic", "DefineSprite_222");
		attic222.setOrigin(0, 0);
		attic222.scaleX = 1.144;
		attic222.scaleY = 1.1446;
		attic222.setDepth(352527);

		// attic233
		const attic233 = this.add.image(1082.7, 538.3, "attic", "DefineSprite_233");
		attic233.setOrigin(0, 0);
		attic233.setDepth(360542);

		// attic235
		const attic235 = this.add.image(1091.1, 756.3, "attic", "DefineSprite_235");
		attic235.setOrigin(0, 0);
		attic235.setDepth(387580);

		// attic237
		const attic237 = this.add.image(827.6, 541.5, "attic", "DefineSprite_237");
		attic237.setOrigin(0, 0);
		attic237.setDepth(294436);

		// attic239
		const attic239 = this.add.image(716, 452, "attic", "DefineSprite_239");
		attic239.setOrigin(0, 0);
		attic239.setDepth(244371);

		// attic2222
		const attic2222 = this.add.image(262.1405, 429.8793, "attic", "DefineSprite_222");
		attic2222.setOrigin(0, 0);
		attic2222.scaleX = 1.0067;
		attic2222.scaleY = 0.8583;
		attic2222.setDepth(219153);

		// attic242
		const attic242 = this.add.image(75.5, 695.3, "attic", "DefineSprite_242");
		attic242.setOrigin(0, 0);
		attic242.setDepth(367161);

		// atticTable200
		const atticTable200 = this.add.image(321.4, 564.5, "attic", "attic_table200_idle_0001");
		atticTable200.setOrigin(0, 0);
		atticTable200.scaleX = -1;
		atticTable200.setDepth(306137);

		// atticTable20022
		const atticTable20022 = this.add.sprite(315, 516, "attic", "attic_table200_2_2_idle_0001");
		atticTable20022.setOrigin(0, 0);
		atticTable20022.scaleX = -1;
		atticTable20022.setDepth(306137);

		// atticGameBtn
		const atticGameBtn = this.add.image(295.3, 517.8, "attic", "Shape_246");
		atticGameBtn.setOrigin(0, 0);
		atticGameBtn.scaleX = -2;
		atticGameBtn.scaleY = 2;
		atticGameBtn.alpha = 0.001;
		atticGameBtn.setDepth(306137);

		// atticTable201
		const atticTable201 = this.add.image(439.4, 659.5, "attic", "attic_table201_idle_0001");
		atticTable201.setOrigin(0, 0);
		atticTable201.scaleX = -1;
		atticTable201.setDepth(353196);

		// atticTable20122
		const atticTable20122 = this.add.sprite(433, 611, "attic", "attic_table201_2_2_idle_0001");
		atticTable20122.setOrigin(0, 0);
		atticTable20122.scaleX = -1;
		atticTable20122.setDepth(353196);

		// atticGameBtn2
		const atticGameBtn2 = this.add.image(413.3, 612.8, "attic", "Shape_246");
		atticGameBtn2.setOrigin(0, 0);
		atticGameBtn2.scaleX = -2;
		atticGameBtn2.scaleY = 2;
		atticGameBtn2.alpha = 0.001;
		atticGameBtn2.setDepth(353196);

		// atticTable202
		const atticTable202 = this.add.image(494.8, 652.6, "attic", "attic_table202_idle_0001");
		atticTable202.setOrigin(0, 0);
		atticTable202.setDepth(350270);

		// atticTable20222
		const atticTable20222 = this.add.sprite(501.2, 604.1, "attic", "attic_table202_2_2_idle_0001");
		atticTable20222.setOrigin(0, 0);
		atticTable20222.setDepth(350270);

		// atticGameBtn3
		const atticGameBtn3 = this.add.image(520.9, 605.9, "attic", "Shape_246");
		atticGameBtn3.setOrigin(0, 0);
		atticGameBtn3.scaleX = 2;
		atticGameBtn3.scaleY = 2;
		atticGameBtn3.alpha = 0.001;
		atticGameBtn3.setDepth(350270);

		// atticTable203
		const atticTable203 = this.add.image(616.8, 597.6, "attic", "attic_table203_idle_0001");
		atticTable203.setOrigin(0, 0);
		atticTable203.setDepth(322331);

		// atticTable20322
		const atticTable20322 = this.add.sprite(623.2, 549.1, "attic", "attic_table203_2_2_idle_0001");
		atticTable20322.setOrigin(0, 0);
		atticTable20322.setDepth(322331);

		// atticGameBtn4
		const atticGameBtn4 = this.add.image(642.9, 550.9, "attic", "Shape_246");
		atticGameBtn4.setOrigin(0, 0);
		atticGameBtn4.scaleX = 2;
		atticGameBtn4.scaleY = 2;
		atticGameBtn4.alpha = 0.001;
		atticGameBtn4.setDepth(322331);

		// atticFgRight
		const atticFgRight = this.add.image(704.6, 624.5866, "attic", "attic_fg_right_idle_0001");
		atticFgRight.setOrigin(0, 0);
		atticFgRight.setDepth(900001);

		// atticFgRight3
		const atticFgRight3 = this.add.sprite(846.8735, 746.7161, "attic", "attic_fg_right_3_idle_0001");
		atticFgRight3.setOrigin(0, 0);
		atticFgRight3.setDepth(900001);

		// atticFgRight3Cover
		const atticFgRight3Cover = this.add.image(842.6, 742.5866, "attic", "attic_fg_right_3_cover_idle_0001");
		atticFgRight3Cover.setOrigin(0, 0);
		atticFgRight3Cover.setDepth(900001);

		// atticFgRight4
		const atticFgRight4 = this.add.sprite(838.9012, 735.8825, "attic", "attic_fg_right_4_idle_0001");
		atticFgRight4.setOrigin(0, 0);
		atticFgRight4.setDepth(900001);

		// atticFgRight4Cover
		const atticFgRight4Cover = this.add.image(834.6, 731.5866, "attic", "attic_fg_right_4_cover_idle_0001");
		atticFgRight4Cover.setOrigin(0, 0);
		atticFgRight4Cover.setDepth(900001);

		// atticFgRight5
		const atticFgRight5 = this.add.sprite(854.2, 705.9, "attic", "attic_fg_right_5_idle_0001");
		atticFgRight5.setOrigin(0, 0);
		atticFgRight5.setDepth(900001);

		// atticFgRight5Cover
		const atticFgRight5Cover = this.add.image(849.6, 701.5866, "attic", "attic_fg_right_5_cover_idle_0001");
		atticFgRight5Cover.setOrigin(0, 0);
		atticFgRight5Cover.setDepth(900001);

		// atticForeground290
		const atticForeground290 = this.add.image(-165.5, 584.8, "attic", "DefineSprite_290");
		atticForeground290.setOrigin(0, 0);
		atticForeground290.setDepth(900001);

		// atticLodge
		const atticLodge = this.add.image(1089.5073, 422.1002, "attic", "DefineSprite_293");
		atticLodge.setOrigin(0, 0);
		atticLodge.scaleX = 0.5113;
		atticLodge.scaleY = 0.8696;
		atticLodge.visible = false;

		// atticTable2002
		const atticTable2002 = this.add.image(146.6119, 598.3813, "attic", "DefineSprite_295");
		atticTable2002.setOrigin(0, 0);
		atticTable2002.visible = false;
		atticTable2002.setDepth(306137);

		// atticTable2022
		const atticTable2022 = this.add.image(671.9881, 696.3813, "attic", "DefineSprite_295");
		atticTable2022.setOrigin(0, 0);
		atticTable2022.scaleX = -1.0027;
		atticTable2022.scaleY = 1.002;
		atticTable2022.visible = false;
		atticTable2022.setDepth(350270);

		// atticTable2032
		const atticTable2032 = this.add.image(780.9881, 623.3813, "attic", "DefineSprite_295");
		atticTable2032.setOrigin(0, 0);
		atticTable2032.scaleX = -1.0027;
		atticTable2032.scaleY = 1.002;
		atticTable2032.visible = false;
		atticTable2032.setDepth(322331);

		// atticTable2012
		const atticTable2012 = this.add.image(258.7119, 694.3813, "attic", "DefineSprite_295");
		atticTable2012.setOrigin(0, 0);
		atticTable2012.visible = false;
		atticTable2012.setDepth(353196);

		// atticBoxdimension
		const atticBoxdimension = this.add.image(921.5279, 775.2087, "attic", "DefineSprite_293");
		atticBoxdimension.setOrigin(0, 0);
		atticBoxdimension.scaleX = 0.3025;
		atticBoxdimension.scaleY = 1.0085;
		atticBoxdimension.visible = false;

		// atticBlock
		const atticBlock = this.add.image(0, 0, "attic", "DefineSprite_298");
		atticBlock.setOrigin(0, 0);
		atticBlock.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table200_2_2_idle",
			"phaserAnimationKey": "attic_table200_2_2_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_table200_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table200_2_2_table200_over",
			"phaserAnimationKey": "attic_table200_2_2_table200_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_table200_2_2_table200_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table201_2_2_idle",
			"phaserAnimationKey": "attic_table201_2_2_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_table201_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table201_2_2_table201_over",
			"phaserAnimationKey": "attic_table201_2_2_table201_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_table201_2_2_table201_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table202_2_2_idle",
			"phaserAnimationKey": "attic_table202_2_2_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_table202_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table202_2_2_table202_over",
			"phaserAnimationKey": "attic_table202_2_2_table202_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_table202_2_2_table202_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table203_2_2_idle",
			"phaserAnimationKey": "attic_table203_2_2_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_table203_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_table203_2_2_table203_over",
			"phaserAnimationKey": "attic_table203_2_2_table203_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_table203_2_2_table203_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_fg_right_3_idle",
			"phaserAnimationKey": "attic_fg_right_3_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_fg_right_3_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_fg_right_3_box_btn_over",
			"phaserAnimationKey": "attic_fg_right_3_box_btn_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_fg_right_3_box_btn_over_",
			"frames": Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_fg_right_4_idle",
			"phaserAnimationKey": "attic_fg_right_4_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_fg_right_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_fg_right_4_box_btn_over",
			"phaserAnimationKey": "attic_fg_right_4_box_btn_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_fg_right_4_box_btn_over_",
			"frames": Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_fg_right_5_idle",
			"phaserAnimationKey": "attic_fg_right_5_idle_play",
			"textureKey": "attic",
			"framePrefix": "attic_fg_right_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_fg_right_5_box_btn_over",
			"phaserAnimationKey": "attic_fg_right_5_box_btn_over_play",
			"textureKey": "attic",
			"framePrefix": "attic_fg_right_5_box_btn_over_",
			"frames": Array.from({ length: 100 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "attic_rocking_horse_animation",
			"phaserAnimationKey": "attic_rocking_horse_animation_play",
			"textureKey": "attic",
			"framePrefix": "DefineSprite_202/DefineSprite_202_",
			"frames": [...Array.from({ length: 54 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// atticWalkingTrigger
		const atticWalkingTrigger = this.physics.add.sprite(760, 480, "attic_walking_trigger");
		atticWalkingTrigger.alpha = 0.001;
		atticWalkingTrigger.alphaTopLeft = 0.001;
		atticWalkingTrigger.alphaTopRight = 0.001;
		atticWalkingTrigger.alphaBottomLeft = 0.001;
		atticWalkingTrigger.alphaBottomRight = 0.001;

		// atticSkiLodgeTrigger
		const atticSkiLodgeTrigger = this.add.image(1219, 473, "attic-hit-triggers", "atticSkiLodgeTrigger");
		atticSkiLodgeTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "attic_walking_trigger");

		// atticTable200GameTrigger
		const atticTable200GameTrigger = this.add.image(234, 658, "attic-hit-triggers", "atticTable200GameTrigger");
		atticTable200GameTrigger.visible = false;

		// atticTable201GameTrigger
		const atticTable201GameTrigger = this.add.image(345, 754, "attic-hit-triggers", "atticTable201GameTrigger");
		atticTable201GameTrigger.visible = false;

		// atticTable202GameTrigger
		const atticTable202GameTrigger = this.add.image(585, 756, "attic-hit-triggers", "atticTable202GameTrigger");
		atticTable202GameTrigger.visible = false;

		// atticTable203GameTrigger
		const atticTable203GameTrigger = this.add.image(694, 683, "attic-hit-triggers", "atticTable203GameTrigger");
		atticTable203GameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([atticWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([atticSkiLodgeTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_LODGE, 1140, 450);
		}]);
		this.triggers.push([atticTable200GameTrigger, () => {
			onTableTrigger(this, 200);
		}]);

		this.triggers.push([atticTable201GameTrigger, () => {
			onTableTrigger(this, 201);
		}]);

		this.triggers.push([atticTable202GameTrigger, () => {
			onTableTrigger(this, 202);
		}]);

		this.triggers.push([atticTable203GameTrigger, () => {
			onTableTrigger(this, 203);
		}]);
		// Setting triggers ends here

		// atticBoxdimensionExit
		const atticBoxdimensionExit = this.add.image(998, 834, "attic-hit-triggers", "atticBoxdimensionExit");
		atticBoxdimensionExit.visible = false;
		this.triggers.push([atticBoxdimensionExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_BOX_DIMENSION, 1080, 320);
		}]);

		// Setting all interactives sprites starts here
		atticLodgeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticHorseBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		atticBoxBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticTable200.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticTable201.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticTable202.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticTable203.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, atticTable200, "four_hint", 274.9, 512.6);
		addHint(this, atticGameBtn, "four_hint", 274.9, 512.6);
		addHint(this, atticTable201, "four_hint", 392.9, 607.6);
		addHint(this, atticGameBtn2, "four_hint", 392.9, 607.6);
		addHint(this, atticTable202, "four_hint", 541.3, 600.7);
		addHint(this, atticGameBtn3, "four_hint", 541.3, 600.7);
		addHint(this, atticTable203, "four_hint", 663.3, 545.7);
		addHint(this, atticGameBtn4, "four_hint", 663.3, 545.7);

		atticBoxBtn.on("pointerout", () => {
			this.audioManager.play("attic_sfx_BoxClose");
			atticFgRight3.play({ key: "attic_fg_right_3_idle_play", startFrame: 0 });
			atticFgRight4.play({ key: "attic_fg_right_4_idle_play", startFrame: 0 });
			atticFgRight5.play({ key: "attic_fg_right_5_idle_play", startFrame: 0 });
		});

		atticBoxBtn.on("pointerover", () => {
			this.audioManager.play("attic_sfx_BoxOpen");
			atticFgRight3.play({ key: "attic_fg_right_3_box_btn_over_play", startFrame: 0 });
			atticFgRight4.play({ key: "attic_fg_right_4_box_btn_over_play", startFrame: 0 });
			atticFgRight5.play({ key: "attic_fg_right_5_box_btn_over_play", startFrame: 0 });
		});

		atticHorseBtn.on("pointerover", () => {
			atticRockingHorse.play("attic_rocking_horse_animation_play");
			this.audioManager.play("attic_sound_201");
		});

		atticTable200.on("pointerover", () => {
			atticTable20022.play("attic_table200_2_2_table200_over_play");
		});

		atticTable200.on("pointerout", () => {
			atticTable20022.play({ key: "attic_table200_2_2_idle_play", startFrame: 0 });
		});

		atticTable201.on("pointerover", () => {
			atticTable20122.play("attic_table201_2_2_table201_over_play");
		});

		atticTable201.on("pointerout", () => {
			atticTable20122.play({ key: "attic_table201_2_2_idle_play", startFrame: 0 });
		});

		atticTable202.on("pointerover", () => {
			atticTable20222.play("attic_table202_2_2_table202_over_play");
		});

		atticTable202.on("pointerout", () => {
			atticTable20222.play({ key: "attic_table202_2_2_idle_play", startFrame: 0 });
		});

		atticTable203.on("pointerover", () => {
			atticTable20322.play("attic_table203_2_2_table203_over_play");
		});

		atticTable203.on("pointerout", () => {
			atticTable20322.play({ key: "attic_table203_2_2_idle_play", startFrame: 0 });
		});

		atticGameBtn.on("pointerover", () => {
			atticTable20022.play("attic_table200_2_2_table200_over_play");
		});

		atticGameBtn.on("pointerout", () => {
			atticTable20022.play({ key: "attic_table200_2_2_idle_play", startFrame: 0 });
		});

		atticGameBtn2.on("pointerover", () => {
			atticTable20122.play("attic_table201_2_2_table201_over_play");
		});

		atticGameBtn2.on("pointerout", () => {
			atticTable20122.play({ key: "attic_table201_2_2_idle_play", startFrame: 0 });
		});

		atticGameBtn3.on("pointerover", () => {
			atticTable20222.play("attic_table202_2_2_table202_over_play");
		});

		atticGameBtn3.on("pointerout", () => {
			atticTable20222.play({ key: "attic_table202_2_2_idle_play", startFrame: 0 });
		});

		atticGameBtn4.on("pointerover", () => {
			atticTable20322.play("attic_table203_2_2_table203_over_play");
		});

		atticGameBtn4.on("pointerout", () => {
			atticTable20322.play({ key: "attic_table203_2_2_idle_play", startFrame: 0 });
		});

		atticTable200.on("pointerup", () => {
			onTableClick(this, atticTable200GameTrigger);
		});

		atticGameBtn.on("pointerup", () => {
			onTableClick(this, atticTable200GameTrigger);
		});

		atticTable201.on("pointerup", () => {
			onTableClick(this, atticTable201GameTrigger);
		});

		atticGameBtn2.on("pointerup", () => {
			onTableClick(this, atticTable201GameTrigger);
		});

		atticTable202.on("pointerup", () => {
			onTableClick(this, atticTable202GameTrigger);
		});

		atticGameBtn3.on("pointerup", () => {
			onTableClick(this, atticTable202GameTrigger);
		});

		atticTable203.on("pointerup", () => {
			onTableClick(this, atticTable203GameTrigger);
		});

		atticGameBtn4.on("pointerup", () => {
			onTableClick(this, atticTable203GameTrigger);
		});
		atticLodgeBtn.on("pointerup", () => {
			walkToPoint(this, 1242, 504);
		});

		atticBoxBtn.on("pointerup", () => {
			walkToPoint(this, 976, 816);
		});
		// All interactive events end here

		setupTables(this, "modern_attic", { 200: atticTable20022, 201: atticTable20122, 202: atticTable20222, 203: atticTable20322 }, "four");

		this.audioManager.play(ATTIC_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
