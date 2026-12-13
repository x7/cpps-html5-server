import { BaseScene } from "../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { removeError } from "./errorHelper.js";
import { SCENE_ERROR } from "../sceneNames.js";

export class ErrorScene extends BaseScene {
	constructor() {
		super(SCENE_ERROR);
	}

	init(data = {}) {
		super.init(data);
		this.errorMessage = data.message;
		this.buttonText = data.button ?? "Okay";
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "error",
			paths: ["assets/error/error.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// errorCover
		const errorCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		errorCover.setOrigin(0, 0);

		// errorGui
		const errorGui = this.add.nineslice(404, 278, "error", "app/error", 712, 402, 42, 42, 40, 39);
		errorGui.setOrigin(0, 0);

		// errorOkayButton
		const errorOkayButton = this.add.image(595.3, 517.7, "error", "app/button");
		errorOkayButton.setOrigin(0, 0);

		// errorOkayButtonText
		const errorOkayButtonText = this.add.text(756.8, 572.7, this.buttonText, { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
		errorOkayButtonText.setOrigin(0.5, 0.5);

		// create button text
		const buttonText = this.add.text(760, 425, this.errorMessage, { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center", wordWrap: { width: 628 } });
		buttonText.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		errorCover.setInteractive();
		errorOkayButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		errorOkayButton.on("pointerover", () => {
			errorOkayButton.setFrame("app/buttonHover");
		});

		errorOkayButton.on("pointerout", () => {
			errorOkayButton.setFrame("app/button");
		});

		errorOkayButton.on("pointerdown", () => {
			errorOkayButton.setFrame("app/buttonDown");
		});

		errorOkayButton.on("pointerup", () => {
			this.time.delayedCall(0, removeError);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_ERROR);
	}
}