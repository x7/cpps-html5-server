import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, createChestBackground, goToUnlockScene, loadUnlockItemsAssets } from "../unlockItemsHelper.js";
import { scrollBooks, createHolder, showBooks, BOOKS_PER_PAGE } from "./unlockItemsChooseBookHelper.js";

const HOLDER_X = [514, 676, 839];
export class UnlockItemsChooseBookScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_CHOOSE_BOOK);
	}

	init(data) {
		super.init(data);
		this.offset = 0;
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
	}

	createContent() {
		createChestBackground(this, {
			onBookTab: () => {},
			onCodeTab: () => goToUnlockScene(this, SCENE_UNLOCK_ITEMS_ENTER_CODE)
		});

		addImage(this, 460, 553, "panel");
		addImage(this, 569, 506, "bookText");

		this.leftArrow = addImage(this, 483, 631, "leftArrow1");
		this.rightArrow = addImage(this, 1000, 634, "rightArrow1");
		this.leftArrow.setInteractive({ useHandCursor: true });
		this.rightArrow.setInteractive({ useHandCursor: true });

		this.leftArrow.on("pointerup", () => {
			scrollBooks(this, -BOOKS_PER_PAGE);
		});

		this.rightArrow.on("pointerup", () => {
			scrollBooks(this, BOOKS_PER_PAGE);
		});

		this.holders = HOLDER_X.map((x) => createHolder(this, x));
		showBooks(this);
	}
}
