import { addButtonStates } from "../../buttonHelper.js";
import { clickContentButton, flipPaper } from "./newspaperNavigation.js";
import { addButton, addPiece, getAtlas } from "./newspaperPieces.js";

export const PAPER_TOP = 16;

const PAPER_MIDDLE = 760;
const PAPER_LEFT = -597;
const BORDER_LEFT = -599;
const BORDER_WIDTH = 1198;
const SHADOW_FROM_MIDDLE = 593;
const CURL_FOLD = 400;

export function createPaper(scene) {
    const paper = scene.add.container(PAPER_MIDDLE, PAPER_TOP);
    scene.paper = paper;

    scene.background = addStretchyPiece(scene, "background", { left: 20, right: 54, top: 20, bottom: 22 });
    scene.defaultHeader = addPiece(scene, paper, "defaultHeader", PAPER_LEFT, 142);
    scene.pages = {
        front: createPage(scene, scene.newsData.pages.front),
        back: createPage(scene, scene.newsData.pages.back)
    };

    scene.leftShadow = addPiece(scene, paper, "shadow", -SHADOW_FROM_MIDDLE, 0);
    scene.rightShadow = addPiece(scene, paper, "shadow", SHADOW_FROM_MIDDLE, 0);
    scene.rightShadow.setScale(-1, 1);
    scene.border = addStretchyPiece(scene, "border", { left: 22, right: 22, top: 22, bottom: 32 });

    scene.topCurl = createCurl(scene);
    scene.topCurl.setScale(1, -1);
    scene.bottomCurl = createCurl(scene);
}

function addStretchyPiece(scene, name, corners) {
    const frame = `newspaper/${name}`;
    const piece = scene.add.nineslice(BORDER_LEFT, -2, getAtlas(scene, frame), frame, BORDER_WIDTH, 1000, corners.left, corners.right, corners.top, corners.bottom);
    piece.setOrigin(0, 0);
    scene.paper.add(piece);

    return piece;
}

function createPage(scene, pageData) {
    const page = scene.add.container(PAPER_LEFT, 0);

    for(const section of pageData.sections) {
        addPiece(scene, page, section.name, section.imageX, section.imageY);
    }

    for(const button of pageData.buttons) {
        addButton(scene, page, button.frame, button.x, button.y, () => {
            clickContentButton(scene, button);
        });
    }

    for(const section of pageData.sections.filter(({ top }) => top)) {
        addPiece(scene, page, `${section.name}_top`, section.imageX, section.imageY);
    }

    addPiece(scene, page, pageData.dividers.frame, pageData.dividers.x, pageData.dividers.y);
    page.visible = false;
    scene.paper.add(page);

    return page;
}

function createCurl(scene) {
    const curl = scene.add.image(-PAPER_LEFT + 1, 0, scene.shellKey, "newspaper/curl");
    curl.setOrigin(1, CURL_FOLD / curl.height);
    curl.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(curl, "newspaper/curl");
    scene.paper.add(curl);

    curl.on("pointerup", () => {
        flipPaper(scene);
    });

    return curl;
}

export function showPage(scene, name) {
    for(const [pageName, page] of Object.entries(scene.pages)) {
        page.visible = pageName === name;
    }

    scene.currentPage = name;
    scene.defaultHeader.visible = name === "front";
    setPaperHeight(scene, scene.newsData.pages[name].height);
}

function setPaperHeight(scene, height) {
    const shadowY = height - scene.leftShadow.height;

    scene.background.setSize(BORDER_WIDTH, height);
    scene.border.setSize(BORDER_WIDTH, height);
    scene.leftShadow.y = shadowY;
    scene.rightShadow.y = shadowY;
    scene.bottomCurl.y = height - 2;
    scene.maxScroll = scene.scale.height - height - PAPER_TOP;
}
