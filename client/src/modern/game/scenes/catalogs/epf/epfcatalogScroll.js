import Phaser from "phaser";

export const SCROLL_TOP = 314;
export const SCROLL_BOTTOM = 731;
const SCROLL_STEP = 16.5;

const LIST_TOP = 280;
const LIST_BOTTOM = 765;
const CONTENT_Y = 283;

export function moveScrollBar(scene, y) {
    const handle = scene.scrollBarHandle;
    const { content, rows } = scene.pages[0];
    const lowestY = SCROLL_BOTTOM - handle.height;
    handle.y = Phaser.Math.Clamp(y, SCROLL_TOP, lowestY);

    const progress = (handle.y - SCROLL_TOP) / (lowestY - SCROLL_TOP);
    const scrolled = progress * (content.height - (LIST_BOTTOM - LIST_TOP));
    content.y = CONTENT_Y - scrolled;
    cropToList(content);

    for(const row of rows) {
        moveRow(row, row.y - scrolled);
    }
}

export function stepScrollBar(scene, direction) {
    moveScrollBar(scene, scene.scrollBarHandle.y + SCROLL_STEP * direction);
}

export function setShown(object, shown) {
    object.visible = shown;
    if(object.input != null) {
        object.input.enabled = shown;
    }
}

function moveRow(row, y) {
    row.name.y = y;
    row.button.y = y - 11;
    setShown(row.button, y >= LIST_TOP && y + 30 <= LIST_BOTTOM);
    cropToList(row.name);
}

function cropToList(object) {
    const top = Math.max(0, LIST_TOP - object.y);
    const bottom = Math.min(object.height, LIST_BOTTOM - object.y);

    object.setCrop(0, top, object.width, Math.max(0, bottom - top));
}
