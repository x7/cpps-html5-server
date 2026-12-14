import { closeMenu, say, sendJoke, sendSafeMessage } from '../interfaceHelper.js';
import { showPrompt } from '../../prompt/promptHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import tourMessages from '../../../gamedata/chat/tourMessages.json';
import { SCENE_INTERFACE_SAFE } from '../../sceneNames.js';

const TOUR_GUIDE_HAT = 428;
const TOUR_HAT_REQUIRED = "Sorry, you must wear the tour guide\nhat to use this feature";

const ROW_HEIGHT = 64;
const BOTTOM = 870;
const CLOSE_DELAY = 500;

export function openSafeMenu(scene, items, column, row, wide) {
    const height = items.length * ROW_HEIGHT;
    let x = 112;
    let y = BOTTOM - height;

    const parent = scene.safeMenus[column - 1];
    if(parent != null) {
        x = parent.x + parent.menuWidth + 4;
        y = Math.min(parent.y + row * ROW_HEIGHT, BOTTOM - height);
    }

    const menu = scene.add.container(x, y);
    menu.menuWidth = wide ? 524 : 260;
    scene.safeMenus[column] = menu;

    for(let i = 0; i < items.length; i++) {
        addSafeButton(scene, menu, items[i], column, i, wide);
    }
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

    const text = addSafeText(scene, item.message, row, wide);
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

function addSafeText(scene, message, row, wide) {
    const width = wide ? 493 : 233;
    const text = scene.add.text(11 + width / 2, row * ROW_HEIGHT + 12, message, { fontFamily: "Arial", fontSize: "28px", color: "#000000" });
    text.setOrigin(0.5, 0);

    if(text.width > width) {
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
