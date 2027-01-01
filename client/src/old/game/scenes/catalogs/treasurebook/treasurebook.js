import { TreasureBookScene as SharedTreasureBookScene } from "../../../../../shared/game/catalogs/treasurebook/treasurebook.js";
import { reloadToLogin } from "../../../../../shared/game/login/loginRedirect.js";
import { displayError } from "../../error/errorHelper.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";

export class TreasureBookScene extends SharedTreasureBookScene {
	askQuestion(message, onConfirm) {
		showPrompt("question", message, null, () => {
			closePrompt();
			onConfirm();
		});
	}

	showNotice(notice) {
		displayError(notice);
	}

	logOutToRedeem() {
		reloadToLogin({ redemption: true });
	}
}
