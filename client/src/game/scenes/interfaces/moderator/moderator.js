import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_SAFETY_QUIZ } from "../../sceneNames";

export class InterfaceModeratorScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_MODERATOR);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "moderator",
            paths: ["assets/interfaces/moderator/moderator-pack.json"]
        });
    }

    createContent() {
        // moderator_blocker
        const moderator_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        moderator_blocker.setOrigin(0, 0);

        // moderator_background
        const moderator_background = this.add.image(58, 57, "moderator", "moderator/background");
        moderator_background.setOrigin(0, 0);

        // moderator_badge
        const moderator_badge = this.add.image(961, 194, "moderator", "moderator/badge");
        moderator_badge.setOrigin(0, 0);

        // moderator_info
        const moderator_info = this.add.image(755, 413, "moderator", "moderator/info");
        moderator_info.setOrigin(0, 0);

        // moderator_quiz_button
        const moderator_quiz_button = this.add.image(845, 690, "moderator", "moderator/quizButton");
        moderator_quiz_button.setOrigin(0, 0);

        // moderator_close_button
        const moderator_close_button = this.add.image(1405, 55, "moderator", "moderator/close");
        moderator_close_button.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        moderator_blocker.setInteractive();
        moderator_quiz_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        moderator_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        moderator_quiz_button.on("pointerover", () => {
            moderator_quiz_button.setFrame("moderator/quizButtonOver");
        });

        moderator_quiz_button.on("pointerout", () => {
            moderator_quiz_button.setFrame("moderator/quizButton");
        });

        moderator_quiz_button.on("pointerdown", () => {
            moderator_quiz_button.setFrame("moderator/quizButtonDown");
        });

        moderator_quiz_button.on("pointerup", () => {
            moderator_quiz_button.setFrame("moderator/quizButtonOver");
            this.sceneManager.stop(SCENE_INTERFACE_MODERATOR);
            this.sceneManager.launch(SCENE_INTERFACE_SAFETY_QUIZ, { startOnQuiz: true });
        });

        moderator_close_button.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_MODERATOR);
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_MODERATOR);
    }
}