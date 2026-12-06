import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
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
			type: ASSET_TYPES.MULTIATLAS,
			name: "treasurehunthelp",
			paths: ["assets/closeups/treasurehunthelp/treasurehunthelp.json"]
		});
	}

	createContent() {
		// treasurehunthelpBlocker
		const treasurehunthelpBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		treasurehunthelpBlocker.setOrigin(0, 0);

		// treasurehunthelpPage
		const treasurehunthelpPage = this.add.image(190, 146, "treasurehunthelp", "treasurehunthelp/page1");
		treasurehunthelpPage.setOrigin(0, 0);

		// treasurehunthelpPrevButton
		const treasurehunthelpPrevButton = this.add.image(1181, 718, "treasurehunthelp", "treasurehunthelp/prev");
		treasurehunthelpPrevButton.setOrigin(0, 0);

		// treasurehunthelpNextButton
		const treasurehunthelpNextButton = this.add.image(1241, 718, "treasurehunthelp", "treasurehunthelp/next");
		treasurehunthelpNextButton.setOrigin(0, 0);

		// treasurehunthelpCloseButton
		const treasurehunthelpCloseButton = this.add.image(1241, 173, "treasurehunthelp", "treasurehunthelp/close");
		treasurehunthelpCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		treasurehunthelpBlocker.setInteractive();
		treasurehunthelpPrevButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		treasurehunthelpNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		treasurehunthelpCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		treasurehunthelpPrevButton.on("pointerup", () => {
			this.page = Math.max(this.page - 1, 1);
			treasurehunthelpPage.setFrame("treasurehunthelp/page" + this.page);
		});

		treasurehunthelpNextButton.on("pointerup", () => {
			this.page = Math.min(this.page + 1, this.totalPages);
			treasurehunthelpPage.setFrame("treasurehunthelp/page" + this.page);
		});

		treasurehunthelpCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
	}
}
