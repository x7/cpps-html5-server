import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";

export class FireLegendScene extends BaseScene {
	constructor(sceneKey) {
		super(sceneKey);
		this.sceneKey = sceneKey;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "firelegend",
			paths: ["/shared/assets/closeups/firelegend/firelegend.json"]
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
			this.sceneManager.stop(this.sceneKey);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(this.sceneKey);
	}
}
