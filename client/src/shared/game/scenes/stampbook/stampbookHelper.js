import { getDisplayName } from "../../penguin/displayNames.js";
import { showPolaroids } from "./polaroidHelper.js";
import { getStampTotal } from "./stampCounts.js";
import { hideDescription } from "./stampDescription.js";
import { createContents, createTabs, scrollList, showList, showSelectedTab } from "./stampbookLists.js";

export const CONTENTS_PAGE = -1;

export function createStampLists(scene) {
    createTabs(scene, (category) => openCategory(scene, category));
    createContents(scene, (category) => openCategory(scene, category));
}

export function setOwnedStamps(scene, stamps, pins = []) {
    scene.owned = new Set(stamps);
    scene.pins = pins;
    for(const field of scene.coverStamps) {
        field.setText(`Total Stamps ${getStampTotal(scene, scene.book.categories)}`);
    }

    if(scene.inside.visible) {
        showPage(scene, scene.page);
    }
}

function addEmbossedText(scene, container, x, y, text, style, depth) {
    const shadow = scene.add.text(x - depth, y - depth, text, { ...style, color: "#000000" });
    shadow.setAlpha(0.45);

    const glow = scene.add.text(x + depth / 2, y + depth, text, { ...style, color: "#F4B851" });
    glow.setAlpha(0.5);

    const main = scene.add.text(x, y, text, { ...style, color: "#F4B851" });
    container.add([shadow, glow, main]);

    return [shadow, glow, main];
}

export function createCoverText(scene, container, username) {
    scene.coverName = addEmbossedText(scene, container, 262, 678, getDisplayName(username), scene.styles.name, 4);
    const nameBottom = Math.max(...scene.coverName.map((field) => field.y + field.height));

    scene.coverStamps = addEmbossedText(scene, container, nameBottom - 23, 807, "", scene.styles.stamps, 1.3);
    for(const field of scene.coverStamps) {
        field.setOrigin(1, 0);
    }
}

export function showCover(scene) {
    hideDescription(scene);
    scene.cover.visible = true;
    scene.inside.visible = false;
}

export function openBook(scene) {
    scene.prevCurl.setFrame("stampbook/prevCurl");
    scene.startCurl.setFrame("stampbook/startCurl");
    scene.cover.visible = false;
    scene.inside.visible = true;
    showPage(scene, CONTENTS_PAGE);
}

function leavePage(scene, page) {
    if(scene.page === CONTENTS_PAGE) {
        showCover(scene);
        return;
    }

    showPage(scene, page);
}

export function clickStartCurl(scene) {
    leavePage(scene, CONTENTS_PAGE);
}

export function previousPage(scene) {
    leavePage(scene, scene.page - 1);
}

export function nextPage(scene) {
    if(scene.page < scene.book.pages.length - 1) {
        showPage(scene, scene.page + 1);
    }
}

function openCategory(scene, category) {
    showPage(scene, scene.book.pages.indexOf(category));
}

export function scrollPage(scene, direction) {
    scrollList(scene, scene.book.pages[scene.page], direction, (category) => openCategory(scene, category));
}

function setHeader(scene, label, value) {
    scene.insideTotalLabel.setText(label);
    scene.insideTotalValue.setText(value);
    const pageNumber = scene.page - CONTENTS_PAGE + 1;
    scene.insidePageNumber.setText(`Page\n${pageNumber} of ${scene.book.pages.length}`);
}

function showPage(scene, page) {
    const category = scene.book.pages[page];
    const isContents = category == null;

    scene.page = page;
    scene.listPage = 0;
    scene.startCurlLabel.setText(isContents ? "Cover" : "Contents");
    scene.insidePage.setFrame(`stampbook/page/${category?.id ?? 0}`);
    showHeader(scene, !category?.mystery);
    showSelectedTab(scene, category);
    hideDescription(scene);

    scene.contentsView.visible = isContents;
    scene.subView.visible = false;
    scene.stampsView.visible = false;
    scene.pinsView.visible = false;

    if(isContents) {
        setHeader(scene, "Total Stamps:", getStampTotal(scene, scene.book.categories));
        return;
    }

    if(!category.mystery) {
        showCategory(scene, category);
    }
}

function showHeader(scene, visible) {
    for(const piece of [scene.insideLines, scene.insideTotalLabel, scene.insideTotalValue, scene.insidePageNumber]) {
        piece.visible = visible;
    }
}

function showCategory(scene, category) {
    if(category.pins) {
        setHeader(scene, "Your Pins:", scene.pins.length);
        scene.pinsView.visible = true;
        showList(scene, category);
        return;
    }

    const headerFrame = `stampbook/header/${category.id}`;
    const total = getStampTotal(scene, [category]);
    if(category.categories) {
        setHeader(scene, `${category.name} Stamps:`, total);
        scene.subTitle.setText(category.name);
        scene.subHeader.setFrame(headerFrame);
        scene.subView.visible = true;
    }

    if(!category.categories) {
        setHeader(scene, `${category.name}:`, total);
        scene.stampsTitle.setText(category.name);
        scene.stampsHeader.setFrame(headerFrame);
        scene.stampsView.visible = true;
        showPolaroids(scene, category);
    }

    showList(scene, category, (subcategory) => openCategory(scene, subcategory));
}
