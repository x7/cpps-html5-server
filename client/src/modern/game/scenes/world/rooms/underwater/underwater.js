import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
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
			type: ASSET_TYPES.MULTIATLAS,
			name: "underwater",
			paths: ["assets/world/rooms/underwater/underwater.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "underwater-hit-triggers",
			paths: ["assets/world/rooms/underwater/underwater-hit-triggers.json"]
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
		// underwaterBackground24
		const underwaterBackground24 = this.add.image(-21.5, -20, "underwater", "DefineSprite_24");
		underwaterBackground24.setOrigin(0, 0);

		// underwaterBackground32
		const underwaterBackground32 = this.add.image(58.5, -80, "underwater", "underwater_background_32_idle_0001");
		underwaterBackground32.setOrigin(0, 0);

		// underwaterBackground322
		const underwaterBackground322 = this.add.sprite(130.05, 168.75, "underwater", "underwater_background_32_2_idle_0001");
		underwaterBackground322.setOrigin(0, 0);

		// underwaterBackground323
		const underwaterBackground323 = this.add.sprite(121.2, 165, "underwater", "underwater_background_32_3_idle_0001");
		underwaterBackground323.setOrigin(0, 0);

		// underwaterBackground324
		const underwaterBackground324 = this.add.sprite(121.6, 144, "underwater", "underwater_background_32_4_idle_0001");
		underwaterBackground324.setOrigin(0, 0);

		// underwaterBackground325
		const underwaterBackground325 = this.add.sprite(130.05, 143.35, "underwater", "underwater_background_32_5_idle_0001");
		underwaterBackground325.setOrigin(0, 0);

		// underwaterBg
		const underwaterBg = this.add.image(-21.5, 75.7, "underwater", "underwater_bg_idle_0001");
		underwaterBg.setOrigin(0, 0);

		// underwaterBackground62
		const underwaterBackground62 = this.add.sprite(118.5, -80, "underwater", "DefineSprite_62/DefineSprite_62_0001");
		underwaterBackground62.setOrigin(0, 0);

		// underwaterBackground72
		const underwaterBackground72 = this.add.image(-1.5, -80, "underwater", "underwater_background_72_idle_0001");
		underwaterBackground72.setOrigin(0, 0);

		// underwaterBackground722
		const underwaterBackground722 = this.add.sprite(-135.8, 54.8, "underwater", "underwater_background_72_2_idle_0001");
		underwaterBackground722.setOrigin(0, 0);

		// underwater75
		const underwater75 = this.add.image(-2.4, 434.1, "underwater", "DefineSprite_75");
		underwater75.setOrigin(0, 0);
		underwater75.setDepth(315124);

		// underwater77
		const underwater77 = this.add.image(33.4, 383.3, "underwater", "DefineSprite_77");
		underwater77.setOrigin(0, 0);
		underwater77.setDepth(363299);

		// underwater80
		const underwater80 = this.add.image(600.2, 754.9, "underwater", "DefineSprite_80");
		underwater80.setOrigin(0, 0);
		underwater80.setDepth(382312);

		// underwaterCoral
		const underwaterCoral = this.add.image(648.2, -81.5, "underwater", "DefineSprite_94");
		underwaterCoral.setOrigin(0, 0);
		underwaterCoral.setDepth(347595);

		// underwater96
		const underwater96 = this.add.image(1191.5476, 519.6341, "underwater", "DefineSprite_96");
		underwater96.setOrigin(0, 0);
		underwater96.setDepth(319675);

		// underwater98
		const underwater98 = this.add.image(1433.4, 402.8, "underwater", "DefineSprite_98");
		underwater98.setOrigin(0, 0);
		underwater98.setDepth(239741);

		// underwater100
		const underwater100 = this.add.image(1344.6789, 526.6539, "underwater", "DefineSprite_100");
		underwater100.setOrigin(0, 0);
		underwater100.setDepth(335710);

		// underwater102
		const underwater102 = this.add.image(1477.2881, 644.4029, "underwater", "DefineSprite_102");
		underwater102.setOrigin(0, 0);
		underwater102.scaleX = 1.0044;
		underwater102.scaleY = -0.9068;
		underwater102.angle = -176.483;
		underwater102.setDepth(378676);

		// underwater82
		const underwater82 = this.add.image(34.4, 618.9, "underwater", "DefineSprite_82");
		underwater82.setOrigin(0, 0);
		underwater82.setDepth(331041);

		// underwater104
		const underwater104 = this.add.image(281.5, 652.4, "underwater", "DefineSprite_104");
		underwater104.setOrigin(0, 0);
		underwater104.setDepth(383174);

		// underwaterForeground106
		const underwaterForeground106 = this.add.image(-20, 631.7, "underwater", "DefineSprite_106");
		underwaterForeground106.setOrigin(0, 0);
		underwaterForeground106.setDepth(900001);

		// underwaterForeground116
		const underwaterForeground116 = this.add.image(300, -80, "underwater", "underwater_foreground_116_idle_0001");
		underwaterForeground116.setOrigin(0, 0);
		underwaterForeground116.setDepth(900001);

		// underwaterForeground1162
		const underwaterForeground1162 = this.add.sprite(-123.7993, 209.6635, "underwater", "underwater_foreground_116_2_idle_0001");
		underwaterForeground1162.setOrigin(0, 0);
		underwaterForeground1162.setDepth(900001);

		// underwaterForeground118
		const underwaterForeground118 = this.add.sprite(240, -80, "underwater", "DefineSprite_118/DefineSprite_118_0001");
		underwaterForeground118.setOrigin(0, 0);
		underwaterForeground118.setDepth(900001);

		// underwaterForeground120
		const underwaterForeground120 = this.add.sprite(180, -80, "underwater", "DefineSprite_120/DefineSprite_120_0001");
		underwaterForeground120.setOrigin(0, 0);
		underwaterForeground120.setDepth(900001);

		// underwaterBlock
		const underwaterBlock = this.add.image(0, 0, "underwater", "DefineSprite_123");
		underwaterBlock.setOrigin(0, 0);
		underwaterBlock.visible = false;

		// underwaterTriggers
		const underwaterTriggers = this.add.sprite(-21.998, 342.2922, "underwater", "DefineSprite_128/DefineSprite_128_0001");
		underwaterTriggers.setOrigin(0, 0);
		underwaterTriggers.scaleX = 0.9991;
		underwaterTriggers.scaleY = 1.0009;
		underwaterTriggers.visible = false;

		// underwater_key
		// const underwater_key = this.add.sprite(864.3, 706.8, "underwater", "DefineSprite_131/DefineSprite_131_0001");
		// underwater_key.setOrigin(0, 0);

		// underwaterKeycheck
		const underwaterKeycheck = this.add.sprite(360, -80, "underwater", "DefineSprite_135/DefineSprite_135_0001");
		underwaterKeycheck.setOrigin(0, 0);

		// underwater139
		const underwater139 = this.add.image(-60, -80, "underwater", "DefineSprite_139");
		underwater139.setOrigin(0, 0);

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

		underwaterBackground322.play("underwater_background_32_2_idle_play");
		underwaterBackground323.play("underwater_background_32_3_idle_play");
		underwaterBackground324.play("underwater_background_32_4_idle_play");
		underwaterBackground325.play("underwater_background_32_5_idle_play");
		underwaterBackground62.play("underwater_background_62_animation_play");
		underwaterBackground722.play("underwater_background_72_2_idle_play");
		underwaterForeground1162.play("underwater_foreground_116_2_idle_play");
		underwaterForeground118.play("underwater_foreground_118_animation_play");
		underwaterForeground120.play("underwater_foreground_120_animation_play");
		underwaterKeycheck.play("underwater_keycheck_animation_play");
		// Creating animations ends here

		// underwaterWalkingTrigger
		const underwaterWalkingTrigger = this.physics.add.sprite(760, 480, "underwater_walking_trigger");
		underwaterWalkingTrigger.alpha = 0.001;
		underwaterWalkingTrigger.alphaTopLeft = 0.001;
		underwaterWalkingTrigger.alphaTopRight = 0.001;
		underwaterWalkingTrigger.alphaBottomLeft = 0.001;
		underwaterWalkingTrigger.alphaBottomRight = 0.001;

		// underwaterHiddenLakeTrigger
		const underwaterHiddenLakeTrigger = this.add.image(114, 343, "underwater-hit-triggers", "underwaterHiddenLakeTrigger");
		underwaterHiddenLakeTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "underwater_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([underwaterWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([underwaterHiddenLakeTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_HIDDEN_LAKE, 1100, 640);
		}]);
		// Setting triggers ends here

		this.audioManager.play(UNDERWATER_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
