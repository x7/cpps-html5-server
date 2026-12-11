import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_BOOK_QUESTION, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK } from '../../sceneNames.js';
import { addImage, createChestBackground, createTextInput, goToUnlockScene, loadUnlockItemsAssets, setupButton, showUnlockItemsError, showWait } from '../unlockItemsHelper.js';
import { REDEMPTION_WRONG_BOOK_ANSWER } from '../../error/errorTypes.js';
import { sendBookAnswerPacket } from '../../../../network/packets/penguin/redemptionPacket.js';

const QUESTION_TEXT = "What word is on page %0, %1 %2 from the left on line %3?";

export class UnlockItemsBookQuestionScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_BOOK_QUESTION);
	}

	init(data) {
		super.init(data);
		this.bookId = data.bookId;
		this.question = data.question;
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
	}

	createContent() {
		createChestBackground(this);

		addImage(this, 459, 487, "questionPanel");

		const submit = addImage(this, 671, 737, "questionSubmit");
		const back = addImage(this, 607, 797, "backOver");
		back.alpha = 0.001;

		addImage(this, 547, 535, "questionText");

		const question = this.add.bitmapText(608, 534, "BurbankSmallBold", "", 22);
		question.setMaxWidth(330);
		question.text = this.getQuestionText();

		const answerInput = createTextInput(this, 763, 621, {
			maxLength: 32,
			onSubmit: (answer) => this.submitAnswer(answer)
		});

		setupButton(submit, "questionSubmit", () => {
			this.submitAnswer(answerInput.node.value);
		});

		back.setInteractive({ useHandCursor: true });

		back.on("pointerover", () => {
			back.alpha = 1;
		});

		back.on("pointerout", () => {
			back.alpha = 0.001;
		});

		back.on("pointerup", () => {
			goToUnlockScene(this, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK);
		});

		answerInput.node.focus();
	}

	getQuestionText() {
		const words = this.question.word == 1 ? "word" : "words";
		const values = [this.question.page, this.question.word, words, this.question.line];

		return QUESTION_TEXT.replace(/%(\d)/g, (_, idx) => values[idx]);
	}

	submitAnswer(answer) {
		const text = answer.trim().toLowerCase();
		if(text.length == 0) {
			showUnlockItemsError(this, REDEMPTION_WRONG_BOOK_ANSWER);
			return;
		}

		showWait(this);
		sendBookAnswerPacket(this.bookId, this.question.id, text);
	}
}
