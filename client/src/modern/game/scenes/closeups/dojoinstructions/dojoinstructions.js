import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_DOJO_INSTRUCTIONS } from "../../sceneNames";

export class DojoInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojoinstructions",
			paths: ["assets/closeups/dojoinstructions/dojoinstructions.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// dojoinstructionsBlocker
		const dojoinstructionsBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		dojoinstructionsBlocker.setOrigin(0, 0);

		// dojoinstructionsPaper
		const dojoinstructionsPaper = this.add.image(494, 35, "dojoinstructions", "dojoinstructions/paper");
		dojoinstructionsPaper.setOrigin(0, 0);

		// dojoinstructionsTitle
		const dojoinstructionsTitle = this.add.text(752, 104, "HOW TO PLAY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "40px",
			color: "#1a1a1a"
		});
		dojoinstructionsTitle.setOrigin(0.5, 0.5);

		// dojoinstructionsLine1
		const dojoinstructionsLine1 = this.add.text(752, 207, "Pick a card from your hand to battle your opponent.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructionsLine1.setOrigin(0.5, 0.5);

		// dojoinstructionsLine2
		const dojoinstructionsLine2 = this.add.text(752, 337, "Fire beats Snow, Snow beats Water and Water beats Fire. If both cards are the same element, the higher number wins.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructionsLine2.setOrigin(0.5, 0.5);

		// dojoinstructionsLine3
		const dojoinstructionsLine3 = this.add.text(752, 482, "Every round you win goes into your win pile.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructionsLine3.setOrigin(0.5, 0.5);

		// dojoinstructionsLine4
		const dojoinstructionsLine4 = this.add.text(752, 612, "Win three rounds with the same element, or one of each element, all in different colours!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructionsLine4.setOrigin(0.5, 0.5);

		// dojoinstructionsCloseButton
		const dojoinstructionsCloseButton = this.add.image(945, 48, "dojoinstructions", "dojoinstructions/close");
		dojoinstructionsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		dojoinstructionsBlocker.setInteractive();
		dojoinstructionsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(dojoinstructionsCloseButton, "dojoinstructions/close");

		dojoinstructionsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
	}
}
