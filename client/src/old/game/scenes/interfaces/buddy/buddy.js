import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { addWidgetDrag } from '../../../../../shared/game/scenes/widgetDrag.js';
import { addHint } from '../../hintHelper.js';
import { openPlayerCard } from '../playercard/playerCardHelper.js';
import { changeBuddyPage, drawBuddyList, showBuddyList } from './buddyHelper.js';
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
		const nameStyle = { fontFamily: "Arial", fontSize: "24px", color: "#ffffff" };

		// buddyBackground
		const buddyBackground = this.add.image(912, 120, "buddy", "buddy/background");
		buddyBackground.setOrigin(0, 0);

		// buddyTitleText
		const buddyTitleText = this.add.text(1147, 187.9, "Buddy List", { fontFamily: "cpArialNarrow", fontSize: "32px", color: "#000000" });
		buddyTitleText.setOrigin(0.5, 0);

		// buddyTotalText
		const buddyTotalText = this.add.text(962.2, 682.8, "0/100", { fontFamily: "cpArialNarrow", fontSize: "24px", color: "#003366" });

		// buddyRow0
		const buddyRow0 = this.add.image(948, 249, "buddy", "buddy/row");
		buddyRow0.setOrigin(0, 0);

		// buddyStatus0
		const buddyStatus0 = this.add.image(961, 254, "buddy", "buddy/statusOffline");
		buddyStatus0.setOrigin(0, 0);

		// buddyName0
		const buddyName0 = this.add.text(1012, 261.7, "", nameStyle);

		// buddyRow1
		const buddyRow1 = this.add.image(948, 301, "buddy", "buddy/row");
		buddyRow1.setOrigin(0, 0);

		// buddyStatus1
		const buddyStatus1 = this.add.image(961, 306, "buddy", "buddy/statusOffline");
		buddyStatus1.setOrigin(0, 0);

		// buddyName1
		const buddyName1 = this.add.text(1012, 313.7, "", nameStyle);

		// buddyRow2
		const buddyRow2 = this.add.image(948, 353, "buddy", "buddy/row");
		buddyRow2.setOrigin(0, 0);

		// buddyStatus2
		const buddyStatus2 = this.add.image(961, 358, "buddy", "buddy/statusOffline");
		buddyStatus2.setOrigin(0, 0);

		// buddyName2
		const buddyName2 = this.add.text(1012, 365.7, "", nameStyle);

		// buddyRow3
		const buddyRow3 = this.add.image(948, 405, "buddy", "buddy/row");
		buddyRow3.setOrigin(0, 0);

		// buddyStatus3
		const buddyStatus3 = this.add.image(961, 410, "buddy", "buddy/statusOffline");
		buddyStatus3.setOrigin(0, 0);

		// buddyName3
		const buddyName3 = this.add.text(1012, 417.7, "", nameStyle);

		// buddyRow4
		const buddyRow4 = this.add.image(948, 457, "buddy", "buddy/row");
		buddyRow4.setOrigin(0, 0);

		// buddyStatus4
		const buddyStatus4 = this.add.image(961, 462, "buddy", "buddy/statusOffline");
		buddyStatus4.setOrigin(0, 0);

		// buddyName4
		const buddyName4 = this.add.text(1012, 469.7, "", nameStyle);

		// buddyRow5
		const buddyRow5 = this.add.image(948, 509, "buddy", "buddy/row");
		buddyRow5.setOrigin(0, 0);

		// buddyStatus5
		const buddyStatus5 = this.add.image(961, 514, "buddy", "buddy/statusOffline");
		buddyStatus5.setOrigin(0, 0);

		// buddyName5
		const buddyName5 = this.add.text(1012, 521.7, "", nameStyle);

		// buddyRow6
		const buddyRow6 = this.add.image(948, 561, "buddy", "buddy/row");
		buddyRow6.setOrigin(0, 0);

		// buddyStatus6
		const buddyStatus6 = this.add.image(961, 566, "buddy", "buddy/statusOffline");
		buddyStatus6.setOrigin(0, 0);

		// buddyName6
		const buddyName6 = this.add.text(1012, 573.7, "", nameStyle);

		// buddyRow7
		const buddyRow7 = this.add.image(948, 613, "buddy", "buddy/row");
		buddyRow7.setOrigin(0, 0);

		// buddyStatus7
		const buddyStatus7 = this.add.image(961, 618, "buddy", "buddy/statusOffline");
		buddyStatus7.setOrigin(0, 0);

		// buddyName7
		const buddyName7 = this.add.text(1012, 625.7, "", nameStyle);

		// buddyBackButton
		const buddyBackButton = this.add.image(1292, 242, "buddy", "buddy/back");
		buddyBackButton.setOrigin(0, 0);

		// buddyNextButton
		const buddyNextButton = this.add.image(1292, 610, "buddy", "buddy/next");
		buddyNextButton.setOrigin(0, 0);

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
		buddyContainer.add([buddyBackground, buddyTitleText, buddyTotalText, buddyRow0, buddyStatus0, buddyName0, buddyRow1, buddyStatus1, buddyName1, buddyRow2, buddyStatus2, buddyName2, buddyRow3, buddyStatus3, buddyName3, buddyRow4, buddyStatus4, buddyName4, buddyRow5, buddyStatus5, buddyName5, buddyRow6, buddyStatus6, buddyName6, buddyRow7, buddyStatus7, buddyName7, buddyBackButton, buddyNextButton, buddyBuddyButton, buddyOnlineButton, buddyIgnoreButton, buddyIcons, buddyCloseButton]);

		// Setting global instances starts here
		this.title = buddyTitleText;
		this.total = buddyTotalText;
		this.pageButtons = { back: buddyBackButton, next: buddyNextButton };
		this.rows = [
			{ button: buddyRow0, status: buddyStatus0, name: buddyName0 },
			{ button: buddyRow1, status: buddyStatus1, name: buddyName1 },
			{ button: buddyRow2, status: buddyStatus2, name: buddyName2 },
			{ button: buddyRow3, status: buddyStatus3, name: buddyName3 },
			{ button: buddyRow4, status: buddyStatus4, name: buddyName4 },
			{ button: buddyRow5, status: buddyStatus5, name: buddyName5 },
			{ button: buddyRow6, status: buddyStatus6, name: buddyName6 },
			{ button: buddyRow7, status: buddyStatus7, name: buddyName7 }
		];
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		buddyBackground.setInteractive({ pixelPerfect: true });
		buddyRow0.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow6.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyRow7.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyBackButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyBuddyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyOnlineButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyIgnoreButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		buddyCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(buddyBackButton, "buddy/back");
		addButtonStates(buddyNextButton, "buddy/next");
		addButtonStates(buddyBuddyButton, "buddy/buddy");
		addButtonStates(buddyOnlineButton, "buddy/online");
		addButtonStates(buddyIgnoreButton, "buddy/ignore");
		addButtonStates(buddyCloseButton, "buddy/close");

		for(const row of this.rows) {
			addButtonStates(row.button, "buddy/row");
			row.button.on("pointerup", () => {
				openPlayerCard(row.username);
			});
		}

		buddyBackButton.on("pointerup", () => {
			changeBuddyPage(this, -1);
		});

		buddyNextButton.on("pointerup", () => {
			changeBuddyPage(this, 1);
		});

		addHint(buddyBuddyButton, "buddy_hint", 1083.9, 642);
		addHint(buddyOnlineButton, "online_hint", 1143.9, 642);
		addHint(buddyIgnoreButton, "ignore_hint", 1203.9, 642);

		buddyBuddyButton.on("pointerup", () => {
			showBuddyList(this, "buddy");
		});

		buddyOnlineButton.on("pointerup", () => {
			showBuddyList(this, "online");
		});

		// TODO: ignore list
		buddyIgnoreButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		buddyCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_BUDDY);
		});

		addWidgetDrag(this, buddyContainer, buddyBackground);
		// All interactive events end here

		showBuddyList(this, "buddy");
		this.sceneManager.sendToTop(SCENE_INTERFACE_BUDDY);
	}

	refreshList() {
		drawBuddyList(this);
	}
}
