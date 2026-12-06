import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_BOOK_QUESTION, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK } from '../../sceneNames.js';
import { addImage, createChestBackground, createTextInput, goToUnlockScene, loadUnlockItemsAssets, setupButton, showUnlockItemsError } from '../unlockItemsHelper.js';

export class UnlockItemsBookQuestionScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_BOOK_QUESTION);
	}

	init(data) {
		super.init(data);
		this.bookId = data.bookId ?? null;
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

		// TODO: the question comes from the server (per book)
		const question = this.add.bitmapText(608, 534, "BurbankSmallBold", "", 22);
		question.setMaxWidth(330);
		question.text = "What is the first word on page 1?";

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

	submitAnswer(answer) {
		if(answer.trim().length == 0) {
			return;
		}

		// TODO: check the answer for this.bookId on the server
		showUnlockItemsError(this, "Incorrect");
	}
}
