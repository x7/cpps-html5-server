import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_INTERFACE_CHAT_LOG } from "../../sceneNames";
import { createChatLogLines, dragChatLog, releaseChatLog } from "../interfaceHelper";

export class InterfaceChatLogScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_CHAT_LOG);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "chatlog",
            paths: ["assets/interfaces/chatlog/chatlog.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpBurbankSmall",
            paths: ["assets/fonts/cpBurbankSmall.ttf"]
        });
    }

    createContent() {
        this.chatLogMessages = [];
        this.chatLogOpen = false;
        this.chatLogDragged = false;

        // chatLog
        const chatLog = this.add.container(760, 12);

        // chatLogPanel
        const chatLogPanel = this.add.image(0, 0, "chatlog", "chatlog/panel");
        chatLogPanel.setOrigin(412 / 824, 880 / 876);
        chatLogPanel.visible = false;
        chatLog.add(chatLogPanel);

        // chatLogTabImage
        const chatLogTabImage = this.add.image(0, 0, "chatlog", "chatlog/tabclosed");
        chatLogTabImage.setOrigin(112 / 224, 16 / 46);
        chatLog.add(chatLogTabImage);

        // chatLogTab
        const chatLogTab = this.add.zone(0, 13, 204, 34);
        chatLog.add(chatLogTab);

        this.chatLog = chatLog;
        this.chatLogPanel = chatLogPanel;
        this.chatLogTab = chatLogTabImage;
        createChatLogLines(this);

        chatLogPanel.setInteractive();
        chatLogTab.setInteractive({ draggable: true, useHandCursor: true });

        chatLogTab.on("drag", (pointer) => {
            dragChatLog(this, pointer.worldY - 13);
        });

        chatLogTab.on("pointerup", () => {
            releaseChatLog(this);
        });

        this.sceneManager.sendToTop(SCENE_INTERFACE_CHAT_LOG);
    }
}
