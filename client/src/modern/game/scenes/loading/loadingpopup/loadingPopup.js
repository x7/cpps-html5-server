import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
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
            type: ASSET_TYPES.MULTIATLAS,
            name: "loadingpopup",
            paths: ["assets/loading/popup/loadingpopup.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "load",
            paths: ["assets/loading/load.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.ANIMATION,
            name: "load-animations",
            paths: ["assets/loading/load-animations.json"]
        });
    }

    createContent() {
        if(isLoadingPopupDone(this)) {
            this.sceneManager.stop(SCENE_LOADING_POPUP);
            return;
        }

        // loadingpopupWindow
        const loadingpopupWindow = this.add.image(404, 145, "loadingpopup", "loadingpopup/window");
        loadingpopupWindow.setOrigin(0, 0);

        // loadingpopupBar
        const loadingpopupBar = this.add.image(649, 419.3, "load", "load/bar");
        loadingpopupBar.setOrigin(0, 0);

        // loadingpopupProgress
        const loadingpopupProgress = this.add.image(696, 433.3, "load", "load/progress");
        loadingpopupProgress.setOrigin(0, 0);

        // loadingpopupSpinner
        const loadingpopupSpinner = this.add.sprite(656, 425.3, "load", "load/spinner0001");
        loadingpopupSpinner.setOrigin(0, 0);
        loadingpopupSpinner.play("load_spinner_animation");

        // loadingpopupCloseButton
        const loadingpopupCloseButton = this.add.image(1025, 175, "loadingpopup", "loadingpopup/close");
        loadingpopupCloseButton.setOrigin(0, 0);

        this.load_progress = loadingpopupProgress;
        updateProgress(this);

        // Setting all interactives sprites starts here
        loadingpopupCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(loadingpopupCloseButton, "loadingpopup/close");

        loadingpopupCloseButton.on("pointerup", () => {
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
