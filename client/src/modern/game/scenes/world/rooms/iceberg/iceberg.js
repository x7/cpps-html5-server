import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_GAME_AQUA_GRABBER, SCENE_ROOM_ICE_BERG } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";
import { ICE_BERG_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";

export class IcebergScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_BERG);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "iceberg",
			paths: ["assets/world/rooms/iceberg/iceberg.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "iceberg-hit-triggers",
			paths: ["assets/world/rooms/iceberg/iceberg-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "iceberg_walking_trigger",
			paths: ["assets/world/rooms/iceberg/iceberg_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": ICE_BERG_ROOM_MUSIC,
			"paths": [`assets/world/rooms/iceberg/${ICE_BERG_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// icebergBlock
		const icebergBlock = this.add.image(0, 0, "iceberg", "DefineSprite_7");
		icebergBlock.setOrigin(0, 0);
		icebergBlock.visible = false;

		// icebergBackground
		const icebergBackground = this.add.image(-9.9, 0.3012, "iceberg", "DefineSprite_17");
		icebergBackground.setOrigin(0, 0);
		icebergBackground.scaleY = 0.9999;

		// icebergAqua
		const icebergAqua = this.add.sprite(1046.5, 212, "iceberg", "iceberg_aqua_idle_0001");
		icebergAqua.setOrigin(0, 0);
		icebergAqua.setDepth(107553);

		// icebergAqua2
		const icebergAqua2 = this.add.image(1033.9, 270.6, "iceberg", "DefineSprite_57");
		icebergAqua2.setOrigin(0, 0);
		icebergAqua2.visible = false;
		icebergAqua2.setDepth(107553);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "iceberg_aqua_idle",
			"phaserAnimationKey": "iceberg_aqua_idle_play",
			"textureKey": "iceberg",
			"framePrefix": "iceberg_aqua_idle_",
			"frames": Array.from({ length: 79 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "iceberg_aqua_aqua_over_in",
			"phaserAnimationKey": "iceberg_aqua_aqua_over_in_play",
			"textureKey": "iceberg",
			"framePrefix": "iceberg_aqua_aqua_over_in_",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "iceberg_aqua_aqua_over",
			"phaserAnimationKey": "iceberg_aqua_aqua_over_play",
			"textureKey": "iceberg",
			"framePrefix": "iceberg_aqua_aqua_over_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "iceberg_aqua_aqua_up_in",
			"phaserAnimationKey": "iceberg_aqua_aqua_up_in_play",
			"textureKey": "iceberg",
			"framePrefix": "iceberg_aqua_aqua_up_in_",
			"frames": Array.from({ length: 226 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "iceberg_aqua_aqua_up",
			"phaserAnimationKey": "iceberg_aqua_aqua_up_play",
			"textureKey": "iceberg",
			"framePrefix": "iceberg_aqua_aqua_up_",
			"frames": Array.from({ length: 79 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		icebergAqua.play("iceberg_aqua_idle_play");
		// Creating animations ends here

		// icebergWalkingTrigger
		const icebergWalkingTrigger = this.physics.add.sprite(760, 480, "iceberg_walking_trigger");
		icebergWalkingTrigger.alpha = 0.001;
		icebergWalkingTrigger.alphaTopLeft = 0.001;
		icebergWalkingTrigger.alphaTopRight = 0.001;
		icebergWalkingTrigger.alphaBottomLeft = 0.001;
		icebergWalkingTrigger.alphaBottomRight = 0.001;

		this.collisionMap = createCollisionMap(this, 760, 480, "iceberg_walking_trigger");

		// icebergAquaGameTrigger
		const icebergAquaGameTrigger = this.add.image(1229, 394, "iceberg-hit-triggers", "icebergAquaGameTrigger");
		icebergAquaGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([icebergWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);
		this.triggers.push([icebergAquaGameTrigger, () => {
			onGamePromptTrigger(this, "iceberg_aqua_game_trigger", "Would you like to play\nAqua Grabber?", SCENE_GAME_AQUA_GRABBER);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		icebergAqua.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, icebergAqua, "aqua_hint", 1270, 234);

		icebergAqua.on("pointerover", () => {
			icebergAqua.chain();
			icebergAqua.play("iceberg_aqua_aqua_over_in_play");
			icebergAqua.chain({ key: "iceberg_aqua_aqua_over_play", startFrame: 0 });
		});

		icebergAqua.on("pointerup", () => {
			icebergAqua.chain();
			icebergAqua.play("iceberg_aqua_aqua_up_in_play");
			icebergAqua.chain({ key: "iceberg_aqua_aqua_up_play", startFrame: 0 });
			walkToPoint(this, 1241, 385);
		});
		// All interactive events end here

		this.audioManager.play(ICE_BERG_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
