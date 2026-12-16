import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_ICE_BERG } from '../../../sceneNames.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class IceBergScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_BERG, "Iceberg");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "berg",
			paths: ["assets/world/rooms/berg/berg.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "berg_walking_trigger",
			paths: ["assets/world/rooms/berg/berg_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "berg_music",
			paths: ["assets/world/rooms/berg/berg_music.mp3"]
		});
	}

	createContent() {
		// bergBackground
		const bergBackground = this.add.image(-9.9, 0.3012, "berg", "DefineSprite_17");
		bergBackground.setOrigin(0, 0);
		bergBackground.scaleY = 0.9999;

		// bergAqua
		const bergAqua = this.add.sprite(1046.5, 212, "berg", "bergAquaIdle0001");
		bergAqua.setOrigin(0, 0);
		bergAqua.setDepth(107553);

		// bergWalkingTrigger
		const bergWalkingTrigger = this.add.image(760, 480, "berg_walking_trigger");
		bergWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "berg_walking_trigger");

		// bergAquaTrigger
		const bergAquaTrigger = this.add.image(1033.9, 270.6, "berg", "DefineSprite_57");
		bergAquaTrigger.setOrigin(0, 0);
		bergAquaTrigger.alpha = 0.001;
		this.triggers.push([bergAquaTrigger, () => {
			onGameTrigger(this, "aqua");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bergAquaIdle",
			"phaserAnimationKey": "bergAquaIdlePlay",
			"textureKey": "berg",
			"framePrefix": "bergAquaIdle",
			"frames": Array.from({ length: 79 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bergAquaAquaOverIn",
			"phaserAnimationKey": "bergAquaAquaOverInPlay",
			"textureKey": "berg",
			"framePrefix": "bergAquaAquaOverIn",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bergAquaAquaOver",
			"phaserAnimationKey": "bergAquaAquaOverPlay",
			"textureKey": "berg",
			"framePrefix": "bergAquaAquaOver",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bergAquaAquaUpIn",
			"phaserAnimationKey": "bergAquaAquaUpInPlay",
			"textureKey": "berg",
			"framePrefix": "bergAquaAquaUpIn",
			"frames": Array.from({ length: 226 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bergAquaAquaUp",
			"phaserAnimationKey": "bergAquaAquaUpPlay",
			"textureKey": "berg",
			"framePrefix": "bergAquaAquaUp",
			"frames": Array.from({ length: 79 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		bergAqua.play("bergAquaIdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		bergAqua.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(bergAqua, "aqua_hint", 1247.8, 238);

		bergAqua.on("pointerover", () => {
			bergAqua.chain();
			bergAqua.play("bergAquaAquaOverInPlay");
			bergAqua.chain({ key: "bergAquaAquaOverPlay", startFrame: 0 });
		});

		bergAqua.on("pointerup", () => {
			bergAqua.chain();
			bergAqua.play("bergAquaAquaUpInPlay");
			bergAqua.chain({ key: "bergAquaAquaUpPlay", startFrame: 0 });
			this.roomMouseMovement.movePlayer(1270, 320);
		});
		// All interactive events end here

		playMusic(this, "berg_music");

		super.createContent(640, 480);
	}
}
