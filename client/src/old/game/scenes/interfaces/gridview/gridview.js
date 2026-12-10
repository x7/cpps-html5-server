import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { GRID_DEFAULT_OPTIONS, closeGridview, setupGridview, showNextGridPage, showPreviousGridPage } from './gridviewHelper.js';
import { SCENE_INTERFACE_GRIDVIEW } from '../../sceneNames.js';

export class InterfaceGridviewScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_GRIDVIEW);
	}

	init(data = {}) {
		super.init(data);

		this.gridItems = data.items ?? [];
		this.gridIcons = data.icons ?? null;
		this.gridSelect = data.onSelect ?? null;
		this.gridOptions = { ...GRID_DEFAULT_OPTIONS, ...data.options };
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "gridview",
			paths: ["assets/interfaces/gridview/gridview.json"]
		});
	}

	createContent() {
		// gridviewLightbox
		const gridviewLightbox = this.add.image(0, 0, "gridview", "gridview/lightbox");
		gridviewLightbox.setOrigin(0, 0);
		gridviewLightbox.scaleX = 95;
		gridviewLightbox.scaleY = 60;

		// gridviewCloseButton
		const gridviewCloseButton = this.add.image(1438, 13, "gridview", "gridview/closeButton");
		gridviewCloseButton.setOrigin(0, 0);

		// gridviewHolder
		const gridviewHolder = this.add.container(0, 0);

		// gridviewScrollBarUpButton
		const gridviewScrollBarUpButton = this.add.image(-5, -3, "gridview", "gridview/scrollUp");
		gridviewScrollBarUpButton.setOrigin(0, 0);

		// gridviewScrollBarDownButton
		const gridviewScrollBarDownButton = this.add.image(-5, 665, "gridview", "gridview/scrollDown");
		gridviewScrollBarDownButton.setOrigin(0, 0);

		// gridviewScrollBar
		const gridviewScrollBar = this.add.container(0, 0, [
			gridviewScrollBarUpButton,
			gridviewScrollBarDownButton
		]);
		gridviewScrollBar.visible = false;

		// Setting global instances starts here
		this.gridHolder = gridviewHolder;
		this.gridScrollBar = gridviewScrollBar;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		gridviewLightbox.setInteractive();
		gridviewCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		gridviewScrollBarUpButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		gridviewScrollBarDownButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		gridviewLightbox.on("pointerup", () => {
			closeGridview(this);
		});

		addButtonStates(gridviewCloseButton, "gridview/closeButton");

		gridviewCloseButton.on("pointerup", () => {
			closeGridview(this);
		});

		addButtonStates(gridviewScrollBarUpButton, "gridview/scrollUp");

		gridviewScrollBarUpButton.on("pointerup", () => {
			showPreviousGridPage(this);
		});

		addButtonStates(gridviewScrollBarDownButton, "gridview/scrollDown");

		gridviewScrollBarDownButton.on("pointerup", () => {
			showNextGridPage(this);
		});
		// All interactive events end here

		setupGridview(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_GRIDVIEW);
	}
}
