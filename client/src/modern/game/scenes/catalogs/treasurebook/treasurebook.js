import { TreasureBookScene as SharedTreasureBookScene } from "../../../../../shared/game/catalogs/treasurebook/treasurebook.js";
import { displayError } from "../../error/errorHelper.js";
import { SCENE_GAME_PROMPT } from "../../sceneNames.js";
import { logOutToUnlockItems } from "../../unlockitems/unlockItemsHelper.js";

export class TreasureBookScene extends SharedTreasureBookScene {
	askQuestion(message, onConfirm) {
		this.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, onConfirm: onConfirm });
	}

	showNotice(notice) {
		displayError(notice);
	}

	logOutToRedeem() {
		logOutToUnlockItems();
	}
}
