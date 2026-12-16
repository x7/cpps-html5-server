import Phaser from "phaser";
import { addCareImage } from "./careImageHelper";

const ARROW_Y = 16;
const LEFT_ARROW_X = 12;
const RIGHT_ARROW_X = 1440;
const ARROW_FADE_TIME = 250;
const OVER_TINT = 0x7DDAF0;
const PRESSED_SCALE = 0.9;

const SCROLL_STEP = 10;
const SCROLL_DELAY = 10;

export function createScrollArrows(scene, view, hiddenWidth) {
    const startX = view.itemRow.x;
    const scroll = { itemRow: view.itemRow, startX, endX: startX - hiddenWidth, timer: null };
    scroll.leftArrow = createArrow(scene, scroll, LEFT_ARROW_X, 1);
    scroll.rightArrow = createArrow(scene, scroll, RIGHT_ARROW_X, -1);
    view.add([scroll.leftArrow, scroll.rightArrow]);
    view.once("destroy", () => scroll.timer?.remove());
    showArrows(scene, scroll);
}

function createArrow(scene, scroll, x, direction) {
    const arrow = addCareImage(scene, x, ARROW_Y, "arrow");
    arrow.direction = direction;
    arrow.setScale(direction, 1);
    arrow.setAlpha(0);
    arrow.visible = false;
    arrow.canScroll = false;
    arrow.setInteractive({ useHandCursor: true });
    arrow.on("pointerover", () => arrow.setTint(OVER_TINT));
    arrow.on("pointerout", () => {
        arrow.clearTint();
        stopScrolling(scroll, arrow);
    });

    arrow.on("pointerup", () => stopScrolling(scroll, arrow));
    arrow.on("pointerdown", () => {
        arrow.setScale(direction * PRESSED_SCALE, PRESSED_SCALE);
        scroll.timer = scene.time.addEvent({ delay: SCROLL_DELAY, loop: true, callback: () => scrollItems(scene, scroll, direction) });
    });

    return arrow;
}

function stopScrolling(scroll, arrow) {
    arrow.setScale(arrow.direction, 1);
    scroll.timer?.remove();
    scroll.timer = null;
}

function scrollItems(scene, scroll, direction) {
    scroll.itemRow.x = Phaser.Math.Clamp(scroll.itemRow.x + direction * SCROLL_STEP, scroll.endX, scroll.startX);
    showArrows(scene, scroll);
}

function showArrows(scene, { itemRow, startX, endX, leftArrow, rightArrow }) {
    showArrow(scene, leftArrow, itemRow.x < startX);
    showArrow(scene, rightArrow, itemRow.x > endX);
}

function showArrow(scene, arrow, canScroll) {
    if(arrow.canScroll === canScroll) {
        return;
    }

    arrow.canScroll = canScroll;
    arrow.visible = true;
    scene.tweens.add({
        targets: arrow,
        alpha: canScroll ? 1 : 0,
        duration: ARROW_FADE_TIME,
        onComplete: () => {
            arrow.visible = canScroll;
        }
    });
}
