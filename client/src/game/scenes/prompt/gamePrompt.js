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

        // prompt_cover
        const prompt_cover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
        prompt_cover.setOrigin(0, 0);

        // prompt_bg
        const prompt_bg = this.add.image(404, 217, "interface", "prompt_bg");
        prompt_bg.setOrigin(0, 0);

        // prompt_message
        const prompt_message = this.add.text(760, 315, this.promptMessage, {
            fontFamily: "cpBurbankSmall",
            fontSize: "32px",
            color: "#ffffff",
            align: "center",
            wordWrap: { width: 560 }
        });
        prompt_message.setOrigin(0.5, 0.5);

        // yes_btn
        const yes_btn = this.add.image(549, 384, "interface", "prompt_btn");
        yes_btn.setOrigin(0, 0);

        // yes_text
        const yes_text = this.add.text(650.5, 439, "Yes", buttonStyle);
        yes_text.setOrigin(0.5, 0.5);

        // no_btn
        const no_btn = this.add.image(769, 384, "interface", "prompt_btn");
        no_btn.setOrigin(0, 0);

        // no_text
        const no_text = this.add.text(870.5, 439, "No", buttonStyle);
        no_text.setOrigin(0.5, 0.5);

        // Setting all interactives sprites starts here
        prompt_cover.setInteractive();
        yes_btn.setInteractive({ useHandCursor: true });
        no_btn.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(yes_btn, "prompt_btn");
        addButtonStates(no_btn, "prompt_btn");

        yes_btn.on("pointerup", () => {
            this.sceneManager.stop(SCENE_GAME_PROMPT);
            this.sceneManager.launch(this.targetScene);
        });

        no_btn.on("pointerup", () => {
            this.sceneManager.stop(SCENE_GAME_PROMPT);
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_GAME_PROMPT);
    }
}
