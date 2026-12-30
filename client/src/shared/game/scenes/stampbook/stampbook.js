import Phaser from "phaser";
import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { addButtonStates } from '../buttonHelper.js';
import { CONTENTS_PAGE, clickStartCurl, createCoverText, createStampLists, nextPage, openBook, previousPage, scrollPage, showCover } from './stampbookHelper.js';
import { createBook } from './stampCounts.js';
import { closeRecentStamps, pageRecentList } from './recentStamps.js';
import { createPolaroids } from './polaroidHelper.js';
import { DEFAULT_COVER, loadCoverArt } from './stampbookCover.js';
import { createCoverEditor, enterEditMode } from './coverEditor.js';

export class StampBookScene extends BaseScene {
	constructor(sceneKey, look) {
		super(sceneKey);
		this.sceneKey = sceneKey;
		this.look = look;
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

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stampbookCover",
			paths: ["/shared/assets/interfaces/stampbook/cover.json"]
		});

		loadCoverArt(this, DEFAULT_COVER);
		if(this.editable) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.MULTIATLAS,
				name: "stampbookEdit",
				paths: ["assets/interfaces/stampbook/coverEdit.json"]
			});
		}

		for(const font of this.look.fonts) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		this.book = createBook(this.look.stamps);
		this.page = CONTENTS_PAGE;
		this.listPage = 0;
		this.owned = new Set();
		this.pins = [];
		this.listLabelY = this.look.listLabelY;
		this.styles = this.look.styles;
		const titleStyle = { ...this.look.title, color: "#666666" };
		const recentTextStyle = { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center", lineSpacing: 6 };

		// stampbookBlocker
		const stampbookBlocker = this.add.zone(0, 0, 1520, 960);
		stampbookBlocker.setOrigin(0, 0);

		// cover
		const cover = this.add.container(0, 0);

		// coverColour
		const coverColour = this.add.image(80.2, 120.4, "stampbookCover_1", "cover/1");
		cover.add(coverColour);

		// coverClasp
		const coverClasp = this.add.image(1250, 446, "stampbook", "stampbook/coverClasp");
		coverClasp.setOrigin(0, 0);
		cover.add(coverClasp);

		// coverClaspIcon
		const coverClaspIcon = this.add.image(1281, 462.2, "stampbookCover", "clasp/1");
		cover.add(coverClaspIcon);

		// coverClaspShade
		const coverClaspShade = this.add.image(1281, 462.2, "stampbookCover", "claspShade/1");
		coverClaspShade.setBlendMode(Phaser.BlendModes.MULTIPLY);
		cover.add(coverClaspShade);

		// coverText
		createCoverText(this, cover, this.username);

		// coverHighlight
		const coverHighlight = this.add.image(1249, 446.4, "stampbookCover", "highlight/1");
		coverHighlight.setBlendMode(Phaser.BlendModes.MULTIPLY);
		cover.add(coverHighlight);

		// coverWordmark
		const coverWordmark = this.add.zone(1106, 669, 228, 151);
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

		// coverItemLayer
		const coverItemLayer = this.add.container(0, 0);
		cover.add(coverItemLayer);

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
		const startCurlLabel = this.add.text(37.2, 45.4, "Cover", { fontFamily: this.look.curlFont, fontSize: "18px", color: "#333333" });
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
		const insidePageNumber = this.add.text(this.look.pageNumberX, 109, "", { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#666666" });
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
		const contentsLegend = this.add.image(this.look.legendX, 217, "stampbook", "stampbook/contentsLegend");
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
		const stampsTitle = this.add.text(298.9, this.look.stampsTitle.y, "", { ...titleStyle, fontSize: this.look.stampsTitle.fontSize });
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
		const pinsTitle = this.add.text(298.9, 86.9, "Pins", { ...titleStyle, fontSize: this.look.pinsTitleSize });
		pinsView.add(pinsTitle);

		// pinsHeader
		const pinsHeader = this.add.image(232.4, 128.5, "stampbook", "stampbook/header/9001");
		pinsView.add(pinsHeader);

		// pinsList
		const pinsList = this.add.container(186.2, 223.9);
		pinsView.add(pinsList);

		// pinsScrollUp
		const pinsScrollUp = this.add.image(1330.9, 251.4, "stampbook", "stampbook/scrollUp");
		pinsView.add(pinsScrollUp);

		// pinsScrollDown
		const pinsScrollDown = this.add.image(1330.9, 733.7, "stampbook", "stampbook/scrollDown");
		pinsView.add(pinsScrollDown);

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
		const descTitle = this.add.text(22.9, 22.7, "", { fontFamily: "cpBurbankSmallBold", fontSize: this.look.descTitleSize, color: "#000000" });
		descBox.add(descTitle);

		// descText
		const descText = this.add.text(23, 58.7, "", { fontFamily: "cpBurbankSmall", fontSize: this.look.descTextSize, color: "#595959", wordWrap: { width: 248 } });
		descBox.add(descText);

		this.cover = cover;
		this.coverColour = coverColour;
		this.coverClasp = coverClasp;
		this.coverClaspIcon = coverClaspIcon;
		this.coverClaspShade = coverClaspShade;
		this.coverHighlight = coverHighlight;
		this.coverWordmark = coverWordmark;
		this.coverClose = coverClose;
		this.coverEdit = coverEdit;
		this.coverItemLayer = coverItemLayer;
		this.coverItems = [];
		this.savedCover = DEFAULT_COVER;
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
		this.pinsList = pinsList;
		this.pinsScrollUp = pinsScrollUp;
		this.pinsScrollDown = pinsScrollDown;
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

		createStampLists(this);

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
		pinsScrollUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pinsScrollDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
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
		addButtonStates(pinsScrollUp, "stampbook/scrollUp");
		addButtonStates(pinsScrollDown, "stampbook/scrollDown");
		addButtonStates(startCurl, "stampbook/startCurl");
		addButtonStates(recentClose, "recent/close");
		addButtonStates(recentLeft, "recent/left");
		addButtonStates(recentRight, "recent/right");

		coverClasp.on("pointerup", () => {
			openBook(this);
		});

		coverClose.on("pointerup", () => {
			this.sceneManager.stop(this.sceneKey);
		});

		coverEdit.on("pointerup", () => {
			enterEditMode(this.coverEditor);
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
			this.sceneManager.stop(this.sceneKey);
		});

		subScrollUp.on("pointerup", () => {
			scrollPage(this, -1);
		});

		subScrollDown.on("pointerup", () => {
			scrollPage(this, 1);
		});

		stampsScrollUp.on("pointerup", () => {
			scrollPage(this, -1);
		});

		stampsScrollDown.on("pointerup", () => {
			scrollPage(this, 1);
		});

		pinsScrollUp.on("pointerup", () => {
			scrollPage(this, -1);
		});

		pinsScrollDown.on("pointerup", () => {
			scrollPage(this, 1);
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
		if(this.editable) {
			this.coverEditor = createCoverEditor(this, (savedCover) => this.saveCover(savedCover));
		}

		showCover(this);
		this.loadStamps();
		this.sceneManager.sendToTop(this.sceneKey);
	}
}
