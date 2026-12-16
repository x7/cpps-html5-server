import { closeMenu, say, sendJoke, sendSafeMessage } from '../interfaceHelper.js';
import { showPrompt } from '../../prompt/promptHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import tourMessages from '../../../gamedata/chat/tourMessages.json';
import { SCENE_INTERFACE_SAFE } from '../../sceneNames.js';

const TOUR_GUIDE_HAT = 428;
const TOUR_HAT_REQUIRED = "Sorry, you must wear the tour guide\nhat to use this feature";

const MENU_LEFT = 112;
const MENU_BOTTOM = 870;
const MENU_GAP = 4;
const MENU_WIDTH = 260;
const WIDE_MENU_WIDTH = 524;

const ROW_HEIGHT = 64;
const TEXT_MARGIN = 13;
const CLOSE_DELAY = 500;

export function openSafeMenu(scene, items, column, row, wide) {
    const menu = scene.add.container(MENU_LEFT, MENU_BOTTOM - items.length * ROW_HEIGHT);
    menu.menuWidth = wide ? WIDE_MENU_WIDTH : MENU_WIDTH;

    const parentMenu = scene.safeMenus[column - 1];
    if(parentMenu != null) {
        menu.x = parentMenu.x + parentMenu.menuWidth + MENU_GAP;
        menu.y = Math.min(menu.y, parentMenu.y + row * ROW_HEIGHT);
    }

    scene.safeMenus[column] = menu;
    items.forEach((item, itemRow) => {
        addSafeButton(scene, menu, item, column, itemRow, wide);
    });
}

export function startCloseDelay(scene) {
    stopCloseDelay(scene);
    scene.closeDelay = scene.time.delayedCall(CLOSE_DELAY, () => {
        closeMenu(scene, SCENE_INTERFACE_SAFE);
    });
}

function stopCloseDelay(scene) {
    if(scene.closeDelay) {
        scene.closeDelay.remove();
    }
}

function addSafeButton(scene, menu, item, column, row, wide) {
    const frame = getSafeFrame(item, wide);

    const button = scene.add.image(-2, row * ROW_HEIGHT - 2, "chat", frame);
    button.setOrigin(0, 0);
    button.setInteractive({ useHandCursor: true });

    const text = addSafeText(scene, item.message, row, menu.menuWidth);
    menu.add([button, text]);

    button.on("pointerover", () => {
        button.setFrame(frame + "Over");
        stopCloseDelay(scene);
        closeMenusAfter(scene, column);
        if(item.menu) {
            openSafeMenu(scene, item.menu, column + 1, row, item.wide);
        }
    });

    button.on("pointerout", () => {
        button.setFrame(frame);
    });

    button.on("pointerup", () => {
        onSafeClick(item);
        closeMenu(scene, SCENE_INTERFACE_SAFE);
    });
}

function getSafeFrame(item, wide) {
    let frame = wide ? "chat/safeItemWide" : "chat/safeItem";
    if(item.menu) {
        frame += "Menu";
    }

    return frame;
}

function addSafeText(scene, message, row, menuWidth) {
    const text = scene.add.text(menuWidth / 2, row * ROW_HEIGHT + 12, message, { fontFamily: "Arial", fontSize: "28px", color: "#000000" });
    text.setOrigin(0.5, 0);

    if(text.width > menuWidth - TEXT_MARGIN * 2) {
        text.setFontSize("24px");
        text.y += 2;
    }

    return text;
}

function closeMenusAfter(scene, column) {
    while(scene.safeMenus.length > column + 1) {
        scene.safeMenus.pop().destroy();
    }
}

function giveTour() {
    const client = ClientPenguin.getClient();
    if(client.getItems().head !== TOUR_GUIDE_HAT) {
        showPrompt("warn", TOUR_HAT_REQUIRED);
        return;
    }

    const text = tourMessages[client.getCurrentRoom()];
    if(text != null) {
        say(text);
    }
}

function onSafeClick(item) {
    if(item.action == "joke") {
        sendJoke();
        return;
    }

    if(item.action == "tour") {
        giveTour();
        return;
    }

    sendSafeMessage(item.id);
}
