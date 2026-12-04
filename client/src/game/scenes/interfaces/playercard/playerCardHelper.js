import { getSceneManager } from "../../../../main";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { addButtonStates } from "../../buttonHelper";
import { MENU_ITEM, MENU_TEXT, OTHER_MENU, SORT_MENU } from "./playerCardData";

export function showPlayerCard(username, isMine) {
    const sceneManager = getSceneManager();
    const data = { username: username, isMine: isMine, launchScene: true };

    if(sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        sceneManager.restart(SCENE_INTERFACE_PLAYER_CARD, data);
        return;
    }

    sceneManager.launch(SCENE_INTERFACE_PLAYER_CARD, data);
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

function selectSortType(scene, item) {
    scene.inventoryType = item.type;
    scene.sortLabel.text = item.text;
    closeSortMenu(scene);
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
