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

		// icebergAqua2
		const icebergAqua2 = this.add.image(1033.9, 270.6, "iceberg", "DefineSprite_57");
		icebergAqua2.setOrigin(0, 0);
		icebergAqua2.visible = false;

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

		this.collisionMap = this.createCollisionMap(this, 760, 480, "iceberg_walking_trigger");

		// icebergAquaGameTrigger
		const icebergAquaGameTrigger = this.createTriggerArea([[1404, 427.3, 1397.9, 429.8, 1347.4, 483.7, 1326.5, 502.7, 1316.6, 509.3, 1307, 513.9, 1297.7, 516.5, 1288.7, 517.1, 1279.3, 516.1, 1257.4, 510.4, 1231.3, 499.6, 1172.1, 468.4, 1113.7, 434.3, 1084.3, 411.7, 1051.3, 381.6, 1038.2, 365.8, 1035, 359.6, 1034.2, 351.9, 1037.5, 345.6, 1043.9, 341, 1112.1, 312.3, 1121, 306.7, 1133.1, 295.9, 1146.6, 287, 1161.5, 280.1, 1177.7, 275, 1195.3, 271.9, 1214.2, 270.6, 1231.5, 271, 1266.7, 276, 1302.7, 286.7, 1337.7, 302, 1367.3, 319.5, 1391.6, 339.2, 1401.8, 349.9, 1410.6, 361.2, 1417, 372, 1420.8, 382.4, 1422.2, 392.2, 1421, 401.6, 1417.4, 410.5, 1410, 422.8]]);

		// Setting triggers starts here
		this.triggers.push([icebergWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);
		this.triggers.push([icebergAquaGameTrigger, () => {
			onGameTrigger(this, "iceberg_aqua_game_trigger");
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
		});
		// All interactive events end here

		this.audioManager.play(ICE_BERG_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
