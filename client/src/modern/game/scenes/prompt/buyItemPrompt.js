import { loadClothingTexture } from "../../penguin/penguinClothing";
import { SCENE_BUY_ITEM_PROMPT } from "../sceneNames";
import { GamePromptScene } from "./gamePrompt";

export class BuyItemPromptScene extends GamePromptScene {
    constructor() {
        super(SCENE_BUY_ITEM_PROMPT);
    }

    init(data) {
        super.init(data);
        this.item = data.item;
        this.onConfirm = data.onConfirm;
    }

    createContent() {
        const promptCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
        promptCover.setOrigin(0, 0);
        promptCover.setInteractive();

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
        this.sceneManager.sendToTop(SCENE_BUY_ITEM_PROMPT);
    }

    addButtons() {
        if(this.onConfirm == null) {
            this.addPromptButton(658.5, 557, "Ok", () => this.close());
            return;
        }

        this.addPromptButton(550, 557, "Yes", () => {
            this.close();
            this.onConfirm(this.item.id);
        });

        this.addPromptButton(770, 557, "No", () => this.close());
    }

    async addItemIcon() {
        if(this.item.iconPath != null) {
            await this.loadIcon(this.item.iconPath, "furniture_icons_large", 1);
            return;
        }

        if(await this.loadIcon("assets/clothing/icons_large", "icons_large", 1)) {
            return;
        }

        await this.loadIcon("assets/clothing/icons", "icons", 2);
    }

    async loadIcon(path, prefix, scale) {
        const id = this.item.id;
        const key = `${prefix}_${id}`;
        const url = `${path}/${id}.json`;
        const res = await fetch(url, { method: "HEAD" });
        if(!res.headers.get("content-type")?.includes("json")) {
            return false;
        }

        loadClothingTexture(this, key, url, path, () => {
            if(!this.sys.isActive()) {
                return;
            }

            const icon = this.add.image(763, 299, key, `icons/${id}`);
            icon.setScale(scale);
        });

        return true;
    }

    close() {
        this.sceneManager.stop(SCENE_BUY_ITEM_PROMPT);
    }
}
