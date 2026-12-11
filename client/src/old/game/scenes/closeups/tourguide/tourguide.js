import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { SCENE_CLOSEUP_TOUR_GUIDE } from '../../sceneNames.js';

export class TourGuideScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TOUR_GUIDE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "tourguide",
			paths: ["assets/closeups/tourguide/tourguide.json"]
		});
	}

	createContent() {
		// tourguideBlocker
		const tourguideBlocker = this.add.zone(0, 0, 1520, 960);
		tourguideBlocker.setOrigin(0, 0);

		// tourguideArt
		const tourguideArt = this.add.image(433, 52, "tourguide", "tourguide/art");
		tourguideArt.setOrigin(0, 0);

		// tourguideFormButton
		const tourguideFormButton = this.add.image(456, 747, "tourguide", "tourguide/form");
		tourguideFormButton.setOrigin(0, 0);
		tourguideFormButton.alpha = 0.001;

		// tourguideCloseButton
		const tourguideCloseButton = this.add.image(1070, 65, "tourguide", "tourguide/close");
		tourguideCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		tourguideBlocker.setInteractive();
		tourguideFormButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		tourguideCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		tourguideFormButton.on("pointerup", () => {
			// TODO: tour guide application form (INTERFACE.loadTourForm)
			showFeatureNotAdded();
		});

		addButtonStates(tourguideCloseButton, "tourguide/close");

		tourguideCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TOUR_GUIDE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TOUR_GUIDE);
	}
}
