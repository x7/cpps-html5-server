import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { addWidgetDrag } from "../../../../../shared/game/scenes/widgetDrag";
import { getIgnoredNames } from "../../../../../shared/game/friends/ignoreList.js";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";
import { clickIgnoreButton } from "../friends/friendsHelper";
import { SCENE_INTERFACE_IGNORE_LIST } from "../../sceneNames";

const ROW_YS = [46.85, 72.85, 98.85, 124.85, 150.85, 176.85, 202.85, 228.85, 254.6];
const WIDGET = { x: 460, y: 80 };
const IGNORE_ICON = "icon:5";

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
        const nameStyle = { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#ffffff" };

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

        this.rows = ROW_YS.map((y) => this.createRow(ignoreContainer, y, nameStyle));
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
            this.changePage(-1);
        });

        ignoreNextButton.on("pointerup", () => {
            this.changePage(1);
        });

        addWidgetDrag(this, ignoreContainer, ignoreBackground);
        addWidgetDrag(this, ignoreContainer, ignoreTab);
        // All interactive events end here

        this.refreshList();
        this.sceneManager.sendToTop(SCENE_INTERFACE_IGNORE_LIST);
    }

    createRow(container, y, nameStyle) {
        const rowY = (WIDGET.y + y) * 2;
        const button = this.add.image((WIDGET.x + 98.9) * 2, rowY + 20, "ignorelist", "row");
        const icon = this.add.image((WIDGET.x + 30.75) * 2, rowY + 19.9, "ignorelist", IGNORE_ICON);
        const name = this.add.text(1012, rowY + 4, "", nameStyle);
        container.add([button, icon, name]);

        button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(button, "row");
        const row = { button, icon, name, username: null };
        button.on("pointerup", () => {
            clickIgnoreButton(row.username);
        });

        return row;
    }

    changePage(step) {
        const page = this.page + step;
        const count = getIgnoredNames().length;
        if(page < 0 || page * ROW_YS.length >= count) {
            return;
        }

        this.page = page;
        this.refreshList();
    }

    refreshList() {
        const names = getIgnoredNames();
        const maxPage = Math.max(0, Math.ceil(names.length / ROW_YS.length) - 1);
        this.page = Math.min(this.page, maxPage);

        const start = this.page * ROW_YS.length;
        for(let idx = 0; idx < this.rows.length; idx++) {
            this.setRow(this.rows[idx], names[start + idx]);
        }
    }

    setRow(row, username) {
        const shown = username != null;
        row.username = username ?? null;
        row.button.input.enabled = shown;
        row.icon.setVisible(shown);
        row.name.setText(shown ? getDisplayName(username) : "");
    }
}
