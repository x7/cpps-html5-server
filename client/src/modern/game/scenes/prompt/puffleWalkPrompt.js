import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import { SCENE_PUFFLE_WALK_PROMPT } from "../sceneNames";
import { BuyItemPromptScene } from "./buyItemPrompt";

export class PuffleWalkPromptScene extends BuyItemPromptScene {
    constructor() {
        super(SCENE_PUFFLE_WALK_PROMPT);
    }

    init(data) {
        super.init({ ...data, message: `Do you want to take ${data.puffle.name} for a walk or back to your igloo?` });
        this.icon = data.icon;
        this.onWalk = data.onWalk;
        this.closeWith = data.closeWith ?? [];
    }

    preloadContent() {
        super.preloadContent();

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "playercard",
            paths: ["assets/interfaces/playercard/playercard.json"]
        });
    }

    createContent() {
        super.createContent();

        const closeButton = this.add.image(1041, 221, "playercard", "playercard/close");
        closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(closeButton, "playercard/close");
        closeButton.on("pointerup", () => this.close());
    }

    addItemIcon() {
        const icon = this.add.image(763, 299, this.icon.key, this.icon.frame);
        icon.setOrigin(0.5, 0.5);
    }

    addButtons() {
        this.addPromptButton(550, 557, "Walk", () => {
            this.onWalk();
            this.close();
        });

        this.addPromptButton(770, 557, "Igloo", () => this.close());
    }

    close() {
        for(const name of this.closeWith) {
            this.sceneManager.stop(name);
        }

        super.close();
    }
}
