import { addButtonStates } from "../buttonHelper.js";
import { showPolaroids } from "./polaroidHelper.js";

export const CONTENTS_PAGE = -1;
const RECENT_PER_PAGE = 4;
const RECENT_ROWS = [[1], [2], [3], [2, 2], [3, 2], [3, 3]];
const RECENT_PAGE_SPOTS = [[120, 73.5], [210, 73.5], [120, 153.5], [210, 153.5]];

export function createBook(data) {
    const categories = [...data.categories, { id: 9001, name: "Pins", pins: true }];

    const pages = [];
    for(const category of categories) {
        pages.push(category, ...(category.categories ?? []));
    }

    pages.push({ id: 10000, mystery: true });

    return { categories, pages };
}

export function countStamps(categories, owned = null) {
    let total = 0;
    for(const category of categories) {
        const stamps = category.stamps ?? [];
        total += owned ? stamps.filter((stamp) => owned.has(stamp.id)).length : stamps.length;
        total += countStamps(category.categories ?? [], owned);
    }

    return total;
}

export function findStamp(categories, id, main = null) {
    for(const category of categories) {
        const stamp = category.stamps?.find((item) => item.id === id);
        if(stamp) {
            return { ...stamp, category: main ?? category.id };
        }

        const found = findStamp(category.categories ?? [], id, main ?? category.id);
        if(found) {
            return found;
        }
    }

    return null;
}

function stampTotal(scene, categories) {
    return `${countStamps(categories, scene.owned)}/${countStamps(categories)}`;
}

export function setOwnedStamps(scene, stamps) {
    scene.owned = new Set(stamps);
    for(const field of scene.coverStamps) {
        field.setText(`Total Stamps ${stampTotal(scene, scene.book.categories)}`);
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
    const name = addEmbossedText(scene, container, 261.9, 678.2, username, scene.styles.name, 4);
    const nameBottom = Math.max(...name.map((field) => field.y + field.height));

    scene.coverStamps = addEmbossedText(scene, container, nameBottom - 22.7, 807.3, "", scene.styles.stamps, 1.3);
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
        setHeader(scene, "Total Stamps:", stampTotal(scene, scene.book.categories));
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

    const total = stampTotal(scene, [category]);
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
    showPolaroids(scene, category);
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
        const x = 58 + (idx % 4) * 176;
        const y = 54 + Math.floor(idx / 4) * 168;

        return createStamp(scene, stamp, x, y, () => [scene.stampsList.x + x - 144, scene.stampsList.y + y - 212]);
    });

    scene.stampsScrollUp.visible = hasPrev;
    scene.stampsScrollDown.visible = hasNext;
    setEnabled(scene.stampsScrollUp, "stampbook/scrollUp", hasPrev);
    setEnabled(scene.stampsScrollDown, "stampbook/scrollDown", hasNext);
}

function createStamp(scene, stamp, x, y, getBoxPosition) {
    const frame = scene.owned.has(stamp.id) ? "stamp" : "stampLocked";
    const image = scene.add.image(x, y, "stampbook", `stampbook/${frame}/${stamp.id}`);
    image.setInteractive({ pixelPerfect: true, useHandCursor: true });

    image.on("pointerover", () => {
        const [boxX, boxY] = getBoxPosition(image);
        showDescription(scene, stamp, boxX, boxY);
    });

    image.on("pointerout", () => {
        hideDescription(scene);
    });

    return image;
}

function showDescription(scene, stamp, x, y) {
    scene.descBox.setPosition(x, y);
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

export function showRecentStamps(scene, ids) {
    const stamps = ids.map((id) => findStamp(scene.book.categories, id)).filter((stamp) => stamp != null);
    if(stamps.length === 0) {
        return;
    }

    scene.recentStamps = stamps;
    scene.recentPage = 0;
    scene.recentCongrats.setText(`Congratulations on earning\n ${stamps.length} ${stamps.length === 1 ? "stamp" : "stamps"}!`);

    const height = stamps.length > 6 ? layoutRecentList(scene) : layoutRecentGrid(scene);
    const bottomHeight = scene.recentBottom.frame.cutHeight;

    scene.recentMiddle.y = scene.recentTop.frame.cutHeight;
    scene.recentMiddle.scaleY = (height - scene.recentMiddle.y - bottomHeight) / scene.recentMiddle.frame.cutHeight;
    scene.recentBottom.y = height - bottomHeight;
    scene.recentBox.setPosition(392, ((480 - height / 2) >> 1) * 2);
    scene.recentView.visible = true;
}

function layoutRecentGrid(scene) {
    const count = scene.recentStamps.length;
    const rows = RECENT_ROWS[count - 1];
    const cols = Math.max(...rows);
    const width = cols * 80 + 10;
    const height = rows.length * 75.5 + 10;

    const spots = [];
    rows.forEach((perRow, row) => {
        const left = 35 + (cols - perRow) * 40;
        for(let i = 0; i < perRow; i++) {
            spots.push([left + i * 80, 32.75 + row * 75.5]);
        }
    });

    scene.recentList.setPosition(Math.floor((367 - width) / 2) * 2, 184);
    scene.recentListBg.setFrame(`recent/list${Math.min(count, 5)}`);
    scene.recentListBg.setPosition(0, 0);
    scene.recentLeft.visible = false;
    scene.recentRight.visible = false;
    fillRecent(scene, scene.recentStamps, spots, 20, 20);

    scene.recentCongrats.y = 184 + height * 2 + 20;

    return scene.recentCongrats.y + scene.recentCongrats.height + 20;
}

function layoutRecentList(scene) {
    scene.recentList.setPosition(36, 220);
    scene.recentListBg.setFrame("recent/listmore");
    scene.recentListBg.setPosition(80, 0);
    scene.recentLeft.setPosition(28.5, 224.5);
    scene.recentRight.setPosition(631.5, 224.5);
    pageRecentList(scene, 0);

    scene.recentCongrats.y = 220 + scene.recentListBg.height + 20;

    return scene.recentCongrats.y + scene.recentCongrats.height + 20;
}

export function pageRecentList(scene, dir) {
    scene.recentPage += dir;
    hideDescription(scene);

    const start = scene.recentPage * RECENT_PER_PAGE;
    fillRecent(scene, scene.recentStamps.slice(start, start + RECENT_PER_PAGE), RECENT_PAGE_SPOTS, 0, 0);
    scene.recentLeft.visible = scene.recentPage > 0;
    scene.recentRight.visible = start + RECENT_PER_PAGE < scene.recentStamps.length;
}

function fillRecent(scene, stamps, spots, offsetX, offsetY) {
    scene.recentItems.removeAll(true);
    scene.recentItems.setPosition(offsetX, offsetY);
    stamps.forEach((stamp, idx) => {
        const [x, y] = spots[idx];
        const image = createStamp(scene, stamp, x * 2, y * 2, (item) => {
            const left = scene.recentBox.x + scene.recentList.x + x * 2 - item.displayWidth + 10;
            const top = scene.recentBox.y + scene.recentList.y + y * 2 - item.displayHeight / 2;

            return [left, top - 140];
        });
        scene.recentItems.add(image);
    });
}

export function closeRecentStamps(scene) {
    hideDescription(scene);
    scene.recentItems.removeAll(true);
    scene.recentView.visible = false;
}
