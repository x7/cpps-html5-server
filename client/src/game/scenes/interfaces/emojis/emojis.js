import { sendChatPacket } from "../../../../network/packets/world/chatPacket";
import { EMOJI_ANGRY_FACE, EMOJI_BIRTHDAY_CAKE, EMOJI_COFFEE_CUP, EMOJI_FROWN_FACE, EMOJI_GAME_STICK, EMOJI_GREEN_CLOVER, EMOJI_HAPPY_FACE, EMOJI_LIGHTBULB, EMOJI_LONELY_FACE, EMOJI_PINK_ICECREAM, EMOJI_PIZZA, EMOJI_POPCORN, EMOJI_RED_HEART, EMOJI_SHOCKED_FACE, EMOJI_SMILE_FACE, EMOJI_STRAIGHT_FACE, EMOJI_TOUNGE_OUT_FACE, EMOJI_VOMIT_FACE, EMOJI_WINK_FACE, EMOJI_YELLOW_FLOWER } from "../../../gamedata/chat/emojiConstants";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_INTERFACE_EMOJIS } from "../../sceneNames";

export class InterfaceEmojiScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_EMOJIS);
    }

    createContent() {
        // interfaceEmojiBoxPng
		const interfaceEmojiBoxPng = this.add.image(311, 617.5, "interface", "interface_emoji_box.png");

		// interfaceEmojiRedHeartButton
		const interfaceEmojiRedHeartButton = this.add.image(247.5, 809.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiLightbulbButton
		const interfaceEmojiLightbulbButton = this.add.image(311.4, 809.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiYellowFlowerButton
		const interfaceEmojiYellowFlowerButton = this.add.image(375.3, 809.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiSidewardsStraightFaceButton
		const interfaceEmojiSidewardsStraightFaceButton = this.add.image(247.5, 745.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiBirthdayCakeButton
		const interfaceEmojiBirthdayCakeButton = this.add.image(311.4, 745.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiGreenLeafButton
		const interfaceEmojiGreenLeafButton = this.add.image(375.3, 745.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiAngryFaceButton
		const interfaceEmojiAngryFaceButton = this.add.image(247.5, 681.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiLonelyFaceButton
		const interfaceEmojiLonelyFaceButton = this.add.image(311.4, 681.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiPinkIceCreamButton
		const interfaceEmojiPinkIceCreamButton = this.add.image(375.3, 681.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiWinkFaceButton
		const interfaceEmojiWinkFaceButton = this.add.image(247.5, 617.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiVomitFaceButton
		const interfaceEmojiVomitFaceButton = this.add.image(311.4, 617.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiPizzaButton
		const interfaceEmojiPizzaButton = this.add.image(375.3, 617.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiShockedFaceButton
		const interfaceEmojiShockedFaceButton = this.add.image(247.5, 553.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiTongueFaceButton
		const interfaceEmojiTongueFaceButton = this.add.image(311.4, 553.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiPopcornButton
		const interfaceEmojiPopcornButton = this.add.image(375.3, 553.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiStraightFaceButton
		const interfaceEmojiStraightFaceButton = this.add.image(247.5, 489.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiSadFrownFaceButton
		const interfaceEmojiSadFrownFaceButton = this.add.image(311.4, 489.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiGamingButton
		const interfaceEmojiGamingButton = this.add.image(375.3, 489.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiHappyFaceButton
		const interfaceEmojiHappyFaceButton = this.add.image(247.5, 425.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiSmileFaceButton
		const interfaceEmojiSmileFaceButton = this.add.image(311.4, 425.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiCoffeeCupButton
		const interfaceEmojiCoffeeCupButton = this.add.image(375.3, 425.5, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiHappyFaceButtonHover
		const interfaceEmojiHappyFaceButtonHover = this.add.image(247.5, 425.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiHappyFaceButtonHover.visible = false;

		// interfaceEmojiSmileFaceButtonHover
		const interfaceEmojiSmileFaceButtonHover = this.add.image(311.4, 425.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiSmileFaceButtonHover.visible = false;

		// interfaceEmojiCoffeeCupButtonHover
		const interfaceEmojiCoffeeCupButtonHover = this.add.image(375.3, 425.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiCoffeeCupButtonHover.visible = false;

		// interfaceEmojiStraightFaceButtonHover
		const interfaceEmojiStraightFaceButtonHover = this.add.image(247.5, 489.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiStraightFaceButtonHover.visible = false;

		// interfaceEmojiSadFrownFaceButtonHover
		const interfaceEmojiSadFrownFaceButtonHover = this.add.image(311.4, 489.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiSadFrownFaceButtonHover.visible = false;

		// interfaceEmojiGamingButtonHover
		const interfaceEmojiGamingButtonHover = this.add.image(375.3, 489.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiGamingButtonHover.visible = false;

		// interfaceEmojiShockedFaceButtonHover
		const interfaceEmojiShockedFaceButtonHover = this.add.image(247.5, 553.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiShockedFaceButtonHover.visible = false;

		// interfaceEmojiTongueFaceButtonHover
		const interfaceEmojiTongueFaceButtonHover = this.add.image(311.4, 553.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiTongueFaceButtonHover.visible = false;

		// interfaceEmojiPopcornButtonHover
		const interfaceEmojiPopcornButtonHover = this.add.image(375.3, 553.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiPopcornButtonHover.visible = false;

		// interfaceEmojiWinkFaceButtonHover
		const interfaceEmojiWinkFaceButtonHover = this.add.image(247.5, 617.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiWinkFaceButtonHover.visible = false;

		// interfaceEmojiVomitFaceButtonHover
		const interfaceEmojiVomitFaceButtonHover = this.add.image(311.4, 617.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiVomitFaceButtonHover.visible = false;

		// interfaceEmojiPizzaButtonHover
		const interfaceEmojiPizzaButtonHover = this.add.image(375.3, 617.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiPizzaButtonHover.visible = false;

		// interfaceEmojiAngryFaceButtonHover
		const interfaceEmojiAngryFaceButtonHover = this.add.image(247.5, 681.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiAngryFaceButtonHover.visible = false;

		// interfaceEmojiLonelyFaceButtonHover
		const interfaceEmojiLonelyFaceButtonHover = this.add.image(311.4, 681.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiLonelyFaceButtonHover.visible = false;

		// interfaceEmojiPinkIceCreamButtonHover
		const interfaceEmojiPinkIceCreamButtonHover = this.add.image(375.3, 681.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiPinkIceCreamButtonHover.visible = false;

		// interfaceEmojiSidewardsStraightFaceButtonHover
		const interfaceEmojiSidewardsStraightFaceButtonHover = this.add.image(247.5, 745.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiSidewardsStraightFaceButtonHover.visible = false;

		// interfaceEmojiBirthdayCakeButtonHover
		const interfaceEmojiBirthdayCakeButtonHover = this.add.image(311.4, 745.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiBirthdayCakeButtonHover.visible = false;

		// interfaceEmojiGreenLeafButtonHover
		const interfaceEmojiGreenLeafButtonHover = this.add.image(375.3, 745.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiGreenLeafButtonHover.visible = false;

		// interfaceEmojiRedHeartButtonHover
		const interfaceEmojiRedHeartButtonHover = this.add.image(247.5, 809.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiRedHeartButtonHover.visible = false;

		// interfaceEmojiLightbulbButtonHover
		const interfaceEmojiLightbulbButtonHover = this.add.image(311.4, 809.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiLightbulbButtonHover.visible = false;

		// interfaceEmojiYellowFlowerButtonHover
		const interfaceEmojiYellowFlowerButtonHover = this.add.image(375.3, 809.5, "interface", "interface_emoji_button0002.png");
		interfaceEmojiYellowFlowerButtonHover.visible = false;

		// interfaceEmojiHappyFaceIcon
		const interfaceEmojiHappyFaceIcon = this.add.image(247, 426, "interface", "interface_emoji_happy_face0001.png");
		interfaceEmojiHappyFaceIcon.scaleX = 0.84;
		interfaceEmojiHappyFaceIcon.scaleY = 0.84;

		// interfaceEmojiSmileFaceIcon
		const interfaceEmojiSmileFaceIcon = this.add.image(311, 426, "interface", "interface_emoji_happy_face0002.png");
		interfaceEmojiSmileFaceIcon.scaleX = 0.84;
		interfaceEmojiSmileFaceIcon.scaleY = 0.84;

		// interfaceEmojiCoffeeCupIcon
		const interfaceEmojiCoffeeCupIcon = this.add.image(375, 425.6, "interface", "interface_emoji_happy_face0013.png");
		interfaceEmojiCoffeeCupIcon.scaleX = 0.7857;
		interfaceEmojiCoffeeCupIcon.scaleY = 0.78;

		// interfaceEmojiStraightFaceIcon
		const interfaceEmojiStraightFaceIcon = this.add.image(247, 490, "interface", "interface_emoji_happy_face0003.png");
		interfaceEmojiStraightFaceIcon.scaleX = 0.84;
		interfaceEmojiStraightFaceIcon.scaleY = 0.84;

		// interfaceEmojiSadFrownFaceIcon
		const interfaceEmojiSadFrownFaceIcon = this.add.image(311, 490, "interface", "interface_emoji_happy_face0004.png");
		interfaceEmojiSadFrownFaceIcon.scaleX = 0.84;
		interfaceEmojiSadFrownFaceIcon.scaleY = 0.84;

		// interfaceEmojiGamingIcon
		const interfaceEmojiGamingIcon = this.add.image(374.5, 489.3, "interface", "interface_emoji_happy_face0018.png");
		interfaceEmojiGamingIcon.scaleX = 0.82;
		interfaceEmojiGamingIcon.scaleY = 0.8364;

		// interfaceEmojiShockedFaceIcon
		const interfaceEmojiShockedFaceIcon = this.add.image(247, 554, "interface", "interface_emoji_happy_face0005.png");
		interfaceEmojiShockedFaceIcon.scaleX = 0.84;
		interfaceEmojiShockedFaceIcon.scaleY = 0.84;

		// interfaceEmojiTongueFaceIcon
		const interfaceEmojiTongueFaceIcon = this.add.image(311, 554, "interface", "interface_emoji_happy_face0006.png");
		interfaceEmojiTongueFaceIcon.scaleX = 0.84;
		interfaceEmojiTongueFaceIcon.scaleY = 0.84;

		// interfaceEmojiPopcornIcon
		const interfaceEmojiPopcornIcon = this.add.image(376.8, 554.6, "interface", "interface_emoji_happy_face0029.png");
		interfaceEmojiPopcornIcon.scaleX = 0.6731;
		interfaceEmojiPopcornIcon.scaleY = 0.6825;

		// interfaceEmojiWinkFaceIcon
		const interfaceEmojiWinkFaceIcon = this.add.image(247, 618, "interface", "interface_emoji_happy_face0007.png");
		interfaceEmojiWinkFaceIcon.scaleX = 0.84;
		interfaceEmojiWinkFaceIcon.scaleY = 0.84;

		// interfaceEmojiVomitFaceIcon
		const interfaceEmojiVomitFaceIcon = this.add.image(311, 618, "interface", "interface_emoji_happy_face0008.png");
		interfaceEmojiVomitFaceIcon.scaleX = 0.84;
		interfaceEmojiVomitFaceIcon.scaleY = 0.84;

		// interfaceEmojiPizzaIcon
		const interfaceEmojiPizzaIcon = this.add.image(374.8, 617, "interface", "interface_emoji_happy_face0024.png");
		interfaceEmojiPizzaIcon.scaleX = 0.8113;
		interfaceEmojiPizzaIcon.scaleY = 0.8333;

		// interfaceEmojiAngryFaceIcon
		const interfaceEmojiAngryFaceIcon = this.add.image(247, 682, "interface", "interface_emoji_happy_face0009.png");
		interfaceEmojiAngryFaceIcon.scaleX = 0.84;
		interfaceEmojiAngryFaceIcon.scaleY = 0.84;

		// interfaceEmojiLonelyFaceIcon
		const interfaceEmojiLonelyFaceIcon = this.add.image(311, 682, "interface", "interface_emoji_happy_face0010.png");
		interfaceEmojiLonelyFaceIcon.scaleX = 0.84;
		interfaceEmojiLonelyFaceIcon.scaleY = 0.84;

		// interfaceEmojiPinkIceCreamIcon
		const interfaceEmojiPinkIceCreamIcon = this.add.image(377.3, 682.4, "interface", "interface_emoji_happy_face0026.png");
		interfaceEmojiPinkIceCreamIcon.scaleX = 0.8372;
		interfaceEmojiPinkIceCreamIcon.scaleY = 0.7818;

		// interfaceEmojiSidewardsStraightFaceIcon
		const interfaceEmojiSidewardsStraightFaceIcon = this.add.image(247, 746, "interface", "interface_emoji_happy_face0011.png");
		interfaceEmojiSidewardsStraightFaceIcon.scaleX = 0.84;
		interfaceEmojiSidewardsStraightFaceIcon.scaleY = 0.84;

		// interfaceEmojiBirthdayCakeIcon
		const interfaceEmojiBirthdayCakeIcon = this.add.image(312.4, 744.7, "interface", "interface_emoji_happy_face0028.png");
		interfaceEmojiBirthdayCakeIcon.scaleX = 0.8163;
		interfaceEmojiBirthdayCakeIcon.scaleY = 0.8276;

		// interfaceEmojiGreenLeafIcon
		const interfaceEmojiGreenLeafIcon = this.add.image(375.5, 746, "interface", "interface_emoji_happy_face0017.png");
		interfaceEmojiGreenLeafIcon.scaleX = 0.8958;
		interfaceEmojiGreenLeafIcon.scaleY = 0.8814;

		// interfaceEmojiRedHeartIcon
		const interfaceEmojiRedHeartIcon = this.add.image(247.5, 809.5, "interface", "interface_emoji_happy_face0030.png");
		interfaceEmojiRedHeartIcon.scaleX = 0.7885;
		interfaceEmojiRedHeartIcon.scaleY = 0.75;

		// interfaceEmojiLightbulbIcon
		const interfaceEmojiLightbulbIcon = this.add.image(311, 809, "interface", "interface_emoji_happy_face0012.png");
		interfaceEmojiLightbulbIcon.scaleX = 0.85;
		interfaceEmojiLightbulbIcon.scaleY = 0.8704;

		// interfaceEmojiYellowFlowerIcon
		const interfaceEmojiYellowFlowerIcon = this.add.image(373.5, 813.5, "interface", "interface_emoji_happy_face0016.png");
		interfaceEmojiYellowFlowerIcon.scaleX = 0.9818;
		interfaceEmojiYellowFlowerIcon.scaleY = 1.0227;

        // Setting all interactives sprites starts here
        interfaceEmojiHappyFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiSmileFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiCoffeeCupButton.setInteractive({ useHandCursor: true });
        interfaceEmojiStraightFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiSadFrownFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiGamingButton.setInteractive({ useHandCursor: true });
        interfaceEmojiShockedFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiTongueFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiPopcornButton.setInteractive({ useHandCursor: true });
        interfaceEmojiWinkFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiVomitFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiPizzaButton.setInteractive({ useHandCursor: true });
        interfaceEmojiAngryFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiLonelyFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiPinkIceCreamButton.setInteractive({ useHandCursor: true });
        interfaceEmojiSidewardsStraightFaceButton.setInteractive({ useHandCursor: true });
        interfaceEmojiBirthdayCakeButton.setInteractive({ useHandCursor: true });
        interfaceEmojiGreenLeafButton.setInteractive({ useHandCursor: true });
        interfaceEmojiRedHeartButton.setInteractive({ useHandCursor: true });
        interfaceEmojiLightbulbButton.setInteractive({ useHandCursor: true });
        interfaceEmojiYellowFlowerButton.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        const client = ClientPenguin.getClient();

        // All interactive events start here
        // Happy Face
        interfaceEmojiHappyFaceButton.on("pointerover", () => {
            interfaceEmojiHappyFaceButton.alpha = 0.001;
            interfaceEmojiHappyFaceButtonHover.visible = true;
        });

        interfaceEmojiHappyFaceButton.on("pointerout", () => {
            interfaceEmojiHappyFaceButton.alpha = 1;
            interfaceEmojiHappyFaceButtonHover.visible = false;
        });

        interfaceEmojiHappyFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_HAPPY_FACE);
            sendChatPacket("", EMOJI_HAPPY_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Smile Face
        interfaceEmojiSmileFaceButton.on("pointerover", () => {
            interfaceEmojiSmileFaceButton.alpha = 0.001;
            interfaceEmojiSmileFaceButtonHover.visible = true;
        });

        interfaceEmojiSmileFaceButton.on("pointerout", () => {
            interfaceEmojiSmileFaceButton.alpha = 1;
            interfaceEmojiSmileFaceButtonHover.visible = false;
        });

        interfaceEmojiSmileFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_SMILE_FACE);
            sendChatPacket("", EMOJI_SMILE_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Coffee Cup
        interfaceEmojiCoffeeCupButton.on("pointerover", () => {
            interfaceEmojiCoffeeCupButton.alpha = 0.001;
            interfaceEmojiCoffeeCupButtonHover.visible = true;
        });

        interfaceEmojiCoffeeCupButton.on("pointerout", () => {
            interfaceEmojiCoffeeCupButton.alpha = 1;
            interfaceEmojiCoffeeCupButtonHover.visible = false;
        });

        interfaceEmojiCoffeeCupButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_COFFEE_CUP);
            sendChatPacket("", EMOJI_COFFEE_CUP);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Straight Face
        interfaceEmojiStraightFaceButton.on("pointerover", () => {
            interfaceEmojiStraightFaceButton.alpha = 0.001;
            interfaceEmojiStraightFaceButtonHover.visible = true;
        });

        interfaceEmojiStraightFaceButton.on("pointerout", () => {
            interfaceEmojiStraightFaceButton.alpha = 1;
            interfaceEmojiStraightFaceButtonHover.visible = false;
        });

        interfaceEmojiStraightFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_STRAIGHT_FACE);
            sendChatPacket("", EMOJI_STRAIGHT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Sad Frown Face
        interfaceEmojiSadFrownFaceButton.on("pointerover", () => {
            interfaceEmojiSadFrownFaceButton.alpha = 0.001;
            interfaceEmojiSadFrownFaceButtonHover.visible = true;
        });

        interfaceEmojiSadFrownFaceButton.on("pointerout", () => {
            interfaceEmojiSadFrownFaceButton.alpha = 1;
            interfaceEmojiSadFrownFaceButtonHover.visible = false;
        });

        interfaceEmojiSadFrownFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_FROWN_FACE);
            sendChatPacket("", EMOJI_FROWN_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Gaming
        interfaceEmojiGamingButton.on("pointerover", () => {
            interfaceEmojiGamingButton.alpha = 0.001;
            interfaceEmojiGamingButtonHover.visible = true;
        });

        interfaceEmojiGamingButton.on("pointerout", () => {
            interfaceEmojiGamingButton.alpha = 1;
            interfaceEmojiGamingButtonHover.visible = false;
        });

        interfaceEmojiGamingButton.on("pointerdown", () => {
           client.sendChatEmoji(EMOJI_GAME_STICK);
           sendChatPacket("", EMOJI_GAME_STICK);
           this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Shocked Face
        interfaceEmojiShockedFaceButton.on("pointerover", () => {
            interfaceEmojiShockedFaceButton.alpha = 0.001;
            interfaceEmojiShockedFaceButtonHover.visible = true;
        });

        interfaceEmojiShockedFaceButton.on("pointerout", () => {
            interfaceEmojiShockedFaceButton.alpha = 1;
            interfaceEmojiShockedFaceButtonHover.visible = false;
        });

        interfaceEmojiShockedFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_SHOCKED_FACE);
            sendChatPacket("", EMOJI_SHOCKED_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Tongue Face
        interfaceEmojiTongueFaceButton.on("pointerover", () => {
            interfaceEmojiTongueFaceButton.alpha = 0.001;
            interfaceEmojiTongueFaceButtonHover.visible = true;
        });

        interfaceEmojiTongueFaceButton.on("pointerout", () => {
            interfaceEmojiTongueFaceButton.alpha = 1;
            interfaceEmojiTongueFaceButtonHover.visible = false;
        });

        interfaceEmojiTongueFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_TOUNGE_OUT_FACE);
            sendChatPacket("", EMOJI_TOUNGE_OUT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Popcorn
        interfaceEmojiPopcornButton.on("pointerover", () => {
            interfaceEmojiPopcornButton.alpha = 0.001;
            interfaceEmojiPopcornButtonHover.visible = true;
        });

        interfaceEmojiPopcornButton.on("pointerout", () => {
            interfaceEmojiPopcornButton.alpha = 1;
            interfaceEmojiPopcornButtonHover.visible = false;
        });

        interfaceEmojiPopcornButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_POPCORN);
            sendChatPacket("", EMOJI_POPCORN);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Wink Face
        interfaceEmojiWinkFaceButton.on("pointerover", () => {
            interfaceEmojiWinkFaceButton.alpha = 0.001;
            interfaceEmojiWinkFaceButtonHover.visible = true;
        });

        interfaceEmojiWinkFaceButton.on("pointerout", () => {
            interfaceEmojiWinkFaceButton.alpha = 1;
            interfaceEmojiWinkFaceButtonHover.visible = false;
        });

        interfaceEmojiWinkFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_WINK_FACE);
            sendChatPacket("", EMOJI_WINK_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Vomit Face
        interfaceEmojiVomitFaceButton.on("pointerover", () => {
            interfaceEmojiVomitFaceButton.alpha = 0.001;
            interfaceEmojiVomitFaceButtonHover.visible = true;
        });

        interfaceEmojiVomitFaceButton.on("pointerout", () => {
            interfaceEmojiVomitFaceButton.alpha = 1;
            interfaceEmojiVomitFaceButtonHover.visible = false;
        });

        interfaceEmojiVomitFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_VOMIT_FACE);
            sendChatPacket("", EMOJI_VOMIT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Pizza
        interfaceEmojiPizzaButton.on("pointerover", () => {
            interfaceEmojiPizzaButton.alpha = 0.001;
            interfaceEmojiPizzaButtonHover.visible = true;
        });

        interfaceEmojiPizzaButton.on("pointerout", () => {
            interfaceEmojiPizzaButton.alpha = 1;
            interfaceEmojiPizzaButtonHover.visible = false;
        });

        interfaceEmojiPizzaButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_PIZZA);
            sendChatPacket("", EMOJI_PIZZA);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Angry Face
        interfaceEmojiAngryFaceButton.on("pointerover", () => {
            interfaceEmojiAngryFaceButton.alpha = 0.001;
            interfaceEmojiAngryFaceButtonHover.visible = true;
        });

        interfaceEmojiAngryFaceButton.on("pointerout", () => {
            interfaceEmojiAngryFaceButton.alpha = 1;
            interfaceEmojiAngryFaceButtonHover.visible = false;
        });

        interfaceEmojiAngryFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_ANGRY_FACE);
            sendChatPacket("", EMOJI_ANGRY_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Lonely Face
        interfaceEmojiLonelyFaceButton.on("pointerover", () => {
            interfaceEmojiLonelyFaceButton.alpha = 0.001;
            interfaceEmojiLonelyFaceButtonHover.visible = true;
        });

        interfaceEmojiLonelyFaceButton.on("pointerout", () => {
            interfaceEmojiLonelyFaceButton.alpha = 1;
            interfaceEmojiLonelyFaceButtonHover.visible = false;
        });

        interfaceEmojiLonelyFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_LONELY_FACE);
            sendChatPacket("", EMOJI_LONELY_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Pink Ice Cream
        interfaceEmojiPinkIceCreamButton.on("pointerover", () => {
            interfaceEmojiPinkIceCreamButton.alpha = 0.001;
            interfaceEmojiPinkIceCreamButtonHover.visible = true;
        });

        interfaceEmojiPinkIceCreamButton.on("pointerout", () => {
            interfaceEmojiPinkIceCreamButton.alpha = 1;
            interfaceEmojiPinkIceCreamButtonHover.visible = false;
        });

        interfaceEmojiPinkIceCreamButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_PINK_ICECREAM);
            sendChatPacket("", EMOJI_PINK_ICECREAM);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Sidewards Straight Face
        interfaceEmojiSidewardsStraightFaceButton.on("pointerover", () => {
            interfaceEmojiSidewardsStraightFaceButton.alpha = 0.001;
            interfaceEmojiSidewardsStraightFaceButtonHover.visible = true;
        });

        interfaceEmojiSidewardsStraightFaceButton.on("pointerout", () => {
            interfaceEmojiSidewardsStraightFaceButton.alpha = 1;
            interfaceEmojiSidewardsStraightFaceButtonHover.visible = false;
        });

        interfaceEmojiSidewardsStraightFaceButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_STRAIGHT_FACE);
            sendChatPacket("", EMOJI_STRAIGHT_FACE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Birthday Cake
        interfaceEmojiBirthdayCakeButton.on("pointerover", () => {
            interfaceEmojiBirthdayCakeButton.alpha = 0.001;
            interfaceEmojiBirthdayCakeButtonHover.visible = true;
        });

        interfaceEmojiBirthdayCakeButton.on("pointerout", () => {
            interfaceEmojiBirthdayCakeButton.alpha = 1;
            interfaceEmojiBirthdayCakeButtonHover.visible = false;
        });

        interfaceEmojiBirthdayCakeButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_BIRTHDAY_CAKE);
            sendChatPacket("", EMOJI_BIRTHDAY_CAKE);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Green Leaf
        interfaceEmojiGreenLeafButton.on("pointerover", () => {
            interfaceEmojiGreenLeafButton.alpha = 0.001;
            interfaceEmojiGreenLeafButtonHover.visible = true;
        });

        interfaceEmojiGreenLeafButton.on("pointerout", () => {
            interfaceEmojiGreenLeafButton.alpha = 1;
            interfaceEmojiGreenLeafButtonHover.visible = false;
        });

        interfaceEmojiGreenLeafButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_GREEN_CLOVER);
            sendChatPacket("", EMOJI_GREEN_CLOVER);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Red Heart
        interfaceEmojiRedHeartButton.on("pointerover", () => {
            interfaceEmojiRedHeartButton.alpha = 0.001;
            interfaceEmojiRedHeartButtonHover.visible = true;
        });

        interfaceEmojiRedHeartButton.on("pointerout", () => {
            interfaceEmojiRedHeartButton.alpha = 1;
            interfaceEmojiRedHeartButtonHover.visible = false;
        });

        interfaceEmojiRedHeartButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_RED_HEART);
            sendChatPacket("", EMOJI_RED_HEART);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Lightbulb
        interfaceEmojiLightbulbButton.on("pointerover", () => {
            interfaceEmojiLightbulbButton.alpha = 0.001;
            interfaceEmojiLightbulbButtonHover.visible = true;
        });

        interfaceEmojiLightbulbButton.on("pointerout", () => {
            interfaceEmojiLightbulbButton.alpha = 1;
            interfaceEmojiLightbulbButtonHover.visible = false;
        });

        interfaceEmojiLightbulbButton.on("pointerdown", () => {
            client.sendChatEmoji(EMOJI_LIGHTBULB);
            sendChatPacket("", EMOJI_LIGHTBULB);
            this.sceneManager.stop(SCENE_INTERFACE_EMOJIS);
        });

        // Yellow Flower
        interfaceEmojiYellowFlowerButton.on("pointerover", () => {
            interfaceEmojiYellowFlowerButton.alpha = 0.001;
            interfaceEmojiYellowFlowerButtonHover.visible = true;
        });

        interfaceEmojiYellowFlowerButton.on("pointerout", () => {
            interfaceEmojiYellowFlowerButton.alpha = 1;
            interfaceEmojiYellowFlowerButtonHover.visible = false;
        });

        interfaceEmojiYellowFlowerButton.on("pointerdown", () => {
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