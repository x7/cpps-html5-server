import { closeSavePasswordPrompt, startWarningImages } from './savePasswordPromptHelper.js';
import { BaseScene } from '../../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { SCENE_LOGIN_SHARED_PASSWORD } from '../../../sceneNames.js';
import { openSafetyPage } from '../../../../../../shared/game/sitePages.js';

export class LoginSavePasswordPromptScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN_SHARED_PASSWORD);
	}

    init(data = {}) {
        data["launchScene"] = true;
		super.init(data);
	}

    preload() {
        this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "savepassword",
			paths: ["assets/login/savepassword.json"]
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

		// loginSavePasswordSaveText
		const loginSavePasswordSaveText = this.add.image(460.7, 765.3, "savepassword", "save-password/saveText");

		// loginSavePasswordDontSaveText
		const loginSavePasswordDontSaveText = this.add.image(781.7, 766.3, "savepassword", "save-password/dontSaveText");

		// loginSavePasswordLearnMoreText
		const loginSavePasswordLearnMoreText = this.add.image(1113.2, 773.8, "savepassword", "save-password/learnText");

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

        loginSavePasswordSavePasswordButtonHover.on("pointerup", () => {
            closeSavePasswordPrompt(this, true);
        });

        loginSavePasswordDontSavePasswordButton.on("pointerover", () => {
            loginSavePasswordDontSavePasswordButton.visible = false;
            loginSavePasswordDontSavePasswordButtonHover.visible = true;
        });

        loginSavePasswordDontSavePasswordButtonHover.on("pointerout", () => {
            loginSavePasswordDontSavePasswordButton.visible = true;
            loginSavePasswordDontSavePasswordButtonHover.visible = false;
        });

        loginSavePasswordDontSavePasswordButtonHover.on("pointerup", () => {
            closeSavePasswordPrompt(this, false);
        });

        loginSavePasswordLearnMoreButton.on("pointerover", () => {
            loginSavePasswordLearnMoreButton.visible = false;
            loginSavePasswordLearnMoreButtonHover.visible = true;
        });

        loginSavePasswordLearnMoreButtonHover.on("pointerout", () => {
            loginSavePasswordLearnMoreButton.visible = true;
            loginSavePasswordLearnMoreButtonHover.visible = false;
        });

        loginSavePasswordLearnMoreButtonHover.on("pointerup", () => {
            openSafetyPage();
        });

        loginSavePasswordExitButton.on("pointerover", () => {
            loginSavePasswordExitButton.visible = false;
            loginSavePasswordExitButtonHover.visible = true;
        });

        loginSavePasswordExitButtonHover.on("pointerout", () => {
            loginSavePasswordExitButton.visible = true;
            loginSavePasswordExitButtonHover.visible = false;
        });

        loginSavePasswordExitButtonHover.on("pointerup", () => {
            closeSavePasswordPrompt(this, false);
        });
        // All interactive events end here

        startWarningImages(this);
        this.sceneManager.sendToTop(SCENE_LOGIN_SHARED_PASSWORD);
	}
}
