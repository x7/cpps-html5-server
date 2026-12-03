import { ASSET_TYPES } from "../../assets/assetTypes";
import { addHint } from "../hintHelper";
import { BaseScene } from "../baseScene";
import { createChatLogLines, dragChatLog, moveSnowballCrosshair, releaseChatLog, sendChatMessage, throwSnowballAtCrosshair, toggleSnowballCrosshair } from "./interfaceHelper";
import { toggleMyPlayerCard } from "./playercard/playerCardHelper";
import { ClientPenguin } from "../../penguin/clientPenguin";
import { getHasSafetyQuizReward } from "./safetyquiz/safetyquizHelper";
import { SCENE_INTERFACE, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_QUICK_CHAT, SCENE_INTERFACE_SAFETY_QUIZ, SCENE_INTERFACE_SETTINGS, SCENE_MAP } from "../sceneNames";
import { showFeatureNotAdded } from "../error/errorHelper";

// TODO: Fix chat input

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
            type: ASSET_TYPES.PACK,
            name: "interface",
            paths: ["assets/interfaces/ui/interface-pack.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "crosshair",
            paths: ["assets/interfaces/crosshair/crosshair-pack.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "chatlog",
            paths: ["assets/interfaces/chatlog/chatlog-pack.json"]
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
    }

    createContent() {
		this.chatLogMessages = [];
		this.chatLogOpen = false;
		this.chatLogDragged = false;

		// interface_chat_log
		const interface_chat_log = this.add.container(760, 12);

		// interface_chat_log_panel
		const interface_chat_log_panel = this.add.image(0, 0, "chatlog", "chatlog/panel");
		interface_chat_log_panel.setOrigin(412 / 824, 880 / 876);
		interface_chat_log_panel.visible = false;
		interface_chat_log.add(interface_chat_log_panel);

		// interface_chat_log_tab_image
		const interface_chat_log_tab_image = this.add.image(0, 0, "chatlog", "chatlog/tabclosed");
		interface_chat_log_tab_image.setOrigin(112 / 224, 16 / 46);
		interface_chat_log.add(interface_chat_log_tab_image);

		// interface_chat_log_tab
		const interface_chat_log_tab = this.add.zone(0, 13, 204, 34);
		interface_chat_log.add(interface_chat_log_tab);

		this.chatLog = interface_chat_log;
		this.chatLogPanel = interface_chat_log_panel;
		this.chatLogTab = interface_chat_log_tab_image;
		createChatLogLines(this);

		// interface_main_interface_bar_png
		const interface_main_interface_bar_png = this.add.image(760, 915, "interface", "interface_main_interface_bar.png");

		// interface_bottom_bar_emoji_button
		const interface_bottom_bar_emoji_button = this.add.image(306.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_dance_button
		const interface_bottom_bar_dance_button = this.add.image(366.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_snowball_button
		const interface_bottom_bar_snowball_button = this.add.image(426.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_chat_input
		const interface_bottom_bar_chat_input = this.add.image(749, 922.5, "interface", "interface_chat00010001.png");

		// interface_bottom_bar_chat_button
		const interface_bottom_bar_chat_button = this.add.image(486.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_settings_button
		const interface_bottom_bar_settings_button = this.add.image(1266.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_igloo_button
		const interface_bottom_bar_igloo_button = this.add.image(1206.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_friends_button
		const interface_bottom_bar_friends_button = this.add.image(1146.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_player_button
		const interface_bottom_bar_player_button = this.add.image(1086.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_chat_send_button
		const interface_bottom_bar_chat_send_button = this.add.image(1026.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_puffle_button
		const interface_bottom_bar_puffle_button = this.add.image(246.5, 922.5, "interface", "interface_main_interface_button0001.png");

		// interface_bottom_bar_puffle_button_hovered
		const interface_bottom_bar_puffle_button_hovered = this.add.image(246.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_puffle_button_hovered.visible = false;

		// interface_bottom_bar_emoji_icon_hovered
		const interface_bottom_bar_emoji_icon_hovered = this.add.image(306.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_emoji_icon_hovered.visible = false;

		// interface_bottom_bar_dance_button_hovered
		const interface_bottom_bar_dance_button_hovered = this.add.image(366.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_dance_button_hovered.visible = false;

		// interface_bottom_bar_snowball_button_hovered
		const interface_bottom_bar_snowball_button_hovered = this.add.image(426.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_snowball_button_hovered.visible = false;

		// interface_bottom_bar_chat_send_button_hovered
		const interface_bottom_bar_chat_send_button_hovered = this.add.image(1026.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_chat_send_button_hovered.visible = false;

		// interface_bottom_bar_chat_button_hovered
		const interface_bottom_bar_chat_button_hovered = this.add.image(486.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_chat_button_hovered.visible = false;

		// interface_bottom_bar_player_button_hovered
		const interface_bottom_bar_player_button_hovered = this.add.image(1086.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_player_button_hovered.visible = false;

		// interface_bottom_bar_friends_button_hovered
		const interface_bottom_bar_friends_button_hovered = this.add.image(1146.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_friends_button_hovered.visible = false;

		// interface_bottom_bar_igloo_button_hovered
		const interface_bottom_bar_igloo_button_hovered = this.add.image(1206.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_igloo_button_hovered.visible = false;

		// interface_bottom_bar_settings_button_hovered
		const interface_bottom_bar_settings_button_hovered = this.add.image(1266.5, 922.5, "interface", "interface_main_interface_button0002.png");
		interface_bottom_bar_settings_button_hovered.visible = false;

		// interface_bottom_bar_chat_send_icon
		const interface_bottom_bar_chat_send_icon = this.add.image(1028.5, 921.5, "interface", "interface_send_chat_icon0001.png");

		// interface_bottom_bar_chat_icon
		const interface_bottom_bar_chat_icon = this.add.image(486.5, 922.5, "interface", "interface_chat_bubble_icon0001.png");

		// interface_bottom_bar_snowball_icon
		const interface_bottom_bar_snowball_icon = this.add.image(426, 920.5, "interface", "inteface_snowball_icon.png");

		// interface_bottom_bar_dance_icon
		const interface_bottom_bar_dance_icon = this.add.image(367, 919, "interface", "interface_dance_icon.png");

		// interface_bottom_bar_puffle_icon
		const interface_bottom_bar_puffle_icon = this.add.image(245.5, 920.5, "interface", "interface_blue_puffle_icon.png");

		// interface_bottom_bar_emoji_icon
		const interface_bottom_bar_emoji_icon = this.add.image(306, 921, "interface", "interface_emojis_icon.png");

		// interface_bottom_bar_igloo_icon
		const interface_bottom_bar_igloo_icon = this.add.image(1207, 921.5, "interface", "interface_igloo_icon.png");

		// interface_bottom_bar_settings_icon
		const interface_bottom_bar_settings_icon = this.add.image(1266, 920, "interface", "interface_settings_icono.png");

		// interface_bottom_bar_friends_icon
		const interface_bottom_bar_friends_icon = this.add.image(1146, 922, "interface", "interface_friends_icon.png");

		// interface_bottom_bar_player_icon
		const interface_bottom_bar_player_icon = this.add.image(1085.5, 920.5, "interface", "interface_player_icon.png");

		// interface_map_closed
		const interface_map_closed = this.add.image(96, 880, "interface", "interface_map0001.png");

		// interface_newspaper_not_hover
		const interface_newspaper_not_hover = this.add.image(78, 70.5, "interface", "interface_newspaper_icon0001.png");

		// interface_mail_not_hovered
		const interface_mail_not_hovered = this.add.image(176, 70, "interface", "interface_mail_icon0001.png");

		// interface_moderator_not_hovered
		const interface_moderator_not_hovered = this.add.image(1426, 80, "interface", "interface_moderator_icon.png");

		// interface_map_opened
		const interface_map_opened = this.add.image(96, 880, "interface", "interface_map0002.png");
		interface_map_opened.visible = false;

		// interface_newspaper_hovered
		const interface_newspaper_hovered = this.add.image(78, 70.5, "interface", "interface_newspaper_icon0002.png");
		interface_newspaper_hovered.visible = false;

		// interface_mail_hovered
		const interface_mail_hovered = this.add.image(176, 56.5, "interface", "interface_mail_icon0002.png");
		interface_mail_hovered.visible = false;

		// interface_moderator_hovered
		const interface_moderator_hovered = this.add.image(1426, 80, "interface", "interface_moderator_icon_hover.png");
		interface_moderator_hovered.visible = false;

		// interface_crosshair
		const interface_crosshair = this.add.image(760, 480, "crosshair", "crosshair/crosshair");
		interface_crosshair.visible = false;
		this.crosshair = interface_crosshair;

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

		this.sys.game.domContainer.style.display = 'block';
		// Dom elements end here

        // Setting all interactives sprites starts here
        interface_chat_log_panel.setInteractive();
        interface_chat_log_tab.setInteractive({ draggable: true, useHandCursor: true });
		interface_main_interface_bar_png.setInteractive({ useHandCursor: false });
		interface_bottom_bar_chat_input.setInteractive({ useHandCursor: false });
        interface_map_closed.setInteractive({ useHandCursor: true });
		interface_bottom_bar_puffle_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_emoji_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_dance_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_snowball_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_chat_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_settings_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_igloo_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_friends_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_player_button.setInteractive({ useHandCursor: true });
		interface_bottom_bar_chat_send_button.setInteractive({ useHandCursor: true });
		interface_newspaper_not_hover.setInteractive({ useHandCursor: true });
		interface_mail_not_hovered.setInteractive({ useHandCursor: true });
		interface_moderator_not_hovered.setInteractive({ useHandCursor: true });
		interface_crosshair.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addHint(this, interface_bottom_bar_puffle_button, "w.app.hud.tooltip.puffletricks", 246.5, 866.5);
        addHint(this, interface_bottom_bar_emoji_button, "emote_hint", 306.5, 866.5);
        addHint(this, interface_bottom_bar_dance_button, "action_hint", 366.5, 866.5);
        addHint(this, interface_bottom_bar_snowball_button, "throw_hint", 426.5, 866.5);
        addHint(this, interface_bottom_bar_chat_button, "safe_hint", 486.5, 866.5);
        addHint(this, interface_bottom_bar_chat_send_button, "send_hint", 1026.5, 866.5);
        addHint(this, interface_bottom_bar_player_button, "player_hint", 1086.5, 866.5);
        addHint(this, interface_bottom_bar_friends_button, "friend_hint", 1146.5, 866.5);
        addHint(this, interface_bottom_bar_igloo_button, "home_hint", 1206.5, 866.5);
        addHint(this, interface_bottom_bar_settings_button, "help_hint", 1266.5, 866.5);

		interface_bottom_bar_chat_input.on("pointerdown", () => {
			this.chatInput.node.focus();
		});

        interface_chat_log_tab.on("drag", (pointer) => {
            dragChatLog(this, pointer.worldY - 13);
        });

        interface_chat_log_tab.on("pointerup", () => {
            releaseChatLog(this);
        });

        interface_map_closed.on("pointerover", () => {
			interface_map_closed.alpha = 0.001;
			interface_map_opened.visible = true;
		});

		interface_map_closed.on("pointerout", () => {
			interface_map_closed.alpha = 1;
			interface_map_opened.visible = false;
		});

		interface_map_closed.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_MAP);
			this.sceneManager.sendToTop(SCENE_MAP);
		});

		interface_bottom_bar_puffle_button.on("pointerover", () => {
			interface_bottom_bar_puffle_button.alpha = 0.001;
			interface_bottom_bar_puffle_button_hovered.visible = true;
		});

		interface_bottom_bar_puffle_button.on("pointerout", () => {
			interface_bottom_bar_puffle_button.alpha = 1;
			interface_bottom_bar_puffle_button_hovered.visible = false;
		});

		interface_bottom_bar_puffle_button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interface_bottom_bar_emoji_button.on("pointerover", () => {
			interface_bottom_bar_emoji_button.alpha = 0.001;
			interface_bottom_bar_emoji_icon_hovered.visible = true;
		});

		interface_bottom_bar_emoji_button.on("pointerout", () => {
			interface_bottom_bar_emoji_button.alpha = 1;
			interface_bottom_bar_emoji_icon_hovered.visible = false;
		});

		interface_bottom_bar_emoji_button.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_EMOJIS);
		});

		interface_bottom_bar_dance_button.on("pointerover", () => {
			interface_bottom_bar_dance_button.alpha = 0.001;
			interface_bottom_bar_dance_button_hovered.visible = true;
		});

		interface_bottom_bar_dance_button.on("pointerout", () => {
			interface_bottom_bar_dance_button.alpha = 1;
			interface_bottom_bar_dance_button_hovered.visible = false;
		});

		interface_bottom_bar_dance_button.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_DANCE);
		});

		interface_bottom_bar_snowball_button.on("pointerover", () => {
			interface_bottom_bar_snowball_button.alpha = 0.001;
			interface_bottom_bar_snowball_button_hovered.visible = true;
		});

		interface_bottom_bar_snowball_button.on("pointerout", () => {
			interface_bottom_bar_snowball_button.alpha = 1;
			interface_bottom_bar_snowball_button_hovered.visible = false;
		});

		interface_bottom_bar_snowball_button.on("pointerdown", () => {
			toggleSnowballCrosshair(this);
		});

		interface_bottom_bar_chat_button.on("pointerover", () => {
			interface_bottom_bar_chat_button.alpha = 0.001;
			interface_bottom_bar_chat_button_hovered.visible = true;
		});

		interface_bottom_bar_chat_button.on("pointerout", () => {
			interface_bottom_bar_chat_button.alpha = 1;
			interface_bottom_bar_chat_button_hovered.visible = false;
		});

		interface_bottom_bar_chat_button.on("pointerdown", () => {
			if(this.sceneManager.isActive(SCENE_INTERFACE_QUICK_CHAT)) {
				this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_QUICK_CHAT);
		});

		interface_bottom_bar_chat_send_button.on("pointerover", () => {
			interface_bottom_bar_chat_send_button.alpha = 0.001;
			interface_bottom_bar_chat_send_button_hovered.visible = true;
		});

		interface_bottom_bar_chat_send_button.on("pointerout", () => {
			interface_bottom_bar_chat_send_button.alpha = 1;
			interface_bottom_bar_chat_send_button_hovered.visible = false;
		});

		interface_bottom_bar_chat_send_button.on("pointerdown", () => {
			sendChatMessage(this.chatInput);
		});

		interface_bottom_bar_player_button.on("pointerover", () => {
			interface_bottom_bar_player_button.alpha = 0.001;
			interface_bottom_bar_player_button_hovered.visible = true;
		});

		interface_bottom_bar_player_button.on("pointerout", () => {
			interface_bottom_bar_player_button.alpha = 1;
			interface_bottom_bar_player_button_hovered.visible = false;
		});

		interface_bottom_bar_player_button.on("pointerdown", () => {
			toggleMyPlayerCard(ClientPenguin.getClient().getUsername());
		});

		interface_bottom_bar_friends_button.on("pointerover", () => {
			interface_bottom_bar_friends_button.alpha = 0.001;
			interface_bottom_bar_friends_button_hovered.visible = true;
		});

		interface_bottom_bar_friends_button.on("pointerout", () => {
			interface_bottom_bar_friends_button.alpha = 1;
			interface_bottom_bar_friends_button_hovered.visible = false;
		});

		interface_bottom_bar_friends_button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interface_bottom_bar_igloo_button.on("pointerover", () => {
			interface_bottom_bar_igloo_button.alpha = 0.001;
			interface_bottom_bar_igloo_button_hovered.visible = true;
		});

		interface_bottom_bar_igloo_button.on("pointerout", () => {
			interface_bottom_bar_igloo_button.alpha = 1;
			interface_bottom_bar_igloo_button_hovered.visible = false;
		});

		interface_bottom_bar_igloo_button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interface_bottom_bar_settings_button.on("pointerover", () => {
			interface_bottom_bar_settings_button.alpha = 0.001;
			interface_bottom_bar_settings_button_hovered.visible = true;
		});

		interface_bottom_bar_settings_button.on("pointerout", () => {
			interface_bottom_bar_settings_button.alpha = 1;
			interface_bottom_bar_settings_button_hovered.visible = false;
		});

		interface_bottom_bar_settings_button.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_SETTINGS);
		});

		interface_newspaper_not_hover.on("pointerover", () => {
			interface_newspaper_not_hover.alpha = 0.001;
			interface_newspaper_hovered.visible = true;
		});

		interface_newspaper_not_hover.on("pointerout", () => {
			interface_newspaper_not_hover.alpha = 1;
			interface_newspaper_hovered.visible = false;
		});

		interface_newspaper_not_hover.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NEWSPAPER);
		});

		interface_mail_not_hovered.on("pointerover", () => {
			interface_mail_not_hovered.alpha = 0.001;
			interface_mail_hovered.visible = true;
		});

		interface_mail_not_hovered.on("pointerout", () => {
			interface_mail_not_hovered.alpha = 1;
			interface_mail_hovered.visible = false;
		});

		interface_mail_not_hovered.on("pointerup", () => {
			showFeatureNotAdded();
		});

		interface_moderator_not_hovered.on("pointerover", () => {
			interface_moderator_not_hovered.alpha = 0.001;
			interface_moderator_hovered.visible = true;
		});

		interface_moderator_not_hovered.on("pointerout", () => {
			interface_moderator_not_hovered.alpha = 1;
			interface_moderator_hovered.visible = false;
		});

		interface_moderator_not_hovered.on("pointerup", () => {
			if(getHasSafetyQuizReward()) {
				this.sceneManager.launch(SCENE_INTERFACE_MODERATOR);
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_SAFETY_QUIZ);
		});
		interface_crosshair.on("pointerdown", () => {
			this.crosshairPressed = true;
			interface_crosshair.setFrame("crosshair/crosshairDown");
		});

		interface_crosshair.on("pointerup", () => {
			throwSnowballAtCrosshair(this);
		});

		this.input.on("pointermove", (pointer) => {
			if(!interface_crosshair.visible) {
				return;
			}

			moveSnowballCrosshair(this, pointer.worldX, pointer.worldY);
		});
        // All interactive events ends here

		this.sceneManager.sendToTop(SCENE_INTERFACE);
        this.events.once("shutdown", this.shutdown, this);
    }

    shutdown() {
        document.removeEventListener("pointerdown", this.blurChatInput);
        this.chatInput.destroy();
    }
}