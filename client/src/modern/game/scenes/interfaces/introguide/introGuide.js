import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_INTERFACE_INTRO_GUIDE } from "../../sceneNames";
import { hideGuide, showStep } from "./introGuideHelper.js";

const FIRST_STEP_DELAY = 950;

export class InterfaceIntroGuideScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_INTRO_GUIDE);
	}

	init(data) {
		super.init(data);
		this.steps = data.steps;
		this.onDone = data.onDone;
		this.stepIndex = 0;
		this.leaving = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "introguide",
			paths: ["assets/interfaces/introguide/introguide.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// guide
		const guide = this.add.container(0, 0);

		// guidePose
		const guidePose = this.add.image(0, 0, "introguide", "introguide/hello");

		// guideBubble
		const guideBubble = this.add.image(0, 0, "introguide", "introguide/bubble");

		// guideText
		const guideText = this.add.text(0, 0, "", { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#3e4e56", lineSpacing: 2 });

		// guideButton
		const guideButton = this.add.image(0, 0, "introguide", "introguide/next");

		// guideButtonLabel
		const guideButtonLabel = this.add.text(0, 0, "Ok", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#3e4e56" });
		guideButtonLabel.setOrigin(0.5, 0.5);
		guide.add([guidePose, guideBubble, guideText, guideButton, guideButtonLabel]);

		this.guide = guide;
		this.guidePose = guidePose;
		this.guideBubble = guideBubble;
		this.guideText = guideText;
		this.guideButton = guideButton;
		this.guideButtonLabel = guideButtonLabel;

		showStep(this, true);
		this.time.delayedCall(FIRST_STEP_DELAY, () => showStep(this));
	}

	leave() {
		hideGuide(this);
	}
}
