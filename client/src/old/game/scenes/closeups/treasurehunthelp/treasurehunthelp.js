import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { turnCloseupPage } from '../../../../../shared/game/scenes/closeups/closeupHelper.js';
import { SCENE_CLOSEUP_TREASURE_HUNT_HELP } from '../../sceneNames.js';

export class TreasureHuntHelpScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "treasurehunthelp",
			paths: ["assets/closeups/treasurehunthelp/treasurehunthelp.json"]
		});
	}

	createContent() {
		// treasurehunthelpBlocker
		const treasurehunthelpBlocker = this.add.zone(0, 0, 1520, 960);
		treasurehunthelpBlocker.setOrigin(0, 0);

		// treasurehunthelpPage
		const treasurehunthelpPage = this.add.image(190, 146, "treasurehunthelp", "treasurehunthelp/page1");
		treasurehunthelpPage.setOrigin(0, 0);

		// treasurehunthelpCloseButton
		const treasurehunthelpCloseButton = this.add.image(1241, 173, "treasurehunthelp", "treasurehunthelp/close");
		treasurehunthelpCloseButton.setOrigin(0, 0);

		// treasurehunthelpNextButton
		const treasurehunthelpNextButton = this.add.image(1241, 718, "treasurehunthelp", "treasurehunthelp/next");
		treasurehunthelpNextButton.setOrigin(0, 0);

		// treasurehunthelpPrevButton
		const treasurehunthelpPrevButton = this.add.image(1181, 718, "treasurehunthelp", "treasurehunthelp/prev");
		treasurehunthelpPrevButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		treasurehunthelpBlocker.setInteractive();
		treasurehunthelpCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		treasurehunthelpNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		treasurehunthelpPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(treasurehunthelpCloseButton, "treasurehunthelp/close");

		treasurehunthelpCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
		});

		addButtonStates(treasurehunthelpNextButton, "treasurehunthelp/next");

		treasurehunthelpNextButton.on("pointerup", () => {
			turnCloseupPage(treasurehunthelpPage, "treasurehunthelp/page", 1, 5);
		});

		addButtonStates(treasurehunthelpPrevButton, "treasurehunthelp/prev");

		treasurehunthelpPrevButton.on("pointerup", () => {
			turnCloseupPage(treasurehunthelpPage, "treasurehunthelp/page", -1, 5);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
	}
}
