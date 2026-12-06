import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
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
			type: ASSET_TYPES.MULTIATLAS,
			name: "cave",
			paths: ["assets/world/rooms/cave/cave.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cave-hit-triggers",
			paths: ["assets/world/rooms/cave/cave-hit-triggers.json"]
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
		// caveBlock
		const caveBlock = this.add.image(0, 0, "cave", "DefineSprite_23");
		caveBlock.setOrigin(0, 0);
		caveBlock.visible = false;
		caveBlock.setDepth(243381);

		// caveBackground
		const caveBackground = this.add.image(-7.9, -20.4, "cave", "cave_background_idle_0001");
		caveBackground.setOrigin(0, 0);
		caveBackground.setDepth(243381);

		// caveBackground2
		const caveBackground2 = this.add.sprite(340.9772, 335.4, "cave", "cave_background_2_idle_0001");
		caveBackground2.setOrigin(0, 0);
		caveBackground2.setDepth(243381);

		// caveBackground2Cover
		const caveBackground2Cover = this.add.image(510.9, 335.6, "cave", "cave_background_2_cover_idle_0001");
		caveBackground2Cover.setOrigin(0, 0);
		caveBackground2Cover.setDepth(243381);

		// caveBackground3
		const caveBackground3 = this.add.sprite(409.1386, 266.4, "cave", "cave_background_3_idle_0001");
		caveBackground3.setOrigin(0, 0);
		caveBackground3.setDepth(243381);

		// caveBackground3Cover
		const caveBackground3Cover = this.add.image(510.9, 266.6, "cave", "cave_background_3_cover_idle_0001");
		caveBackground3Cover.setOrigin(0, 0);
		caveBackground3Cover.setDepth(243381);

		// caveBackground4
		const caveBackground4 = this.add.sprite(395.931, 363.4, "cave", "cave_background_4_idle_0001");
		caveBackground4.setOrigin(0, 0);
		caveBackground4.setDepth(243381);

		// caveBackground4Cover
		const caveBackground4Cover = this.add.image(510.9, 362.6, "cave", "cave_background_4_cover_idle_0001");
		caveBackground4Cover.setOrigin(0, 0);
		caveBackground4Cover.setDepth(243381);

		// caveBackground5
		const caveBackground5 = this.add.sprite(558, 220.3699, "cave", "cave_background_5_idle_0001");
		caveBackground5.setOrigin(0, 0);
		caveBackground5.setDepth(243381);

		// caveBackground5Cover
		const caveBackground5Cover = this.add.image(557.9, 259.6, "cave", "cave_background_5_cover_idle_0001");
		caveBackground5Cover.setOrigin(0, 0);
		caveBackground5Cover.setDepth(243381);

		// caveBackground6
		const caveBackground6 = this.add.sprite(786, 220.3699, "cave", "cave_background_6_idle_0001");
		caveBackground6.setOrigin(0, 0);
		caveBackground6.setDepth(243381);

		// caveBackground6Cover
		const caveBackground6Cover = this.add.image(785.9, 259.6, "cave", "cave_background_6_cover_idle_0001");
		caveBackground6Cover.setOrigin(0, 0);
		caveBackground6Cover.setDepth(243381);

		// caveBackground7
		const caveBackground7 = this.add.sprite(1034, 220.3699, "cave", "cave_background_7_idle_0001");
		caveBackground7.setOrigin(0, 0);
		caveBackground7.setDepth(243381);

		// caveBackground7Cover
		const caveBackground7Cover = this.add.image(1033.9, 259.6, "cave", "cave_background_7_cover_idle_0001");
		caveBackground7Cover.setOrigin(0, 0);
		caveBackground7Cover.setDepth(243381);

		// caveBackground8
		const caveBackground8 = this.add.sprite(364.0198, 207.9217, "cave", "cave_background_8_idle_0001");
		caveBackground8.setOrigin(0, 0);
		caveBackground8.setDepth(243381);

		// caveBackground8Cover
		const caveBackground8Cover = this.add.image(510.9, 259.6, "cave", "cave_background_8_cover_idle_0001");
		caveBackground8Cover.setOrigin(0, 0);
		caveBackground8Cover.setDepth(243381);

		// cave74
		const cave74 = this.add.image(662.4654, 451.2, "cave", "DefineSprite_74");
		cave74.setOrigin(0, 0);
		cave74.scaleX = 1.0268;
		cave74.scaleY = 1.031;
		cave74.setTint(0xff8000);
		cave74.setDepth(243381);

		// cave742
		const cave742 = this.add.image(699.2578, 448.4425, "cave", "DefineSprite_74");
		cave742.setOrigin(0, 0);
		cave742.scaleX = 1.026;
		cave742.scaleY = 1.0302;
		cave742.angle = 14.7917;
		cave742.setTint(0xffff00);
		cave742.setDepth(243381);

		// cave743
		const cave743 = this.add.image(929.2132, 435.7254, "cave", "DefineSprite_74");
		cave743.setOrigin(0, 0);
		cave743.scaleX = 1.0261;
		cave743.scaleY = 1.0303;
		cave743.angle = 12.8049;
		cave743.setTint(0xff8000);
		cave743.setDepth(243381);

		// cave76
		const cave76 = this.add.image(371.2, 282.3, "cave", "DefineSprite_76");
		cave76.setOrigin(0, 0);
		cave76.setDepth(243381);

		// cave78
		const cave78 = this.add.image(307.4, 698.1, "cave", "DefineSprite_78");
		cave78.setOrigin(0, 0);
		cave78.setDepth(243381);

		// cave80
		const cave80 = this.add.image(280, 730.9, "cave", "DefineSprite_80");
		cave80.setOrigin(0, 0);
		cave80.setDepth(243381);

		// cave82
		const cave82 = this.add.image(-22.4, -4.8, "cave", "DefineSprite_82");
		cave82.setOrigin(0, 0);
		cave82.setDepth(243381);

		// cave84
		const cave84 = this.add.image(1367.8, 706.6, "cave", "DefineSprite_84");
		cave84.setOrigin(0, 0);
		cave84.setDepth(243381);

		// cave85
		const cave85 = this.add.image(350.0336, 396.7688, "cave", "DefineShape_85");
		cave85.setOrigin(0, 0);
		cave85.scaleX = 0.9949;
		cave85.scaleY = 0.9961;
		cave85.angle = -1.0545;
		cave85.setDepth(243381);

		// cave87
		const cave87 = this.add.image(345.7, 450.5, "cave", "DefineSprite_87");
		cave87.setOrigin(0, 0);
		cave87.setDepth(243381);

		// caveBoilerBtn
		const caveBoilerBtn = this.add.zone(169.05, 459, 142.5, 346.2);

		// caveBoilerBtnDownOverUp
		const caveBoilerBtnDownOverUp = this.add.image(106.3, 310.2, "cave", "Shape_88");
		caveBoilerBtnDownOverUp.setOrigin(0, 0);
		caveBoilerBtnDownOverUp.setDepth(243381);

		// caveBoilerBtnUp
		const caveBoilerBtnUp = this.add.image(125.5, 314.8, "cave", "Shape_89");
		caveBoilerBtnUp.setOrigin(0, 0);
		caveBoilerBtnUp.setDepth(243381);

		// caveBoilerBtnDownOver
		const caveBoilerBtnDownOver = this.add.image(112.2, 326.7, "cave", "Shape_91");
		caveBoilerBtnDownOver.setOrigin(0, 0);
		caveBoilerBtnDownOver.visible = false;
		caveBoilerBtnDownOver.setDepth(243381);

		// caveBoilerBtnDownOverUp2
		const caveBoilerBtnDownOverUp2 = this.add.image(97.8, 285.9, "cave", "Shape_90");
		caveBoilerBtnDownOverUp2.setOrigin(0, 0);
		caveBoilerBtnDownOverUp2.setDepth(243381);

		// cavePlazaBtn
		const cavePlazaBtn = this.add.image(1263.9, 96, "cave", "Shape_38");
		cavePlazaBtn.setOrigin(0, 0);
		cavePlazaBtn.alpha = 0.001;
		cavePlazaBtn.setDepth(243381);

		// cave95
		const cave95 = this.add.image(310.6, 698.5, "cave", "Merged_95");
		cave95.setOrigin(0, 0);
		cave95.setDepth(243381);

		// cave107
		const cave107 = this.add.image(408.9, 599.7, "cave", "Merged_107");
		cave107.setOrigin(0, 0);
		cave107.setDepth(243381);

		// cave119
		const cave119 = this.add.image(408.4, 686.6, "cave", "DefineSprite_119");
		cave119.setOrigin(0, 0);
		cave119.setDepth(243381);

		// cave121
		const cave121 = this.add.image(310.3, 819.1, "cave", "DefineSprite_121");
		cave121.setOrigin(0, 0);
		cave121.setDepth(243381);

		// caveForeground
		const caveForeground = this.add.image(-22.4, 141.8, "cave", "DefineSprite_123");
		caveForeground.setOrigin(0, 0);
		caveForeground.setDepth(243381);

		// caveMine
		const caveMine = this.add.image(1341.2124, 579.5983, "cave", "DefineSprite_125");
		caveMine.setOrigin(0, 0);
		caveMine.scaleX = 3.9996;
		caveMine.scaleY = 0.4285;
		caveMine.visible = false;
		caveMine.setDepth(243381);

		// caveBoiler
		const caveBoiler = this.add.image(87.0089, 537.8391, "cave", "DefineSprite_127");
		caveBoiler.setOrigin(0, 0);
		caveBoiler.visible = false;
		caveBoiler.setDepth(243381);

		// cavePlaza
		const cavePlaza = this.add.image(1167.3095, 515.157, "cave", "DefineSprite_129");
		cavePlaza.setOrigin(0, 0);
		cavePlaza.visible = false;
		cavePlaza.setDepth(243381);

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

		caveBackground2.play("cave_background_2_idle_play");
		caveBackground3.play("cave_background_3_idle_play");
		caveBackground4.play("cave_background_4_idle_play");
		caveBackground5.play("cave_background_5_idle_play");
		caveBackground6.play("cave_background_6_idle_play");
		caveBackground7.play("cave_background_7_idle_play");
		caveBackground8.play("cave_background_8_idle_play");

		const caveRandom69 = [
			() => {
				caveBackground2.chain();
				caveBackground2.play("cave_background_2_random69_fish1_play");
				caveBackground2.chain({ key: "cave_background_2_idle_play", startFrame: 4 });
			},
			() => {
				caveBackground3.chain();
				caveBackground3.play("cave_background_3_random69_fish2_play");
				caveBackground3.chain({ key: "cave_background_3_idle_play", startFrame: 4 });
			},
			() => {
				caveBackground4.chain();
				caveBackground4.play("cave_background_4_random69_crab1_play");
				caveBackground4.chain({ key: "cave_background_4_idle_play", startFrame: 2 });
			},
			() => {
				caveBackground5.chain();
				caveBackground5.play("cave_background_5_random69_bubble1_play");
				caveBackground5.chain({ key: "cave_background_5_idle_play", startFrame: 0 });
			},
			() => {
				caveBackground6.chain();
				caveBackground6.play("cave_background_6_random69_bubble2_play");
				caveBackground6.chain({ key: "cave_background_6_idle_play", startFrame: 0 });
			},
			() => {
				caveBackground7.chain();
				caveBackground7.play("cave_background_7_random69_bubble3_play");
				caveBackground7.chain({ key: "cave_background_7_idle_play", startFrame: 0 });
			},
			() => {
				caveBackground8.chain();
				caveBackground8.play("cave_background_8_random69_crab2_play");
				caveBackground8.chain({ key: "cave_background_8_idle_play", startFrame: 2 });
			},
		];
		this.time.addEvent({ delay: 9500, loop: true, callback: () => {
			caveRandom69[Math.floor(Math.random() * caveRandom69.length)]();
		} });
		// Creating animations ends here

		// caveWalkingTrigger
		const caveWalkingTrigger = this.physics.add.sprite(760, 480, "cave_walking_trigger");
		caveWalkingTrigger.alpha = 0.001;
		caveWalkingTrigger.alphaTopLeft = 0.001;
		caveWalkingTrigger.alphaTopRight = 0.001;
		caveWalkingTrigger.alphaBottomLeft = 0.001;
		caveWalkingTrigger.alphaBottomRight = 0.001;

		// cavePlazaTriggerPng
		const cavePlazaTriggerPng = this.add.image(1271, 566, "cave-hit-triggers", "cavePlazaTriggerPng");
		cavePlazaTriggerPng.visible = false;

		// caveCavemineTriggerPng
		const caveCavemineTriggerPng = this.add.image(1417, 692, "cave-hit-triggers", "caveCavemineTriggerPng");
		caveCavemineTriggerPng.visible = false;

		// caveBoilerroomTrigger
		const caveBoilerroomTrigger = this.add.image(200, 603, "cave-hit-triggers", "caveBoilerroomTrigger");
		caveBoilerroomTrigger.visible = false;

		this.collisionMap = this.createCollisionMap(this, 760, 480, "cave_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([caveWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([cavePlazaTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 428, 732);
		}]);

		this.triggers.push([caveCavemineTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE, 308, 554);
		}]);

		this.triggers.push([caveBoilerroomTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BOILER_ROOM, 624, 616);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		caveBoilerBtn.setInteractive({ useHandCursor: true });
		cavePlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		caveBoilerBtn.on("pointerover", () => {
			caveBoilerBtnUp.visible = false;
			caveBoilerBtnDownOver.visible = true;
			this.audioManager.play("cave_sfx_DoorOpen");
		});

		caveBoilerBtn.on("pointerout", () => {
			caveBoilerBtnUp.visible = true;
			caveBoilerBtnDownOver.visible = false;
			this.audioManager.play("cave_sfx_DoorClose");
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
