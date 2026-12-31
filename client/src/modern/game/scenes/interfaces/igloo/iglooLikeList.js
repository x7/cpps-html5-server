import Phaser from "phaser";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";
import { rememberMascot } from "../../../../../shared/game/penguin/mascots.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { loadFriendAvatar } from "../friends/friendAvatar";
import { isFriend, remember } from "../friends/friendsHelper";
import { showPlayerCard } from "../playercard/playerCardHelper";
import { createScrollBar, showScrollBar } from "./iglooScrollBar.js";

const FRAME_TIME = 1000 / 24;
const LEFT = 1292;
const TOP = 100;
const CLOSED = { width: 194, height: 60, players: 3, y: 5, gap: 12 };
const OPEN = { width: 280, height: 262, gap: 8 };
const AVATAR_SIZE = 48;
const AVATAR_PICTURE = 60;
const VISIBLE_ROWS = 6;

const SCROLL_FROM = 5;
const SCROLL_COLORS = { line: 0x00004A, track: 0x00004A, fill: 0x0280CD, over: 0x00B4FF, down: 0x0062B5 };

const WHEEL_STEP = 20;

const CLOSE_DELAY = 500;
const CLOSE_MARGIN = 6;
const RING_COLOR = 0x66889F;
const FRIEND_RING_COLOR = 0xFFFFFF;

export function createLikeList(scene, parent) {
    const list = { scene, players: [], open: false, progress: 0, scroll: 0, timeAway: 0, area: new Phaser.Geom.Rectangle() };

    // likeList
    const likeList = scene.add.container(LEFT, TOP);
    likeList.visible = false;
    parent.add(likeList);

    // likeListBar
    const likeListBar = scene.add.nineslice(0, 0, "igloolikes", "igloolikes/bar", CLOSED.width, CLOSED.height, 10, 10, 10, 10);
    likeListBar.setOrigin(0, 0);
    likeListBar.setInteractive({ hitArea: new Phaser.Geom.Rectangle(0, 0, CLOSED.width, CLOSED.height), hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true });
    likeList.add(likeListBar);

    // likeListContent
    const likeListContent = scene.add.container(0, 0);
    likeList.add(likeListContent);

    // likeListClose
    const likeListClose = scene.add.image(OPEN.width - 36, 8, "igloolikes", "igloolikes/close");
    likeListClose.setOrigin(0, 0);
    likeListClose.setInteractive({ useHandCursor: true });
    likeListContent.add(likeListClose);

    Object.assign(list, { container: likeList, bar: likeListBar, content: likeListContent, close: likeListClose });
    list.mask = addListMask(list);
    list.rows = Array.from({ length: VISIBLE_ROWS }, () => createRow(list));
    list.scrollBar = createScrollBar(scene, likeListContent, {
        x: OPEN.width - 6,
        y: 40,
        length: 207,
        angle: 90,
        colors: SCROLL_COLORS,
        onScroll: (position) => {
            list.scroll = position * getHiddenHeight(list);
        }
    });

    setupBar(list);
    addButtonStates(likeListClose, "igloolikes/close");
    likeListClose.on("pointerup", () => closeList(list));
    setListInput(list);
    scene.input.on("wheel", (pointer, objects, deltaX, deltaY) => scrollWithWheel(list, pointer, deltaY));

    return list;
}

export function setLikeList(list, players) {
    list.players = players;
    list.container.visible = players.length > 0;
    list.scroll = Math.min(list.scroll, getHiddenHeight(list));
    players.forEach(remember);
    players.forEach(({ username }) => rememberMascot(username));

    showListScroll(list);
    drawList(list);
}

export function addLikeToList(list, player) {
    setLikeList(list, [player, ...list.players.filter((other) => other.id !== player.id)]);
}

export function updateLikeList(list, delta) {
    if(!list.container.visible) {
        return;
    }

    if(list.open) {
        closeWhenAway(list, delta);
    }

    const target = list.open ? 1 : 0;
    const isMoving = list.progress !== target;
    if(isMoving) {
        list.progress = target + (list.progress - target) * Math.pow(2 / 3, delta / FRAME_TIME);
    }

    if(Math.abs(list.progress - target) < 0.002) {
        list.progress = target;
    }

    if(isMoving || list.open) {
        drawList(list);
    }
}

function setupBar(list) {
    const { bar } = list;
    addButtonStates(bar, "igloolikes/bar");
    for(const event of ["pointerover", "pointerdown", "pointerup"]) {
        bar.on(event, () => keepOpenFrame(list));
    }

    bar.on("pointerup", () => openList(list));
}

function keepOpenFrame(list) {
    if(list.open) {
        list.bar.setFrame("igloolikes/bar");
    }
}

function openList(list) {
    if(list.open) {
        return;
    }

    list.open = true;
    list.scroll = 0;
    list.timeAway = 0;
    keepOpenFrame(list);
    setListInput(list);
    showListScroll(list);

    // names come in once the window has opened
    const names = list.rows.map((row) => row.name);
    list.scene.tweens.add({ targets: names, alpha: 1, delay: 375, duration: 170 });
}

function closeList(list) {
    list.open = false;
    list.scroll = 0;
    setListInput(list);
    for(const row of list.rows) {
        list.scene.tweens.killTweensOf(row.name);
        row.name.alpha = 0;
    }
}

function setListInput(list) {
    list.bar.input.cursor = list.open ? "default" : "pointer";
    for(const button of [list.close, ...list.rows.map((row) => row.avatar)]) {
        button.input.enabled = list.open;
    }

    if(!list.open) {
        list.close.setFrame("igloolikes/close");
    }
}

function closeWhenAway(list, delta) {
    const pointer = list.scene.input.activePointer;
    const { x, y, width, height } = list.area;
    const isNear = pointer.x > x - CLOSE_MARGIN && pointer.x < x + width + CLOSE_MARGIN && pointer.y > y - CLOSE_MARGIN && pointer.y < y + height + CLOSE_MARGIN;
    if(isNear || pointer.isDown) {
        list.timeAway = 0;
        return;
    }

    list.timeAway += delta;
    if(list.timeAway >= CLOSE_DELAY) {
        closeList(list);
    }
}

function showListScroll(list) {
    const hidden = getHiddenHeight(list);
    const shown = list.open && list.players.length >= SCROLL_FROM;
    showScrollBar(list.scrollBar, shown, OPEN.height / (OPEN.height + hidden), hidden > 0 ? list.scroll / hidden : 0);
}

function scrollWithWheel(list, pointer, delta) {
    if(!list.open || !list.area.contains(pointer.x, pointer.y)) {
        return;
    }

    list.scroll = Phaser.Math.Clamp(list.scroll + Math.sign(delta) * WHEEL_STEP, 0, getHiddenHeight(list));
    showListScroll(list);
}

function getHiddenHeight(list) {
    return Math.max(0, getContentHeight(list) - OPEN.height);
}

function getContentHeight(list) {
    return OPEN.gap + (AVATAR_SIZE + OPEN.gap) * list.players.length;
}

function drawList(list) {
    const { container, bar, content, area, progress } = list;
    const width = Phaser.Math.Linear(CLOSED.width, OPEN.width, progress);
    const height = Phaser.Math.Linear(CLOSED.height, Math.min(OPEN.height, getContentHeight(list)), progress);
    const isClosed = progress === 0;

    container.x = LEFT + CLOSED.width - width;
    bar.setSize(width, height);
    bar.input.hitArea.setSize(width, height);
    area.setTo(container.x, TOP, width, height);

    list.mask.setPosition(area.x + 2, area.y + 2);
    list.mask.setSize(width - 4, height - 4);
    content.setRenderFilters(!isClosed);
    list.close.visible = !isClosed;

    const firstPlayer = Math.floor(list.scroll / (AVATAR_SIZE + OPEN.gap));
    list.rows.forEach((row, index) => drawRow(list, row, firstPlayer + index));
}

function drawRow(list, row, index) {
    const player = list.players[index];
    row.container.visible = player != null && (list.progress > 0 || index < CLOSED.players);
    if(!row.container.visible) {
        return;
    }

    const shown = Math.min(list.players.length, CLOSED.players);
    const spot = AVATAR_SIZE + CLOSED.gap;
    const closedLeft = (CLOSED.width - spot * shown + CLOSED.gap) / 2;
    const closedX = closedLeft + (index < CLOSED.players ? spot * index : 0);
    const closedY = CLOSED.y + (index < CLOSED.players ? 0 : spot * index);
    const openY = OPEN.gap + (AVATAR_SIZE + OPEN.gap) * index - list.scroll;

    row.container.x = Phaser.Math.Linear(closedX, OPEN.gap, list.progress);
    row.container.y = Phaser.Math.Linear(closedY, openY, list.progress);
    if(row.player !== player) {
        showPlayer(list.scene, row, player);
    }
}

function createRow(list) {
    const { scene, content } = list;
    const container = scene.add.container(0, 0);
    content.add(container);

    const avatar = scene.add.image(0, 0, "igloolikes", "igloolikes/avatar");
    avatar.setOrigin(0, 0);
    avatar.setInteractive({ useHandCursor: true });

    const ring = scene.add.graphics();
    const name = scene.add.text(AVATAR_SIZE + 8, AVATAR_SIZE / 2, "", { fontFamily: "cpMyriadProReg", fontSize: "20px", color: "#ffffff" });
    name.setOrigin(0, 0.5);
    name.alpha = 0;
    container.add([avatar, ring, name]);

    const row = { container, avatar, ring, name, player: null };
    avatar.on("pointerup", (pointer) => {
        if(list.area.contains(pointer.x, pointer.y)) {
            showPlayerCard(row.player.username, isMe(row.player));
        }
    });

    return row;
}

function showPlayer(scene, row, player) {
    const { avatar, ring } = row;
    row.player = player;
    row.name.setText(getDisplayName(player.username));
    avatar.setTexture("igloolikes", "igloolikes/avatar");
    avatar.setDisplaySize(AVATAR_SIZE, AVATAR_SIZE);

    ring.clear();
    ring.lineStyle(2, isFriend(player.username) || isMe(player) ? FRIEND_RING_COLOR : RING_COLOR, 1);
    ring.strokeRoundedRect(1, 1, AVATAR_SIZE - 2, AVATAR_SIZE - 2, 5);

    loadFriendAvatar(scene.textures, player, AVATAR_PICTURE, true).then((key) => {
        if(!avatar.active || row.player !== player) {
            return;
        }

        avatar.setTexture(key);
        avatar.setDisplaySize(AVATAR_SIZE, AVATAR_SIZE);
    });
}

function isMe(player) {
    return player.username === ClientPenguin.getClient().getUsername();
}

function addListMask({ scene, content }) {
    const mask = new Phaser.GameObjects.Rectangle(scene, 0, 0, 1, 1, 0xFFFFFF);
    mask.setOrigin(0, 0);
    content.enableFilters();
    content.filters.external.addMask(mask);

    return mask;
}
