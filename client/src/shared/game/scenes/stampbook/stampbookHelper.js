import { addButtonStates } from "../buttonHelper.js";

export const CONTENTS_PAGE = -1;

export function createBook(data) {
    const categories = [...data.categories, { id: 9001, name: "Pins", pins: true }];

    const pages = [];
    for(const category of categories) {
        pages.push(category, ...(category.categories ?? []));
    }

    pages.push({ id: 10000, mystery: true });

    return { categories: categories, pages: pages, total: countStamps(categories) };
}

function countStamps(categories) {
    let total = 0;
    for(const category of categories) {
        total += (category.stamps?.length ?? 0) + countStamps(category.categories ?? []);
    }

    return total;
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
    const name = addEmbossedText(scene, container, 261.9, 678.2, username, scene.styles.name, 4);
    const nameBottom = Math.max(...name.map((field) => field.y + field.height));

    // TODO: real stamp count once collecting is in
    const stamps = addEmbossedText(scene, container, nameBottom - 22.7, 807.3, `Total Stamps 0/${scene.book.total}`, scene.styles.stamps, 1.3);
    for(const field of stamps) {
        field.setOrigin(1, 0);
    }
}

export function showCover(scene) {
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

function createListButton(scene, category, x, y) {
    const icon = scene.add.image(29.9, 27.9, "stampbook", `stampbook/iconFaded/${category.id}`);
    const label = scene.add.text(72.6, scene.listLabelY, category.name, { ...scene.styles.list, color: "#5E5E5E" });
    label.setScale(1.035);

    const hit = scene.add.zone(0, -2, label.x + label.displayWidth + 20, 60);
    hit.setOrigin(0, 0);
    hit.setInteractive({ useHandCursor: true });

    hit.on("pointerover", () => {
        icon.setFrame(`stampbook/icon/${category.id}`);
        label.setColor("#333333");
    });

    hit.on("pointerout", () => {
        icon.setFrame(`stampbook/iconFaded/${category.id}`);
        label.setColor("#5E5E5E");
    });

    hit.on("pointerup", () => {
        openCategory(scene, category);
    });

    return scene.add.container(x, y, [hit, icon, label]);
}

export function createContents(scene) {
    scene.book.categories.forEach((category, idx) => {
        const x = 186.2 + (idx % 2) * 399.1;
        const y = 213.9 + Math.floor(idx / 2) * 80;
        scene.contentsView.add(createListButton(scene, category, x, y));
    });
}

export function createTabs(scene) {
    scene.tabs = new Map();
    scene.book.categories.forEach((category, idx) => {
        const y = 241 + idx * 83.2;
        const iconFrame = `stampbook/tabIcon/${category.id}`;

        const tab = scene.add.image(1433, y, "stampbook", "stampbook/tab");
        tab.setOrigin(0, 0);
        tab.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(tab, "stampbook/tab");

        const icon = scene.add.image(1465.4, y + 42, "stampbook", iconFrame);
        scene.inside.add([tab, icon]);
        scene.tabs.set(category, tab);

        tab.on("pointerover", () => {
            icon.setFrame(`stampbook/tabIconOver/${category.id}`);
        });

        tab.on("pointerout", () => {
            icon.setFrame(iconFrame);
        });

        tab.on("pointerup", () => {
            icon.setFrame(iconFrame);
            openCategory(scene, category);
        });
    });
}

function setEnabled(button, frame, enabled) {
    button.setFrame(frame);
    if(!enabled) {
        button.disableInteractive();
        return;
    }

    button.setInteractive();
}

function setHeader(scene, label, value) {
    scene.insideTotalLabel.setText(label);
    scene.insideTotalValue.setText(value);
    scene.insidePageNumber.setText(`Page\n${scene.page + 2} of ${scene.book.pages.length}`);
}

function showPage(scene, page) {
    const category = scene.book.pages[page];
    const showHeader = !category?.mystery;

    scene.page = page;
    scene.listPage = 0;
    scene.startCurlLabel.setText(category ? "Contents" : "Cover");
    scene.insidePage.setFrame(`stampbook/page/${category?.id ?? 0}`);
    scene.insideLines.visible = showHeader;
    scene.insideTotalLabel.visible = showHeader;
    scene.insideTotalValue.visible = showHeader;
    scene.insidePageNumber.visible = showHeader;
    scene.contentsView.visible = !category;
    scene.subView.visible = false;
    scene.stampsView.visible = false;
    scene.pinsView.visible = false;
    hideDescription(scene);

    for(const [tabCategory, tab] of scene.tabs) {
        setEnabled(tab, tabCategory === category ? "stampbook/tabSelected" : "stampbook/tab", tabCategory !== category);
    }

    if(!category) {
        setHeader(scene, "Total Stamps:", `0/${scene.book.total}`);
        return;
    }

    if(category.pins) {
        setHeader(scene, "Your Pins:", "0");
        scene.pinsView.visible = true;

        return;
    }

    if(category.mystery) {
        return;
    }

    const total = `0/${countStamps([category])}`;
    if(category.categories) {
        setHeader(scene, `${category.name} Stamps:`, total);
        scene.subTitle.setText(category.name);
        scene.subHeader.setFrame(`stampbook/header/${category.id}`);
        scene.subView.visible = true;
        fillList(scene);

        return;
    }

    setHeader(scene, `${category.name}:`, total);
    scene.stampsTitle.setText(category.name);
    scene.stampsHeader.setFrame(`stampbook/header/${category.id}`);
    scene.stampsPolaroidNote.visible = category.polaroid != null;
    scene.stampsPolaroidHover.visible = category.polaroid != null;
    scene.stampsPolaroidCount.setText(category.polaroid ?? "");
    scene.stampsView.visible = true;
    fillList(scene);
}

export function scrollList(scene, dir) {
    scene.listPage += dir;
    hideDescription(scene);
    fillList(scene);
}

function fillPage(scene, list, items, perPage, createItem) {
    const start = scene.listPage * perPage;

    list.removeAll(true);
    items.slice(start, start + perPage).forEach((item, idx) => {
        list.add(createItem(item, idx));
    });

    return start + perPage < items.length;
}

function fillList(scene) {
    const category = scene.book.pages[scene.page];
    const hasPrev = scene.listPage > 0;

    if(category.categories) {
        const hasNext = fillPage(scene, scene.subList, category.categories, 15, (sub, idx) => {
            return createListButton(scene, sub, (idx % 3) * 358, Math.floor(idx / 3) * 90);
        });

        scene.subScrollUp.visible = hasPrev || hasNext;
        scene.subScrollDown.visible = hasPrev || hasNext;
        setEnabled(scene.subScrollUp, "stampbook/scrollUp", hasPrev);
        setEnabled(scene.subScrollDown, "stampbook/scrollDown", hasNext);

        return;
    }

    const hasNext = fillPage(scene, scene.stampsList, category.stamps, 16, (stamp, idx) => {
        return createStamp(scene, stamp, 58 + (idx % 4) * 176, 54 + Math.floor(idx / 4) * 168);
    });

    scene.stampsScrollUp.visible = hasPrev;
    scene.stampsScrollDown.visible = hasNext;
    setEnabled(scene.stampsScrollUp, "stampbook/scrollUp", hasPrev);
    setEnabled(scene.stampsScrollDown, "stampbook/scrollDown", hasNext);
}

function createStamp(scene, stamp, x, y) {
    const image = scene.add.image(x, y, "stampbook", `stampbook/stampLocked/${stamp.id}`);
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });

    image.on("pointerover", () => {
        showDescription(scene, stamp, scene.stampsList.x + x, scene.stampsList.y + y);
    });

    image.on("pointerout", () => {
        hideDescription(scene);
    });

    return image;
}

function showDescription(scene, stamp, x, y) {
    scene.descBox.setPosition(x - 144, y - 212);
    scene.descTitle.setText(stamp.name);

    const width = Math.max(scene.descTitle.width + 100, 256);
    scene.descText.setWordWrapWidth(width - 8);
    scene.descText.setText(stamp.description);

    let right = width - 17;
    if(stamp.member) {
        right += scene.descBadge.frame.cutWidth;
    }

    scene.descRight.x = right;
    scene.descBadge.x = right;
    scene.descBadge.visible = stamp.member;
    scene.descMiddle.scaleX = (right - 110) / 2;
    scene.descBox.visible = true;
}

function hideDescription(scene) {
    scene.descBox.visible = false;
}
