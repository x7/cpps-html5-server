import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_LOADING_POPUP } from "../../sceneNames";
import { updateProgress } from "../loadingHelper";
import { isLoadingPopupDone } from "./loadingPopupHelper";

export class LoadingPopupScene extends BaseScene {
    constructor() {
        super(SCENE_LOADING_POPUP);
    }

    init(data) {
        super.init(data);
        this.target = data.target;
        this.progress = 0;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "loadingpopup",
            paths: ["assets/loading/popup/loadingpopup-pack.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "load",
            paths: ["assets/loading/load-pack.json"]
        });
    }

    createContent() {
        if(isLoadingPopupDone(this)) {
            this.sceneManager.stop(SCENE_LOADING_POPUP);
            return;
        }

        // loadingpopup_window
        const loadingpopup_window = this.add.image(404, 145, "loadingpopup", "loadingpopup/window");
        loadingpopup_window.setOrigin(0, 0);

        // loadingpopup_bar
        const loadingpopup_bar = this.add.image(649, 419.3, "load", "load/bar");
        loadingpopup_bar.setOrigin(0, 0);

        // loadingpopup_progress
        const loadingpopup_progress = this.add.image(696, 433.3, "load", "load/progress");
        loadingpopup_progress.setOrigin(0, 0);

        // loadingpopup_spinner
        const loadingpopup_spinner = this.add.sprite(656, 425.3, "load", "load/spinner0001");
        loadingpopup_spinner.setOrigin(0, 0);
        loadingpopup_spinner.play("load_spinner_animation");

        // loadingpopup_close_button
        const loadingpopup_close_button = this.add.image(1025, 175, "loadingpopup", "loadingpopup/close");
        loadingpopup_close_button.setOrigin(0, 0);

        this.load_progress = loadingpopup_progress;
        updateProgress(this);

        // Setting all interactives sprites starts here
        loadingpopup_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(loadingpopup_close_button, "loadingpopup/close");

        loadingpopup_close_button.on("pointerup", () => {
            this.sceneManager.stop(this.target);
            this.sceneManager.stop(SCENE_LOADING_POPUP);
        });
        // All interactive events end here

        this.tweens.add({
            targets: this,
            progress: 1,
            duration: 3000,
            repeat: -1,
            onUpdate: () => {
                updateProgress(this);
            }
        });

        this.cameras.main.visible = false;
        this.time.delayedCall(150, () => {
            this.cameras.main.visible = true;
        });

        this.sceneManager.sendToTop(SCENE_LOADING_POPUP);
    }
}
