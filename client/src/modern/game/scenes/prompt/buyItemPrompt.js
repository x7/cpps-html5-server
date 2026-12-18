import { SCENE_BUY_ITEM_PROMPT } from "../sceneNames";
import { GamePromptScene } from "./gamePrompt";
import { addBuyButtons, addBuyIcon, addPromptCover } from "./promptHelper.js";

export class BuyItemPromptScene extends GamePromptScene {
    constructor(key = SCENE_BUY_ITEM_PROMPT) {
        super(key);
    }

    init(data) {
        super.init(data);
        this.item = data.item;
        this.onConfirm = data.onConfirm;
    }

    createContent() {
        addPromptCover(this);

        const promptBg = this.add.nineslice(404, 146, "interface", "prompt_bg", 712, 588, 50, 50, 50, 50);
        promptBg.setOrigin(0, 0);

        const promptMessage = this.add.text(760, 411, this.promptMessage, {
            fontFamily: "cpBurbankSmall",
            fontSize: "32px",
            color: "#000000",
            align: "center",
            wordWrap: { width: 640 }
        });
        promptMessage.setOrigin(0.5, 0);

        this.addItemIcon();
        this.addButtons();
        this.sceneManager.sendToTop(this.scene.key);
    }

    addItemIcon() {
        addBuyIcon(this);
    }

    addButtons() {
        addBuyButtons(this);
    }
}
