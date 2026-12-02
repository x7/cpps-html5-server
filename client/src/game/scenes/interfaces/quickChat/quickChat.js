import { sendChatPacket } from "../../../../network/packets/world/chat";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_INTERFACE_QUICK_CHAT } from "../../sceneNames";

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
    }

    showMenu(messages, x, startY, depth) {
        const y = Math.min(startY, this.buttonBottomY - (messages.length - 1) * this.buttonGap);

        this.menus[depth] = messages.flatMap((message, idx) => this.createMessageButton(message, x, y + idx * this.buttonGap, depth));
    }

    createMessageButton(message, x, y, depth) {
        const frame = message.menu ? "interface_safe_chat_button_next_page" : "interface_safe_chat_buttons";
        const chatButton = this.add.image(x, y, "interface", `${frame}0001.png`);
        chatButton.setInteractive({ pixelPerfect: true, useHandCursor: true });

        const text = this.add.text(x, y, message.message, { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#000000" });
        text.setOrigin(0.5, 0.5);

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

        ClientPenguin.getClient().sendChat(message.message);
        sendChatPacket(message.message);
        this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
    }
}