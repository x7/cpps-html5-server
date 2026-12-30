import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_WILD_PUFFLE_CHOOSER } from "../../sceneNames";
import { createChooser, getChooserAtlas, getChooserSounds } from "./wildPufflesHelper.js";

export class WildPuffleChooserScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WILD_PUFFLE_CHOOSER);
	}

	init(data) {
		super.init(data);

		this.animal = data.animal;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: getChooserAtlas(this.animal),
			paths: [`assets/closeups/wildpuffles/${getChooserAtlas(this.animal)}.json`]
		});

		for(const name of getChooserSounds(this.animal)) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: name,
				paths: [`assets/closeups/wildpuffles/${name}.mp3`]
			});
		}
	}

	createContent() {
		createChooser(this);

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WILD_PUFFLE_CHOOSER);
	}
}
