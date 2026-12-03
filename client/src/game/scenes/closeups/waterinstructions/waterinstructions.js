import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_CLOSEUP_WATER_INSTRUCTIONS } from "../../sceneNames";

export class WaterInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "waterinstructions",
			paths: ["assets/closeups/waterinstructions/waterinstructions-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// waterinstructions_blocker
		const waterinstructions_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		waterinstructions_blocker.setOrigin(0, 0);

		// waterinstructions_paper
		const waterinstructions_paper = this.add.image(495, 43, "waterinstructions", "waterinstructions/paper");
		waterinstructions_paper.setOrigin(0, 0);

		// waterinstructions_title
		const waterinstructions_title = this.add.text(752, 112, "HOW TO PLAY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "40px",
			color: "#1a1a1a"
		});
		waterinstructions_title.setOrigin(0.5, 0.5);

		// waterinstructions_line_1
		const waterinstructions_line_1 = this.add.text(752, 215, "Pick a card from your hand, then click a stone next to you to clear it.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructions_line_1.setOrigin(0.5, 0.5);

		// waterinstructions_line_2
		const waterinstructions_line_2 = this.add.text(752, 345, "Elements work like Card-Jitsu: Fire beats Snow, Snow beats Water and Water beats Fire.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructions_line_2.setOrigin(0.5, 0.5);

		// waterinstructions_line_3
		const waterinstructions_line_3 = this.add.text(752, 490, "Clear a path and jump from stone to stone before the waterfall catches you.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructions_line_3.setOrigin(0.5, 0.5);

		// waterinstructions_line_4
		const waterinstructions_line_4 = this.add.text(752, 620, "The first ninja to reach the gong wins!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		waterinstructions_line_4.setOrigin(0.5, 0.5);

		// waterinstructions_close_button
		const waterinstructions_close_button = this.add.image(945, 56, "waterinstructions", "waterinstructions/close");
		waterinstructions_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		waterinstructions_blocker.setInteractive();
		waterinstructions_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(waterinstructions_close_button, "waterinstructions/close");

		waterinstructions_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
	}
}
