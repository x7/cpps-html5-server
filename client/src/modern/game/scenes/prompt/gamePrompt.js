import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../shared/game/scenes/baseScene";
import { fitTextHeight } from "../../../../shared/game/scenes/textHelper.js";
import { SCENE_GAME_PROMPT } from "../sceneNames";
import { addPromptCover, addQuestionButtons } from "./promptHelper.js";

const PROMPT_FONTS = [
    "cpBurbankSmall",
    "cpBurbankSmallBold"
];

const MESSAGE_HEIGHT = 125;

export class GamePromptScene extends BaseScene {
    constructor(key = SCENE_GAME_PROMPT) {
        super(key);
    }

    init(data) {
        super.init(data);
        this.promptMessage = data.message;
        this.targetScene = data.targetScene;
        this.targetData = data.targetData;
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
        addPromptCover(this);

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
        fitTextHeight(promptMessage, MESSAGE_HEIGHT);

        addQuestionButtons(this);
        this.sceneManager.sendToTop(SCENE_GAME_PROMPT);
    }
}
