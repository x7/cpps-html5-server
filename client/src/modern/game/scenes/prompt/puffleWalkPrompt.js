import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import { SCENE_PUFFLE_WALK_PROMPT } from "../sceneNames";
import { BuyItemPromptScene } from "./buyItemPrompt";
import { addPromptButton, closeWalkPrompt } from "./promptHelper.js";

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
        closeButton.on("pointerup", () => closeWalkPrompt(this));
    }

    addItemIcon() {
        this.add.image(763, 299, this.icon.key, this.icon.frame);
    }

    addButtons() {
        addPromptButton(this, 550, 557, "Walk", () => {
            this.onWalk();
            closeWalkPrompt(this);
        });

        addPromptButton(this, 770, 557, "Igloo", () => closeWalkPrompt(this));
    }
}
