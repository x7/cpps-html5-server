import { GoldenCodeScene as SharedGoldenCodeScene } from "../../../../shared/game/redemption/goldencode/goldenCode.js";
import { addChoice, addPart } from "../../../../shared/game/redemption/goldencode/goldenCodeHelper.js";
import { showPaths } from "../../../../shared/game/redemption/goldencode/goldenCodeViews.js";
import { SCENE_REDEMPTION } from "../sceneNames.js";
import { closeGoldenCode, closeRedemption, pickGoldenReward } from "./redemptionHelper.js";

export class GoldenCodeScene extends SharedGoldenCodeScene {
	getPartsPath() {
		return "assets/redemption/goldencode.json";
	}

	getRedemption() {
		return this.sceneManager.get(SCENE_REDEMPTION);
	}

	addLevelChoice(view) {
		const paths = Object.keys(this.ranks);
		if(paths.length > 1) {
			addChoice(this, view, "choose/paths", () => showPaths(this));
			return;
		}

		this.addPathChoice(view, "choose", paths[0]);
	}

	addPathChoices(view) {
		this.addPathChoice(view, "path", "fire");
		this.addPathChoice(view, "path", "water");
		addPart(this, view, "path/or");
	}

	addPathChoice(view, group, path) {
		addChoice(this, view, `${group}/${path}${this.ranks[path] + 1}`, () => this.pickReward(path));
	}

	// with both paths open the cards count as normal ninja training
	getEndPath(choice) {
		const paths = Object.keys(this.ranks);
		if(choice !== "cards") {
			return choice;
		}

		return paths.length === 1 ? paths[0] : "ninja";
	}

	pickReward(choice) {
		pickGoldenReward(this.getRedemption(), choice);
	}

	quitCode() {
		closeGoldenCode(this.getRedemption());
	}

	enterAnotherCode() {
		closeGoldenCode(this.getRedemption());
	}

	leaveRedemption() {
		this.sceneManager.stop(this.scene.key);
		closeRedemption(this.getRedemption());
	}
}
