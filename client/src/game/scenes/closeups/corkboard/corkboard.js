import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_CORKBOARD } from "../../sceneNames";

export class CorkboardScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_CORKBOARD);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "corkboard",
			paths: ["assets/closeups/corkboard/corkboard-pack.json"]
		});
	}

	createContent() {
		// corkboard_blocker
		const corkboard_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		corkboard_blocker.setOrigin(0, 0);

		// corkboard_board
		const corkboard_board = this.add.image(0, 0, "corkboard", "corkboard/board");
		corkboard_board.setOrigin(0, 0);

		// corkboard_close_button
		const corkboard_close_button = this.add.image(1455, 47, "corkboard", "corkboard/close");
		corkboard_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		corkboard_blocker.setInteractive();
		corkboard_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		corkboard_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_CORKBOARD);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_CORKBOARD);
	}
}
