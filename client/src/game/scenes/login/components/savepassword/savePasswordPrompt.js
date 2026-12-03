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
		// loginSavePasswordBackgroundGui
		const loginSavePasswordBackgroundGui = this.add.image(237.2, 109.3, "savepassword", "save-password/panel");
		loginSavePasswordBackgroundGui.setOrigin(0, 0);

		// loginSavePasswordExitButton
		const loginSavePasswordExitButton = this.add.image(1216.2, 127.3, "savepassword", "save-password/close");
		loginSavePasswordExitButton.setOrigin(0, 0);

		// loginSavePasswordSavePasswordButton
		const loginSavePasswordSavePasswordButton = this.add.image(318.2, 712.3, "savepassword", "save-password/button");
		loginSavePasswordSavePasswordButton.setOrigin(0, 0);

		// loginSavePasswordDontSavePasswordButton
		const loginSavePasswordDontSavePasswordButton = this.add.image(639.2, 713.3, "savepassword", "save-password/button");
		loginSavePasswordDontSavePasswordButton.setOrigin(0, 0);

		// loginSavePasswordLearnMoreButton
		const loginSavePasswordLearnMoreButton = this.add.image(1015.2, 743.3, "savepassword", "save-password/learnButton");
		loginSavePasswordLearnMoreButton.setOrigin(0, 0);

		// loginSavePasswordSavePasswordButtonHover
		const loginSavePasswordSavePasswordButtonHover = this.add.image(318.2, 712.3, "savepassword", "save-password/buttonOver");
		loginSavePasswordSavePasswordButtonHover.setOrigin(0, 0);
		loginSavePasswordSavePasswordButtonHover.visible = false;

		// loginSavePasswordDontSavePasswordButtonHover
		const loginSavePasswordDontSavePasswordButtonHover = this.add.image(639.2, 713.3, "savepassword", "save-password/buttonOver");
		loginSavePasswordDontSavePasswordButtonHover.setOrigin(0, 0);
		loginSavePasswordDontSavePasswordButtonHover.visible = false;

		// loginSavePasswordLearnMoreButtonHover
		const loginSavePasswordLearnMoreButtonHover = this.add.image(1015.2, 743.3, "savepassword", "save-password/learnButtonOver");
		loginSavePasswordLearnMoreButtonHover.setOrigin(0, 0);
		loginSavePasswordLearnMoreButtonHover.visible = false;

		// loginSavePasswordExitButtonHover
		const loginSavePasswordExitButtonHover = this.add.image(1216.2, 127.3, "savepassword", "save-password/closeOver");
		loginSavePasswordExitButtonHover.setOrigin(0, 0);
		loginSavePasswordExitButtonHover.visible = false;

		// loginSavePasswordLabels
		const loginSavePasswordLabels = this.add.image(365.2, 736.3, "savepassword", "save-password/labels");
		loginSavePasswordLabels.setOrigin(0, 0);

        // Setting all interactives sprites starts here
        loginSavePasswordSavePasswordButton.setInteractive({ useHandCursor: true });
        loginSavePasswordSavePasswordButtonHover.setInteractive({ useHandCursor: true });
        loginSavePasswordDontSavePasswordButton.setInteractive({ useHandCursor: true });
        loginSavePasswordDontSavePasswordButtonHover.setInteractive({ useHandCursor: true });
        loginSavePasswordLearnMoreButton.setInteractive({ useHandCursor: true });
        loginSavePasswordLearnMoreButtonHover.setInteractive({ useHandCursor: true });
        loginSavePasswordExitButton.setInteractive({ useHandCursor: true });
        loginSavePasswordExitButtonHover.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        loginSavePasswordSavePasswordButton.on("pointerover", () => {
            loginSavePasswordSavePasswordButton.visible = false;
            loginSavePasswordSavePasswordButtonHover.visible = true;
        });

        loginSavePasswordSavePasswordButtonHover.on("pointerout", () => {
            loginSavePasswordSavePasswordButton.visible = true;
            loginSavePasswordSavePasswordButtonHover.visible = false;
        });

        loginSavePasswordSavePasswordButtonHover.on("pointerdown", () => {
            enableRememberMeBoxes(this.sceneManager.get("LoginScene"));
            this.sceneManager.resume(SCENE_LOGIN);
            this.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
        });

        loginSavePasswordDontSavePasswordButton.on("pointerover", () => {
            loginSavePasswordDontSavePasswordButton.visible = false;
            loginSavePasswordDontSavePasswordButtonHover.visible = true;
        });

        loginSavePasswordDontSavePasswordButtonHover.on("pointerout", () => {
            loginSavePasswordDontSavePasswordButton.visible = true;
            loginSavePasswordDontSavePasswordButtonHover.visible = false;
        });

        loginSavePasswordDontSavePasswordButtonHover.on("pointerdown", () => {
            this.sceneManager.resume(SCENE_LOGIN);
            this.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
        });

        loginSavePasswordLearnMoreButton.on("pointerover", () => {
            loginSavePasswordLearnMoreButton.visible = false;
            loginSavePasswordLearnMoreButtonHover.visible = true;
        });

        loginSavePasswordLearnMoreButtonHover.on("pointerout", () => {
            loginSavePasswordLearnMoreButton.visible = true;
            loginSavePasswordLearnMoreButtonHover.visible = false;
        });

        loginSavePasswordLearnMoreButtonHover.on("pointerdown", () => {
            // learn more page redirect here + close scene
        });

        loginSavePasswordExitButton.on("pointerover", () => {
            loginSavePasswordExitButton.visible = false;
            loginSavePasswordExitButtonHover.visible = true;
        });

        loginSavePasswordExitButtonHover.on("pointerout", () => {
            loginSavePasswordExitButton.visible = true;
            loginSavePasswordExitButtonHover.visible = false;
        });

        loginSavePasswordExitButtonHover.on("pointerdown", () => {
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
