import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, createChestBackground, createTextInput, goToUnlockScene, loadUnlockItemsAssets, setupButton } from "../unlockItemsHelper.js";
import { submitCode, submitPicks } from "./unlockItemsEnterCodeHelper.js";

const CODE_MAX_LENGTH = 16;

export class UnlockItemsEnterCodeScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_ENTER_CODE);
	}

	init(data) {
		super.init(data);
		this.picks = data.picks ?? null;
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
	}

	createContent() {
		createChestBackground(this, {
			onBookTab: () => goToUnlockScene(this, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK),
			onCodeTab: () => {}
		});

		const submit = addImage(this, 671, 724, "submit");
		addImage(this, 460, 506, "codeText");
		const codeInput = createTextInput(this, 752, 682, {
			maxLength: CODE_MAX_LENGTH,
			pattern: /[^a-zA-Z0-9]/g,
			onSubmit: (code) => submitCode(this, code)
		});

		setupButton(submit, "submit", () => {
			submitCode(this, codeInput.node.value);
		});

		codeInput.node.focus();
		if(this.picks != null) {
			submitPicks(this, this.picks);
		}
	}
}
