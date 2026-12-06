import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_ROCKHOPPER_NOTE } from "../../sceneNames";

export class RockhopperNoteScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "rockhoppernote",
			paths: ["assets/closeups/rockhoppernote/rockhoppernote.json"]
		});
	}

	createContent() {
		// rockhoppernoteBlocker
		const rockhoppernoteBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		rockhoppernoteBlocker.setOrigin(0, 0);

		// rockhoppernoteNote
		const rockhoppernoteNote = this.add.image(415, 42, "rockhoppernote", "rockhoppernote/note");
		rockhoppernoteNote.setOrigin(0, 0);

		// rockhoppernoteCloseButton
		const rockhoppernoteCloseButton = this.add.image(1019, 49, "rockhoppernote", "rockhoppernote/close");
		rockhoppernoteCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		rockhoppernoteBlocker.setInteractive();
		rockhoppernoteCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		rockhoppernoteCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
	}
}
