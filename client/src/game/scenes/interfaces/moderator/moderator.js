import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_INTERFACE_MODERATOR } from "../../sceneNames";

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
        // moderator_background
        const moderator_background = this.add.image(58, 57, "moderator", "moderator/background");
        moderator_background.setOrigin(0, 0);

        // moderator_badge
        const moderator_badge = this.add.image(961, 194, "moderator", "moderator/badge");
        moderator_badge.setOrigin(0, 0);

        // moderator_info
        const moderator_info = this.add.image(755, 413, "moderator", "moderator/info");
        moderator_info.setOrigin(0, 0);

        // moderator_quiz_button (moderator/quizButtonOver, moderator/quizButtonDown)
        const moderator_quiz_button = this.add.image(845, 690, "moderator", "moderator/quizButton");
        moderator_quiz_button.setOrigin(0, 0);

        // moderator_close_button
        const moderator_close_button = this.add.image(1405, 55, "moderator", "moderator/close");
        moderator_close_button.setOrigin(0, 0);

        this.sceneManager.sendToTop(SCENE_INTERFACE_MODERATOR);
    }
}