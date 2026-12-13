import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { placeErrorMessage, removeError } from './errorHelper.js';
import { SCENE_ERROR } from '../sceneNames.js';

export class ErrorScene extends BaseScene {
	constructor() {
		super(SCENE_ERROR);
	}

	init(data = {}) {
		super.init(data);

		this.errorMessage = data.message;
		this.errorCode = data.code;
		this.buttonText = data.button ?? "Okay";
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "error",
			paths: ["assets/error/error.json"]
		});
	}

	createContent() {
		// errorCover
		const errorCover = this.add.image(0, 0, "error", "error/errorCover");
		errorCover.setOrigin(0, 0);
		errorCover.alpha = 0.4;

		// errorWindow
		const errorWindow = this.add.image(406, 280, "error", "error/errorWindow");
		errorWindow.setOrigin(0, 0);

		// errorMessage
		const errorMessage = this.add.text(760, 380, this.errorMessage, { fontFamily: "Arial", fontSize: "36px", color: "#000000", align: "center", lineSpacing: 4, wordWrap: { width: 628 } });
		errorMessage.setOrigin(0.5, 0);

		// errorButton
		const errorButton = this.add.image(601, 520, "error", "error/errorButton");
		errorButton.setOrigin(0, 0);

		// errorButtonText
		const errorButtonText = this.add.text(760, 549.5, this.buttonText, { fontFamily: "Arial", fontSize: "40px", color: "#ffffff", align: "center" });
		errorButtonText.setOrigin(0.5, 0);

		// errorCode
		const errorCode = this.add.text(1082, 624, this.errorCode, { fontFamily: "Arial", fontSize: "22px", color: "#983a02", align: "right" });
		errorCode.setOrigin(1, 0);

		placeErrorMessage(errorMessage);

		// Setting all interactives sprites starts here
		errorCover.setInteractive();
		errorButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(errorButton, "error/errorButton");

		errorButton.on("pointerup", () => {
			this.time.delayedCall(0, removeError);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_ERROR);
	}
}
