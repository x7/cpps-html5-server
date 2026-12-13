import { getSceneManager } from "../../../../main";
import { SCENE_INTERFACE_PLAYER_CARD, SCENE_INTERFACE_POSTCARDS, SCENE_INTERFACE_STAMP_BOOK } from "../../sceneNames";
import { showScene } from "../../sceneHelper";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { MENU_ITEM, MENU_TEXT, OTHER_MENU, PAPER_DOLL, SORT_MENU } from "./playerCardData";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { roomManager } from "../../../rooms/roomManager";
import { WORLD_SLOTS, getColorTint, loadClothingTexture, loadImageTexture } from "../../../penguin/penguinClothing";
import { sendUpdateClothingPacket } from "../../../../network/packets/penguin/updateClothingPacket";
import { resetInventoryPage } from "./inventoryHelper";
import { getKnownPenguin } from "../friends/friendsHelper";
import { getPuffleColour } from "../../../puffles/puffleHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";

const MASCOTS = ["rockhopper", "aunt arctic", "cadence", "gary", "franky", "g billy", "petey k", "stompin bob", "sensei", "rookie", "phandler", "herbert"];

const PUFFLE_PAPER = { key: "pufflepaper", url: "assets/puffles/paper/pufflepaper.json", path: "assets/puffles/paper" };

let cardPosition = { x: 0, y: 0 };

export function isMascot(username) {
    return MASCOTS.includes(username.toLowerCase());
}

export function placePlayerCard(container) {
    container.setPosition(cardPosition.x, cardPosition.y);
}

export function movePlayerCard(container, x, y) {
    container.setPosition(x, y);
    cardPosition = { x: x, y: y };
}

export function showPlayerCard(username, isMine) {
    const sceneManager = getSceneManager();
    const data = { username: username, isMine: isMine, launchScene: true };
    if(getOpenPlayerCard(username) != null) {
        return;
    }

    if(sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        sceneManager.restart(SCENE_INTERFACE_PLAYER_CARD, data);
        return;
    }

    sceneManager.launch(SCENE_INTERFACE_PLAYER_CARD, data);
}

export function getOpenPlayerCard(username) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        return null;
    }

    const playerCard = sceneManager.get(SCENE_INTERFACE_PLAYER_CARD);
    if(playerCard.username !== username) {
        return null;
    }

    return playerCard;
}

export function toggleMyPlayerCard(username) {
    const sceneManager = getSceneManager();
    const playerCard = sceneManager.get(SCENE_INTERFACE_PLAYER_CARD);

    if(sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD) && playerCard.isMine) {
        sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
        return;
    }

    showPlayerCard(username, true);
}

export function openStampBook(scene) {
    const sceneManager = getSceneManager();
    const editable = scene.isMine && ClientPenguin.getClient().isMember();

    sceneManager.launch(SCENE_INTERFACE_STAMP_BOOK, { username: scene.username, editable: editable });
}

export function openPostcards(scene) {
    getSceneManager().stop(SCENE_INTERFACE_PLAYER_CARD);
    showScene(SCENE_INTERFACE_POSTCARDS, { recipient: scene.username });
}

export function getCardPenguin(username, isMine) {
    if(isMine) {
        return ClientPenguin.getClient();
    }

    const player = roomManager.getRoom()?.getPlayerByUsername(username);
    if(player != null) {
        return player;
    }

    return getKnownPenguin(username);
}

export function drawPaperDoll(scene, penguin) {
    const paperDoll = scene.paperDoll;
    paperDoll.photo.removeAll(true);
    paperDoll.items.removeAll(true);
    if(penguin == null) {
        return;
    }

    const items = penguin.getItems();
    const mascot = isMascot(scene.username);
    paperDoll.body.setTint(getColorTint(penguin.getColor()));
    paperDoll.body.setVisible(!mascot);
    paperDoll.outline.setVisible(!mascot);

    if(items.background) {
        addPhoto(scene, paperDoll.photo, items.background);
    }

    for(const slot of getPaperSlots(items, mascot)) {
        if(items[slot]) {
            addPaperItem(scene, paperDoll.items, slot, items[slot]);
        }
    }

    if(items.pin) {
        addPin(scene, paperDoll.items, items.pin);
    }

    const puffle = roomManager.getRoom()?.getPlayerByUsername(penguin.getUsername())?.puffle;
    if(puffle != null) {
        addPufflePaper(scene, paperDoll.items, puffle);
    }
}

function getPaperSlots(items, mascot) {
    if(!mascot) {
        return WORLD_SLOTS;
    }

    if(items.head) {
        return ["head"];
    }

    return ["face"];
}

function addPhoto(scene, parent, itemId) {
    const key = `photo_${itemId}`;
    loadImageTexture(scene, key, `assets/clothing/photos/${itemId}.webp`, () => {
        const photo = scene.add.image(PAPER_DOLL.photo.x, PAPER_DOLL.photo.y, key);
        photo.setOrigin(0, 0);
        addRemoveOnClick(scene, photo, "background");
        parent.add(photo);
    });
}

function addPaperItem(scene, parent, slot, itemId) {
    const key = `paper_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/paper/${itemId}.json`, "assets/clothing/paper", () => {
        const paper = scene.add.image(PAPER_DOLL.origin.x, PAPER_DOLL.origin.y, key, `paper/${itemId}`);
        paper.setOrigin(0.5, 0.5);
        paper.depth = WORLD_SLOTS.indexOf(slot);
        addRemoveOnClick(scene, paper, slot);
        parent.add(paper);
        parent.sort("depth");
    });
}

function addPin(scene, parent, itemId) {
    const key = `icons_${itemId}`;
    loadClothingTexture(scene, key, `assets/clothing/icons/${itemId}.json`, "assets/clothing/icons", () => {
        const pin = scene.add.image(PAPER_DOLL.pin.x, PAPER_DOLL.pin.y, key, `icons/${itemId}`);
        pin.setOrigin(0.5, 0.5);
        pin.setScale(PAPER_DOLL.pin.scale);
        pin.depth = WORLD_SLOTS.length;
        addRemoveOnClick(scene, pin, "pin");
        parent.add(pin);
        parent.sort("depth");
    });
}

function addPufflePaper(scene, parent, puffle) {
    loadClothingTexture(scene, PUFFLE_PAPER.key, PUFFLE_PAPER.url, PUFFLE_PAPER.path, () => {
        // TODO: puffle hats go in the paper's hatBackground_mc/hatForeground_mc once hats are added
        const paper = scene.add.image(PAPER_DOLL.origin.x, PAPER_DOLL.origin.y, PUFFLE_PAPER.key, `paper/${getPuffleColour(puffle)}`);
        paper.setOrigin(0.5, 0.5);
        paper.depth = WORLD_SLOTS.length;
        parent.add(paper);
        parent.sort("depth");
        if(!scene.isMine) {
            return;
        }

        paper.setInteractive({ pixelPerfect: true, useHandCursor: true });
        paper.on("pointerup", () => {
            sendPuffleActionPacket(puffle.id, "walk", { walking: false });
        });
    });
}

function addRemoveOnClick(scene, image, slot) {
    if(!scene.isMine) {
        return;
    }

    image.setInteractive({ pixelPerfect: true, useHandCursor: true });
    image.on("pointerup", () => {
        sendUpdateClothingPacket(slot, 0);
    });
}

export function createSortMenu(scene, parent) {
    scene.sortMenu = scene.add.container(0, 0);
    scene.otherMenu = scene.add.container(0, 0);

    const blocker = scene.add.zone(-1520, -960, 4560, 2880);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();
    blocker.on("pointerover", () => {
        closeSortMenu(scene);
    });
    blocker.on("pointerup", () => {
        closeSortMenu(scene);
    });

    const safeArea = scene.add.zone(MENU_ITEM.x, 715, 266, 30);
    safeArea.setOrigin(0, 0);
    safeArea.setInteractive();

    const menuArea = addMenuArea(scene, MENU_ITEM.x, 0, SORT_MENU.length);
    scene.sortMenu.add([blocker, safeArea, menuArea]);

    for(let row = 0; row < SORT_MENU.length; row++) {
        const item = SORT_MENU[row];
        const button = addMenuItem(scene, scene.sortMenu, item, row, 0);

        button.on("pointerover", () => {
            scene.otherMenu.visible = item.other === true;
        });
    }

    scene.otherMenu.add(addMenuArea(scene, MENU_ITEM.x + MENU_ITEM.otherOffset, OTHER_MENU[0].row, OTHER_MENU.length));

    for(const item of OTHER_MENU) {
        addMenuItem(scene, scene.otherMenu, item, item.row, MENU_ITEM.otherOffset);
    }

    scene.sortMenu.add(scene.otherMenu);
    parent.add(scene.sortMenu);
    closeSortMenu(scene);
}

function addMenuArea(scene, x, firstRow, rows) {
    const area = scene.add.zone(x, MENU_ITEM.y + firstRow * MENU_ITEM.rowHeight, MENU_ITEM.width, rows * MENU_ITEM.rowHeight);
    area.setOrigin(0, 0);
    area.setInteractive();

    return area;
}

function addMenuItem(scene, parent, item, row, offset) {
    const frame = getMenuItemFrame(item);
    const y = row * MENU_ITEM.rowHeight;

    const button = scene.add.image(MENU_ITEM.x + offset, MENU_ITEM.y + y, "playercard", frame);
    button.setOrigin(0, 0);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, frame);

    button.on("pointerup", () => {
        selectSortType(scene, item);
    });

    const text = scene.add.text(MENU_TEXT.x + offset, MENU_TEXT.y + y, item.text, { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#000000" });
    text.setOrigin(0.5, 0);

    parent.add([button, text]);

    return button;
}

function getMenuItemFrame(item) {
    if(item.other) {
        return "playercard/menuOther";
    }

    return "playercard/menuItem";
}

export function getSortText(type) {
    const item = [...SORT_MENU, ...OTHER_MENU].find((entry) => entry.type === type);

    return item?.text ?? SORT_MENU[SORT_MENU.length - 1].text;
}

function selectSortType(scene, item) {
    scene.inventoryType = item.type;
    ClientPenguin.getClient().inventoryType = item.type;
    scene.sortLabel.text = item.text;
    closeSortMenu(scene);
    resetInventoryPage(scene);
}

export function toggleSortMenu(scene) {
    if(scene.sortMenu.visible) {
        closeSortMenu(scene);
        return;
    }

    scene.sortMenu.visible = true;
}

export function closeSortMenu(scene) {
    scene.sortMenu.visible = false;
    scene.otherMenu.visible = false;
}
