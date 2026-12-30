import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_RAINBOW_ADOPTION } from "../../sceneNames";
import { adoptQuestPuffle } from "../../catalogs/adopt/questAdoption.js";
import { createRainbowAdoption } from "./rainbowadoptionHelper";

export class RainbowAdoptionScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_RAINBOW_ADOPTION);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "rainbowadoption",
			paths: ["assets/closeups/rainbowadoption/rainbowadoption.json"]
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
		// rainbowadoptionBackground
		const rainbowadoptionBackground = this.add.image(0, 0, "rainbowadoption", "rainbowadoption/background");
		rainbowadoptionBackground.setOrigin(0, 0);

		// rainbowadoptionAdoptButton
		const rainbowadoptionAdoptButton = this.add.image(0, 0, "rainbowadoption", "rainbowadoption/adopt");
		rainbowadoptionAdoptButton.setOrigin(0, 0);

		// rainbowadoptionCloseButton
		const rainbowadoptionCloseButton = this.add.image(0, 0, "rainbowadoption", "rainbowadoption/close");
		rainbowadoptionCloseButton.setOrigin(0, 0);

		createRainbowAdoption(this, rainbowadoptionAdoptButton);

		// Setting all interactives sprites starts here
		rainbowadoptionBackground.setInteractive();
		rainbowadoptionAdoptButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		rainbowadoptionCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(rainbowadoptionAdoptButton, "rainbowadoption/adopt");

		rainbowadoptionAdoptButton.on("pointerup", () => {
			adoptQuestPuffle(this);
		});

		rainbowadoptionCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_ADOPTION);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_RAINBOW_ADOPTION);
	}
}
