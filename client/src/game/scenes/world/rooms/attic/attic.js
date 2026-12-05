import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_ATTIC, SCENE_ROOM_BOX_DIMENSION, SCENE_ROOM_SKI_LODGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { ATTIC_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "attic",
			paths: ["assets/world/rooms/attic/attic-pack.json"]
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

		// attic198
		const attic198 = this.add.image(1345.5, 522.5, "attic", "DefineSprite_198");
		attic198.setOrigin(0, 0);

		// atticRockingHorse
		const atticRockingHorse = this.add.sprite(1329.2, 454.4, "attic", "DefineSprite_202/DefineSprite_202_0001");
		atticRockingHorse.setOrigin(0, 0);

		// attic206
		const attic206 = this.add.image(29.4, 426.6, "attic", "DefineSprite_206");
		attic206.setOrigin(0, 0);

		// attic208
		const attic208 = this.add.image(628.8, 662.5, "attic", "DefineSprite_208");
		attic208.setOrigin(0, 0);

		// attic212
		const attic212 = this.add.image(436.6, 694.9, "attic", "DefineSprite_212");
		attic212.setOrigin(0, 0);

		// attic214
		const attic214 = this.add.image(31, 632.5, "attic", "DefineSprite_214");
		attic214.setOrigin(0, 0);

		// attic218
		const attic218 = this.add.image(-35.6, 461.3, "attic", "DefineSprite_218");
		attic218.setOrigin(0, 0);

		// attic220
		const attic220 = this.add.image(1052, 586, "attic", "DefineSprite_220");
		attic220.setOrigin(0, 0);

		// attic222
		const attic222 = this.add.image(1000.6, 695.2, "attic", "DefineSprite_222");
		attic222.setOrigin(0, 0);
		attic222.scaleX = 1.144;
		attic222.scaleY = 1.1446;

		// attic233
		const attic233 = this.add.image(1082.7, 538.3, "attic", "DefineSprite_233");
		attic233.setOrigin(0, 0);

		// attic235
		const attic235 = this.add.image(1091.1, 756.3, "attic", "DefineSprite_235");
		attic235.setOrigin(0, 0);

		// attic237
		const attic237 = this.add.image(827.6, 541.5, "attic", "DefineSprite_237");
		attic237.setOrigin(0, 0);

		// attic239
		const attic239 = this.add.image(716, 452, "attic", "DefineSprite_239");
		attic239.setOrigin(0, 0);

		// attic2222
		const attic2222 = this.add.image(262.1405, 429.8793, "attic", "DefineSprite_222");
		attic2222.setOrigin(0, 0);
		attic2222.scaleX = 1.0067;
		attic2222.scaleY = 0.8583;

		// attic242
		const attic242 = this.add.image(75.5, 695.3, "attic", "DefineSprite_242");
		attic242.setOrigin(0, 0);

		// atticTable200
		const atticTable200 = this.add.image(321.4, 564.5, "attic", "attic_table200_idle_0001");
		atticTable200.setOrigin(0, 0);
		atticTable200.scaleX = -1;

		// atticTable20022
		const atticTable20022 = this.add.sprite(315, 516, "attic", "attic_table200_2_2_idle_0001");
		atticTable20022.setOrigin(0, 0);
		atticTable20022.scaleX = -1;

		// atticGameBtn
		const atticGameBtn = this.add.image(295.3, 517.8, "attic", "Shape_246");
		atticGameBtn.setOrigin(0, 0);
		atticGameBtn.scaleX = -2;
		atticGameBtn.scaleY = 2;
		atticGameBtn.alpha = 0.001;

		// atticTable201
		const atticTable201 = this.add.image(439.4, 659.5, "attic", "attic_table201_idle_0001");
		atticTable201.setOrigin(0, 0);
		atticTable201.scaleX = -1;

		// atticTable20122
		const atticTable20122 = this.add.sprite(433, 611, "attic", "attic_table201_2_2_idle_0001");
		atticTable20122.setOrigin(0, 0);
		atticTable20122.scaleX = -1;

		// atticGameBtn2
		const atticGameBtn2 = this.add.image(413.3, 612.8, "attic", "Shape_246");
		atticGameBtn2.setOrigin(0, 0);
		atticGameBtn2.scaleX = -2;
		atticGameBtn2.scaleY = 2;
		atticGameBtn2.alpha = 0.001;

		// atticTable202
		const atticTable202 = this.add.image(494.8, 652.6, "attic", "attic_table202_idle_0001");
		atticTable202.setOrigin(0, 0);

		// atticTable20222
		const atticTable20222 = this.add.sprite(501.2, 604.1, "attic", "attic_table202_2_2_idle_0001");
		atticTable20222.setOrigin(0, 0);

		// atticGameBtn3
		const atticGameBtn3 = this.add.image(520.9, 605.9, "attic", "Shape_246");
		atticGameBtn3.setOrigin(0, 0);
		atticGameBtn3.scaleX = 2;
		atticGameBtn3.scaleY = 2;
		atticGameBtn3.alpha = 0.001;

		// atticTable203
		const atticTable203 = this.add.image(616.8, 597.6, "attic", "attic_table203_idle_0001");
		atticTable203.setOrigin(0, 0);

		// atticTable20322
		const atticTable20322 = this.add.sprite(623.2, 549.1, "attic", "attic_table203_2_2_idle_0001");
		atticTable20322.setOrigin(0, 0);

		// atticGameBtn4
		const atticGameBtn4 = this.add.image(642.9, 550.9, "attic", "Shape_246");
		atticGameBtn4.setOrigin(0, 0);
		atticGameBtn4.scaleX = 2;
		atticGameBtn4.scaleY = 2;
		atticGameBtn4.alpha = 0.001;

		// atticFgRight
		const atticFgRight = this.add.image(704.6, 624.5866, "attic", "attic_fg_right_idle_0001");
		atticFgRight.setOrigin(0, 0);

		// atticFgRight3
		const atticFgRight3 = this.add.sprite(846.8735, 746.7161, "attic", "attic_fg_right_3_idle_0001");
		atticFgRight3.setOrigin(0, 0);

		// atticFgRight3Cover
		const atticFgRight3Cover = this.add.image(842.6, 742.5866, "attic", "attic_fg_right_3_cover_idle_0001");
		atticFgRight3Cover.setOrigin(0, 0);

		// atticFgRight4
		const atticFgRight4 = this.add.sprite(838.9012, 735.8825, "attic", "attic_fg_right_4_idle_0001");
		atticFgRight4.setOrigin(0, 0);

		// atticFgRight4Cover
		const atticFgRight4Cover = this.add.image(834.6, 731.5866, "attic", "attic_fg_right_4_cover_idle_0001");
		atticFgRight4Cover.setOrigin(0, 0);

		// atticFgRight5
		const atticFgRight5 = this.add.sprite(854.2, 705.9, "attic", "attic_fg_right_5_idle_0001");
		atticFgRight5.setOrigin(0, 0);

		// atticFgRight5Cover
		const atticFgRight5Cover = this.add.image(849.6, 701.5866, "attic", "attic_fg_right_5_cover_idle_0001");
		atticFgRight5Cover.setOrigin(0, 0);

		// atticForeground290
		const atticForeground290 = this.add.image(-165.5, 584.8, "attic", "DefineSprite_290");
		atticForeground290.setOrigin(0, 0);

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

		// atticTable2022
		const atticTable2022 = this.add.image(671.9881, 696.3813, "attic", "DefineSprite_295");
		atticTable2022.setOrigin(0, 0);
		atticTable2022.scaleX = -1.0027;
		atticTable2022.scaleY = 1.002;
		atticTable2022.visible = false;

		// atticTable2032
		const atticTable2032 = this.add.image(780.9881, 623.3813, "attic", "DefineSprite_295");
		atticTable2032.setOrigin(0, 0);
		atticTable2032.scaleX = -1.0027;
		atticTable2032.scaleY = 1.002;
		atticTable2032.visible = false;

		// atticTable2012
		const atticTable2012 = this.add.image(258.7119, 694.3813, "attic", "DefineSprite_295");
		atticTable2012.setOrigin(0, 0);
		atticTable2012.visible = false;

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
		const atticSkiLodgeTrigger = this.createTriggerArea([[1089.5, 422.1, 1347.7, 422.1, 1347.7, 522.1, 1089.5, 522.1]]);

		this.collisionMap = this.createCollisionMap(this, 760, 480, "attic_walking_trigger");

		// atticTable200GameTrigger
		const atticTable200GameTrigger = this.createTriggerArea([[317.9, 626.7, 319.7, 633.7, 320.1, 640.9, 318.9, 648.2, 312.1, 663.4, 306.4, 671.3, 291.9, 686.1, 283.3, 692.6, 273.8, 698.5, 252.2, 708.5, 229.4, 715.1, 218.3, 716.9, 197.1, 717.3, 186.9, 716, 177.4, 713.7, 162.3, 706.5, 156.6, 701.7, 152.1, 696, 148.9, 689.5, 147.1, 682.4, 147.8, 667.9, 154.6, 652.6, 160.3, 644.7, 167.1, 637, 183.5, 623.4, 193, 617.6, 214.6, 607.6, 226.1, 603.8, 248.4, 599.2, 269.6, 598.7, 279.8, 600, 289.3, 602.4, 304.5, 609.5, 314.7, 620.1]]);

		// atticTable201GameTrigger
		const atticTable201GameTrigger = this.createTriggerArea([[430, 722.7, 431.8, 729.7, 431, 744.2, 424.2, 759.4, 418.5, 767.3, 411.7, 775, 395.4, 788.6, 385.9, 794.5, 364.3, 804.5, 341.5, 811.1, 330.4, 812.9, 309.2, 813.3, 299, 812, 289.5, 809.7, 274.4, 802.5, 268.7, 797.7, 264.2, 792, 261, 785.5, 259.2, 778.4, 258.8, 771.2, 259.9, 763.9, 266.7, 748.6, 272.4, 740.7, 279.2, 733, 295.6, 719.4, 315.4, 708.3, 326.7, 703.6, 338.2, 699.8, 360.5, 695.2, 381.7, 694.7, 391.9, 696, 401.4, 698.4, 416.6, 705.5, 422.3, 710.4, 426.8, 716.1]]);

		// atticTable202GameTrigger
		const atticTable202GameTrigger = this.createTriggerArea([[500.7, 724.7, 498.9, 731.7, 499.7, 746.2, 506.5, 761.4, 512.2, 769.3, 519, 777, 535.3, 790.6, 544.8, 796.5, 566.4, 806.5, 578, 810.3, 600.3, 814.9, 621.5, 815.3, 631.7, 814, 641.2, 811.7, 656.3, 804.5, 662, 799.7, 666.5, 794, 669.7, 787.5, 671.5, 780.4, 671.9, 773.2, 670.8, 765.9, 664, 750.6, 658.3, 742.7, 651.5, 735, 635.1, 721.4, 625.6, 715.6, 604, 705.6, 592.5, 701.8, 570.2, 697.2, 549, 696.7, 538.8, 698, 521.1, 703.5, 514.1, 707.5, 508.4, 712.4, 503.9, 718.1]]);

		// atticTable203GameTrigger
		const atticTable203GameTrigger = this.createTriggerArea([[609.7, 651.7, 607.9, 658.7, 608.7, 673.2, 615.5, 688.4, 621.2, 696.3, 628, 704, 644.3, 717.6, 653.8, 723.5, 675.4, 733.5, 687, 737.3, 709.3, 741.9, 730.5, 742.3, 740.7, 741, 750.2, 738.7, 765.3, 731.5, 771, 726.7, 775.5, 721, 778.7, 714.5, 780.5, 707.4, 780.9, 700.2, 779.8, 692.9, 773, 677.6, 767.3, 669.7, 760.5, 662, 744.1, 648.4, 734.6, 642.6, 713, 632.6, 701.5, 628.8, 679.2, 624.2, 658, 623.7, 647.8, 625, 630.1, 630.5, 623.1, 634.5, 612.9, 645.1]]);

		// Setting triggers starts here
		this.triggers.push([atticWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([atticSkiLodgeTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_LODGE, 1140, 450);
		}]);
		this.triggers.push([atticTable200GameTrigger, () => {
			onGameTrigger(this, "attic_table200_game_trigger");
		}]);

		this.triggers.push([atticTable201GameTrigger, () => {
			onGameTrigger(this, "attic_table201_game_trigger");
		}]);

		this.triggers.push([atticTable202GameTrigger, () => {
			onGameTrigger(this, "attic_table202_game_trigger");
		}]);

		this.triggers.push([atticTable203GameTrigger, () => {
			onGameTrigger(this, "attic_table203_game_trigger");
		}]);
		// Setting triggers ends here

		// atticBoxdimensionExit
		const atticBoxdimensionExit = this.createTriggerArea([[921.5, 775.2, 1074.3, 775.2, 1074.3, 891.2, 921.5, 891.2]]);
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
		// All interactive events end here

		this.audioManager.play(ATTIC_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
