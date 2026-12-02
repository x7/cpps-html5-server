import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_UNDERWATER_NOTE } from "../../sceneNames";

export class UnderwaterNoteScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_UNDERWATER_NOTE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "underwaternote",
			paths: ["assets/closeups/underwaternote/underwaternote-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// underwaternote_blocker
		const underwaternote_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		underwaternote_blocker.setOrigin(0, 0);

		// underwaternote_note
		const underwaternote_note = this.add.image(396, 58, "underwaternote", "underwaternote/note");
		underwaternote_note.setOrigin(0, 0);

		// underwaternote_line_1
		const underwaternote_line_1 = this.add.text(785, 139.5, "TO FIND THE KEY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_1.setOrigin(0.5, 0.5);

		// underwaternote_line_2
		const underwaternote_line_2 = this.add.text(785, 186.5, "TO THIS DOOR", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_2.setOrigin(0.5, 0.5);

		// underwaternote_line_3
		const underwaternote_line_3 = this.add.text(785, 475, "GO SEARCH FOR", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_3.setOrigin(0.5, 0.5);

		// underwaternote_line_4
		const underwaternote_line_4 = this.add.text(785, 524.5, "THE BLACK PUFFLES", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_4.setOrigin(0.5, 0.5);

		// underwaternote_line_5
		const underwaternote_line_5 = this.add.text(785, 574, "IN PUFFLE RESCUE", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_5.setOrigin(0.5, 0.5);

		// underwaternote_line_6
		const underwaternote_line_6 = this.add.text(785, 649, "AND FOLLOW THE SHADOW...", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_6.setOrigin(0.5, 0.5);

		// underwaternote_line_7
		const underwaternote_line_7 = this.add.text(785, 728.5, "BUT BEWARE OF", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternote_line_7.setOrigin(0.5, 0.5);

		// underwaternote_close_button
		const underwaternote_close_button = this.add.image(1094, 93, "underwaternote", "underwaternote/close");
		underwaternote_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		underwaternote_blocker.setInteractive();
		underwaternote_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		underwaternote_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_UNDERWATER_NOTE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_UNDERWATER_NOTE);
	}
}
