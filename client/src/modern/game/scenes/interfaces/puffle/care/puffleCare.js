import { BaseScene } from "../../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../../sceneNames";
import { getPuffleColour } from "../../../../puffles/puffleHelper";
import { createPuffleCare } from "./puffleCareHelper";
import { getPuffleTexture, updateCarePuffle } from "./carePuffle";
import { preloadReactions } from "./careReaction";

export class InterfacePuffleCareScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_PUFFLE_CARE);
	}

	init(data) {
		super.init(data);

		this.puffle = data.puffle;
		this.artColour = getPuffleColour(this.puffle);
		this.carePuffle = null;
		this.careDrag = null;
		this.careDialog = null;
		this.gesture = null;
		this.careStats = null;
		this.careList = null;
		this.careFlyout = null;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflecare",
			paths: ["assets/puffles/care/pufflecare.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "careicons",
			paths: ["assets/puffles/careicons/careicons.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.JSON,
			name: "puffle_care_items",
			paths: ["assets/puffles/care/items.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: getPuffleTexture(this.artColour),
			paths: [`assets/puffles/care/rig/${this.artColour}.json`]
		});

		preloadReactions(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	createContent() {
		createPuffleCare(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_PUFFLE_CARE);
	}

	update(time, delta) {
		updateCarePuffle(this, delta);
	}
}
