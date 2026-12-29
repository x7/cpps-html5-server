import { TreasureBookScene as SharedTreasureBookScene } from "../../../../../shared/game/catalogs/treasurebook/treasurebook.js";
import { reloadToLogin } from "../../../../../shared/game/login/loginRedirect.js";
import { showPrompt } from "../../prompt/promptHelper.js";

export class TreasureBookScene extends SharedTreasureBookScene {
	askLogout(message, onConfirm) {
		showPrompt("question", message, null, onConfirm);
	}

	logOutToRedeem() {
		reloadToLogin({ redemption: true });
	}
}
