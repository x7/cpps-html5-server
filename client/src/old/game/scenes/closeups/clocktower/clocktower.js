import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_CLOSEUP_CLOCK_TOWER } from '../../sceneNames.js';

export class ClockTowerScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_CLOCK_TOWER);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "clocktower",
			paths: ["assets/closeups/clocktower/clocktower.json"]
		});
	}

	createContent() {
		// clocktowerBlocker
		const clocktowerBlocker = this.add.zone(0, 0, 1520, 960);
		clocktowerBlocker.setOrigin(0, 0);

		// clocktowerArt
		const clocktowerArt = this.add.image(414, 157, "clocktower", "clocktower/art");
		clocktowerArt.setOrigin(0, 0);

		// clocktowerCloseButton
		const clocktowerCloseButton = this.add.image(1023, 180, "clocktower", "clocktower/close");
		clocktowerCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		clocktowerBlocker.setInteractive();
		clocktowerCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(clocktowerCloseButton, "clocktower/close");

		clocktowerCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_CLOCK_TOWER);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_CLOCK_TOWER);
	}
}
