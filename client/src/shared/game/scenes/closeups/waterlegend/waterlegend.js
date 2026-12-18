import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";

export class WaterLegendScene extends BaseScene {
	constructor(sceneKey) {
		super(sceneKey);
		this.sceneKey = sceneKey;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "waterlegend",
			paths: ["/shared/assets/closeups/waterlegend/waterlegend.json"]
		});
	}

	createContent() {
		// waterlegendBlocker
		const waterlegendBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		waterlegendBlocker.setOrigin(0, 0);

		// waterlegendLegend
		const waterlegendLegend = this.add.image(495, 43, "waterlegend", "waterlegend/legend");
		waterlegendLegend.setOrigin(0, 0);

		// waterlegendCloseButton
		const waterlegendCloseButton = this.add.image(945, 56, "waterlegend", "waterlegend/close");
		waterlegendCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		waterlegendBlocker.setInteractive();
		waterlegendCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(waterlegendCloseButton, "waterlegend/close");

		waterlegendCloseButton.on("pointerup", () => {
			this.sceneManager.stop(this.sceneKey);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(this.sceneKey);
	}
}
