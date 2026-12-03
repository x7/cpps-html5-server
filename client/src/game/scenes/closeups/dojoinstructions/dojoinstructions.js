import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_CLOSEUP_DOJO_INSTRUCTIONS } from "../../sceneNames";

export class DojoInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "dojoinstructions",
			paths: ["assets/closeups/dojoinstructions/dojoinstructions-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// dojoinstructions_blocker
		const dojoinstructions_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		dojoinstructions_blocker.setOrigin(0, 0);

		// dojoinstructions_paper
		const dojoinstructions_paper = this.add.image(494, 35, "dojoinstructions", "dojoinstructions/paper");
		dojoinstructions_paper.setOrigin(0, 0);

		// dojoinstructions_title
		const dojoinstructions_title = this.add.text(752, 104, "HOW TO PLAY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "40px",
			color: "#1a1a1a"
		});
		dojoinstructions_title.setOrigin(0.5, 0.5);

		// dojoinstructions_line_1
		const dojoinstructions_line_1 = this.add.text(752, 207, "Pick a card from your hand to battle your opponent.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructions_line_1.setOrigin(0.5, 0.5);

		// dojoinstructions_line_2
		const dojoinstructions_line_2 = this.add.text(752, 337, "Fire beats Snow, Snow beats Water and Water beats Fire. If both cards are the same element, the higher number wins.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructions_line_2.setOrigin(0.5, 0.5);

		// dojoinstructions_line_3
		const dojoinstructions_line_3 = this.add.text(752, 482, "Every round you win goes into your win pile.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructions_line_3.setOrigin(0.5, 0.5);

		// dojoinstructions_line_4
		const dojoinstructions_line_4 = this.add.text(752, 612, "Win three rounds with the same element, or one of each element, all in different colours!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		dojoinstructions_line_4.setOrigin(0.5, 0.5);

		// dojoinstructions_close_button
		const dojoinstructions_close_button = this.add.image(945, 48, "dojoinstructions", "dojoinstructions/close");
		dojoinstructions_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		dojoinstructions_blocker.setInteractive();
		dojoinstructions_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(dojoinstructions_close_button, "dojoinstructions/close");

		dojoinstructions_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
	}
}
