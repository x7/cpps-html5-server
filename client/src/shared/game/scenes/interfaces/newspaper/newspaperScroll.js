import Phaser from "phaser";
import { PAPER_TOP } from "./newspaperPaper.js";

const PIXELS_PER_SECOND = 200;
const SCROLL_ZONE_HEIGHT = 80;

const SLOW = 1;
export const FAST = 4;

export function canScroll(scene) {
    return !scene.flipping && !scene.overlayOpen;
}

function getScrollZone(scene, pointerY) {
    const isNearTop = pointerY < SCROLL_ZONE_HEIGHT;
    const isNearBottom = pointerY > scene.scale.height - SCROLL_ZONE_HEIGHT;
    if(isNearTop && scene.paper.y < PAPER_TOP) {
        return "up";
    }

    if(isNearBottom && scene.paper.y > scene.maxScroll) {
        return "down";
    }

    return null;
}

export function scrollToEnd(scene, direction, speed = FAST) {
    scrollTo(scene, direction === "up" ? PAPER_TOP : scene.maxScroll, speed);
}

export function scrollTo(scene, y, speed, onComplete) {
    const target = Phaser.Math.Clamp(y, scene.maxScroll, PAPER_TOP);
    const distance = Math.abs(target - scene.paper.y);

    scene.tweens.killTweensOf(scene.paper);
    if(distance === 0) {
        finishScroll(scene, onComplete);
        return;
    }

    scene.scrolling = true;
    scene.tweens.add({
        targets: scene.paper,
        y: target,
        duration: distance / (PIXELS_PER_SECOND * speed) * 1000,
        ease: "Sine.easeOut",
        onComplete: () => {
            finishScroll(scene, onComplete);
        }
    });
}

function finishScroll(scene, onComplete) {
    scene.scrolling = false;
    hideScrollButtons(scene);
    onComplete?.();
}

export function stopScrolling(scene) {
    scene.tweens.killTweensOf(scene.paper);
    scene.scrolling = false;
    hideScrollButtons(scene);
}

function showScrollButton(scene, direction) {
    const button = direction === "up" ? scene.scrollUpButton : scene.scrollDownButton;
    button.input.enabled = true;
    scene.tweens.killTweensOf(button);
    scene.tweens.add({ targets: button, alpha: 1, duration: 250 });
}

export function hideScrollButtons(scene) {
    for(const button of [scene.scrollUpButton, scene.scrollDownButton]) {
        button.input.enabled = false;
        scene.tweens.killTweensOf(button);
        scene.tweens.add({ targets: button, alpha: 0, duration: 500 });
    }
}

export function hoverScroll(scene, pointerY) {
    if(!canScroll(scene)) {
        return;
    }

    const zone = getScrollZone(scene, pointerY);
    if(zone === scene.scrollZone) {
        return;
    }

    scene.scrollZone = zone;
    if(zone == null) {
        stopScrolling(scene);
        return;
    }

    showScrollButton(scene, zone);
    scrollToEnd(scene, zone, SLOW);
}

export function scrollWithKey(scene, direction) {
    showScrollButton(scene, direction);
    scrollToEnd(scene, direction);
}
