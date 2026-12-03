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
		// attic_background_181
		const attic_background_181 = this.add.image(-103.2, -15, "attic", "DefineSprite_181");
		attic_background_181.setOrigin(0, 0);

		// attic_lodge_btn
		const attic_lodge_btn = this.add.image(1089.9, 98, "attic", "Shape_182");
		attic_lodge_btn.setOrigin(0, 0);
		attic_lodge_btn.alpha = 0.001;

		// attic_horse_btn
		const attic_horse_btn = this.add.image(1368.5, 496, "attic", "Shape_184");
		attic_horse_btn.setOrigin(0, 0);
		attic_horse_btn.alpha = 0.001;

		// attic_box_btn
		const attic_box_btn = this.add.image(917.05, 774.4, "attic", "Shape_184");
		attic_box_btn.setOrigin(0, 0);
		attic_box_btn.scaleX = 0.75;
		attic_box_btn.scaleY = 0.75;
		attic_box_btn.alpha = 0.001;

		// attic_195
		const attic_195 = this.add.image(1276.2, 450.1, "attic", "DefineSprite_195");
		attic_195.setOrigin(0, 0);

		// attic_198
		const attic_198 = this.add.image(1345.5, 522.5, "attic", "DefineSprite_198");
		attic_198.setOrigin(0, 0);

		// attic_rocking_horse
		const attic_rocking_horse = this.add.sprite(1329.2, 454.4, "attic", "DefineSprite_202/DefineSprite_202_0001");
		attic_rocking_horse.setOrigin(0, 0);

		// attic_206
		const attic_206 = this.add.image(29.4, 426.6, "attic", "DefineSprite_206");
		attic_206.setOrigin(0, 0);

		// attic_208
		const attic_208 = this.add.image(628.8, 662.5, "attic", "DefineSprite_208");
		attic_208.setOrigin(0, 0);

		// attic_212
		const attic_212 = this.add.image(436.6, 694.9, "attic", "DefineSprite_212");
		attic_212.setOrigin(0, 0);

		// attic_214
		const attic_214 = this.add.image(31, 632.5, "attic", "DefineSprite_214");
		attic_214.setOrigin(0, 0);

		// attic_218
		const attic_218 = this.add.image(-35.6, 461.3, "attic", "DefineSprite_218");
		attic_218.setOrigin(0, 0);

		// attic_220
		const attic_220 = this.add.image(1052, 586, "attic", "DefineSprite_220");
		attic_220.setOrigin(0, 0);

		// attic_222
		const attic_222 = this.add.image(1000.6, 695.2, "attic", "DefineSprite_222");
		attic_222.setOrigin(0, 0);
		attic_222.scaleX = 1.144;
		attic_222.scaleY = 1.1446;

		// attic_233
		const attic_233 = this.add.image(1082.7, 538.3, "attic", "DefineSprite_233");
		attic_233.setOrigin(0, 0);

		// attic_235
		const attic_235 = this.add.image(1091.1, 756.3, "attic", "DefineSprite_235");
		attic_235.setOrigin(0, 0);

		// attic_237
		const attic_237 = this.add.image(827.6, 541.5, "attic", "DefineSprite_237");
		attic_237.setOrigin(0, 0);

		// attic_239
		const attic_239 = this.add.image(716, 452, "attic", "DefineSprite_239");
		attic_239.setOrigin(0, 0);

		// attic_222_2
		const attic_222_2 = this.add.image(262.1405, 429.8793, "attic", "DefineSprite_222");
		attic_222_2.setOrigin(0, 0);
		attic_222_2.scaleX = 1.0067;
		attic_222_2.scaleY = 0.8583;

		// attic_242
		const attic_242 = this.add.image(75.5, 695.3, "attic", "DefineSprite_242");
		attic_242.setOrigin(0, 0);

		// attic_table200
		const attic_table200 = this.add.image(321.4, 564.5, "attic", "attic_table200_idle_0001");
		attic_table200.setOrigin(0, 0);
		attic_table200.scaleX = -1;

		// attic_table200_2_2
		const attic_table200_2_2 = this.add.sprite(315, 516, "attic", "attic_table200_2_2_idle_0001");
		attic_table200_2_2.setOrigin(0, 0);
		attic_table200_2_2.scaleX = -1;

		// attic_game_btn
		const attic_game_btn = this.add.image(295.3, 517.8, "attic", "Shape_246");
		attic_game_btn.setOrigin(0, 0);
		attic_game_btn.scaleX = -2;
		attic_game_btn.scaleY = 2;
		attic_game_btn.alpha = 0.001;

		// attic_table201
		const attic_table201 = this.add.image(439.4, 659.5, "attic", "attic_table201_idle_0001");
		attic_table201.setOrigin(0, 0);
		attic_table201.scaleX = -1;

		// attic_table201_2_2
		const attic_table201_2_2 = this.add.sprite(433, 611, "attic", "attic_table201_2_2_idle_0001");
		attic_table201_2_2.setOrigin(0, 0);
		attic_table201_2_2.scaleX = -1;

		// attic_game_btn_2
		const attic_game_btn_2 = this.add.image(413.3, 612.8, "attic", "Shape_246");
		attic_game_btn_2.setOrigin(0, 0);
		attic_game_btn_2.scaleX = -2;
		attic_game_btn_2.scaleY = 2;
		attic_game_btn_2.alpha = 0.001;

		// attic_table202
		const attic_table202 = this.add.image(494.8, 652.6, "attic", "attic_table202_idle_0001");
		attic_table202.setOrigin(0, 0);

		// attic_table202_2_2
		const attic_table202_2_2 = this.add.sprite(501.2, 604.1, "attic", "attic_table202_2_2_idle_0001");
		attic_table202_2_2.setOrigin(0, 0);

		// attic_game_btn_3
		const attic_game_btn_3 = this.add.image(520.9, 605.9, "attic", "Shape_246");
		attic_game_btn_3.setOrigin(0, 0);
		attic_game_btn_3.scaleX = 2;
		attic_game_btn_3.scaleY = 2;
		attic_game_btn_3.alpha = 0.001;

		// attic_table203
		const attic_table203 = this.add.image(616.8, 597.6, "attic", "attic_table203_idle_0001");
		attic_table203.setOrigin(0, 0);

		// attic_table203_2_2
		const attic_table203_2_2 = this.add.sprite(623.2, 549.1, "attic", "attic_table203_2_2_idle_0001");
		attic_table203_2_2.setOrigin(0, 0);

		// attic_game_btn_4
		const attic_game_btn_4 = this.add.image(642.9, 550.9, "attic", "Shape_246");
		attic_game_btn_4.setOrigin(0, 0);
		attic_game_btn_4.scaleX = 2;
		attic_game_btn_4.scaleY = 2;
		attic_game_btn_4.alpha = 0.001;

		// attic_fg_right
		const attic_fg_right = this.add.image(704.6, 624.5866, "attic", "attic_fg_right_idle_0001");
		attic_fg_right.setOrigin(0, 0);

		// attic_fg_right_3
		const attic_fg_right_3 = this.add.sprite(846.8735, 746.7161, "attic", "attic_fg_right_3_idle_0001");
		attic_fg_right_3.setOrigin(0, 0);

		// attic_fg_right_3_cover
		const attic_fg_right_3_cover = this.add.image(842.6, 742.5866, "attic", "attic_fg_right_3_cover_idle_0001");
		attic_fg_right_3_cover.setOrigin(0, 0);

		// attic_fg_right_4
		const attic_fg_right_4 = this.add.sprite(838.9012, 735.8825, "attic", "attic_fg_right_4_idle_0001");
		attic_fg_right_4.setOrigin(0, 0);

		// attic_fg_right_4_cover
		const attic_fg_right_4_cover = this.add.image(834.6, 731.5866, "attic", "attic_fg_right_4_cover_idle_0001");
		attic_fg_right_4_cover.setOrigin(0, 0);

		// attic_fg_right_5
		const attic_fg_right_5 = this.add.sprite(854.2, 705.9, "attic", "attic_fg_right_5_idle_0001");
		attic_fg_right_5.setOrigin(0, 0);

		// attic_fg_right_5_cover
		const attic_fg_right_5_cover = this.add.image(849.6, 701.5866, "attic", "attic_fg_right_5_cover_idle_0001");
		attic_fg_right_5_cover.setOrigin(0, 0);

		// attic_foreground_290
		const attic_foreground_290 = this.add.image(-165.5, 584.8, "attic", "DefineSprite_290");
		attic_foreground_290.setOrigin(0, 0);

		// attic_lodge
		const attic_lodge = this.add.image(1089.5073, 422.1002, "attic", "DefineSprite_293");
		attic_lodge.setOrigin(0, 0);
		attic_lodge.scaleX = 0.5113;
		attic_lodge.scaleY = 0.8696;
		attic_lodge.visible = false;

		// attic_table200_2
		const attic_table200_2 = this.add.image(146.6119, 598.3813, "attic", "DefineSprite_295");
		attic_table200_2.setOrigin(0, 0);
		attic_table200_2.visible = false;

		// attic_table202_2
		const attic_table202_2 = this.add.image(671.9881, 696.3813, "attic", "DefineSprite_295");
		attic_table202_2.setOrigin(0, 0);
		attic_table202_2.scaleX = -1.0027;
		attic_table202_2.scaleY = 1.002;
		attic_table202_2.visible = false;

		// attic_table203_2
		const attic_table203_2 = this.add.image(780.9881, 623.3813, "attic", "DefineSprite_295");
		attic_table203_2.setOrigin(0, 0);
		attic_table203_2.scaleX = -1.0027;
		attic_table203_2.scaleY = 1.002;
		attic_table203_2.visible = false;

		// attic_table201_2
		const attic_table201_2 = this.add.image(258.7119, 694.3813, "attic", "DefineSprite_295");
		attic_table201_2.setOrigin(0, 0);
		attic_table201_2.visible = false;

		// attic_boxdimension
		const attic_boxdimension = this.add.image(921.5279, 775.2087, "attic", "DefineSprite_293");
		attic_boxdimension.setOrigin(0, 0);
		attic_boxdimension.scaleX = 0.3025;
		attic_boxdimension.scaleY = 1.0085;
		attic_boxdimension.visible = false;

		// attic_block
		const attic_block = this.add.image(0, 0, "attic", "DefineSprite_298");
		attic_block.setOrigin(0, 0);
		attic_block.visible = false;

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

		// attic_walking_trigger
		const attic_walking_trigger = this.physics.add.sprite(759, 482, "attic_walking_trigger");
		attic_walking_trigger.alpha = 0.001;
		attic_walking_trigger.alphaTopLeft = 0.001;
		attic_walking_trigger.alphaTopRight = 0.001;
		attic_walking_trigger.alphaBottomLeft = 0.001;
		attic_walking_trigger.alphaBottomRight = 0.001;
		attic_walking_trigger.body.setSize(1520, 960, false);

		// attic_ski_lodge_trigger
		const attic_ski_lodge_trigger = this.physics.add.sprite(1220, 452, "attic", "Trigger_attic_ski_lodge_trigger");
		attic_ski_lodge_trigger.alpha = 0.001;
		attic_ski_lodge_trigger.alphaTopLeft = 0.001;
		attic_ski_lodge_trigger.alphaTopRight = 0.001;
		attic_ski_lodge_trigger.alphaBottomLeft = 0.001;
		attic_ski_lodge_trigger.alphaBottomRight = 0.001;
		attic_ski_lodge_trigger.body.setSize(258, 100, false);

		this.collisionMap = this.createCollisionMap(this, 759, 482, "attic_walking_trigger");

		// attic_table200_game_trigger
		const attic_table200_game_trigger = this.add.rectangle(233.3, 658, 173.5, 119.2);
		attic_table200_game_trigger.alpha = 0.001;
		attic_table200_game_trigger.isFilled = true;
		this.physics.add.existing(attic_table200_game_trigger);

		// attic_table201_game_trigger
		const attic_table201_game_trigger = this.add.rectangle(345.4, 754, 173.5, 119.2);
		attic_table201_game_trigger.alpha = 0.001;
		attic_table201_game_trigger.isFilled = true;
		this.physics.add.existing(attic_table201_game_trigger);

		// attic_table202_game_trigger
		const attic_table202_game_trigger = this.add.rectangle(585.3, 756, 173.5, 119.2);
		attic_table202_game_trigger.alpha = 0.001;
		attic_table202_game_trigger.isFilled = true;
		this.physics.add.existing(attic_table202_game_trigger);

		// attic_table203_game_trigger
		const attic_table203_game_trigger = this.add.rectangle(694.3, 683, 173.5, 119.2);
		attic_table203_game_trigger.alpha = 0.001;
		attic_table203_game_trigger.isFilled = true;
		this.physics.add.existing(attic_table203_game_trigger);

		// Setting triggers starts here
		this.triggers.push([attic_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([attic_ski_lodge_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_LODGE);
		}]);
		this.triggers.push([attic_table200_game_trigger, () => {
			onGameTrigger(this, "attic_table200_game_trigger");
		}]);

		this.triggers.push([attic_table201_game_trigger, () => {
			onGameTrigger(this, "attic_table201_game_trigger");
		}]);

		this.triggers.push([attic_table202_game_trigger, () => {
			onGameTrigger(this, "attic_table202_game_trigger");
		}]);

		this.triggers.push([attic_table203_game_trigger, () => {
			onGameTrigger(this, "attic_table203_game_trigger");
		}]);
		// Setting triggers ends here

		// attic_boxdimension_exit
		const attic_boxdimension_exit = this.physics.add.sprite(921.5279, 775.2087, "attic", "DefineSprite_293");
		attic_boxdimension_exit.setOrigin(0, 0);
		attic_boxdimension_exit.scaleX = 0.3025;
		attic_boxdimension_exit.scaleY = 1.0085;
		attic_boxdimension_exit.alpha = 0.001;
		this.triggers.push([attic_boxdimension_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_BOX_DIMENSION);
		}]);

		// Setting all interactives sprites starts here
		attic_lodge_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_horse_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		attic_box_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_table200.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_table201.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_table202.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic_table203.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, attic_table200, "four_hint", 274.9, 512.6);
		addHint(this, attic_game_btn, "four_hint", 274.9, 512.6);
		addHint(this, attic_table201, "four_hint", 392.9, 607.6);
		addHint(this, attic_game_btn_2, "four_hint", 392.9, 607.6);
		addHint(this, attic_table202, "four_hint", 541.3, 600.7);
		addHint(this, attic_game_btn_3, "four_hint", 541.3, 600.7);
		addHint(this, attic_table203, "four_hint", 663.3, 545.7);
		addHint(this, attic_game_btn_4, "four_hint", 663.3, 545.7);

		attic_box_btn.on("pointerout", () => {
			this.audioManager.play("attic_sfx_BoxClose");
			attic_fg_right_3.play({ key: "attic_fg_right_3_idle_play", startFrame: 0 });
			attic_fg_right_4.play({ key: "attic_fg_right_4_idle_play", startFrame: 0 });
			attic_fg_right_5.play({ key: "attic_fg_right_5_idle_play", startFrame: 0 });
		});

		attic_box_btn.on("pointerover", () => {
			this.audioManager.play("attic_sfx_BoxOpen");
			attic_fg_right_3.play({ key: "attic_fg_right_3_box_btn_over_play", startFrame: 0 });
			attic_fg_right_4.play({ key: "attic_fg_right_4_box_btn_over_play", startFrame: 0 });
			attic_fg_right_5.play({ key: "attic_fg_right_5_box_btn_over_play", startFrame: 0 });
		});

		attic_horse_btn.on("pointerover", () => {
			attic_rocking_horse.play("attic_rocking_horse_animation_play");
			this.audioManager.play("attic_sound_201");
		});

		attic_table200.on("pointerover", () => {
			attic_table200_2_2.play("attic_table200_2_2_table200_over_play");
		});

		attic_table200.on("pointerout", () => {
			attic_table200_2_2.play({ key: "attic_table200_2_2_idle_play", startFrame: 0 });
		});

		attic_table201.on("pointerover", () => {
			attic_table201_2_2.play("attic_table201_2_2_table201_over_play");
		});

		attic_table201.on("pointerout", () => {
			attic_table201_2_2.play({ key: "attic_table201_2_2_idle_play", startFrame: 0 });
		});

		attic_table202.on("pointerover", () => {
			attic_table202_2_2.play("attic_table202_2_2_table202_over_play");
		});

		attic_table202.on("pointerout", () => {
			attic_table202_2_2.play({ key: "attic_table202_2_2_idle_play", startFrame: 0 });
		});

		attic_table203.on("pointerover", () => {
			attic_table203_2_2.play("attic_table203_2_2_table203_over_play");
		});

		attic_table203.on("pointerout", () => {
			attic_table203_2_2.play({ key: "attic_table203_2_2_idle_play", startFrame: 0 });
		});

		attic_game_btn.on("pointerover", () => {
			attic_table200_2_2.play("attic_table200_2_2_table200_over_play");
		});

		attic_game_btn.on("pointerout", () => {
			attic_table200_2_2.play({ key: "attic_table200_2_2_idle_play", startFrame: 0 });
		});

		attic_game_btn_2.on("pointerover", () => {
			attic_table201_2_2.play("attic_table201_2_2_table201_over_play");
		});

		attic_game_btn_2.on("pointerout", () => {
			attic_table201_2_2.play({ key: "attic_table201_2_2_idle_play", startFrame: 0 });
		});

		attic_game_btn_3.on("pointerover", () => {
			attic_table202_2_2.play("attic_table202_2_2_table202_over_play");
		});

		attic_game_btn_3.on("pointerout", () => {
			attic_table202_2_2.play({ key: "attic_table202_2_2_idle_play", startFrame: 0 });
		});

		attic_game_btn_4.on("pointerover", () => {
			attic_table203_2_2.play("attic_table203_2_2_table203_over_play");
		});

		attic_game_btn_4.on("pointerout", () => {
			attic_table203_2_2.play({ key: "attic_table203_2_2_idle_play", startFrame: 0 });
		});
		// All interactive events end here

		this.audioManager.play(ATTIC_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
