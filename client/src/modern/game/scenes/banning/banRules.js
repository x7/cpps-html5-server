import { BaseScene } from "../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { SCENE_BAN_RULES } from "../sceneNames.js";
import { closeBanRules, createRuleTexts, getRules } from "./banPromptHelper.js";

export class BanRulesScene extends BaseScene {
	constructor() {
		super(SCENE_BAN_RULES);
	}

	init(data = {}) {
		super.init(data);
		this.onClose = data.onClose;
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "banning",
			paths: ["assets/banning/banning.json"]
		});
	}

	createContent() {
		const rules = getRules();

		// banRulesCover
		const banRulesCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.25);
		banRulesCover.setOrigin(0, 0);

		// banRulesPanel
		const banRulesPanel = this.add.image(403, 66, "banning", "banning/rulesPanel");
		banRulesPanel.setOrigin(0, 0);

		// banRulesTitle
		const banRulesTitle = this.add.text(760, 101, rules.title, { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
		banRulesTitle.setOrigin(0.5, 0);
		banRulesTitle.setShadow(3, 3, "#d04d00", 5);

		createRuleTexts(this);

		// banRulesButton
		const banRulesButton = this.add.image(623, 686, "banning", "banning/button");
		banRulesButton.setOrigin(0, 0);

		// banRulesButtonText
		const banRulesButtonText = this.add.text(761, 741, rules.button, { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#ffffff" });
		banRulesButtonText.setOrigin(0.5, 0.5);

		// Setting all interactives sprites starts here
		banRulesCover.setInteractive();
		banRulesButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		banRulesButton.on("pointerover", () => {
			banRulesButton.setFrame("banning/buttonHover");
		});

		banRulesButton.on("pointerout", () => {
			banRulesButton.setFrame("banning/button");
		});

		banRulesButton.on("pointerdown", () => {
			banRulesButton.setFrame("banning/buttonDown");
		});

		banRulesButton.on("pointerup", () => {
			closeBanRules(this);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_BAN_RULES);
	}
}
