import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_TREASURE_HUNT_HELP } from "../../sceneNames";

export class TreasureHuntHelpScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
	}

	init(data = {}) {
		super.init(data);
		this.page = 1;
		this.totalPages = 5;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "treasurehunthelp",
			paths: ["assets/closeups/treasurehunthelp/treasurehunthelp-pack.json"]
		});
	}

	createContent() {
		// treasurehunthelp_blocker
		const treasurehunthelp_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		treasurehunthelp_blocker.setOrigin(0, 0);

		// treasurehunthelp_page
		const treasurehunthelp_page = this.add.image(190, 146, "treasurehunthelp", "treasurehunthelp/page1");
		treasurehunthelp_page.setOrigin(0, 0);

		// treasurehunthelp_prev_button
		const treasurehunthelp_prev_button = this.add.image(1181, 718, "treasurehunthelp", "treasurehunthelp/prev");
		treasurehunthelp_prev_button.setOrigin(0, 0);

		// treasurehunthelp_next_button
		const treasurehunthelp_next_button = this.add.image(1241, 718, "treasurehunthelp", "treasurehunthelp/next");
		treasurehunthelp_next_button.setOrigin(0, 0);

		// treasurehunthelp_close_button
		const treasurehunthelp_close_button = this.add.image(1241, 173, "treasurehunthelp", "treasurehunthelp/close");
		treasurehunthelp_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		treasurehunthelp_blocker.setInteractive();
		treasurehunthelp_prev_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		treasurehunthelp_next_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		treasurehunthelp_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		treasurehunthelp_prev_button.on("pointerup", () => {
			this.page = Math.max(this.page - 1, 1);
			treasurehunthelp_page.setFrame("treasurehunthelp/page" + this.page);
		});

		treasurehunthelp_next_button.on("pointerup", () => {
			this.page = Math.min(this.page + 1, this.totalPages);
			treasurehunthelp_page.setFrame("treasurehunthelp/page" + this.page);
		});

		treasurehunthelp_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
	}
}
