import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT } from "../../sceneNames";

export class RainbowCannonPromptScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "rainbowcannonprompt",
			paths: ["assets/closeups/rainbowcannonprompt/rainbowcannonprompt.json"]
		});
	}

	createContent() {
		// rainbowcannonpromptBlocker
		const rainbowcannonpromptBlocker = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.6);
		rainbowcannonpromptBlocker.setOrigin(0, 0);

		// rainbowcannonpromptWindow
		const rainbowcannonpromptWindow = this.add.image(0, 27, "rainbowcannonprompt", "rainbowcannonprompt/window");
		rainbowcannonpromptWindow.setOrigin(0, 0);

		// rainbowcannonpromptOkButton
		const rainbowcannonpromptOkButton = this.add.image(1188, 794, "rainbowcannonprompt", "rainbowcannonprompt/okButton");
		rainbowcannonpromptOkButton.setOrigin(0, 0);

		// rainbowcannonpromptCloseButton
		const rainbowcannonpromptCloseButton = this.add.image(1347, 107, "rainbowcannonprompt", "rainbowcannonprompt/closeButton");
		rainbowcannonpromptCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		rainbowcannonpromptBlocker.setInteractive();
		rainbowcannonpromptOkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowcannonpromptCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(rainbowcannonpromptOkButton, "rainbowcannonprompt/okButton");

		rainbowcannonpromptOkButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT);
		});

		rainbowcannonpromptCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT);
	}
}
