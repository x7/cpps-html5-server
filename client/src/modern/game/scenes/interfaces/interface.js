import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes";
import { addHint } from "../hintHelper";
import { BaseScene } from "../../../../shared/game/scenes/baseScene";
import { checkSafeChat, handleEmojiShortcut, moveSnowballCrosshair, refreshEpfPhoneIcon, sendChatMessage, showNewMail, throwSnowballAtCrosshair, toggleSnowballCrosshair } from "./interfaceHelper";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper";
import { openEpfPhone } from "./epfphone/epfphoneHelper";
import { getUnreadMail } from "../../../network/packets/penguin/mailPacket";
import { toggleMyPlayerCard } from "./playercard/playerCardHelper";
import { ClientPenguin } from "../../penguin/clientPenguin";
import { onJoinRoomTrigger } from "../world/triggers/joinRoomTrigger";
import { getIglooRoom } from "../../../../shared/game/igloo/iglooHelper";
import { getHasSafetyQuizReward } from "./safetyquiz/safetyquizHelper";
import { SCENE_INTERFACE, SCENE_INTERFACE_CHAT_LOG, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_FRIENDS, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_MAIL, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_QUICK_CHAT, SCENE_INTERFACE_SAFETY_QUIZ, SCENE_INTERFACE_SETTINGS, SCENE_MAP } from "../sceneNames";
import { showScene } from "../sceneHelper";
import { toggleFriends } from "./friends/friendsHelper";
import { playNextStamp } from "../../../../shared/game/scenes/stampbook/stampEarnedHelper";
import { createTricksHud, destroyTricksHud, openTricksHud } from "./puffle/tricksHudHelper";
import { sendGetNewspaperPacket, sendReadNewspaperPacket } from "../../../network/packets/penguin/newspaperPacket";

export class InterfaceScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE);
    }

    init(data = {}) {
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
            type: ASSET_TYPES.AUDIO,
            name: "emote_toot",
            paths: ["assets/interfaces/ui/emote_toot.mp3"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "trickshud",
            paths: ["assets/interfaces/trickshud/trickshud.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "crosshair",
            paths: ["assets/interfaces/crosshair/crosshair.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "epfphone",
            paths: ["assets/interfaces/epfphone/epfphone.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.IMAGE,
            name: "hint",
            paths: ["assets/interfaces/hint/hint.png"]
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
            name: "cpBurbankSmallBold",
            paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
        });
    }

    createContent() {
		const stampEarnedStyle = { fontFamily: "cpCCComicrazyBoldItal", fontSize: "22px", color: "#ffffff" };

		// interfaceMainInterfaceBarPng
		const interfaceMainInterfaceBarPng = this.add.image(760, 915, "interface", "interface_main_interface_bar.png");

		// interfaceBottomBarEmojiButton
		const interfaceBottomBarEmojiButton = this.add.image(306.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarDanceButton
		const interfaceBottomBarDanceButton = this.add.image(366.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarSnowballButton
		const interfaceBottomBarSnowballButton = this.add.image(426.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarChatInput
		const interfaceBottomBarChatInput = this.add.image(749, 922.5, "interface", "interface_chat00010001.png");

		// interfaceBottomBarChatButton
		const interfaceBottomBarChatButton = this.add.image(486.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarSettingsButton
		const interfaceBottomBarSettingsButton = this.add.image(1266.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarIglooButton
		const interfaceBottomBarIglooButton = this.add.image(1206.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarFriendsButton
		const interfaceBottomBarFriendsButton = this.add.image(1146.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarPlayerButton
		const interfaceBottomBarPlayerButton = this.add.image(1086.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarChatSendButton
		const interfaceBottomBarChatSendButton = this.add.image(1026.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarPuffleButton
		const interfaceBottomBarPuffleButton = this.add.image(246.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interfaceBottomBarPuffleButtonHovered
		const interfaceBottomBarPuffleButtonHovered = this.add.image(246.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarPuffleButtonHovered.visible = false;

		// interfaceBottomBarEmojiIconHovered
		const interfaceBottomBarEmojiIconHovered = this.add.image(306.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarEmojiIconHovered.visible = false;

		// interfaceBottomBarDanceButtonHovered
		const interfaceBottomBarDanceButtonHovered = this.add.image(366.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarDanceButtonHovered.visible = false;

		// interfaceBottomBarSnowballButtonHovered
		const interfaceBottomBarSnowballButtonHovered = this.add.image(426.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarSnowballButtonHovered.visible = false;

		// interfaceBottomBarChatSendButtonHovered
		const interfaceBottomBarChatSendButtonHovered = this.add.image(1026.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarChatSendButtonHovered.visible = false;

		// interfaceBottomBarChatButtonHovered
		const interfaceBottomBarChatButtonHovered = this.add.image(486.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarChatButtonHovered.visible = false;

		// interfaceBottomBarPlayerButtonHovered
		const interfaceBottomBarPlayerButtonHovered = this.add.image(1086.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarPlayerButtonHovered.visible = false;

		// interfaceBottomBarFriendsButtonHovered
		const interfaceBottomBarFriendsButtonHovered = this.add.image(1146.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarFriendsButtonHovered.visible = false;

		// interfaceBottomBarIglooButtonHovered
		const interfaceBottomBarIglooButtonHovered = this.add.image(1206.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarIglooButtonHovered.visible = false;

		// interfaceBottomBarSettingsButtonHovered
		const interfaceBottomBarSettingsButtonHovered = this.add.image(1266.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interfaceBottomBarSettingsButtonHovered.visible = false;

		// interfaceBottomBarChatSendIcon
		const interfaceBottomBarChatSendIcon = this.add.image(1028.5, 921.5, "interface", "interface_send_chat_icon0001.png");

		// interfaceBottomBarChatIcon
		const interfaceBottomBarChatIcon = this.add.image(486.5, 922.5, "interface", "interface_chat_bubble_icon0001.png");

		// interfaceBottomBarSnowballIcon
		const interfaceBottomBarSnowballIcon = this.add.image(426, 920.5, "interface", "inteface_snowball_icon.png");

		// interfaceBottomBarDanceIcon
		const interfaceBottomBarDanceIcon = this.add.image(367, 919, "interface", "interface_dance_icon.png");

		// interfaceBottomBarPuffleIcon
		const interfaceBottomBarPuffleIcon = this.add.image(245.5, 920.5, "interface", "interface_blue_puffle_icon.png");

		// interfaceBottomBarEmojiIcon
		const interfaceBottomBarEmojiIcon = this.add.image(306, 921, "interface", "interface_emojis_icon.png");

		// interfaceBottomBarIglooIcon
		const interfaceBottomBarIglooIcon = this.add.image(1207, 921.5, "interface", "interface_igloo_icon.png");

		// interfaceBottomBarSettingsIcon
		const interfaceBottomBarSettingsIcon = this.add.image(1266, 920, "interface", "interface_settings_icono.png");

		// interfaceBottomBarFriendsIcon
		const interfaceBottomBarFriendsIcon = this.add.image(1146, 922, "interface", "interface_friends_icon.png");

		// interfaceBottomBarPlayerIcon
		const interfaceBottomBarPlayerIcon = this.add.image(1085.5, 920.5, "interface", "interface_player_icon.png");

		// interfaceMapClosed
		const interfaceMapClosed = this.add.image(96, 880, "interface", "interface_map0001.png");

		// interfaceNewspaperNotHover
		const interfaceNewspaperNotHover = this.add.image(78, 70.5, "interface", "interface_newspaper_icon0001.png");

		// interfaceMailNotHovered
		const interfaceMailNotHovered = this.add.image(176, 70, "interface", "interface_mail_icon0001.png");

		// interfaceModeratorNotHovered
		const interfaceModeratorNotHovered = this.add.image(1426, 80, "interface", "interface_moderator_icon.png");

		// interfaceEpfPhone
		const interfaceEpfPhone = this.add.image(50, 699, "epfphone", "epfphone/icon");
		interfaceEpfPhone.setOrigin(0, 0);
		interfaceEpfPhone.visible = false;

		// interfaceMapOpened
		const interfaceMapOpened = this.add.image(96, 880, "interface", "interface_map0002.png");
		interfaceMapOpened.visible = false;

		// interfaceNewspaperHovered
		const interfaceNewspaperHovered = this.add.image(78, 70.5, "interface", "interface_newspaper_icon0002.png");
		interfaceNewspaperHovered.visible = false;

		// interfaceMailHovered
		const interfaceMailHovered = this.add.image(176, 56.5, "interface", "interface_mail_icon0002.png");
		interfaceMailHovered.visible = false;

		// interfaceNewspaperNew
		const interfaceNewspaperNew = this.add.image(55, 69, "interface", "interface_newspaper_new.png");
		interfaceNewspaperNew.setOrigin(0, 0);
		interfaceNewspaperNew.visible = false;

		// interfaceMailBadge
		const interfaceMailBadge = this.add.image(175, 21, "newmail", "newmail/badge_1");
		interfaceMailBadge.setOrigin(0, 0);
		interfaceMailBadge.visible = false;

		// interfaceMailCount
		const interfaceMailCount = this.add.text(207.5, 23, "", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#ffffff", align: "center" });
		interfaceMailCount.setOrigin(0.5, 0);
		interfaceMailCount.visible = false;

		// interfaceModeratorHovered
		const interfaceModeratorHovered = this.add.image(1426, 80, "interface", "interface_moderator_icon_hover.png");
		interfaceModeratorHovered.visible = false;

		// interfaceCrosshair
		const interfaceCrosshair = this.add.image(760, 480, "crosshair", "crosshair/crosshair");
		interfaceCrosshair.visible = false;
		this.crosshair = interfaceCrosshair;
		this.newspaperNew = interfaceNewspaperNew;
		this.mailIcons = [interfaceMailNotHovered, interfaceMailHovered];
		this.mailBadge = { badge: interfaceMailBadge, text: interfaceMailCount };

		// stampEarned
		const stampEarned = this.add.container(772.8, -154.4);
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
		const stampEarnedTitle = this.add.text(214.6, 196.8, "Stamp Earned!", stampEarnedStyle);
		stampEarnedTitle.setOrigin(0, 0.5);
		stampEarnedPanel.add(stampEarnedTitle);

		// stampEarnedText
		const stampEarnedText = this.add.text(212.6, 240.9, "", stampEarnedStyle);
		stampEarnedText.setOrigin(0, 0.5);
		stampEarnedPanel.add(stampEarnedText);

		this.stampEarned = { root: stampEarned, panel: stampEarnedPanel, icon: stampEarnedIcon, text: stampEarnedText };

        // Dom elements start here
		this.chatInput = this.add.dom(521, 903, 'input', {
			position: 'absolute',
			width: '479px',
			height: '38px',
			background: 'transparent',
			border: 'none',
			outline: 'none',
			color: '#FFFFFF',
			fontFamily: 'cpBurbankSmall',
			fontSize: '24px',
			textAlign: 'left',
			caretColor: '#FFFFFF',
			padding: '0 0 0 4px',
			margin: '0',
			lineHeight: '38px',
			pointerEvents: 'auto'
		});

		this.chatInput.setOrigin(0, 0);
		this.chatInput.setDepth(9999);

		this.chatInput.node.autocomplete = "off";
		this.chatInput.node.spellcheck = false;
		this.chatInput.node.maxLength = 48;
		this.chatInput.node.value = "";

		this.chatInput.node.addEventListener('mousedown', () => {
			this.chatInput.node.focus();
		});

		this.chatInput.node.addEventListener('keydown', (event) => {
			if(event.key !== "Enter") {
				return;
			}

			sendChatMessage(this.chatInput);
		});

		this.blurChatInput = (event) => {
			if(event.target === this.chatInput.node) {
				return;
			}

			this.chatInput.node.blur();
		};
		document.addEventListener("pointerdown", this.blurChatInput);

		checkSafeChat([this.chatInput, interfaceBottomBarChatInput, interfaceBottomBarChatSendButton, interfaceBottomBarChatSendIcon]);
		this.sys.game.domContainer.style.display = 'block';
		// Dom elements end here

        // Setting all interactives sprites starts here
		interfaceMainInterfaceBarPng.setInteractive({ useHandCursor: false });
		interfaceBottomBarChatInput.setInteractive({ useHandCursor: false });
        interfaceMapClosed.setInteractive({ useHandCursor: true });
		interfaceBottomBarPuffleButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarEmojiButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarDanceButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarSnowballButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarChatButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarSettingsButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarIglooButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarFriendsButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarPlayerButton.setInteractive({ useHandCursor: true });
		interfaceBottomBarChatSendButton.setInteractive({ useHandCursor: true });
		interfaceNewspaperNotHover.setInteractive({ useHandCursor: true });
		interfaceMailNotHovered.setInteractive({ useHandCursor: true });
		interfaceModeratorNotHovered.setInteractive({ useHandCursor: true });
		interfaceEpfPhone.setInteractive({ pixelPerfect: true, useHandCursor: true });
		interfaceCrosshair.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.waitingForEmojiKey = false;
        this.input.keyboard.on("keydown", (event) => {
            handleEmojiShortcut(this, event);
        });

        addHint(this, interfaceBottomBarPuffleButton, "w.app.hud.tooltip.puffletricks", 246.5, 866.5);
        addHint(this, interfaceBottomBarEmojiButton, "emote_hint", 306.5, 866.5);
        addHint(this, interfaceBottomBarDanceButton, "action_hint", 366.5, 866.5);
        addHint(this, interfaceBottomBarSnowballButton, "throw_hint", 426.5, 866.5);
        addHint(this, interfaceBottomBarChatButton, "safe_hint", 486.5, 866.5);
        addHint(this, interfaceBottomBarChatSendButton, "send_hint", 1026.5, 866.5);
        addHint(this, interfaceBottomBarPlayerButton, "player_hint", 1086.5, 866.5);
        addHint(this, interfaceBottomBarFriendsButton, "friend_hint", 1146.5, 866.5);
        addHint(this, interfaceBottomBarIglooButton, "home_hint", 1206.5, 866.5);
        addHint(this, interfaceBottomBarSettingsButton, "help_hint", 1266.5, 866.5);

		interfaceBottomBarChatInput.on("pointerdown", () => {
			this.chatInput.node.focus();
		});

        interfaceMapClosed.on("pointerover", () => {
			interfaceMapClosed.alpha = 0.001;
			interfaceMapOpened.visible = true;
		});

		interfaceMapClosed.on("pointerout", () => {
			interfaceMapClosed.alpha = 1;
			interfaceMapOpened.visible = false;
		});

		interfaceMapClosed.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_MAP);
			this.sceneManager.sendToTop(SCENE_MAP);
		});

		interfaceBottomBarPuffleButton.on("pointerover", () => {
			interfaceBottomBarPuffleButton.alpha = 0.001;
			interfaceBottomBarPuffleButtonHovered.visible = true;
		});

		interfaceBottomBarPuffleButton.on("pointerout", () => {
			interfaceBottomBarPuffleButton.alpha = 1;
			interfaceBottomBarPuffleButtonHovered.visible = false;
		});

		interfaceBottomBarPuffleButton.on("pointerup", () => {
			openTricksHud(this);
		});

		interfaceBottomBarEmojiButton.on("pointerover", () => {
			interfaceBottomBarEmojiButton.alpha = 0.001;
			interfaceBottomBarEmojiIconHovered.visible = true;
		});

		interfaceBottomBarEmojiButton.on("pointerout", () => {
			interfaceBottomBarEmojiButton.alpha = 1;
			interfaceBottomBarEmojiIconHovered.visible = false;
		});

		interfaceBottomBarEmojiButton.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_EMOJIS);
		});

		interfaceBottomBarDanceButton.on("pointerover", () => {
			interfaceBottomBarDanceButton.alpha = 0.001;
			interfaceBottomBarDanceButtonHovered.visible = true;
		});

		interfaceBottomBarDanceButton.on("pointerout", () => {
			interfaceBottomBarDanceButton.alpha = 1;
			interfaceBottomBarDanceButtonHovered.visible = false;
		});

		interfaceBottomBarDanceButton.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_DANCE);
		});

		interfaceBottomBarSnowballButton.on("pointerover", () => {
			interfaceBottomBarSnowballButton.alpha = 0.001;
			interfaceBottomBarSnowballButtonHovered.visible = true;
		});

		interfaceBottomBarSnowballButton.on("pointerout", () => {
			interfaceBottomBarSnowballButton.alpha = 1;
			interfaceBottomBarSnowballButtonHovered.visible = false;
		});

		interfaceBottomBarSnowballButton.on("pointerdown", () => {
			toggleSnowballCrosshair(this);
		});

		interfaceBottomBarChatButton.on("pointerover", () => {
			interfaceBottomBarChatButton.alpha = 0.001;
			interfaceBottomBarChatButtonHovered.visible = true;
		});

		interfaceBottomBarChatButton.on("pointerout", () => {
			interfaceBottomBarChatButton.alpha = 1;
			interfaceBottomBarChatButtonHovered.visible = false;
		});

		interfaceBottomBarChatButton.on("pointerdown", () => {
			if(this.sceneManager.isActive(SCENE_INTERFACE_QUICK_CHAT)) {
				this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_QUICK_CHAT);
		});

		interfaceBottomBarChatSendButton.on("pointerover", () => {
			interfaceBottomBarChatSendButton.alpha = 0.001;
			interfaceBottomBarChatSendButtonHovered.visible = true;
		});

		interfaceBottomBarChatSendButton.on("pointerout", () => {
			interfaceBottomBarChatSendButton.alpha = 1;
			interfaceBottomBarChatSendButtonHovered.visible = false;
		});

		interfaceBottomBarChatSendButton.on("pointerdown", () => {
			sendChatMessage(this.chatInput);
		});

		interfaceBottomBarPlayerButton.on("pointerover", () => {
			interfaceBottomBarPlayerButton.alpha = 0.001;
			interfaceBottomBarPlayerButtonHovered.visible = true;
		});

		interfaceBottomBarPlayerButton.on("pointerout", () => {
			interfaceBottomBarPlayerButton.alpha = 1;
			interfaceBottomBarPlayerButtonHovered.visible = false;
		});

		interfaceBottomBarPlayerButton.on("pointerdown", () => {
			toggleMyPlayerCard(ClientPenguin.getClient().getUsername());
		});

		interfaceBottomBarFriendsButton.on("pointerover", () => {
			interfaceBottomBarFriendsButton.alpha = 0.001;
			interfaceBottomBarFriendsButtonHovered.visible = true;
		});

		interfaceBottomBarFriendsButton.on("pointerout", () => {
			interfaceBottomBarFriendsButton.alpha = 1;
			interfaceBottomBarFriendsButtonHovered.visible = false;
		});

		interfaceBottomBarFriendsButton.on("pointerup", () => {
			toggleFriends();
		});

		interfaceBottomBarIglooButton.on("pointerover", () => {
			interfaceBottomBarIglooButton.alpha = 0.001;
			interfaceBottomBarIglooButtonHovered.visible = true;
		});

		interfaceBottomBarIglooButton.on("pointerout", () => {
			interfaceBottomBarIglooButton.alpha = 1;
			interfaceBottomBarIglooButtonHovered.visible = false;
		});

		interfaceBottomBarIglooButton.on("pointerup", () => {
			onJoinRoomTrigger(getIglooRoom(ClientPenguin.getClient().getUsername()));
		});

		interfaceBottomBarSettingsButton.on("pointerover", () => {
			interfaceBottomBarSettingsButton.alpha = 0.001;
			interfaceBottomBarSettingsButtonHovered.visible = true;
		});

		interfaceBottomBarSettingsButton.on("pointerout", () => {
			interfaceBottomBarSettingsButton.alpha = 1;
			interfaceBottomBarSettingsButtonHovered.visible = false;
		});

		interfaceBottomBarSettingsButton.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_SETTINGS);
		});

		interfaceNewspaperNotHover.on("pointerover", () => {
			interfaceNewspaperNotHover.alpha = 0.001;
			interfaceNewspaperHovered.visible = true;
		});

		interfaceNewspaperNotHover.on("pointerout", () => {
			interfaceNewspaperNotHover.alpha = 1;
			interfaceNewspaperHovered.visible = false;
		});

		interfaceNewspaperNotHover.on("pointerdown", () => {
			if(interfaceNewspaperNew.visible) {
				interfaceNewspaperNew.visible = false;
				sendReadNewspaperPacket();
			}

			this.sceneManager.launch(SCENE_INTERFACE_NEWSPAPER);
		});

		interfaceMailNotHovered.on("pointerover", () => {
			interfaceMailNotHovered.alpha = 0.001;
			interfaceMailHovered.visible = true;
		});

		interfaceMailNotHovered.on("pointerout", () => {
			interfaceMailNotHovered.alpha = 1;
			interfaceMailHovered.visible = false;
		});

		interfaceMailNotHovered.on("pointerup", () => {
			showScene(SCENE_INTERFACE_MAIL);
		});

		interfaceModeratorNotHovered.on("pointerover", () => {
			interfaceModeratorNotHovered.alpha = 0.001;
			interfaceModeratorHovered.visible = true;
		});

		interfaceModeratorNotHovered.on("pointerout", () => {
			interfaceModeratorNotHovered.alpha = 1;
			interfaceModeratorHovered.visible = false;
			this.moderatorPressed = false;
		});

		interfaceModeratorNotHovered.on("pointerdown", () => {
			this.moderatorPressed = true;
		});

		interfaceModeratorNotHovered.on("pointerup", () => {
			if(!this.moderatorPressed) {
				return;
			}

			this.moderatorPressed = false;
			if(getHasSafetyQuizReward()) {
				this.sceneManager.launch(SCENE_INTERFACE_MODERATOR);
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_SAFETY_QUIZ);
		});
		
		addButtonStates(interfaceEpfPhone, "epfphone/icon");
		interfaceEpfPhone.on("pointerover", () => {
			interfaceEpfPhone.setPosition(41, 690);
		});

		interfaceEpfPhone.on("pointerout", () => {
			interfaceEpfPhone.setPosition(50, 699);
		});

		interfaceEpfPhone.on("pointerdown", () => {
			interfaceEpfPhone.setFrame("epfphone/icon");
			interfaceEpfPhone.setPosition(50, 699);
			openEpfPhone(this);
		});

		interfaceCrosshair.on("pointerdown", () => {
			throwSnowballAtCrosshair(this);
		});

		this.input.on("pointermove", (pointer) => {
			if(!interfaceCrosshair.visible) {
				return;
			}

			moveSnowballCrosshair(this, pointer.worldX, pointer.worldY);
		});
        // All interactive events ends here

		this.interface_epfPhone = interfaceEpfPhone;
		refreshEpfPhoneIcon();
		createTricksHud(this, interfaceBottomBarPuffleIcon);
		sendGetNewspaperPacket();

		this.sceneManager.sendToTop(SCENE_INTERFACE);
		this.sceneManager.launch(SCENE_INTERFACE_CHAT_LOG);
		playNextStamp(this);
		showNewMail(this, getUnreadMail(), false);
		this.sceneManager.launch(SCENE_INTERFACE_FRIENDS);
        this.events.once("shutdown", this.shutdown, this);
    }

    shutdown() {
        destroyTricksHud(this);
        this.sceneManager.stop(SCENE_INTERFACE_CHAT_LOG);
        this.sceneManager.stop(SCENE_INTERFACE_FRIENDS);
        document.removeEventListener("pointerdown", this.blurChatInput);
        this.chatInput.destroy();
    }
}