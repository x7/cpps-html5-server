import { BaseScene } from '../../baseScene.js';
import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addButtonStates } from '../../buttonHelper.js';
import { turnCloseupPage } from '../closeupHelper.js';

export class MancalaHelpScene extends BaseScene {
	constructor(sceneKey) {
		super(sceneKey);
		this.sceneKey = sceneKey;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "mancalahelp",
			paths: ["/shared/assets/closeups/mancalahelp/mancalahelp.json"]
		});
	}

	createContent() {
		// mancalahelpBlocker
		const mancalahelpBlocker = this.add.zone(0, 0, 1520, 960);
		mancalahelpBlocker.setOrigin(0, 0);

		// mancalahelpPage
		const mancalahelpPage = this.add.image(190, 146, "mancalahelp", "mancalahelp/page1");
		mancalahelpPage.setOrigin(0, 0);

		// mancalahelpNextButton
		const mancalahelpNextButton = this.add.image(1241, 718, "mancalahelp", "mancalahelp/next");
		mancalahelpNextButton.setOrigin(0, 0);

		// mancalahelpPrevButton
		const mancalahelpPrevButton = this.add.image(1181, 718, "mancalahelp", "mancalahelp/prev");
		mancalahelpPrevButton.setOrigin(0, 0);

		// mancalahelpCloseButton
		const mancalahelpCloseButton = this.add.image(1239, 175, "mancalahelp", "mancalahelp/close");
		mancalahelpCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		mancalahelpBlocker.setInteractive();
		mancalahelpNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mancalahelpPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mancalahelpCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(mancalahelpNextButton, "mancalahelp/next");

		mancalahelpNextButton.on("pointerup", () => {
			turnCloseupPage(mancalahelpPage, "mancalahelp/page", 1, 5);
		});

		addButtonStates(mancalahelpPrevButton, "mancalahelp/prev");

		mancalahelpPrevButton.on("pointerup", () => {
			turnCloseupPage(mancalahelpPage, "mancalahelp/page", -1, 5);
		});

		addButtonStates(mancalahelpCloseButton, "mancalahelp/close");

		mancalahelpCloseButton.on("pointerup", () => {
			this.sceneManager.stop(this.sceneKey);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(this.sceneKey);
	}
}
