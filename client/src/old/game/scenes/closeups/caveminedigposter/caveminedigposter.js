import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER } from '../../sceneNames.js';

export class CaveMineDigPosterScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "caveminedigposter",
			paths: ["assets/closeups/caveminedigposter/caveminedigposter.json"]
		});
	}

	createContent() {
		// caveminedigposterBlocker
		const caveminedigposterBlocker = this.add.zone(0, 0, 1520, 960);
		caveminedigposterBlocker.setOrigin(0, 0);

		// caveminedigposterArt
		const caveminedigposterArt = this.add.image(401, 25, "caveminedigposter", "caveminedigposter/art");
		caveminedigposterArt.setOrigin(0, 0);

		// caveminedigposterCloseButton
		const caveminedigposterCloseButton = this.add.image(1114, 42, "caveminedigposter", "caveminedigposter/close");
		caveminedigposterCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		caveminedigposterBlocker.setInteractive();
		caveminedigposterCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(caveminedigposterCloseButton, "caveminedigposter/close");

		caveminedigposterCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
	}
}
