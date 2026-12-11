import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_WATER_INSTRUCTIONS } from '../../sceneNames.js';

export class WaterInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "waterinstructions",
			paths: ["assets/closeups/waterinstructions/waterinstructions.json"]
		});
	}

	createContent() {
		// waterinstructionsBlocker
		const waterinstructionsBlocker = this.add.zone(0, 0, 1520, 960);
		waterinstructionsBlocker.setOrigin(0, 0);

		// waterinstructionsArt
		const waterinstructionsArt = this.add.image(479, 91, "waterinstructions", "waterinstructions/art");
		waterinstructionsArt.setOrigin(0, 0);

		// waterinstructionsCloseButton
		const waterinstructionsCloseButton = this.add.image(975, 104, "waterinstructions", "waterinstructions/close");
		waterinstructionsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		waterinstructionsBlocker.setInteractive();
		waterinstructionsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(waterinstructionsCloseButton, "waterinstructions/close");

		waterinstructionsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
	}
}
