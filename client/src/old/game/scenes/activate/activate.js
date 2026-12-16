import { BaseScene } from "../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper.js";
import { goToLogin, resendEmail } from "./activateHelper.js";
import { SCENE_ACTIVATE } from "../sceneNames.js";

export class ActivateScene extends BaseScene {
	constructor() {
		super(SCENE_ACTIVATE);
	}

	init(data) {
		super.init(data);

		this.username = data.username ?? "";
		this.password = data.password ?? "";
		this.email = data.email ?? "";
		this.submitting = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "create",
			paths: ["assets/create/create.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "activatePenguins",
			paths: ["assets/activate/penguins.webp"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "activateClose",
			paths: ["assets/activate/close.webp"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCFaceFrontBoldItalic",
			paths: ["assets/fonts/cpCCFaceFrontBoldItalic.ttf"]
		});
	}

	createContent() {
		// activateBackground
		const activateBackground = this.add.image(0, 0, "create", "create/background");
		activateBackground.setOrigin(0, 0);

		// activateTitleCover
		const activateTitleCover = this.add.rectangle(0, 0, 1520, 105, 0xffffff);
		activateTitleCover.setOrigin(0, 0);

		// activateTitle
		const activateTitle = this.add.text(80, 47, "Activate Your Account", { fontFamily: "cpBurbankSmallBold", fontSize: "44px", color: "#01539c" });
		activateTitle.setOrigin(0, 0.5);

		// activateHeading
		const activateHeading = this.add.text(760, 225, "LOST YOUR CODE?", { fontFamily: "cpCCFaceFrontBoldItalic", fontSize: "46px", color: "#ffffff", stroke: "#0056b9", strokeThickness: 10, padding: { x: 12, y: 8 } });
		activateHeading.setOrigin(0.5, 0.5);

		// activatePenguins
		const activatePenguins = this.add.image(140, 345, "activatePenguins");
		activatePenguins.setOrigin(0, 0);

		// activateSafety
		const activateSafety = this.add.image(1224, 150, "create", "create/safety");
		activateSafety.setOrigin(0, 0);

		// activateSafetyText
		const activateSafetyText = this.add.image(1223, 198, "create", "create/safetyText");
		activateSafetyText.setOrigin(0, 0);

		// activateNameLabel
		const activateNameLabel = this.add.text(760, 395, "Penguin Name:", { fontFamily: "Arial", fontSize: "32px", fontStyle: "bold", color: "#01539c" });
		activateNameLabel.setOrigin(0, 0);

		// activateNameBox
		const activateNameBox = this.add.rectangle(762, 442, 550, 66, 0xffffff);
		activateNameBox.setOrigin(0, 0);
		activateNameBox.setStrokeStyle(5, 0xffb933);

		// activateName
		const activateName = this.add.text(780, 475, this.username, { fontFamily: "Arial", fontSize: "28px", color: "#666666" });
		activateName.setOrigin(0, 0.5);

		// activateEmailLabel
		const activateEmailLabel = this.add.text(760, 545, "Parent Email Address:", { fontFamily: "Arial", fontSize: "32px", fontStyle: "bold", color: "#01539c" });
		activateEmailLabel.setOrigin(0, 0);

		// activateEmailBox
		const activateEmailBox = this.add.rectangle(762, 592, 550, 66, 0xffffff);
		activateEmailBox.setOrigin(0, 0);
		activateEmailBox.setStrokeStyle(5, 0xffb933);

		// activateContinue
		const activateContinue = this.add.image(914, 710, "create", "create/protectContinue");
		activateContinue.setOrigin(0, 0);

		// activateContinueText
		const activateContinueText = this.add.image(953, 729, "create", "create/protectContinueText");
		activateContinueText.setOrigin(0, 0);

		// activateBack
		const activateBack = this.add.text(1037, 825, "Back", { fontFamily: "Arial", fontSize: "28px", color: "#01539c" });
		activateBack.setOrigin(0.5, 0.5);

		// activateClose
		const activateClose = this.add.image(1394, 101, "activateClose");
		activateClose.setOrigin(0, 0);

		// Dom elements start here
		const activateEmailInput = this.add.dom(780, 595, "input", "width: 514px; height: 60px; line-height: 60px; padding: 0; border: none; outline: none; background: transparent; font-family: Arial, sans-serif; font-size: 28px; color: #666666; caret-color: #000000;");
		activateEmailInput.setOrigin(0, 0);
		activateEmailInput.node.type = "text";
		activateEmailInput.node.autocomplete = "off";
		activateEmailInput.node.spellcheck = false;
		activateEmailInput.node.maxLength = 254;
		activateEmailInput.node.value = this.email;
		// Dom elements end here

		// Setting global instances starts here
		this.emailInput = activateEmailInput;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		activateContinue.setInteractive({ pixelPerfect: true, useHandCursor: true });
		activateBack.setInteractive({ useHandCursor: true });
		activateClose.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(activateContinue, "create/protectContinue");

		activateContinue.on("pointerup", () => {
			resendEmail(this);
		});

		activateBack.on("pointerup", () => {
			goToLogin(this);
		});

		activateClose.on("pointerup", () => {
			goToLogin(this);
		});
		// All interactive events end here
	}
}
