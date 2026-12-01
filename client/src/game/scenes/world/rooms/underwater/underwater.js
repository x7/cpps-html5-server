import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_UNDERWATER } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { UNDERWATER_ROOM_MUSIC } from "../../../../audio/audioConstants";

export class UnderwaterScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_UNDERWATER);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "underwater",
			paths: ["assets/world/rooms/underwater/underwater-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "underwater_walking_trigger",
			paths: ["assets/world/rooms/underwater/underwater_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": UNDERWATER_ROOM_MUSIC,
			"paths": ["assets/world/rooms/underwater/underwater_music.mp3"]
		});
	}

	createContent() {
		// underwater_background_24
		const underwater_background_24 = this.add.image(-21.5, -20, "underwater", "DefineSprite_24");
		underwater_background_24.setOrigin(0, 0);

		// underwater_background_32
		const underwater_background_32 = this.add.image(58.5, -80, "underwater", "underwater_background_32_idle_0001");
		underwater_background_32.setOrigin(0, 0);

		// underwater_background_32_2
		const underwater_background_32_2 = this.add.sprite(130.05, 168.75, "underwater", "underwater_background_32_2_idle_0001");
		underwater_background_32_2.setOrigin(0, 0);

		// underwater_background_32_3
		const underwater_background_32_3 = this.add.sprite(121.2, 165, "underwater", "underwater_background_32_3_idle_0001");
		underwater_background_32_3.setOrigin(0, 0);

		// underwater_background_32_4
		const underwater_background_32_4 = this.add.sprite(121.6, 144, "underwater", "underwater_background_32_4_idle_0001");
		underwater_background_32_4.setOrigin(0, 0);

		// underwater_background_32_5
		const underwater_background_32_5 = this.add.sprite(130.05, 143.35, "underwater", "underwater_background_32_5_idle_0001");
		underwater_background_32_5.setOrigin(0, 0);

		// underwater_bg
		const underwater_bg = this.add.image(-21.5, 75.7, "underwater", "underwater_bg_idle_0001");
		underwater_bg.setOrigin(0, 0);

		// underwater_background_62
		const underwater_background_62 = this.add.sprite(118.5, -80, "underwater", "DefineSprite_62/DefineSprite_62_0001");
		underwater_background_62.setOrigin(0, 0);

		// underwater_background_72
		const underwater_background_72 = this.add.image(-1.5, -80, "underwater", "underwater_background_72_idle_0001");
		underwater_background_72.setOrigin(0, 0);

		// underwater_background_72_2
		const underwater_background_72_2 = this.add.sprite(-135.8, 54.8, "underwater", "underwater_background_72_2_idle_0001");
		underwater_background_72_2.setOrigin(0, 0);

		// underwater_75
		const underwater_75 = this.add.image(-2.4, 434.1, "underwater", "DefineSprite_75");
		underwater_75.setOrigin(0, 0);

		// underwater_77
		const underwater_77 = this.add.image(33.4, 383.3, "underwater", "DefineSprite_77");
		underwater_77.setOrigin(0, 0);

		// underwater_80
		const underwater_80 = this.add.image(600.2, 754.9, "underwater", "DefineSprite_80");
		underwater_80.setOrigin(0, 0);

		// underwater_coral
		const underwater_coral = this.add.image(648.2, -81.5, "underwater", "DefineSprite_94");
		underwater_coral.setOrigin(0, 0);

		// underwater_96
		const underwater_96 = this.add.image(1191.5476, 519.6341, "underwater", "DefineSprite_96");
		underwater_96.setOrigin(0, 0);

		// underwater_98
		const underwater_98 = this.add.image(1433.4, 402.8, "underwater", "DefineSprite_98");
		underwater_98.setOrigin(0, 0);

		// underwater_100
		const underwater_100 = this.add.image(1344.6789, 526.6539, "underwater", "DefineSprite_100");
		underwater_100.setOrigin(0, 0);

		// underwater_102
		const underwater_102 = this.add.image(1477.2881, 644.4029, "underwater", "DefineSprite_102");
		underwater_102.setOrigin(0, 0);
		underwater_102.scaleX = 1.0044;
		underwater_102.scaleY = -0.9068;
		underwater_102.angle = -176.483;

		// underwater_82
		const underwater_82 = this.add.image(34.4, 618.9, "underwater", "DefineSprite_82");
		underwater_82.setOrigin(0, 0);

		// underwater_104
		const underwater_104 = this.add.image(281.5, 652.4, "underwater", "DefineSprite_104");
		underwater_104.setOrigin(0, 0);

		// underwater_foreground_106
		const underwater_foreground_106 = this.add.image(-20, 631.7, "underwater", "DefineSprite_106");
		underwater_foreground_106.setOrigin(0, 0);

		// underwater_foreground_116
		const underwater_foreground_116 = this.add.image(300, -80, "underwater", "underwater_foreground_116_idle_0001");
		underwater_foreground_116.setOrigin(0, 0);

		// underwater_foreground_116_2
		const underwater_foreground_116_2 = this.add.sprite(-123.7993, 209.6635, "underwater", "underwater_foreground_116_2_idle_0001");
		underwater_foreground_116_2.setOrigin(0, 0);

		// underwater_foreground_118
		const underwater_foreground_118 = this.add.sprite(240, -80, "underwater", "DefineSprite_118/DefineSprite_118_0001");
		underwater_foreground_118.setOrigin(0, 0);

		// underwater_foreground_120
		const underwater_foreground_120 = this.add.sprite(180, -80, "underwater", "DefineSprite_120/DefineSprite_120_0001");
		underwater_foreground_120.setOrigin(0, 0);

		// underwater_block
		const underwater_block = this.add.image(0, 0, "underwater", "DefineSprite_123");
		underwater_block.setOrigin(0, 0);
		underwater_block.visible = false;

		// underwater_triggers
		const underwater_triggers = this.add.sprite(-21.998, 342.2922, "underwater", "DefineSprite_128/DefineSprite_128_0001");
		underwater_triggers.setOrigin(0, 0);
		underwater_triggers.scaleX = 0.9991;
		underwater_triggers.scaleY = 1.0009;
		underwater_triggers.visible = false;

		// underwater_key
		// const underwater_key = this.add.sprite(864.3, 706.8, "underwater", "DefineSprite_131/DefineSprite_131_0001");
		// underwater_key.setOrigin(0, 0);

		// underwater_keycheck
		const underwater_keycheck = this.add.sprite(360, -80, "underwater", "DefineSprite_135/DefineSprite_135_0001");
		underwater_keycheck.setOrigin(0, 0);

		// underwater_139
		const underwater_139 = this.add.image(-60, -80, "underwater", "DefineSprite_139");
		underwater_139.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_background_32_2_idle",
			"phaserAnimationKey": "underwater_background_32_2_idle_play",
			"textureKey": "underwater",
			"framePrefix": "underwater_background_32_2_idle_",
			"frames": Array.from({ length: 390 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_background_32_3_idle",
			"phaserAnimationKey": "underwater_background_32_3_idle_play",
			"textureKey": "underwater",
			"framePrefix": "underwater_background_32_3_idle_",
			"frames": Array.from({ length: 390 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_background_32_4_idle",
			"phaserAnimationKey": "underwater_background_32_4_idle_play",
			"textureKey": "underwater",
			"framePrefix": "underwater_background_32_4_idle_",
			"frames": Array.from({ length: 390 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_background_32_5_idle",
			"phaserAnimationKey": "underwater_background_32_5_idle_play",
			"textureKey": "underwater",
			"framePrefix": "underwater_background_32_5_idle_",
			"frames": Array.from({ length: 390 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_background_62_animation",
			"phaserAnimationKey": "underwater_background_62_animation_play",
			"textureKey": "underwater",
			"framePrefix": "DefineSprite_62/DefineSprite_62_",
			"frames": Array.from({ length: 200 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_background_72_2_idle",
			"phaserAnimationKey": "underwater_background_72_2_idle_play",
			"textureKey": "underwater",
			"framePrefix": "underwater_background_72_2_idle_",
			"frames": Array.from({ length: 380 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_foreground_116_2_idle",
			"phaserAnimationKey": "underwater_foreground_116_2_idle_play",
			"textureKey": "underwater",
			"framePrefix": "underwater_foreground_116_2_idle_",
			"frames": Array.from({ length: 500 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_foreground_118_animation",
			"phaserAnimationKey": "underwater_foreground_118_animation_play",
			"textureKey": "underwater",
			"framePrefix": "DefineSprite_118/DefineSprite_118_",
			"frames": Array.from({ length: 145 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_foreground_120_animation",
			"phaserAnimationKey": "underwater_foreground_120_animation_play",
			"textureKey": "underwater",
			"framePrefix": "DefineSprite_120/DefineSprite_120_",
			"frames": Array.from({ length: 185 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "underwater_keycheck_animation",
			"phaserAnimationKey": "underwater_keycheck_animation_play",
			"textureKey": "underwater",
			"framePrefix": "DefineSprite_135/DefineSprite_135_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		underwater_background_32_2.play("underwater_background_32_2_idle_play");
		underwater_background_32_3.play("underwater_background_32_3_idle_play");
		underwater_background_32_4.play("underwater_background_32_4_idle_play");
		underwater_background_32_5.play("underwater_background_32_5_idle_play");
		underwater_background_62.play("underwater_background_62_animation_play");
		underwater_background_72_2.play("underwater_background_72_2_idle_play");
		underwater_foreground_116_2.play("underwater_foreground_116_2_idle_play");
		underwater_foreground_118.play("underwater_foreground_118_animation_play");
		underwater_foreground_120.play("underwater_foreground_120_animation_play");
		underwater_keycheck.play("underwater_keycheck_animation_play");
		// Creating animations ends here

		// underwater_walking_trigger
		const underwater_walking_trigger = this.physics.add.sprite(757, 177, "underwater_walking_trigger");
		underwater_walking_trigger.alpha = 0.001;
		underwater_walking_trigger.alphaTopLeft = 0.001;
		underwater_walking_trigger.alphaTopRight = 0.001;
		underwater_walking_trigger.alphaBottomLeft = 0.001;
		underwater_walking_trigger.alphaBottomRight = 0.001;
		underwater_walking_trigger.body.setSize(1520, 463, false);

		// underwater_hidden_lake_trigger
		const underwater_hidden_lake_trigger = this.add.ellipse(136, 368, 128, 128);
		underwater_hidden_lake_trigger.scaleX = 2.109394416502124;
		underwater_hidden_lake_trigger.scaleY = 0.5275136018473021;
		underwater_hidden_lake_trigger.alpha = 0.001;
		underwater_hidden_lake_trigger.isFilled = true;
		this.physics.add.existing(underwater_hidden_lake_trigger);

		this.collisionMap = this.createCollisionMap(this, 757, 177, "underwater_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([underwater_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([underwater_hidden_lake_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_HIDDEN_LAKE);
		}]);
		// Setting triggers ends here

		this.audioManager.play(UNDERWATER_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
