import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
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
			type: ASSET_TYPES.PACK,
			name: "loginscreen",
			paths: ["assets/login/loginscreen-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	async createContent() {
		// login_background
		const login_background = this.add.image(0, 0, "loginscreen", "login-screen/background");
		login_background.setOrigin(0, 0);

		// login_forgot_password_hover
		const login_forgot_password_hover = this.add.image(538.9, 551.6, "loginscreen", "login-screen/linkOver");
		login_forgot_password_hover.setOrigin(0, 0);
		login_forgot_password_hover.alpha = 0.001;

		// login_create_penguin_hover
		const login_create_penguin_hover = this.add.image(453.7, 624, "loginscreen", "login-screen/createOver");
		login_create_penguin_hover.setOrigin(0, 0);
		login_create_penguin_hover.alpha = 0.001;

		// login_back_button_hover
		const login_back_button_hover = this.add.image(538.9, 840.9, "loginscreen", "login-screen/linkOver");
		login_back_button_hover.setOrigin(0, 0);
		login_back_button_hover.alpha = 0.001;

		// login_login_button
		const login_login_button = this.add.image(604.5, 417.6, "loginscreen", "login-screen/button");
		login_login_button.setOrigin(0, 0);

		// login_static
		const login_static = this.add.image(260, 160, "loginscreen", "login-screen/static");
		login_static.setOrigin(0, 0);

		// login_back_text
		const login_back_text = this.add.image(614, 858.9, "loginscreen", "login-screen/backText");
		login_back_text.setOrigin(0, 0);

		// login_remember_me_computer_checkbox
		const login_remember_me_computer_checkbox = this.add.image(544.5, 278.4, "loginscreen", "login-screen/checkbox");
		login_remember_me_computer_checkbox.setOrigin(0, 0);

		// login_remember_me_computer_checkbox_ticked
		const login_remember_me_computer_checkbox_ticked = this.add.image(544.5, 278.4, "loginscreen", "login-screen/checkboxChecked");
		login_remember_me_computer_checkbox_ticked.setOrigin(0, 0);
		login_remember_me_computer_checkbox_ticked.visible = false;

		// login_remember_password_checkbox
		const login_remember_password_checkbox = this.add.image(544.5, 334.4, "loginscreen", "login-screen/checkbox");
		login_remember_password_checkbox.setOrigin(0, 0);

		// login_remember_password_checkbox_ticked
		const login_remember_password_checkbox_ticked = this.add.image(544.5, 334.4, "loginscreen", "login-screen/checkboxChecked");
		login_remember_password_checkbox_ticked.setOrigin(0, 0);
		login_remember_password_checkbox_ticked.visible = false;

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
		this.login_remember_me_computer_checkbox_ticked = login_remember_me_computer_checkbox_ticked;
		this.login_remember_password_checkbox_ticked = login_remember_password_checkbox_ticked;
		// Setting global instances end here

		// Setting all interactives sprites starts here
		login_forgot_password_hover.setInteractive({ useHandCursor: true });
		login_create_penguin_hover.setInteractive({ useHandCursor: true });
		login_back_button_hover.setInteractive({ useHandCursor: true });
		login_login_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		login_remember_me_computer_checkbox.setInteractive({ useHandCursor: true });
		login_remember_password_checkbox.setInteractive({ useHandCursor: true });
		this.login_remember_me_computer_checkbox_ticked.setInteractive({ useHandCursor: true });
		this.login_remember_password_checkbox_ticked.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		login_forgot_password_hover.on("pointerover", () => {
			login_forgot_password_hover.alpha = 1;
		});

		login_forgot_password_hover.on("pointerout", () => {
			login_forgot_password_hover.alpha = 0.001;
		});

		login_create_penguin_hover.on("pointerover", () => {
			login_create_penguin_hover.alpha = 1;
		});

		login_create_penguin_hover.on("pointerout", () => {
			login_create_penguin_hover.alpha = 0.001;
		});

		login_create_penguin_hover.on("pointerup", () => {
			displayLoading(SCENE_LOGIN, "Loading Register");
			removeLoading({
				currentScene: SCENE_LOGIN,
				goToScene: SCENE_REGISTER,
				goToSceneText: null,
				callback: null
			});
		});

		login_back_button_hover.on("pointerover", () => {
			login_back_button_hover.alpha = 1;
		});

		login_back_button_hover.on("pointerout", () => {
			login_back_button_hover.alpha = 0.001;
		});

		login_back_button_hover.on("pointerup", () => {
			displayLoading(SCENE_LOGIN, "Loading Start");
			removeLoading({
				currentScene: SCENE_LOGIN,
				goToScene: SCENE_START_SCREEN,
				goToSceneText: null,
				callback: null
			});
		});

		login_login_button.on("pointerover", () => {
			login_login_button.setFrame("login-screen/buttonOver");
		});

		login_login_button.on("pointerout", () => {
			login_login_button.setFrame("login-screen/button");
		});

		login_login_button.on("pointerdown", () => {
			login_login_button.setFrame("login-screen/buttonDown");
		});

		login_login_button.on("pointerup", async () => {
			login_login_button.setFrame("login-screen/buttonOver");
			await login({ username: this.username, password: this.password, scene: this });
		});

		login_remember_me_computer_checkbox.on("pointerdown", () => {
			login_remember_me_computer_checkbox.visible = false;
			this.login_remember_me_computer_checkbox_ticked.visible = true;
		});

		this.login_remember_me_computer_checkbox_ticked.on("pointerdown", () => {
			login_remember_me_computer_checkbox.visible = true;
			this.login_remember_me_computer_checkbox_ticked.visible = false;
		});

		login_remember_password_checkbox.on("pointerdown", () => {
			this.sceneManager.pause(SCENE_LOGIN);
			this.sceneManager.launch(SCENE_LOGIN_SHARED_DEVICE);
		});

		this.login_remember_password_checkbox_ticked.on("pointerdown", () => {
			login_remember_password_checkbox.visible = true;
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
