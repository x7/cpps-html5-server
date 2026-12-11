import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_CORKBOARD } from '../../sceneNames.js';

export class CorkboardScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_CORKBOARD);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "corkboard",
			paths: ["assets/closeups/corkboard/corkboard.json"]
		});
	}

	createContent() {
		// corkboardBlocker
		const corkboardBlocker = this.add.zone(0, 0, 1520, 960);
		corkboardBlocker.setOrigin(0, 0);

		// corkboardArt
		const corkboardArt = this.add.image(0, 0, "corkboard", "corkboard/art");
		corkboardArt.setOrigin(0, 0);

		// corkboardCloseButton
		const corkboardCloseButton = this.add.image(1455, 47, "corkboard", "corkboard/close");
		corkboardCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		corkboardBlocker.setInteractive();
		corkboardCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(corkboardCloseButton, "corkboard/close");

		corkboardCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_CORKBOARD);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_CORKBOARD);
	}
}
