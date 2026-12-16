import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_BOOK_QUESTION, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK } from '../../sceneNames.js';
import { addImage, createChestBackground, createTextInput, goToUnlockScene, loadUnlockItemsAssets, setupButton } from "../unlockItemsHelper.js";
import { getQuestionText, submitAnswer } from "./unlockItemsBookQuestionHelper.js";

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
		question.text = getQuestionText(this);

		const answerInput = createTextInput(this, 763, 621, {
			maxLength: 32,
			onSubmit: (answer) => submitAnswer(this, answer)
		});

		setupButton(submit, "questionSubmit", () => {
			submitAnswer(this, answerInput.node.value);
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
}
