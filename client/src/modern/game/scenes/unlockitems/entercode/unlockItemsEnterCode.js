import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, createChestBackground, createTextInput, goToUnlockScene, loadUnlockItemsAssets, setupButton, showUnlockItemsError, showWait } from '../unlockItemsHelper.js';
import { REDEMPTION_CODE_TOO_SHORT } from '../../error/errorTypes.js';
import { sendRedeemCodePacket } from '../../../../network/packets/penguin/redemptionPacket.js';

const CODE_MIN_LENGTH = 8;
const CODE_MAX_LENGTH = 16;

export class UnlockItemsEnterCodeScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_ENTER_CODE);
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
			onSubmit: (code) => this.submitCode(code)
		});

		setupButton(submit, "submit", () => {
			this.submitCode(codeInput.node.value);
		});

		codeInput.node.focus();
	}

	submitCode(code) {
		if(code.length == 0) {
			return;
		}

		if(code.length < CODE_MIN_LENGTH) {
			showUnlockItemsError(this, REDEMPTION_CODE_TOO_SHORT);
			return;
		}

		showWait(this);
		sendRedeemCodePacket(code.toUpperCase());
	}
}
