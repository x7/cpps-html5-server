import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_UNDERWATER_NOTE } from "../../sceneNames";

export class UnderwaterNoteScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_UNDERWATER_NOTE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "underwaternote",
			paths: ["assets/closeups/underwaternote/underwaternote.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// underwaternoteBlocker
		const underwaternoteBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		underwaternoteBlocker.setOrigin(0, 0);

		// underwaternoteNote
		const underwaternoteNote = this.add.image(396, 58, "underwaternote", "underwaternote/note");
		underwaternoteNote.setOrigin(0, 0);

		// underwaternoteLine1
		const underwaternoteLine1 = this.add.text(785, 139.5, "TO FIND THE KEY", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine1.setOrigin(0.5, 0.5);

		// underwaternoteLine2
		const underwaternoteLine2 = this.add.text(785, 186.5, "TO THIS DOOR", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine2.setOrigin(0.5, 0.5);

		// underwaternoteLine3
		const underwaternoteLine3 = this.add.text(785, 475, "GO SEARCH FOR", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine3.setOrigin(0.5, 0.5);

		// underwaternoteLine4
		const underwaternoteLine4 = this.add.text(785, 524.5, "THE BLACK PUFFLES", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine4.setOrigin(0.5, 0.5);

		// underwaternoteLine5
		const underwaternoteLine5 = this.add.text(785, 574, "IN PUFFLE RESCUE", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine5.setOrigin(0.5, 0.5);

		// underwaternoteLine6
		const underwaternoteLine6 = this.add.text(785, 649, "AND FOLLOW THE SHADOW...", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine6.setOrigin(0.5, 0.5);

		// underwaternoteLine7
		const underwaternoteLine7 = this.add.text(785, 728.5, "BUT BEWARE OF", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "36px",
			color: "#333333"
		});
		underwaternoteLine7.setOrigin(0.5, 0.5);

		// underwaternoteCloseButton
		const underwaternoteCloseButton = this.add.image(1094, 93, "underwaternote", "underwaternote/close");
		underwaternoteCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		underwaternoteBlocker.setInteractive();
		underwaternoteCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		underwaternoteCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_UNDERWATER_NOTE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_UNDERWATER_NOTE);
	}
}
