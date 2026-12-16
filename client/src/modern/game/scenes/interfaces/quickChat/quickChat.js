import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_INTERFACE_QUICK_CHAT } from "../../sceneNames";
import { showMenu, isOverQuickChat } from "./quickChatHelper.js";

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

        showMenu(this, messages, 240, 86, 0);

        this.input.on("pointermove", (pointer) => {
            if(!isOverQuickChat(this, pointer.worldX, pointer.worldY)) {
                this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
            }
        });
    }
}