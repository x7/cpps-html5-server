import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { addWidgetDrag } from '../interfaceHelper.js';
import { SCENE_INTERFACE_BUDDY } from '../../sceneNames.js';

export class InterfaceBuddyScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_BUDDY);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "buddy",
			paths: ["assets/interfaces/buddy/buddy.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpArialNarrow",
			paths: ["assets/fonts/cpArialNarrow.ttf"]
		});
	}

	createContent() {
		// buddyBackground
		const buddyBackground = this.add.image(912, 120, "buddy", "buddy/background");
		buddyBackground.setOrigin(0, 0);

		// buddyTitleText
		const buddyTitleText = this.add.text(1147, 187.9, "Buddy List", { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000" });
		buddyTitleText.setOrigin(0.5, 0);

		// buddyTotalText
		const buddyTotalText = this.add.text(962.2, 682.8, "0/100", { fontFamily: "cpArialNarrow", fontSize: "24px", color: "#003366" });

		// buddyBuddyButton
		const buddyBuddyButton = this.add.image(1056, 670, "buddy", "buddy/buddy");
		buddyBuddyButton.setOrigin(0, 0);

		// buddyOnlineButton
		const buddyOnlineButton = this.add.image(1116, 670, "buddy", "buddy/online");
		buddyOnlineButton.setOrigin(0, 0);

		// buddyIgnoreButton
		const buddyIgnoreButton = this.add.image(1176, 670, "buddy", "buddy/ignore");
		buddyIgnoreButton.setOrigin(0, 0);

		// buddyIcons
		const buddyIcons = this.add.image(1069, 681, "buddy", "buddy/icons");
		buddyIcons.setOrigin(0, 0);

		// buddyCloseButton
		const buddyCloseButton = this.add.image(1292, 180, "buddy", "buddy/close");
		buddyCloseButton.setOrigin(0, 0);

		// buddyContainer
		const buddyContainer = this.add.container(0, 0);
		buddyContainer.add([buddyBackground, buddyTitleText, buddyTotalText, buddyBuddyButton, buddyOnlineButton, buddyIgnoreButton, buddyIcons, buddyCloseButton]);

		// Setting all interactives sprites starts here
		buddyBackground.setInteractive({ pixelPerfect: true });
		buddyBuddyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyOnlineButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyIgnoreButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(buddyBuddyButton, "buddy/buddy");
		addButtonStates(buddyOnlineButton, "buddy/online");
		addButtonStates(buddyIgnoreButton, "buddy/ignore");
		addButtonStates(buddyCloseButton, "buddy/close");

		for(const button of [buddyBuddyButton, buddyOnlineButton, buddyIgnoreButton]) {
			button.on("pointerup", () => {
				showFeatureNotAdded();
			});
		}

		buddyCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_BUDDY);
		});

		addWidgetDrag(this, buddyContainer, buddyBackground);
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_BUDDY);
	}
}
