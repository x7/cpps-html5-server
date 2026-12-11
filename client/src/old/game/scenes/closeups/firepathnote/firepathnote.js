import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CATALOG_NINJA, SCENE_CLOSEUP_FIRE_PATH_NOTE } from '../../sceneNames.js';

export class FirePathNoteScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_FIRE_PATH_NOTE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "firepathnote",
			paths: ["assets/closeups/firepathnote/firepathnote.json"]
		});
	}

	createContent() {
		// firepathnoteBlocker
		const firepathnoteBlocker = this.add.zone(0, 0, 1520, 960);
		firepathnoteBlocker.setOrigin(0, 0);

		// firepathnoteArt
		const firepathnoteArt = this.add.image(352, 154, "firepathnote", "firepathnote/art");
		firepathnoteArt.setOrigin(0, 0);

		// firepathnoteBookButton
		const firepathnoteBookButton = this.add.image(454, 593, "firepathnote", "firepathnote/book");
		firepathnoteBookButton.setOrigin(0, 0);

		// firepathnoteCloseButton
		const firepathnoteCloseButton = this.add.image(1114, 170, "firepathnote", "firepathnote/close");
		firepathnoteCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		firepathnoteBlocker.setInteractive();
		firepathnoteBookButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		firepathnoteCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(firepathnoteBookButton, "firepathnote/book");

		firepathnoteBookButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		addButtonStates(firepathnoteCloseButton, "firepathnote/close");

		firepathnoteCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FIRE_PATH_NOTE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_FIRE_PATH_NOTE);
	}
}
