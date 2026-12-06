import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { restrictInput } from '../inputHelper.js';
import { loadScene } from '../loading/loadingHelper.js';
import { setCheckbox, toggleRememberMe, toggleRememberPassword, showPrompt, savePassword, submitLogin } from './loginHelper.js';
import { SCENE_CREATE, SCENE_LOGIN, SCENE_START_SCREEN } from '../sceneNames.js';

export class LoginScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "login",
			paths: ["assets/login/login.json"]
		});
	}

	createContent() {
		// loginBackground
		const loginBackground = this.add.image(0, 0, "login", "login/background");
		loginBackground.setOrigin(0, 0);

		// loginPage
		const loginPage = this.add.image(448, 99, "login", "login/page");
		loginPage.setOrigin(0, 0);

		// loginCreateAccountOver
		const loginCreateAccountOver = this.add.sprite(453, 574, "login", "login/createAccountOver0001");
		loginCreateAccountOver.setOrigin(0, 0);
		loginCreateAccountOver.visible = false;

		// loginForgotOver
		const loginForgotOver = this.add.sprite(539, 491, "login", "login/forgotOver0001");
		loginForgotOver.setOrigin(0, 0);
		loginForgotOver.visible = false;

		// loginBackOver
		const loginBackOver = this.add.sprite(539, 761, "login", "login/backOver0001");
		loginBackOver.setOrigin(0, 0);
		loginBackOver.visible = false;

		// loginButton
		const loginButton = this.add.image(604, 357, "login", "login/loginButton");
		loginButton.setOrigin(0, 0);

		// loginRememberMeCheckbox
		const loginRememberMeCheckbox = this.add.image(544, 218, "login", "login/checkbox");
		loginRememberMeCheckbox.setOrigin(0, 0);

		// loginRememberPasswordCheckbox
		const loginRememberPasswordCheckbox = this.add.image(544, 274, "login", "login/checkbox");
		loginRememberPasswordCheckbox.setOrigin(0, 0);

		// loginLabels
		const loginLabels = this.add.image(577, 395, "login", "login/labels");
		loginLabels.setOrigin(0, 0);

		// loginCreateAccountHit
		const loginCreateAccountHit = this.add.zone(459.2, 582, 609.4, 144);
		loginCreateAccountHit.setOrigin(0, 0);

		// loginForgotHit
		const loginForgotHit = this.add.zone(542.9, 495.6, 432, 72);
		loginForgotHit.setOrigin(0, 0);

		// loginBackHit
		const loginBackHit = this.add.zone(542.9, 764.9, 432, 72);
		loginBackHit.setOrigin(0, 0);

		// loginPublicBlocker
		const loginPublicBlocker = this.add.image(0, 0, "login", "login/blocker");
		loginPublicBlocker.setOrigin(0, 0);

		// loginPublicBox
		const loginPublicBox = this.add.image(398, 272, "login", "login/publicBox");
		loginPublicBox.setOrigin(0, 0);

		// loginPublicYes
		const loginPublicYes = this.add.image(509, 527, "login", "login/publicYes");
		loginPublicYes.setOrigin(0, 0);

		// loginPublicNo
		const loginPublicNo = this.add.image(789, 527, "login", "login/publicNo");
		loginPublicNo.setOrigin(0, 0);

		// loginPublicLabels
		const loginPublicLabels = this.add.image(599, 355, "login", "login/publicLabels");
		loginPublicLabels.setOrigin(0, 0);

		// loginPublicPrompt
		const loginPublicPrompt = this.add.container(0, 0, [loginPublicBlocker, loginPublicBox, loginPublicYes, loginPublicNo, loginPublicLabels]);
		loginPublicPrompt.visible = false;

		// loginSaveBlocker
		const loginSaveBlocker = this.add.image(0, 0, "login", "login/saveBlocker");
		loginSaveBlocker.setOrigin(0, 0);

		// loginSaveBox
		const loginSaveBox = this.add.sprite(230, 98, "login", "login/saveBox0001");
		loginSaveBox.setOrigin(0, 0);

		// loginSaveButton
		const loginSaveButton = this.add.image(318, 709, "login", "login/saveButton");
		loginSaveButton.setOrigin(0, 0);

		// loginNoSaveButton
		const loginNoSaveButton = this.add.image(640, 710, "login", "login/noSaveButton");
		loginNoSaveButton.setOrigin(0, 0);

		// loginCloseButton
		const loginCloseButton = this.add.image(1208, 113, "login", "login/closeButton");
		loginCloseButton.setOrigin(0, 0);

		// loginLearnMoreButton
		const loginLearnMoreButton = this.add.image(1015, 739, "login", "login/learnMoreButton");
		loginLearnMoreButton.setOrigin(0, 0);

		// loginSaveLabels
		const loginSaveLabels = this.add.image(322, 158, "login", "login/saveLabels");
		loginSaveLabels.setOrigin(0, 0);

		// loginSavePrompt
		const loginSavePrompt = this.add.container(0, 0, [loginSaveBlocker, loginSaveBox, loginSaveButton, loginNoSaveButton, loginCloseButton, loginLearnMoreButton, loginSaveLabels]);
		loginSavePrompt.visible = false;

		// Dom elements start here
		const inputStyle = `
			width: 394px;
			height: 51px;
			line-height: 51px;
			font-family: Arial, sans-serif;
			font-size: 40px;
			color: #000000;
			background: transparent;
			border: none;
			outline: none;
			padding: 0;
			margin: 0;
			caret-color: #000000;
		`;

		const loginUsernameInput = this.add.dom(640, 101, "input", inputStyle);
		loginUsernameInput.setOrigin(0, 0);
		loginUsernameInput.node.type = "text";
		loginUsernameInput.node.autocomplete = "off";
		loginUsernameInput.node.spellcheck = false;
		loginUsernameInput.node.maxLength = 12;

		const loginPasswordInput = this.add.dom(640, 161, "input", inputStyle);
		loginPasswordInput.setOrigin(0, 0);
		loginPasswordInput.node.type = "password";
		loginPasswordInput.node.autocomplete = "off";
		loginPasswordInput.node.spellcheck = false;
		loginPasswordInput.node.maxLength = 32;
		// Dom elements end here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_create_account_over",
			"phaserAnimationKey": "login_create_account_over_play",
			"textureKey": "login",
			"framePrefix": "login/createAccountOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_forgot_over",
			"phaserAnimationKey": "login_forgot_over_play",
			"textureKey": "login",
			"framePrefix": "login/forgotOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_back_over",
			"phaserAnimationKey": "login_back_over_play",
			"textureKey": "login",
			"framePrefix": "login/backOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_save_box",
			"phaserAnimationKey": "login_save_box_play",
			"textureKey": "login",
			"framePrefix": "login/saveBox",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24 / 70,
			"repeat": -1
		});
		// Creating animations ends here

		// Setting global instances starts here
		this.usernameInput = loginUsernameInput;
		this.passwordInput = loginPasswordInput;
		this.rememberMeCheckbox = loginRememberMeCheckbox;
		this.rememberPasswordCheckbox = loginRememberPasswordCheckbox;
		this.publicPrompt = loginPublicPrompt;
		this.savePrompt = loginSavePrompt;
		this.saveBox = loginSaveBox;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		loginButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginRememberMeCheckbox.setInteractive({ useHandCursor: true });
		loginRememberPasswordCheckbox.setInteractive({ useHandCursor: true });
		loginCreateAccountHit.setInteractive({ useHandCursor: true });
		loginForgotHit.setInteractive({ useHandCursor: true });
		loginBackHit.setInteractive({ useHandCursor: true });
		loginPublicBlocker.setInteractive();
		loginPublicYes.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginPublicNo.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginSaveBlocker.setInteractive();
		loginSaveButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginNoSaveButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginLearnMoreButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(loginButton, "login/loginButton");
		addButtonStates(loginPublicYes, "login/publicYes");
		addButtonStates(loginPublicNo, "login/publicNo");
		addButtonStates(loginSaveButton, "login/saveButton");
		addButtonStates(loginNoSaveButton, "login/noSaveButton");
		addButtonStates(loginCloseButton, "login/closeButton");
		addButtonStates(loginLearnMoreButton, "login/learnMoreButton");

		loginButton.on("pointerup", () => {
			submitLogin(this);
		});

		loginRememberMeCheckbox.on("pointerover", () => {
			setCheckbox(loginRememberMeCheckbox, loginRememberMeCheckbox.checked, true);
		});

		loginRememberMeCheckbox.on("pointerout", () => {
			setCheckbox(loginRememberMeCheckbox, loginRememberMeCheckbox.checked);
		});

		loginRememberMeCheckbox.on("pointerup", () => {
			toggleRememberMe(this);
		});

		loginRememberPasswordCheckbox.on("pointerover", () => {
			setCheckbox(loginRememberPasswordCheckbox, loginRememberPasswordCheckbox.checked, true);
		});

		loginRememberPasswordCheckbox.on("pointerout", () => {
			setCheckbox(loginRememberPasswordCheckbox, loginRememberPasswordCheckbox.checked);
		});

		loginRememberPasswordCheckbox.on("pointerup", () => {
			toggleRememberPassword(this);
		});

		loginCreateAccountHit.on("pointerover", () => {
			loginCreateAccountOver.visible = true;
			loginCreateAccountOver.play("login_create_account_over_play");
		});

		loginCreateAccountHit.on("pointerout", () => {
			loginCreateAccountOver.visible = false;
		});

		loginCreateAccountHit.on("pointerup", () => {
			loadScene(this, SCENE_CREATE, "Loading Create Penguin");
		});

		loginForgotHit.on("pointerover", () => {
			loginForgotOver.visible = true;
			loginForgotOver.play("login_forgot_over_play");
		});

		loginForgotHit.on("pointerout", () => {
			loginForgotOver.visible = false;
		});

		loginForgotHit.on("pointerup", () => {
			// TODO: open the forgot password page
		});

		loginBackHit.on("pointerover", () => {
			loginBackOver.visible = true;
			loginBackOver.play("login_back_over_play");
		});

		loginBackHit.on("pointerout", () => {
			loginBackOver.visible = false;
		});

		loginBackHit.on("pointerup", () => {
			loadScene(this, SCENE_START_SCREEN, "Loading Login Screen");
		});

		loginPublicYes.on("pointerup", () => {
			showPrompt(this, this.savePrompt);
		});

		loginPublicNo.on("pointerup", () => {
			showPrompt(this, this.savePrompt);
		});

		loginSaveButton.on("pointerup", () => {
			savePassword(this);
		});

		loginNoSaveButton.on("pointerup", () => {
			showPrompt(this);
		});

		loginCloseButton.on("pointerup", () => {
			showPrompt(this);
		});

		loginLearnMoreButton.on("pointerup", () => {
			
		});
		// All interactive events end here

		// Dom elements events start here
		loginUsernameInput.node.addEventListener("input", () => {
			restrictInput(loginUsernameInput.node);
		});

		loginUsernameInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter") {
				submitLogin(this);
			}
		});

		loginPasswordInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter") {
				submitLogin(this);
			}
		});
		// Dom elements events end here

		loginUsernameInput.node.focus();
	}
}
