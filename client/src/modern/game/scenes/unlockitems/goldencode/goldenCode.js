import { LEAVE_WARNING } from "../../../../../shared/game/catalogs/treasurebook/treasurebookCode.js";
import { GoldenCodeScene as SharedGoldenCodeScene } from "../../../../../shared/game/redemption/goldencode/goldenCode.js";
import { addChoice, addPart } from "../../../../../shared/game/redemption/goldencode/goldenCodeHelper.js";
import { showPaths } from "../../../../../shared/game/redemption/goldencode/goldenCodeViews.js";
import { sendPickGoldenRewardPacket } from "../../../../network/packets/penguin/redemptionPacket.js";
import { SCENE_GAME_PROMPT, SCENE_UNLOCK_ITEMS } from "../../sceneNames.js";
import { closeUnlockItems, goToUnlockScene, loadUnlockItemsAssets, showWait } from "../unlockItemsHelper.js";

const PATHS = ["ninja", "fire", "water", "snow"];

export class GoldenCodeScene extends SharedGoldenCodeScene {
	preloadContent() {
		super.preloadContent();
		loadUnlockItemsAssets(this);
	}

	getPartsPath() {
		return "assets/unlockitems/goldencode.json";
	}

	addLevelChoice(view) {
		addChoice(this, view, "choose/progress", () => showPaths(this));
	}

	addPathChoices(view) {
		for(const path of PATHS) {
			this.addPathChoice(view, path);
		}
	}

	addPathChoice(view, path) {
		if(this.ranks[path] == null) {
			addPart(this, view, `path/${path}Off`);
			return;
		}

		const choice = addChoice(this, view, `path/${path}`, () => this.pickReward(path));
		addPart(this, choice, `path/${path}Title`);
	}

	getEndPath(choice) {
		return choice === "cards" ? "ninja" : choice;
	}

	pickReward(choice) {
		showWait(this);
		this.children.bringToTop(this.wait.view);
		sendPickGoldenRewardPacket(this.code, choice);
	}

	quitCode() {
		this.sceneManager.launch(SCENE_GAME_PROMPT, { message: LEAVE_WARNING, onConfirm: () => this.leaveRedemption() });
	}

	enterAnotherCode() {
		goToUnlockScene(this, SCENE_UNLOCK_ITEMS);
	}

	leaveRedemption() {
		closeUnlockItems(this);
	}
}
