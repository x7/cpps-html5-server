import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { addWidgetDrag } from "../../../../../shared/game/scenes/widgetDrag";
import { SCENE_INTERFACE_IGNORE_LIST } from "../../sceneNames";
import { changePage, createRows, refreshList } from "./ignoreListHelper.js";

export class InterfaceIgnoreListScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_IGNORE_LIST);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ignorelist",
            paths: ["assets/interfaces/ignorelist/ignorelist.json"]
        });
    }

    createContent() {
        // ignoreBackground
        const ignoreBackground = this.add.image(920, 160, "ignorelist", "background");

        // ignoreTab
        const ignoreTab = this.add.image(920, 160, "ignorelist", "tab");

        // ignoreTitleText
        const ignoreTitleText = this.add.text(1142, 187.9, "Ignore List", { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" });
        ignoreTitleText.setOrigin(0.5, 0);

        // ignoreCloseButton
        const ignoreCloseButton = this.add.image(1320, 208, "ignorelist", "close");

        // ignoreBackButton
        const ignoreBackButton = this.add.image(1320, 270.6, "ignorelist", "back");

        // ignoreNextButton
        const ignoreNextButton = this.add.image(1320, 697.2, "ignorelist", "next");

        // ignoreContainer
        const ignoreContainer = this.add.container(0, 0);
        ignoreContainer.add([ignoreBackground, ignoreTab, ignoreTitleText, ignoreCloseButton, ignoreBackButton, ignoreNextButton]);

        this.rows = createRows(this, ignoreContainer);
        this.page = 0;

        // Setting all interactives sprites starts here
        ignoreBackground.setInteractive({ pixelPerfect: true });
        ignoreTab.setInteractive({ pixelPerfect: true });
        ignoreCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ignoreBackButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ignoreNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(ignoreCloseButton, "close");
        addButtonStates(ignoreBackButton, "back");
        addButtonStates(ignoreNextButton, "next");

        ignoreCloseButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_IGNORE_LIST);
        });

        ignoreBackButton.on("pointerup", () => {
            changePage(this, -1);
        });

        ignoreNextButton.on("pointerup", () => {
            changePage(this, 1);
        });

        addWidgetDrag(this, ignoreContainer, ignoreBackground);
        addWidgetDrag(this, ignoreContainer, ignoreTab);
        // All interactive events end here

        refreshList(this);
        this.sceneManager.sendToTop(SCENE_INTERFACE_IGNORE_LIST);
    }
}
