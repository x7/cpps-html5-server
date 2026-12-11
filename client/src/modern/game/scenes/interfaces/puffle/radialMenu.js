import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { SCENE_INTERFACE_PUFFLE_RADIAL } from "../../sceneNames";
import { createRadialMenu } from "./radialMenuHelper";

export class InterfacePuffleRadialScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_PUFFLE_RADIAL);

		this.timeout = 7000;
	}

	init(data) {
		super.init(data);

		this.puffle = data.puffle;
		this.position = data.position;
		this.closing = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "puffleradial",
			paths: ["assets/puffles/radial/puffleradial.json"]
		});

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
		createRadialMenu(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_PUFFLE_RADIAL);
	}
}
