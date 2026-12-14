import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_NINJA_PROGRESS } from "../../sceneNames";
import { CARD_PANEL, CARD_TEXTS, PANEL_TITLES, PANELS, PROGRESS_PANEL, SCROLL_LISTS, SNOW_PANEL, SNOW_SUBTITLE, WINDOWS } from "./ninjaProgressData";
import { addBoxText, addPanelTitle, addScrollTitle, createCardSlots, createProgressWindow, createScrollList, setNinjaRank, setPanel, showCardPage, turnCardPage } from "./ninjaProgressHelper";
import { getCardPower, preloadCardPower, toCardList } from "../../../../../shared/game/scenes/games/cardjitsu/ninjaCards";
import { sendGetNinjaPacket } from "../../../../network/packets/world/waddlePacket";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class InterfaceNinjaProgressScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_NINJA_PROGRESS);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogress",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogress.json"]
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

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogressbelts",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogressbelts.json"]
        });

        preloadCardPower(this);
    }

    createContent() {
        this.panels = {};
        this.windowProgress = {};
        this.windows = {};
        this.cards = [];
        this.cardPower = getCardPower(this);

        if(!this.anims.exists("ninjaprogress_power_outline")) {
            this.anims.create({
                key: "ninjaprogress_power_outline",
                frames: this.anims.generateFrameNames("ninjaprogress", { prefix: "ninjaprogress/powerOutline", start: 1, end: 10, zeroPad: 2 }),
                frameRate: 24,
                repeat: -1
            });
        }

        // ninjaprogress_snow_panel
        const ninjaprogressSnowContent = this.createPanelContent(SNOW_PANEL, "snowContentBase");

        const ninjaprogressSagaFrame = this.add.image(146, 269, "ninjaprogress", "ninjaprogress/sagaFrame");
        ninjaprogressSagaFrame.setOrigin(0, 0);
        ninjaprogressSnowContent.add(ninjaprogressSagaFrame);

        createScrollList(this, ninjaprogressSnowContent, SCROLL_LISTS.saga);
        addBoxText(this, ninjaprogressSnowContent, SNOW_SUBTITLE.box, SNOW_SUBTITLE.text, { font: "cpBurbankSmall", size: 28, color: "#240a03" });
        this.createPanelScroll(SNOW_PANEL, "snowScroll");

        // ninjaprogress_card_panel
        const ninjaprogressCardContent = this.createPanelContent(CARD_PANEL, "cardContent");

        const ninjaprogressCardFrame = this.add.image(248, 265, "ninjaprogress", "ninjaprogress/cardFrame");
        ninjaprogressCardFrame.setOrigin(0, 0);
        ninjaprogressCardContent.add(ninjaprogressCardFrame);

        createCardSlots(this, ninjaprogressCardContent);

        const ninjaprogressPagePrev = this.add.image(251, 405, "ninjaprogress", "ninjaprogress/pagePrev");
        ninjaprogressPagePrev.setOrigin(0, 0);
        ninjaprogressCardContent.add(ninjaprogressPagePrev);

        const ninjaprogressPageNext = this.add.image(1236, 405, "ninjaprogress", "ninjaprogress/pageNext");
        ninjaprogressPageNext.setOrigin(0, 0);
        ninjaprogressCardContent.add(ninjaprogressPageNext);

        const ninjaprogressCodeButton = this.add.image(316, 700, "ninjaprogress", "ninjaprogress/cardCodeBtn");
        ninjaprogressCodeButton.setOrigin(0, 0);
        ninjaprogressCardContent.add(ninjaprogressCodeButton);

        const ninjaprogressBuyButton = this.add.image(840, 700, "ninjaprogress", "ninjaprogress/cardBuyBtn");
        ninjaprogressBuyButton.setOrigin(0, 0);
        ninjaprogressCardContent.add(ninjaprogressBuyButton);

        addBoxText(this, ninjaprogressCardContent, CARD_TEXTS.code.box, CARD_TEXTS.code.text, { font: "cpBurbankSmallBold", size: 24, color: "#f8d4ba" });
        addBoxText(this, ninjaprogressCardContent, CARD_TEXTS.buy.box, CARD_TEXTS.buy.text, { font: "cpBurbankSmallBold", size: 24, color: "#ffffff" });
        addBoxText(this, ninjaprogressCardContent, CARD_TEXTS.members.box, CARD_TEXTS.members.text, { font: "cpBurbankSmall", size: 20, color: "#42220f" }, "right");
        this.cardCount = addBoxText(this, ninjaprogressCardContent, CARD_TEXTS.count.box, "0", { font: "cpBurbankSmallBold", size: 32, color: "#ffffff" });
        this.pageCounter = addBoxText(this, ninjaprogressCardContent, CARD_TEXTS.page.box, "", { font: "cpBurbankSmallBold", size: 28, color: "#442612" });
        this.pagePrev = ninjaprogressPagePrev;
        this.pageNext = ninjaprogressPageNext;

        this.createPanelScroll(CARD_PANEL, "cardScroll");

        // ninjaprogress_progress_panel
        const ninjaprogressProgressContent = this.createPanelContent(PROGRESS_PANEL, "progressContent");

        for(const data of WINDOWS) {
            createProgressWindow(this, ninjaprogressProgressContent, data);
        }

        const ninjaprogressAmulet = this.add.image(1192, 112, "ninjaprogress", "ninjaprogress/amulet");
        ninjaprogressAmulet.setOrigin(0, 0);
        ninjaprogressProgressContent.add(ninjaprogressAmulet);

        this.createPanelScroll(PROGRESS_PANEL, "progressScroll");

        // ninjaprogressCloseButton
        const ninjaprogressCloseButton = this.add.image(1442, 14, "ninjaprogress", "ninjaprogress/close");
        ninjaprogressCloseButton.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        ninjaprogressPagePrev.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogressPageNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogressCodeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogressBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        ninjaprogressCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(ninjaprogressPagePrev, "ninjaprogress/pagePrev");
        addButtonStates(ninjaprogressPageNext, "ninjaprogress/pageNext");
        addButtonStates(ninjaprogressCodeButton, "ninjaprogress/cardCodeBtn");
        addButtonStates(ninjaprogressBuyButton, "ninjaprogress/cardBuyBtn");

        ninjaprogressPagePrev.on("pointerup", () => {
            turnCardPage(this, -1);
        });

        ninjaprogressPageNext.on("pointerup", () => {
            turnCardPage(this, 1);
        });

        ninjaprogressCodeButton.on("pointerup", () => {
            // TODO: redeem code prompt
            showFeatureNotAdded();
        });

        ninjaprogressBuyButton.on("pointerup", () => {
            // TODO: power cards shop
            showFeatureNotAdded();
        });

        ninjaprogressCloseButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_NINJA_PROGRESS);
        });
        // All interactive events end here

        showCardPage(this, 1);
        setPanel(this, PROGRESS_PANEL, true);

        this.sceneManager.sendToTop(SCENE_INTERFACE_NINJA_PROGRESS);
        sendGetNinjaPacket(true);
    }

    onNinjaData(packet) {
        this.cards = toCardList(packet.cards);
        this.cardCount.text = String(this.cards.length);
        setNinjaRank(this, packet.rank ?? 0, packet.progress ?? 0);
        showCardPage(this, 1);
    }

    createPanelContent(panel, frame) {
        const layout = PANELS[panel];
        const title = PANEL_TITLES[panel];
        const contentX = layout.content.x;
        const contentY = layout.content.y;

        // panelContent
        const panelContent = this.add.container(0, 0);

        // panelBackground
        const panelBackground = this.add.image(contentX, contentY, "ninjaprogress", `ninjaprogress/${frame}`);
        panelBackground.setOrigin(0, 0);
        panelContent.add(panelBackground);

        addPanelTitle(this, panelContent, title.box, layout.title, title.size);
        this.panels[panel] = { name: panel, content: panelContent };

        return panelContent;
    }

    createPanelScroll(panel, frame) {
        const layout = PANELS[panel];
        const scrollX = layout.scroll.x;
        const scrollY = layout.scroll.y;
        const titleBox = layout.scrollTitle;

        // panelScroll
        const panelScroll = this.add.container(scrollX, scrollY);

        // panelScrollButton
        const panelScrollButton = this.add.image(0, 0, "ninjaprogress", `ninjaprogress/${frame}`);
        panelScrollButton.setOrigin(0, 0);
        panelScroll.add(panelScrollButton);

        const scrollTitleBox = {
            left: titleBox.left - scrollX,
            top: titleBox.top - scrollY,
            right: titleBox.right - scrollX,
            bottom: titleBox.bottom - scrollY
        };
        addScrollTitle(this, panelScroll, scrollTitleBox, layout.title);

        panelScrollButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        panelScrollButton.on("pointerup", () => {
            setPanel(this, panel);
        });

        this.panels[panel].scroll = panelScroll;
        this.panels[panel].scrollButton = panelScrollButton;
    }
}
