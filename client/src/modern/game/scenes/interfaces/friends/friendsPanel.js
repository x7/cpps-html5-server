import Phaser from "phaser";
import { fitAvatar, setAvatar } from "./friendAvatar";
import { getFriendList, getRequestList, toggleBestFriend, answerRequest } from "./friendsHelper";
import { showPlayerCard } from "../playercard/playerCardHelper";
import { sendFriendRequestPacket } from "../../../../network/packets/friends/friendPacket";
import { getScroll, resizeSlider } from "./friendsSlider";
import { showBestHint } from "./friendsBubble";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";

export const PANEL_SCALE = 1.25;

export function textStyle(size, color = "#FFFFFF", bold = true) {
    return { fontFamily: "Arial", fontSize: `${size}px`, fontStyle: bold ? "bold" : "normal", color: color, resolution: PANEL_SCALE };
}

export function togglePanel(scene) {
    scene.panel.visible = !scene.panel.visible;
    if(!scene.panel.visible) {
        closeFind(scene);
        return;
    }

    layoutPanel(scene);
    showBestHint(scene);
}

export function layoutPanel(scene) {
    const friends = getFriendList();
    const requests = getRequestList();
    scene.bigPanel = friends.length > 5;
    scene.showRequests = requests.length > 0 && scene.requestsOpen;
    scene.showFindBar = friends.length > 8 || scene.findOpen;

    let bottom = drawGrid(scene, friends);
    bottom = drawRequests(scene, requests, bottom);
    bottom = drawFindBar(scene, requests.length > 0, bottom);

    drawHeader(scene, friends.length);
    resizePanel(scene, bottom);
    updateClips(scene);
}

function getPanelWidth(scene) {
    if(scene.bigPanel) {
        return 296;
    }

    return 180;
}

function drawHeader(scene, friendCount) {
    const width = getPanelWidth(scene);
    const title = scene.panelTitle;
    scene.panelCount.visible = friendCount > 9;
    scene.panelCount.setText(`(${friendCount})`);

    let titleWidth = 29 + title.width;
    if(scene.panelCount.visible) {
        titleWidth += scene.panelCount.width + 5;
    }

    scene.panelIcon.x = (width - titleWidth) / 2;
    title.x = scene.panelIcon.x + 29;
    scene.panelCount.x = title.x + title.width + 5;
    scene.panelHeader.x = (width - 107) / 2;
    scene.panelClose.x = width - 16;
    scene.dragZone.setSize(width + 50, 56);
}

function resizePanel(scene, bottom) {
    const width = getPanelWidth(scene);
    let right = 1510;
    if(scene.panelWidth != null) {
        right = scene.panel.x + (scene.panelWidth + 25) * PANEL_SCALE;
    }

    scene.panelFrame.setSize(width + 50, bottom + 25);
    scene.panel.x = right - (width + 25) * PANEL_SCALE;
    scene.panelWidth = width;
}

export function createClip(scene, container) {
    const mask = new Phaser.GameObjects.Rectangle(scene, 0, 0, 1, 1, 0xFFFFFF);
    mask.setOrigin(0, 0);
    container.enableFilters();
    container.filters.external.addMask(mask);

    return { area: new Phaser.Geom.Rectangle(), world: new Phaser.Geom.Rectangle(), mask: mask };
}

export function updateClips(scene) {
    const panel = scene.panel;
    for(const clip of [scene.gridClip, scene.requestsClip]) {
        const area = clip.area;
        clip.world.setTo(panel.x + area.x * PANEL_SCALE, panel.y + area.y * PANEL_SCALE, area.width * PANEL_SCALE, area.height * PANEL_SCALE);
        clip.mask.setPosition(clip.world.x, clip.world.y);
        clip.mask.setSize(clip.world.width, clip.world.height);
    }
}

function setClipInteractive(target, clip) {
    if(clip == null) {
        target.setInteractive({ useHandCursor: true });
        return;
    }

    target.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(0, 0, target.width, target.height),
        hitAreaCallback: (rect, x, y) => {
            const point = target.getWorldTransformMatrix().transformPoint(x, y);
            return rect.contains(x, y) && clip.world.contains(point.x, point.y);
        },
        useHandCursor: true
    });
}

export function createButton(scene, label, clip) {
    const button = scene.add.container(0, 0);

    button.text = scene.add.text(0, 2, label, textStyle(10));
    button.width = Math.max(Math.round(button.text.width) + 14, 42);
    button.text.x = (button.width - button.text.width) / 2;

    button.back = scene.add.nineslice(0, 0, "friends", "friends/button", button.width, 19, 5, 5, 0, 0);
    button.back.setOrigin(0, 0);

    button.add([button.back, button.text]);
    setClipInteractive(button.back, clip);

    return button;
}

export function placeButtons(yes, no, x, y) {
    yes.setPosition(x, y);
    no.setPosition(x + yes.width + 5, y);
}

export function createTiles(scene) {
    const tiles = [];
    for(let i = 0; i < 12; i++) {
        tiles.push(createTile(scene, scene.gridClip));
    }

    scene.grid.add(tiles);

    return tiles;
}

export function createTile(scene, clip) {
    const tile = scene.add.container(0, 0);

    tile.back = scene.add.image(9, 4, "friends", "friends/tile");
    tile.back.setOrigin(0, 0);

    tile.avatar = scene.add.image(6, 1, "friends", "friends/penguin88");
    tile.avatar.setOrigin(0, 0);
    tile.avatar.cropBox = { x: 3, y: 3, width: 83, height: 83 };
    fitAvatar(tile.avatar, 1);

    tile.offline = scene.add.rectangle(9, 4, 83, 83, 0x0052AF, 0.7);
    tile.offline.setOrigin(0, 0);

    tile.mask = scene.add.image(9, 4, "friends", "friends/mask");
    tile.mask.setOrigin(0, 0);

    tile.addButton = scene.add.image(9, 4, "friends", "friends/add");
    tile.addButton.setOrigin(0, 0);

    tile.star = scene.add.image(5, 0, "friends", "friends/starOff");
    tile.star.setOrigin(0, 0);

    tile.name = scene.add.text(50, 89, "", textStyle(11));
    tile.name.setOrigin(0.5, 0);

    tile.status = scene.add.text(50, 115.5, "", textStyle(9, "#6DABD7"));
    tile.status.setOrigin(0.5, 0.5);

    tile.add([tile.back, tile.avatar, tile.offline, tile.mask, tile.addButton, tile.star, tile.name, tile.status]);

    setClipInteractive(tile.mask, clip);
    setClipInteractive(tile.addButton, clip);
    setClipInteractive(tile.star, clip);

    tile.mask.on("pointerdown", () => {
        showPlayerCard(tile.friend.username, false);
    });

    tile.addButton.on("pointerdown", () => {
        openFind(scene);
    });

    tile.star.on("pointerdown", () => {
        toggleBestFriend(tile.friend);
    });

    return tile;
}

function showFriendTile(scene, tile, friend) {
    tile.friend = friend;
    tile.back.visible = true;
    tile.avatar.visible = true;
    tile.mask.visible = true;
    tile.star.visible = true;
    tile.addButton.visible = false;
    tile.offline.visible = !friend.online;
    tile.name.setText(getDisplayName(friend.username));

    let status = "Offline";
    if(friend.online) {
        status = friend.roomName ?? "Online";
    }

    tile.status.setText(status);
    tile.star.setFrame(friend.best ? "friends/starOn" : "friends/starOff");
    setAvatar(scene, tile.avatar, friend, 88, true);
}

function showAddTile(tile) {
    tile.friend = null;
    tile.back.visible = false;
    tile.avatar.visible = false;
    tile.mask.visible = false;
    tile.star.visible = false;
    tile.offline.visible = false;
    tile.addButton.visible = true;
    tile.name.setText("");
    tile.status.setText("");
}

function drawGrid(scene, friends) {
    const width = getPanelWidth(scene);
    let columns = 2;
    let gridX = -10;
    if(scene.bigPanel) {
        columns = 3;
        gridX = -13;
    }

    let rows = 3;
    if(scene.showRequests) {
        rows = 2;
    }

    let tileCount = friends.length;
    if(tileCount < columns * 3) {
        tileCount = columns * 3;
    }

    const totalRows = Math.ceil(tileCount / columns);
    scene.gridSlider.setPosition(width - 10, 20);
    resizeSlider(scene.gridSlider, rows * 128, (totalRows - rows) * 128, 128);

    const scroll = getScroll(scene.gridSlider);
    const firstRow = Math.floor(scroll / 128);
    const rowOffset = scroll % 128;
    scene.grid.setPosition(gridX, 20 - rowOffset);

    let row = 0;
    let column = 0;
    let bottomRowHasNames = false;
    for(const tile of scene.tiles) {
        const slot = (firstRow + row) * columns + column;
        tile.setPosition(column * 100, row * 128);
        tile.visible = row <= rows && slot < tileCount;
        if(tile.visible && slot < friends.length) {
            showFriendTile(scene, tile, friends[slot]);
        }

        if(tile.visible && slot >= friends.length) {
            showAddTile(tile);
        }

        if(tile.visible && slot < friends.length && row === rows - 1) {
            bottomRowHasNames = true;
        }

        column++;
        if(column === columns) {
            column = 0;
            row++;
        }
    }

    let height = rows * 128;
    if(!scene.showRequests && !bottomRowHasNames) {
        height -= 22;
    }

    scene.gridClip.area.setTo(-25, 20, width + 35, height);

    return 20 + height;
}

function drawRequests(scene, requests, gridBottom) {
    const hasRequests = requests.length > 0;
    const handle = scene.requestsHandle;
    handle.visible = hasRequests;
    scene.requestsCount.visible = hasRequests;
    scene.requestsCountText.visible = hasRequests;
    scene.requestsBack.visible = scene.showRequests;
    scene.requestsDivider.visible = scene.showRequests;
    scene.requestList.visible = scene.showRequests;
    scene.requestsSlider.visible = false;
    if(!hasRequests) {
        return gridBottom + 6;
    }

    let handleY = gridBottom;
    let handleFrame = "friends/requestsOpen";
    if(scene.showRequests) {
        handleY = 258;
        handleFrame = "friends/requestsClose";
    }

    handle.setPosition((getPanelWidth(scene) - 85) / 2, handleY);
    handle.setFrame(handleFrame);
    scene.requestsCount.setPosition(handle.x + 76, handleY - 7);
    scene.requestsCountText.setPosition(handle.x + 85, handleY + 2);
    scene.requestsCountText.setText(String(requests.length));
    if(!scene.showRequests) {
        return handleY + 16;
    }

    return drawRequestRows(scene, requests);
}

function drawRequestRows(scene, requests) {
    const width = getPanelWidth(scene);
    let rowHeight = 125;
    let rowsShown = 1;
    if(scene.bigPanel) {
        rowHeight = 74;
        rowsShown = 2;
    }

    const listHeight = rowHeight * rowsShown + 4;
    const fullHeight = requests.length * rowHeight + 4;
    scene.requestsSlider.setPosition(width - 9, 276);
    resizeSlider(scene.requestsSlider, listHeight, Math.max(0, fullHeight - listHeight), rowHeight);

    let rowWidth = width + 22;
    if(requests.length > rowsShown) {
        rowWidth -= 28;
    }

    while(scene.requestRows.length < requests.length) {
        const row = createRequestRow(scene);
        scene.requestRows.push(row);
        scene.requestList.add(row);
    }

    const scroll = getScroll(scene.requestsSlider);
    for(let index = 0; index < scene.requestRows.length; index++) {
        const row = scene.requestRows[index];
        row.visible = index < requests.length;
        if(row.visible) {
            row.setPosition(-11, 280 + index * rowHeight - scroll);
            showRequestRow(scene, row, requests[index], rowWidth);
        }
    }

    scene.requestsBack.setSize(width + 32, listHeight + 2);
    scene.requestsDivider.setDisplaySize(width + 32, 2);
    scene.requestsClip.area.setTo(-15, 276, width + 32, listHeight);

    return 276 + listHeight + 2;
}

function createRequestRow(scene) {
    const row = scene.add.container(0, 0);

    row.left = scene.add.image(0, 0, "friends", "friends/rowLeft");
    row.left.setOrigin(0, 0);

    row.right = scene.add.image(0, 0, "friends", "friends/rowRight");
    row.right.setOrigin(0, 0);

    row.avatar = scene.add.image(20, 5, "friends", "friends/penguin60");
    row.avatar.setOrigin(0, 0);

    row.name = scene.add.text(90, 5, "", textStyle(12));
    row.message = scene.add.text(90, 24, "wants to be your friend!", textStyle(12, "#FFFFFF", false));
    row.yes = createButton(scene, "+ Add Friend", scene.requestsClip);
    row.no = createButton(scene, "No Thanks", scene.requestsClip);

    row.add([row.left, row.right, row.avatar, row.name, row.message, row.yes, row.no]);
    setClipInteractive(row.avatar, scene.requestsClip);

    row.avatar.on("pointerdown", () => {
        showPlayerCard(row.player.username, false);
    });

    row.yes.back.on("pointerdown", () => {
        answerRequest(row.player, true);
    });

    row.no.back.on("pointerdown", () => {
        answerRequest(row.player, false);
    });

    return row;
}

function showRequestRow(scene, row, player, width) {
    row.player = player;
    row.name.setText(getDisplayName(player.username));
    row.right.x = width - 155;
    setAvatar(scene, row.avatar, player, 60, false);

    if(scene.bigPanel) {
        row.left.setFrame("friends/rowLeft");
        row.right.setFrame("friends/rowRight");
        row.avatar.y = 5;
        row.name.y = 5;
        row.message.y = 24;
        row.message.setWordWrapWidth(null);
        placeButtons(row.yes, row.no, 80, 45);
        return;
    }

    row.left.setFrame("friends/rowTallLeft");
    row.right.setFrame("friends/rowTallRight");
    row.avatar.y = 23;
    row.name.y = 25;
    row.message.y = 44;
    row.message.setWordWrapWidth(width - 95);

    const buttonsWidth = row.yes.width + row.no.width + 5;
    placeButtons(row.yes, row.no, (width - buttonsWidth) / 2, 90);
}

function drawFindBar(scene, hasRequests, top) {
    const shown = scene.showFindBar;
    scene.findDivider.visible = shown;
    scene.findInputBack.visible = shown;
    scene.findButton.visible = shown;
    scene.findText.visible = shown;
    scene.findPlaceholder.visible = shown && scene.findText.text === "";
    if(!shown) {
        scene.findCaret.visible = false;
        scene.findBox.visible = false;
        if(hasRequests) {
            return top + 2;
        }

        return top - 6;
    }

    const width = getPanelWidth(scene);
    const inputY = top + 6;
    scene.findDivider.setPosition(-16, top);
    scene.findDivider.setDisplaySize(width + 32, 2);
    scene.findInputBack.setPosition(0, inputY);
    scene.findInputBack.setSize(width - 47, 26);
    scene.findText.setPosition(14, inputY + 5);
    scene.findPlaceholder.setPosition(14, inputY + 5);
    scene.findCaret.y = inputY + 6;
    scene.findInput.setPosition(14, inputY + 4);
    scene.findButton.setPosition(width - 42, inputY + 3);

    scene.findBox.setPosition(0, inputY - 134);
    scene.findBoxFrame.setSize(width + 40, 190);
    scene.findBoxClose.setPosition(width - 13, -13);
    scene.findBoxMessage.setPosition(width / 2, 60);
    scene.findBoxMessage.setWordWrapWidth(width - 40);
    scene.findResult.setPosition((width - 83) / 2, 10);

    return inputY + 38;
}

function openFind(scene) {
    scene.findOpen = true;
    layoutPanel(scene);
    showFindResult(scene, null, "Find a Player");
    setTimeout(() => scene.findInput.node.focus());
}

export function closeFind(scene) {
    scene.findOpen = false;
    scene.findInput.node.value = "";
    scene.findBox.visible = false;
    updateFindText(scene);
    layoutPanel(scene);
}

export function updateFindText(scene) {
    const text = scene.findInput.node.value;
    scene.findText.setText(text);
    scene.findPlaceholder.visible = text === "";
    scene.findCaret.x = scene.findText.x + scene.findText.width + 1;
    scene.findCaret.visible = document.activeElement === scene.findInput.node;
}

export function createFoundItem(scene) {
    const item = scene.add.container(0, 0);

    item.back = scene.add.image(0, 0, "friends", "friends/item");
    item.back.setOrigin(0, 0);

    item.addText = scene.add.text(41.5, 5, "+ Add Friend", textStyle(11));
    item.addText.setOrigin(0.5, 0);

    item.avatar = scene.add.image(12, 22, "friends", "friends/penguin60");
    item.avatar.setOrigin(0, 0);

    item.name = scene.add.text(41.5, 85, "", textStyle(10, "#FFFFFF", false));
    item.name.setOrigin(0.5, 0);

    item.add([item.back, item.addText, item.avatar, item.name]);

    item.back.setInteractive({ useHandCursor: true });
    item.back.on("pointerdown", () => {
        sendFriendRequestPacket(item.player.username);
        closeFind(scene);
    });

    return item;
}

export function showFindResult(scene, player, message) {
    scene.findBox.visible = true;
    scene.findResult.visible = player != null;
    scene.findBoxMessage.setText(message ?? "");
    for(const tile of scene.filterTiles) {
        tile.visible = false;
    }

    if(player == null) {
        return;
    }

    scene.findResult.player = player;
    scene.findResult.name.setText(getDisplayName(player.username));
    setAvatar(scene, scene.findResult.avatar, player, 60, false);
}

export function showFilter(scene, text) {
    const search = text.trim().toLowerCase();
    let matches = [];
    if(search !== "") {
        matches = getFriendList().filter((friend) => getDisplayName(friend.username).toLowerCase().includes(search));
    }

    scene.findBox.visible = matches.length > 0;
    scene.findResult.visible = false;
    scene.findBoxMessage.setText("");
    for(let index = 0; index < scene.filterTiles.length; index++) {
        const tile = scene.filterTiles[index];
        tile.visible = index < matches.length;
        tile.setPosition(-10 + index * 100, -2);
        if(tile.visible) {
            showFriendTile(scene, tile, matches[index]);
        }
    }
}
