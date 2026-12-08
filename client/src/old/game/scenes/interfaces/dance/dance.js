import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { addMenuButtonEvents, addMenuCloseEvents } from '../interfaceHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_INTERFACE_DANCE } from '../../sceneNames.js';

export class InterfaceDanceScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_DANCE);
	}

	createContent() {
		// interfaceDanceBack
		const interfaceDanceBack = this.add.zone(0, 0, 1520, 960);
		interfaceDanceBack.setOrigin(0, 0);

		// interfaceDanceSafe
		const interfaceDanceSafe = this.add.zone(268, 432, 200, 460);
		interfaceDanceSafe.setOrigin(0, 0);

		// interfaceDanceClose
		const interfaceDanceClose = this.add.zone(328, 880, 80, 80);
		interfaceDanceClose.setOrigin(0, 0);

		// interfaceDanceMenu
		const interfaceDanceMenu = this.add.image(297, 468, "interface", "interface/actionMenu");
		interfaceDanceMenu.setOrigin(0, 0);

		// interfaceDanceMenuOver
		const interfaceDanceMenuOver = this.add.image(297, 468, "interface", "interface/actionMenuOver");
		interfaceDanceMenuOver.setOrigin(0, 0);
		interfaceDanceMenuOver.visible = false;

		// interfaceDanceDanceButton
		const interfaceDanceDanceButton = this.add.zone(306, 476, 124, 124);
		interfaceDanceDanceButton.setOrigin(0, 0);

		// interfaceDanceWaveButton
		const interfaceDanceWaveButton = this.add.zone(306, 604, 124, 124);
		interfaceDanceWaveButton.setOrigin(0, 0);

		// interfaceDanceSitTopLeftButton
		const interfaceDanceSitTopLeftButton = this.add.zone(306, 732, 60, 60);
		interfaceDanceSitTopLeftButton.setOrigin(0, 0);

		// interfaceDanceSitTopRightButton
		const interfaceDanceSitTopRightButton = this.add.zone(370, 732, 60, 60);
		interfaceDanceSitTopRightButton.setOrigin(0, 0);

		// interfaceDanceSitBottomLeftButton
		const interfaceDanceSitBottomLeftButton = this.add.zone(306, 796, 60, 60);
		interfaceDanceSitBottomLeftButton.setOrigin(0, 0);

		// interfaceDanceSitBottomRightButton
		const interfaceDanceSitBottomRightButton = this.add.zone(370, 796, 60, 60);
		interfaceDanceSitBottomRightButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		interfaceDanceBack.setInteractive();
		interfaceDanceSafe.setInteractive();
		interfaceDanceClose.setInteractive();
		interfaceDanceDanceButton.setInteractive({ useHandCursor: true });
		interfaceDanceWaveButton.setInteractive({ useHandCursor: true });
		interfaceDanceSitTopLeftButton.setInteractive({ useHandCursor: true });
		interfaceDanceSitTopRightButton.setInteractive({ useHandCursor: true });
		interfaceDanceSitBottomLeftButton.setInteractive({ useHandCursor: true });
		interfaceDanceSitBottomRightButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addMenuCloseEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceBack, interfaceDanceClose);

		const client = ClientPenguin.getClient();

		addMenuButtonEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, interfaceDanceDanceButton, () => {
			client.playAction("dance");
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, interfaceDanceWaveButton, () => {
			client.playAction("wave");
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, interfaceDanceSitTopLeftButton, () => {
			client.sitDown("top_left");
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, interfaceDanceSitTopRightButton, () => {
			client.sitDown("top_right");
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, interfaceDanceSitBottomLeftButton, () => {
			client.sitDown("bottom_left");
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, interfaceDanceSitBottomRightButton, () => {
			client.sitDown("bottom_right");
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_DANCE);
	}
}
