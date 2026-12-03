import { ASSET_TYPES } from "../../assets/assetTypes";
import { BaseScene } from "../baseScene";
import { addButtonStates } from "../buttonHelper";
import { SCENE_GAME_PROMPT } from "../sceneNames";

const PROMPT_FONTS = [
    "cpBurbankSmall",
    "cpBurbankSmallBold"
];

export class GamePromptScene extends BaseScene {
    constructor() {
        super(SCENE_GAME_PROMPT);
    }

    init(data) {
        super.init(data);
        this.promptMessage = data.message;
        this.targetScene = data.targetScene;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "interface",
            paths: ["assets/interfaces/ui/interface-pack.json"]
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
        const buttonStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff" };

        // promptCover
        const promptCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
        promptCover.setOrigin(0, 0);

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

        // yesBtn
        const yesBtn = this.add.image(549, 384, "interface", "prompt_btn");
        yesBtn.setOrigin(0, 0);

        // yesText
        const yesText = this.add.text(650.5, 439, "Yes", buttonStyle);
        yesText.setOrigin(0.5, 0.5);

        // noBtn
        const noBtn = this.add.image(769, 384, "interface", "prompt_btn");
        noBtn.setOrigin(0, 0);

        // noText
        const noText = this.add.text(870.5, 439, "No", buttonStyle);
        noText.setOrigin(0.5, 0.5);

        // Setting all interactives sprites starts here
        promptCover.setInteractive();
        yesBtn.setInteractive({ useHandCursor: true });
        noBtn.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(yesBtn, "prompt_btn");
        addButtonStates(noBtn, "prompt_btn");

        yesBtn.on("pointerup", () => {
            this.sceneManager.stop(SCENE_GAME_PROMPT);
            this.sceneManager.launch(this.targetScene);
        });

        noBtn.on("pointerup", () => {
            this.sceneManager.stop(SCENE_GAME_PROMPT);
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_GAME_PROMPT);
    }
}
