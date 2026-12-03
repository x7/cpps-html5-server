import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_ICE_BERG } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { ICE_BERG_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "iceberg",
			paths: ["assets/world/rooms/iceberg/iceberg-pack.json"]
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
		// iceberg_block
		const iceberg_block = this.add.image(0, 0, "iceberg", "DefineSprite_7");
		iceberg_block.setOrigin(0, 0);
		iceberg_block.visible = false;

		// iceberg_background
		const iceberg_background = this.add.image(-9.9, 0.3012, "iceberg", "DefineSprite_17");
		iceberg_background.setOrigin(0, 0);
		iceberg_background.scaleY = 0.9999;

		// iceberg_aqua
		const iceberg_aqua = this.add.sprite(1046.5, 212, "iceberg", "iceberg_aqua_idle_0001");
		iceberg_aqua.setOrigin(0, 0);

		// iceberg_aqua_2
		const iceberg_aqua_2 = this.add.image(1033.9, 270.6, "iceberg", "DefineSprite_57");
		iceberg_aqua_2.setOrigin(0, 0);
		iceberg_aqua_2.visible = false;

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

		iceberg_aqua.play("iceberg_aqua_idle_play");
		// Creating animations ends here

		// iceberg_walking_trigger
		const iceberg_walking_trigger = this.physics.add.sprite(759, 475, "iceberg_walking_trigger");
		iceberg_walking_trigger.alpha = 0.001;
		iceberg_walking_trigger.alphaTopLeft = 0.001;
		iceberg_walking_trigger.alphaTopRight = 0.001;
		iceberg_walking_trigger.alphaBottomLeft = 0.001;
		iceberg_walking_trigger.alphaBottomRight = 0.001;
		iceberg_walking_trigger.body.setSize(1520, 960, false);

		this.collisionMap = this.createCollisionMap(this, 759, 475, "iceberg_walking_trigger");

		// iceberg_aqua_game_trigger
		const iceberg_aqua_game_trigger = this.add.rectangle(1228.1, 393.9, 388.3, 246.5);
		iceberg_aqua_game_trigger.alpha = 0.001;
		iceberg_aqua_game_trigger.isFilled = true;
		this.physics.add.existing(iceberg_aqua_game_trigger);

		// Setting triggers starts here
		this.triggers.push([iceberg_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);
		this.triggers.push([iceberg_aqua_game_trigger, () => {
			onGameTrigger(this, "iceberg_aqua_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		iceberg_aqua.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, iceberg_aqua, "aqua_hint", 1270, 234);

		iceberg_aqua.on("pointerover", () => {
			iceberg_aqua.chain();
			iceberg_aqua.play("iceberg_aqua_aqua_over_in_play");
			iceberg_aqua.chain({ key: "iceberg_aqua_aqua_over_play", startFrame: 0 });
		});

		iceberg_aqua.on("pointerup", () => {
			iceberg_aqua.chain();
			iceberg_aqua.play("iceberg_aqua_aqua_up_in_play");
			iceberg_aqua.chain({ key: "iceberg_aqua_aqua_up_play", startFrame: 0 });
		});
		// All interactive events end here

		this.audioManager.play(ICE_BERG_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
