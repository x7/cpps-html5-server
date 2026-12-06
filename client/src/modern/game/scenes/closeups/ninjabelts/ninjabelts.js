import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_NINJA_BELTS } from "../../sceneNames";

export class NinjaBeltsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_NINJA_BELTS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "ninjabelts",
			paths: ["assets/closeups/ninjabelts/ninjabelts.json"]
		});
	}

	createContent() {
		// ninjabeltsBlocker
		const ninjabeltsBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		ninjabeltsBlocker.setOrigin(0, 0);

		// ninjabeltsLegend
		const ninjabeltsLegend = this.add.image(494, 35, "ninjabelts", "ninjabelts/legend");
		ninjabeltsLegend.setOrigin(0, 0);

		// ninjabeltsCloseButton
		const ninjabeltsCloseButton = this.add.image(945, 48, "ninjabelts", "ninjabelts/close");
		ninjabeltsCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		ninjabeltsBlocker.setInteractive();
		ninjabeltsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(ninjabeltsCloseButton, "ninjabelts/close");

		ninjabeltsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_NINJA_BELTS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_NINJA_BELTS);
	}
}
