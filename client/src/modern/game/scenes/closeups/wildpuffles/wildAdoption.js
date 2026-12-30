import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_WILD_ADOPTION } from "../../sceneNames";
import { createWildAdoption } from "./wildPufflesHelper.js";

export class WildAdoptionScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WILD_ADOPTION);
	}

	init(data) {
		super.init(data);

		this.puffle = data.puffle;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "wildadoption",
			paths: ["assets/closeups/wildpuffles/wildadoption.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		createWildAdoption(this);

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WILD_ADOPTION);
	}
}
