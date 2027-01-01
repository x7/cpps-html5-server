import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { fitTextHeight } from '../../../../shared/game/scenes/textHelper.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addPromptIcon, closePrompt, showPromptInput, showPromptStyle } from './promptHelper.js';
import { restrictInput } from '../inputHelper.js';
import { SCENE_PROMPT } from '../sceneNames.js';

const MESSAGE_HEIGHT = 105;

export class PromptScene extends BaseScene {
	constructor() {
		super(SCENE_PROMPT);
	}

	init(data = {}) {
		super.init(data);

		this.promptStyle = data.style;
		this.promptMessage = data.message;
		this.promptItem = data.itemId;
		this.onConfirm = data.onConfirm;
		this.promptIconSet = data.iconSet;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "prompt",
			paths: ["assets/interfaces/prompt/prompt.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpArialNarrow",
			paths: ["assets/fonts/cpArialNarrow.ttf"]
		});
	}

	createContent() {
		const messageStyle = { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000", align: "center", wordWrap: { width: 562 } };
		const buttonStyle = { fontFamily: "cpArialNarrow", fontSize: "40px", fontStyle: "bold", color: "#ffffff" };

		// promptCover
		const promptCover = this.add.image(0, 0, "prompt", "prompt/cover");
		promptCover.setOrigin(0, 0);

		// promptShopWindow
		const promptShopWindow = this.add.image(406, 148, "prompt", "prompt/shopWindow");
		promptShopWindow.setOrigin(0, 0);

		// promptOkWindow
		const promptOkWindow = this.add.image(406, 219, "prompt", "prompt/okWindow");
		promptOkWindow.setOrigin(0, 0);

		// promptWarnWindow
		const promptWarnWindow = this.add.image(406, 219, "prompt", "prompt/warnWindow");
		promptWarnWindow.setOrigin(0, 0);

		// promptYesButton
		const promptYesButton = this.add.image(552, 558, "prompt", "prompt/shopButton");
		promptYesButton.setOrigin(0, 0);

		// promptNoButton
		const promptNoButton = this.add.image(772, 558, "prompt", "prompt/shopButton");
		promptNoButton.setOrigin(0, 0);

		// promptQuestionYesButton
		const promptQuestionYesButton = this.add.image(552, 386, "prompt", "prompt/shopButton");
		promptQuestionYesButton.setOrigin(0, 0);

		// promptQuestionNoButton
		const promptQuestionNoButton = this.add.image(772, 386, "prompt", "prompt/shopButton");
		promptQuestionNoButton.setOrigin(0, 0);

		// promptOkButton
		const promptOkButton = this.add.image(601, 386, "prompt", "prompt/okButton");
		promptOkButton.setOrigin(0, 0);

		// promptWarnButton
		const promptWarnButton = this.add.image(601, 386, "prompt", "prompt/warnButton");
		promptWarnButton.setOrigin(0, 0);

		// promptContinueButton
		const promptContinueButton = this.add.image(601, 558, "prompt", "prompt/okButton");
		promptContinueButton.setOrigin(0, 0);

		// promptCloseButton
		const promptCloseButton = this.add.image(1025, 175, "prompt", "prompt/closeButton");
		promptCloseButton.setOrigin(0, 0);

		// promptWait
		const promptWait = this.add.sprite(721, 342, "prompt", "prompt/wait_1");
		promptWait.setOrigin(0, 0);

		// promptShopMessage
		const promptShopMessage = this.add.text(760.9, 411.3, this.promptMessage, messageStyle);
		promptShopMessage.setOrigin(0.5, 0);

		// promptMessage
		const promptMessage = this.add.text(760, 279.3, this.promptMessage, messageStyle);
		promptMessage.setOrigin(0.5, 0);
		fitTextHeight(promptMessage, MESSAGE_HEIGHT);

		// promptYesText
		const promptYesText = this.add.text(651, 588, "Yes", buttonStyle);
		promptYesText.setOrigin(0.5, 0);

		// promptNoText
		const promptNoText = this.add.text(871, 588, "No", buttonStyle);
		promptNoText.setOrigin(0.5, 0);

		// promptQuestionYesText
		const promptQuestionYesText = this.add.text(651, 416, "Yes", buttonStyle);
		promptQuestionYesText.setOrigin(0.5, 0);

		// promptQuestionNoText
		const promptQuestionNoText = this.add.text(871, 416, "No", buttonStyle);
		promptQuestionNoText.setOrigin(0.5, 0);

		// promptOkText
		const promptOkText = this.add.text(760, 416, "Ok", buttonStyle);
		promptOkText.setOrigin(0.5, 0);

		// promptContinueText
		const promptContinueText = this.add.text(760, 588, "Continue", buttonStyle);
		promptContinueText.setOrigin(0.5, 0);

		// promptIcon
		const promptIcon = this.add.container(763, 299);

		// Dom elements start here
		const promptInput = this.add.dom(557, 474, "input", "font-family: cpArialNarrow, Arial, sans-serif; background: #ffffff; border: 2px solid #000000; outline: none; padding: 0; margin: 0; box-sizing: border-box; width: 406px; height: 54px; line-height: 50px; font-size: 40px; text-align: center; color: #000000; caret-color: #000000;");
		promptInput.setOrigin(0, 0);
		promptInput.node.type = "text";
		promptInput.node.autocomplete = "off";
		promptInput.node.spellcheck = false;
		promptInput.node.maxLength = 12;
		// Dom elements end here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "prompt_wait",
			"phaserAnimationKey": "prompt_wait_play",
			"textureKey": "prompt",
			"framePrefix": "prompt/wait_",
			"frames": Array.from({ length: 20 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		promptWait.play("prompt_wait_play");
		// Creating animations ends here

		// Setting global instances starts here
		this.promptStyles = {
			shop: [promptShopWindow, promptYesButton, promptNoButton, promptShopMessage, promptYesText, promptNoText, promptIcon],
			question: [promptOkWindow, promptQuestionYesButton, promptQuestionNoButton, promptMessage, promptQuestionYesText, promptQuestionNoText],
			ok: [promptOkWindow, promptOkButton, promptMessage, promptOkText],
			warn: [promptWarnWindow, promptWarnButton, promptMessage, promptOkText],
			wait: [promptOkWindow, promptWait],
			input: [promptShopWindow, promptContinueButton, promptCloseButton, promptShopMessage, promptContinueText, promptIcon, promptInput]
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		promptCover.setInteractive();
		promptYesButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptNoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptQuestionYesButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptQuestionNoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptOkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptWarnButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptContinueButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		promptCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(promptYesButton, "prompt/shopButton");
		addButtonStates(promptNoButton, "prompt/shopButton");
		addButtonStates(promptQuestionYesButton, "prompt/shopButton");
		addButtonStates(promptQuestionNoButton, "prompt/shopButton");
		addButtonStates(promptOkButton, "prompt/okButton");
		addButtonStates(promptWarnButton, "prompt/warnButton");
		addButtonStates(promptContinueButton, "prompt/okButton");
		addButtonStates(promptCloseButton, "prompt/closeButton");

		for(const button of [promptYesButton, promptQuestionYesButton]) {
			button.on("pointerup", () => {
				this.onConfirm(this.promptItem);
			});
		}

		promptContinueButton.on("pointerup", () => {
			this.onConfirm(promptInput.node.value);
		});

		for(const button of [promptNoButton, promptQuestionNoButton, promptOkButton, promptWarnButton, promptCloseButton]) {
			button.on("pointerup", () => {
				closePrompt();
			});
		}
		// All interactive events end here

		// Dom elements events start here
		promptInput.node.addEventListener("input", () => {
			restrictInput(promptInput.node);
		});
		// Dom elements events end here

		showPromptStyle(this, this.promptStyle);
		addPromptIcon(this, promptIcon, this.promptItem, this.promptIconSet);
		showPromptInput(this, promptInput, this.promptStyle);

		this.sceneManager.sendToTop(SCENE_PROMPT);
	}
}
