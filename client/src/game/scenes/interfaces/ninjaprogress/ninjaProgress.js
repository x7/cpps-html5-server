import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_INTERFACE_NINJA_PROGRESS } from "../../sceneNames";
import { CARD_PANEL, CARD_TEXTS, PANEL_TITLES, PANELS, PROGRESS_PANEL, SCROLL_LISTS, SNOW_PANEL, SNOW_SUBTITLE, WINDOWS } from "./ninjaProgressData";
import { addBoxText, addPanelTitle, addScrollTitle, createCardSlots, createProgressWindow, createScrollList, getStarterDeckSize, setPanel, showCardPage, turnCardPage } from "./ninjaProgressHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class InterfaceNinjaProgressScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_NINJA_PROGRESS);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "ninjaprogress",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogress-pack.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "CandombeCyr",
            paths: ["assets/fonts/CandombeCyr.ttf"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpBurbankSmallBold",
            paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
        });
    }

    createContent() {
        this.panels = {};

        if(!this.anims.exists("ninjaprogress_power_outline")) {
            this.anims.create({
                key: "ninjaprogress_power_outline",
                frames: this.anims.generateFrameNames("ninjaprogress", { prefix: "ninjaprogress/powerOutline", start: 1, end: 10, zeroPad: 2 }),
                frameRate: 24,
                repeat: -1
            });
        }

        // ninjaprogress_snow_panel
        const ninjaprogress_snow_content = this.createPanelContent(SNOW_PANEL, "snowContentBase");

        const ninjaprogress_saga_frame = this.add.image(146, 269, "ninjaprogress", "ninjaprogress/sagaFrame");
        ninjaprogress_saga_frame.setOrigin(0, 0);
        ninjaprogress_snow_content.add(ninjaprogress_saga_frame);

        createScrollList(this, ninjaprogress_snow_content, SCROLL_LISTS.saga);
        addBoxText(this, ninjaprogress_snow_content, SNOW_SUBTITLE.box, SNOW_SUBTITLE.text, { font: "cpBurbankSmall", size: 28, color: "#240a03" });
        this.createPanelScroll(SNOW_PANEL, "snowScroll");

        // ninjaprogress_card_panel
        const ninjaprogress_card_content = this.createPanelContent(CARD_PANEL, "cardContent");

        const ninjaprogress_card_frame = this.add.image(248, 265, "ninjaprogress", "ninjaprogress/cardFrame");
        ninjaprogress_card_frame.setOrigin(0, 0);
        ninjaprogress_card_content.add(ninjaprogress_card_frame);

        createCardSlots(this, ninjaprogress_card_content);

        const ninjaprogress_page_prev = this.add.image(251, 405, "ninjaprogress", "ninjaprogress/pagePrev");
        ninjaprogress_page_prev.setOrigin(0, 0);
        ninjaprogress_card_content.add(ninjaprogress_page_prev);

        const ninjaprogress_page_next = this.add.image(1236, 405, "ninjaprogress", "ninjaprogress/pageNext");
        ninjaprogress_page_next.setOrigin(0, 0);
        ninjaprogress_card_content.add(ninjaprogress_page_next);

        const ninjaprogress_code_button = this.add.image(316, 700, "ninjaprogress", "ninjaprogress/cardCodeBtn");
        ninjaprogress_code_button.setOrigin(0, 0);
        ninjaprogress_card_content.add(ninjaprogress_code_button);

        const ninjaprogress_buy_button = this.add.image(840, 700, "ninjaprogress", "ninjaprogress/cardBuyBtn");
        ninjaprogress_buy_button.setOrigin(0, 0);
        ninjaprogress_card_content.add(ninjaprogress_buy_button);

        addBoxText(this, ninjaprogress_card_content, CARD_TEXTS.code.box, CARD_TEXTS.code.text, { font: "cpBurbankSmallBold", size: 24, color: "#f8d4ba" });
        addBoxText(this, ninjaprogress_card_content, CARD_TEXTS.buy.box, CARD_TEXTS.buy.text, { font: "cpBurbankSmallBold", size: 24, color: "#ffffff" });
        addBoxText(this, ninjaprogress_card_content, CARD_TEXTS.members.box, CARD_TEXTS.members.text, { font: "cpBurbankSmall", size: 20, color: "#42220f" }, "right");
        addBoxText(this, ninjaprogress_card_content, CARD_TEXTS.count.box, `${getStarterDeckSize()}`, { font: "cpBurbankSmallBold", size: 32, color: "#ffffff" });
        this.pageCounter = addBoxText(this, ninjaprogress_card_content, CARD_TEXTS.page.box, "", { font: "cpBurbankSmallBold", size: 28, color: "#442612" });
        this.pagePrev = ninjaprogress_page_prev;
        this.pageNext = ninjaprogress_page_next;

        this.createPanelScroll(CARD_PANEL, "cardScroll");

        // ninjaprogress_progress_panel
        const ninjaprogress_progress_content = this.createPanelContent(PROGRESS_PANEL, "progressContent");

        for(const data of WINDOWS) {
            createProgressWindow(this, ninjaprogress_progress_content, data);
        }

        const ninjaprogress_amulet = this.add.image(1192, 112, "ninjaprogress", "ninjaprogress/amulet");
        ninjaprogress_amulet.setOrigin(0, 0);
        ninjaprogress_progress_content.add(ninjaprogress_amulet);

        this.createPanelScroll(PROGRESS_PANEL, "progressScroll");

        // ninjaprogress_close_button
        const ninjaprogress_close_button = this.add.image(1442, 14, "ninjaprogress", "ninjaprogress/close");
        ninjaprogress_close_button.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        ninjaprogress_page_prev.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogress_page_next.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogress_code_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogress_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogress_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(ninjaprogress_page_prev, "ninjaprogress/pagePrev");
        addButtonStates(ninjaprogress_page_next, "ninjaprogress/pageNext");
        addButtonStates(ninjaprogress_code_button, "ninjaprogress/cardCodeBtn");
        addButtonStates(ninjaprogress_buy_button, "ninjaprogress/cardBuyBtn");

        ninjaprogress_page_prev.on("pointerup", () => {
            turnCardPage(this, -1);
        });

        ninjaprogress_page_next.on("pointerup", () => {
            turnCardPage(this, 1);
        });

        ninjaprogress_code_button.on("pointerup", () => {
            // TODO: redeem code prompt
            showFeatureNotAdded();
        });

        ninjaprogress_buy_button.on("pointerup", () => {
            // TODO: power cards shop
            showFeatureNotAdded();
        });

        ninjaprogress_close_button.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_NINJA_PROGRESS);
        });
        // All interactive events end here

        showCardPage(this, 1);
        setPanel(this, PROGRESS_PANEL, true);

        this.sceneManager.sendToTop(SCENE_INTERFACE_NINJA_PROGRESS);
    }

    createPanelContent(panel, frame) {
        const layout = PANELS[panel];
        const title = PANEL_TITLES[panel];
        const contentX = layout.content.x;
        const contentY = layout.content.y;

        // panel_content
        const panel_content = this.add.container(0, 0);

        // panel_background
        const panel_background = this.add.image(contentX, contentY, "ninjaprogress", `ninjaprogress/${frame}`);
        panel_background.setOrigin(0, 0);
        panel_content.add(panel_background);

        addPanelTitle(this, panel_content, title.box, layout.title, title.size);
        this.panels[panel] = { name: panel, content: panel_content };

        return panel_content;
    }

    createPanelScroll(panel, frame) {
        const layout = PANELS[panel];
        const scrollX = layout.scroll.x;
        const scrollY = layout.scroll.y;
        const titleBox = layout.scrollTitle;

        // panel_scroll
        const panel_scroll = this.add.container(scrollX, scrollY);

        // panel_scroll_button
        const panel_scroll_button = this.add.image(0, 0, "ninjaprogress", `ninjaprogress/${frame}`);
        panel_scroll_button.setOrigin(0, 0);
        panel_scroll.add(panel_scroll_button);

        const scrollTitleBox = {
            left: titleBox.left - scrollX,
            top: titleBox.top - scrollY,
            right: titleBox.right - scrollX,
            bottom: titleBox.bottom - scrollY
        };
        addScrollTitle(this, panel_scroll, scrollTitleBox, layout.title);

        panel_scroll_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        panel_scroll_button.on("pointerup", () => {
            setPanel(this, panel);
        });

        this.panels[panel].scroll = panel_scroll;
        this.panels[panel].scrollButton = panel_scroll_button;
    }
}
