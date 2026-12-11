import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { SCENE_CATALOG_ADOPT_DIALOG } from "../../sceneNames";
import { closeAdoptDialog, createAdoptDialog } from "./adoptDialogHelper";

export class AdoptDialogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_ADOPT_DIALOG);

		this.nameDelay = 1000;
		this.animationDelay = 4500;
	}

	init(data) {
		super.init(data);

		this.puffle = data.puffle;
		this.catalog = data.catalog;
		this.checkedNames = {};
		this.nameApproved = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "adoptdialog",
			paths: ["assets/catalogs/adopt/adoptdialog.json"]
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
		createAdoptDialog(this);

		this.events.once("shutdown", () => closeAdoptDialog(this));
		this.sceneManager.sendToTop(SCENE_CATALOG_ADOPT_DIALOG);
	}
}
