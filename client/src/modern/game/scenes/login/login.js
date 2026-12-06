import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { login } from './loginHelper.js';
import { SCENE_LOGIN, SCENE_LOGIN_SHARED_DEVICE, SCENE_REGISTER, SCENE_START_SCREEN } from '../sceneNames.js';
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';

export class LoginScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN);
	}

	init(data) {
		super.init(data)
		this.username = null;
		this.password = null;
		this.rememberMeComputer = false;
		this.rememberMyPassword = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "loginscreen",
			paths: ["assets/login/loginscreen.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	async createContent() {
		// loginBackground
		const loginBackground = this.add.image(0, 0, "loginscreen", "login-screen/background");
		loginBackground.setOrigin(0, 0);

		// loginForgotPasswordHover
		const loginForgotPasswordHover = this.add.image(538.9, 551.6, "loginscreen", "login-screen/linkOver");
		loginForgotPasswordHover.setOrigin(0, 0);
		loginForgotPasswordHover.alpha = 0.001;

		// loginCreatePenguinHover
		const loginCreatePenguinHover = this.add.image(453.7, 624, "loginscreen", "login-screen/createOver");
		loginCreatePenguinHover.setOrigin(0, 0);
		loginCreatePenguinHover.alpha = 0.001;

		// loginBackButtonHover
		const loginBackButtonHover = this.add.image(538.9, 840.9, "loginscreen", "login-screen/linkOver");
		loginBackButtonHover.setOrigin(0, 0);
		loginBackButtonHover.alpha = 0.001;

		// loginLoginButton
		const loginLoginButton = this.add.image(604.5, 417.6, "loginscreen", "login-screen/button");
		loginLoginButton.setOrigin(0, 0);

		// loginStatic
		const loginStatic = this.add.image(260, 160, "loginscreen", "login-screen/static");
		loginStatic.setOrigin(0, 0);

		// loginBackText
		const loginBackText = this.add.image(614, 858.9, "loginscreen", "login-screen/backText");
		loginBackText.setOrigin(0, 0);

		// loginRememberMeComputerCheckbox
		const loginRememberMeComputerCheckbox = this.add.image(544.5, 278.4, "loginscreen", "login-screen/checkbox");
		loginRememberMeComputerCheckbox.setOrigin(0, 0);

		// loginRememberMeComputerCheckboxTicked
		const loginRememberMeComputerCheckboxTicked = this.add.image(544.5, 278.4, "loginscreen", "login-screen/checkboxChecked");
		loginRememberMeComputerCheckboxTicked.setOrigin(0, 0);
		loginRememberMeComputerCheckboxTicked.visible = false;

		// loginRememberPasswordCheckbox
		const loginRememberPasswordCheckbox = this.add.image(544.5, 334.4, "loginscreen", "login-screen/checkbox");
		loginRememberPasswordCheckbox.setOrigin(0, 0);

		// loginRememberPasswordCheckboxTicked
		const loginRememberPasswordCheckboxTicked = this.add.image(544.5, 334.4, "loginscreen", "login-screen/checkboxChecked");
		loginRememberPasswordCheckboxTicked.setOrigin(0, 0);
		loginRememberPasswordCheckboxTicked.visible = false;

		// Dom elements start here
		const inputStyle = `
			box-sizing: border-box;
			width: 400px;
			height: 46px;
			font-size: 40px;
			line-height: 46px;
			border: none;
			padding: 0 4px;
			font-family: cpBurbankSmall, Arial, sans-serif;
			background: transparent;
			color: #000000;
			caret-color: #000000;
			outline: none;
			box-shadow: none;
		`;

		this.penguinInput = this.add.dom(833, 186.4, 'input', inputStyle);
		this.penguinInput.id = 'loginPenguinUsernameInput'
		this.penguinInput.node.type = 'text';
		this.penguinInput.node.autocomplete = 'off';
		this.penguinInput.node.spellcheck = false;
		this.penguinInput.node.maxLength = 12;

		this.passwordInput = this.add.dom(833, 246.4, 'input', inputStyle);
		this.passwordInput.id = 'loginPasswordInput'
		this.passwordInput.node.type = 'text';
		this.passwordInput.node.autocomplete = 'off';
		this.passwordInput.node.spellcheck = false;
		this.passwordInput.node.maxLength = 32;
		this.passwordInput.node.style.setProperty('-webkit-textfield-decoration-container', 'none');
		this.passwordInput.node.style.setProperty('::-ms-reveal', 'display:none');
		this.passwordInput.node.style.setProperty('::-ms-clear', 'display:none');
		// Dom elements end here

		// Dom elements events start here
		this.penguinInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter" || event.key == "Tab") {
				event.preventDefault();
				this.passwordInput.node.focus();
			}
		});

		this.passwordInput.node.addEventListener("keydown", async (event) => {
			if(event.key == "Tab") {
				event.preventDefault();
				this.penguinInput.node.focus();
				return;
			}

			if(event.key == "Enter") {
				event.preventDefault();
				await login({ username: this.username, password: this.password, scene: this });
			}
		});

		this.penguinInput.node.addEventListener("input", (event) => {
			const input = event.target.value;
			this.username = input;
		});

		this.hiddenPassword = "";
		this.passwordInput.node.addEventListener("input", (event) => {
			const input = event.target.value;
			const inputType = event.inputType;

			if(input.length == 0) {
				this.password = "";
				return;
			}

			if(input.length > 1) {
				if(inputType == "insertText") {
					const lastCharacter = input.split('')[input.length - 1];
					this.password = this.password + lastCharacter;
				} else {
					this.password = this.password.slice(0, -1)
				}
			} else {
				this.password = input;
			}

			if(input.length < this.hiddenPassword.length) {
				this.hiddenPassword = this.hiddenPassword.slice(0, input.length);
			}

			if(input.length > this.hiddenPassword.length) {
				this.hiddenPassword += "*".repeat(input.length - this.hiddenPassword.length);
			}

			this.passwordInput.node.value = this.hiddenPassword;
		});
		// Dom elements events end here

		// Setting global instances start here
		this.login_remember_me_computer_checkbox_ticked = loginRememberMeComputerCheckboxTicked;
		this.login_remember_password_checkbox_ticked = loginRememberPasswordCheckboxTicked;
		// Setting global instances end here

		// Setting all interactives sprites starts here
		loginForgotPasswordHover.setInteractive({ useHandCursor: true });
		loginCreatePenguinHover.setInteractive({ useHandCursor: true });
		loginBackButtonHover.setInteractive({ useHandCursor: true });
		loginLoginButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginRememberMeComputerCheckbox.setInteractive({ useHandCursor: true });
		loginRememberPasswordCheckbox.setInteractive({ useHandCursor: true });
		this.login_remember_me_computer_checkbox_ticked.setInteractive({ useHandCursor: true });
		this.login_remember_password_checkbox_ticked.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		loginForgotPasswordHover.on("pointerover", () => {
			loginForgotPasswordHover.alpha = 1;
		});

		loginForgotPasswordHover.on("pointerout", () => {
			loginForgotPasswordHover.alpha = 0.001;
		});

		loginCreatePenguinHover.on("pointerover", () => {
			loginCreatePenguinHover.alpha = 1;
		});

		loginCreatePenguinHover.on("pointerout", () => {
			loginCreatePenguinHover.alpha = 0.001;
		});

		loginCreatePenguinHover.on("pointerup", () => {
			displayLoading(SCENE_LOGIN, "Loading Register");
			removeLoading({
				currentScene: SCENE_LOGIN,
				goToScene: SCENE_REGISTER,
				goToSceneText: null,
				callback: null
			});
		});

		loginBackButtonHover.on("pointerover", () => {
			loginBackButtonHover.alpha = 1;
		});

		loginBackButtonHover.on("pointerout", () => {
			loginBackButtonHover.alpha = 0.001;
		});

		loginBackButtonHover.on("pointerup", () => {
			displayLoading(SCENE_LOGIN, "Loading Start");
			removeLoading({
				currentScene: SCENE_LOGIN,
				goToScene: SCENE_START_SCREEN,
				goToSceneText: null,
				callback: null
			});
		});

		loginLoginButton.on("pointerover", () => {
			loginLoginButton.setFrame("login-screen/buttonOver");
		});

		loginLoginButton.on("pointerout", () => {
			loginLoginButton.setFrame("login-screen/button");
		});

		loginLoginButton.on("pointerdown", () => {
			loginLoginButton.setFrame("login-screen/buttonDown");
		});

		loginLoginButton.on("pointerup", async () => {
			loginLoginButton.setFrame("login-screen/buttonOver");
			await login({ username: this.username, password: this.password, scene: this });
		});

		loginRememberMeComputerCheckbox.on("pointerdown", () => {
			loginRememberMeComputerCheckbox.visible = false;
			this.login_remember_me_computer_checkbox_ticked.visible = true;
		});

		this.login_remember_me_computer_checkbox_ticked.on("pointerdown", () => {
			loginRememberMeComputerCheckbox.visible = true;
			this.login_remember_me_computer_checkbox_ticked.visible = false;
		});

		loginRememberPasswordCheckbox.on("pointerdown", () => {
			this.sceneManager.pause(SCENE_LOGIN);
			this.sceneManager.launch(SCENE_LOGIN_SHARED_DEVICE);
		});

		this.login_remember_password_checkbox_ticked.on("pointerdown", () => {
			loginRememberPasswordCheckbox.visible = true;
			this.login_remember_password_checkbox_ticked.visible = false;
		});
		// All interactive events end here

		this.events.on('resume', this.resume, this);
		this.events.once('shutdown', this.shutdown, this);
	}

	resume() {
		this.game.domContainer.style.display = 'block';
	}

	shutdown() {
		this.penguinInput.destroy();
		this.passwordInput.destroy();
	}
}
