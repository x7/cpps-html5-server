import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_FIRE_INSTRUCTIONS } from '../../sceneNames.js';

export class FireInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "fireinstructions",
			paths: ["assets/closeups/fireinstructions/fireinstructions.json"]
		});
	}

	createContent() {
		// fireinstructionsBlocker
		const fireinstructionsBlocker = this.add.zone(0, 0, 1520, 960);
		fireinstructionsBlocker.setOrigin(0, 0);

		// fireinstructionsArt
		const fireinstructionsArt = this.add.image(479, 91, "fireinstructions", "fireinstructions/art");
		fireinstructionsArt.setOrigin(0, 0);

		// fireinstructionsCloseButton
		const fireinstructionsCloseButton = this.add.image(975, 104, "fireinstructions", "fireinstructions/close");
		fireinstructionsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		fireinstructionsBlocker.setInteractive();
		fireinstructionsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(fireinstructionsCloseButton, "fireinstructions/close");

		fireinstructionsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
	}
}
