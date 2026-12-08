import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../shared/animations/animations.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { closeLoadingPopup, isLoadingPopupDone } from '../../../../../shared/game/scenes/loadingHelper.js';
import { SCENE_LOADING_POPUP } from '../../sceneNames.js';
import { getLoadingMessage, watchTargetLoad } from './loadingPopupHelper.js';

export class LoadingPopupScene extends BaseScene {
    constructor() {
        super(SCENE_LOADING_POPUP);
    }

    init(data) {
        super.init(data);
        this.target = data.target;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "loadingpopup",
            paths: ["assets/loading/popup/loadingpopup.json"]
        });
    }

    createContent() {
        if(isLoadingPopupDone(this)) {
            this.sceneManager.stop(SCENE_LOADING_POPUP);
            return;
        }

        // loadingPopupBlocker
        const loadingPopupBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.25);
        loadingPopupBlocker.setOrigin(0, 0);

        // loadingPopupWindow
        const loadingPopupWindow = this.add.image(406, 148, "loadingpopup", "loadingpopup/window");
        loadingPopupWindow.setOrigin(0, 0);

        // loadingPopupSpinner
        const loadingPopupSpinner = this.add.sprite(721, 341, "loadingpopup", "loadingpopup/spinner0001");
        loadingPopupSpinner.setOrigin(0, 0);

        // loadingPopupBarBackground
        const loadingPopupBarBackground = this.add.image(658, 438, "loadingpopup", "loadingpopup/barBackground");
        loadingPopupBarBackground.setOrigin(0, 0);

        // loadingPopupBar
        const loadingPopupBar = this.add.image(670, 450, "loadingpopup", "loadingpopup/bar");
        loadingPopupBar.setOrigin(0, 0);
        loadingPopupBar.scaleX = 0;

        // loadingPopupText
        const loadingPopupText = this.add.text(760, 498.7, getLoadingMessage(this.target), { fontFamily: "Arial", fontSize: "32px", color: "#ffffff", align: "center" });
        loadingPopupText.setOrigin(0.5, 0);

        // loadingPopupCloseButton
        const loadingPopupCloseButton = this.add.image(1028, 178, "loadingpopup", "loadingpopup/close");
        loadingPopupCloseButton.setOrigin(0, 0);

        // Creating animations starts here
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "loadingpopup_spinner",
            "phaserAnimationKey": "loadingpopup_spinner_play",
            "textureKey": "loadingpopup",
            "framePrefix": "loadingpopup/spinner",
            "frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });

        loadingPopupSpinner.play("loadingpopup_spinner_play");
        // Creating animations ends here

        // Setting global instances starts here
        this.loadingBar = loadingPopupBar;
        // Setting global instances ends here

        // Setting all interactives sprites starts here
        loadingPopupBlocker.setInteractive();
        loadingPopupCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(loadingPopupCloseButton, "loadingpopup/close");

        loadingPopupCloseButton.on("pointerup", () => {
            closeLoadingPopup(this);
        });
        // All interactive events end here

        watchTargetLoad(this);
    }
}
