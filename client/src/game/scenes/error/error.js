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
		// error_cover
		const error_cover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		error_cover.setOrigin(0, 0);

		// error_gui
		const error_gui = this.add.nineslice(404, 278, "error", "app/error", 712, 402, 42, 42, 40, 39);
		error_gui.setOrigin(0, 0);

		// error_okay_button
		const error_okay_button = this.add.image(595.3, 517.7, "error", "app/button");
		error_okay_button.setOrigin(0, 0);

		// error_okay_button_hover
		const error_okay_button_hover = this.add.image(595.3, 517.7, "error", "app/buttonHover");
		error_okay_button_hover.setOrigin(0, 0);
		error_okay_button_hover.visible = false;

		// error_okay_button_clicked
		const error_okay_button_clicked = this.add.image(595.3, 517.7, "error", "app/buttonDown");
		error_okay_button_clicked.setOrigin(0, 0);
		error_okay_button_clicked.visible = false;

		// error_okay_button_text
		const error_okay_button_text = this.add.text(756.8, 572.7, "Okay", { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
		error_okay_button_text.setOrigin(0.5, 0.5);

		// create button text
		const buttonText = this.add.text(760, 425, this.errorMessage, { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center", wordWrap: { width: 628 } });
		buttonText.setOrigin(0.5, 0.5);

		// interactives
		error_okay_button.setInteractive({ useHandCursor: true });
		error_okay_button_hover.setInteractive({ useHandCursor: true });
		error_okay_button_clicked.setInteractive({ useHandCursor: true });

		error_okay_button.on("pointerover", () => {
			error_okay_button.visible = false;
			error_okay_button_hover.visible = true;
		});

		error_okay_button_hover.on("pointerout", () => {
			error_okay_button.visible = true;
			error_okay_button_hover.visible = false;
		});

		error_okay_button_hover.on("pointerdown", () => {
			error_okay_button_hover.visible = false;
			error_okay_button_clicked.visible = true;
		});

		error_okay_button_clicked.on("pointerup", () => {
			removeError();
		});

		error_okay_button_clicked.on("pointerout", () => {
			error_okay_button.visible = true;
			error_okay_button_clicked.visible = false;
		});

		this.sceneManager.sendToTop(SCENE_ERROR);
	}
}