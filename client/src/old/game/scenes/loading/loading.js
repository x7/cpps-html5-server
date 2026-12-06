import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { updateProgress } from './loadingHelper.js';
import { SCENE_LOADING } from '../sceneNames.js';

export class LoadingScene extends BaseScene {
	constructor() {
		super(SCENE_LOADING);
	}

	init(data) {
		super.init(data);

		this.text = "";

		if(data.text != null) {
			this.text = data.text;
		}
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "loading",
			paths: ["assets/loading/loading.json"]
		});
	}

	createContent() {
		// loadingBackground
		const loadingBackground = this.add.image(0, 0, "loading", "loading/background");
		loadingBackground.setOrigin(0, 0);

		// loadingBarOutline
		const loadingBarOutline = this.add.image(658, 458, "loading", "loading/barOutline");
		loadingBarOutline.setOrigin(0, 0);

		// loadingBar
		const loadingBar = this.add.image(670, 470, "loading", "loading/bar");
		loadingBar.setOrigin(0, 0);
		loadingBar.scaleX = 0;

		// loadingText
		const loadingText = this.add.text(760, 518, this.text, { fontFamily: "Arial", fontSize: "32px", color: "#ffffff", align: "center" });
		loadingText.setOrigin(0.5, 0);

		// loadingSpinner
		const loadingSpinner = this.add.sprite(721, 361, "loading", "loading/spinner0001");
		loadingSpinner.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loading_spinner",
			"phaserAnimationKey": "loading_spinner_play",
			"textureKey": "loading",
			"framePrefix": "loading/spinner",
			"frames": Array.from({ length: 19 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		loadingSpinner.play("loading_spinner_play");
		// Creating animations ends here

		// Setting global instances starts here
		this.loadingBar = loadingBar;
		this.loadingText = loadingText;
		// Setting global instances ends here
	}

	update() {
		this.loadingText.text = this.text;
		updateProgress(this);
	}
}
