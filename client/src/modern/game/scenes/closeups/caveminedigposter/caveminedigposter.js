import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER } from "../../sceneNames";

export class CaveMineDigPosterScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "caveminedigposter",
			paths: ["assets/closeups/caveminedigposter/caveminedigposter.json"]
		});
	}

	createContent() {
		const blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		blocker.setOrigin(0, 0);
		blocker.setInteractive();

		const poster = this.add.image(404, 27, "caveminedigposter", "caveminedigposter/poster");
		poster.setOrigin(0, 0);

		const closeBtn = this.add.image(1144, 73, "caveminedigposter", "caveminedigposter/close_up");
		closeBtn.setInteractive({ useHandCursor: true });

		closeBtn.on("pointerover", () => {
			closeBtn.setFrame("caveminedigposter/close_over");
		});

		closeBtn.on("pointerout", () => {
			closeBtn.setFrame("caveminedigposter/close_up");
		});

		closeBtn.on("pointerdown", () => {
			closeBtn.setFrame("caveminedigposter/close_down");
		});

		closeBtn.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
		});

		this.sceneManager.sendToTop(SCENE_CLOSEUP_CAVE_MINE_DIG_POSTER);
	}
}