import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_WATER_LEGEND } from "../../sceneNames";

export class WaterLegendScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WATER_LEGEND);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "waterlegend",
			paths: ["assets/closeups/waterlegend/waterlegend.json"]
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
			this.sceneManager.stop(SCENE_CLOSEUP_WATER_LEGEND);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WATER_LEGEND);
	}
}
