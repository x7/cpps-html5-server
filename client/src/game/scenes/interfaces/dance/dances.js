import { PENGUIN_DANCE_DEFAULT, PENGUIN_DANCE_WAVE, PENGUIN_IDLE_LOOK_BOTTOM_LEFT, PENGUIN_IDLE_LOOK_BOTTOM_RIGHT, PENGUIN_SITTING_LOOK_BOTTOM_LEFT, PENGUIN_SITTING_LOOK_BOTTOM_RIGHT, PENGUIN_SITTING_LOOK_TOP_LEFT, PENGUIN_SITTING_LOOK_TOP_RIGHT } from "../../../../animations/animationKeys";
import { getAnimation } from "../../../../animations/animations";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_INTERFACE, SCENE_INTERFACE_DANCE } from "../../sceneNames";

export class InterfaceDanceScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_DANCE)
    }
    
    createContent() {
        // interfaceDanceBoxPng
		const interfaceDanceBoxPng = this.add.image(367, 666, "interface", "interface_dance_box.png");

		// interfaceEmojiButtonSittingDownBottomLeft
		const interfaceEmojiButtonSittingDownBottomLeft = this.add.image(335.1, 826, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiButtonSittingDownBottomRight
		const interfaceEmojiButtonSittingDownBottomRight = this.add.image(399, 826, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiButtonSittingDownTopLeft
		const interfaceEmojiButtonSittingDownTopLeft = this.add.image(335.1, 762, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiButtonSittingDownTopRight
		const interfaceEmojiButtonSittingDownTopRight = this.add.image(399, 762, "interface", "interface_emoji_button0001.png");

		// interfaceEmojiButtonPenguinWave
		const interfaceEmojiButtonPenguinWave = this.add.image(367, 666, "interface", "interface_big_white_buttons0001.png");

		// interfaceEmojiButtonPenguinDefaultDance
		const interfaceEmojiButtonPenguinDefaultDance = this.add.image(367, 538, "interface", "interface_big_white_buttons0001.png");

		// interfaceEmojiButtonPenguinDefaultDanceHover
		const interfaceEmojiButtonPenguinDefaultDanceHover = this.add.image(367, 538, "interface", "interface_big_white_buttons0002.png");
		interfaceEmojiButtonPenguinDefaultDanceHover.visible = false;

		// interfaceEmojiButtonPenguinWaveHover
		const interfaceEmojiButtonPenguinWaveHover = this.add.image(367, 666, "interface", "interface_big_white_buttons0002.png");
		interfaceEmojiButtonPenguinWaveHover.visible = false;

		// interfaceEmojiButtonSittingDownTopLeftHover
		const interfaceEmojiButtonSittingDownTopLeftHover = this.add.image(335.1, 762, "interface", "interface_emoji_button0002.png");
		interfaceEmojiButtonSittingDownTopLeftHover.visible = false;

		// interfaceEmojiButtonSittingDownTopRightHover
		const interfaceEmojiButtonSittingDownTopRightHover = this.add.image(399, 762, "interface", "interface_emoji_button0002.png");
		interfaceEmojiButtonSittingDownTopRightHover.visible = false;

		// interfaceEmojiButtonSittingDownBottomLeftHover
		const interfaceEmojiButtonSittingDownBottomLeftHover = this.add.image(335.1, 826, "interface", "interface_emoji_button0002.png");
		interfaceEmojiButtonSittingDownBottomLeftHover.visible = false;

		// interfaceEmojiButtonSittingDownBottomRightHover
		const interfaceEmojiButtonSittingDownBottomRightHover = this.add.image(399, 826, "interface", "interface_emoji_button0002.png");
		interfaceEmojiButtonSittingDownBottomRightHover.visible = false;

		// interfaceEmojiButtonPenguinSatDownImage
		const interfaceEmojiButtonPenguinSatDownImage = this.add.image(366, 797, "interface", "interface_dances_penguin_sitting.png");

		// interfaceEmojiButtonPenguinWaveImage
		const interfaceEmojiButtonPenguinWaveImage = this.add.image(369, 668.5, "interface", "interface_dances_penguin_waving.png");

		// interfaceEmojiButtonPenguinDanceImage
		const interfaceEmojiButtonPenguinDanceImage = this.add.image(367, 533, "interface", "interface_dances_penguin_dancing.png");

        // Setting all interactives sprites starts here
        interfaceEmojiButtonSittingDownBottomRight.setInteractive({ useHandCursor: true });
        interfaceEmojiButtonSittingDownBottomLeft.setInteractive({ useHandCursor: true });
        interfaceEmojiButtonSittingDownTopLeft.setInteractive({ useHandCursor: true });
        interfaceEmojiButtonSittingDownTopRight.setInteractive({ useHandCursor: true });
        interfaceEmojiButtonPenguinWave.setInteractive({ useHandCursor: true });
        interfaceEmojiButtonPenguinDefaultDance.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        interfaceEmojiButtonSittingDownBottomRight.on("pointerover", () => {
            interfaceEmojiButtonSittingDownBottomRight.alpha = 0.001;
            interfaceEmojiButtonSittingDownBottomRightHover.visible = true;
        });

        interfaceEmojiButtonSittingDownBottomRight.on("pointerout", () => {
            interfaceEmojiButtonSittingDownBottomRight.alpha = 1;
            interfaceEmojiButtonSittingDownBottomRightHover.visible = false;
        });

        interfaceEmojiButtonSittingDownBottomRight.on("pointerdown", () => {   
            const client = ClientPenguin.getClient();
            const animation = getAnimation(PENGUIN_SITTING_LOOK_BOTTOM_RIGHT);
            client.playAnimation(PENGUIN_SITTING_LOOK_BOTTOM_RIGHT, animation[0], animation[1]);
            this.sceneManager.stop(SCENE_INTERFACE_DANCE);
        });

        interfaceEmojiButtonSittingDownBottomLeft.on("pointerover", () => {
            interfaceEmojiButtonSittingDownBottomLeft.alpha = 0.001;
            interfaceEmojiButtonSittingDownBottomLeftHover.visible = true;
        });

        interfaceEmojiButtonSittingDownBottomLeft.on("pointerout", () => {
            interfaceEmojiButtonSittingDownBottomLeft.alpha = 1;
            interfaceEmojiButtonSittingDownBottomLeftHover.visible = false;
        });

        interfaceEmojiButtonSittingDownBottomLeft.on("pointerdown", () => {   
            const client = ClientPenguin.getClient();
            const animation = getAnimation(PENGUIN_SITTING_LOOK_BOTTOM_LEFT);
            client.playAnimation(PENGUIN_SITTING_LOOK_BOTTOM_LEFT, animation[0], animation[1]);
            this.sceneManager.stop(SCENE_INTERFACE_DANCE);
        });

        interfaceEmojiButtonSittingDownTopRight.on("pointerover", () => {
            interfaceEmojiButtonSittingDownTopRight.alpha = 0.001;
            interfaceEmojiButtonSittingDownTopRightHover.visible = true;
        });

        interfaceEmojiButtonSittingDownTopRight.on("pointerout", () => {
            interfaceEmojiButtonSittingDownTopRight.alpha = 1;
            interfaceEmojiButtonSittingDownTopRightHover.visible = false;
        });

        interfaceEmojiButtonSittingDownTopRight.on("pointerdown", () => {   
            const client = ClientPenguin.getClient();
            const animation = getAnimation(PENGUIN_SITTING_LOOK_TOP_RIGHT);
            client.playAnimation(PENGUIN_SITTING_LOOK_TOP_RIGHT, animation[0], animation[1]);
            this.sceneManager.stop(SCENE_INTERFACE_DANCE);
        });

        interfaceEmojiButtonSittingDownTopLeft.on("pointerover", () => {
            interfaceEmojiButtonSittingDownTopLeft.alpha = 0.001;
            interfaceEmojiButtonSittingDownTopLeftHover.visible = true;
        });

        interfaceEmojiButtonSittingDownTopLeft.on("pointerout", () => {
            interfaceEmojiButtonSittingDownTopLeft.alpha = 1;
            interfaceEmojiButtonSittingDownTopLeftHover.visible = false;
        });

        interfaceEmojiButtonSittingDownTopLeft.on("pointerdown", () => {   
            const client = ClientPenguin.getClient();
            const animation = getAnimation(PENGUIN_SITTING_LOOK_TOP_LEFT);
            client.playAnimation(PENGUIN_SITTING_LOOK_TOP_LEFT, animation[0], animation[1]);
            this.sceneManager.stop(SCENE_INTERFACE_DANCE);
        });

        interfaceEmojiButtonPenguinWave.on("pointerover", () => {
            interfaceEmojiButtonPenguinWave.alpha = 0.001;
            interfaceEmojiButtonPenguinWaveHover.visible = true;
        });

        interfaceEmojiButtonPenguinWave.on("pointerout", () => {
            interfaceEmojiButtonPenguinWave.alpha = 1;
            interfaceEmojiButtonPenguinWaveHover.visible = false;
        });

        interfaceEmojiButtonPenguinWave.on("pointerdown", () => {   
            const client = ClientPenguin.getClient();
            const animation = getAnimation(PENGUIN_DANCE_WAVE);
            client.playAnimation(PENGUIN_DANCE_WAVE, animation[0], animation[1]);
            this.sceneManager.stop(SCENE_INTERFACE_DANCE);
        });

        interfaceEmojiButtonPenguinDefaultDance.on("pointerover", () => {
            interfaceEmojiButtonPenguinDefaultDance.alpha = 0.001;
            interfaceEmojiButtonPenguinDefaultDanceHover.visible = true;
        });

        interfaceEmojiButtonPenguinDefaultDance.on("pointerout", () => {
            interfaceEmojiButtonPenguinDefaultDance.alpha = 1;
            interfaceEmojiButtonPenguinDefaultDanceHover.visible = false;
        });

        interfaceEmojiButtonPenguinDefaultDance.on("pointerdown", () => {   
            const client = ClientPenguin.getClient();
            const animation = getAnimation(PENGUIN_DANCE_DEFAULT);
            client.playAnimation(PENGUIN_DANCE_DEFAULT, animation[0], animation[1]);
            this.sceneManager.stop(SCENE_INTERFACE_DANCE);
        });
        // All interactive events end here

        // input events start here
        this.input.on("pointermove", (pointer) => {
            const x = pointer.worldX;
            const y = pointer.worldY;

            if(y > 892 && (x < 327 || x > 407)) {
                this.sceneManager.stop(SCENE_INTERFACE_DANCE);
            }

            if(x < 268 || x > 467) {
                this.sceneManager.stop(SCENE_INTERFACE_DANCE);
            }

            if(y < 432 || y > 960) {
                this.sceneManager.stop(SCENE_INTERFACE_DANCE);
            }
        });
        // input events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_DANCE);
    }
}