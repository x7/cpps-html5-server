import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { createAnimation } from '../../../../../shared/animations/animations.js';
import { SCENE_INTERFACE_PSA_MISSIONS } from '../../sceneNames.js';
import { closeMissions, launchMission, scrollList, setupMissionLists } from './psamissionsHelper.js';

export class InterfacePsaMissionsScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_PSA_MISSIONS);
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
			name: "psamissions_switch",
			paths: ["assets/interfaces/psamissions/switch.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "psamissionsLcd",
			paths: ["assets/interfaces/psamissions/lcd.ttf"]
		});
	}

	createContent() {
		// psamissionsBlocker
		const psamissionsBlocker = this.add.zone(0, 0, 1520, 960);
		psamissionsBlocker.setOrigin(0, 0);

		// psamissionsBack
		const psamissionsBack = this.add.image(0, 0, "psamissions", "psamissions/back");
		psamissionsBack.setOrigin(0, 0);

		// psamissionsTrainingList
		const psamissionsTrainingList = this.add.container(179.3, 482.7);

		// psamissionsCurrentList
		const psamissionsCurrentList = this.add.container(179.3, 114.2);

		// psamissionsMiddle
		const psamissionsMiddle = this.add.image(0, 0, "psamissions", "psamissions/middle");
		psamissionsMiddle.setOrigin(0, 0);

		// psamissionsCurrentDown
		const psamissionsCurrentDown = this.add.image(706, 114, "psamissions", "psamissions/arrow");
		psamissionsCurrentDown.setOrigin(0, 0);

		// psamissionsCurrentUp
		const psamissionsCurrentUp = this.add.image(737.4, 412.4, "psamissions", "psamissions/arrow");
		psamissionsCurrentUp.setOrigin(0, 0);
		psamissionsCurrentUp.setScale(-1, -1);

		// psamissionsTrainingDown
		const psamissionsTrainingDown = this.add.image(706, 483.8, "psamissions", "psamissions/arrow");
		psamissionsTrainingDown.setOrigin(0, 0);

		// psamissionsTrainingUp
		const psamissionsTrainingUp = this.add.image(737.4, 782.2, "psamissions", "psamissions/arrow");
		psamissionsTrainingUp.setOrigin(0, 0);
		psamissionsTrainingUp.setScale(-1, -1);

		// psamissionsInfo
		const psamissionsInfo = this.add.image(772, 106, "psamissions", "psamissions/info");
		psamissionsInfo.setOrigin(0, 0);

		// psamissionsLaunch
		const psamissionsLaunch = this.add.image(909, 680, "psamissions", "psamissions/launch");
		psamissionsLaunch.setOrigin(0, 0);
		psamissionsLaunch.visible = false;

		// psamissionsFlash
		const psamissionsFlash = this.add.sprite(766, 62.5, "psamissions", "psamissions/flash2");
		psamissionsFlash.setOrigin(0, 0);
		psamissionsFlash.visible = false;

		// psamissionsFront
		const psamissionsFront = this.add.image(0, 0, "psamissions", "psamissions/front");
		psamissionsFront.setOrigin(0, 0);

		// psamissionsClose
		const psamissionsClose = this.add.image(1333, 55, "psamissions", "psamissions/close");
		psamissionsClose.setOrigin(0, 0);

		this.psamissions_currentList = psamissionsCurrentList;
		this.psamissions_trainingList = psamissionsTrainingList;
		this.psamissions_info = psamissionsInfo;
		this.psamissions_launch = psamissionsLaunch;
		this.psamissions_flash = psamissionsFlash;

		// Setting all interactives sprites starts here
		psamissionsBlocker.setInteractive();
		psamissionsCurrentDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
		psamissionsCurrentUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
		psamissionsTrainingDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
		psamissionsTrainingUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
		psamissionsLaunch.setInteractive({ pixelPerfect: true, useHandCursor: true });
		psamissionsClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "psamissions_flash",
			"phaserAnimationKey": "psamissions_flash_play",
			"textureKey": "psamissions",
			"framePrefix": "psamissions/flash",
			"frames": ["2", "3", "4", "5", "6"],
			"frameRate": 24,
			"repeat": 0
		});

		// All interactive events start here
		addButtonStates(psamissionsCurrentDown, "psamissions/arrow");
		addButtonStates(psamissionsCurrentUp, "psamissions/arrow");
		addButtonStates(psamissionsTrainingDown, "psamissions/arrow");
		addButtonStates(psamissionsTrainingUp, "psamissions/arrow");
		addButtonStates(psamissionsLaunch, "psamissions/launch");
		addButtonStates(psamissionsClose, "psamissions/close");

		psamissionsCurrentDown.on("pointerup", () => {
			scrollList(this, psamissionsCurrentList, "down");
		});

		psamissionsCurrentUp.on("pointerup", () => {
			scrollList(this, psamissionsCurrentList, "up");
		});

		psamissionsTrainingDown.on("pointerup", () => {
			scrollList(this, psamissionsTrainingList, "down");
		});

		psamissionsTrainingUp.on("pointerup", () => {
			scrollList(this, psamissionsTrainingList, "up");
		});

		psamissionsLaunch.on("pointerup", () => {
			launchMission(this);
		});

		psamissionsClose.on("pointerup", () => {
			closeMissions(this);
		});
		// All interactive events end here

		setupMissionLists(this);
		this.sceneManager.sendToTop(SCENE_INTERFACE_PSA_MISSIONS);
	}
}
