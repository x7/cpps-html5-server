import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_CLOSEUP_WATER_LEGEND } from "../../sceneNames";

export class WaterLegendScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WATER_LEGEND);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "waterlegend",
			paths: ["assets/closeups/waterlegend/waterlegend-pack.json"]
		});
	}

	createContent() {
		// waterlegend_blocker
		const waterlegend_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		waterlegend_blocker.setOrigin(0, 0);

		// waterlegend_legend
		const waterlegend_legend = this.add.image(495, 43, "waterlegend", "waterlegend/legend");
		waterlegend_legend.setOrigin(0, 0);

		// waterlegend_close_button
		const waterlegend_close_button = this.add.image(945, 56, "waterlegend", "waterlegend/close");
		waterlegend_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		waterlegend_blocker.setInteractive();
		waterlegend_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(waterlegend_close_button, "waterlegend/close");

		waterlegend_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WATER_LEGEND);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WATER_LEGEND);
	}
}
