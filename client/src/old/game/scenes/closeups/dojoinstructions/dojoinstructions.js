import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_DOJO_INSTRUCTIONS } from '../../sceneNames.js';

export class DojoInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojoinstructions",
			paths: ["assets/closeups/dojoinstructions/dojoinstructions.json"]
		});
	}

	createContent() {
		// dojoinstructionsBlocker
		const dojoinstructionsBlocker = this.add.zone(0, 0, 1520, 960);
		dojoinstructionsBlocker.setOrigin(0, 0);

		// dojoinstructionsArt
		const dojoinstructionsArt = this.add.image(494, 95, "dojoinstructions", "dojoinstructions/art");
		dojoinstructionsArt.setOrigin(0, 0);

		// dojoinstructionsCloseButton
		const dojoinstructionsCloseButton = this.add.image(945, 108, "dojoinstructions", "dojoinstructions/close");
		dojoinstructionsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		dojoinstructionsBlocker.setInteractive();
		dojoinstructionsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(dojoinstructionsCloseButton, "dojoinstructions/close");

		dojoinstructionsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
	}
}
