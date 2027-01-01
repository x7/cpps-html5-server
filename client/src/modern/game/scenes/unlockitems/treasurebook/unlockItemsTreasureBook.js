import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { SCENE_UNLOCK_ITEMS_TREASURE_BOOK } from "../../sceneNames.js";
import { addImage, loadUnlockItemsAssets } from "../unlockItemsHelper.js";
import { createBook, loadTreasureBookAssets, openChest } from "./unlockItemsTreasureBookHelper.js";

export class UnlockItemsTreasureBookScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_TREASURE_BOOK);
	}

	init(data) {
		super.init(data);
		this.code = data.code;
		this.book = data.book;
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
		loadTreasureBookAssets(this);
	}

	createContent() {
		addImage(this, 0, 0, "background");

		// chest
		const chest = this.add.sprite(752, 917, "unlockitems", "unlock-items/chest0026");
		chest.setOrigin(752 / 1520, 917 / 960);

		// dust
		const dust = this.add.sprite(477, 285, "unlockitems", "unlock-items/dust0001");
		dust.setOrigin(0, 0);
		dust.visible = false;

		// bookCover
		const bookCover = createBook(this);

		// chestFront
		const chestFront = addImage(this, 0, 0, "chestOpen");
		chestFront.visible = false;

		addImage(this, 35, 34, "badge");

		this.chest = chest;
		this.dust = dust;
		this.bookCover = bookCover;
		this.chestFront = chestFront;
		openChest(this);
	}
}
