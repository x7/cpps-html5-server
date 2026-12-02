import { sendChatPacket } from "../../../../network/packets/world/chat";
import { EMOJI_ANGRY_FACE, EMOJI_BIRTHDAY_CAKE, EMOJI_COFFEE_CUP, EMOJI_FROWN_FACE, EMOJI_GAME_STICK, EMOJI_GREEN_CLOVER, EMOJI_HAPPY_FACE, EMOJI_LIGHTBULB, EMOJI_LONELY_FACE, EMOJI_PINK_ICECREAM, EMOJI_PIZZA, EMOJI_POPCORN, EMOJI_RED_HEART, EMOJI_SHOCKED_FACE, EMOJI_SMILE_FACE, EMOJI_STRAIGHT_FACE, EMOJI_TOUNGE_OUT_FACE, EMOJI_VOMIT_FACE, EMOJI_WINK_FACE, EMOJI_YELLOW_FLOWER } from "../../../gamedata/emojiConstants";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_INTERFACE_EMOJIS } from "../../sceneNames";

export class InterfaceEmojiScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_EMOJIS);
    }

    createContent() {
        // interface_emoji_box_png
		const interface_emoji_box_png = this.add.image(311, 617.5, "interface", "interface_emoji_box.png");

		// interface_emoji_red_heart_button
		const interface_emoji_red_heart_button = this.add.image(247.5, 809.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_lightbulb_button
		const interface_emoji_lightbulb_button = this.add.image(311.4, 809.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_yellow_flower_button
		const interface_emoji_yellow_flower_button = this.add.image(375.3, 809.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_sidewards_straight_face_button
		const interface_emoji_sidewards_straight_face_button = this.add.image(247.5, 745.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_birthday_cake_button
		const interface_emoji_birthday_cake_button = this.add.image(311.4, 745.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_green_leaf_button
		const interface_emoji_green_leaf_button = this.add.image(375.3, 745.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_angry_face_button
		const interface_emoji_angry_face_button = this.add.image(247.5, 681.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_lonely_face_button
		const interface_emoji_lonely_face_button = this.add.image(311.4, 681.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_pink_ice_cream_button
		const interface_emoji_pink_ice_cream_button = this.add.image(375.3, 681.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_wink_face_button
		const interface_emoji_wink_face_button = this.add.image(247.5, 617.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_vomit_face_button
		const interface_emoji_vomit_face_button = this.add.image(311.4, 617.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_pizza_button
		const interface_emoji_pizza_button = this.add.image(375.3, 617.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_shocked_face_button
		const interface_emoji_shocked_face_button = this.add.image(247.5, 553.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_tongue_face_button
		const interface_emoji_tongue_face_button = this.add.image(311.4, 553.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_popcorn_button
		const interface_emoji_popcorn_button = this.add.image(375.3, 553.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_straight_face_button
		const interface_emoji_straight_face_button = this.add.image(247.5, 489.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_sad_frown_face_button
		const interface_emoji_sad_frown_face_button = this.add.image(311.4, 489.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_gaming_button
		const interface_emoji_gaming_button = this.add.image(375.3, 489.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_happy_face_button
		const interface_emoji_happy_face_button = this.add.image(247.5, 425.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_smile_face_button
		const interface_emoji_smile_face_button = this.add.image(311.4, 425.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_coffee_cup_button
		const interface_emoji_coffee_cup_button = this.add.image(375.3, 425.5, "interface", "interface_emoji_button0001.png");

		// interface_emoji_happy_face_button_hover
		const interface_emoji_happy_face_button_hover = this.add.image(247.5, 425.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_happy_face_button_hover.visible = false;

		// interface_emoji_smile_face_button_hover
		const interface_emoji_smile_face_button_hover = this.add.image(311.4, 425.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_smile_face_button_hover.visible = false;

		// interface_emoji_coffee_cup_button_hover
		const interface_emoji_coffee_cup_button_hover = this.add.image(375.3, 425.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_coffee_cup_button_hover.visible = false;

		// interface_emoji_straight_face_button_hover
		const interface_emoji_straight_face_button_hover = this.add.image(247.5, 489.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_straight_face_button_hover.visible = false;

		// interface_emoji_sad_frown_face_button_hover
		const interface_emoji_sad_frown_face_button_hover = this.add.image(311.4, 489.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_sad_frown_face_button_hover.visible = false;

		// interface_emoji_gaming_button_hover
		const interface_emoji_gaming_button_hover = this.add.image(375.3, 489.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_gaming_button_hover.visible = false;

		// interface_emoji_shocked_face_button_hover
		const interface_emoji_shocked_face_button_hover = this.add.image(247.5, 553.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_shocked_face_button_hover.visible = false;

		// interface_emoji_tongue_face_button_hover
		const interface_emoji_tongue_face_button_hover = this.add.image(311.4, 553.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_tongue_face_button_hover.visible = false;

		// interface_emoji_popcorn_button_hover
		const interface_emoji_popcorn_button_hover = this.add.image(375.3, 553.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_popcorn_button_hover.visible = false;

		// interface_emoji_wink_face_button_hover
		const interface_emoji_wink_face_button_hover = this.add.image(247.5, 617.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_wink_face_button_hover.visible = false;

		// interface_emoji_vomit_face_button_hover
		const interface_emoji_vomit_face_button_hover = this.add.image(311.4, 617.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_vomit_face_button_hover.visible = false;

		// interface_emoji_pizza_button_hover
		const interface_emoji_pizza_button_hover = this.add.image(375.3, 617.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_pizza_button_hover.visible = false;

		// interface_emoji_angry_face_button_hover
		const interface_emoji_angry_face_button_hover = this.add.image(247.5, 681.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_angry_face_button_hover.visible = false;

		// interface_emoji_lonely_face_button_hover
		const interface_emoji_lonely_face_button_hover = this.add.image(311.4, 681.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_lonely_face_button_hover.visible = false;

		// interface_emoji_pink_ice_cream_button_hover
		const interface_emoji_pink_ice_cream_button_hover = this.add.image(375.3, 681.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_pink_ice_cream_button_hover.visible = false;

		// interface_emoji_sidewards_straight_face_button_hover
		const interface_emoji_sidewards_straight_face_button_hover = this.add.image(247.5, 745.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_sidewards_straight_face_button_hover.visible = false;

		// interface_emoji_birthday_cake_button_hover
		const interface_emoji_birthday_cake_button_hover = this.add.image(311.4, 745.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_birthday_cake_button_hover.visible = false;

		// interface_emoji_green_leaf_button_hover
		const interface_emoji_green_leaf_button_hover = this.add.image(375.3, 745.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_green_leaf_button_hover.visible = false;

		// interface_emoji_red_heart_button_hover
		const interface_emoji_red_heart_button_hover = this.add.image(247.5, 809.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_red_heart_button_hover.visible = false;

		// interface_emoji_lightbulb_button_hover
		const interface_emoji_lightbulb_button_hover = this.add.image(311.4, 809.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_lightbulb_button_hover.visible = false;

		// interface_emoji_yellow_flower_button_hover
		const interface_emoji_yellow_flower_button_hover = this.add.image(375.3, 809.5, "interface", "interface_emoji_button0002.png");
		interface_emoji_yellow_flower_button_hover.visible = false;

		// interface_emoji_happy_face_icon
		const interface_emoji_happy_face_icon = this.add.image(247, 426, "interface", "interface_emoji_happy_face0001.png");
		interface_emoji_happy_face_icon.scaleX = 0.84;
		interface_emoji_happy_face_icon.scaleY = 0.84;

		// interface_emoji_smile_face_icon
		const interface_emoji_smile_face_icon = this.add.image(311, 426, "interface", "interface_emoji_happy_face0002.png");
		interface_emoji_smile_face_icon.scaleX = 0.84;
		interface_emoji_smile_face_icon.scaleY = 0.84;

		// interface_emoji_coffee_cup_icon
		const interface_emoji_coffee_cup_icon = this.add.image(375, 425.6, "interface", "interface_emoji_happy_face0013.png");
		interface_emoji_coffee_cup_icon.scaleX = 0.7857;
		interface_emoji_coffee_cup_icon.scaleY = 0.78;

		// interface_emoji_straight_face_icon
		const interface_emoji_straight_face_icon = this.add.image(247, 490, "interface", "interface_emoji_happy_face0003.png");
		interface_emoji_straight_face_icon.scaleX = 0.84;
		interface_emoji_straight_face_icon.scaleY = 0.84;

		// interface_emoji_sad_frown_face_icon
		const interface_emoji_sad_frown_face_icon = this.add.image(311, 490, "interface", "interface_emoji_happy_face0004.png");
		interface_emoji_sad_frown_face_icon.scaleX = 0.84;
		interface_emoji_sad_frown_face_icon.scaleY = 0.84;

		// interface_emoji_gaming_icon
		const interface_emoji_gaming_icon = this.add.image(374.5, 489.3, "interface", "interface_emoji_happy_face0018.png");
		interface_emoji_gaming_icon.scaleX = 0.82;
		interface_emoji_gaming_icon.scaleY = 0.8364;

		// interface_emoji_shocked_face_icon
		const interface_emoji_shocked_face_icon = this.add.image(247, 554, "interface", "interface_emoji_happy_face0005.png");
		interface_emoji_shocked_face_icon.scaleX = 0.84;
		interface_emoji_shocked_face_icon.scaleY = 0.84;

		// interface_emoji_tongue_face_icon
		const interface_emoji_tongue_face_icon = this.add.image(311, 554, "interface", "interface_emoji_happy_face0006.png");
		interface_emoji_tongue_face_icon.scaleX = 0.84;
		interface_emoji_tongue_face_icon.scaleY = 0.84;

		// interface_emoji_popcorn_icon
		const interface_emoji_popcorn_icon = this.add.image(376.8, 554.6, "interface", "interface_emoji_happy_face0029.png");
		interface_emoji_popcorn_icon.scaleX = 0.6731;
		interface_emoji_popcorn_icon.scaleY = 0.6825;

		// interface_emoji_wink_face_icon
		const interface_emoji_wink_face_icon = this.add.image(247, 618, "interface", "interface_emoji_happy_face0007.png");
		interface_emoji_wink_face_icon.scaleX = 0.84;
		interface_emoji_wink_face_icon.scaleY = 0.84;

		// interface_emoji_vomit_face_icon
		const interface_emoji_vomit_face_icon = this.add.image(311, 618, "interface", "interface_emoji_happy_face0008.png");
		interface_emoji_vomit_face_icon.scaleX = 0.84;
		interface_emoji_vomit_face_icon.scaleY = 0.84;

		// interface_emoji_pizza_icon
		const interface_emoji_pizza_icon = this.add.image(374.8, 617, "interface", "interface_emoji_happy_face0024.png");
		interface_emoji_pizza_icon.scaleX = 0.8113;
		interface_emoji_pizza_icon.scaleY = 0.8333;

		// interface_emoji_angry_face_icon
		const interface_emoji_angry_face_icon = this.add.image(247, 682, "interface", "interface_emoji_happy_face0009.png");
		interface_emoji_angry_face_icon.scaleX = 0.84;
		interface_emoji_angry_face_icon.scaleY = 0.84;

		// interface_emoji_lonely_face_icon
		const interface_emoji_lonely_face_icon = this.add.image(311, 682, "interface", "interface_emoji_happy_face0010.png");
		interface_emoji_lonely_face_icon.scaleX = 0.84;
		interface_emoji_lonely_face_icon.scaleY = 0.84;

		// interface_emoji_pink_ice_cream_icon
		const interface_emoji_pink_ice_cream_icon = this.add.image(377.3, 682.4, "interface", "interface_emoji_happy_face0026.png");
		interface_emoji_pink_ice_cream_icon.scaleX = 0.8372;
		interface_emoji_pink_ice_cream_icon.scaleY = 0.7818;

		// interface_emoji_sidewards_straight_face_icon
		const interface_emoji_sidewards_straight_face_icon = this.add.image(247, 746, "interface", "interface_emoji_happy_face0011.png");
		interface_emoji_sidewards_straight_face_icon.scaleX = 0.84;
		interface_emoji_sidewards_straight_face_icon.scaleY = 0.84;

		// interface_emoji_birthday_cake_icon
		const interface_emoji_birthday_cake_icon = this.add.image(312.4, 744.7, "interface", "interface_emoji_happy_face0028.png");
		interface_emoji_birthday_cake_icon.scaleX = 0.8163;
		interface_emoji_birthday_cake_icon.scaleY = 0.8276;

		// interface_emoji_green_leaf_icon
		const interface_emoji_green_leaf_icon = this.add.image(375.5, 746, "interface", "interface_emoji_happy_face0017.png");
		interface_emoji_green_leaf_icon.scaleX = 0.8958;
		interface_emoji_green_leaf_icon.scaleY = 0.8814;

		// interface_emoji_red_heart_icon
		const interface_emoji_red_heart_icon = this.add.image(247.5, 809.5, "interface", "interface_emoji_happy_face0030.png");
		interface_emoji_red_heart_icon.scaleX = 0.7885;
		interface_emoji_red_heart_icon.scaleY = 0.75;

		// interface_emoji_lightbulb_icon
		const interface_emoji_lightbulb_icon = this.add.image(311, 809, "interface", "interface_emoji_happy_face0012.png");
		interface_emoji_lightbulb_icon.scaleX = 0.85;
		interface_emoji_lightbulb_icon.scaleY = 0.8704;

		// interface_emoji_yellow_flower_icon
		const interface_emoji_yellow_flower_icon = this.add.image(373.5, 813.5, "interface", "interface_emoji_happy_face0016.png");
		interface_emoji_yellow_flower_icon.scaleX = 0.9818;
		interface_emoji_yellow_flower_icon.scaleY = 1.0227;

        // Setting all interactives sprites starts here
        interface_emoji_happy_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_happy_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_smile_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_smile_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_coffee_cup_button.setInteractive({ useHandCursor: true });
        interface_emoji_coffee_cup_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_straight_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_straight_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_sad_frown_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_sad_frown_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_gaming_button.setInteractive({ useHandCursor: true });
        interface_emoji_gaming_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_shocked_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_shocked_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_tongue_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_tongue_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_popcorn_button.setInteractive({ useHandCursor: true });
        interface_emoji_popcorn_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_wink_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_wink_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_vomit_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_vomit_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_pizza_button.setInteractive({ useHandCursor: true });
        interface_emoji_pizza_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_angry_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_angry_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_lonely_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_lonely_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_pink_ice_cream_button.setInteractive({ useHandCursor: true });
        interface_emoji_pink_ice_cream_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_sidewards_straight_face_button.setInteractive({ useHandCursor: true });
        interface_emoji_sidewards_straight_face_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_birthday_cake_button.setInteractive({ useHandCursor: true });
        interface_emoji_birthday_cake_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_green_leaf_button.setInteractive({ useHandCursor: true });
        interface_emoji_green_leaf_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_red_heart_button.setInteractive({ useHandCursor: true });
        interface_emoji_red_heart_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_lightbulb_button.setInteractive({ useHandCursor: true });
        interface_emoji_lightbulb_button_hover.setInteractive({ useHandCursor: true });
        interface_emoji_yellow_flower_button.setInteractive({ useHandCursor: true });
        interface_emoji_yellow_flower_button_hover.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        const client = ClientPenguin.getClient();

        // All interactive events start here
        // Happy Face
        interface_emoji_happy_face_button.on("pointerover", () => {
            interface_emoji_happy_face_button.visible = false;
            interface_emoji_happy_face_button_hover.visible = true;
        });

        interface_emoji_happy_face_button_hover.on("pointerout", () => {
            interface_emoji_happy_face_button.visible = true;
            interface_emoji_happy_face_button_hover.visible = false;
        });

        interface_emoji_happy_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_HAPPY_FACE);
            sendChatPacket("", EMOJI_HAPPY_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Smile Face
        interface_emoji_smile_face_button.on("pointerover", () => {
            interface_emoji_smile_face_button.visible = false;
            interface_emoji_smile_face_button_hover.visible = true;
        });

        interface_emoji_smile_face_button_hover.on("pointerout", () => {
            interface_emoji_smile_face_button.visible = true;
            interface_emoji_smile_face_button_hover.visible = false;
        });

        interface_emoji_smile_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_SMILE_FACE);
            sendChatPacket("", EMOJI_SMILE_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Coffee Cup
        interface_emoji_coffee_cup_button.on("pointerover", () => {
            interface_emoji_coffee_cup_button.visible = false;
            interface_emoji_coffee_cup_button_hover.visible = true;
        });

        interface_emoji_coffee_cup_button_hover.on("pointerout", () => {
            interface_emoji_coffee_cup_button.visible = true;
            interface_emoji_coffee_cup_button_hover.visible = false;
        });

        interface_emoji_coffee_cup_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_COFFEE_CUP);
            sendChatPacket("", EMOJI_COFFEE_CUP);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Straight Face
        interface_emoji_straight_face_button.on("pointerover", () => {
            interface_emoji_straight_face_button.visible = false;
            interface_emoji_straight_face_button_hover.visible = true;
        });

        interface_emoji_straight_face_button_hover.on("pointerout", () => {
            interface_emoji_straight_face_button.visible = true;
            interface_emoji_straight_face_button_hover.visible = false;
        });

        interface_emoji_straight_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_STRAIGHT_FACE);
            sendChatPacket("", EMOJI_STRAIGHT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Sad Frown Face
        interface_emoji_sad_frown_face_button.on("pointerover", () => {
            interface_emoji_sad_frown_face_button.visible = false;
            interface_emoji_sad_frown_face_button_hover.visible = true;
        });

        interface_emoji_sad_frown_face_button_hover.on("pointerout", () => {
            interface_emoji_sad_frown_face_button.visible = true;
            interface_emoji_sad_frown_face_button_hover.visible = false;
        });

        interface_emoji_sad_frown_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_FROWN_FACE);
            sendChatPacket("", EMOJI_FROWN_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Gaming
        interface_emoji_gaming_button.on("pointerover", () => {
            interface_emoji_gaming_button.visible = false;
            interface_emoji_gaming_button_hover.visible = true;
        });

        interface_emoji_gaming_button_hover.on("pointerout", () => {
            interface_emoji_gaming_button.visible = true;
            interface_emoji_gaming_button_hover.visible = false;
        });

        interface_emoji_gaming_button_hover.on("pointerdown", () => {
           client.sendChatEmoji(EMOJI_GAME_STICK);
           sendChatPacket("", EMOJI_GAME_STICK);
           this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Shocked Face
        interface_emoji_shocked_face_button.on("pointerover", () => {
            interface_emoji_shocked_face_button.visible = false;
            interface_emoji_shocked_face_button_hover.visible = true;
        });

        interface_emoji_shocked_face_button_hover.on("pointerout", () => {
            interface_emoji_shocked_face_button.visible = true;
            interface_emoji_shocked_face_button_hover.visible = false;
        });

        interface_emoji_shocked_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_SHOCKED_FACE);
            sendChatPacket("", EMOJI_SHOCKED_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Tongue Face
        interface_emoji_tongue_face_button.on("pointerover", () => {
            interface_emoji_tongue_face_button.visible = false;
            interface_emoji_tongue_face_button_hover.visible = true;
        });

        interface_emoji_tongue_face_button_hover.on("pointerout", () => {
            interface_emoji_tongue_face_button.visible = true;
            interface_emoji_tongue_face_button_hover.visible = false;
        });

        interface_emoji_tongue_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_TOUNGE_OUT_FACE);
            sendChatPacket("", EMOJI_TOUNGE_OUT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Popcorn
        interface_emoji_popcorn_button.on("pointerover", () => {
            interface_emoji_popcorn_button.visible = false;
            interface_emoji_popcorn_button_hover.visible = true;
        });

        interface_emoji_popcorn_button_hover.on("pointerout", () => {
            interface_emoji_popcorn_button.visible = true;
            interface_emoji_popcorn_button_hover.visible = false;
        });

        interface_emoji_popcorn_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_POPCORN);
            sendChatPacket("", EMOJI_POPCORN);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Wink Face
        interface_emoji_wink_face_button.on("pointerover", () => {
            interface_emoji_wink_face_button.visible = false;
            interface_emoji_wink_face_button_hover.visible = true;
        });

        interface_emoji_wink_face_button_hover.on("pointerout", () => {
            interface_emoji_wink_face_button.visible = true;
            interface_emoji_wink_face_button_hover.visible = false;
        });

        interface_emoji_wink_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_WINK_FACE);
            sendChatPacket("", EMOJI_WINK_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Vomit Face
        interface_emoji_vomit_face_button.on("pointerover", () => {
            interface_emoji_vomit_face_button.visible = false;
            interface_emoji_vomit_face_button_hover.visible = true;
        });

        interface_emoji_vomit_face_button_hover.on("pointerout", () => {
            interface_emoji_vomit_face_button.visible = true;
            interface_emoji_vomit_face_button_hover.visible = false;
        });

        interface_emoji_vomit_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_VOMIT_FACE);
            sendChatPacket("", EMOJI_VOMIT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Pizza
        interface_emoji_pizza_button.on("pointerover", () => {
            interface_emoji_pizza_button.visible = false;
            interface_emoji_pizza_button_hover.visible = true;
        });

        interface_emoji_pizza_button_hover.on("pointerout", () => {
            interface_emoji_pizza_button.visible = true;
            interface_emoji_pizza_button_hover.visible = false;
        });

        interface_emoji_pizza_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_PIZZA);
            sendChatPacket("", EMOJI_PIZZA);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Angry Face
        interface_emoji_angry_face_button.on("pointerover", () => {
            interface_emoji_angry_face_button.visible = false;
            interface_emoji_angry_face_button_hover.visible = true;
        });

        interface_emoji_angry_face_button_hover.on("pointerout", () => {
            interface_emoji_angry_face_button.visible = true;
            interface_emoji_angry_face_button_hover.visible = false;
        });

        interface_emoji_angry_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_ANGRY_FACE);
            sendChatPacket("", EMOJI_ANGRY_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Lonely Face
        interface_emoji_lonely_face_button.on("pointerover", () => {
            interface_emoji_lonely_face_button.visible = false;
            interface_emoji_lonely_face_button_hover.visible = true;
        });

        interface_emoji_lonely_face_button_hover.on("pointerout", () => {
            interface_emoji_lonely_face_button.visible = true;
            interface_emoji_lonely_face_button_hover.visible = false;
        });

        interface_emoji_lonely_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_LONELY_FACE);
            sendChatPacket("", EMOJI_LONELY_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Pink Ice Cream
        interface_emoji_pink_ice_cream_button.on("pointerover", () => {
            interface_emoji_pink_ice_cream_button.visible = false;
            interface_emoji_pink_ice_cream_button_hover.visible = true;
        });

        interface_emoji_pink_ice_cream_button_hover.on("pointerout", () => {
            interface_emoji_pink_ice_cream_button.visible = true;
            interface_emoji_pink_ice_cream_button_hover.visible = false;
        });

        interface_emoji_pink_ice_cream_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_PINK_ICECREAM);
            sendChatPacket("", EMOJI_PINK_ICECREAM);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Sidewards Straight Face
        interface_emoji_sidewards_straight_face_button.on("pointerover", () => {
            interface_emoji_sidewards_straight_face_button.visible = false;
            interface_emoji_sidewards_straight_face_button_hover.visible = true;
        });

        interface_emoji_sidewards_straight_face_button_hover.on("pointerout", () => {
            interface_emoji_sidewards_straight_face_button.visible = true;
            interface_emoji_sidewards_straight_face_button_hover.visible = false;
        });

        interface_emoji_sidewards_straight_face_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_STRAIGHT_FACE);
            sendChatPacket("", EMOJI_STRAIGHT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Birthday Cake
        interface_emoji_birthday_cake_button.on("pointerover", () => {
            interface_emoji_birthday_cake_button.visible = false;
            interface_emoji_birthday_cake_button_hover.visible = true;
        });

        interface_emoji_birthday_cake_button_hover.on("pointerout", () => {
            interface_emoji_birthday_cake_button.visible = true;
            interface_emoji_birthday_cake_button_hover.visible = false;
        });

        interface_emoji_birthday_cake_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_BIRTHDAY_CAKE);
            sendChatPacket("", EMOJI_BIRTHDAY_CAKE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Green Leaf
        interface_emoji_green_leaf_button.on("pointerover", () => {
            interface_emoji_green_leaf_button.visible = false;
            interface_emoji_green_leaf_button_hover.visible = true;
        });

        interface_emoji_green_leaf_button_hover.on("pointerout", () => {
            interface_emoji_green_leaf_button.visible = true;
            interface_emoji_green_leaf_button_hover.visible = false;
        });

        interface_emoji_green_leaf_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_GREEN_CLOVER);
            sendChatPacket("", EMOJI_GREEN_CLOVER);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Red Heart
        interface_emoji_red_heart_button.on("pointerover", () => {
            interface_emoji_red_heart_button.visible = false;
            interface_emoji_red_heart_button_hover.visible = true;
        });

        interface_emoji_red_heart_button_hover.on("pointerout", () => {
            interface_emoji_red_heart_button.visible = true;
            interface_emoji_red_heart_button_hover.visible = false;
        });

        interface_emoji_red_heart_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_RED_HEART);
            sendChatPacket("", EMOJI_RED_HEART);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Lightbulb
        interface_emoji_lightbulb_button.on("pointerover", () => {
            interface_emoji_lightbulb_button.visible = false;
            interface_emoji_lightbulb_button_hover.visible = true;
        });

        interface_emoji_lightbulb_button_hover.on("pointerout", () => {
            interface_emoji_lightbulb_button.visible = true;
            interface_emoji_lightbulb_button_hover.visible = false;
        });

        interface_emoji_lightbulb_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_LIGHTBULB);
            sendChatPacket("", EMOJI_LIGHTBULB);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Yellow Flower
        interface_emoji_yellow_flower_button.on("pointerover", () => {
            interface_emoji_yellow_flower_button.visible = false;
            interface_emoji_yellow_flower_button_hover.visible = true;
        });

        interface_emoji_yellow_flower_button_hover.on("pointerout", () => {
            interface_emoji_yellow_flower_button.visible = true;
            interface_emoji_yellow_flower_button_hover.visible = false;
        });

        interface_emoji_yellow_flower_button_hover.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_YELLOW_FLOWER);
            sendChatPacket("", EMOJI_YELLOW_FLOWER);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });
        // All interactive events ends here

        // input events start here
        this.input.on("pointermove", (pointer) => {
            const x = pointer.worldX;
            const y = pointer.worldY;

            if(y > 880 && (x < 268 || x > 347)) {
                this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
            }

            if(x < 176 || x > 455) {
                this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
            }

            if(y < 290 || y > 960) {
                this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
            }
        });
        // input events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_EMOJIS);
    }
}