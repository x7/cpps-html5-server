import { setContainerInput } from '../../../../shared/game/scenes/buttonHelper.js';

export function turnBookPage(book, step) {
    const page = Math.min(Math.max(book.page + step, 1), book.count);
    const inside = page > 1 && page < book.count;
    book.page = page;

    showBookPart(book.cover, page === 1);
    showBookPart(book.back, page === book.count);
    showBookPart(book.spread, inside);
    if(inside) {
        book.art.setFrame(`${book.name}/page${page}`);
    }
}

function showBookPart(part, shown) {
    part.visible = shown;
    setContainerInput(part, shown);
    if(shown) {
        return;
    }

    for(const child of part.list) {
        child.emit("pointerout");
    }
}
