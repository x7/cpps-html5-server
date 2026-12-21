import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_PSA_MISSIONS } from "../../sceneNames";
import { closeMissions, dragSlider, launchMission, scrollToBottom, scrollToTop, setupMissions, startSliderDrag, stopSliderDrag } from "./psamissionsHelper";

export class InterfacePsaMissionsScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_PSA_MISSIONS);
    }

    init(data = {}) {
        super.init(data);
        this.sliderDrag = null;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "psamissions",
            paths: ["assets/interfaces/psamissions/psamissions.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.AUDIO,
            name: "psamissions_select",
            paths: ["assets/interfaces/psamissions/select.mp3"]
        });
    }

    createContent() {
        // psamissionsBlocker
        const psamissionsBlocker = this.add.zone(0, 0, 1520, 960);
        psamissionsBlocker.setOrigin(0, 0);

        // psamissionsBack
        const psamissionsBack = this.add.image(0, 0, "psamissions", "psamissions/back");
        psamissionsBack.setOrigin(0, 0);

        // psamissionsPanelBack
        const psamissionsPanelBack = this.add.image(0, 0, "psamissions", "psamissions/panelBack");
        psamissionsPanelBack.setOrigin(0, 0);

        // psamissionsPanel
        const psamissionsPanel = this.add.container(0, 0);

        // psamissionsFront
        const psamissionsFront = this.add.image(0, 0, "psamissions", "psamissions/front");
        psamissionsFront.setOrigin(0, 0);

        // psamissionsTop
        const psamissionsTop = this.add.image(0, 0, "psamissions", "psamissions/top");
        psamissionsTop.setOrigin(0, 0);

        // psamissionsBottom
        const psamissionsBottom = this.add.image(0, 0, "psamissions", "psamissions/bottom");
        psamissionsBottom.setOrigin(0, 0);

        // psamissionsSlider
        const psamissionsSlider = this.add.image(1440, 262.4, "psamissions", "psamissions/slider");
        psamissionsSlider.setOrigin(0, 0);
        psamissionsSlider.visible = false;
        psamissionsSlider.alpha = 0;

        // psamissionsPrompt
        const psamissionsPrompt = this.add.image(0, 0, "psamissions", "psamissions/prompt");
        psamissionsPrompt.setOrigin(0, 0);
        psamissionsPrompt.visible = false;

        // psamissionsPromptButton
        const psamissionsPromptButton = this.add.image(0, 0, "psamissions", "psamissions/promptButton");
        psamissionsPromptButton.setOrigin(0, 0);
        psamissionsPromptButton.visible = false;

        // psamissionsPromptText
        const psamissionsPromptText = this.add.image(0, 0, "psamissions", "psamissions/promptText");
        psamissionsPromptText.setOrigin(0, 0);
        psamissionsPromptText.visible = false;

        // psamissionsClose
        const psamissionsClose = this.add.image(0, 0, "psamissions", "psamissions/close");
        psamissionsClose.setOrigin(0, 0);

        // psamissionsLogo
        const psamissionsLogo = this.add.sprite(0, 0, "psamissions", "psamissions/logo1");
        psamissionsLogo.setOrigin(0, 0);

        this.psamissions_panel = psamissionsPanel;
        this.psamissions_slider = psamissionsSlider;
        this.psamissions_top = psamissionsTop;
        this.psamissions_bottom = psamissionsBottom;
        this.psamissions_prompt = [psamissionsPrompt, psamissionsPromptButton, psamissionsPromptText];

        // Setting all interactives sprites starts here
        psamissionsBlocker.setInteractive();
        psamissionsPrompt.setInteractive();
        psamissionsPromptButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        psamissionsClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "psamissions_logo",
            "phaserAnimationKey": "psamissions_logo_play",
            "textureKey": "psamissions",
            "framePrefix": "psamissions/logo",
            "frames": Array.from({ length: 30 }, (_, i) => String(i + 1)),
            "frameRate": 24,
            "repeat": 0
        });

        // All interactive events start here
        addButtonStates(psamissionsTop, "psamissions/top");
        addButtonStates(psamissionsBottom, "psamissions/bottom");
        addButtonStates(psamissionsPromptButton, "psamissions/promptButton");
        addButtonStates(psamissionsClose, "psamissions/close");

        psamissionsTop.on("pointerdown", () => {
            scrollToTop(this);
        });

        psamissionsBottom.on("pointerdown", () => {
            scrollToBottom(this);
        });

        psamissionsSlider.on("pointerdown", (pointer) => {
            startSliderDrag(this, pointer);
        });

        this.input.on("pointermove", (pointer) => {
            dragSlider(this, pointer);
        });

        this.input.on("pointerup", () => {
            stopSliderDrag(this);
        });

        psamissionsPromptButton.on("pointerup", () => {
            launchMission(this);
        });

        psamissionsClose.on("pointerup", () => {
            closeMissions(this);
        });
        // All interactive events end here

        psamissionsLogo.play("psamissions_logo_play");
        setupMissions(this);
        this.sceneManager.sendToTop(SCENE_INTERFACE_PSA_MISSIONS);
    }
}
