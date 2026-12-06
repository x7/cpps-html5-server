import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_FIRE_INSTRUCTIONS } from "../../sceneNames";

export class FireInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "fireinstructions",
			paths: ["assets/closeups/fireinstructions/fireinstructions.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// fireinstructionsBlocker
		const fireinstructionsBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		fireinstructionsBlocker.setOrigin(0, 0);

		// fireinstructionsPaper
		const fireinstructionsPaper = this.add.image(495, 43, "fireinstructions", "fireinstructions/paper");
		fireinstructionsPaper.setOrigin(0, 0);

		// fireinstructionsTitle
		const fireinstructionsTitle = this.add.text(752, 112, "HOW TO PLAY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "40px",
			color: "#1a1a1a"
		});
		fireinstructionsTitle.setOrigin(0.5, 0.5);

		// fireinstructionsLine1
		const fireinstructionsLine1 = this.add.text(752, 215, "Click the spinner, then pick a space on the board to move to.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructionsLine1.setOrigin(0.5, 0.5);

		// fireinstructionsLine2
		const fireinstructionsLine2 = this.add.text(752, 345, "The space you land on picks the element for the battle.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructionsLine2.setOrigin(0.5, 0.5);

		// fireinstructionsLine3
		const fireinstructionsLine3 = this.add.text(752, 490, "Play a card of that element. The highest number wins and everyone else loses energy.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructionsLine3.setOrigin(0.5, 0.5);

		// fireinstructionsLine4
		const fireinstructionsLine4 = this.add.text(752, 620, "The last ninja with energy left wins!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructionsLine4.setOrigin(0.5, 0.5);

		// fireinstructionsCloseButton
		const fireinstructionsCloseButton = this.add.image(945, 56, "fireinstructions", "fireinstructions/close");
		fireinstructionsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		fireinstructionsBlocker.setInteractive();
		fireinstructionsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(fireinstructionsCloseButton, "fireinstructions/close");

		fireinstructionsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
	}
}
