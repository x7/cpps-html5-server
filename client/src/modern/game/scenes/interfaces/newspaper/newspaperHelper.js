import Phaser from "phaser";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import newspaperData from "../../../gamedata/interfaces/newspaper.json";

const paperData = newspaperData.paper;
const pageData = newspaperData.pages;
const formData = newspaperData.form;

function addImage(scene, parent, frame, x, y) {
    const image = scene.add.image(x, y, "newspaper", `newspaper/${frame}`);
    image.setOrigin(0, 0);
    parent.add(image);

    return image;
}

function addButton(scene, parent, data, onClick) {
    const button = addImage(scene, parent, data.frame, data.x, data.y);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, `newspaper/${data.frame}`);
    button.on("pointerup", onClick);

    return button;
}

function addNineSlice(scene, parent, frame, data) {
    const insets = data.insets;
    const slice = scene.add.nineslice(data.x, data.y, "newspaper", `newspaper/${frame}`, data.width, 1000, insets.left, insets.right, insets.top, insets.bottom);
    slice.setOrigin(0, 0);
    parent.add(slice);

    return slice;
}

export function createPaper(scene) {
    const paper = scene.add.container(paperData.x, paperData.y);
    const shadow = newspaperData.shadow;

    scene.background = addNineSlice(scene, paper, "background", newspaperData.background);
    scene.defaultHeader = addImage(scene, paper, "defaultHeader", newspaperData.defaultHeader.x, newspaperData.defaultHeader.y);

    scene.pages = {};
    for(const name in pageData) {
        scene.pages[name] = createPage(scene, paper, pageData[name]);
    }

    scene.leftShadow = addImage(scene, paper, "shadow", -shadow.x, 0);
    scene.rightShadow = addImage(scene, paper, "shadow", shadow.x, 0);
    scene.rightShadow.setScale(-1, 1);

    scene.border = addNineSlice(scene, paper, "border", newspaperData.border);

    scene.topCurl = createCurl(scene, paper);
    scene.topCurl.setScale(1, -1);
    scene.bottomCurl = createCurl(scene, paper);

    scene.paper = paper;
}

function createPage(scene, paper, data) {
    const page = scene.add.container(paperData.pageX, 0);

    for(const section of data.sections) {
        addImage(scene, page, section.name, section.imageX, section.imageY);
    }

    for(const button of data.buttons) {
        addButton(scene, page, button, () => {
            clickContentButton(scene, button);
        });
    }

    for(const section of data.sections) {
        if(section.top) {
            addImage(scene, page, `${section.name}_top`, section.imageX, section.imageY);
        }
    }

    addImage(scene, page, data.dividers.frame, data.dividers.x, data.dividers.y);
    page.visible = false;
    paper.add(page);

    return page;
}

function createCurl(scene, paper) {
    const curl = scene.add.image(newspaperData.curl.x, 0, "newspaper", "newspaper/curl");
    curl.setOrigin(1, newspaperData.curl.originY / curl.height);
    curl.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(curl, "newspaper/curl");
    paper.add(curl);

    curl.on("pointerup", () => {
        scrollToTopAndFlip(scene, null);
    });

    return curl;
}

export function showPage(scene, name) {
    for(const pageName in scene.pages) {
        scene.pages[pageName].visible = pageName === name;
    }

    scene.currentPage = name;
    scene.defaultHeader.visible = name === "front";
    setPaperHeight(scene, pageData[name].height);
}

function setPaperHeight(scene, height) {
    const shadowY = height - newspaperData.shadow.height;

    scene.background.setSize(newspaperData.background.width, height);
    scene.border.setSize(newspaperData.border.width, height);
    scene.leftShadow.y = shadowY;
    scene.rightShadow.y = shadowY;
    scene.bottomCurl.y = height - 2;
    scene.maxScroll = 960 - height - paperData.y;
}

export function canScroll(scene) {
    return !scene.flipping && !scene.overlayOpen;
}

export function getScrollZone(scene, y) {
    if(y < paperData.hotspot && scene.paper.y < paperData.y) {
        return "up";
    }

    if(y > 960 - paperData.hotspot && scene.paper.y > scene.maxScroll) {
        return "down";
    }

    return null;
}

export function getScrollTarget(scene, zone) {
    if(zone === "up") {
        return paperData.y;
    }

    return scene.maxScroll;
}

export function clampScroll(scene, y) {
    return Phaser.Math.Clamp(y, scene.maxScroll, paperData.y);
}

export function scrollTo(scene, y, speed, onComplete) {
    const target = clampScroll(scene, y);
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
        duration: distance / paperData.scrollSpeed / speed * 1000,
        ease: "Sine.easeOut",
        onComplete: () => {
            finishScroll(scene, onComplete);
        }
    });
}

function finishScroll(scene, onComplete) {
    scene.scrolling = false;
    hideScrollButtons(scene);

    if(onComplete) {
        onComplete();
    }
}

export function stopScrolling(scene) {
    scene.tweens.killTweensOf(scene.paper);
    scene.scrolling = false;
    hideScrollButtons(scene);
}

export function showScrollButton(scene, button) {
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

export function scrollToTopAndFlip(scene, onComplete) {
    if(scene.flipping) {
        return;
    }

    scrollTo(scene, paperData.y, 4, () => {
        flipPage(scene, onComplete);
    });
}

function getOtherPage(scene) {
    if(scene.currentPage === "front") {
        return "back";
    }

    return "front";
}

function flipPage(scene, onComplete) {
    const nextPage = getOtherPage(scene);

    scene.flipping = true;
    scene.tweens.add({
        targets: scene.paper,
        scaleX: 0.01,
        duration: paperData.flipDuration,
        ease: "Sine.easeIn",
        onComplete: () => {
            showPage(scene, nextPage);
            toggleCurls(scene);
            finishFlip(scene, onComplete);
        }
    });
}

function finishFlip(scene, onComplete) {
    scene.tweens.add({
        targets: scene.paper,
        scaleX: 1,
        duration: paperData.flipDuration,
        ease: "Sine.easeOut",
        onComplete: () => {
            scene.flipping = false;

            if(onComplete) {
                onComplete();
            }
        }
    });
}

function toggleCurls(scene) {
    for(const curl of [scene.topCurl, scene.bottomCurl]) {
        curl.scaleX *= -1;
        curl.x = -curl.x;
    }
}

function clickContentButton(scene, button) {
    if(scene.flipping || scene.scrolling) {
        return;
    }

    if(button.action === "showOverlay") {
        showOverlay(scene, button.target);
        return;
    }

    linkTo(scene, button.target);
}

function findSection(name) {
    for(const pageName in pageData) {
        for(const section of pageData[pageName].sections) {
            if(section.name === name) {
                return { page: pageName, section: section };
            }
        }
    }

    return null;
}

function linkTo(scene, target) {
    const found = findSection(target);
    if(found == null) {
        return;
    }

    if(found.page === scene.currentPage) {
        scrollToSection(scene, found.section);
        return;
    }

    scrollToTopAndFlip(scene, () => {
        scrollToSection(scene, found.section);
    });
}

function scrollToSection(scene, section) {
    scrollTo(scene, paperData.y - section.y, 4, () => {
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

function createOverlay(scene) {
    const overlay = scene.add.container(0, 0);

    const backdrop = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.5);
    backdrop.setOrigin(0, 0);
    backdrop.setInteractive();
    overlay.add(backdrop);

    scene.overlay = overlay;
    scene.overlayOpen = true;

    return overlay;
}

function showOverlay(scene, target) {
    if(target === "submitYourContentForm") {
        showForm(scene);
        return;
    }

    const data = newspaperData.overlays[target];
    const area = data.closeArea;
    const overlay = createOverlay(scene);

    addImage(scene, overlay, data.image.frame, data.image.x, data.image.y);

    const closeArea = scene.add.zone(area.x, area.y, area.width, area.height);
    closeArea.setOrigin(0, 0);
    closeArea.setInteractive({ useHandCursor: true });
    overlay.add(closeArea);

    closeArea.on("pointerup", () => {
        closeOverlay(scene);
    });

    addButton(scene, overlay, data.closeButton, () => {
        closeOverlay(scene);
    });
}

function closeOverlay(scene) {
    if(scene.formInput) {
        scene.formInput.destroy();
        scene.formInput = null;
    }

    scene.overlay.destroy();
    scene.overlay = null;
    scene.overlayOpen = false;
}

function showForm(scene) {
    const overlay = createOverlay(scene);
    const comments = scene.add.container(0, 0);
    const done = scene.add.container(0, 0);

    addImage(scene, comments, formData.comments.frame, formData.comments.x, formData.comments.y);
    addButton(scene, comments, formData.close, () => {
        closeOverlay(scene);
    });
    addButton(scene, comments, formData.send, () => {
        sendSubmission(scene, comments, done);
    });
    addImage(scene, comments, formData.commentsTop.frame, formData.commentsTop.x, formData.commentsTop.y);

    addImage(scene, done, formData.done.frame, formData.done.x, formData.done.y);
    addButton(scene, done, formData.ok, () => {
        closeOverlay(scene);
    });
    addImage(scene, done, formData.doneTop.frame, formData.doneTop.x, formData.doneTop.y);
    done.visible = false;

    overlay.add([comments, done]);
    scene.formInput = createFormInput(scene);
}

function createFormInput(scene) {
    const input = formData.input;
    const textBox = scene.add.dom(input.x, input.y, "textarea", {
        width: `${input.width}px`,
        height: `${input.height}px`,
        background: "#ffffff",
        border: "2px solid #000000",
        boxSizing: "border-box",
        padding: "4px",
        outline: "none",
        resize: "none",
        fontFamily: "Arial",
        fontSize: "32px",
        color: "#000000"
    });
    textBox.setOrigin(0, 0);
    textBox.node.maxLength = input.maxLength;

    return textBox;
}

// TODO: send the submission to the server once there is somewhere to store it
function sendSubmission(scene, comments, done) {
    comments.visible = false;
    scene.formInput.setVisible(false);
    done.visible = true;
}
