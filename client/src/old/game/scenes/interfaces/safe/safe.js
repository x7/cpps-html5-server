import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { closeMenu } from '../interfaceHelper.js';
import { openSafeMenu, startCloseDelay } from './safeHelper.js';
import { SCENE_INTERFACE_SAFE } from '../../sceneNames.js';
import safeMessages from '../../../gamedata/chat/safeMessages.json';

export class InterfaceSafeScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_SAFE);
	}

	createContent() {
		// interfaceSafeBack
		const interfaceSafeBack = this.add.zone(0, 0, 1520, 960);
		interfaceSafeBack.setOrigin(0, 0);

		// interfaceSafeSafe
		const interfaceSafeSafe = this.add.zone(112, 852, 256, 40);
		interfaceSafeSafe.setOrigin(0, 0);

		// interfaceSafeClose
		const interfaceSafeClose = this.add.zone(208, 880, 80, 80);
		interfaceSafeClose.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		interfaceSafeBack.setInteractive();
		interfaceSafeSafe.setInteractive();
		interfaceSafeClose.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		interfaceSafeBack.on("pointerover", () => {
			startCloseDelay(this);
		});

		interfaceSafeBack.on("pointerup", () => {
			closeMenu(this, SCENE_INTERFACE_SAFE);
		});

		interfaceSafeClose.on("pointerup", () => {
			closeMenu(this, SCENE_INTERFACE_SAFE);
		});
		// All interactive events end here

		this.safeMenus = [];
		openSafeMenu(this, safeMessages, 0, 0, false);

		this.sceneManager.sendToTop(SCENE_INTERFACE_SAFE);
	}
}
