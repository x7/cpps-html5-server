import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { restrictInput } from '../inputHelper.js';
import { subscribeRedemptionPackets } from '../../../network/packets/penguin/redemptionPacket.js';
import { BLOCKED_CODE_CHARACTERS, HOLDER_OFFSETS, STYLES, closeError, closeRedemption, scrollBooks, selectBook, showBookPage, showCodeEntry, showView, submitAnswer, submitCode } from './redemptionHelper.js';
import { SCENE_REDEMPTION } from '../sceneNames.js';

export class RedemptionScene extends BaseScene {
	constructor() {
		super(SCENE_REDEMPTION);
	}

	init(data) {
		super.init(data);

		this.bookOffset = 0;
		this.awardRound = 0;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "redemption",
			paths: ["assets/redemption/redemption.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	createContent() {
		// redemptionBackground
		const redemptionBackground = this.add.image(0, 0, "redemption", "redemption/bg");
		redemptionBackground.setOrigin(0, 0);

		// redemptionStartStatic
		const redemptionStartStatic = this.add.image(230, 237, "redemption", "redemption/startStatic");
		redemptionStartStatic.setOrigin(0, 0);

		// redemptionStartView
		const redemptionStartView = this.add.container(0, 0, [redemptionStartStatic]);

		// redemptionEnterStatic
		const redemptionEnterStatic = this.add.image(108, 236, "redemption", "redemption/enterStatic");
		redemptionEnterStatic.setOrigin(0, 0);

		// redemptionEnterSubmit
		const redemptionEnterSubmit = this.add.image(1025, 788, "redemption", "redemption/enterSubmit");
		redemptionEnterSubmit.setOrigin(0, 0);

		// redemptionEnterView
		const redemptionEnterView = this.add.container(0, 0, [redemptionEnterStatic, redemptionEnterSubmit]);

		// redemptionChooseStatic
		const redemptionChooseStatic = this.add.image(205, 236, "redemption", "redemption/chooseStatic");
		redemptionChooseStatic.setOrigin(0, 0);

		// redemptionLeftArrow
		const redemptionLeftArrow = this.add.image(266, 618, "redemption", "redemption/arrowLeft");
		redemptionLeftArrow.setOrigin(0, 0);

		// redemptionRightArrow
		const redemptionRightArrow = this.add.image(1178, 618, "redemption", "redemption/arrowRight");
		redemptionRightArrow.setOrigin(0, 0);

		// redemptionBookHolder0
		const redemptionBookHolder0 = this.add.image(371 + HOLDER_OFFSETS[0], 607, "redemption", "redemption/bookHolder");
		redemptionBookHolder0.setOrigin(0, 0);

		// redemptionBookHolder1
		const redemptionBookHolder1 = this.add.image(371 + HOLDER_OFFSETS[1], 607, "redemption", "redemption/bookHolder");
		redemptionBookHolder1.setOrigin(0, 0);

		// redemptionBookHolder2
		const redemptionBookHolder2 = this.add.image(371 + HOLDER_OFFSETS[2], 607, "redemption", "redemption/bookHolder");
		redemptionBookHolder2.setOrigin(0, 0);

		// redemptionBook0
		const redemptionBook0 = this.add.image(389 + HOLDER_OFFSETS[0], 625, "redemption", "redemption/bookClip_1");
		redemptionBook0.setOrigin(0, 0);

		// redemptionBook1
		const redemptionBook1 = this.add.image(389 + HOLDER_OFFSETS[1], 625, "redemption", "redemption/bookClip_2");
		redemptionBook1.setOrigin(0, 0);

		// redemptionBook2
		const redemptionBook2 = this.add.image(389 + HOLDER_OFFSETS[2], 625, "redemption", "redemption/bookClip_3");
		redemptionBook2.setOrigin(0, 0);

		// redemptionChooseView
		const redemptionChooseView = this.add.container(0, 0, [redemptionChooseStatic, redemptionLeftArrow, redemptionRightArrow, redemptionBookHolder0, redemptionBookHolder1, redemptionBookHolder2, redemptionBook0, redemptionBook1, redemptionBook2]);

		// redemptionQuestionStatic
		const redemptionQuestionStatic = this.add.image(373, 229, "redemption", "redemption/questionStatic");
		redemptionQuestionStatic.setOrigin(0, 0);

		// redemptionQuestionSubmit
		const redemptionQuestionSubmit = this.add.image(956, 699, "redemption", "redemption/questionSubmit");
		redemptionQuestionSubmit.setOrigin(0, 0);

		// redemptionQuestionText
		const redemptionQuestionText = this.add.text(504.2, 427.2, "", STYLES.question);

		// redemptionQuestionView
		const redemptionQuestionView = this.add.container(0, 0, [redemptionQuestionStatic, redemptionQuestionSubmit, redemptionQuestionText]);

		// redemptionEarnedStatic
		const redemptionEarnedStatic = this.add.image(335, 229, "redemption", "redemption/earnedStatic");
		redemptionEarnedStatic.setOrigin(0, 0);

		// redemptionEarnedGrid
		const redemptionEarnedGrid = this.add.image(610, 335, "redemption", "redemption/list0");
		redemptionEarnedGrid.setOrigin(0, 0);

		// redemptionAwardGroup
		const redemptionAwardGroup = this.add.container(0, 0);

		// redemptionAnotherButton
		const redemptionAnotherButton = this.add.image(422, 693, "redemption", "redemption/earnedAnother");
		redemptionAnotherButton.setOrigin(0, 0);

		// redemptionPlayButton
		const redemptionPlayButton = this.add.image(780, 693, "redemption", "redemption/earnedPlay");
		redemptionPlayButton.setOrigin(0, 0);

		// redemptionEarnedView
		const redemptionEarnedView = this.add.container(0, 0, [redemptionEarnedStatic, redemptionEarnedGrid, redemptionAwardGroup, redemptionAnotherButton, redemptionPlayButton]);

		// redemptionBookTab
		const redemptionBookTab = this.add.image(240, 318, "redemption", "redemption/tabBook");
		redemptionBookTab.setOrigin(0, 0);

		// redemptionCodeTab
		const redemptionCodeTab = this.add.image(780, 318, "redemption", "redemption/tabCode");
		redemptionCodeTab.setOrigin(0, 0);

		// redemptionTabs
		const redemptionTabs = this.add.container(0, 0, [redemptionBookTab, redemptionCodeTab]);

		// redemptionBack
		const redemptionBack = this.add.image(651, 899, "redemption", "redemption/back");
		redemptionBack.setOrigin(0, 0);

		// redemptionBadge
		const redemptionBadge = this.add.image(27, 29, "redemption", "redemption/badge");
		redemptionBadge.setOrigin(0, 0);

		// redemptionClose
		const redemptionClose = this.add.image(1442, 13, "redemption", "redemption/close");
		redemptionClose.setOrigin(0, 0);

		// redemptionWaitBlock
		const redemptionWaitBlock = this.add.image(0, 0, "redemption", "redemption/bg");
		redemptionWaitBlock.setOrigin(0, 0);

		// redemptionSpinner
		const redemptionSpinner = this.add.sprite(719, 399, "redemption", "redemption/spinner0001");
		redemptionSpinner.setOrigin(0, 0);

		// redemptionWaitView
		const redemptionWaitView = this.add.container(0, 0, [redemptionWaitBlock, redemptionSpinner]);
		redemptionWaitView.visible = false;

		// redemptionErrorBlock
		const redemptionErrorBlock = this.add.image(0, 0, "redemption", "redemption/errorBlock");
		redemptionErrorBlock.setOrigin(0, 0);

		// redemptionErrorBox
		const redemptionErrorBox = this.add.image(404, 257, "redemption", "redemption/errorBox");
		redemptionErrorBox.setOrigin(0, 0);

		// redemptionErrorOk
		const redemptionErrorOk = this.add.image(598, 552, "redemption", "redemption/errorOk");
		redemptionErrorOk.setOrigin(0, 0);

		// redemptionErrorText
		const redemptionErrorText = this.add.text(763, 384, "", STYLES.error);
		redemptionErrorText.setOrigin(0.5, 0);

		// redemptionErrorView
		const redemptionErrorView = this.add.container(0, 0, [redemptionErrorBlock, redemptionErrorBox, redemptionErrorOk, redemptionErrorText]);
		redemptionErrorView.visible = false;

		// Dom elements start here
		const codeStyle = `
			width: 775px;
			height: 70px;
			line-height: 70px;
			font-family: Arial, sans-serif;
			font-weight: bold;
			font-size: 61.6px;
			text-align: center;
			color: #000000;
			background: transparent;
			border: none;
			outline: none;
			padding: 0;
			margin: 0;
			caret-color: #000000;
		`;

		const redemptionCodeInput = this.add.dom(411.6, 685.8, "input", codeStyle);
		redemptionCodeInput.setOrigin(0, 0);
		redemptionCodeInput.node.type = "text";
		redemptionCodeInput.node.autocomplete = "off";
		redemptionCodeInput.node.spellcheck = false;
		redemptionCodeInput.node.maxLength = 16;

		const answerStyle = `
			width: 393px;
			height: 62px;
			line-height: 62px;
			font-family: Arial, sans-serif;
			font-weight: bold;
			font-size: 49.3px;
			text-align: center;
			color: #000000;
			background: transparent;
			border: none;
			outline: none;
			padding: 0;
			margin: 0;
			caret-color: #000000;
		`;

		const redemptionAnswerInput = this.add.dom(524.2, 699.8, "input", answerStyle);
		redemptionAnswerInput.setOrigin(0, 0);
		redemptionAnswerInput.node.type = "text";
		redemptionAnswerInput.node.autocomplete = "off";
		redemptionAnswerInput.node.spellcheck = false;
		redemptionAnswerInput.node.maxLength = 20;
		// Dom elements end here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "redemption_spinner",
			"phaserAnimationKey": "redemption_spinner_play",
			"textureKey": "redemption",
			"framePrefix": "redemption/spinner",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});
		// Creating animations ends here

		// Setting global instances starts here
		this.views = {
			start: redemptionStartView,
			enter: redemptionEnterView,
			choose: redemptionChooseView,
			question: redemptionQuestionView,
			earned: redemptionEarnedView
		};
		this.tabs = redemptionTabs;
		this.bookTab = redemptionBookTab;
		this.codeTab = redemptionCodeTab;
		this.backButton = redemptionBack;
		this.closeButton = redemptionClose;
		this.leftArrow = redemptionLeftArrow;
		this.rightArrow = redemptionRightArrow;
		this.bookHolders = [redemptionBookHolder0, redemptionBookHolder1, redemptionBookHolder2];
		this.bookIcons = [redemptionBook0, redemptionBook1, redemptionBook2];
		this.questionText = redemptionQuestionText;
		this.earnedGrid = redemptionEarnedGrid;
		this.awardGroup = redemptionAwardGroup;
		this.anotherButton = redemptionAnotherButton;
		this.playButton = redemptionPlayButton;
		this.waitView = redemptionWaitView;
		this.spinner = redemptionSpinner;
		this.errorView = redemptionErrorView;
		this.errorText = redemptionErrorText;
		this.codeInput = redemptionCodeInput;
		this.answerInput = redemptionAnswerInput;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		redemptionBookTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionCodeTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionEnterSubmit.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionLeftArrow.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionRightArrow.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionBookHolder0.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionBookHolder1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionBookHolder2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionQuestionSubmit.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionAnotherButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionPlayButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionBack.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		redemptionWaitBlock.setInteractive();
		redemptionErrorBlock.setInteractive();
		redemptionErrorOk.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(redemptionBookHolder0, "redemption/bookHolder");
		addButtonStates(redemptionBookHolder1, "redemption/bookHolder");
		addButtonStates(redemptionBookHolder2, "redemption/bookHolder");
		addButtonStates(redemptionBack, "redemption/back");
		addButtonStates(redemptionClose, "redemption/close");

		redemptionBookTab.on("pointerup", () => {
			showView(this, "choose");
		});

		redemptionCodeTab.on("pointerup", () => {
			showCodeEntry(this);
		});

		redemptionEnterSubmit.on("pointerup", () => {
			submitCode(this);
		});

		redemptionLeftArrow.on("pointerup", () => {
			scrollBooks(this, -1);
		});

		redemptionRightArrow.on("pointerup", () => {
			scrollBooks(this, 1);
		});

		this.bookHolders.forEach((holder, slot) => {
			holder.on("pointerup", () => {
				selectBook(this, slot);
			});
		});

		redemptionQuestionSubmit.on("pointerup", () => {
			submitAnswer(this);
		});

		redemptionAnotherButton.on("pointerup", () => {
			showView(this, "start");
		});

		redemptionPlayButton.on("pointerup", () => {
			closeRedemption(this);
		});

		redemptionBack.on("pointerup", () => {
			showView(this, "start");
		});

		redemptionClose.on("pointerup", () => {
			closeRedemption(this);
		});

		redemptionErrorOk.on("pointerup", () => {
			closeError(this);
		});
		// All interactive events end here

		// Dom elements events start here
		redemptionCodeInput.node.addEventListener("input", () => {
			restrictInput(redemptionCodeInput.node, BLOCKED_CODE_CHARACTERS);
		});

		redemptionCodeInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter") {
				submitCode(this);
			}
		});

		redemptionAnswerInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter") {
				submitAnswer(this);
			}
		});
		// Dom elements events end here

		subscribeRedemptionPackets();
		showBookPage(this);
		showView(this, "start");
	}
}
