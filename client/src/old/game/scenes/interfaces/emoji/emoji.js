import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { addMenuButtonEvents, addMenuCloseEvents, sendEmote } from '../interfaceHelper.js';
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

		// interfaceEmojiLaughButton
		const interfaceEmojiLaughButton = this.add.zone(218, 412, 60, 60);
		interfaceEmojiLaughButton.setOrigin(0, 0);

		// interfaceEmojiSmileButton
		const interfaceEmojiSmileButton = this.add.zone(282, 412, 60, 60);
		interfaceEmojiSmileButton.setOrigin(0, 0);

		// interfaceEmojiCoffeeButton
		const interfaceEmojiCoffeeButton = this.add.zone(346, 412, 60, 60);
		interfaceEmojiCoffeeButton.setOrigin(0, 0);

		// interfaceEmojiStraightButton
		const interfaceEmojiStraightButton = this.add.zone(218, 476, 60, 60);
		interfaceEmojiStraightButton.setOrigin(0, 0);

		// interfaceEmojiFrownButton
		const interfaceEmojiFrownButton = this.add.zone(282, 476, 60, 60);
		interfaceEmojiFrownButton.setOrigin(0, 0);

		// interfaceEmojiGameButton
		const interfaceEmojiGameButton = this.add.zone(346, 476, 60, 60);
		interfaceEmojiGameButton.setOrigin(0, 0);

		// interfaceEmojiSurprisedButton
		const interfaceEmojiSurprisedButton = this.add.zone(218, 540, 60, 60);
		interfaceEmojiSurprisedButton.setOrigin(0, 0);

		// interfaceEmojiTongueButton
		const interfaceEmojiTongueButton = this.add.zone(282, 540, 60, 60);
		interfaceEmojiTongueButton.setOrigin(0, 0);

		// interfaceEmojiPopcornButton
		const interfaceEmojiPopcornButton = this.add.zone(346, 540, 60, 60);
		interfaceEmojiPopcornButton.setOrigin(0, 0);

		// interfaceEmojiWinkButton
		const interfaceEmojiWinkButton = this.add.zone(218, 604, 60, 60);
		interfaceEmojiWinkButton.setOrigin(0, 0);

		// interfaceEmojiSickButton
		const interfaceEmojiSickButton = this.add.zone(282, 604, 60, 60);
		interfaceEmojiSickButton.setOrigin(0, 0);

		// interfaceEmojiPizzaButton
		const interfaceEmojiPizzaButton = this.add.zone(346, 604, 60, 60);
		interfaceEmojiPizzaButton.setOrigin(0, 0);

		// interfaceEmojiAngryButton
		const interfaceEmojiAngryButton = this.add.zone(218, 668, 60, 60);
		interfaceEmojiAngryButton.setOrigin(0, 0);

		// interfaceEmojiSadButton
		const interfaceEmojiSadButton = this.add.zone(282, 668, 60, 60);
		interfaceEmojiSadButton.setOrigin(0, 0);

		// interfaceEmojiIceCreamButton
		const interfaceEmojiIceCreamButton = this.add.zone(346, 668, 60, 60);
		interfaceEmojiIceCreamButton.setOrigin(0, 0);

		// interfaceEmojiMehButton
		const interfaceEmojiMehButton = this.add.zone(218, 732, 60, 60);
		interfaceEmojiMehButton.setOrigin(0, 0);

		// interfaceEmojiCakeButton
		const interfaceEmojiCakeButton = this.add.zone(282, 732, 60, 60);
		interfaceEmojiCakeButton.setOrigin(0, 0);

		// interfaceEmojiCloverButton
		const interfaceEmojiCloverButton = this.add.zone(346, 732, 60, 60);
		interfaceEmojiCloverButton.setOrigin(0, 0);

		// interfaceEmojiHeartButton
		const interfaceEmojiHeartButton = this.add.zone(218, 796, 60, 60);
		interfaceEmojiHeartButton.setOrigin(0, 0);

		// interfaceEmojiLightbulbButton
		const interfaceEmojiLightbulbButton = this.add.zone(282, 796, 60, 60);
		interfaceEmojiLightbulbButton.setOrigin(0, 0);

		// interfaceEmojiFlowerButton
		const interfaceEmojiFlowerButton = this.add.zone(346, 796, 60, 60);
		interfaceEmojiFlowerButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		interfaceEmojiBack.setInteractive();
		interfaceEmojiSafe.setInteractive();
		interfaceEmojiClose.setInteractive();
		interfaceEmojiLaughButton.setInteractive({ useHandCursor: true });
		interfaceEmojiSmileButton.setInteractive({ useHandCursor: true });
		interfaceEmojiCoffeeButton.setInteractive({ useHandCursor: true });
		interfaceEmojiStraightButton.setInteractive({ useHandCursor: true });
		interfaceEmojiFrownButton.setInteractive({ useHandCursor: true });
		interfaceEmojiGameButton.setInteractive({ useHandCursor: true });
		interfaceEmojiSurprisedButton.setInteractive({ useHandCursor: true });
		interfaceEmojiTongueButton.setInteractive({ useHandCursor: true });
		interfaceEmojiPopcornButton.setInteractive({ useHandCursor: true });
		interfaceEmojiWinkButton.setInteractive({ useHandCursor: true });
		interfaceEmojiSickButton.setInteractive({ useHandCursor: true });
		interfaceEmojiPizzaButton.setInteractive({ useHandCursor: true });
		interfaceEmojiAngryButton.setInteractive({ useHandCursor: true });
		interfaceEmojiSadButton.setInteractive({ useHandCursor: true });
		interfaceEmojiIceCreamButton.setInteractive({ useHandCursor: true });
		interfaceEmojiMehButton.setInteractive({ useHandCursor: true });
		interfaceEmojiCakeButton.setInteractive({ useHandCursor: true });
		interfaceEmojiCloverButton.setInteractive({ useHandCursor: true });
		interfaceEmojiHeartButton.setInteractive({ useHandCursor: true });
		interfaceEmojiLightbulbButton.setInteractive({ useHandCursor: true });
		interfaceEmojiFlowerButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addMenuCloseEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiBack, interfaceEmojiClose);

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiLaughButton, () => {
			sendEmote(1);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiSmileButton, () => {
			sendEmote(2);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiCoffeeButton, () => {
			sendEmote(13);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiStraightButton, () => {
			sendEmote(3);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiFrownButton, () => {
			sendEmote(4);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiGameButton, () => {
			sendEmote(18);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiSurprisedButton, () => {
			sendEmote(5);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiTongueButton, () => {
			sendEmote(6);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiPopcornButton, () => {
			sendEmote(29);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiWinkButton, () => {
			sendEmote(7);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiSickButton, () => {
			sendEmote(8);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiPizzaButton, () => {
			sendEmote(24);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiAngryButton, () => {
			sendEmote(9);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiSadButton, () => {
			sendEmote(10);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiIceCreamButton, () => {
			sendEmote(26);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiMehButton, () => {
			sendEmote(11);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiCakeButton, () => {
			sendEmote(28);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiCloverButton, () => {
			sendEmote(17);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiHeartButton, () => {
			sendEmote(30);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiLightbulbButton, () => {
			sendEmote(12);
		});

		addMenuButtonEvents(this, SCENE_INTERFACE_EMOJIS, interfaceEmojiMenuOver, interfaceEmojiFlowerButton, () => {
			sendEmote(16);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_EMOJIS);
	}
}
