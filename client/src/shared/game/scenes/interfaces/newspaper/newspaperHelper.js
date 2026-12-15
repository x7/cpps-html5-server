import Phaser from "phaser";
import { addButtonStates } from "../../buttonHelper.js";

function atlasFor(scene, frame) {
    if(scene.issueKey && scene.textures.get(scene.issueKey).has(frame)) {
        return scene.issueKey;
    }

    return scene.shellKey;
}

function addImage(scene, parent, frame, x, y) {
    const image = scene.add.image(x, y, atlasFor(scene, `newspaper/${frame}`), `newspaper/${frame}`);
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
    const slice = scene.add.nineslice(data.x, data.y, atlasFor(scene, `newspaper/${frame}`), `newspaper/${frame}`, data.width, 1000, insets.left, insets.right, insets.top, insets.bottom);
    slice.setOrigin(0, 0);
    parent.add(slice);

    return slice;
}

export function createPaper(scene) {
    const paper = scene.add.container(scene.newsData.paper.x, scene.newsData.paper.y);
    const shadow = scene.newsData.shadow;

    scene.background = addNineSlice(scene, paper, "background", scene.newsData.background);
    scene.defaultHeader = addImage(scene, paper, "defaultHeader", scene.newsData.defaultHeader.x, scene.newsData.defaultHeader.y);

    scene.pages = {};
    for(const name in scene.newsData.pages) {
        scene.pages[name] = createPage(scene, paper, scene.newsData.pages[name]);
    }

    scene.leftShadow = addImage(scene, paper, "shadow", -shadow.x, 0);
    scene.rightShadow = addImage(scene, paper, "shadow", shadow.x, 0);
    scene.rightShadow.setScale(-1, 1);

    scene.border = addNineSlice(scene, paper, "border", scene.newsData.border);

    scene.topCurl = createCurl(scene, paper);
    scene.topCurl.setScale(1, -1);
    scene.bottomCurl = createCurl(scene, paper);

    scene.paper = paper;
}

function createPage(scene, paper, data) {
    const page = scene.add.container(scene.newsData.paper.pageX, 0);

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
    const curl = scene.add.image(scene.newsData.curl.x, 0, scene.shellKey, "newspaper/curl");
    curl.setOrigin(1, scene.newsData.curl.originY / curl.height);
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
    setPaperHeight(scene, scene.newsData.pages[name].height);
}

function setPaperHeight(scene, height) {
    const shadowY = height - scene.newsData.shadow.height;

    scene.background.setSize(scene.newsData.background.width, height);
    scene.border.setSize(scene.newsData.border.width, height);
    scene.leftShadow.y = shadowY;
    scene.rightShadow.y = shadowY;
    scene.bottomCurl.y = height - 2;
    scene.maxScroll = 960 - height - scene.newsData.paper.y;
}

export function canScroll(scene) {
    return !scene.flipping && !scene.overlayOpen;
}

export function getScrollZone(scene, y) {
    if(y < scene.newsData.paper.hotspot && scene.paper.y < scene.newsData.paper.y) {
        return "up";
    }

    if(y > 960 - scene.newsData.paper.hotspot && scene.paper.y > scene.maxScroll) {
        return "down";
    }

    return null;
}

export function getScrollTarget(scene, zone) {
    if(zone === "up") {
        return scene.newsData.paper.y;
    }

    return scene.maxScroll;
}

export function clampScroll(scene, y) {
    return Phaser.Math.Clamp(y, scene.maxScroll, scene.newsData.paper.y);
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
        duration: distance / scene.newsData.paper.scrollSpeed / speed * 1000,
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

    scrollTo(scene, scene.newsData.paper.y, 4, () => {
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
        duration: scene.newsData.paper.flipDuration,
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
        duration: scene.newsData.paper.flipDuration,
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

function findSection(scene, name) {
    for(const pageName in scene.newsData.pages) {
        for(const section of scene.newsData.pages[pageName].sections) {
            if(section.name === name) {
                return { page: pageName, section: section };
            }
        }
    }

    return null;
}

function linkTo(scene, target) {
    const found = findSection(scene, target);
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
    scrollTo(scene, scene.newsData.paper.y - section.y, 4, () => {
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

    const data = scene.newsData.overlays[target];
    const overlay = createOverlay(scene);

    addImage(scene, overlay, data.image.frame, data.image.x, data.image.y);
    if(data.closeArea) {
        const area = data.closeArea;
        const closeArea = scene.add.zone(area.x, area.y, area.width, area.height);
        closeArea.setOrigin(0, 0);
        closeArea.setInteractive({ useHandCursor: true });
        overlay.add(closeArea);

        closeArea.on("pointerup", () => {
            closeOverlay(scene);
        });
    }

    if(data.closeButton) {
        addButton(scene, overlay, data.closeButton, () => {
            closeOverlay(scene);
        });
    }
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

    addImage(scene, comments, scene.newsData.form.comments.frame, scene.newsData.form.comments.x, scene.newsData.form.comments.y);
    addButton(scene, comments, scene.newsData.form.close, () => {
        closeOverlay(scene);
    });
    addButton(scene, comments, scene.newsData.form.send, () => {
        sendSubmission(scene, comments, done);
    });
    addImage(scene, comments, scene.newsData.form.commentsTop.frame, scene.newsData.form.commentsTop.x, scene.newsData.form.commentsTop.y);

    addImage(scene, done, scene.newsData.form.done.frame, scene.newsData.form.done.x, scene.newsData.form.done.y);
    addButton(scene, done, scene.newsData.form.ok, () => {
        closeOverlay(scene);
    });
    addImage(scene, done, scene.newsData.form.doneTop.frame, scene.newsData.form.doneTop.x, scene.newsData.form.doneTop.y);
    done.visible = false;

    overlay.add([comments, done]);
    scene.formInput = createFormInput(scene);
}

function createFormInput(scene) {
    const input = scene.newsData.form.input;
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
