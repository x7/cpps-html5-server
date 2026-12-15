import Phaser from 'phaser';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates, addModeratorButton } from '../../../../../shared/game/scenes/buttonHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { addWidgetDrag } from '../../../../../shared/game/scenes/widgetDrag.js';
import { addHint } from '../../hintHelper.js';
import { addSortRowEvents, closeSortMenu, drawCardActions, drawPaperDoll, getCardPlayer, isLocalCard, openPostcards, openStampBook, showCardMode, showInventory, toggleSortMenu, visitIgloo } from './playerCardHelper.js';
import { changeInventoryPage, drawInventory } from './inventoryHelper.js';
import { askAddBuddy, askAddIgnore, askRemoveBuddy, askRemoveIgnore } from '../buddy/buddyHelper.js';
import { showPrompt } from '../../prompt/promptHelper.js';
import { sendFindBuddyPacket, sendModeratorPlayerPacket } from '../../../../network/packets/friends/friendPacket.js';
import { getDisplayName } from '../../../../../shared/game/penguin/displayNames.js';
import { getMascotBackground } from '../../prompt/buyItemHelper.js';
import { createAnimation } from '../../../../../shared/animations/animations.js';
import { SCENE_INTERFACE_PLAYER_CARD } from '../../sceneNames.js';
import { countStamps } from '../../../../../shared/game/scenes/stampbook/stampbookHelper.js';
import stampsData from '../../../gamedata/interfaces/stamps.json';

export class InterfacePlayerCardScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_PLAYER_CARD);
	}

	init(data = {}) {
		super.init(data);

		this.cardPlayer = data.player ?? null;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "playercard",
			paths: ["assets/interfaces/playercard/playercard.json"]
		});
	}

	createContent() {
		const client = ClientPenguin.getClient();
		const player = getCardPlayer(this);
		const textStyle = { fontFamily: "Arial", fontSize: "24px", color: "#000000" };

		// playercardBackground
		const playercardBackground = this.add.image(212, 113, "playercard", "playercard/card");
		playercardBackground.setOrigin(0, 0);

		// playercardBackgroundOther
		const playercardBackgroundOther = this.add.image(212, 113, "playercard", "playercard/cardOther");
		playercardBackgroundOther.setOrigin(0, 0);

		// playercardBackgroundOpen
		const playercardBackgroundOpen = this.add.image(212, 113, "playercard", "playercard/cardOpen");
		playercardBackgroundOpen.setOrigin(0, 0);

		// playercardGrid
		const playercardGrid = this.add.image(690, 188, "playercard", "playercard/grid");
		playercardGrid.setOrigin(0, 0);

		// playercardInventory
		const playercardInventory = this.add.container(0, 0);

		// playercardBackButton
		const playercardBackButton = this.add.image(1092, 180, "playercard", "playercard/back");
		playercardBackButton.setOrigin(0, 0);

		// playercardNextButton
		const playercardNextButton = this.add.image(1092, 650, "playercard", "playercard/next");
		playercardNextButton.setOrigin(0, 0);

		// playercardSortBack
		const playercardSortBack = this.add.zone(-1520, -960, 4560, 2880);
		playercardSortBack.setOrigin(0, 0);

		// playercardSortSafe
		const playercardSortSafe = this.add.zone(-1520, 652, 4560, 136);
		playercardSortSafe.setOrigin(0, 0);

		// playercardSortMainMenu
		const playercardSortMainMenu = this.add.image(772, 145, "playercard", "playercard/menu");
		playercardSortMainMenu.setOrigin(0, 0);

		// playercardSortHighlight
		const playercardSortHighlight = this.add.image(772, 145, "playercard", "playercard/menuRowOver");
		playercardSortHighlight.setOrigin(0, 0);
		playercardSortHighlight.visible = false;

		// playercardSortHeadRow
		const playercardSortHeadRow = this.add.zone(772, 142, 264, 68);
		playercardSortHeadRow.setOrigin(0, 0);

		// playercardSortFaceRow
		const playercardSortFaceRow = this.add.zone(772, 206, 264, 68);
		playercardSortFaceRow.setOrigin(0, 0);

		// playercardSortNeckRow
		const playercardSortNeckRow = this.add.zone(772, 270, 264, 68);
		playercardSortNeckRow.setOrigin(0, 0);

		// playercardSortBodyRow
		const playercardSortBodyRow = this.add.zone(772, 334, 264, 68);
		playercardSortBodyRow.setOrigin(0, 0);

		// playercardSortHandRow
		const playercardSortHandRow = this.add.zone(772, 398, 264, 68);
		playercardSortHandRow.setOrigin(0, 0);

		// playercardSortFeetRow
		const playercardSortFeetRow = this.add.zone(772, 462, 264, 68);
		playercardSortFeetRow.setOrigin(0, 0);

		// playercardSortColourRow
		const playercardSortColourRow = this.add.zone(772, 526, 264, 68);
		playercardSortColourRow.setOrigin(0, 0);

		// playercardSortOtherRow
		const playercardSortOtherRow = this.add.zone(772, 594, 264, 68);
		playercardSortOtherRow.setOrigin(0, 0);

		// playercardSortAllRow
		const playercardSortAllRow = this.add.zone(772, 658, 264, 68);
		playercardSortAllRow.setOrigin(0, 0);

		// playercardSortArrowHighlight
		const playercardSortArrowHighlight = this.add.image(772, 597, "playercard", "playercard/menuArrowRowOver");
		playercardSortArrowHighlight.setOrigin(0, 0);
		playercardSortArrowHighlight.visible = false;

		// playercardSortMainText
		const playercardSortMainText = this.add.image(844, 166, "playercard", "playercard/menuText");
		playercardSortMainText.setOrigin(0, 0);

		// playercardSortOtherMenu
		const playercardSortOtherMenu = this.add.image(1036, 529, "playercard", "playercard/menuOther");
		playercardSortOtherMenu.setOrigin(0, 0);

		// playercardSortOtherHighlight
		const playercardSortOtherHighlight = this.add.image(1036, 529, "playercard", "playercard/menuRowOver");
		playercardSortOtherHighlight.setOrigin(0, 0);
		playercardSortOtherHighlight.visible = false;

		// playercardSortFlagRow
		const playercardSortFlagRow = this.add.zone(1036, 526, 264, 68);
		playercardSortFlagRow.setOrigin(0, 0);

		// playercardSortAwardRow
		const playercardSortAwardRow = this.add.zone(1036, 594, 264, 68);
		playercardSortAwardRow.setOrigin(0, 0);

		// playercardSortPhotoRow
		const playercardSortPhotoRow = this.add.zone(1036, 658, 264, 68);
		playercardSortPhotoRow.setOrigin(0, 0);

		// playercardSortOtherText
		const playercardSortOtherText = this.add.image(1101, 550, "playercard", "playercard/menuOtherText");
		playercardSortOtherText.setOrigin(0, 0);

		// playercardSortOther
		const playercardSortOther = this.add.container(0, 0, [
			playercardSortOtherMenu,
			playercardSortOtherHighlight,
			playercardSortFlagRow,
			playercardSortAwardRow,
			playercardSortPhotoRow,
			playercardSortOtherText
		]);

		// playercardSortMenu
		const playercardSortMenu = this.add.container(0, 0, [
			playercardSortBack,
			playercardSortSafe,
			playercardSortMainMenu,
			playercardSortHighlight,
			playercardSortHeadRow,
			playercardSortFaceRow,
			playercardSortNeckRow,
			playercardSortBodyRow,
			playercardSortHandRow,
			playercardSortFeetRow,
			playercardSortColourRow,
			playercardSortOtherRow,
			playercardSortAllRow,
			playercardSortArrowHighlight,
			playercardSortMainText,
			playercardSortOther
		]);

		// playercardSortButton
		const playercardSortButton = this.add.image(754, 736, "playercard", "playercard/sort");
		playercardSortButton.setOrigin(0, 0);

		// playercardSortText
		const playercardSortText = this.add.image(837, 750, "playercard", "playercard/sortText_all");
		playercardSortText.setOrigin(0, 0);

		// playercardTabClosed
		const playercardTabClosed = this.add.image(664, 216, "playercard", "playercard/tabClosed");
		playercardTabClosed.setOrigin(0, 0);

		// playercardTabOpen
		const playercardTabOpen = this.add.image(1162, 216, "playercard", "playercard/tabOpen");
		playercardTabOpen.setOrigin(0, 0);

		// playercardBadgeShine
		const playercardBadgeShine = this.add.sprite(241, 231, "playercard", "playercard/badgeShine_1");
		playercardBadgeShine.setOrigin(0, 0);

		// playercardBadgeBack
		const playercardBadgeBack = this.add.sprite(251, 182, "playercard", "playercard/badgeBack_1");
		playercardBadgeBack.setOrigin(0, 0);

		// playercardBadgeStars
		const playercardBadgeStars = this.add.sprite(253, 184, "playercard", "playercard/badgeStars_1");
		playercardBadgeStars.setOrigin(0, 0);

		// playercardBadgeFront
		const playercardBadgeFront = this.add.sprite(253, 184, "playercard", "playercard/badgeFront_1");
		playercardBadgeFront.setOrigin(0, 0);

		// playercardBadgeChevron
		const playercardBadgeChevron = this.add.sprite(259, 239, "playercard", "playercard/badgeChevron2_1");
		playercardBadgeChevron.setOrigin(0, 0);
		playercardBadgeChevron.visible = false;

		// playercardBadgeRibbon
		const playercardBadgeRibbon = this.add.sprite(247, 224, "playercard", "playercard/badgeRibbon_1");
		playercardBadgeRibbon.setOrigin(0, 0);

		// playercardBadge
		const playercardBadge = this.add.container(0, 0, [
			playercardBadgeShine,
			playercardBadgeBack,
			playercardBadgeStars,
			playercardBadgeFront,
			playercardBadgeChevron,
			playercardBadgeRibbon
		]);

		// playercardBadgeFree
		const playercardBadgeFree = this.add.image(243, 185, "playercard", "playercard/badgeFree");
		playercardBadgeFree.setOrigin(0, 0);

		// playercardPhoto
		const playercardPhoto = this.add.container(0, 0);

		// playercardBody
		const playercardBody = this.add.image(309, 319, "playercard", "playercard/body");
		playercardBody.setOrigin(0, 0);
		playercardBody.setTintMode(Phaser.TintModes.FILL);
		playercardBody.setTint(getColorTint(player.color));

		// playercardOutline
		const playercardOutline = this.add.image(303, 316, "playercard", "playercard/outline");
		playercardOutline.setOrigin(0, 0);

		// playercardItems
		const playercardItems = this.add.container(0, 0);

		// playercardName
		const playercardName = this.add.text(443.6, 190, getDisplayName(player.username), { fontFamily: "Arial", fontSize: "32px", fontStyle: "bold", color: "#000000" });
		playercardName.setOrigin(0.5, 0);

		// playercardCoins
		const playercardCoins = this.add.text(318.7, 667.2, `Your Coins: ${client.getCoins()}`, textStyle);

		// playercardStamps
		const playercardStamps = this.add.text(318.7, 714.2, `Your Stamps: ${client.getStamps().length}/${countStamps(stampsData.categories)}`, textStyle);

		// playercardStampsButton
		const playercardStampsButton = this.add.image(255, 699, "playercard", "playercard/stamps");
		playercardStampsButton.setOrigin(0, 0);

		// playercardStampsIcon
		const playercardStampsIcon = this.add.image(267, 710, "playercard", "playercard/stampsIcon");
		playercardStampsIcon.setOrigin(0, 0);

		// playercardBuddyOff
		const playercardBuddyOff = this.add.image(236, 680, "playercard", "playercard/buddyOff");
		playercardBuddyOff.setOrigin(0, 0);

		// playercardBuddyAdd
		const playercardBuddyAdd = this.add.image(236, 680, "playercard", "playercard/buddyAdd");
		playercardBuddyAdd.setOrigin(0, 0);

		// playercardBuddyRemove
		const playercardBuddyRemove = this.add.image(236, 680, "playercard", "playercard/buddyRemove");
		playercardBuddyRemove.setOrigin(0, 0);

		// playercardBuddyGift
		const playercardBuddyGift = this.add.image(236, 680, "playercard", "playercard/buddyGift");
		playercardBuddyGift.setOrigin(0, 0);

		// playercardProfileOff
		const playercardProfileOff = this.add.image(296, 680, "playercard", "playercard/profileOff");
		playercardProfileOff.setOrigin(0, 0);

		// playercardProfileOn
		const playercardProfileOn = this.add.image(296, 680, "playercard", "playercard/profileOn");
		playercardProfileOn.setOrigin(0, 0);

		// playercardHomeOff
		const playercardHomeOff = this.add.image(356, 680, "playercard", "playercard/homeOff");
		playercardHomeOff.setOrigin(0, 0);

		// playercardHomeOn
		const playercardHomeOn = this.add.image(356, 680, "playercard", "playercard/homeOn");
		playercardHomeOn.setOrigin(0, 0);

		// playercardMailOff
		const playercardMailOff = this.add.image(416, 680, "playercard", "playercard/mailOff");
		playercardMailOff.setOrigin(0, 0);

		// playercardMailOn
		const playercardMailOn = this.add.image(416, 680, "playercard", "playercard/mailOn");
		playercardMailOn.setOrigin(0, 0);

		// playercardStampbookOff
		const playercardStampbookOff = this.add.image(476, 680, "playercard", "playercard/stampbookOff");
		playercardStampbookOff.setOrigin(0, 0);

		// playercardStampbookOn
		const playercardStampbookOn = this.add.image(476, 680, "playercard", "playercard/stampbookOn");
		playercardStampbookOn.setOrigin(0, 0);

		// playercardIgnoreOff
		const playercardIgnoreOff = this.add.image(536, 680, "playercard", "playercard/ignoreOff");
		playercardIgnoreOff.setOrigin(0, 0);

		// playercardIgnoreAdd
		const playercardIgnoreAdd = this.add.image(536, 680, "playercard", "playercard/ignoreAdd");
		playercardIgnoreAdd.setOrigin(0, 0);

		// playercardIgnoreRemove
		const playercardIgnoreRemove = this.add.image(536, 680, "playercard", "playercard/ignoreRemove");
		playercardIgnoreRemove.setOrigin(0, 0);

		// playercardReportOff
		const playercardReportOff = this.add.image(596, 680, "playercard", "playercard/reportOff");
		playercardReportOff.setOrigin(0, 0);

		// playercardReportOn
		const playercardReportOn = this.add.image(596, 680, "playercard", "playercard/reportOn");
		playercardReportOn.setOrigin(0, 0);

		// playercardCloseButton
		const playercardCloseButton = this.add.image(592, 180, "playercard", "playercard/close");
		playercardCloseButton.setOrigin(0, 0);

		// playercardContainer
		const playercardContainer = this.add.container(0, 0, [
			playercardBackground,
			playercardBackgroundOther,
			playercardBackgroundOpen,
			playercardGrid,
			playercardInventory,
			playercardBackButton,
			playercardNextButton,
			playercardSortMenu,
			playercardSortButton,
			playercardSortText,
			playercardTabClosed,
			playercardTabOpen,
			playercardPhoto,
			playercardBody,
			playercardOutline,
			playercardItems,
			playercardBadge,
			playercardBadgeFree,
			playercardName,
			playercardCoins,
			playercardStamps,
			playercardStampsButton,
			playercardStampsIcon,
			playercardBuddyOff,
			playercardBuddyAdd,
			playercardBuddyRemove,
			playercardBuddyGift,
			playercardProfileOff,
			playercardProfileOn,
			playercardHomeOff,
			playercardHomeOn,
			playercardMailOff,
			playercardMailOn,
			playercardStampbookOff,
			playercardStampbookOn,
			playercardIgnoreOff,
			playercardIgnoreAdd,
			playercardIgnoreRemove,
			playercardReportOff,
			playercardReportOn,
			playercardCloseButton
		]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeShine",
			"phaserAnimationKey": "playercard_badgeShine_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeShine_",
			"frames": Array.from({ length: 110 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeBack",
			"phaserAnimationKey": "playercard_badgeBack_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeBack_",
			"frames": Array.from({ length: 95 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeStars",
			"phaserAnimationKey": "playercard_badgeStars_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeStars_",
			"frames": Array.from({ length: 180 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeFront",
			"phaserAnimationKey": "playercard_badgeFront_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeFront_",
			"frames": Array.from({ length: 95 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeRibbon",
			"phaserAnimationKey": "playercard_badgeRibbon_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeRibbon_",
			"frames": Array.from({ length: 110 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeChevron2",
			"phaserAnimationKey": "playercard_badgeChevron2_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeChevron2_",
			"frames": Array.from({ length: 110 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeChevron3",
			"phaserAnimationKey": "playercard_badgeChevron3_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeChevron3_",
			"frames": Array.from({ length: 110 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeChevron4",
			"phaserAnimationKey": "playercard_badgeChevron4_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeChevron4_",
			"frames": Array.from({ length: 110 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "playercard_badgeChevron5",
			"phaserAnimationKey": "playercard_badgeChevron5_play",
			"textureKey": "playercard",
			"framePrefix": "playercard/badgeChevron5_",
			"frames": Array.from({ length: 110 }, (_, i) => i + 1),
			"frameRate": 24,
			"repeat": -1
		});

		playercardBadgeShine.play("playercard_badgeShine_play");
		playercardBadgeBack.play("playercard_badgeBack_play");
		playercardBadgeStars.play("playercard_badgeStars_play");
		playercardBadgeFront.play("playercard_badgeFront_play");
		playercardBadgeRibbon.play("playercard_badgeRibbon_play");
		// Creating animations ends here

		// Setting global instances starts here
		this.sortText = playercardSortText;
		this.sortMenu = { menu: playercardSortMenu, other: playercardSortOther, arrowHighlight: playercardSortArrowHighlight };
		this.closedParts = [playercardBackground, playercardTabClosed];
		this.openParts = [playercardBackgroundOpen, playercardTabOpen, playercardGrid, playercardInventory, playercardBackButton, playercardNextButton, playercardSortButton, playercardSortText];
		this.localParts = [playercardCoins, playercardStamps, playercardStampsButton, playercardStampsIcon];
		this.otherParts = [playercardBackgroundOther];
		this.badge = { member: playercardBadge, free: playercardBadgeFree };
		this.badgeChevron = playercardBadgeChevron;
		this.cardActions = {
			buddy: { Off: playercardBuddyOff, Add: playercardBuddyAdd, Remove: playercardBuddyRemove, Gift: playercardBuddyGift },
			profile: { Off: playercardProfileOff, On: playercardProfileOn },
			home: { Off: playercardHomeOff, On: playercardHomeOn },
			mail: { Off: playercardMailOff, On: playercardMailOn },
			stampbook: { Off: playercardStampbookOff, On: playercardStampbookOn },
			ignore: { Off: playercardIgnoreOff, Add: playercardIgnoreAdd, Remove: playercardIgnoreRemove },
			report: { Off: playercardReportOff, On: playercardReportOn }
		};
		this.paperDoll = { photo: playercardPhoto, body: playercardBody, items: playercardItems };
		this.inventoryGrid = playercardInventory;
		this.inventoryPage = 0;
		this.pageButtons = { back: playercardBackButton, next: playercardNextButton };
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		playercardBackground.setInteractive({ pixelPerfect: true });
		playercardBackgroundOpen.setInteractive({ pixelPerfect: true });
		playercardBackgroundOther.setInteractive({ pixelPerfect: true });
		playercardBuddyAdd.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardBuddyRemove.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardBuddyGift.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardProfileOn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardHomeOn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardMailOn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardStampbookOn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardIgnoreAdd.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardIgnoreRemove.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardReportOn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardBackButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardSortButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardTabClosed.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardTabOpen.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardStampsButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		playercardSortBack.setInteractive();
		playercardSortSafe.setInteractive();
		playercardSortHeadRow.setInteractive({ useHandCursor: true });
		playercardSortFaceRow.setInteractive({ useHandCursor: true });
		playercardSortNeckRow.setInteractive({ useHandCursor: true });
		playercardSortBodyRow.setInteractive({ useHandCursor: true });
		playercardSortHandRow.setInteractive({ useHandCursor: true });
		playercardSortFeetRow.setInteractive({ useHandCursor: true });
		playercardSortColourRow.setInteractive({ useHandCursor: true });
		playercardSortOtherRow.setInteractive({ useHandCursor: true });
		playercardSortAllRow.setInteractive({ useHandCursor: true });
		playercardSortFlagRow.setInteractive({ useHandCursor: true });
		playercardSortAwardRow.setInteractive({ useHandCursor: true });
		playercardSortPhotoRow.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(playercardStampsButton, "playercard/stamps");
		addButtonStates(playercardCloseButton, "playercard/close");
		addButtonStates(playercardBackButton, "playercard/back");
		addButtonStates(playercardNextButton, "playercard/next");
		addButtonStates(playercardSortButton, "playercard/sort");
		addButtonStates(playercardBuddyAdd, "playercard/buddyAdd");
		addButtonStates(playercardBuddyRemove, "playercard/buddyRemove");
		addButtonStates(playercardBuddyGift, "playercard/buddyGift");
		addButtonStates(playercardProfileOn, "playercard/profileOn");
		addButtonStates(playercardHomeOn, "playercard/homeOn");
		addButtonStates(playercardMailOn, "playercard/mailOn");
		addButtonStates(playercardStampbookOn, "playercard/stampbookOn");
		addButtonStates(playercardIgnoreAdd, "playercard/ignoreAdd");
		addButtonStates(playercardIgnoreRemove, "playercard/ignoreRemove");
		addButtonStates(playercardReportOn, "playercard/reportOn");

		playercardTabClosed.on("pointerup", () => {
			showInventory(this, true);
		});

		playercardTabOpen.on("pointerup", () => {
			showInventory(this, false);
		});

		playercardSortButton.on("pointerup", () => {
			toggleSortMenu(this);
		});

		playercardBackButton.on("pointerup", () => {
			changeInventoryPage(this, -1);
		});

		playercardNextButton.on("pointerup", () => {
			changeInventoryPage(this, 1);
		});

		playercardStampsButton.on("pointerup", () => {
			openStampBook(this);
		});

		playercardCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
		});

		if(!isLocalCard(this) && ClientPenguin.getClient().isModerator()) {
			addModeratorButton(this, playercardContainer, "playercard", "playercard/moderator", () => sendModeratorPlayerPacket(player.username));
		}

		addWidgetDrag(this, playercardContainer, playercardBackground);
		addWidgetDrag(this, playercardContainer, playercardBackgroundOpen);
		addWidgetDrag(this, playercardContainer, playercardBackgroundOther);

		addHint(playercardBuddyAdd, "add_buddy_hint", 264.1, 652);
		addHint(playercardBuddyRemove, "remove_buddy_hint", 264.1, 652);
		addHint(playercardBuddyGift, "free_item_hint", 264.1, 652);
		addHint(playercardProfileOn, "profile_hint", 324.1, 652);
		addHint(playercardHomeOn, "visit_home_hint", 384, 652);
		addHint(playercardMailOn, "send_mail_hint", 444, 652);
		addHint(playercardStampbookOn, "stamp_book_hint", 504, 652);
		addHint(playercardIgnoreAdd, "add_ignore_hint", 564, 652);
		addHint(playercardIgnoreRemove, "remove_ignore_hint", 564, 652);
		addHint(playercardReportOn, "report_player_hint", 624, 652);
		addHint(playercardStampsButton, "stamp_book_hint", 283.9, 671.8);

		playercardBuddyAdd.on("pointerup", () => {
			askAddBuddy(player.username);
		});

		playercardBuddyRemove.on("pointerup", () => {
			askRemoveBuddy(player.username);
		});

		playercardBuddyGift.on("pointerup", () => {
			getMascotBackground(player.username);
		});

		playercardStampbookOn.on("pointerup", () => {
			openStampBook(this);
		});

		playercardMailOn.on("pointerup", () => {
			openPostcards(this);
		});

		playercardHomeOn.on("pointerup", () => {
			visitIgloo(this);
		});

		playercardProfileOn.on("pointerup", () => {
			showPrompt("wait");
			sendFindBuddyPacket(player.username);
		});

		playercardIgnoreAdd.on("pointerup", () => {
			askAddIgnore(player.username);
		});

		playercardIgnoreRemove.on("pointerup", () => {
			askRemoveIgnore(player.username);
		});

		// TODO: report
		for(const button of [playercardReportOn]) {
			button.on("pointerup", () => {
				showFeatureNotAdded();
			});
		}

		playercardSortBack.on("pointerover", () => {
			closeSortMenu(this);
		});

		playercardSortBack.on("pointerup", () => {
			closeSortMenu(this);
		});

		addSortRowEvents(this, playercardSortHeadRow, playercardSortHighlight, "head", false);
		addSortRowEvents(this, playercardSortFaceRow, playercardSortHighlight, "face", false);
		addSortRowEvents(this, playercardSortNeckRow, playercardSortHighlight, "neck", false);
		addSortRowEvents(this, playercardSortBodyRow, playercardSortHighlight, "body", false);
		addSortRowEvents(this, playercardSortHandRow, playercardSortHighlight, "hand", false);
		addSortRowEvents(this, playercardSortFeetRow, playercardSortHighlight, "feet", false);
		addSortRowEvents(this, playercardSortColourRow, playercardSortHighlight, "colour", false);
		addSortRowEvents(this, playercardSortOtherRow, playercardSortHighlight, "other", true);
		addSortRowEvents(this, playercardSortAllRow, playercardSortHighlight, "all", false);

		addSortRowEvents(this, playercardSortFlagRow, playercardSortOtherHighlight, "flag", true);
		addSortRowEvents(this, playercardSortAwardRow, playercardSortOtherHighlight, "award", true);
		addSortRowEvents(this, playercardSortPhotoRow, playercardSortOtherHighlight, "photo", true);
		// All interactive events end here

		showCardMode(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_PLAYER_CARD);
	}

	refreshPaperDoll() {
		drawPaperDoll(this);
	}

	refreshInventory() {
		drawInventory(this);
	}

	refreshActions() {
		drawCardActions(this);
	}
}
