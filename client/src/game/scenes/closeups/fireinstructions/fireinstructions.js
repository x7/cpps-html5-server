import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_CLOSEUP_FIRE_INSTRUCTIONS } from "../../sceneNames";

export class FireInstructionsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "fireinstructions",
			paths: ["assets/closeups/fireinstructions/fireinstructions-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// fireinstructions_blocker
		const fireinstructions_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		fireinstructions_blocker.setOrigin(0, 0);

		// fireinstructions_paper
		const fireinstructions_paper = this.add.image(495, 43, "fireinstructions", "fireinstructions/paper");
		fireinstructions_paper.setOrigin(0, 0);

		// fireinstructions_title
		const fireinstructions_title = this.add.text(752, 112, "HOW TO PLAY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "40px",
			color: "#1a1a1a"
		});
		fireinstructions_title.setOrigin(0.5, 0.5);

		// fireinstructions_line_1
		const fireinstructions_line_1 = this.add.text(752, 215, "Click the spinner, then pick a space on the board to move to.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructions_line_1.setOrigin(0.5, 0.5);

		// fireinstructions_line_2
		const fireinstructions_line_2 = this.add.text(752, 345, "The space you land on picks the element for the battle.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructions_line_2.setOrigin(0.5, 0.5);

		// fireinstructions_line_3
		const fireinstructions_line_3 = this.add.text(752, 490, "Play a card of that element. The highest number wins and everyone else loses energy.", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructions_line_3.setOrigin(0.5, 0.5);

		// fireinstructions_line_4
		const fireinstructions_line_4 = this.add.text(752, 620, "The last ninja with energy left wins!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "24px",
			color: "#1a1a1a",
			align: "center",
			wordWrap: { width: 320 },
		});
		fireinstructions_line_4.setOrigin(0.5, 0.5);

		// fireinstructions_close_button
		const fireinstructions_close_button = this.add.image(945, 56, "fireinstructions", "fireinstructions/close");
		fireinstructions_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		fireinstructions_blocker.setInteractive();
		fireinstructions_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(fireinstructions_close_button, "fireinstructions/close");

		fireinstructions_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
	}
}
