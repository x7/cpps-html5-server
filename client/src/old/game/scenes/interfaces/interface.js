import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { showFeatureNotAdded } from '../error/errorHelper.js';
import { SCENE_INTERFACE, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_MAP } from '../sceneNames.js';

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
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	createContent() {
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
		// TODO: member frame
		const interfacePlayerIcon = this.add.image(1070, 905, "interface", "interface/dockPlayerIcon");
		interfacePlayerIcon.setOrigin(0, 0);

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

		// interfaceLogBack
		const interfaceLogBack = this.add.image(366, 0, "interface", "interface/logBack");
		interfaceLogBack.setOrigin(0, 0);
		interfaceLogBack.visible = false;

		// interfaceLogTab
		const interfaceLogTab = this.add.image(656, 0, "interface", "interface/logTab");
		interfaceLogTab.setOrigin(0, 0);

		// interfaceLogArrow
		const interfaceLogArrow = this.add.image(750, 5, "interface", "interface/logArrow");
		interfaceLogArrow.setOrigin(0, 0);

		// interfaceLog
		const interfaceLog = this.add.container(0, 0, [interfaceLogBack, interfaceLogTab, interfaceLogArrow]);

		// interfaceMap
		const interfaceMap = this.add.image(40, 824, "interface", "interface/map");
		interfaceMap.setOrigin(0, 0);

		// interfaceMod
		const interfaceMod = this.add.sprite(1379, 33, "interface", "interface/mod");
		interfaceMod.setOrigin(0, 0);

		// interfaceMail
		const interfaceMail = this.add.image(131, 7, "interface", "interface/mail");
		interfaceMail.setOrigin(0, 0);

		// interfaceNews
		const interfaceNews = this.add.image(33, 29, "interface", "interface/news");
		interfaceNews.setOrigin(0, 0);

		// interfaceNewsNew
		const interfaceNewsNew = this.add.image(57, 72, "interface", "interface/newsNew");
		interfaceNewsNew.setOrigin(0, 0);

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
		this.chatText = interfaceChatText;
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
		addButtonStates(interfaceMap, "interface/map");
		addButtonStates(interfaceMail, "interface/mail");
		addButtonStates(interfaceNews, "interface/news");

		interfaceMod.on("pointerover", () => {
			interfaceMod.play("interfaceModOverAnimationPlay");
		});

		interfaceMod.on("pointerout", () => {
			interfaceMod.stop();
			interfaceMod.setFrame("interface/mod");
		});

		interfaceSafeChatButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceEmoteButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_EMOJIS);
		});

		interfaceActionButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_DANCE);
		});

		interfaceSnowballButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceChatSendButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfacePlayerButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceBuddyButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceIglooButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceHelpButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceLogTab.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceMap.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_MAP);
		});

		interfaceMod.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceMail.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interfaceNews.on("pointerup", () => {
			showFeatureNotAdded();
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE);
	}
}
