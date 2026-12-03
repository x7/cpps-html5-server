import { pickLoadingAnimation, updateProgress } from './loadingHelper.js'
import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { SCENE_LOADING } from '../sceneNames.js';

export class LoadingScene extends BaseScene {
	constructor() {
		super(SCENE_LOADING);
	}

	init(data) {
		super.init(data);

		this.progress = 0;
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
			type: ASSET_TYPES.PACK,
			name: "load",
			paths: ["assets/loading/load-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.BITMAP_FONT,
			name: "BurbankSmallBold",
			paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
		});
	}

	createContent() {
		// load_background
		const load_background = this.add.image(0, 0, "load", "load/background");
		load_background.setOrigin(0, 0);

		// load_bar
		const load_bar = this.add.image(649, 571, "load", "load/bar");
		load_bar.setOrigin(0, 0);

		// load_progress
		const load_progress = this.add.image(696, 585, "load", "load/progress");
		load_progress.setOrigin(0, 0);
		load_progress.setCrop(0, 0, 0, load_progress.height);

		// load_spinner
		const load_spinner = this.add.sprite(656, 577, "load", "load/spinner0001");
		load_spinner.setOrigin(0, 0);
		load_spinner.play("load_spinner_animation");

		// load_text
		const load_text = this.add.text(760, 632, this.text, {
			fontFamily: "cpBurbankSmall",
			fontSize: "32px",
			color: "#ffffff",
			align: "center"
		});
		load_text.setOrigin(0.5, 0);

		// load_character
		const animation = pickLoadingAnimation();
		const load_character = this.add.sprite(animation.x, animation.y, "load", `load/${animation.name}0001`);
		load_character.setOrigin(0, 0);
		load_character.play(`load_${animation.name}_animation`);

		// Setting global instances starts here
		this.load_progress = load_progress;
		this.load_text = load_text;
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
