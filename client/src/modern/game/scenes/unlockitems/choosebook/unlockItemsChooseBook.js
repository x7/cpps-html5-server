import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_BOOK_QUESTION, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, createChestBackground, frameName, goToUnlockScene, loadUnlockItemsAssets } from '../unlockItemsHelper.js';

const BOOKS = [
	[1, 1], [2, 2], [3, 4], [4, 6], [5, 7], [6, 8], [7, 9], [11, 14], [8, 10], [9, 11], [10, 12],
	[12, 15], [13, 16], [14, 17], [15, 18], [16, 19], [17, 20], [18, 21], [19, 22], [20, 23], [21, 24],
	[22, 25], [26, 26], [27, 27], [28, 28], [29, 29], [30, 30], [31, 31], [32, 32], [33, 33], [34, 34],
	[35, 35], [36, 36]
];

const BOOKS_PER_PAGE = 3;
const HOLDER_X = [514, 676, 839];
const HOLDER_Y = 610;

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
			this.scrollBooks(-BOOKS_PER_PAGE);
		});

		this.rightArrow.on("pointerup", () => {
			this.scrollBooks(BOOKS_PER_PAGE);
		});

		this.holders = HOLDER_X.map((x) => this.createHolder(x));
		this.showBooks();
	}

	createHolder(x) {
		const holder = addImage(this, x, HOLDER_Y, "bookHolder1");
		const cover = this.add.image(x, HOLDER_Y, "unlockitems", "unlock-items-books/book1");
		cover.setOrigin(0, 0);
		holder.setInteractive({ useHandCursor: true });

		holder.on("pointerover", () => {
			holder.setFrame(frameName("bookHolder2"));
		});

		holder.on("pointerout", () => {
			holder.setFrame(frameName("bookHolder1"));
		});

		holder.on("pointerup", () => {
			goToUnlockScene(this, SCENE_UNLOCK_ITEMS_BOOK_QUESTION, { bookId: holder.bookId });
		});

		return { holder, cover };
	}

	scrollBooks(dir) {
		const offset = this.offset + dir;
		if(offset < 0 || offset >= BOOKS.length) {
			return;
		}

		this.offset = offset;
		this.showBooks();
	}

	showBooks() {
		this.holders.forEach(({ holder, cover }, idx) => {
			const book = BOOKS[this.offset + idx];
			holder.visible = book != null;
			cover.visible = book != null;
			if(book == null) {
				return;
			}

			holder.bookId = book[1];
			cover.setFrame(`unlock-items-books/book${book[0]}`);
		});

		const hasLeft = this.offset > 0;
		const hasRight = this.offset + BOOKS_PER_PAGE < BOOKS.length;
		this.leftArrow.setFrame(frameName(hasLeft ? "leftArrow2" : "leftArrow1"));
		this.rightArrow.setFrame(frameName(hasRight ? "rightArrow2" : "rightArrow1"));
		this.leftArrow.input.cursor = hasLeft ? "pointer" : "default";
		this.rightArrow.input.cursor = hasRight ? "pointer" : "default";
	}
}
