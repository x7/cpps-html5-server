import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { SCENE_INTERFACE_TREASURE_NOTICE } from "../../sceneNames";
import { createTreasureNotice } from "./treasureNoticeHelper";

export class InterfaceTreasureNoticeScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_TREASURE_NOTICE);
	}

	init(data) {
		super.init(data);

		this.packet = data.packet;
	}

	preloadContent() {
		if(!this.textures.exists("treasurenotice")) {
			this.assetManager.delete("treasurenotice");
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "treasurenotice",
			paths: ["assets/puffles/treasurenotice/treasurenotice.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallItal",
			paths: ["assets/fonts/cpBurbankSmallItal.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBoldItal",
			paths: ["assets/fonts/cpBurbankSmallBoldItal.ttf"]
		});
	}

	createContent() {
		createTreasureNotice(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_TREASURE_NOTICE);
	}
}
