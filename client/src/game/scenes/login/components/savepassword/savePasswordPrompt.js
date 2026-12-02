import { showWarningImage, getWarningImages } from './savePasswordPromptHelper.js';
import { enableRememberMeBoxes } from '../../loginHelper.js';
import { BaseScene } from '../../../baseScene.js';
import { ASSET_TYPES } from '../../../../assets/assetTypes.js';
import { SCENE_LOGIN, SCENE_LOGIN_SHARED_PASSWORD } from '../../../sceneNames.js';

export class LoginSavePasswordPromptScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN_SHARED_PASSWORD);
	}

    init(data = {}) {
        data["launchScene"] = true;
		super.init(data);
        this.warningLoopInterval = 5;
	}

    preload() {
        this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "savepassword",
			paths: ["assets/login/savepassword-pack.json"]
		});
    }

	createContent() {
		// login_save_password_background_gui
		const login_save_password_background_gui = this.add.image(237.2, 109.3, "savepassword", "save-password/panel");
		login_save_password_background_gui.setOrigin(0, 0);

		// login_save_password_exit_button
		const login_save_password_exit_button = this.add.image(1216.2, 127.3, "savepassword", "save-password/close");
		login_save_password_exit_button.setOrigin(0, 0);

		// login_save_password_save_password_button
		const login_save_password_save_password_button = this.add.image(318.2, 712.3, "savepassword", "save-password/button");
		login_save_password_save_password_button.setOrigin(0, 0);

		// login_save_password_dont_save_password_button
		const login_save_password_dont_save_password_button = this.add.image(639.2, 713.3, "savepassword", "save-password/button");
		login_save_password_dont_save_password_button.setOrigin(0, 0);

		// login_save_password_learn_more_button
		const login_save_password_learn_more_button = this.add.image(1015.2, 743.3, "savepassword", "save-password/learnButton");
		login_save_password_learn_more_button.setOrigin(0, 0);

		// login_save_password_save_password_button_hover
		const login_save_password_save_password_button_hover = this.add.image(318.2, 712.3, "savepassword", "save-password/buttonOver");
		login_save_password_save_password_button_hover.setOrigin(0, 0);
		login_save_password_save_password_button_hover.visible = false;

		// login_save_password_dont_save_password_button_hover
		const login_save_password_dont_save_password_button_hover = this.add.image(639.2, 713.3, "savepassword", "save-password/buttonOver");
		login_save_password_dont_save_password_button_hover.setOrigin(0, 0);
		login_save_password_dont_save_password_button_hover.visible = false;

		// login_save_password_learn_more_button_hover
		const login_save_password_learn_more_button_hover = this.add.image(1015.2, 743.3, "savepassword", "save-password/learnButtonOver");
		login_save_password_learn_more_button_hover.setOrigin(0, 0);
		login_save_password_learn_more_button_hover.visible = false;

		// login_save_password_exit_button_hover
		const login_save_password_exit_button_hover = this.add.image(1216.2, 127.3, "savepassword", "save-password/closeOver");
		login_save_password_exit_button_hover.setOrigin(0, 0);
		login_save_password_exit_button_hover.visible = false;

		// login_save_password_labels
		const login_save_password_labels = this.add.image(365.2, 736.3, "savepassword", "save-password/labels");
		login_save_password_labels.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        login_save_password_save_password_button.setInteractive({ useHandCursor: true });
        login_save_password_save_password_button_hover.setInteractive({ useHandCursor: true });
        login_save_password_dont_save_password_button.setInteractive({ useHandCursor: true });
        login_save_password_dont_save_password_button_hover.setInteractive({ useHandCursor: true });
        login_save_password_learn_more_button.setInteractive({ useHandCursor: true });
        login_save_password_learn_more_button_hover.setInteractive({ useHandCursor: true });
        login_save_password_exit_button.setInteractive({ useHandCursor: true });
        login_save_password_exit_button_hover.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        login_save_password_save_password_button.on("pointerover", () => {
            login_save_password_save_password_button.visible = false;
            login_save_password_save_password_button_hover.visible = true;
        });

        login_save_password_save_password_button_hover.on("pointerout", () => {
            login_save_password_save_password_button.visible = true;
            login_save_password_save_password_button_hover.visible = false;
        });

        login_save_password_save_password_button_hover.on("pointerdown", () => {
            enableRememberMeBoxes(this.sceneManager.get("LoginScene"));
            this.sceneManager.resume(SCENE_LOGIN);
            this.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
        });

        login_save_password_dont_save_password_button.on("pointerover", () => {
            login_save_password_dont_save_password_button.visible = false;
            login_save_password_dont_save_password_button_hover.visible = true;
        });

        login_save_password_dont_save_password_button_hover.on("pointerout", () => {
            login_save_password_dont_save_password_button.visible = true;
            login_save_password_dont_save_password_button_hover.visible = false;
        });

        login_save_password_dont_save_password_button_hover.on("pointerdown", () => {
            this.sceneManager.resume(SCENE_LOGIN);
            this.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
        });

        login_save_password_learn_more_button.on("pointerover", () => {
            login_save_password_learn_more_button.visible = false;
            login_save_password_learn_more_button_hover.visible = true;
        });

        login_save_password_learn_more_button_hover.on("pointerout", () => {
            login_save_password_learn_more_button.visible = true;
            login_save_password_learn_more_button_hover.visible = false;
        });

        login_save_password_learn_more_button_hover.on("pointerdown", () => {
            // learn more page redirect here + close scene
        });

        login_save_password_exit_button.on("pointerover", () => {
            login_save_password_exit_button.visible = false;
            login_save_password_exit_button_hover.visible = true;
        });

        login_save_password_exit_button_hover.on("pointerout", () => {
            login_save_password_exit_button.visible = true;
            login_save_password_exit_button_hover.visible = false;
        });

        login_save_password_exit_button_hover.on("pointerdown", () => {
            this.sceneManager.stop('LoginSavePasswordPromptScene');
            this.sceneManager.resume('LoginScene');
        });
        // All interactive events end here

        const totalWarningImages = Object.entries(getWarningImages()).length;
        let imageIndex = 0;
        let lastUsedImage = null;
        let lastUsedText = null;

        this.warningImageInterval = this.time.addEvent({
            delay: this.warningLoopInterval * 1000,
            callback: () => {
                if(lastUsedImage !== null) {
                    lastUsedImage.destroy();
                }

                if(lastUsedText !== null) {
                    lastUsedText.destroy();
                }

                const {image, text} = showWarningImage(this, imageIndex);
                lastUsedImage = image;
                lastUsedText = text;

                if(imageIndex === totalWarningImages - 1) {
                    imageIndex = 0;
                    return;
                }

                imageIndex = imageIndex + 1;
            },
            callbackScope: this,
            loop: true,
        });
        
        // Instantly start the loop
        this.warningImageInterval.callback(this.warningImageInterval.callbackScope);
        this.sceneManager.sendToTop(SCENE_LOGIN_SHARED_PASSWORD);

        this.events.once("shutdown", this.shutdown, this);
	}

    shutdown() {
        this.warningImageInterval.destroy();
    }
}
