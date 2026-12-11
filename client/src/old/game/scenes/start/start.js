import Phaser from 'phaser';
import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addButtonStates, setHitBar } from '../../../../shared/game/scenes/buttonHelper.js';
import { loadScene } from '../loading/loadingHelper.js';
import { SCENE_CREATE, SCENE_LOGIN, SCENE_START_SCREEN } from '../sceneNames.js';

// if you wanna add more add to atlas then put it here
const START_BACKGROUNDS = [
	{ "frame": "start-screen/backgroundAccessMore", "x": 136, "y": 49 },
	{ "frame": "start-screen/backgroundCelebrateMore", "x": 139, "y": 50 },
	{ "frame": "start-screen/backgroundCreateMore", "x": 135, "y": 48 },
	{ "frame": "start-screen/backgroundExploreMore", "x": 136, "y": 47 }
];

export class StartScene extends BaseScene {
	constructor() {
		super(SCENE_START_SCREEN);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "startscreen",
			paths: ["assets/start/startscreen.json"]
		});
	}

	createContent() {
		// startBackdrop
		const startBackdrop = this.add.image(0, 0, "startscreen", "start-screen/background");
		startBackdrop.setOrigin(0, 0);

		// startBackground
		const background = Phaser.Utils.Array.GetRandom(START_BACKGROUNDS);
		const startBackground = this.add.image(background.x, background.y, "startscreen", background.frame);
		startBackground.setOrigin(0, 0);

		// startPanel
		const startPanel = this.add.image(124, 573, "startscreen", "start-screen/panel");
		startPanel.setOrigin(0, 0);

		// startLogo
		const startLogo = this.add.image(634, 614, "startscreen", "start-screen/logo");
		startLogo.setOrigin(0, 0);

		// startButton
		const startButton = this.add.image(623, 769, "startscreen", "start-screen/startButton");
		startButton.setOrigin(0, 0);

		// startText
		const startText = this.add.image(699, 807, "startscreen", "start-screen/startText");
		startText.setOrigin(0, 0);

		// startBadge
		const startBadge = this.add.sprite(1269, 10, "startscreen", "start-screen/badge0001");
		startBadge.setOrigin(0, 0);

		// startCreatePenguin
		const startCreatePenguin = this.add.image(968, 713, "startscreen", "start-screen/createPenguin");
		startCreatePenguin.setOrigin(0, 0);

		// startLearnMembership
		const startLearnMembership = this.add.image(968, 790, "startscreen", "start-screen/learnMembership");
		startLearnMembership.setOrigin(0, 0);

		// startMessageHeadlineHit
		const startMessageHeadlineHit = this.add.zone(188, 793, 364, 117.5);
		startMessageHeadlineHit.setOrigin(0, 0);

		// startMessageHeadline
		const startMessageHeadline = this.add.image(206, 878, "startscreen", "start-screen/messageHeadline");
		startMessageHeadline.setOrigin(0, 0);

		// startMessageIcon
		const startMessageIcon = this.add.image(218, 760, "startscreen", "start-screen/messageWhatsNew");
		startMessageIcon.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "start_badge",
			"phaserAnimationKey": "start_badge_play",
			"textureKey": "startscreen",
			"framePrefix": "start-screen/badge",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1,
			"repeatDelay": 13750
		});

		startBadge.play("start_badge_play");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		startButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		startBadge.setInteractive({ pixelPerfect: true, useHandCursor: true });
		setHitBar(startCreatePenguin, 2, 27, 354, 70);
		setHitBar(startLearnMembership, 2, 34, 354, 70);
		startMessageHeadlineHit.setInteractive({ useHandCursor: true });
		startMessageIcon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(startButton, "start-screen/startButton");
		addButtonStates(startCreatePenguin, "start-screen/createPenguin");
		addButtonStates(startLearnMembership, "start-screen/learnMembership");

		startButton.on("pointerup", () => {
			loadScene(this, SCENE_LOGIN, "Loading Login Screen");
		});

		startCreatePenguin.on("pointerup", () => {
			loadScene(this, SCENE_CREATE, "Loading Create Penguin");
		});

		startBadge.on("pointerup", () => {
			loadScene(this, SCENE_LOGIN, "Loading Login Screen", { redemption: true });
		});
		// All interactive events end here
	}
}
