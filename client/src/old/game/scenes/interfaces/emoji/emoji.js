import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { addMenuButtons, addMenuCloseEvents } from '../interfaceHelper.js';
import { SCENE_INTERFACE_EMOJIS } from '../../sceneNames.js';

export class InterfaceEmojiScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_EMOJIS);
	}

	createContent() {
		// interfaceEmojiBack
		const interfaceEmojiBack = this.add.zone(0, 0, 1520, 960);
		interfaceEmojiBack.setOrigin(0, 0);

		// interfaceEmojiSafe
		const interfaceEmojiSafe = this.add.zone(176, 372, 280, 508);
		interfaceEmojiSafe.setOrigin(0, 0);

		// interfaceEmojiClose
		const interfaceEmojiClose = this.add.zone(268, 880, 80, 80);
		interfaceEmojiClose.setOrigin(0, 0);

		// interfaceEmojiMenu
		const interfaceEmojiMenu = this.add.image(210, 404, "interface", "interface/emoteMenu");
		interfaceEmojiMenu.setOrigin(0, 0);

		// interfaceEmojiMenuOver
		const interfaceEmojiMenuOver = this.add.image(210, 404, "interface", "interface/emoteMenuOver");
		interfaceEmojiMenuOver.setOrigin(0, 0);
		interfaceEmojiMenuOver.visible = false;

		// Setting all interactives sprites starts here
		interfaceEmojiBack.setInteractive();
		interfaceEmojiSafe.setInteractive();
		interfaceEmojiClose.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addMenuCloseEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiBack, interfaceEmojiClose);

		// 3x7 grid, left to right
		const emojiButtons = Array.from({ length: 21 }, (_, idx) => [218 + (idx % 3) * 64, 412 + Math.floor(idx / 3) * 64, 60]);
		addMenuButtons(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, emojiButtons);
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_EMOJIS);
	}
}
