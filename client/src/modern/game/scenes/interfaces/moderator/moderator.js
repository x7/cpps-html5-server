import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_SAFETY_QUIZ } from "../../sceneNames";

export class InterfaceModeratorScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_MODERATOR);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "moderator",
            paths: ["assets/interfaces/moderator/moderator.json"]
        });
    }

    createContent() {
        // moderatorBlocker
        const moderatorBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        moderatorBlocker.setOrigin(0, 0);

        // moderatorBackground
        const moderatorBackground = this.add.image(58, 57, "moderator", "moderator/background");
        moderatorBackground.setOrigin(0, 0);

        // moderatorBadge
        const moderatorBadge = this.add.image(961, 194, "moderator", "moderator/badge");
        moderatorBadge.setOrigin(0, 0);

        // moderatorInfo
        const moderatorInfo = this.add.image(755, 413, "moderator", "moderator/info");
        moderatorInfo.setOrigin(0, 0);

        // moderatorQuizButton
        const moderatorQuizButton = this.add.image(845, 690, "moderator", "moderator/quizButton");
        moderatorQuizButton.setOrigin(0, 0);

        // moderatorCloseButton
        const moderatorCloseButton = this.add.image(1405, 55, "moderator", "moderator/close");
        moderatorCloseButton.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        moderatorBlocker.setInteractive();
        moderatorQuizButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        moderatorCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        moderatorQuizButton.on("pointerover", () => {
            moderatorQuizButton.setFrame("moderator/quizButtonOver");
        });

        moderatorQuizButton.on("pointerout", () => {
            moderatorQuizButton.setFrame("moderator/quizButton");
        });

        moderatorQuizButton.on("pointerdown", () => {
            moderatorQuizButton.setFrame("moderator/quizButtonDown");
        });

        moderatorQuizButton.on("pointerup", () => {
            moderatorQuizButton.setFrame("moderator/quizButtonOver");
            this.sceneManager.stop(SCENE_INTERFACE_MODERATOR);
            this.sceneManager.launch(SCENE_INTERFACE_SAFETY_QUIZ, { startOnQuiz: true });
        });

        moderatorCloseButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_MODERATOR);
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_MODERATOR);
    }
}