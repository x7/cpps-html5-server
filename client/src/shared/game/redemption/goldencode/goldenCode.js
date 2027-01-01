import { ASSET_TYPES } from "../../assets/assetTypes.js";
import { BaseScene } from "../../scenes/baseScene.js";
import { createPowerOutline, preloadCardPower } from "../../scenes/games/cardjitsu/ninjaCards.js";
import { PARTS_ATLAS, SHARED_ATLAS, TITLE_FONT } from "./goldenCodeData.js";
import { showReward } from "./goldenCodeReward.js";
import { showWelcome } from "./goldenCodeViews.js";

export const SCENE_GOLDEN_CODE = "GoldenCodeScene";

export class GoldenCodeScene extends BaseScene {
	constructor() {
		super(SCENE_GOLDEN_CODE);
	}

	init(data) {
		super.init(data);
		this.code = data.code;
		this.ranks = data.ranks;
		this.reward = data.reward ?? null;
		this.view = null;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: SHARED_ATLAS,
			paths: ["/shared/assets/redemption/goldencode.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: PARTS_ATLAS,
			paths: [this.getPartsPath()]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: TITLE_FONT,
			paths: [`/shared/assets/fonts/${TITLE_FONT}.ttf`]
		});

		preloadCardPower(this);
	}

	createContent() {
		// goldenCodeBg
		const goldenCodeBg = this.add.image(0, 0, SHARED_ATLAS, "goldencode/bg");
		goldenCodeBg.setOrigin(0, 0);
		goldenCodeBg.setInteractive();

		createPowerOutline(this, SHARED_ATLAS);
		this.sceneManager.sendToTop(SCENE_GOLDEN_CODE);

		if(this.reward != null) {
			showReward(this, this.reward);
			return;
		}

		showWelcome(this);
	}
}
