import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { showIglooLock, showIglooPanel, toggleIglooLock } from '../../../../../shared/game/igloo/iglooEditorHelper.js';
import { hideFurnitureSelector, openFurnitureGrid, setupSelectorHitArea, openIglooGrid, startIglooEdit, stopIglooEdit, toggleFurnitureSelector } from './iglooEditorHelper.js';
import { sendIglooLockPacket } from '../../../../network/packets/world/iglooPacket.js';
import { checkMember } from '../../../../../shared/game/membership/membership.js';
import { SCENE_CATALOG_FURNITURE, SCENE_CATALOG_IGLOO, SCENE_IGLOO_EDITOR, SCENE_INTERFACE_IGLOO_MIXES, SCENE_INTERFACE_IGLOO_MUSIC } from '../../sceneNames.js';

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
			name: "igloomixes",
			paths: ["assets/interfaces/igloo/igloomixes.json"]
		});
	}

	createContent() {
		// iglooeditorRoomEditBtn
		const iglooeditorRoomEditBtn = this.add.image(1352, 835, "iglooeditor", "iglooeditor/roomEditBtn");
		iglooeditorRoomEditBtn.setOrigin(0, 0);

		// iglooeditorRoomLockIglooBtn
		const iglooeditorRoomLockIglooBtn = this.add.image(1383, 702, "iglooeditor", "iglooeditor/roomLockIglooBtnFrame1");
		iglooeditorRoomLockIglooBtn.setOrigin(0, 0);

		// iglooeditorRoom
		const iglooeditorRoom = this.add.container(0, 0, [
			iglooeditorRoomEditBtn,
			iglooeditorRoomLockIglooBtn
		]);

		// iglooeditorEditorBlocker
		const iglooeditorEditorBlocker = this.add.zone(0, 0, 1520, 960);
		iglooeditorEditorBlocker.setOrigin(0, 0);

		// iglooeditorEditorFurnitureListBtn
		const iglooeditorEditorFurnitureListBtn = this.add.image(1350, 407, "iglooeditor", "iglooeditor/editorFurnitureListBtn");
		iglooeditorEditorFurnitureListBtn.setOrigin(0, 0);

		// iglooeditorEditorMusicBtn
		const iglooeditorEditorMusicBtn = this.add.image(1368, 311, "iglooeditor", "iglooeditor/editorMusicBtn");
		iglooeditorEditorMusicBtn.setOrigin(0, 0);

		// igloomixesCassetteBtn
		const igloomixesCassetteBtn = this.add.image(1425, 258, "igloomixes", "igloomixes/cassetteBtn");

		// iglooeditorEditorArt2
		const iglooeditorEditorArt2 = this.add.image(38, 748, "iglooeditor", "iglooeditor/editorArt2");
		iglooeditorEditorArt2.setOrigin(0, 0);

		// iglooeditorEditorFurnitureCatalogBtn
		const iglooeditorEditorFurnitureCatalogBtn = this.add.image(1328, 566, "iglooeditor", "iglooeditor/editorFurnitureCatalogBtn");
		iglooeditorEditorFurnitureCatalogBtn.setOrigin(0, 0);

		// iglooeditorEditorIglooUpgradeBtn
		const iglooeditorEditorIglooUpgradeBtn = this.add.image(1372, 713, "iglooeditor", "iglooeditor/editorIglooUpgradeBtn");
		iglooeditorEditorIglooUpgradeBtn.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcHitAreaMc
		const iglooeditorEditorFurnitureSelectorMcHitAreaMc = this.add.zone(0, 0, 1520, 960);
		iglooeditorEditorFurnitureSelectorMcHitAreaMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcArt1
		const iglooeditorEditorFurnitureSelectorMcArt1 = this.add.image(1152, 202, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcArt1");
		iglooeditorEditorFurnitureSelectorMcArt1.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcArt1
		const iglooeditorEditorFurnitureSelectorMcButtonsMcArt1 = this.add.image(1176, 352, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcArt1");
		iglooeditorEditorFurnitureSelectorMcButtonsMcArt1.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc = this.add.image(1174, 223, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcAllMc");
		iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc = this.add.image(1174, 361, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcFloorMc");
		iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc = this.add.image(1174, 461, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcRoomMc");
		iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc = this.add.image(1174, 561, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcWallMc");
		iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc = this.add.image(1174, 661, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcPuffleMc");
		iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcArt2
		const iglooeditorEditorFurnitureSelectorMcButtonsMcArt2 = this.add.image(1210, 234, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcArt2");
		iglooeditorEditorFurnitureSelectorMcButtonsMcArt2.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc = this.add.image(1174, 761, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcIglooMc");
		iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMcArt3
		const iglooeditorEditorFurnitureSelectorMcButtonsMcArt3 = this.add.image(1207, 773, "iglooeditor", "iglooeditor/editorFurnitureSelectorMcButtonsMcArt3");
		iglooeditorEditorFurnitureSelectorMcButtonsMcArt3.setOrigin(0, 0);

		// iglooeditorEditorFurnitureSelectorMcButtonsMc
		const iglooeditorEditorFurnitureSelectorMcButtonsMc = this.add.container(0, 0, [
			iglooeditorEditorFurnitureSelectorMcButtonsMcArt1,
			iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc,
			iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc,
			iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc,
			iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc,
			iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc,
			iglooeditorEditorFurnitureSelectorMcButtonsMcArt2,
			iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc,
			iglooeditorEditorFurnitureSelectorMcButtonsMcArt3
		]);

		// iglooeditorEditorFurnitureSelectorMc
		const iglooeditorEditorFurnitureSelectorMc = this.add.container(0, 0, [
			iglooeditorEditorFurnitureSelectorMcHitAreaMc,
			iglooeditorEditorFurnitureSelectorMcArt1,
			iglooeditorEditorFurnitureSelectorMcButtonsMc
		]);

		// iglooeditorSaveSaveBtn
		const iglooeditorSaveSaveBtn = this.add.image(1382, 830, "iglooeditor", "iglooeditor/saveSaveBtn");
		iglooeditorSaveSaveBtn.setOrigin(0, 0);

		// iglooeditorBoxIcon
		const iglooeditorBoxIcon = this.add.image(0, 0, "iglooeditor", "iglooeditor/editorFurnitureListBtn");
		iglooeditorBoxIcon.setOrigin(0.4846, 0.5960);
		iglooeditorBoxIcon.setScale(0.4318, 0.4299);
		iglooeditorBoxIcon.visible = false;

		// iglooeditorEditor
		const iglooeditorEditor = this.add.container(0, 0, [
			iglooeditorEditorBlocker,
			iglooeditorEditorFurnitureListBtn,
			iglooeditorEditorMusicBtn,
			igloomixesCassetteBtn,
			iglooeditorEditorArt2,
			iglooeditorEditorFurnitureCatalogBtn,
			iglooeditorEditorIglooUpgradeBtn,
			iglooeditorEditorFurnitureSelectorMc,
			iglooeditorSaveSaveBtn,
			iglooeditorBoxIcon
		]);

		// Setting global instances starts here
		this.iglooRoom = iglooeditorRoom;
		this.iglooEditor = iglooeditorEditor;
		this.iglooLock = iglooeditorRoomLockIglooBtn;
		this.iglooSelector = iglooeditorEditorFurnitureSelectorMc;
		this.furnitureListButton = iglooeditorEditorFurnitureListBtn;
		this.boxIcon = iglooeditorBoxIcon;
		this.furnitureButtons = {
			all: iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc,
			floor: iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc,
			room: iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc,
			wall: iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc,
			puffle: iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc,
			igloo: iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc
		};
		this.furnitureList = null;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		iglooeditorSaveSaveBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorIglooUpgradeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureCatalogBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomixesCassetteBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorMusicBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorEditorFurnitureListBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorRoomLockIglooBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		iglooeditorRoomEditBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		setupSelectorHitArea(iglooeditorEditorFurnitureSelectorMcHitAreaMc);
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(iglooeditorRoomEditBtn, "iglooeditor/roomEditBtn");

		iglooeditorRoomEditBtn.on("pointerup", () => {
			startIglooEdit(this);
		});

		iglooeditorRoomLockIglooBtn.on("pointerup", () => {
			sendIglooLockPacket(toggleIglooLock(this));
		});

		addButtonStates(iglooeditorEditorFurnitureListBtn, "iglooeditor/editorFurnitureListBtn");

		iglooeditorEditorFurnitureListBtn.on("pointerup", () => {
			if(!checkMember(this, "igloo")) {
				return;
			}

			toggleFurnitureSelector(this);
		});

		iglooeditorEditorMusicBtn.on("pointerup", () => {
			if(!checkMember(this, "general")) {
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_IGLOO_MUSIC);
		});

		addButtonStates(igloomixesCassetteBtn, "igloomixes/cassetteBtn");

		igloomixesCassetteBtn.on("pointerup", () => {
			if(!checkMember(this, "game_dj3k_save")) {
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_IGLOO_MIXES);
		});

		addButtonStates(iglooeditorEditorFurnitureCatalogBtn, "iglooeditor/editorFurnitureCatalogBtn");

		iglooeditorEditorFurnitureCatalogBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_FURNITURE);
		});

		iglooeditorEditorIglooUpgradeBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_IGLOO);
		});

		addButtonStates(iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc, "iglooeditor/editorFurnitureSelectorMcButtonsMcAllMc");

		iglooeditorEditorFurnitureSelectorMcButtonsMcAllMc.on("pointerup", () => {
			openFurnitureGrid(this, "all");
		});

		addButtonStates(iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc, "iglooeditor/editorFurnitureSelectorMcButtonsMcFloorMc");

		iglooeditorEditorFurnitureSelectorMcButtonsMcFloorMc.on("pointerup", () => {
			openFurnitureGrid(this, "floor");
		});

		addButtonStates(iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc, "iglooeditor/editorFurnitureSelectorMcButtonsMcRoomMc");

		iglooeditorEditorFurnitureSelectorMcButtonsMcRoomMc.on("pointerup", () => {
			openFurnitureGrid(this, "room");
		});

		addButtonStates(iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc, "iglooeditor/editorFurnitureSelectorMcButtonsMcWallMc");

		iglooeditorEditorFurnitureSelectorMcButtonsMcWallMc.on("pointerup", () => {
			openFurnitureGrid(this, "wall");
		});

		addButtonStates(iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc, "iglooeditor/editorFurnitureSelectorMcButtonsMcPuffleMc");

		iglooeditorEditorFurnitureSelectorMcButtonsMcPuffleMc.on("pointerup", () => {
			openFurnitureGrid(this, "puffle");
		});

		addButtonStates(iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc, "iglooeditor/editorFurnitureSelectorMcButtonsMcIglooMc");

		iglooeditorEditorFurnitureSelectorMcButtonsMcIglooMc.on("pointerup", () => {
			openIglooGrid(this);
		});

		iglooeditorSaveSaveBtn.on("pointerup", () => {
			stopIglooEdit(this);
		});

		iglooeditorEditorFurnitureSelectorMcHitAreaMc.on("pointerover", () => {
			hideFurnitureSelector(this);
		});
		// All interactive events end here

		showIglooPanel(this.iglooSelector, false);
		showIglooPanel(this.iglooEditor, false);
		showIglooLock(this);

		this.sceneManager.sendToTop(SCENE_IGLOO_EDITOR);
	}
}
