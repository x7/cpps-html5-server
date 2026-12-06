import { BaseScene } from "../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { SCENE_BAN_PROMPT } from "../sceneNames.js";
import { clickBanPromptButton, fitTextToWidth, getBanPrompt, getBanText } from "./banPromptHelper.js";

export class BanPromptScene extends BaseScene {
	constructor() {
		super(SCENE_BAN_PROMPT);
	}

	init(data = {}) {
		super.init(data);
		this.prompt = getBanPrompt(data.type);
		this.hours = data.hours;
		this.onClose = data.onClose;
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "banning",
			paths: ["assets/banning/banning.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// banPromptCover
		const banPromptCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.25);
		banPromptCover.setOrigin(0, 0);

		// banPromptPanel
		const banPromptPanel = this.add.image(403, 96, "banning", "banning/panel");
		banPromptPanel.setOrigin(0, 0);

		// banPromptIcon
		const banPromptIcon = this.add.image(651, 168, "banning", `banning/${this.prompt.icon}`);
		banPromptIcon.setOrigin(0, 0);

		// banPromptTitle
		const banPromptTitle = this.add.text(758, 387, this.prompt.title, { fontFamily: "cpBurbankSmallBold", fontSize: "32px", color: "#ffffff", align: "center" });
		banPromptTitle.setOrigin(0.5, 0);
		fitTextToWidth(banPromptTitle, 562);

		// banPromptText
		const banPromptText = this.add.text(759, 475, getBanText(this.prompt, this.hours), { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center", wordWrap: { width: 562 } });
		banPromptText.setOrigin(0.5, 0);

		// banPromptButton
		const banPromptButton = this.add.image(623, 633, "banning", "banning/button");
		banPromptButton.setOrigin(0, 0);

		// banPromptButtonText
		const banPromptButtonText = this.add.text(761, 688, this.prompt.button, { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#ffffff" });
		banPromptButtonText.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		banPromptCover.setInteractive();
		banPromptButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		banPromptButton.on("pointerover", () => {
			banPromptButton.setFrame("banning/buttonHover");
		});

		banPromptButton.on("pointerout", () => {
			banPromptButton.setFrame("banning/button");
		});

		banPromptButton.on("pointerdown", () => {
			banPromptButton.setFrame("banning/buttonDown");
		});

		banPromptButton.on("pointerup", () => {
			clickBanPromptButton(this);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_BAN_PROMPT);
	}
}
