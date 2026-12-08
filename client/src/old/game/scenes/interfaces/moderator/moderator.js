import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_INTERFACE_MODERATOR } from '../../sceneNames.js';

export class InterfaceModeratorScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_MODERATOR);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "moderator",
			paths: ["assets/interfaces/moderator/moderator.json"]
		});
	}

	createContent() {
		// moderatorBlocker
		const moderatorBlocker = this.add.zone(0, 0, 1520, 960);
		moderatorBlocker.setOrigin(0, 0);

		// moderatorBackground
		const moderatorBackground = this.add.image(405, 147, "moderator", "moderator/background");
		moderatorBackground.setOrigin(0, 0);

		// moderatorCloseButton
		const moderatorCloseButton = this.add.image(1028, 178, "moderator", "moderator/close");
		moderatorCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		moderatorBlocker.setInteractive();
		moderatorCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(moderatorCloseButton, "moderator/close");

		moderatorCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_MODERATOR);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_MODERATOR);
	}
}
