import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_ROCKHOPPER_NOTE } from "../../sceneNames";

export class RockhopperNoteScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "rockhoppernote",
			paths: ["assets/closeups/rockhoppernote/rockhoppernote-pack.json"]
		});
	}

	createContent() {
		// rockhoppernote_blocker
		const rockhoppernote_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		rockhoppernote_blocker.setOrigin(0, 0);

		// rockhoppernote_note
		const rockhoppernote_note = this.add.image(415, 42, "rockhoppernote", "rockhoppernote/note");
		rockhoppernote_note.setOrigin(0, 0);

		// rockhoppernote_close_button
		const rockhoppernote_close_button = this.add.image(1019, 49, "rockhoppernote", "rockhoppernote/close");
		rockhoppernote_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		rockhoppernote_blocker.setInteractive();
		rockhoppernote_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		rockhoppernote_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
	}
}
