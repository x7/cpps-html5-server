import { showOverlay } from "./newspaperOverlay.js";
import { PAPER_TOP, showPage } from "./newspaperPaper.js";
import { FAST, canScroll, scrollTo, scrollWithKey } from "./newspaperScroll.js";

const FLIP_TIME = 250;

export function pressKey(scene, key) {
    if(!canScroll(scene) || scene.scrolling) {
        return;
    }

    const actions = {
        ArrowLeft: () => flipPaper(scene),
        ArrowRight: () => flipPaper(scene),
        ArrowUp: () => scrollWithKey(scene, "up"),
        ArrowDown: () => scrollWithKey(scene, "down")
    };

    actions[key]?.();
}

export function flipPaper(scene, onComplete) {
    if(scene.flipping) {
        return;
    }

    scrollTo(scene, PAPER_TOP, FAST, () => {
        turnPage(scene, onComplete);
    });
}

function turnPage(scene, onComplete) {
    scene.flipping = true;
    scene.tweens.add({
        targets: scene.paper,
        scaleX: 0.01,
        duration: FLIP_TIME,
        ease: "Sine.easeIn",
        onComplete: () => {
            showPage(scene, scene.currentPage === "front" ? "back" : "front");
            moveCurlsToOtherSide(scene);
            finishTurn(scene, onComplete);
        }
    });
}

function finishTurn(scene, onComplete) {
    scene.tweens.add({
        targets: scene.paper,
        scaleX: 1,
        duration: FLIP_TIME,
        ease: "Sine.easeOut",
        onComplete: () => {
            scene.flipping = false;
            onComplete?.();
        }
    });
}

function moveCurlsToOtherSide(scene) {
    for(const curl of [scene.topCurl, scene.bottomCurl]) {
        curl.scaleX *= -1;
        curl.x = -curl.x;
    }
}

export function clickContentButton(scene, button) {
    if(scene.flipping || scene.scrolling) {
        return;
    }

    if(button.action === "showOverlay") {
        showOverlay(scene, button.target, button.kind);
        return;
    }

    goToSection(scene, button.target);
}

function goToSection(scene, name) {
    const pageName = Object.keys(scene.newsData.pages).find((page) => findSection(scene, page, name) != null);
    if(pageName == null) {
        return;
    }

    const section = findSection(scene, pageName, name);
    if(pageName === scene.currentPage) {
        scrollToSection(scene, section);
        return;
    }

    flipPaper(scene, () => {
        scrollToSection(scene, section);
    });
}

function findSection(scene, pageName, sectionName) {
    return scene.newsData.pages[pageName].sections.find(({ name }) => name === sectionName);
}

function scrollToSection(scene, section) {
    scrollTo(scene, PAPER_TOP - section.y, FAST, () => {
        flashSection(scene, section);
    });
}

function flashSection(scene, section) {
    const outline = scene.add.rectangle(section.x, section.y, section.width, section.height, 0xffffff, 1);
    outline.setOrigin(0, 0);
    scene.pages[scene.currentPage].add(outline);

    scene.tweens.add({
        targets: outline,
        alpha: 0,
        duration: 1000,
        ease: "Sine.easeOut",
        onComplete: () => {
            outline.destroy();
        }
    });
}
