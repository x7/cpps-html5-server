import { findStamp } from "./stampCounts.js";
import { createStamp, hideDescription } from "./stampDescription.js";

const MOST_WITHOUT_PAGES = 6;
const BOX_MIDDLE = 367;
const GAP = 20;

const GRID_TOP = 184;
const GRID_COLUMNS = 3;
const GRID_COLUMN_WIDTH = 160;
const GRID_ROW_HEIGHT = 151;

const PAGED_TOP = 220;
const PAGED_COLUMNS = 2;
const STAMPS_PER_PAGE = 4;

export function showRecentStamps(scene, stampIds) {
    const stamps = stampIds.map((id) => findStamp(scene.book.categories, id)).filter((stamp) => stamp != null);
    if(stamps.length === 0) {
        return;
    }

    scene.recentStamps = stamps;
    scene.recentPage = 0;
    scene.recentCongrats.setText(`Congratulations on earning\n ${stamps.length} ${stamps.length === 1 ? "stamp" : "stamps"}!`);

    const hasPages = stamps.length > MOST_WITHOUT_PAGES;
    const listBottom = hasPages ? showPagedList(scene) : showStampGrid(scene);
    scene.recentCongrats.y = listBottom + GAP;
    stretchBox(scene, scene.recentCongrats.y + scene.recentCongrats.height + GAP);
    scene.recentView.visible = true;
}

function stretchBox(scene, height) {
    const { recentBox, recentTop, recentMiddle, recentBottom } = scene;
    recentMiddle.y = recentTop.frame.cutHeight;
    recentBottom.y = height - recentBottom.frame.cutHeight;
    recentMiddle.scaleY = (recentBottom.y - recentMiddle.y) / recentMiddle.frame.cutHeight;
    recentBox.setPosition(392, Math.round((scene.scale.height - height) / 2));
}

function showStampGrid(scene) {
    const stamps = scene.recentStamps;
    const columns = stamps.length === 4 ? 2 : Math.min(stamps.length, GRID_COLUMNS);
    const rows = Math.ceil(stamps.length / columns);
    const width = columns * GRID_COLUMN_WIDTH + GAP;
    const height = rows * GRID_ROW_HEIGHT + GAP;

    scene.recentList.setPosition(BOX_MIDDLE - width / 2, GRID_TOP);
    scene.recentListBg.setFrame(`recent/list${Math.min(stamps.length, 5)}`);
    scene.recentListBg.setPosition(0, 0);
    scene.recentLeft.visible = false;
    scene.recentRight.visible = false;

    scene.recentItems.removeAll(true);
    stamps.forEach((stamp, position) => {
        const row = Math.floor(position / columns);
        const column = position % columns;
        const stampsInRow = Math.min(columns, stamps.length - row * columns);
        const fromMiddle = column - (stampsInRow - 1) / 2;
        addRecentStamp(scene, stamp, width / 2 + fromMiddle * GRID_COLUMN_WIDTH, 85 + row * GRID_ROW_HEIGHT);
    });

    return GRID_TOP + height;
}

function showPagedList(scene) {
    scene.recentList.setPosition(36, PAGED_TOP);
    scene.recentListBg.setFrame("recent/listmore");
    scene.recentListBg.setPosition(80, 0);
    scene.recentLeft.setPosition(28, 224);
    scene.recentRight.setPosition(631, 224);
    pageRecentList(scene, 0);

    return PAGED_TOP + scene.recentListBg.height;
}

export function pageRecentList(scene, direction) {
    scene.recentPage += direction;
    hideDescription(scene);

    const firstStamp = scene.recentPage * STAMPS_PER_PAGE;
    const pageEnd = firstStamp + STAMPS_PER_PAGE;
    scene.recentItems.removeAll(true);
    scene.recentStamps.slice(firstStamp, pageEnd).forEach((stamp, position) => {
        const column = position % PAGED_COLUMNS;
        const row = Math.floor(position / PAGED_COLUMNS);
        addRecentStamp(scene, stamp, 240 + column * 180, 147 + row * 160);
    });

    scene.recentLeft.visible = scene.recentPage > 0;
    scene.recentRight.visible = pageEnd < scene.recentStamps.length;
}

function addRecentStamp(scene, stamp, x, y) {
    const stampImage = createStamp(scene, stamp, x, y, (image) => ({
        x: scene.recentBox.x + scene.recentList.x + x - image.displayWidth - 10,
        y: scene.recentBox.y + scene.recentList.y + y - image.displayHeight / 2 - 160
    }));

    scene.recentItems.add(stampImage);
}

export function closeRecentStamps(scene) {
    hideDescription(scene);
    scene.recentItems.removeAll(true);
    scene.recentView.visible = false;
}
