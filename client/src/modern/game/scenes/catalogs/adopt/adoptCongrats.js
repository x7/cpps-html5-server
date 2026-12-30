import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { SCENE_CATALOG_ADOPT_CONGRATS } from "../../sceneNames";
import { loadCertificate } from "./adoptCertificate.js";
import { createAdoptCongrats } from "./adoptCongratsHelper";

export class AdoptCongratsScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_ADOPT_CONGRATS);
	}

	init(data) {
		super.init(data);

		this.puffle = data.puffle;
		this.closeWith = data.closeWith ?? [];
		this.walkIcon = data.walkIcon;
		this.certificateOnly = data.certificateOnly ?? false;
	}

	preloadContent() {
		loadCertificate(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "adoptcongrats",
			paths: ["assets/catalogs/adopt/adoptcongrats.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "careicons",
			paths: ["assets/puffles/careicons/careicons.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "CatseyeCyrillicBold",
			paths: ["assets/fonts/CatseyeCyrillicBold.ttf"]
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
		createAdoptCongrats(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_ADOPT_CONGRATS);
	}
}
