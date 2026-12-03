import { BaseScene } from "../baseScene";
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { removeError } from "./errorHelper.js";
import { SCENE_ERROR } from "../sceneNames.js";

export class ErrorScene extends BaseScene {
	constructor() {
		super(SCENE_ERROR);
	}

	init(data = {}) {
		super.init(data);
		this.errorMessage = data.message;
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "error",
			paths: ["assets/error/error-pack.json"]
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

		// errorOkayButtonHover
		const errorOkayButtonHover = this.add.image(595.3, 517.7, "error", "app/buttonHover");
		errorOkayButtonHover.setOrigin(0, 0);
		errorOkayButtonHover.visible = false;

		// errorOkayButtonClicked
		const errorOkayButtonClicked = this.add.image(595.3, 517.7, "error", "app/buttonDown");
		errorOkayButtonClicked.setOrigin(0, 0);
		errorOkayButtonClicked.visible = false;

		// errorOkayButtonText
		const errorOkayButtonText = this.add.text(756.8, 572.7, "Okay", { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
		errorOkayButtonText.setOrigin(0.5, 0.5);

		// create button text
		const buttonText = this.add.text(760, 425, this.errorMessage, { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center", wordWrap: { width: 628 } });
		buttonText.setOrigin(0.5, 0.5);

		// interactives
		errorOkayButton.setInteractive({ useHandCursor: true });
		errorOkayButtonHover.setInteractive({ useHandCursor: true });
		errorOkayButtonClicked.setInteractive({ useHandCursor: true });

		errorOkayButton.on("pointerover", () => {
			errorOkayButton.visible = false;
			errorOkayButtonHover.visible = true;
		});

		errorOkayButtonHover.on("pointerout", () => {
			errorOkayButton.visible = true;
			errorOkayButtonHover.visible = false;
		});

		errorOkayButtonHover.on("pointerdown", () => {
			errorOkayButtonHover.visible = false;
			errorOkayButtonClicked.visible = true;
		});

		errorOkayButtonClicked.on("pointerup", () => {
			removeError();
		});

		errorOkayButtonClicked.on("pointerout", () => {
			errorOkayButton.visible = true;
			errorOkayButtonClicked.visible = false;
		});

		this.sceneManager.sendToTop(SCENE_ERROR);
	}
}