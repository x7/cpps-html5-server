import Phaser from "phaser";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { createScrollBar, showScrollBar } from "./iglooScrollBar";

const LIST_AREA = new Phaser.Geom.Rectangle(1046, 301, 373, 578);
const LIST_PADDING = 9;
const ROW_GAP = 14;
const ROWS_PER_PAGE = 8;
const LIKES_GAP = 10;
const SCROLL_BAR_X = 1452;
const SCROLL_COLORS = { line: 0x8B8B8B, fill: 0xEEEEEE, over: 0xCCCCCC, down: 0xCCCCCC, track: 0xCCCCCC };

export function createIglooList(scene, onRowClick) {
    const parent = scene.iglooTabPane;
    const container = scene.add.container(0, 0);
    parent.addAt(container, parent.getIndex(scene.iglooListSpinner));
    addListMask(scene, container);

    const rows = [];
    for(let i = 0; i <= ROWS_PER_PAGE; i++) {
        rows.push(createRow(scene, container, onRowClick));
    }

    const scrollBar = createScrollBar(scene, parent, {
        x: SCROLL_BAR_X,
        y: LIST_AREA.y,
        length: LIST_AREA.height,
        angle: 90,
        colors: SCROLL_COLORS,
        onScroll: () => drawRows(scene)
    });
    scrollBar.bar.visible = false;

    scene.iglooMapList = { rows, scrollBar, igloos: [] };
}

export function showIglooList(scene, igloos) {
    const list = scene.iglooMapList;
    list.igloos = igloos;
    showScrollBar(list.scrollBar, igloos.length > ROWS_PER_PAGE, ROWS_PER_PAGE / igloos.length, 0);
    drawRows(scene);
}

export function placeLikes(label, likes) {
    likes.x = label.x + label.width + LIKES_GAP;
}

export function showRowIcons(icons, shownIcons) {
    for(const name of Object.keys(icons)) {
        icons[name].visible = shownIcons.includes(name);
    }
}

function addListMask(scene, container) {
    const mask = new Phaser.GameObjects.Rectangle(scene, LIST_AREA.x, LIST_AREA.y, LIST_AREA.width, LIST_AREA.height, 0xFFFFFF);
    mask.setOrigin(0, 0);
    container.enableFilters();
    container.filters.external.addMask(mask);
}

function createRow(scene, parent, onRowClick) {
    const background = copyImage(scene, scene.iglooMyBackground);
    const name = copyText(scene, scene.iglooMyName);
    const likesLabel = copyText(scene, scene.iglooMyLikesLabel);
    const likes = copyText(scene, scene.iglooMyLikes);
    const icons = {
        star: copyImage(scene, scene.iglooMyIcons.star),
        everyone: copyImage(scene, scene.iglooMyIcons.everyone),
        friends: copyImage(scene, scene.iglooMyIcons.friends),
        bestFriends: copyImage(scene, scene.iglooMyIcons.bestFriends)
    };

    const container = scene.add.container(0, 0, [background, name, likesLabel, likes, ...Object.values(icons)]);
    container.visible = false;
    parent.add(container);

    const row = { container, name, likesLabel, likes, icons, owner: null };
    background.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(background, "igloomap/mapListLocalPlayerBackground");
    background.on("pointerup", (pointer) => {
        if(LIST_AREA.contains(pointer.x, pointer.y)) {
            onRowClick(row.owner);
        }
    });

    return row;
}

function drawRows(scene) {
    const { rows, scrollBar, igloos } = scene.iglooMapList;
    const rowHeight = scene.iglooMyBackground.height + ROW_GAP;
    const listHeight = LIST_PADDING + rowHeight * igloos.length;
    const hiddenHeight = Math.max(0, listHeight - LIST_AREA.height);
    const scrolled = scrollBar.bar.visible ? scrollBar.position * hiddenHeight : 0;
    const firstIgloo = Math.floor(scrolled / rowHeight);

    rows.forEach((row, index) => {
        const iglooIndex = firstIgloo + index;
        const y = LIST_AREA.y + LIST_PADDING + iglooIndex * rowHeight - scrolled;
        showRow(scene, row, igloos[iglooIndex], y);
    });
}

function showRow(scene, row, igloo, y) {
    row.container.visible = igloo != null;
    if(igloo == null) {
        return;
    }

    row.container.x = LIST_AREA.x + LIST_PADDING - scene.iglooMyBackground.x;
    row.container.y = y - scene.iglooMyBackground.y;
    row.owner = igloo.username;
    row.name.setText(igloo.displayName);
    row.likes.setText(String(igloo.likes));
    placeLikes(row.likesLabel, row.likes);
    showRowIcons(row.icons, getIglooIcons(igloo));
}

function getIglooIcons(igloo) {
    if(igloo.best) {
        return ["bestFriends", "friends"];
    }

    if(igloo.friend) {
        return ["friends"];
    }

    return ["everyone"];
}

function copyImage(scene, image) {
    const copy = scene.add.image(image.x, image.y, image.texture.key, image.frame.name);
    copy.setOrigin(0, 0);

    return copy;
}

function copyText(scene, text) {
    return scene.add.text(text.x, text.y, text.text, text.style.toJSON());
}
