import books from "../../../gamedata/unlockitems/books.json";
import { addImage, frameName, requestBookQuestion } from "../unlockItemsHelper.js";

export const BOOKS_PER_PAGE = 3;
const HOLDER_Y = 610;

export function createHolder(scene, x) {
	const holder = addImage(scene, x, HOLDER_Y, "bookHolder1");
	const cover = scene.add.image(x, HOLDER_Y, "unlockitems", getCoverFrame(books[0]));
	cover.setOrigin(0, 0);
	holder.setInteractive({ useHandCursor: true });

	holder.on("pointerover", () => {
		holder.setFrame(frameName("bookHolder2"));
	});

	holder.on("pointerout", () => {
		holder.setFrame(frameName("bookHolder1"));
	});

	holder.on("pointerup", () => {
		requestBookQuestion(scene, holder.bookId);
	});

	return { holder, cover };
}

export function scrollBooks(scene, direction) {
	const offset = scene.offset + direction;
	if(offset < 0 || offset >= books.length) {
		return;
	}

	scene.offset = offset;
	showBooks(scene);
}

export function showBooks(scene) {
	scene.holders.forEach((bookHolder, holderIndex) => {
		showBook(bookHolder, books[scene.offset + holderIndex]);
	});

	showArrow(scene.leftArrow, "leftArrow", scene.offset > 0);
	showArrow(scene.rightArrow, "rightArrow", scene.offset + BOOKS_PER_PAGE < books.length);
}

function showBook({ holder, cover }, book) {
	holder.visible = book != null;
	cover.visible = book != null;
	if(book == null) {
		return;
	}

	holder.bookId = book.id;
	cover.setFrame(getCoverFrame(book));
}

function showArrow(arrow, name, canScroll) {
	arrow.setFrame(frameName(canScroll ? `${name}2` : `${name}1`));
	arrow.input.cursor = canScroll ? "pointer" : "default";
}

function getCoverFrame(book) {
	return `unlock-items-books/book${book.id}`;
}
