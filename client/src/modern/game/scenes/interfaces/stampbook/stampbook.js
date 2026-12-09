import Phaser from "phaser";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { CONTENTS_PAGE, clickStartCurl, createBook, createContents, createCoverText, createTabs, nextPage, openBook, previousPage, closeRecentStamps, pageRecentList, scrollList, showCover } from "../../../../../shared/game/scenes/stampbook/stampbookHelper";
import { createPolaroids } from "../../../../../shared/game/scenes/stampbook/polaroidHelper";
import { loadStampBook } from "../../../../network/packets/penguin/stampPacket";
import { SCENE_INTERFACE_STAMP_BOOK } from "../../sceneNames";
import { showFeatureNotAdded } from "../../error/errorHelper";
import stampsData from "../../../gamedata/interfaces/stamps.json";

export class InterfaceStampBookScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_STAMP_BOOK);
    }

    init(data) {
        super.init(data);
        this.username = data.username;
        this.editable = data.editable;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "stampbook",
            paths: ["assets/interfaces/stampbook/stampbook.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "stampbookRecent",
            paths: ["assets/interfaces/stampbook/recent.json"]
        });

        for(const font of ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }
    }

    createContent() {
        this.book = createBook(stampsData);
        this.page = CONTENTS_PAGE;
        this.listPage = 0;
        this.owned = new Set();
        this.listLabelY = 15.3;
        this.styles = {
            name: { fontFamily: "cpBurbankSmallBold", fontSize: "108px" },
            stamps: { fontFamily: "cpBurbankSmallBold", fontSize: "28px" },
            list: { fontFamily: "cpBurbankSmallBold", fontSize: "24px" }
        };
        const titleStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "60px", color: "#666666" };
        const recentTextStyle = { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center", lineSpacing: 6 };

        // stampbookBlocker
        const stampbookBlocker = this.add.zone(0, 0, 1520, 960);
        stampbookBlocker.setOrigin(0, 0);

        // cover
        const cover = this.add.container(0, 0);

        // coverColour
        const coverColour = this.add.image(94, 135, "stampbook", "stampbook/coverColour");
        coverColour.setOrigin(0, 0);
        cover.add(coverColour);

        // coverClasp
        const coverClasp = this.add.image(1250, 446, "stampbook", "stampbook/coverClasp");
        coverClasp.setOrigin(0, 0);
        cover.add(coverClasp);

        // coverClaspIcon
        const coverClaspIcon = this.add.image(1308, 486, "stampbook", "stampbook/coverClaspIcon");
        coverClaspIcon.setOrigin(0, 0);
        cover.add(coverClaspIcon);

        // coverText
        createCoverText(this, cover, this.username);

        // coverClaspHighlight
        const coverClaspHighlight = this.add.image(1254, 446, "stampbook", "stampbook/coverClaspHighlight");
        coverClaspHighlight.setOrigin(0, 0);
        cover.add(coverClaspHighlight);

        // coverWordmark
        const coverWordmark = this.add.image(1106, 669, "stampbook", "stampbook/coverWordmark");
        coverWordmark.setOrigin(0, 0);
        cover.add(coverWordmark);

        // coverClose
        const coverClose = this.add.image(1331, 171, "stampbook", "stampbook/coverClose");
        coverClose.setOrigin(0, 0);
        cover.add(coverClose);

        // coverEdit
        const coverEdit = this.add.image(1431, 860, "stampbook", "stampbook/coverEdit");
        coverEdit.setOrigin(0, 0);
        coverEdit.visible = this.editable;
        cover.add(coverEdit);

        // inside
        const inside = this.add.container(0, 0);

        // insideDim
        const insideDim = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.36);
        insideDim.setOrigin(0, 0);
        inside.add(insideDim);

        // insideBook
        const insideBook = this.add.image(0, 32, "stampbook", "stampbook/insideBook");
        insideBook.setOrigin(0, 0);
        inside.add(insideBook);

        // insidePage
        const insidePage = this.add.image(39.8, 236.4, "stampbook", "stampbook/page/0");
        inside.add(insidePage);

        // startCurl
        const startCurl = this.add.image(31, 36, "stampbook", "stampbook/startCurl");
        startCurl.setOrigin(0, 0);
        inside.add(startCurl);

        // startCurlLabel
        const startCurlLabel = this.add.text(37.2, 45.4, "Cover", { fontFamily: "cpBurbankSmall", fontSize: "18px", color: "#333333" });
        startCurlLabel.setOrigin(1, 0);
        startCurlLabel.setAngle(-90.42);
        startCurlLabel.setScale(1, 1.16);
        inside.add(startCurlLabel);

        // insideRings
        const insideRings = this.add.image(0, 129, "stampbook", "stampbook/insideRings");
        insideRings.setOrigin(0, 0);
        inside.add(insideRings);

        // prevCurl
        const prevCurl = this.add.image(34, 703, "stampbook", "stampbook/prevCurl");
        prevCurl.setOrigin(0, 0);
        inside.add(prevCurl);

        // nextCurl
        const nextCurl = this.add.image(1328, 651, "stampbook", "stampbook/nextCurl");
        nextCurl.setOrigin(0, 0);
        inside.add(nextCurl);

        // exitCurl
        const exitCurl = this.add.image(1329, 46, "stampbook", "stampbook/exitCurl");
        exitCurl.setOrigin(0, 0);
        inside.add(exitCurl);

        // insideLines
        const insideLines = this.add.image(191, 84, "stampbook", "stampbook/insideLines");
        insideLines.setOrigin(0, 0);
        inside.add(insideLines);

        // insidePageNumber
        const insidePageNumber = this.add.text(1197.4, 109, "", { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#666666" });
        inside.add(insidePageNumber);

        // insideTotalLabel
        const insideTotalLabel = this.add.text(1148.1, 101.5, "", { fontFamily: "cpBurbankSmallBold", fontSize: "30px", color: "#666666" });
        insideTotalLabel.setOrigin(1, 0);
        insideTotalLabel.setScale(0.907);
        inside.add(insideTotalLabel);

        // insideTotalValue
        const insideTotalValue = this.add.text(1148.1, 131, "", { fontFamily: "cpBurbankBgWdBold", fontSize: "32px", color: "#666666" });
        insideTotalValue.setOrigin(1, 0);
        insideTotalValue.setScale(0.907);
        inside.add(insideTotalValue);

        // contentsView
        const contentsView = this.add.container(0, 0);
        inside.add(contentsView);

        // contentsTitle
        const contentsTitle = this.add.text(192.9, 89.6, "Contents", titleStyle);
        contentsView.add(contentsTitle);

        // contentsLegend
        const contentsLegend = this.add.image(1000, 217, "stampbook", "stampbook/contentsLegend");
        contentsLegend.setOrigin(0, 0);
        contentsView.add(contentsLegend);

        // subView
        const subView = this.add.container(0, 0);
        inside.add(subView);

        // subTitle
        const subTitle = this.add.text(297.9, 87.1, "", titleStyle);
        subView.add(subTitle);

        // subHeader
        const subHeader = this.add.image(232.4, 128.5, "stampbook", "stampbook/header/5");
        subView.add(subHeader);

        // subList
        const subList = this.add.container(186.2, 213.9);
        subView.add(subList);

        // subScrollUp
        const subScrollUp = this.add.image(1262.4, 241.4, "stampbook", "stampbook/scrollUp");
        subView.add(subScrollUp);

        // subScrollDown
        const subScrollDown = this.add.image(1262.4, 607.2, "stampbook", "stampbook/scrollDown");
        subView.add(subScrollDown);

        // stampsView
        const stampsView = this.add.container(0, 0);
        inside.add(stampsView);

        // stampsTitle
        const stampsTitle = this.add.text(298.9, 102.9, "", { ...titleStyle, fontSize: "50px" });
        stampsView.add(stampsTitle);

        // stampsHeader
        const stampsHeader = this.add.image(232.4, 128.5, "stampbook", "stampbook/header/5");
        stampsView.add(stampsHeader);

        // stampsList
        const stampsList = this.add.container(184, 202);
        stampsView.add(stampsList);

        // stampsPolaroids
        const stampsPolaroids = this.add.image(933, 222, "stampbook", "stampbook/polaroids");
        stampsPolaroids.setOrigin(0, 0);
        stampsView.add(stampsPolaroids);

        // stampsPolaroid3
        const stampsPolaroid3 = this.add.container(1127.5, 577);
        stampsPolaroid3.setAngle(10.5);
        stampsPolaroid3.setScale(0.999);
        stampsView.add(stampsPolaroid3);

        // stampsPolaroid2
        const stampsPolaroid2 = this.add.container(938, 441.5);
        stampsPolaroid2.setAngle(-18.54);
        stampsPolaroid2.setScale(0.999);
        stampsView.add(stampsPolaroid2);

        // stampsPolaroid1
        const stampsPolaroid1 = this.add.container(1139.5, 202.5);
        stampsPolaroid1.setAngle(10.5);
        stampsPolaroid1.setScale(0.999);
        stampsView.add(stampsPolaroid1);

        // stampsScrollUp
        const stampsScrollUp = this.add.image(887.8, 229.5, "stampbook", "stampbook/scrollUp");
        stampsView.add(stampsScrollUp);

        // stampsScrollDown
        const stampsScrollDown = this.add.image(887.8, 749.7, "stampbook", "stampbook/scrollDown");
        stampsView.add(stampsScrollDown);

        // pinsView
        const pinsView = this.add.container(0, 0);
        inside.add(pinsView);

        // pinsTitle
        const pinsTitle = this.add.text(298.9, 86.9, "Pins", { ...titleStyle, fontSize: "56px" });
        pinsView.add(pinsTitle);

        // pinsHeader
        const pinsHeader = this.add.image(232.4, 128.5, "stampbook", "stampbook/header/9001");
        pinsView.add(pinsHeader);

        // recentView
        const recentView = this.add.container(0, 0);
        recentView.visible = false;

        // recentBlocker
        const recentBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.6);
        recentBlocker.setOrigin(0, 0);
        recentView.add(recentBlocker);

        // recentBox
        const recentBox = this.add.container(392, 0);
        recentView.add(recentBox);

        // recentTop
        const recentTop = this.add.image(0, 0, "stampbookRecent", "recent/top");
        recentTop.setOrigin(0, 0);
        recentBox.add(recentTop);

        // recentMiddle
        const recentMiddle = this.add.image(0, 0, "stampbookRecent", "recent/middle");
        recentMiddle.setOrigin(0, 0);
        recentBox.add(recentMiddle);

        // recentBottom
        const recentBottom = this.add.image(0, 0, "stampbookRecent", "recent/bottom");
        recentBottom.setOrigin(0, 0);
        recentBox.add(recentBottom);

        // recentTitle
        const recentTitle = this.add.text(366.9, 38.2, "Your New Stamps", { fontFamily: "cpBurbankSmallBold", fontSize: "50px", color: "#ffffff" });
        recentTitle.setOrigin(0.5, 0);
        recentBox.add(recentTitle);

        // recentDescription
        const recentDescription = this.add.text(367, 94.2, "These are your recently earned stamps:", { ...recentTextStyle, wordWrap: { width: 698 } });
        recentDescription.setOrigin(0.5, 0);
        recentBox.add(recentDescription);

        // recentList
        const recentList = this.add.container(0, 184);
        recentBox.add(recentList);

        // recentListBg
        const recentListBg = this.add.image(0, 0, "stampbookRecent", "recent/list1");
        recentListBg.setOrigin(0, 0);
        recentList.add(recentListBg);

        // recentItems
        const recentItems = this.add.container(0, 0);
        recentList.add(recentItems);

        // recentLeft
        const recentLeft = this.add.image(28, 228, "stampbookRecent", "recent/left");
        recentList.add(recentLeft);

        // recentRight
        const recentRight = this.add.image(812, 228, "stampbookRecent", "recent/right");
        recentList.add(recentRight);

        // recentCongrats
        const recentCongrats = this.add.text(366.6, 0, "", recentTextStyle);
        recentCongrats.setOrigin(0.5, 0);
        recentBox.add(recentCongrats);

        // recentClose
        const recentClose = this.add.image(686.6, 50.2, "stampbookRecent", "recent/close");
        recentBox.add(recentClose);

        // descBox
        const descBox = this.add.container(0, 0);
        descBox.visible = false;

        // descLeft
        const descLeft = this.add.image(0, 0, "stampbook", "stampbook/descLeft");
        descBox.add(descLeft);

        // descMiddle
        const descMiddle = this.add.image(111.9, 0, "stampbook", "stampbook/descMiddle");
        descBox.add(descMiddle);

        // descRight
        const descRight = this.add.image(116, 0, "stampbook", "stampbook/descRight");
        descBox.add(descRight);

        // descBadge
        const descBadge = this.add.image(116, 0, "stampbook", "stampbook/descBadge");
        descBox.add(descBadge);

        // descTitle
        const descTitle = this.add.text(22.9, 22.7, "", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#000000" });
        descBox.add(descTitle);

        // descText
        const descText = this.add.text(23, 58.7, "", { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#595959", wordWrap: { width: 248 } });
        descBox.add(descText);

        this.cover = cover;
        this.inside = inside;
        this.insidePage = insidePage;
        this.startCurl = startCurl;
        this.startCurlLabel = startCurlLabel;
        this.prevCurl = prevCurl;
        this.insideLines = insideLines;
        this.insidePageNumber = insidePageNumber;
        this.insideTotalLabel = insideTotalLabel;
        this.insideTotalValue = insideTotalValue;
        this.contentsView = contentsView;
        this.subView = subView;
        this.subTitle = subTitle;
        this.subHeader = subHeader;
        this.subList = subList;
        this.subScrollUp = subScrollUp;
        this.subScrollDown = subScrollDown;
        this.stampsView = stampsView;
        this.stampsTitle = stampsTitle;
        this.stampsHeader = stampsHeader;
        this.stampsList = stampsList;
        this.stampsScrollUp = stampsScrollUp;
        this.stampsScrollDown = stampsScrollDown;
        this.descBox = descBox;
        this.descMiddle = descMiddle;
        this.descRight = descRight;
        this.descBadge = descBadge;
        this.descTitle = descTitle;
        this.descText = descText;
        this.pinsView = pinsView;
        this.recentView = recentView;
        this.recentBox = recentBox;
        this.recentTop = recentTop;
        this.recentMiddle = recentMiddle;
        this.recentBottom = recentBottom;
        this.recentList = recentList;
        this.recentListBg = recentListBg;
        this.recentItems = recentItems;
        this.recentLeft = recentLeft;
        this.recentRight = recentRight;
        this.recentCongrats = recentCongrats;

        createTabs(this);
        createContents(this);

        // Setting all interactives sprites starts here
        stampbookBlocker.setInteractive();
        coverClasp.setInteractive({ pixelPerfect: true, useHandCursor: true });
        coverClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        coverEdit.setInteractive({ pixelPerfect: true, useHandCursor: true });
        startCurl.setInteractive({ pixelPerfect: true, useHandCursor: true });
        prevCurl.setInteractive({ pixelPerfect: true, useHandCursor: true });
        nextCurl.setInteractive({ pixelPerfect: true, useHandCursor: true });
        exitCurl.setInteractive({ pixelPerfect: true, useHandCursor: true });
        subScrollUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
        subScrollDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
        stampsScrollUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
        stampsScrollDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
        recentBlocker.setInteractive();
        recentClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        recentLeft.setInteractive({ pixelPerfect: true, useHandCursor: true });
        recentRight.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(coverClose, "stampbook/coverClose");
        addButtonStates(coverEdit, "stampbook/coverEdit");
        addButtonStates(prevCurl, "stampbook/prevCurl");
        addButtonStates(nextCurl, "stampbook/nextCurl");
        addButtonStates(exitCurl, "stampbook/exitCurl");
        addButtonStates(subScrollUp, "stampbook/scrollUp");
        addButtonStates(subScrollDown, "stampbook/scrollDown");
        addButtonStates(stampsScrollUp, "stampbook/scrollUp");
        addButtonStates(stampsScrollDown, "stampbook/scrollDown");
        addButtonStates(startCurl, "stampbook/startCurl");
        addButtonStates(recentClose, "recent/close");
        addButtonStates(recentLeft, "recent/left");
        addButtonStates(recentRight, "recent/right");

        coverClasp.on("pointerup", () => {
            openBook(this);
        });

        coverClose.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_STAMP_BOOK);
        });

        coverEdit.on("pointerup", () => {
            showFeatureNotAdded();
        });

        startCurl.on("pointerup", () => {
            clickStartCurl(this);
        });

        prevCurl.on("pointerup", () => {
            previousPage(this);
        });

        nextCurl.on("pointerup", () => {
            nextPage(this);
        });

        exitCurl.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_STAMP_BOOK);
        });

        subScrollUp.on("pointerup", () => {
            scrollList(this, -1);
        });

        subScrollDown.on("pointerup", () => {
            scrollList(this, 1);
        });

        stampsScrollUp.on("pointerup", () => {
            scrollList(this, -1);
        });

        stampsScrollDown.on("pointerup", () => {
            scrollList(this, 1);
        });

        recentClose.on("pointerup", () => {
            closeRecentStamps(this);
        });

        recentLeft.on("pointerup", () => {
            pageRecentList(this, -1);
        });

        recentRight.on("pointerup", () => {
            pageRecentList(this, 1);
        });
        // All interactive events end here

        createPolaroids(this, [stampsPolaroid1, stampsPolaroid2, stampsPolaroid3]);
        showCover(this);
        loadStampBook(this);
        this.sceneManager.sendToTop(SCENE_INTERFACE_STAMP_BOOK);
    }
}
