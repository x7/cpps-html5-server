import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_NINJA_HIDEOUT } from '../../sceneNames.js';

export class NinjaHideoutPosterScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_NINJA_HIDEOUT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "ninjahideout",
			paths: ["assets/closeups/ninjahideout/ninjahideout.json"]
		});
	}

	createContent() {
		// ninjahideoutBlocker
		const ninjahideoutBlocker = this.add.zone(0, 0, 1520, 960);
		ninjahideoutBlocker.setOrigin(0, 0);

		// ninjahideoutArt
		const ninjahideoutArt = this.add.image(352, 156, "ninjahideout", "ninjahideout/art");
		ninjahideoutArt.setOrigin(0, 0);

		// ninjahideoutCloseButton
		const ninjahideoutCloseButton = this.add.image(1114, 170, "ninjahideout", "ninjahideout/close");
		ninjahideoutCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		ninjahideoutBlocker.setInteractive();
		ninjahideoutCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(ninjahideoutCloseButton, "ninjahideout/close");

		ninjahideoutCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_NINJA_HIDEOUT);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_NINJA_HIDEOUT);
	}
}
