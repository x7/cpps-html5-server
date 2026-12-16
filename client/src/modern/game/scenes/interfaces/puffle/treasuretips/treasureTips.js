import { BaseScene } from "../../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { SCENE_INTERFACE_TREASURE_TIPS } from "../../../sceneNames";
import { createTreasureTips } from "./treasureTipsHelper";

const FONTS = ["cpFeltTipRomanHvy", "cpFeltTipRoman", "cpBurbankSmallBold"];

export class TreasureTipsScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_TREASURE_TIPS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "treasuretips",
			paths: ["assets/puffles/treasuretips/treasuretips.json"]
		});

		for(const font of FONTS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		createTreasureTips(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_TREASURE_TIPS);
	}
}
