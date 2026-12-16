import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { countStamps } from "../../../../../shared/game/scenes/stampbook/stampCounts.js";
import { sendGetInventoryPacket } from "../../../../network/packets/penguin/inventoryPacket";
import stampsData from "../../../gamedata/interfaces/stamps.json";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { changeInventoryPage, createInventoryGrid, drawInventory, resetInventoryPage } from "./inventoryHelper";
import { MENU_ITEM, MENU_TEXT, OTHER_MENU, SORT_MENU } from "./playerCardData";
import { openStampBook } from "./playerCardHelper.js";

function createSortMenu(scene, parent) {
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

function getSortText(type) {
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

export function createMyCard(scene, container, textStyle) {
    const client = ClientPenguin.getClient();

    const playercardStampsButton = scene.add.image(232.4, 696.8, "playercard", "playercard/stamps");
    playercardStampsButton.setOrigin(0, 0);
    container.add(playercardStampsButton);

    const playercardCoins = scene.add.text(298, 667, `Your Coins: ${client.getCoins()}`, textStyle);
    container.add(playercardCoins);

    const playercardStamps = scene.add.text(298, 714, `Your Stamps: ${client.getStamps().length}/${countStamps(stampsData.categories)}`, textStyle);
    container.add(playercardStamps);

    const playercardInventory = scene.add.container(0, 0);
    playercardInventory.visible = false;
    container.add(playercardInventory);

    const playercardPagePrev = scene.add.image(1089, 178, "playercard", "playercard/pagePrev");
    playercardPagePrev.setOrigin(0, 0);

    const playercardPageNext = scene.add.image(1089, 648, "playercard", "playercard/pageNext");
    playercardPageNext.setOrigin(0, 0);

    const playercardSortBar = scene.add.image(736, 725, "playercard", "playercard/sortBar");
    playercardSortBar.setOrigin(0, 0);

    playercardInventory.add([playercardPagePrev, playercardPageNext, playercardSortBar]);
    createInventoryGrid(scene, playercardInventory);

    const sortText = getSortText(scene.inventoryType);
    const playercardSortLabel = scene.add.text(902, 746, sortText, { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#000000" });
    playercardSortLabel.setOrigin(0.5, 0);

    scene.sortLabel = playercardSortLabel;
    createSortMenu(scene, playercardInventory);

    const playercardSortButton = scene.add.image(752, 733, "playercard", "playercard/sortButton");
    playercardSortButton.setOrigin(0, 0);
    playercardInventory.add([playercardSortButton, playercardSortLabel]);

    const playercardTabOpen = scene.add.zone(671, 214, 40, 212);
    playercardTabOpen.setOrigin(0, 0);
    container.add(playercardTabOpen);

    const playercardTabClose = scene.add.zone(1162, 214, 47, 212);
    playercardTabClose.setOrigin(0, 0);
    container.add(playercardTabClose);

    scene.inventory = playercardInventory;
    scene.pageButtons = { prev: playercardPagePrev, next: playercardPageNext };
    scene.tabs = { open: playercardTabOpen, close: playercardTabClose };

    playercardStampsButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    playercardPagePrev.setInteractive({ pixelPerfect: true, useHandCursor: true });
    playercardPageNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
    playercardSortButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    playercardTabOpen.setInteractive({ useHandCursor: true });
    playercardTabClose.setInteractive({ useHandCursor: true });

    addButtonStates(playercardStampsButton, "playercard/stamps");
    addButtonStates(playercardPagePrev, "playercard/pagePrev");
    addButtonStates(playercardPageNext, "playercard/pageNext");
    addButtonStates(playercardSortButton, "playercard/sortButton");

    playercardStampsButton.on("pointerup", () => {
        openStampBook(scene);
    });

    playercardPagePrev.on("pointerup", () => {
        changeInventoryPage(scene, -1);
    });

    playercardPageNext.on("pointerup", () => {
        changeInventoryPage(scene, 1);
    });

    playercardSortButton.on("pointerup", () => {
        toggleSortMenu(scene);
    });

    playercardTabOpen.on("pointerup", () => {
        setInventoryOpen(scene, true);
    });

    playercardTabClose.on("pointerup", () => {
        setInventoryOpen(scene, false);
    });

    setInventoryOpen(scene, false);
    drawInventory(scene);
    sendGetInventoryPacket();
}

function setInventoryOpen(scene, isOpen) {
    scene.inventoryOpen = isOpen;
    scene.inventory.visible = isOpen;
    scene.tabs.open.input.enabled = !isOpen;
    scene.tabs.close.input.enabled = isOpen;
    closeSortMenu(scene);
    scene.background.setFrame(isOpen ? "playercard/cardInventory" : "playercard/cardMine");
}
