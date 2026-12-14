import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import { launchMinigame } from "../../../../shared/game/minigames/minigames";
import { SCENE_GAME_PROMPT } from "../sceneNames";

const PROMPT_FONTS = [
    "cpBurbankSmall",
    "cpBurbankSmallBold"
];

export class GamePromptScene extends BaseScene {
    constructor(key = SCENE_GAME_PROMPT) {
        super(key);
    }

    init(data) {
        super.init(data);
        this.promptMessage = data.message;
        this.targetScene = data.targetScene;
        this.onConfirm = data.onConfirm;
        this.promptType = data.type ?? "question";
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "interface",
            paths: ["assets/interfaces/ui/interface.json"]
        });

        for(const font of PROMPT_FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }
    }

    createContent() {
        // promptCover
        const promptCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
        promptCover.setOrigin(0, 0);
        promptCover.setInteractive();

        // promptBg
        const promptBg = this.add.image(404, 217, "interface", "prompt_bg");
        promptBg.setOrigin(0, 0);

        // promptMessage
        const promptMessage = this.add.text(760, 315, this.promptMessage, {
            fontFamily: "cpBurbankSmall",
            fontSize: "32px",
            color: "#ffffff",
            align: "center",
            wordWrap: { width: 560 }
        });
        promptMessage.setOrigin(0.5, 0.5);

        this.addButtons();
        this.sceneManager.sendToTop(SCENE_GAME_PROMPT);
    }

    addButtons() {
        if(this.promptType === "ok") {
            this.addPromptButton(659, 384, "Ok", () => this.sceneManager.stop(SCENE_GAME_PROMPT));
            return;
        }

        this.addPromptButton(549, 384, "Yes", () => {
            this.sceneManager.stop(SCENE_GAME_PROMPT);
            this.confirm();
        });

        this.addPromptButton(769, 384, "No", () => {
            this.sceneManager.stop(SCENE_GAME_PROMPT);
        });
    }

    confirm() {
        if(this.onConfirm) {
            this.onConfirm();
            return;
        }

        launchMinigame(this.sceneManager, this.targetScene);
    }

    addPromptButton(x, y, label, onClick) {
        const btn = this.add.image(x, y, "interface", "prompt_btn");
        btn.setOrigin(0, 0);
        btn.setInteractive({ useHandCursor: true });
        addButtonStates(btn, "prompt_btn");
        btn.on("pointerup", () => this.time.delayedCall(0, onClick));

        const text = this.add.text(x + 101.5, y + 55, label, { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" });
        text.setOrigin(0.5, 0.5);

        return btn;
    }
}
