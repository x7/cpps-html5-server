import { say } from "../interfaceHelper";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { SCENE_GAME_PROMPT, SCENE_INTERFACE_QUICK_CHAT } from "../../sceneNames";
import { TOUR_GUIDE_HAT, TOUR_HAT_REQUIRED } from "../../../../../shared/game/penguin/tourGuide.js";
import jokes from "../../../gamedata/chat/jokes.json";
import tourMessages from "../../../gamedata/chat/tourMessages.json";

export function isOverQuickChat(scene, x, y) {
    const mainMenu = scene.menus[0].filter((object) => object.type === "Image");
    const menuLeft = mainMenu[0].getBounds().left;
    const menuBottom = mainMenu[mainMenu.length - 1].getBounds().bottom;

    if(x > menuLeft && x < 515 && y > menuBottom - 200) {
        return true;
    }

    for(const menu of scene.menus) {
        if(isOverMenu(menu, x, y)) {
            return true;
        }
    }

    return false;
}

function isOverMenu(menu, x, y) {
    const buttons = menu.filter((object) => object.type === "Image");
    const first = buttons[0].getBounds();
    const last = buttons[buttons.length - 1].getBounds();
    const margin = 12;

    return x > first.left - margin && x < first.right + margin && y > first.top - margin && y < last.bottom + margin;
}

export function showMenu(scene, messages, x, startY, depth) {
    const y = Math.min(startY, scene.buttonBottomY - (messages.length - 1) * scene.buttonGap);

    scene.menus[depth] = messages.flatMap((message, index) => createMessageButton(scene, message, x, y + index * scene.buttonGap, depth));
}

function createMessageButton(scene, message, x, y, depth) {
    const frame = message.menu ? "interface_safe_chat_button_next_page" : "interface_safe_chat_buttons";
    const chatButton = scene.add.image(x, y, "interface", `${frame}0001.png`);
    chatButton.setInteractive({ pixelPerfect: true, useHandCursor: true });

    const text = scene.add.text(x, y, message.message, { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000" });
    text.setOrigin(0.5, 0.5);

    if(text.width > 233) {
        text.setFontSize(20);
    }

    chatButton.on("pointerover", () => {
        chatButton.setFrame(`${frame}0002.png`);
        openSubmenu(scene, message, x, y, depth);
    });

    chatButton.on("pointerout", () => {
        chatButton.setFrame(`${frame}0001.png`);
    });

    chatButton.on("pointerdown", () => {
        sendMessage(scene, message);
    });

    return [chatButton, text];
}

function openSubmenu(scene, message, x, y, depth) {
    const closedMenus = scene.menus.splice(depth + 1);
    for(const button of closedMenus.flat()) {
        button.destroy();
    }

    if(!message.menu) {
        return;
    }

    showMenu(scene, message.menu, x + 268, y, depth + 1);
}

function sendMessage(scene, message) {
    if(message.menu) {
        return;
    }

    if(message.action === "tour") {
        giveTour(scene);
        return;
    }

    let text = message.message;
    if(message.action === "joke") {
        text = jokes[Math.floor(Math.random() * jokes.length)];
    }

    if(text == null) {
        return;
    }

    say(text);
    scene.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
}

function giveTour(scene) {
    const client = ClientPenguin.getClient();
    scene.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
    if(client.getItems().head !== TOUR_GUIDE_HAT) {
        scene.sceneManager.launch(SCENE_GAME_PROMPT, { message: TOUR_HAT_REQUIRED, type: "ok" });
        return;
    }

    const text = tourMessages[client.getCurrentRoom()];
    if(text != null) {
        say(text);
    }
}
