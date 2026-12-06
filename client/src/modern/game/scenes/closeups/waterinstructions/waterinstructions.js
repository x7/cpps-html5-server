import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_WATER_INSTRUCTIONS } from "../../sceneNames";

export class WaterInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "waterinstructions",
			paths: ["assets/closeups/waterinstructions/waterinstructions.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// waterinstructionsBlocker
		const waterinstructionsBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		waterinstructionsBlocker.setOrigin(0, 0);

		// waterinstructionsPaper
		const waterinstructionsPaper = this.add.image(495, 43, "waterinstructions", "waterinstructions/paper");
		waterinstructionsPaper.setOrigin(0, 0);

		// waterinstructionsTitle
		const waterinstructionsTitle = this.add.text(752, 112, "HOW TO PLAY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "40px",
			color: "#1a1a1a"
		});
		waterinstructionsTitle.setOrigin(0.5, 0.5);

		// waterinstructionsLine1
		const waterinstructionsLine1 = this.add.text(752, 215, "Pick a card from your hand, then click a stone next to you to clear it.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructionsLine1.setOrigin(0.5, 0.5);

		// waterinstructionsLine2
		const waterinstructionsLine2 = this.add.text(752, 345, "Elements work like Card-Jitsu: Fire beats Snow, Snow beats Water and Water beats Fire.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructionsLine2.setOrigin(0.5, 0.5);

		// waterinstructionsLine3
		const waterinstructionsLine3 = this.add.text(752, 490, "Clear a path and jump from stone to stone before the waterfall catches you.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructionsLine3.setOrigin(0.5, 0.5);

		// waterinstructionsLine4
		const waterinstructionsLine4 = this.add.text(752, 620, "The first ninja to reach the gong wins!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructionsLine4.setOrigin(0.5, 0.5);

		// waterinstructionsCloseButton
		const waterinstructionsCloseButton = this.add.image(945, 56, "waterinstructions", "waterinstructions/close");
		waterinstructionsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		waterinstructionsBlocker.setInteractive();
		waterinstructionsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(waterinstructionsCloseButton, "waterinstructions/close");

		waterinstructionsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
	}
}
