import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_CAVE, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_MINE, SCENE_ROOM_PLAZA } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"cave_sfx_DoorClose.mp3",
	"cave_sfx_DoorOpen.mp3",
	"cave_sound_64.mp3"
];

export class CaveScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_CAVE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "cave",
			paths: ["assets/world/rooms/cave/cave-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "cave_walking_trigger",
			paths: ["assets/world/rooms/cave/cave_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/cave/" + file]
			});
		}
	}

	createContent() {
		// cave_block
		const cave_block = this.add.image(0, 0, "cave", "DefineSprite_23");
		cave_block.setOrigin(0, 0);
		cave_block.visible = false;

		// cave_background
		const cave_background = this.add.image(-7.9, -20.4, "cave", "cave_background_idle_0001");
		cave_background.setOrigin(0, 0);

		// cave_background_2
		const cave_background_2 = this.add.sprite(340.9772, 335.4, "cave", "cave_background_2_idle_0001");
		cave_background_2.setOrigin(0, 0);

		// cave_background_2_cover
		const cave_background_2_cover = this.add.image(510.9, 335.6, "cave", "cave_background_2_cover_idle_0001");
		cave_background_2_cover.setOrigin(0, 0);

		// cave_background_3
		const cave_background_3 = this.add.sprite(409.1386, 266.4, "cave", "cave_background_3_idle_0001");
		cave_background_3.setOrigin(0, 0);

		// cave_background_3_cover
		const cave_background_3_cover = this.add.image(510.9, 266.6, "cave", "cave_background_3_cover_idle_0001");
		cave_background_3_cover.setOrigin(0, 0);

		// cave_background_4
		const cave_background_4 = this.add.sprite(395.931, 363.4, "cave", "cave_background_4_idle_0001");
		cave_background_4.setOrigin(0, 0);

		// cave_background_4_cover
		const cave_background_4_cover = this.add.image(510.9, 362.6, "cave", "cave_background_4_cover_idle_0001");
		cave_background_4_cover.setOrigin(0, 0);

		// cave_background_5
		const cave_background_5 = this.add.sprite(558, 220.3699, "cave", "cave_background_5_idle_0001");
		cave_background_5.setOrigin(0, 0);

		// cave_background_5_cover
		const cave_background_5_cover = this.add.image(557.9, 259.6, "cave", "cave_background_5_cover_idle_0001");
		cave_background_5_cover.setOrigin(0, 0);

		// cave_background_6
		const cave_background_6 = this.add.sprite(786, 220.3699, "cave", "cave_background_6_idle_0001");
		cave_background_6.setOrigin(0, 0);

		// cave_background_6_cover
		const cave_background_6_cover = this.add.image(785.9, 259.6, "cave", "cave_background_6_cover_idle_0001");
		cave_background_6_cover.setOrigin(0, 0);

		// cave_background_7
		const cave_background_7 = this.add.sprite(1034, 220.3699, "cave", "cave_background_7_idle_0001");
		cave_background_7.setOrigin(0, 0);

		// cave_background_7_cover
		const cave_background_7_cover = this.add.image(1033.9, 259.6, "cave", "cave_background_7_cover_idle_0001");
		cave_background_7_cover.setOrigin(0, 0);

		// cave_background_8
		const cave_background_8 = this.add.sprite(364.0198, 207.9217, "cave", "cave_background_8_idle_0001");
		cave_background_8.setOrigin(0, 0);

		// cave_background_8_cover
		const cave_background_8_cover = this.add.image(510.9, 259.6, "cave", "cave_background_8_cover_idle_0001");
		cave_background_8_cover.setOrigin(0, 0);

		// cave_74
		const cave_74 = this.add.image(662.4654, 451.2, "cave", "DefineSprite_74");
		cave_74.setOrigin(0, 0);
		cave_74.scaleX = 1.0268;
		cave_74.scaleY = 1.031;
		cave_74.setTint(0xff8000);

		// cave_74_2
		const cave_74_2 = this.add.image(699.2578, 448.4425, "cave", "DefineSprite_74");
		cave_74_2.setOrigin(0, 0);
		cave_74_2.scaleX = 1.026;
		cave_74_2.scaleY = 1.0302;
		cave_74_2.angle = 14.7917;
		cave_74_2.setTint(0xffff00);

		// cave_74_3
		const cave_74_3 = this.add.image(929.2132, 435.7254, "cave", "DefineSprite_74");
		cave_74_3.setOrigin(0, 0);
		cave_74_3.scaleX = 1.0261;
		cave_74_3.scaleY = 1.0303;
		cave_74_3.angle = 12.8049;
		cave_74_3.setTint(0xff8000);

		// cave_76
		const cave_76 = this.add.image(371.2, 282.3, "cave", "DefineSprite_76");
		cave_76.setOrigin(0, 0);

		// cave_78
		const cave_78 = this.add.image(307.4, 698.1, "cave", "DefineSprite_78");
		cave_78.setOrigin(0, 0);

		// cave_80
		const cave_80 = this.add.image(280, 730.9, "cave", "DefineSprite_80");
		cave_80.setOrigin(0, 0);

		// cave_82
		const cave_82 = this.add.image(-22.4, -4.8, "cave", "DefineSprite_82");
		cave_82.setOrigin(0, 0);

		// cave_84
		const cave_84 = this.add.image(1367.8, 706.6, "cave", "DefineSprite_84");
		cave_84.setOrigin(0, 0);

		// cave_85
		const cave_85 = this.add.image(350.0336, 396.7688, "cave", "DefineShape_85");
		cave_85.setOrigin(0, 0);
		cave_85.scaleX = 0.9949;
		cave_85.scaleY = 0.9961;
		cave_85.angle = -1.0545;

		// cave_87
		const cave_87 = this.add.image(345.7, 450.5, "cave", "DefineSprite_87");
		cave_87.setOrigin(0, 0);

		// cave_boiler_btn
		const cave_boiler_btn = this.add.zone(169.05, 459, 142.5, 346.2);

		// cave_boiler_btn_down_over_up
		const cave_boiler_btn_down_over_up = this.add.image(106.3, 310.2, "cave", "Shape_88");
		cave_boiler_btn_down_over_up.setOrigin(0, 0);

		// cave_boiler_btn_up
		const cave_boiler_btn_up = this.add.image(125.5, 314.8, "cave", "Shape_89");
		cave_boiler_btn_up.setOrigin(0, 0);

		// cave_boiler_btn_down_over
		const cave_boiler_btn_down_over = this.add.image(112.2, 326.7, "cave", "Shape_91");
		cave_boiler_btn_down_over.setOrigin(0, 0);
		cave_boiler_btn_down_over.visible = false;

		// cave_boiler_btn_down_over_up_2
		const cave_boiler_btn_down_over_up_2 = this.add.image(97.8, 285.9, "cave", "Shape_90");
		cave_boiler_btn_down_over_up_2.setOrigin(0, 0);

		// cave_plaza_btn
		const cave_plaza_btn = this.add.image(1263.9, 96, "cave", "Shape_38");
		cave_plaza_btn.setOrigin(0, 0);
		cave_plaza_btn.alpha = 0.001;

		// cave_95
		const cave_95 = this.add.image(310.6, 698.5, "cave", "Merged_95");
		cave_95.setOrigin(0, 0);

		// cave_107
		const cave_107 = this.add.image(408.9, 599.7, "cave", "Merged_107");
		cave_107.setOrigin(0, 0);

		// cave_119
		const cave_119 = this.add.image(408.4, 686.6, "cave", "DefineSprite_119");
		cave_119.setOrigin(0, 0);

		// cave_121
		const cave_121 = this.add.image(310.3, 819.1, "cave", "DefineSprite_121");
		cave_121.setOrigin(0, 0);

		// cave_foreground
		const cave_foreground = this.add.image(-22.4, 141.8, "cave", "DefineSprite_123");
		cave_foreground.setOrigin(0, 0);

		// cave_mine
		const cave_mine = this.add.image(1341.2124, 579.5983, "cave", "DefineSprite_125");
		cave_mine.setOrigin(0, 0);
		cave_mine.scaleX = 3.9996;
		cave_mine.scaleY = 0.4285;
		cave_mine.visible = false;

		// cave_boiler
		const cave_boiler = this.add.image(87.0089, 537.8391, "cave", "DefineSprite_127");
		cave_boiler.setOrigin(0, 0);
		cave_boiler.visible = false;

		// cave_plaza
		const cave_plaza = this.add.image(1167.3095, 515.157, "cave", "DefineSprite_129");
		cave_plaza.setOrigin(0, 0);
		cave_plaza.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_2_idle",
			"phaserAnimationKey": "cave_background_2_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_2_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_2_random69_fish1",
			"phaserAnimationKey": "cave_background_2_random69_fish1_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_2_random69_fish1_",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_3_idle",
			"phaserAnimationKey": "cave_background_3_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_3_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_3_random69_fish2",
			"phaserAnimationKey": "cave_background_3_random69_fish2_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_3_random69_fish2_",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_4_idle",
			"phaserAnimationKey": "cave_background_4_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_4_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_4_random69_crab1",
			"phaserAnimationKey": "cave_background_4_random69_crab1_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_4_random69_crab1_",
			"frames": Array.from({ length: 234 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_5_idle",
			"phaserAnimationKey": "cave_background_5_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_5_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_5_random69_bubble1",
			"phaserAnimationKey": "cave_background_5_random69_bubble1_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_5_random69_bubble1_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_6_idle",
			"phaserAnimationKey": "cave_background_6_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_6_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_6_random69_bubble2",
			"phaserAnimationKey": "cave_background_6_random69_bubble2_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_6_random69_bubble2_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_7_idle",
			"phaserAnimationKey": "cave_background_7_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_7_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_7_random69_bubble3",
			"phaserAnimationKey": "cave_background_7_random69_bubble3_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_7_random69_bubble3_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_8_idle",
			"phaserAnimationKey": "cave_background_8_idle_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_8_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cave_background_8_random69_crab2",
			"phaserAnimationKey": "cave_background_8_random69_crab2_play",
			"textureKey": "cave",
			"framePrefix": "cave_background_8_random69_crab2_",
			"frames": Array.from({ length: 234 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		cave_background_2.play("cave_background_2_idle_play");
		cave_background_3.play("cave_background_3_idle_play");
		cave_background_4.play("cave_background_4_idle_play");
		cave_background_5.play("cave_background_5_idle_play");
		cave_background_6.play("cave_background_6_idle_play");
		cave_background_7.play("cave_background_7_idle_play");
		cave_background_8.play("cave_background_8_idle_play");

		const cave_random_69 = [
			() => {
				cave_background_2.chain();
				cave_background_2.play("cave_background_2_random69_fish1_play");
				cave_background_2.chain({ key: "cave_background_2_idle_play", startFrame: 4 });
			},
			() => {
				cave_background_3.chain();
				cave_background_3.play("cave_background_3_random69_fish2_play");
				cave_background_3.chain({ key: "cave_background_3_idle_play", startFrame: 4 });
			},
			() => {
				cave_background_4.chain();
				cave_background_4.play("cave_background_4_random69_crab1_play");
				cave_background_4.chain({ key: "cave_background_4_idle_play", startFrame: 2 });
			},
			() => {
				cave_background_5.chain();
				cave_background_5.play("cave_background_5_random69_bubble1_play");
				cave_background_5.chain({ key: "cave_background_5_idle_play", startFrame: 0 });
			},
			() => {
				cave_background_6.chain();
				cave_background_6.play("cave_background_6_random69_bubble2_play");
				cave_background_6.chain({ key: "cave_background_6_idle_play", startFrame: 0 });
			},
			() => {
				cave_background_7.chain();
				cave_background_7.play("cave_background_7_random69_bubble3_play");
				cave_background_7.chain({ key: "cave_background_7_idle_play", startFrame: 0 });
			},
			() => {
				cave_background_8.chain();
				cave_background_8.play("cave_background_8_random69_crab2_play");
				cave_background_8.chain({ key: "cave_background_8_idle_play", startFrame: 2 });
			},
		];
		this.time.addEvent({ delay: 9500, loop: true, callback: () => {
			cave_random_69[Math.floor(Math.random() * cave_random_69.length)]();
		} });
		// Creating animations ends here

		// cave_walking_trigger
		const cave_walking_trigger = this.physics.add.sprite(755, 485, "cave_walking_trigger");
		cave_walking_trigger.alpha = 0.001;
		cave_walking_trigger.alphaTopLeft = 0.001;
		cave_walking_trigger.alphaTopRight = 0.001;
		cave_walking_trigger.alphaBottomLeft = 0.001;
		cave_walking_trigger.alphaBottomRight = 0.001;
		cave_walking_trigger.body.setSize(1520, 960, false);

		// cave_plaza_trigger_png
		const cave_plaza_trigger_png = this.physics.add.sprite(1303, 522, "cave", "Trigger_cave_plaza_trigger");
		cave_plaza_trigger_png.scaleX = 0.4624061075359891;
		cave_plaza_trigger_png.scaleY = 0.8209719436704068;
		cave_plaza_trigger_png.alpha = 0.001;
		cave_plaza_trigger_png.alphaTopLeft = 0.001;
		cave_plaza_trigger_png.alphaTopRight = 0.001;
		cave_plaza_trigger_png.alphaBottomLeft = 0.001;
		cave_plaza_trigger_png.alphaBottomRight = 0.001;
		cave_plaza_trigger_png.body.setSize(208, 101, false);

		// cave_cavemine_trigger_png
		const cave_cavemine_trigger_png = this.physics.add.sprite(1506, 628, "cave", "Trigger_cave_cavemine_trigger");
		cave_cavemine_trigger_png.alpha = 0.001;
		cave_cavemine_trigger_png.alphaTopLeft = 0.001;
		cave_cavemine_trigger_png.alphaTopRight = 0.001;
		cave_cavemine_trigger_png.alphaBottomLeft = 0.001;
		cave_cavemine_trigger_png.alphaBottomRight = 0.001;
		cave_cavemine_trigger_png.body.setSize(151, 223, false);

		// cave_boilerroom_trigger
		const cave_boilerroom_trigger = this.physics.add.sprite(106, 554, "cave", "Trigger_cave_boilerroom_trigger");
		cave_boilerroom_trigger.alpha = 0.001;
		cave_boilerroom_trigger.alphaTopLeft = 0.001;
		cave_boilerroom_trigger.alphaTopRight = 0.001;
		cave_boilerroom_trigger.alphaBottomLeft = 0.001;
		cave_boilerroom_trigger.alphaBottomRight = 0.001;
		cave_boilerroom_trigger.body.setSize(226, 129, false);

		this.collisionMap = this.createCollisionMap(this, 755, 485, "cave_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([cave_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([cave_plaza_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([cave_cavemine_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE);
		}]);

		this.triggers.push([cave_boilerroom_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BOILER_ROOM);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		cave_boiler_btn.setInteractive({ useHandCursor: true });
		cave_plaza_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		cave_boiler_btn.on("pointerover", () => {
			cave_boiler_btn_up.visible = false;
			cave_boiler_btn_down_over.visible = true;
			this.audioManager.play("cave_sfx_DoorOpen");
		});

		cave_boiler_btn.on("pointerout", () => {
			cave_boiler_btn_up.visible = true;
			cave_boiler_btn_down_over.visible = false;
			this.audioManager.play("cave_sfx_DoorClose");
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
