import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { addButtonStates, addTintStates } from "../../../../../shared/game/scenes/buttonHelper";
import { showIglooPanel } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { addHint } from "../../hintHelper";
import { joinBackyard } from "../../world/rooms/backyard/backyardHelper";
import { SCENE_CATALOG_FURNITURE, SCENE_IGLOO_EDITOR } from "../../sceneNames";
import { pickRoomFurniture, setupIglooDrag } from "./iglooDrag";
import { closeEditor, openBuyMore, toggleTopBar } from "./iglooEditorHelper";
import { queueIglooIcons } from "./iglooIcons";
import { createIglooInventory, selectInventoryTab } from "./iglooInventory";
import { closeIglooMusicMenu, createIglooMusicMenu, joinSoundStudio, openIglooMusicMenu, showPenguinTab } from "./iglooMusicMenu";
import { closeIglooViewer, createIglooViewer, editSelectedLayout, openIglooViewer, toggleSelectedLock } from "./iglooViewerHelper";

const CLOSE_OVER_TINT = 0x9FD0FF;
const CLOSE_DOWN_TINT = 0x7FB3E6;

export class IglooEditorScene extends BaseScene {
	constructor() {
		super(SCENE_IGLOO_EDITOR);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "iglooeditor",
			paths: ["assets/interfaces/igloo/iglooeditor.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "iglooeditor16",
			paths: ["assets/interfaces/igloo/iglooeditor16.json"]
		});

		for(const font of ["cpBurbankSmall", "cpBurbankSmallBold"]) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}

		queueIglooIcons(this);
	}

	createContent() {
		// iglooeditorRoomFurnitureCatalogButton
		const iglooeditorRoomFurnitureCatalogButton = this.add.image(1329, 593, "iglooeditor", "iglooeditor/roomFurnitureCatalogButton");
		iglooeditorRoomFurnitureCatalogButton.setOrigin(0, 0);

		// iglooeditorRoomViewerButton
		const iglooeditorRoomViewerButton = this.add.image(1376, 832, "iglooeditor", "iglooeditor/roomViewerButton");
		iglooeditorRoomViewerButton.setOrigin(0, 0);

		// iglooeditorRoomBackyardButton
		const iglooeditorRoomBackyardButton = this.add.image(1373, 715, "iglooeditor", "iglooeditor/roomBackyardButton");
		iglooeditorRoomBackyardButton.setOrigin(0, 0);

		// iglooeditorRoom
		const iglooeditorRoom = this.add.container(0, 0, [
			iglooeditorRoomFurnitureCatalogButton,
			iglooeditorRoomViewerButton,
			iglooeditorRoomBackyardButton
		]);

		// iglooeditorEditorBlocker
		const iglooeditorEditorBlocker = this.add.zone(0, 0, 1520, 960);
		iglooeditorEditorBlocker.setOrigin(0, 0);

		// iglooeditorEditorFurnitureCatalogButton
		const iglooeditorEditorFurnitureCatalogButton = this.add.image(1329, 693, "iglooeditor", "iglooeditor/editorFurnitureCatalogButton");
		iglooeditorEditorFurnitureCatalogButton.setOrigin(0, 0);

		// iglooeditorEditorTopBarSideBarArt1
		const iglooeditorEditorTopBarSideBarArt1 = this.add.image(0, 0, "iglooeditor", "iglooeditor/editorTopBarSideBarArt1");
		iglooeditorEditorTopBarSideBarArt1.setOrigin(0, 0);

		// iglooeditorEditorTopBarSideBarMusicButtonArt1
		const iglooeditorEditorTopBarSideBarMusicButtonArt1 = this.add.image(44, 220, "iglooeditor", "iglooeditor/editorTopBarSideBarMusicButtonArt1");
		iglooeditorEditorTopBarSideBarMusicButtonArt1.setOrigin(0, 0);

		// iglooeditorEditorTopBarSideBarMusicButton
		const iglooeditorEditorTopBarSideBarMusicButton = this.add.container(0, 0, [
			iglooeditorEditorTopBarSideBarMusicButtonArt1
		]);

		// iglooeditorEditorTopBarSideBarHideShowButtonButton1
		const iglooeditorEditorTopBarSideBarHideShowButtonButton1 = this.add.image(35, 320, "iglooeditor", "iglooeditor/editorTopBarSideBarHideShowButtonButton1");
		iglooeditorEditorTopBarSideBarHideShowButtonButton1.setOrigin(0, 0);

		// iglooeditorEditorTopBarSideBarHideShowButtonArt1
		const iglooeditorEditorTopBarSideBarHideShowButtonArt1 = this.add.image(84, 337, "iglooeditor", "iglooeditor/editorTopBarSideBarHideShowButtonArt1");
		iglooeditorEditorTopBarSideBarHideShowButtonArt1.setOrigin(0, 0);

		// iglooeditorEditorTopBarSideBarHideShowButton
		const iglooeditorEditorTopBarSideBarHideShowButton = this.add.container(0, 0, [
			iglooeditorEditorTopBarSideBarHideShowButtonButton1,
			iglooeditorEditorTopBarSideBarHideShowButtonArt1
		]);

		// iglooeditorEditorTopBarSideBar
		const iglooeditorEditorTopBarSideBar = this.add.container(0, 0, [
			iglooeditorEditorTopBarSideBarArt1,
			iglooeditorEditorTopBarSideBarMusicButton,
			iglooeditorEditorTopBarSideBarHideShowButton
		]);

		// iglooeditorEditorTopBarTabPaneAllTab
		const iglooeditorEditorTopBarTabPaneAllTab = this.add.image(606, 168, "iglooeditor", "iglooeditor/editorTopBarTabPaneAllTabFrame1");
		iglooeditorEditorTopBarTabPaneAllTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPaneLocationTab
		const iglooeditorEditorTopBarTabPaneLocationTab = this.add.image(720, 168, "iglooeditor", "iglooeditor/editorTopBarTabPaneLocationTabFrame1");
		iglooeditorEditorTopBarTabPaneLocationTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPaneIglooBuildingTab
		const iglooeditorEditorTopBarTabPaneIglooBuildingTab = this.add.image(834, 168, "iglooeditor", "iglooeditor/editorTopBarTabPaneIglooBuildingTabFrame1");
		iglooeditorEditorTopBarTabPaneIglooBuildingTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPaneRoomTab
		const iglooeditorEditorTopBarTabPaneRoomTab = this.add.image(1062, 168, "iglooeditor", "iglooeditor/editorTopBarTabPaneRoomTabFrame1");
		iglooeditorEditorTopBarTabPaneRoomTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPaneFlooringTab
		const iglooeditorEditorTopBarTabPaneFlooringTab = this.add.image(948, 168, "iglooeditor", "iglooeditor/editorTopBarTabPaneFlooringTabFrame1");
		iglooeditorEditorTopBarTabPaneFlooringTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPaneWallTab
		const iglooeditorEditorTopBarTabPaneWallTab = this.add.image(1176, 168, "iglooeditor", "iglooeditor/editorTopBarTabPaneWallTabFrame1");
		iglooeditorEditorTopBarTabPaneWallTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPanePetsTab
		const iglooeditorEditorTopBarTabPanePetsTab = this.add.image(1290, 168, "iglooeditor", "iglooeditor/editorTopBarTabPanePetsTabFrame1");
		iglooeditorEditorTopBarTabPanePetsTab.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPaneArt1
		const iglooeditorEditorTopBarTabPaneArt1 = this.add.image(0, 0, "iglooeditor", "iglooeditor/editorTopBarTabPaneArt1");
		iglooeditorEditorTopBarTabPaneArt1.setOrigin(0, 0);

		// iglooeditorEditorTopBarTabPane
		const iglooeditorEditorTopBarTabPane = this.add.container(0, 0, [
			iglooeditorEditorTopBarTabPaneAllTab,
			iglooeditorEditorTopBarTabPaneLocationTab,
			iglooeditorEditorTopBarTabPaneIglooBuildingTab,
			iglooeditorEditorTopBarTabPaneRoomTab,
			iglooeditorEditorTopBarTabPaneFlooringTab,
			iglooeditorEditorTopBarTabPaneWallTab,
			iglooeditorEditorTopBarTabPanePetsTab,
			iglooeditorEditorTopBarTabPaneArt1
		]);

		// iglooeditorEditorTopBarCloseButtonButton
		const iglooeditorEditorTopBarCloseButtonButton = this.add.image(1430, 28, "iglooeditor", "iglooeditor/editorTopBarCloseButtonButton");
		iglooeditorEditorTopBarCloseButtonButton.setOrigin(0, 0);

		// iglooeditorEditorTopBarCloseButtonArt1
		const iglooeditorEditorTopBarCloseButtonArt1 = this.add.image(1442, 38, "iglooeditor", "iglooeditor/editorTopBarCloseButtonArt1");
		iglooeditorEditorTopBarCloseButtonArt1.setOrigin(0, 0);

		// iglooeditorEditorTopBarCloseButton
		const iglooeditorEditorTopBarCloseButton = this.add.container(0, 0, [
			iglooeditorEditorTopBarCloseButtonButton,
			iglooeditorEditorTopBarCloseButtonArt1
		]);

		// iglooeditorEditorTopBarBuyMoreFurniture
		const iglooeditorEditorTopBarBuyMoreFurniture = this.add.image(75, 27, "iglooeditor", "iglooeditor/editorTopBarBuyMoreFurnitureFrame2");
		iglooeditorEditorTopBarBuyMoreFurniture.setOrigin(0, 0);
		iglooeditorEditorTopBarBuyMoreFurniture.visible = false;

		// iglooeditorEditorTopBar
		const iglooeditorEditorTopBar = this.add.container(0, 0, [
			iglooeditorEditorTopBarSideBar,
			iglooeditorEditorTopBarTabPane,
			iglooeditorEditorTopBarCloseButton,
			iglooeditorEditorTopBarBuyMoreFurniture
		]);

		// iglooeditorEditorMusicMenuArt1
		const iglooeditorEditorMusicMenuArt1 = this.add.image(0, 0, "iglooeditor", "iglooeditor/editorMusicMenuArt1");
		iglooeditorEditorMusicMenuArt1.setOrigin(0, 0);

		// iglooeditorEditorMusicMenuGoToButton
		const iglooeditorEditorMusicMenuGoToButton = this.add.image(1042, 105, "iglooeditor", "iglooeditor/editorMusicMenuGoToButton");
		iglooeditorEditorMusicMenuGoToButton.setOrigin(0, 0);

		// iglooeditorEditorMusicMenuArt2
		const iglooeditorEditorMusicMenuArt2 = this.add.image(265, 2, "iglooeditor", "iglooeditor/editorMusicMenuArt2");
		iglooeditorEditorMusicMenuArt2.setOrigin(0, 0);

		// iglooeditorEditorMusicMenuUserMusicButton
		const iglooeditorEditorMusicMenuUserMusicButton = this.add.zone(619, 0, 335, 76);
		iglooeditorEditorMusicMenuUserMusicButton.setOrigin(0, 0);

		// iglooeditorEditorMusicMenuPenguinMusicButton
		const iglooeditorEditorMusicMenuPenguinMusicButton = this.add.zone(269, 0, 335, 76);
		iglooeditorEditorMusicMenuPenguinMusicButton.setOrigin(0, 0);

		// iglooeditorEditorMusicMenuArt3
		const iglooeditorEditorMusicMenuArt3 = this.add.image(304, 18, "iglooeditor", "iglooeditor/editorMusicMenuArt3");
		iglooeditorEditorMusicMenuArt3.setOrigin(0, 0);

		// iglooeditorEditorMusicMenuCloseButton
		const iglooeditorEditorMusicMenuCloseButton = this.add.image(1285, 15, "iglooeditor", "iglooeditor/editorMusicMenuCloseButton");
		iglooeditorEditorMusicMenuCloseButton.setOrigin(0, 0);

		// iglooeditorEditorMusicMenu
		const iglooeditorEditorMusicMenu = this.add.container(0, 0, [
			iglooeditorEditorMusicMenuArt1,
			iglooeditorEditorMusicMenuGoToButton,
			iglooeditorEditorMusicMenuArt2,
			iglooeditorEditorMusicMenuUserMusicButton,
			iglooeditorEditorMusicMenuPenguinMusicButton,
			iglooeditorEditorMusicMenuArt3,
			iglooeditorEditorMusicMenuCloseButton
		]);

		// iglooeditorEditor
		const iglooeditorEditor = this.add.container(0, 0, [
			iglooeditorEditorBlocker,
			iglooeditorEditorFurnitureCatalogButton,
			iglooeditorEditorTopBar,
			iglooeditorEditorMusicMenu
		]);

		// iglooeditorViewerArt1
		const iglooeditorViewerArt1 = this.add.image(0, 0, "iglooeditor", "iglooeditor/viewerArt1");
		iglooeditorViewerArt1.setOrigin(0, 0);

		// iglooeditorViewerTotalLikesValueText
		const iglooeditorViewerTotalLikesValueText = this.add.text(884.0, 111.0, "0", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "48px",
			color: "#1f5380",
			fixedWidth: 225.1
		});

		// iglooeditorViewerIglooDetailsViewEditButton
		const iglooeditorViewerIglooDetailsViewEditButton = this.add.image(882, 293, "iglooeditor", "iglooeditor/viewerIglooDetailsViewEditButton");
		iglooeditorViewerIglooDetailsViewEditButton.setOrigin(0, 0);

		// iglooeditorViewerIglooDetailsViewAccessToggleButtonArt1
		const iglooeditorViewerIglooDetailsViewAccessToggleButtonArt1 = this.add.image(1001, 292, "iglooeditor", "iglooeditor/viewerIglooDetailsViewAccessToggleButtonArt1");
		iglooeditorViewerIglooDetailsViewAccessToggleButtonArt1.setOrigin(0, 0);

		// iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1
		const iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1 = this.add.image(1099, 306, "iglooeditor", "iglooeditor/viewerIglooDetailsViewAccessToggleButtonSliderButton1");
		iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1.setOrigin(0, 0);

		// iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderArt1
		const iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderArt1 = this.add.image(1112, 321, "iglooeditor", "iglooeditor/viewerIglooDetailsViewAccessToggleButtonSliderArt1");
		iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderArt1.setOrigin(0, 0);

		// iglooeditorViewerIglooDetailsViewAccessToggleButtonSlider
		const iglooeditorViewerIglooDetailsViewAccessToggleButtonSlider = this.add.container(0, 0, [
			iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1,
			iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderArt1
		]);

		// iglooeditorViewerIglooDetailsViewAccessToggleButton
		const iglooeditorViewerIglooDetailsViewAccessToggleButton = this.add.container(0, 0, [
			iglooeditorViewerIglooDetailsViewAccessToggleButtonArt1,
			iglooeditorViewerIglooDetailsViewAccessToggleButtonSlider
		]);

		// iglooeditorViewerIglooDetailsViewArt1
		const iglooeditorViewerIglooDetailsViewArt1 = this.add.image(886, 248, "iglooeditor", "iglooeditor/viewerIglooDetailsViewArt1");
		iglooeditorViewerIglooDetailsViewArt1.setOrigin(0, 0);

		// iglooeditorViewerIglooDetailsViewLikesValueText
		const iglooeditorViewerIglooDetailsViewLikesValueText = this.add.text(885.7, 468.8, "0", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "32px",
			color: "#1f5380",
			fixedWidth: 184.0
		});

		// iglooeditorViewerIglooDetailsView
		const iglooeditorViewerIglooDetailsView = this.add.container(0, 0, [
			iglooeditorViewerIglooDetailsViewEditButton,
			iglooeditorViewerIglooDetailsViewAccessToggleButton,
			iglooeditorViewerIglooDetailsViewArt1,
			iglooeditorViewerIglooDetailsViewLikesValueText
		]);

		// iglooeditorViewerArt2
		const iglooeditorViewerArt2 = this.add.image(109, 88, "iglooeditor", "iglooeditor/viewerArt2");
		iglooeditorViewerArt2.setOrigin(0, 0);

		// iglooeditorViewerCloseButton
		const iglooeditorViewerCloseButton = this.add.image(1430, 28, "iglooeditor", "iglooeditor/viewerCloseButton");
		iglooeditorViewerCloseButton.setOrigin(0, 0);

		// iglooeditorViewer
		const iglooeditorViewer = this.add.container(0, 0, [
			iglooeditorViewerArt1,
			iglooeditorViewerTotalLikesValueText,
			iglooeditorViewerIglooDetailsView,
			iglooeditorViewerArt2,
			iglooeditorViewerCloseButton
		]);

		// Setting global instances starts here
		this.iglooRoom = iglooeditorRoom;
		this.iglooViewer = iglooeditorViewer;
		this.iglooEditor = iglooeditorEditor;
		this.iglooMusic = iglooeditorEditorMusicMenu;
		this.iglooSlider = iglooeditorViewerIglooDetailsViewAccessToggleButtonSlider;
		this.iglooBuyMore = iglooeditorEditorTopBarBuyMoreFurniture;
		this.iglooTabs = [
			iglooeditorEditorTopBarTabPaneAllTab,
			iglooeditorEditorTopBarTabPaneLocationTab,
			iglooeditorEditorTopBarTabPaneIglooBuildingTab,
			iglooeditorEditorTopBarTabPaneFlooringTab,
			iglooeditorEditorTopBarTabPaneRoomTab,
			iglooeditorEditorTopBarTabPaneWallTab,
			iglooeditorEditorTopBarTabPanePetsTab
		];
		this.iglooTabArt = iglooeditorEditorTopBarTabPaneArt1;
		this.iglooTopBar = iglooeditorEditorTopBar;
		this.iglooHideArrow = iglooeditorEditorTopBarSideBarHideShowButtonArt1;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		iglooeditorViewerCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorViewerIglooDetailsViewAccessToggleButtonArt1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorViewerIglooDetailsViewEditButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorViewerArt1.setInteractive();
		iglooeditorEditorMusicMenuCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorMusicMenuPenguinMusicButton.setInteractive({ useHandCursor: true });
		iglooeditorEditorMusicMenuUserMusicButton.setInteractive({ useHandCursor: true });
		iglooeditorEditorMusicMenuGoToButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorMusicMenuArt1.setInteractive();
		iglooeditorEditorTopBarBuyMoreFurniture.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarCloseButtonButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPanePetsTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPaneWallTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPaneFlooringTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPaneRoomTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPaneIglooBuildingTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPaneLocationTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarTabPaneAllTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarSideBarHideShowButtonButton1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorTopBarSideBarMusicButtonArt1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureCatalogButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorBlocker.setInteractive();
		iglooeditorRoomBackyardButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorRoomViewerButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorRoomFurnitureCatalogButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(iglooeditorRoomFurnitureCatalogButton, "iglooeditor/roomFurnitureCatalogButton");

		iglooeditorRoomFurnitureCatalogButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_FURNITURE);
		});

		addButtonStates(iglooeditorRoomViewerButton, "iglooeditor/roomViewerButton");

		iglooeditorRoomViewerButton.on("pointerup", () => {
			openIglooViewer(this);
		});

		addButtonStates(iglooeditorRoomBackyardButton, "iglooeditor/roomBackyardButton");
		addHint(this, iglooeditorRoomBackyardButton, "w.rooms.hint.backyard", 1425, 687.4);

		iglooeditorRoomBackyardButton.on("pointerup", () => {
			joinBackyard();
		});

		addButtonStates(iglooeditorEditorFurnitureCatalogButton, "iglooeditor/editorFurnitureCatalogButton");

		iglooeditorEditorFurnitureCatalogButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_FURNITURE);
		});

		iglooeditorEditorBlocker.on("pointerdown", (pointer) => {
			pickRoomFurniture(this, pointer);
		});

		iglooeditorEditorTopBarSideBarMusicButtonArt1.on("pointerup", () => {
			openIglooMusicMenu(this);
		});

		addButtonStates(iglooeditorEditorTopBarSideBarHideShowButtonButton1, "iglooeditor/editorTopBarSideBarHideShowButtonButton1");

		iglooeditorEditorTopBarSideBarHideShowButtonButton1.on("pointerup", () => {
			toggleTopBar(this);
		});

		addTintStates(iglooeditorEditorTopBarCloseButtonButton, CLOSE_OVER_TINT, CLOSE_DOWN_TINT);

		iglooeditorEditorTopBarCloseButtonButton.on("pointerup", () => {
			closeEditor(this);
		});

		iglooeditorEditorTopBarBuyMoreFurniture.on("pointerup", () => {
			openBuyMore(this);
		});

		addButtonStates(iglooeditorEditorMusicMenuGoToButton, "iglooeditor/editorMusicMenuGoToButton");

		iglooeditorEditorMusicMenuGoToButton.on("pointerup", () => {
			joinSoundStudio();
		});

		iglooeditorEditorMusicMenuPenguinMusicButton.on("pointerup", () => {
			showPenguinTab(this, true);
		});

		iglooeditorEditorMusicMenuUserMusicButton.on("pointerup", () => {
			showPenguinTab(this, false);
		});

		addTintStates(iglooeditorEditorMusicMenuCloseButton, CLOSE_OVER_TINT, CLOSE_DOWN_TINT);

		iglooeditorEditorMusicMenuCloseButton.on("pointerup", () => {
			closeIglooMusicMenu(this);
		});

		addButtonStates(iglooeditorViewerIglooDetailsViewEditButton, "iglooeditor/viewerIglooDetailsViewEditButton");

		iglooeditorViewerIglooDetailsViewEditButton.on("pointerup", () => {
			editSelectedLayout(this);
		});

		iglooeditorViewerIglooDetailsViewAccessToggleButtonArt1.on("pointerup", () => {
			toggleSelectedLock(this);
		});

		addButtonStates(iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1, "iglooeditor/viewerIglooDetailsViewAccessToggleButtonSliderButton1");

		iglooeditorViewerIglooDetailsViewAccessToggleButtonSliderButton1.on("pointerup", () => {
			toggleSelectedLock(this);
		});

		addTintStates(iglooeditorViewerCloseButton, CLOSE_OVER_TINT, CLOSE_DOWN_TINT);

		iglooeditorViewerCloseButton.on("pointerup", () => {
			closeIglooViewer(this);
		});

		this.iglooTabs.forEach((tab, index) => {
			tab.on("pointerup", () => {
				selectInventoryTab(this, index);
			});
		});
		// All interactive events end here

		createIglooInventory(this, iglooeditorEditorTopBar);
		setupIglooDrag(this, iglooeditorEditorTopBar);
		createIglooMusicMenu(this, {
			overlay: iglooeditorEditorMusicMenuArt1,
			penguinPanel: iglooeditorEditorMusicMenuArt2,
			tabLabels: iglooeditorEditorMusicMenuArt3,
			goToButton: iglooeditorEditorMusicMenuGoToButton
		});
		createIglooViewer(this, {
			previewArt: iglooeditorViewerArt2,
			details: iglooeditorViewerIglooDetailsView,
			totalLikes: iglooeditorViewerTotalLikesValueText,
			likes: iglooeditorViewerIglooDetailsViewLikesValueText
		});

		selectInventoryTab(this, 0);
		showIglooPanel(this.iglooMusic, false);
		showIglooPanel(this.iglooViewer, false);
		showIglooPanel(this.iglooEditor, false);

		this.sceneManager.sendToTop(SCENE_IGLOO_EDITOR);
	}
}
