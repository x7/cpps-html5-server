import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CATALOG_NINJA, SCENE_INTERFACE_NINJA_PROGRESS } from "../../sceneNames";
import { CARD_PANEL, CARD_TEXTS, PROGRESS_PANEL, SNOW_PANEL, SNOW_SUBTITLE, WINDOWS } from "./ninjaProgressData";
import { addBoxText, createCardSlots, createFilms, createPanelContent, createPanelScroll, createProgressWindow, createRedeemOverlay, setPanel, setWindowRank, showCardPage, showFilms, turnCardPage } from "./ninjaProgressHelper";
import { createPowerOutline, getCardPower, preloadCardPower, toCardList } from "../../../../../shared/game/scenes/games/cardjitsu/ninjaCards";
import { sendGetNinjaPacket } from "../../../../network/packets/world/waddlePacket";
import { getGemFrame } from "../../../../../shared/game/penguin/amulet.js";

const POWER_CARDS_PAGE = 1;

export class InterfaceNinjaProgressScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_NINJA_PROGRESS);
    }

    init(data = {}) {
        super.init(data);
        this.startPanel = data.panel ?? PROGRESS_PANEL;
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
            paths: ["/shared/assets/fonts/CandombeCyr.ttf"]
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

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogressfire",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogressfire.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogresswater",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogresswater.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogresssnow",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogresssnow.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogressfinal",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogressfinal.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "ninjaprogressredeem",
            paths: ["assets/interfaces/ninjaprogress/ninjaprogressredeem.json"]
        });

        preloadCardPower(this);
    }

    createContent() {
        this.panels = {};
        this.windowProgress = {};
        this.windows = {};
        this.cards = [];
        this.cardPower = getCardPower(this);

        createPowerOutline(this, "ninjaprogress");

        // ninjaprogress_snow_panel
        const ninjaprogressSnowContent = createPanelContent(this, SNOW_PANEL, "snowContentBase");

        const ninjaprogressSagaFrame = this.add.image(146, 269, "ninjaprogress", "ninjaprogress/sagaFrame");
        ninjaprogressSagaFrame.setOrigin(0, 0);
        ninjaprogressSnowContent.add(ninjaprogressSagaFrame);

        createFilms(this, ninjaprogressSnowContent);
        addBoxText(this, ninjaprogressSnowContent, SNOW_SUBTITLE.box, SNOW_SUBTITLE.text, { font: "cpBurbankSmall", size: 28, color: "#240a03" });
        createPanelScroll(this, SNOW_PANEL, "snowScroll");

        // ninjaprogress_card_panel
        const ninjaprogressCardContent = createPanelContent(this, CARD_PANEL, "cardContent");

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

        createPanelScroll(this, CARD_PANEL, "cardScroll");

        // ninjaprogress_progress_panel
        const ninjaprogressProgressContent = createPanelContent(this, PROGRESS_PANEL, "progressContent");

        for(const data of WINDOWS) {
            createProgressWindow(this, ninjaprogressProgressContent, data);
        }

        const ninjaprogressAmulet = this.add.image(1192, 112, "ninjaprogressfinal", "ninjaprogress/amulet");
        ninjaprogressAmulet.setOrigin(0, 0);
        ninjaprogressProgressContent.add(ninjaprogressAmulet);
        this.amulet = ninjaprogressAmulet;

        createPanelScroll(this, PROGRESS_PANEL, "progressScroll");

        // ninjaprogressCloseButton
        const ninjaprogressCloseButton = this.add.image(1442, 14, "ninjaprogress", "ninjaprogress/close");
        ninjaprogressCloseButton.setOrigin(0, 0);

        // ninjaprogressRedeemOverlay
        const ninjaprogressRedeemOverlay = createRedeemOverlay(this);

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
            ninjaprogressRedeemOverlay.visible = true;
        });

        ninjaprogressBuyButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_NINJA_PROGRESS);
            this.sceneManager.launch(SCENE_CATALOG_NINJA, { page: POWER_CARDS_PAGE });
        });

        ninjaprogressCloseButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_NINJA_PROGRESS);
        });
        // All interactive events end here

        showCardPage(this, 1);
        setPanel(this, this.startPanel, true);

        this.sceneManager.sendToTop(SCENE_INTERFACE_NINJA_PROGRESS);
        sendGetNinjaPacket(true);
    }

    onNinjaData(packet) {
        this.cards = toCardList(packet.cards);
        this.cardCount.text = String(this.cards.length);
        this.amulet.setFrame(getGemFrame("ninjaprogress/amulet", packet.gems));
        setWindowRank(this, "ninja", { hasStarted: packet.rank > 0 || packet.progress > 0, rank: packet.rank, progress: packet.progress });
        setWindowRank(this, "fire", { hasStarted: packet.hasFireDeck, rank: packet.fireRank, progress: packet.fireProgress });
        setWindowRank(this, "water", { hasStarted: packet.hasWaterDeck, rank: packet.waterRank, progress: packet.waterProgress });
        setWindowRank(this, "snow", { hasStarted: packet.snowRank > 0 || packet.snowProgress > 0, rank: packet.snowRank, progress: packet.snowProgress });
        showFilms(this, packet.snowRank, packet.ownedItems);
        showCardPage(this, 1);
    }
}
