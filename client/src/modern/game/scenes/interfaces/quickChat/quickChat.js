import { sendChatPacket } from "../../../../network/packets/world/chatPacket";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_INTERFACE_QUICK_CHAT } from "../../sceneNames";
import jokes from "../../../gamedata/chat/jokes.json";
import tourMessages from "../../../gamedata/chat/tourMessages.json";

export class InterfaceQuickChatScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_QUICK_CHAT);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpBurbankSmall",
            paths: ["assets/fonts/cpBurbankSmall.ttf"]
        });
    }

    createContent() {
        const messages = this.cache.json.get("safe-chat-json");
        this.sceneManager.sendToTop(SCENE_INTERFACE_QUICK_CHAT);
        this.menus = [];
        this.buttonGap = 68;
        this.buttonBottomY = 834;

        this.showMenu(messages, 240, 86, 0);

        this.input.on("pointermove", (pointer) => {
            if(!this.isOverQuickChat(pointer.worldX, pointer.worldY)) {
                this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
            }
        });
    }

    isOverQuickChat(x, y) {
        const mainMenu = this.menus[0].filter((object) => object.type === "Image");
        const menuLeft = mainMenu[0].getBounds().left;
        const menuBottom = mainMenu[mainMenu.length - 1].getBounds().bottom;

        if(x > menuLeft && x < 515 && y > menuBottom - 200) {
            return true;
        }

        for(const menu of this.menus) {
            if(this.isOverMenu(menu, x, y)) {
                return true;
            }
        }

        return false;
    }

    isOverMenu(menu, x, y) {
        const buttons = menu.filter((object) => object.type === "Image");
        const first = buttons[0].getBounds();
        const last = buttons[buttons.length - 1].getBounds();

        const pad = 12;

        return x > first.left - pad && x < first.right + pad && y > first.top - pad && y < last.bottom + pad;
    }

    showMenu(messages, x, startY, depth) {
        const y = Math.min(startY, this.buttonBottomY - (messages.length - 1) * this.buttonGap);

        this.menus[depth] = messages.flatMap((message, idx) => this.createMessageButton(message, x, y + idx * this.buttonGap, depth));
    }

    createMessageButton(message, x, y, depth) {
        const frame = message.menu ? "interface_safe_chat_button_next_page" : "interface_safe_chat_buttons";
        const chatButton = this.add.image(x, y, "interface", `${frame}0001.png`);
        chatButton.setInteractive({ pixelPerfect: true, useHandCursor: true });

        const text = this.add.text(x, y, message.message, { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000" });
        text.setOrigin(0.5, 0.5);

        if(text.width > 233) {
            text.setFontSize(20);
        }

        chatButton.on("pointerover", () => {
            chatButton.setFrame(`${frame}0002.png`);
            this.openSubmenu(message, x, y, depth);
        });

        chatButton.on("pointerout", () => {
            chatButton.setFrame(`${frame}0001.png`);
        });

        chatButton.on("pointerdown", () => {
            this.sendMessage(message);
        });

        return [chatButton, text];
    }

    openSubmenu(message, x, y, depth) {
        const closed = this.menus.splice(depth + 1);
        closed.flat().forEach((obj) => obj.destroy());

        if(!message.menu) {
            return;
        }

        this.showMenu(message.menu, x + 268, y, depth + 1);
    }

    sendMessage(message) {
        if(message.menu) {
            return;
        }

        let text = message.message;
        if(message.action === "joke") {
            text = jokes[Math.floor(Math.random() * jokes.length)];
        }

        if(message.action === "tour") {
            // TODO: the original only lets you do this while wearing the tour guide hat (428)
            text = tourMessages[ClientPenguin.getClient().getCurrentRoom()];
        }

        if(text == null) {
            return;
        }

        ClientPenguin.getClient().sendChat(text);
        sendChatPacket(text);
        this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
    }
}