import { pickLoadingAnimation, updateProgress } from './loadingHelper.js'
import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { SCENE_LOADING } from '../sceneNames.js';

export class LoadingScene extends BaseScene {
	constructor() {
		super(SCENE_LOADING);
	}

	init(data) {
		super.init(data);

		this.progress = 0;
		this.showLogo = data.showLogo ?? false;
		this.text = "No loading message provided"

		if(data.text != null) {
			this.text = data.text;
		}

		if(data.returnScene != null) {
			this.returnScene = data.returnScene;
		}

		if(data.newScene != null) {
			this.newScene = data.newScene;
		}
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "load",
			paths: ["assets/loading/load.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "load-logo",
			paths: ["assets/loading/logo.webp"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.ANIMATION,
			name: "load-animations",
			paths: ["assets/loading/load-animations.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.BITMAP_FONT,
			name: "BurbankSmallBold",
			paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
		});
	}

	createContent() {
		const barY = this.showLogo ? 773 : 571;

		// loadBackground
		const loadBackground = this.add.image(0, 0, "load", "load/background");
		loadBackground.setOrigin(0, 0);

		// loadLogo
		const loadLogo = this.add.image(396, 384, "load-logo");
		loadLogo.setOrigin(0, 0);
		loadLogo.visible = this.showLogo;

		// loadBar
		const loadBar = this.add.image(649, barY, "load", "load/bar");
		loadBar.setOrigin(0, 0);

		// loadProgress
		const loadProgress = this.add.image(696, barY + 14, "load", "load/progress");
		loadProgress.setOrigin(0, 0);
		loadProgress.setCrop(0, 0, 0, loadProgress.height);

		// loadSpinner
		const loadSpinner = this.add.sprite(656, barY + 6, "load", "load/spinner0001");
		loadSpinner.setOrigin(0, 0);
		loadSpinner.play("load_spinner_animation");

		// loadText
		const loadText = this.add.text(760, 632, this.text, {
			fontFamily: "cpBurbankSmall",
			fontSize: "32px",
			color: "#ffffff",
			align: "center"
		});
		loadText.setOrigin(0.5, 0);
		loadText.visible = !this.showLogo;

		// loadCharacter
		const animation = pickLoadingAnimation();
		const loadCharacter = this.add.sprite(animation.x, animation.y, "load", `load/${animation.name}0001`);
		loadCharacter.setOrigin(0, 0);
		loadCharacter.play(`load_${animation.name}_animation`);
		loadCharacter.visible = !this.showLogo;

		// Setting global instances starts here
		this.load_progress = loadProgress;
		this.load_text = loadText;
		// Setting global instances ends here

		this.tweens.add({
			targets: this,
			progress: 1,
			duration: 3000,
			repeat: -1,
			onUpdate: () => {
				updateProgress(this);
			}
		});

		this.events.emit("scene-awake");
	}

	update() {
		this.load_text.text = this.text;
	}
}
