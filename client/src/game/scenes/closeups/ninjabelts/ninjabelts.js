import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_CLOSEUP_NINJA_BELTS } from "../../sceneNames";

export class NinjaBeltsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_NINJA_BELTS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "ninjabelts",
			paths: ["assets/closeups/ninjabelts/ninjabelts-pack.json"]
		});
	}

	createContent() {
		// ninjabelts_blocker
		const ninjabelts_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		ninjabelts_blocker.setOrigin(0, 0);

		// ninjabelts_legend
		const ninjabelts_legend = this.add.image(494, 35, "ninjabelts", "ninjabelts/legend");
		ninjabelts_legend.setOrigin(0, 0);

		// ninjabelts_close_button
		const ninjabelts_close_button = this.add.image(945, 48, "ninjabelts", "ninjabelts/close");
		ninjabelts_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		ninjabelts_blocker.setInteractive();
		ninjabelts_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(ninjabelts_close_button, "ninjabelts/close");

		ninjabelts_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_NINJA_BELTS);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_NINJA_BELTS);
	}
}
