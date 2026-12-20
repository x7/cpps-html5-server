import Phaser from 'phaser';
import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { showScene } from '../sceneHelper.js';
import { addChatInputEvents, checkSafeChat, moveCrosshair, sendChatMessage, showCrosshair, showNewMail, throwAtCrosshair } from './interfaceHelper.js';
import { getUnreadMail } from '../../../network/packets/penguin/mailPacket.js';
import { showMemberIcon, showPlayerCard } from './playercard/playerCardHelper.js';
import { ClientPenguin } from '../../penguin/clientPenguin.js';
import { onJoinIglooTrigger } from '../world/triggers/joinRoomTrigger.js';
import { addHint } from '../hintHelper.js';
import { showBuddyRequest, showBuddyRequestIcon } from './buddy/buddyHelper.js';
import { createChatLog } from './chatlog/chatLogHelper.js';
import { playNextStamp } from '../../../../shared/game/scenes/stampbook/stampEarnedHelper.js';
import { sendGetNewspaperPacket, sendReadNewspaperPacket } from '../../../network/packets/penguin/newspaperPacket.js';
import { openEpfPhone, refreshEpfPhoneIcon } from './epfphone/epfphoneHelper.js';
import { SCENE_INTERFACE, SCENE_INTERFACE_BUDDY, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_MAIL, SCENE_INTERFACE_MAP, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_SAFE, SCENE_INTERFACE_SETTINGS } from '../sceneNames.js';

export class InterfaceScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "interface",
			paths: ["assets/interfaces/ui/interface.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "chatlog",
			paths: ["assets/interfaces/chatlog/chatlog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "hint",
			paths: ["assets/interfaces/hint/hint.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "buddy",
			paths: ["assets/interfaces/buddy/buddy.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "chat",
			paths: ["assets/interfaces/chat/chat.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stampearned",
			paths: ["assets/interfaces/stampearned/stampearned.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "stampearned_sound",
			paths: ["assets/interfaces/stampearned/stampearned.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCComicrazyBoldItal",
			paths: ["assets/fonts/cpCCComicrazyBoldItal.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "newmail",
			paths: ["assets/interfaces/ui/newmail/newmail.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankBigRegBold",
			paths: ["assets/fonts/cpBurbankBigRegBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "epfphoneicon",
			paths: ["assets/interfaces/epfphone/icon.json"]
		});

		if(ClientPenguin.getClient().isEpfAgent()) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.MULTIATLAS,
				name: "epfphone",
				paths: ["assets/interfaces/epfphone/phone.json"]
			});
		}
	}

	createContent() {
		const stampEarnedStyle = { fontFamily: "cpCCComicrazyBoldItal", fontSize: "22px", color: "#ffffff" };

		// interfaceDockBar
		const interfaceDockBar = this.add.image(188, 870, "interface", "interface/dockBar");
		interfaceDockBar.setOrigin(0, 0);

		// interfaceSnowballButton
		const interfaceSnowballButton = this.add.image(398, 894, "interface", "interface/dockButton");
		interfaceSnowballButton.setOrigin(0, 0);

		// interfaceSnowballIcon
		const interfaceSnowballIcon = this.add.image(413, 908, "interface", "interface/dockSnowballIcon");
		interfaceSnowballIcon.setOrigin(0, 0);

		// interfacePlayerButton
		const interfacePlayerButton = this.add.image(1058, 894, "interface", "interface/dockButton");
		interfacePlayerButton.setOrigin(0, 0);

		// interfaceBuddyButton
		const interfaceBuddyButton = this.add.image(1118, 894, "interface", "interface/dockButton");
		interfaceBuddyButton.setOrigin(0, 0);

		// interfaceIglooButton
		const interfaceIglooButton = this.add.image(1178, 894, "interface", "interface/dockButton");
		interfaceIglooButton.setOrigin(0, 0);

		// interfaceIglooIcon
		const interfaceIglooIcon = this.add.image(1188, 903, "interface", "interface/dockIglooIcon");
		interfaceIglooIcon.setOrigin(0, 0);

		// interfaceHelpButton
		const interfaceHelpButton = this.add.image(1238, 894, "interface", "interface/dockButton");
		interfaceHelpButton.setOrigin(0, 0);

		// interfaceHelpIcon
		const interfaceHelpIcon = this.add.image(1251, 905, "interface", "interface/dockHelpIcon");
		interfaceHelpIcon.setOrigin(0, 0);

		// interfaceBuddyIcon
		const interfaceBuddyIcon = this.add.image(1131, 905, "interface", "interface/dockBuddyIcon");
		interfaceBuddyIcon.setOrigin(0, 0);

		// interfaceEmoteButton
		const interfaceEmoteButton = this.add.image(278, 894, "interface", "interface/dockButton");
		interfaceEmoteButton.setOrigin(0, 0);

		// interfaceEmoteIcon
		const interfaceEmoteIcon = this.add.image(291, 905, "interface", "interface/dockEmoteIcon");
		interfaceEmoteIcon.setOrigin(0, 0);

		// interfaceSafeChatButton
		const interfaceSafeChatButton = this.add.image(218, 894, "interface", "interface/dockSafeButton");
		interfaceSafeChatButton.setOrigin(0, 0);

		// interfaceSafeChatIcon
		const interfaceSafeChatIcon = this.add.image(231, 906, "interface", "interface/dockSafeIcon");
		interfaceSafeChatIcon.setOrigin(0, 0);

		// interfaceActionButton
		const interfaceActionButton = this.add.image(338, 894, "interface", "interface/dockButton");
		interfaceActionButton.setOrigin(0, 0);

		// interfaceActionIcon
		const interfaceActionIcon = this.add.image(350, 900, "interface", "interface/dockActionIcon");
		interfaceActionIcon.setOrigin(0, 0);

		// interfacePlayerIcon
		const interfacePlayerIcon = this.add.image(1070, 905, "interface", "interface/dockPlayerIcon");
		interfacePlayerIcon.setOrigin(0, 0);

		// interfacePlayerIconMember
		const interfacePlayerIconMember = this.add.image(1072, 908, "interface", "interface/dockPlayerIconMember");
		interfacePlayerIconMember.setOrigin(0, 0);

		// interfaceChatBox
		const interfaceChatBox = this.add.image(463, 895, "interface", "interface/chatBox");
		interfaceChatBox.setOrigin(0, 0);

		// interfaceChatInput
		const interfaceChatInput = this.add.image(467, 899, "interface", "interface/chatInput");
		interfaceChatInput.setOrigin(0, 0);

		// interfaceChatSendButton
		const interfaceChatSendButton = this.add.image(998, 894, "interface", "interface/dockButton");
		interfaceChatSendButton.setOrigin(0, 0);

		// interfaceChatSendIcon
		const interfaceChatSendIcon = this.add.image(1011, 906, "interface", "interface/dockSafeIcon");
		interfaceChatSendIcon.setOrigin(0, 0);

		// interfaceLogPanel
		const interfaceLogPanel = this.add.image(348, -868, "chatlog", "chatlog/panel");
		interfaceLogPanel.setOrigin(0, 0);

		// interfaceLogTab
		const interfaceLogTab = this.add.image(656, 0, "interface", "interface/logTab");
		interfaceLogTab.setOrigin(0, 0);

		// interfaceLogArrow
		const interfaceLogArrow = this.add.image(750, 5, "interface", "interface/logArrow");
		interfaceLogArrow.setOrigin(0, 0);

		// interfaceLog
		const interfaceLog = this.add.container(0, 0, [interfaceLogPanel, interfaceLogTab, interfaceLogArrow]);

		// interfaceMap
		const interfaceMap = this.add.image(40, 824, "interface", "interface/map");
		interfaceMap.setOrigin(0, 0);

		// interfaceMod
		const interfaceMod = this.add.sprite(1379, 33, "interface", "interface/mod");
		interfaceMod.setOrigin(0, 0);

		// interfaceMail
		const interfaceMail = this.add.image(131, 7, "interface", "interface/mail");
		interfaceMail.setOrigin(0, 0);

		// interfaceMailBadge
		const interfaceMailBadge = this.add.image(187, 21, "newmail", "newmail/badge_1");
		interfaceMailBadge.setOrigin(0, 0);
		interfaceMailBadge.visible = false;

		// interfaceMailCount
		const interfaceMailCount = this.add.text(206.5, 24.6, "", { fontFamily: "cpBurbankBigRegBold", fontSize: "24px", color: "#ffffff", align: "center" });
		interfaceMailCount.setOrigin(0.5, 0);
		interfaceMailCount.visible = false;

		// interfaceNews
		const interfaceNews = this.add.image(33, 29, "interface", "interface/news");
		interfaceNews.setOrigin(0, 0);

		// interfaceNewsNew
		const interfaceNewsNew = this.add.image(57, 72, "interface", "interface/newsNew");
		interfaceNewsNew.setOrigin(0, 0);
		interfaceNewsNew.visible = false;

		// interfaceBuddyRequest
		const interfaceBuddyRequest = this.add.image(231, 34, "buddy", "buddy/request");
		interfaceBuddyRequest.setOrigin(0, 0);
		interfaceBuddyRequest.visible = false;

		// interfaceBuddyOnlineShort
		const interfaceBuddyOnlineShort = this.add.image(1018, 822, "buddy", "buddy/onlineShort");
		interfaceBuddyOnlineShort.setOrigin(0, 0);

		// interfaceBuddyOnlineLong
		const interfaceBuddyOnlineLong = this.add.image(958, 822, "buddy", "buddy/onlineLong");
		interfaceBuddyOnlineLong.setOrigin(0, 0);

		// interfaceBuddyOnlineText
		const interfaceBuddyOnlineText = this.add.text(1148, 848, "", { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#000000", align: "center" });
		interfaceBuddyOnlineText.setOrigin(0.5, 0.5);

		// interfaceBuddyOnline
		const interfaceBuddyOnline = this.add.container(0, 0, [interfaceBuddyOnlineShort, interfaceBuddyOnlineLong, interfaceBuddyOnlineText]);
		interfaceBuddyOnline.visible = false;

		// interfaceEpfPhone
		const interfaceEpfPhone = this.add.image(51, 705, "epfphoneicon", "epfphone/icon/up");
		interfaceEpfPhone.setOrigin(0, 0);
		interfaceEpfPhone.visible = false;

		// interfaceCrosshair
		const interfaceCrosshair = this.add.image(760, 480, "chat", "chat/crosshair");
		interfaceCrosshair.visible = false;

		// stampEarned
		const stampEarned = this.add.container(773.8, -156.1);
		stampEarned.visible = false;

		// stampEarnedPanel
		const stampEarnedPanel = this.add.container(0, -150);
		stampEarned.add(stampEarnedPanel);

		// stampEarnedBackground
		const stampEarnedBackground = this.add.image(0, 0, "stampearned", "stampearned/panel");
		stampEarnedPanel.add(stampEarnedBackground);

		// stampEarnedIcon
		const stampEarnedIcon = this.add.image(0, 0, "stampearned", "stampearned/activities/1");
		stampEarnedPanel.add(stampEarnedIcon);

		// stampEarnedTitle
		const stampEarnedTitle = this.add.text(215.4, 188, "Stamp Earned!", stampEarnedStyle);
		stampEarnedPanel.add(stampEarnedTitle);

		// stampEarnedText
		const stampEarnedText = this.add.text(215.4, 228, "", stampEarnedStyle);
		stampEarnedPanel.add(stampEarnedText);

		// Dom elements start here
		const interfaceChatText = this.add.dom(490, 899, "input", `
			width: 500px;
			height: 49px;
			line-height: 49px;
			font-family: cpBurbankSmall, Arial, sans-serif;
			font-size: 24px;
			color: #FFFFFF;
			background: transparent;
			border: none;
			outline: none;
			padding: 0;
			margin: 0;
			caret-color: #FFFFFF;
		`);
		interfaceChatText.setOrigin(0, 0);
		interfaceChatText.node.type = "text";
		interfaceChatText.node.autocomplete = "off";
		interfaceChatText.node.spellcheck = false;
		interfaceChatText.node.maxLength = 48;
		// Dom elements end here

		// Setting global instances starts here
		this.log = interfaceLog;
		this.newsNew = interfaceNewsNew;
		this.mailIcon = interfaceMail;
		this.mailBadge = { badge: interfaceMailBadge, text: interfaceMailCount };
		this.chatText = interfaceChatText;
		this.crosshair = interfaceCrosshair;
		this.epfPhoneIcon = interfaceEpfPhone;
		this.playerIcon = { member: interfacePlayerIconMember, free: interfacePlayerIcon };
		this.buddyRequest = { icon: interfaceBuddyRequest, y: interfaceBuddyRequest.y };
		this.buddyOnline = { container: interfaceBuddyOnline, short: interfaceBuddyOnlineShort, long: interfaceBuddyOnlineLong, text: interfaceBuddyOnlineText };
		this.stampEarned = { root: stampEarned, panel: stampEarnedPanel, icon: stampEarnedIcon, text: stampEarnedText };
		// Setting global instances ends here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "interfaceModOverAnimation",
			"phaserAnimationKey": "interfaceModOverAnimationPlay",
			"textureKey": "interface",
			"framePrefix": "interface/modOver",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});
		// Creating animations ends here

		// Setting all interactives sprites starts here
		interfaceDockBar.setInteractive({ pixelPerfect: true });
		interfaceChatBox.setInteractive({ pixelPerfect: true });
		interfaceSafeChatButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceEmoteButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceActionButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceSnowballButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceChatSendButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfacePlayerButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceBuddyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceIglooButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceHelpButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceLogTab.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceMap.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceMod.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceMail.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceNews.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceBuddyRequest.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceEpfPhone.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceCrosshair.setInteractive({ hitArea: new Phaser.Geom.Rectangle(24, 24, 120, 120), hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(interfaceSafeChatButton, "interface/dockSafeButton");
		addButtonStates(interfaceEmoteButton, "interface/dockButton");
		addButtonStates(interfaceActionButton, "interface/dockButton");
		addButtonStates(interfaceSnowballButton, "interface/dockButton");
		addButtonStates(interfaceChatSendButton, "interface/dockButton");
		addButtonStates(interfacePlayerButton, "interface/dockButton");
		addButtonStates(interfaceBuddyButton, "interface/dockButton");
		addButtonStates(interfaceIglooButton, "interface/dockButton");
		addButtonStates(interfaceHelpButton, "interface/dockButton");
		addButtonStates(interfaceLogTab, "interface/logTab");
		createChatLog(this, interfaceLog, interfaceLogPanel, interfaceLogTab, interfaceLogArrow);
		addButtonStates(interfaceMap, "interface/map");
		addButtonStates(interfaceMail, "interface/mail");
		addButtonStates(interfaceNews, "interface/news");
		addButtonStates(interfaceBuddyRequest, "buddy/request");

		interfaceMod.on("pointerover", () => {
			interfaceMod.play("interfaceModOverAnimationPlay");
		});

		interfaceMod.on("pointerout", () => {
			interfaceMod.stop();
			interfaceMod.setFrame("interface/mod");
		});

		addHint(interfaceSafeChatButton, "safe_hint", 246.4, 866.6);
		addHint(interfaceEmoteButton, "emote_hint", 306.4, 866.6);
		addHint(interfaceActionButton, "action_hint", 366.4, 866.6);
		addHint(interfaceSnowballButton, "throw_hint", 426.4, 866.6);
		addHint(interfaceChatSendButton, "send_hint", 1026.4, 866.6);
		addHint(interfacePlayerButton, "player_hint", 1086.4, 866.6);
		addHint(interfaceBuddyButton, "buddy_hint", 1146.4, 866.6);
		addHint(interfaceIglooButton, "home_hint", 1206.4, 866.6);
		addHint(interfaceHelpButton, "help_hint", 1266.4, 866.6);

		interfaceSafeChatButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_SAFE);
		});

		interfaceEmoteButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_EMOJIS);
		});

		interfaceActionButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_DANCE);
		});

		interfaceSnowballButton.on("pointerup", () => {
			showCrosshair();
		});

		interfaceChatSendButton.on("pointerup", () => {
			sendChatMessage(this.chatText);
		});

		interfacePlayerButton.on("pointerup", () => {
			showPlayerCard();
		});

		interfaceBuddyButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_BUDDY);
		});

		interfaceIglooButton.on("pointerup", () => {
			onJoinIglooTrigger(ClientPenguin.getClient().getUsername());
		});

		interfaceHelpButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_SETTINGS);
		});

		interfaceMap.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_MAP);
		});

		interfaceMod.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_MODERATOR);
		});

		interfaceMail.on("pointerup", () => {
			showScene(SCENE_INTERFACE_MAIL);
		});

		interfaceNews.on("pointerup", () => {
			if(interfaceNewsNew.visible) {
				interfaceNewsNew.visible = false;
				sendReadNewspaperPacket();
			}

			this.sceneManager.launch(SCENE_INTERFACE_NEWSPAPER);
		});

		interfaceBuddyRequest.on("pointerup", () => {
			showBuddyRequest();
		});

		interfaceEpfPhone.on("pointerover", () => {
			interfaceEpfPhone.setFrame("epfphone/icon/over");
			interfaceEpfPhone.setPosition(39, 694);
		});

		interfaceEpfPhone.on("pointerout", () => {
			refreshEpfPhoneIcon();
		});

		interfaceEpfPhone.on("pointerdown", () => {
			openEpfPhone();
		});

		interfaceCrosshair.on("pointerup", () => {
			throwAtCrosshair(interfaceCrosshair);
		});
		// All interactive events end here

		// input events start here
		checkSafeChat([this.chatText, interfaceChatBox, interfaceChatInput, interfaceChatSendButton, interfaceChatSendIcon]);
		addChatInputEvents(this);

		this.input.on("pointermove", (pointer) => {
			moveCrosshair(interfaceCrosshair, pointer.worldX, pointer.worldY);
		});
		// input events end here

		showBuddyRequestIcon(this);
		showMemberIcon(this.playerIcon, ClientPenguin.getClient().isMember());
		refreshEpfPhoneIcon();
		playNextStamp(this);
		showNewMail(this, getUnreadMail(), false);
		sendGetNewspaperPacket();
		this.sceneManager.sendToTop(SCENE_INTERFACE);
	}
}
