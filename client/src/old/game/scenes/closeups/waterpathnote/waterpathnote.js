import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CATALOG_NINJA, SCENE_CLOSEUP_WATER_PATH_NOTE } from '../../sceneNames.js';

export class WaterPathNoteScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WATER_PATH_NOTE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "waterpathnote",
			paths: ["assets/closeups/waterpathnote/waterpathnote.json"]
		});
	}

	createContent() {
		// waterpathnoteBlocker
		const waterpathnoteBlocker = this.add.zone(0, 0, 1520, 960);
		waterpathnoteBlocker.setOrigin(0, 0);

		// waterpathnoteArt
		const waterpathnoteArt = this.add.image(352, 154, "waterpathnote", "waterpathnote/art");
		waterpathnoteArt.setOrigin(0, 0);

		// waterpathnoteBookButton
		const waterpathnoteBookButton = this.add.image(454, 593, "waterpathnote", "waterpathnote/book");
		waterpathnoteBookButton.setOrigin(0, 0);

		// waterpathnoteCloseButton
		const waterpathnoteCloseButton = this.add.image(1114, 170, "waterpathnote", "waterpathnote/close");
		waterpathnoteCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		waterpathnoteBlocker.setInteractive();
		waterpathnoteBookButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		waterpathnoteCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(waterpathnoteBookButton, "waterpathnote/book");

		waterpathnoteBookButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		addButtonStates(waterpathnoteCloseButton, "waterpathnote/close");

		waterpathnoteCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WATER_PATH_NOTE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WATER_PATH_NOTE);
	}
}
