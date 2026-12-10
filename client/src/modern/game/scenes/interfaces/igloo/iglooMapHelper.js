import Phaser from "phaser";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { closeHint, showHint } from "../../hintHelper";
import { sendGetIglooListPacket } from "../../../../network/packets/world/iglooPacket";
import { createScrollBar, showScrollBar } from "./iglooScrollBar";
import { SCENE_INTERFACE_IGLOO_MAP, SCENE_MAP } from "../../sceneNames";

const TABS = [
    { label: "Popular", list: "open", compare: compareLikes },
    { label: "Friends", list: "friends", compare: compareFriends },
    { label: "Everyone", list: "open", compare: compareNames }
];

const PANE = new Phaser.Geom.Rectangle(1046.4, 301.1, 373.3, 578.2);
const ROW = { x: 10.1, y: 10.1, height: 81.15 };
const LOCAL_ROW = { x: 1065.5, y: 136.5 };
const ROWS_PER_PAGE = 8;
const ROW_POOL = ROWS_PER_PAGE + 1;
const LIKES_GAP = 10;
const HINT_OFFSET = 56;

const SCROLL_BAR = { x: 1452.2, angle: 90 };
const SCROLL_COLORS = { line: 0x8B8B8B, fill: 0xEEEEEE, over: 0xCCCCCC, down: 0xCCCCCC, track: 0xCCCCCC };

const ICON_STAR = 0;
const ICON_EVERYONE = 1;
const ICON_FRIENDS = 2;
const ICON_BEST_FRIENDS = 3;

export function setupIglooMap(scene) {
    scene.iglooMapItems = null;
    scene.iglooMapShown = [];
    scene.iglooMapSpots = [];
    scene.iglooMapTab = 0;
    scene.iglooListSpinner.stop();
    scene.iglooListSpinner.visible = false;

    scene.iglooMyName.setText(ClientPenguin.getClient().getUsername());
    scene.iglooMyLikes.setText("");
    scene.iglooMyPopulation.visible = false;
    for(const icon of scene.iglooMyStatusIcons) {
        icon.visible = false;
    }

    setRowIcons(scene.iglooMyIcons, [ICON_STAR]);
    placeLikes(scene.iglooMyLikesLabel, scene.iglooMyLikes);

    scene.iglooTabLabels.forEach((label, idx) => {
        label.setText(TABS[idx].label);
    });

    scene.iglooSpots.forEach((spot, idx) => {
        setupSpot(scene, spot, idx);
    });

    createIglooList(scene);
    showSelectedTab(scene);
    sendGetIglooListPacket();
}

export function showIglooMapList(scene, packet) {
    const username = ClientPenguin.getClient().getUsername();

    scene.iglooMyLikes.setText(String(packet.likes));
    scene.iglooMapItems = {
        open: packet.igloos.filter((igloo) => igloo.name !== username),
        friends: packet.friends
    };

    scene.iglooMapSpots = scene.iglooMapItems.open.slice(0, scene.iglooSpots.length);
    scene.iglooSpots.forEach((spot, idx) => {
        spot.visible = idx < scene.iglooMapSpots.length;
    });

    scene.iglooProgress.stop();
    scene.iglooProgress.visible = false;
    showIglooTab(scene);
}

export function selectIglooMapTab(scene, tab) {
    scene.iglooMapTab = tab;
    showSelectedTab(scene);
    if(scene.iglooMapItems == null) {
        return;
    }

    showIglooTab(scene);
}

export function joinIglooSpot(scene, idx) {
    const item = scene.iglooMapSpots[idx];
    if(item == null) {
        return;
    }

    joinIgloo(scene, item.name);
}

export function joinMyIgloo(scene) {
    const client = ClientPenguin.getClient();
    if(client.getCurrentRoom() === getIglooRoom(client.getUsername())) {
        closeIglooMap(scene, true);
        return;
    }

    joinIgloo(scene, client.getUsername());
}

export function closeIglooMap(scene, closeMap = false) {
    scene.sceneManager.stop(SCENE_INTERFACE_IGLOO_MAP);
    if(!closeMap) {
        return;
    }

    scene.sceneManager.stop(SCENE_MAP);
}

function joinIgloo(scene, username) {
    closeIglooMap(scene, true);
    onJoinRoomTrigger(getIglooRoom(username));
}

function setupSpot(scene, spot, idx) {
    spot.visible = false;
    spot.on("pointerover", () => {
        const center = spot.getCenter();
        showHint(scene, scene.iglooMapSpots[idx]?.name ?? "", center.x, center.y - HINT_OFFSET);
    });

    spot.on("pointerout", () => {
        closeHint(scene);
    });
}

function showSelectedTab(scene) {
    const tab = scene.iglooTabs[scene.iglooMapTab];
    scene.iglooSelectedTab.x = tab.x - scene.iglooTabs[0].x;
    scene.iglooSelectedTabLabel.setText(TABS[scene.iglooMapTab].label);
}

function showIglooTab(scene) {
    const tab = TABS[scene.iglooMapTab];
    const items = [...scene.iglooMapItems[tab.list]];
    scene.iglooMapShown = items.sort(tab.compare).map((item) => ({ ...item, icons: getItemIcons(item) }));

    const list = scene.iglooMapList;
    const scrolls = scene.iglooMapShown.length > ROWS_PER_PAGE;
    showScrollBar(list.bar, scrolls, ROWS_PER_PAGE / scene.iglooMapShown.length, 0);
    drawRows(scene);
}

function getItemIcons(item) {
    if(item.best) {
        return [ICON_BEST_FRIENDS, ICON_FRIENDS];
    }

    if(item.friend) {
        return [ICON_FRIENDS];
    }

    return [ICON_EVERYONE];
}

function createIglooList(scene) {
    const parent = scene.iglooTabPane;
    const rows = scene.add.container(0, 0);
    parent.addAt(rows, parent.getIndex(scene.iglooListSpinner));

    const mask = new Phaser.GameObjects.Rectangle(scene, PANE.x, PANE.y, PANE.width, PANE.height, 0xFFFFFF);
    mask.setOrigin(0, 0);
    rows.enableFilters();
    rows.filters.external.addMask(mask);

    const pool = [];
    for(let idx = 0; idx < ROW_POOL; idx++) {
        pool.push(createRow(scene, rows));
    }

    const bar = createScrollBar(scene, parent, {
        x: SCROLL_BAR.x,
        y: PANE.y,
        length: PANE.height,
        angle: SCROLL_BAR.angle,
        colors: SCROLL_COLORS,
        onScroll: () => drawRows(scene)
    });
    bar.bar.visible = false;

    scene.iglooMapList = { rows, mask, pool, bar };
}

function createRow(scene, parent) {
    const background = copyImage(scene, scene.iglooMyBackground);
    const name = copyText(scene, scene.iglooMyName);
    const likesLabel = copyText(scene, scene.iglooMyLikesLabel);
    const likes = copyText(scene, scene.iglooMyLikes);
    const icons = scene.iglooMyIcons.map((icon) => copyImage(scene, icon));

    const container = scene.add.container(0, 0, [background, name, likesLabel, likes, ...icons]);
    container.visible = false;
    parent.add(container);

    const row = { container, background, name, likesLabel, likes, icons, item: null };
    background.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(background, "igloomap/mapListLocalPlayerBackground");
    background.on("pointerup", (pointer) => {
        if(row.item == null || !PANE.contains(pointer.x, pointer.y)) {
            return;
        }

        joinIgloo(scene, row.item.name);
    });

    return row;
}

function drawRows(scene) {
    const list = scene.iglooMapList;
    const items = scene.iglooMapShown;
    const position = list.bar.bar.visible ? list.bar.position : 0;
    const overflow = Math.max(0, ROW.height * items.length + ROW.y - PANE.height);
    const offset = ROW.y - position * overflow;
    const first = Math.max(0, Math.floor((ROW.y - offset) / ROW.height));

    list.pool.forEach((row, idx) => {
        const index = first + idx;
        showRow(row, items[index], offset + index * ROW.height);
    });
}

function showRow(row, item, y) {
    row.item = item ?? null;
    row.container.visible = item != null;
    if(item == null) {
        return;
    }

    row.container.x = PANE.x + ROW.x - LOCAL_ROW.x;
    row.container.y = PANE.y + y - LOCAL_ROW.y;
    row.name.setText(item.name);
    row.likes.setText(String(item.likes));
    placeLikes(row.likesLabel, row.likes);
    setRowIcons(row.icons, item.icons);
}

function placeLikes(label, value) {
    value.x = label.x + label.width + LIKES_GAP;
}

function setRowIcons(icons, shown) {
    icons.forEach((icon, idx) => {
        icon.visible = shown.includes(idx);
    });
}

function copyImage(scene, image) {
    const copy = scene.add.image(image.x, image.y, image.texture.key, image.frame.name);
    copy.setOrigin(0, 0);

    return copy;
}

function copyText(scene, text) {
    return scene.add.text(text.x, text.y, text.text, text.style.toJSON());
}

function compareLikes(first, second) {
    return second.likes - first.likes;
}

function compareFriends(first, second) {
    if(first.best !== second.best) {
        return first.best ? -1 : 1;
    }

    return compareNames(first, second);
}

function compareNames(first, second) {
    return first.name.localeCompare(second.name, undefined, { sensitivity: "base" });
}
