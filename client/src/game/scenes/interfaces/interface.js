import { sendChatPacket } from "../../../network/packets/world/chat";
import { ASSET_TYPES } from "../../assets/assetTypes";
import { ClientPenguin } from "../../penguin/clientPenguin";
import { BaseScene } from "../baseScene";
import { SCENE_INTERFACE, SCENE_INTERFACE_DANCE, SCENE_INTERFACE_EMOJIS, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_QUICK_CHAT, SCENE_MAP } from "../sceneNames";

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
    }

    createContent() {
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

        // Dom elements start here
		const topLeft = interface_bottom_bar_chat_input.getTopLeft();
		const paddingLeft = 60;
		const paddingRight = 40;
		const inputX = topLeft.x + paddingLeft;
		const inputY = interface_bottom_bar_chat_input.y - 27;  
		const inputWidth = interface_bottom_bar_chat_input.displayWidth - paddingLeft - paddingRight;

		this.chatInput = this.add.dom(inputX, inputY, 'input', {
			position: 'absolute',
			width: `${inputWidth}px`,
			height: '50px',
			background: 'transparent',
			border: 'none',
			outline: 'none',
			color: '#FFFFFF',
			fontFamily: '"Arial Rounded MT Bold", Nunito, "Varela Round", sans-serif',
			fontSize: '23px',
			fontWeight: '700',
			textAlign: 'left',
			caretColor: '#FFFFFF',
			padding: '0',
			margin: '0',
			lineHeight: '30px',
			pointerEvents: 'auto'
		});

		this.chatInput.setOrigin(0, 0.5);
		this.chatInput.setPosition(inputX, inputY);
		this.chatInput.setDepth(9999);

		this.chatInput.node.autocomplete = "off";
		this.chatInput.node.spellcheck = false;
		this.chatInput.node.value = "";

		this.chatInput.node.addEventListener('mousedown', () => {
			this.chatInput.node.focus();
		});

		this.sys.game.domContainer.style.display = 'block';
		// Dom elements end here

        // Setting all interactives sprites starts here
		interface_main_interface_bar_png.setInteractive({ useHandCursor: false });
		interface_bottom_bar_chat_input.setInteractive({ useHandCursor: false });
        interface_map_closed.setInteractive({ useHandCursor: true });
		interface_map_opened.setInteractive({ useHandCursor: true });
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
		interface_bottom_bar_puffle_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_emoji_icon_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_dance_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_snowball_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_chat_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_player_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_friends_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_igloo_button_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_settings_button_hovered.setInteractive({ useHandCursor: true });
		interface_newspaper_not_hover.setInteractive({ useHandCursor: true });
		interface_mail_not_hovered.setInteractive({ useHandCursor: true });
		interface_moderator_not_hovered.setInteractive({ useHandCursor: true });
		interface_newspaper_hovered.setInteractive({ useHandCursor: true });
		interface_mail_hovered.setInteractive({ useHandCursor: true });
		interface_moderator_hovered.setInteractive({ useHandCursor: true });
		interface_bottom_bar_chat_send_button_hovered.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        interface_map_closed.on("pointerover", () => {
			interface_map_closed.visible = false;
			interface_map_opened.visible = true;
		});

		interface_map_opened.on("pointerout", () => {
			interface_map_closed.visible = true;
			interface_map_opened.visible = false;
		});

		interface_map_opened.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_MAP);
			this.sceneManager.sendToTop(SCENE_MAP);
		});

		interface_bottom_bar_puffle_button.on("pointerover", () => {
			interface_bottom_bar_puffle_button.visible = false;
			interface_bottom_bar_puffle_button_hovered.visible = true;
		});

		interface_bottom_bar_puffle_button_hovered.on("pointerout", () => {
			interface_bottom_bar_puffle_button.visible = true;
			interface_bottom_bar_puffle_button_hovered.visible = false;
		});

		interface_bottom_bar_puffle_button_hovered.on("pointerdown", () => {
		});

		interface_bottom_bar_emoji_button.on("pointerover", () => {
			interface_bottom_bar_emoji_button.visible = false;
			interface_bottom_bar_emoji_icon_hovered.visible = true;
		});

		interface_bottom_bar_emoji_icon_hovered.on("pointerout", () => {
			interface_bottom_bar_emoji_button.visible = true;
			interface_bottom_bar_emoji_icon_hovered.visible = false;
		});

		interface_bottom_bar_emoji_icon_hovered.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_EMOJIS);
		});

		interface_bottom_bar_dance_button.on("pointerover", () => {
			interface_bottom_bar_dance_button.visible = false;
			interface_bottom_bar_dance_button_hovered.visible = true;
		});

		interface_bottom_bar_dance_button_hovered.on("pointerout", () => {
			interface_bottom_bar_dance_button.visible = true;
			interface_bottom_bar_dance_button_hovered.visible = false;
		});

		interface_bottom_bar_dance_button_hovered.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_DANCE);
		});

		interface_bottom_bar_snowball_button.on("pointerover", () => {
			interface_bottom_bar_snowball_button.visible = false;
			interface_bottom_bar_snowball_button_hovered.visible = true;
		});

		interface_bottom_bar_snowball_button_hovered.on("pointerout", () => {
			interface_bottom_bar_snowball_button.visible = true;
			interface_bottom_bar_snowball_button_hovered.visible = false;
		});

		interface_bottom_bar_snowball_button_hovered.on("pointerdown", () => {
		});

		interface_bottom_bar_chat_button.on("pointerover", () => {
			interface_bottom_bar_chat_button.visible = false;
			interface_bottom_bar_chat_button_hovered.visible = true;
		});

		interface_bottom_bar_chat_button_hovered.on("pointerout", () => {
			interface_bottom_bar_chat_button.visible = true;
			interface_bottom_bar_chat_button_hovered.visible = false;
		});

		interface_bottom_bar_chat_button_hovered.on("pointerdown", () => {
			if(this.sceneManager.isActive(SCENE_INTERFACE_QUICK_CHAT)) {
				this.sceneManager.stop(SCENE_INTERFACE_QUICK_CHAT);
				return;
			}

			this.sceneManager.launch(SCENE_INTERFACE_QUICK_CHAT);
		});

		interface_bottom_bar_chat_send_button.on("pointerover", () => {
			interface_bottom_bar_chat_send_button.visible = false;
			interface_bottom_bar_chat_send_button_hovered.visible = true;
		});

		interface_bottom_bar_chat_send_button_hovered.on("pointerout", () => {
			interface_bottom_bar_chat_send_button.visible = true;
			interface_bottom_bar_chat_send_button_hovered.visible = false;
		});

		interface_bottom_bar_chat_send_button_hovered.on("pointerdown", () => {
			const client = ClientPenguin.getClient();
			client.sendChat(this.chatInput.node.value)
			sendChatPacket(this.chatInput.node.value);
		});

		interface_bottom_bar_player_button.on("pointerover", () => {
			interface_bottom_bar_player_button.visible = false;
			interface_bottom_bar_player_button_hovered.visible = true;
		});

		interface_bottom_bar_player_button_hovered.on("pointerout", () => {
			interface_bottom_bar_player_button.visible = true;
			interface_bottom_bar_player_button_hovered.visible = false;
		});

		interface_bottom_bar_player_button_hovered.on("pointerdown", () => {
		});

		interface_bottom_bar_friends_button.on("pointerover", () => {
			interface_bottom_bar_friends_button.visible = false;
			interface_bottom_bar_friends_button_hovered.visible = true;
		});

		interface_bottom_bar_friends_button_hovered.on("pointerout", () => {
			interface_bottom_bar_friends_button.visible = true;
			interface_bottom_bar_friends_button_hovered.visible = false;
		});

		interface_bottom_bar_friends_button_hovered.on("pointerdown", () => {
		});

		interface_bottom_bar_igloo_button.on("pointerover", () => {
			interface_bottom_bar_igloo_button.visible = false;
			interface_bottom_bar_igloo_button_hovered.visible = true;
		});

		interface_bottom_bar_igloo_button_hovered.on("pointerout", () => {
			interface_bottom_bar_igloo_button.visible = true;
			interface_bottom_bar_igloo_button_hovered.visible = false;
		});

		interface_bottom_bar_igloo_button_hovered.on("pointerdown", () => {
		});

		interface_bottom_bar_settings_button.on("pointerover", () => {
			interface_bottom_bar_settings_button.visible = false;
			interface_bottom_bar_settings_button_hovered.visible = true;
		});

		interface_bottom_bar_settings_button_hovered.on("pointerout", () => {
			interface_bottom_bar_settings_button.visible = true;
			interface_bottom_bar_settings_button_hovered.visible = false;
		});

		interface_bottom_bar_settings_button_hovered.on("pointerdown", () => {
		});

		interface_newspaper_not_hover.on("pointerover", () => {
			interface_newspaper_not_hover.visible = false;
			interface_newspaper_hovered.visible = true;
		});

		interface_newspaper_hovered.on("pointerout", () => {
			interface_newspaper_not_hover.visible = true;
			interface_newspaper_hovered.visible = false;
		});

		interface_newspaper_hovered.on("pointerdown", () => {
		});

		interface_mail_not_hovered.on("pointerover", () => {
			interface_mail_not_hovered.visible = false;
			interface_mail_hovered.visible = true;
		});

		interface_mail_hovered.on("pointerout", () => {
			interface_mail_not_hovered.visible = true;
			interface_mail_hovered.visible = false;
		});

		interface_mail_hovered.on("pointerdown", () => {
		});

		interface_moderator_not_hovered.on("pointerover", () => {
			interface_moderator_not_hovered.visible = false;
			interface_moderator_hovered.visible = true;
		});

		interface_moderator_hovered.on("pointerout", () => {
			interface_moderator_not_hovered.visible = true;
			interface_moderator_hovered.visible = false;
		});

		interface_moderator_hovered.on("pointerdown", () => {
			this.sceneManager.launch(SCENE_INTERFACE_MODERATOR);
		});
        // All interactive events ends here

		this.sceneManager.sendToTop(SCENE_INTERFACE);
        this.events.once("shutdown", this.shutdown, this);
    }

    shutdown() {
        this.chatInput.destroy();
    }
}