import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_FIRE_LEGEND } from "../../sceneNames";

export class FireLegendScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_FIRE_LEGEND);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "firelegend",
			paths: ["assets/closeups/firelegend/firelegend.json"]
		});
	}

	createContent() {
		// firelegendBlocker
		const firelegendBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		firelegendBlocker.setOrigin(0, 0);

		// firelegendLegend
		const firelegendLegend = this.add.image(495, 43, "firelegend", "firelegend/legend");
		firelegendLegend.setOrigin(0, 0);

		// firelegendCloseButton
		const firelegendCloseButton = this.add.image(945, 56, "firelegend", "firelegend/close");
		firelegendCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		firelegendBlocker.setInteractive();
		firelegendCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(firelegendCloseButton, "firelegend/close");

		firelegendCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_FIRE_LEGEND);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_FIRE_LEGEND);
	}
}
