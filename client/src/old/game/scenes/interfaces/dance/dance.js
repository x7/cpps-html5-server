import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { addMenuButtons, addMenuCloseEvents } from '../interfaceHelper.js';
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

		// Setting all interactives sprites starts here
		interfaceDanceBack.setInteractive();
		interfaceDanceSafe.setInteractive();
		interfaceDanceClose.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addMenuCloseEvents(this, SCENE_INTERFACE_DANCE, interfaceDanceBack, interfaceDanceClose);

		// dance, wave, then the four sits
		const danceButtons = [
			[306, 476, 124],
			[306, 604, 124],
			[306, 732, 60],
			[370, 732, 60],
			[306, 796, 60],
			[370, 796, 60]
		];
		addMenuButtons(this, SCENE_INTERFACE_DANCE, interfaceDanceMenuOver, danceButtons);
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_DANCE);
	}
}
